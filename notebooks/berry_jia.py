"""Berry and Jia (2010), Table 2. Python implementation for Episode 9.

Run from notebooks/: python berry_jia.py
Use one BLAS thread for these tall, narrow matrices. Only the original AEA
archive is downloaded. No code in the archive is executed.
"""
from pathlib import Path
from io import BytesIO
from zipfile import ZipFile
from urllib.request import urlopen
import hashlib

import numpy as np
import pandas as pd
from scipy.io import loadmat
from scipy.linalg import block_diag, solve_triangular
from scipy.optimize import least_squares
from scipy.special import expit, logit

URL = 'https://assets.aeaweb.org/asset-server/articles-attachments/aej/mic/data/2008-0100_data.zip'
SHA = '0bf2f64288417f24f6b2988a78f0118a6b762f63096d2f6306ea421f67929f2c'
DATA = Path(__file__).resolve().parent / 'data'
CACHE = Path.home() / '.cache' / 'empirical-io' / '2008-0100_data.zip'


def archive():
    if not CACHE.exists():
        with urlopen(URL, timeout=45) as response:
            raw = response.read()
        if hashlib.sha256(raw).hexdigest() != SHA:
            raise ValueError('Unexpected AEA file; check the release before using it.')
        CACHE.parent.mkdir(exist_ok=True, parents=True)
        CACHE.write_bytes(raw)
    raw = CACHE.read_bytes()
    if hashlib.sha256(raw).hexdigest() != SHA:
        raise ValueError(f'Unexpected checksum: {CACHE}')
    return ZipFile(BytesIO(raw))


def load(year):
    prefix = {1999: 'P', 2006: 'M'}[year]
    with archive() as z:
        def mat(name):
            return loadmat(BytesIO(z.read('Data/' + prefix + name + '.mat')), simplify_cells=True)
        db, route = mat('100_db1b'), mat('130_MkDist')
        program = z.read('Data/' + prefix + '130_est.m').decode('latin1')
    # Read the active starting vector (not the estimates) as numbers.
    lines = [s.split('%')[0].strip() for s in program.splitlines()]
    start, = [s for s in lines if s.startswith('theta0=[')]
    initial = np.fromstring(start.split('[')[1].split(']')[0].strip(';'), sep=';')
    df = pd.DataFrame(db['data'], columns=db['textdata']).sort_values('ProdID', ignore_index=True)
    distance = route['data'][route['data'][:, 0].argsort()]
    np.testing.assert_array_equal(df.ProdID, distance[:, 0])
    assert df.ProdID.is_unique and len(df) == {1999: 214809, 2006: 226532}[year]
    df['short'] = distance[:, 2] + distance[:, 3]
    df['long'] = distance[:, 4]
    assert (df.short + df.long == 1).all() and (df.ProdSh > 0).all()
    market = df.MkID.to_numpy(dtype=int) - 1
    owner = df.groupby(['MkID', 'CarrID'], sort=False).ngroup().to_numpy()
    for ids, last in [(market, db['Midx']), (owner, db['Cidx'])]:
        np.testing.assert_array_equal(np.bincount(ids).cumsum(), last)
        assert np.all(np.diff(ids) >= 0)
    assert np.bincount(market, df.ProdSh).max() < 1
    return df, market, owner, initial


def matrices(df, year):
    # Column order of the regressors follows XMat and case 68 of M130_xbMM.
    p, c, d = df.BinFare / 100, df.NoConn, df.Dist / 1000
    x, y, a, b = df.NumDest / 100, df.NdestEnd / 100, df.Hub, df.Hubdest
    l, t, s, u = df.DumLcc, df.FLLAS, df.Slot, df.AvgPop / 1e6
    r, n, h, v = df.NoRoute, df.NoCarr, df.HubConnect, df.Avr_Direct
    one = np.ones(len(df))
    short, long = df.short, df.long
    codes = ({'CO': 3, 'DL': 4, 'HP': 9, 'NW': 13, 'TW': 14, 'UA': 16, 'US': 17, 'WN': 18}
             if year == 1999 else {'B6': 4, 'CO': 5, 'DL': 6, 'NW': 11, 'UA': 15, 'US': 16, 'WN': 17})
    carriers = {'Other': ~df.CarrID.isin([1, *codes.values()])}
    carriers.update({name: df.CarrID == k for name, k in codes.items()})
    # The 2006 programs include B6 in both equations but not in either IV list.
    iv_carriers = [col for name, col in carriers.items() if name != 'B6']
    hub, slot = (a + b + h > 0), (s > 0)
    ranges = [short, d*short, c*short, long, d*long, c*long]
    X = np.column_stack([c, one, x, df.deptalt/90, d, d*d, t, s, *carriers.values()])
    C = np.column_stack([*ranges, hub, slot, *carriers.values()])
    # IV1, IV2 of P130_est and M130_est, up to permutations of columns.
    dep = ((c == 0)*df.DirHat + (c == 2)*df.ConnHat)/90
    shared = [x, y, a, b, l, t, s, u, r, n, d*x, d*y, d*l, d*t, d*u,
              c*x, c*t, c*u, c*r, x*l, x*u, x*r, l*t, l*u, t*r, t*u, s*r, u*r,
              d*s, c*s, x*s, y*s, s*u, df.P25/100, df.P75/100, *iv_carriers,
              y*c, y*x, y*a, y*l, y*t, y*u, y*r, y*v, dep, dep*y, dep*d]
    ZD = np.column_stack([*shared, one, d, c, h, v*d, v*c, v*x, v*b])
    ZS = np.column_stack([*shared, c*l, slot, hub, *ranges])
    labels = ['Fare 1', 'Connection 1', 'Constant 1', 'Fare 2', 'Connection 2', 'Constant 2',
              'Destinations', 'Departures', 'Distance', 'Distance squared', 'Tour', 'Slot',
              *['Demand: ' + k for k in carriers], 'Constant short', 'Distance short',
              'Connection short', 'Constant long', 'Distance long', 'Connection long',
              'HubMC', 'SlotMC', *['Cost: ' + k for k in carriers], 'lambda', 'gamma']
    return p.to_numpy(), c.to_numpy(), X, C, ZD, ZS, labels


def invert(trial, p, c, S, market):
    # Posterior probability of type 1 conditional on purchasing product j.
    # Its log odds separate into a product term and one unknown per market.
    a1, a2, dc, dk, lam, g = trial
    gap = ((a1 - a2)*p + dc*c + dk)/lam
    offset = np.full(market.max() + 1, logit(g))
    total = np.bincount(market, S)
    for iteration in range(40):
        prob = expit(gap + offset[market])
        mass = np.bincount(market, S*prob)
        H1, H2 = mass/g, (total - mass)/(1-g)
        if not (np.all((0 < H1) & (H1 < 1)) and np.all((0 < H2) & (H2 < 1))):
            raise ValueError('Invalid type-level inside share')
        def adjustment(H):
            return np.log(H) - logit(H)/lam
        error = offset - logit(g) - adjustment(H1) + adjustment(H2)
        if np.max(np.abs(error)) < 1e-12:
            break
        slope = np.bincount(market, S*prob*(1-prob))
        def derivative(H):
            return (1 - 1/(lam*(1-H)))/H
        offset -= error/(1 - slope*(derivative(H1)/g + derivative(H2)/(1-g)))
    else:
        raise RuntimeError('Share inversion failed')
    h1, h2 = H1[market], H2[market]
    q1, q2 = S*prob/g, S*(1-prob)/(1-g)
    delta = lam*np.log(q2/h2) + logit(h2) - a2*p
    return delta, q1, q2, h1, h2


def markups(trial, S, owner, q1, q2, h1, h2):
    # Minus the ownership-weighted share Jacobian is diagonal minus two
    # rank-one terms per carrier-market. Solve two totals instead of J prices.
    a1, a2, _, _, lam, g = trial
    b1, b2 = -a1*g*q1/lam, -a2*(1-g)*q2/lam
    v1, v2 = (1-lam*(1-h1))*q1/h1, (1-lam*(1-h2))*q2/h2
    diag = b1 + b2
    def group(v):
        return np.bincount(owner, v/diag)
    A, B = 1-group(v1*b1), -group(v1*b2)
    C, D = -group(v2*b1), 1-group(v2*b2)
    r1, r2 = group(v1*S), group(v2*S)
    det = A*D - B*C
    f1, f2 = (D*r1-B*r2)/det, (A*r2-C*r1)/det
    return (S + b1*f1[owner] + b2*f2[owner])/diag


def outcomes(trial, p, c, S, market, owner):
    delta, *shares = invert(trial, p, c, S, market)
    return delta, p - markups(trial, S, owner, *shares)


def unpack(trial, linear):
    a1, a2, dc, dk, lam, g = trial
    c2, k2 = linear[:2]
    return np.r_[a1, c2+dc, k2+dk, a2, c2, k2, linear[2:], lam, g]


def split(theta):
    return np.r_[theta[0], theta[3], theta[1]-theta[4], theta[2]-theta[5], theta[-2:]], theta[4:-2]


def fit(year):
    df, market, owner, initial = load(year)
    p, c, X, C, ZD, ZS, labels = matrices(df, year)
    S = df.ProdSh.to_numpy()
    N = len(S)
    # A block of linear parameters can be profiled out even under a full weight.
    design = block_diag(ZD.T @ X, ZS.T @ C)/N
    covariance = block_diag(ZD.T @ ZD, ZS.T @ ZS)/N
    trial, _ = split(initial)
    def raw(t):
        delta, cost = outcomes(t, p, c, S, market, owner)
        return np.r_[ZD.T @ delta, ZS.T @ cost]/N
    def scores(t, linear):
        delta, cost = outcomes(t, p, c, S, market, owner)
        xi = delta - X @ linear[:X.shape[1]]
        omega = cost - C @ linear[X.shape[1]:]
        return np.column_stack((ZD*xi[:, None], ZS*omega[:, None]))
    diagnostics = []
    for step in (1, 2):
        L = np.linalg.cholesky(covariance)
        R = solve_triangular(L, np.eye(len(L)), lower=True)
        projection = np.linalg.pinv(R @ design) @ R
        def residual(t):
            b = raw(t)
            return np.sqrt(N)*R @ (b - design @ (projection @ b))
        fit_step = least_squares(residual, trial, x_scale='jac', diff_step=1e-5,
                                 bounds=([-3,-3,-3,-9,.1,.01], [-.001,-.001,3,9,.95,.95]),
                                 max_nfev=70, ftol=1e-11, xtol=1e-10)
        if not fit_step.success:
            raise RuntimeError(fit_step.message)
        trial = fit_step.x
        linear = projection @ raw(trial)
        theta = unpack(trial, linear)
        contributions = scores(trial, linear)
        # The MATLAB programs scale the two criteria differently.
        value = 2*fit_step.cost / (N if step == 1 else np.sqrt(N))
        diagnostics.append(dict(year=year, step=step, evaluations=fit_step.nfev,
                                objective=value, status=fit_step.status,
                                active_bounds=np.count_nonzero(fit_step.active_mask)))
        print(year, step, fit_step.message, value, flush=True)
        if step == 1:
            covariance = contributions.T @ contributions/N
            del contributions
    # Finite differences of the *unprofiled* moments; use market sums for inference.
    def moments(b):
        t, linear = split(b)
        return raw(t) - design @ linear
    eye = np.eye(len(theta))
    G = np.column_stack([(moments(theta+e)-moments(theta-e))/2e-5 for e in 1e-5*eye])
    totals = np.add.reduceat(contributions, np.r_[0, np.flatnonzero(np.diff(market))+1], axis=0)
    clustered = totals.T @ totals/N
    # The authors use the efficient formula with a market-based covariance.
    paper_var = np.linalg.inv(G.T @ np.linalg.solve(clustered, G))/N
    # And the sandwich for the product-based weight actually used to fit step 2.
    left = np.linalg.pinv(R @ G) @ R
    sandwich = left @ clustered @ left.T/N
    result = pd.DataFrame({'parameter': labels, 'estimate': theta,
                           'author_se': np.sqrt(np.diag(paper_var)),
                           'cluster_se': np.sqrt(np.diag(sandwich))})
    result.attrs['diagnostics'] = diagnostics
    DATA.mkdir(exist_ok=True, parents=True)
    result.to_csv(DATA / f'berry_jia_{year}.csv', index=False)
    return result


if __name__ == '__main__':
    import sys
    for year in map(int, sys.argv[1:] or [1999, 2006]):
        fit(year)
