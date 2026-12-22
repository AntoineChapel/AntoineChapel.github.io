"""Replay Episode 3's saved draws with five cross-fitted price learners.

From the repo root in the notebook environment:
    python notebooks/run_optimal_price.py --workers 4
Each completed seed is checkpointed. Exporting the notebook only reads the CSV.
"""
import argparse
import hashlib
import json
import multiprocessing as mp
import os
from pathlib import Path

HERE = Path(__file__).resolve().parent
EP3 = HERE / 'IO_Ep3_Berry.ipynb'
DRAWS = HERE / 'data' / 'berry.npz'
EP4 = HERE / 'IO_Ep4_GMM.ipynb'
PRICE = HERE / 'IO_OptimalPrice.ipynb'
RESULT = HERE / 'data' / 'berry_optimal_price_mc.csv'
BENCHMARKS = ('OLS', 'IV (w only)', '2SLS', 'Two-step GMM',
              'Optimal IV (feasible)', 'Optimal IV (oracle)')
LEARNERS = ('Cross-fitted OLS', 'Cross-fitted Ridge', 'Cross-fitted Lasso',
            'Cross-fitted Random forest', 'Cross-fitted Neural network')
N_SEEDS = 500


def select(path, prefix, stop=None):
    notebook = json.loads(path.read_text())
    cells = [''.join(c['source']) for c in notebook['cells'] if c['cell_type'] == 'code']
    [source] = [c for c in cells if c.startswith(prefix)]
    if stop is not None:
        source, separator, _ = source.partition(stop)
        assert separator, (path, stop)
    return source


# JAX equivalents of the two prediction rules in the Chamberlain notebook for the batched experiment.
# Executed with Episode 3's pricing solver and Episode 4's GMM functions below.
PRICE_BENCHMARKS = """\
def feasible_optimal_price_instrument(data, beta_first_step, return_shares=False):
    alpha_hat = -beta_first_step[0]
    theta_hat = beta_first_step[1:]
    prices = data["prices"].to_numpy()
    shares = data["shares"].to_numpy()

    # Step 2: back out marginal costs from the Bertrand first-order condition
    mc_hat = prices - 1 / (alpha_hat * (1 - shares))

    # Step 3: predict marginal costs with the observed cost shifters
    C = jnp.column_stack([jnp.ones(N), data["x1"].to_numpy(), data["x2"].to_numpy(), data["demand_instruments0"].to_numpy()])
    gamma_hat = jnp.linalg.solve(C.T @ C, C.T @ mc_hat)
    mc_predicted = (C @ gamma_hat).reshape(M, J)

    # Step 4: equilibrium prices when xi = 0 and omega = 0
    characteristics = jnp.array(data[["x1", "x2"]].to_numpy()).reshape(M, J, K)
    v_hat = theta_hat[0] + characteristics @ theta_hat[1:]
    p_star, s_star = solve_prices_many_markets(v_hat, jnp.zeros((M, J)), mc_predicted, alpha_hat, price_damping, num_price_iter)
    assert float(jnp.max(jnp.abs(p_star - mc_predicted - 1 / (alpha_hat * (1 - s_star))))) < 1e-8
    if return_shares:
        return p_star.reshape(-1), s_star.reshape(-1)
    return p_star.reshape(-1)


def oracle_optimal_price_instrument(data, key, num_draws=100):
    characteristics = jnp.array(data[["x1", "x2"]].to_numpy()).reshape(M, J, K)
    w = jnp.array(data["demand_instruments0"].to_numpy()).reshape(M, J)

    # Draws of the unobserved shocks, from their true distribution
    key_xi, key_omega = jax.random.split(key)
    xi_draws = xi_scale * jax.random.normal(key_xi, shape=(num_draws, M, J))
    omega_draws = omega_scale * jax.random.normal(key_omega, shape=(num_draws, M, J))

    # True mean utilities and marginal costs, for each draw
    v = jnp.broadcast_to(theta_true[0] + characteristics @ theta_true[1:], (num_draws, M, J))
    mc_draws = gamma_0 + characteristics @ gamma_x + gamma_w * w + omega_draws

    # Solve the equilibrium for every (draw, market) pair, then average the prices over draws
    p_draws, s_draws = solve_prices_many_markets(
        v.reshape(num_draws * M, J),
        xi_draws.reshape(num_draws * M, J),
        mc_draws.reshape(num_draws * M, J),
        alpha_true,
        price_damping,
        num_price_iter,
    )
    errors = p_draws - mc_draws.reshape(-1, J) - 1 / (alpha_true * (1 - s_draws))
    assert float(jnp.max(jnp.abs(errors))) < 1e-8
    return p_draws.reshape(num_draws, M, J).mean(axis=0).reshape(-1)


def optimal_iv(y, X, price_instrument):
    # Just-identified IV with the instruments (E[p|z], 1, x1, x2): beta = (A'X)^{-1} A'y
    A = jnp.column_stack([price_instrument, X[:, 1:]])
    beta = jnp.linalg.solve(A.T @ X, A.T @ y)
    se = gmm_standard_errors(beta, y, X, A, jnp.eye(X.shape[1]))
    return beta, se
"""


def sources():
    setup = [select(EP4, 'import jax'), select(EP3, 'key = jax.random.key(123)'),
             select(EP3, '@jax.jit\ndef market_shares_one_market'),
             select(EP3, 'def solve_prices_one_market'),
             select(EP4, 'def build_arrays', '\n\ny, X, Z_just, Z_over ='),
             select(EP4, 'def sample_moments'),
             PRICE_BENCHMARKS]
    learning = [('import optax', None), ('@jax.jit\ndef lasso_path', None),
                ('def grow_tree', None), ('def init_network', None),
                ('learners = ', '\n\n\nfeatures =')]
    return (setup + [select(PRICE, *spec) for spec in learning])


def initialize(cells, cpus):
    global model
    # One CPU per process on Linux, to avoid competing JAX/BLAS thread pools.
    if cpus and hasattr(os, 'sched_setaffinity'):
        cpu = cpus.get()
        os.sched_setaffinity(0, {cpu})
    for name in ('OPENBLAS_NUM_THREADS', 'OMP_NUM_THREADS', 'MKL_NUM_THREADS'):
        os.environ[name] = '1'
    os.environ['JAX_PLATFORMS'] = 'cpu'
    model = {}
    for source in cells:
        exec(compile(source, '<local notebook cell>', 'exec'), model)
    with model['np'].load(DRAWS) as fields:
        model['berry'] = model['pd'].DataFrame(dict(fields.items())).set_index('seed')
    model['N'] = model['M'] * model['J']


def one_seed(seed):
    np, jnp, jax = (model[k] for k in ('np', 'jnp', 'jax'))
    sim = model['berry'].loc[seed]
    y, X, Z_just, Z_over = model['build_arrays'](sim)
    n = len(y)
    gmm = model['gmm_estimate']
    solve = jnp.linalg.solve
    b_ols = solve(X.T @ X, X.T @ y)
    b_iv = solve(Z_just.T @ X, Z_just.T @ y)
    b_2sls = gmm(y, X, Z_over, jnp.linalg.inv(Z_over.T @ Z_over / n))
    W = jnp.linalg.inv(model['moment_covariance'](b_2sls, y, X, Z_over))
    b_gmm = gmm(y, X, Z_over, W)
    p_star = model['feasible_optimal_price_instrument'](sim, b_2sls)
    p_oracle = model['oracle_optimal_price_instrument'](sim, jax.random.key(10_000 + seed))
    optimal_iv = model['optimal_iv']
    b_star, _ = optimal_iv(y, X, p_star)
    b_oracle, _ = optimal_iv(y, X, p_oracle)
    rows = [{'seed': seed, 'method': name, 'price': float(beta[0]), 'price_r2': None}
            for name, beta in zip(BENCHMARKS, (b_ols, b_iv, b_2sls, b_gmm, b_star, b_oracle))]

    y, X = np.asarray(y, dtype=float), np.asarray(X, dtype=float)
    p = X[:, 0]
    features = sim[['x1', 'x2', 'demand_instruments0', 'demand_instruments1',
                    'demand_instruments2']].to_numpy(dtype=float)
    predictions = model['cross_fitted_prices'](features, p, sim['market_ids'].to_numpy())
    for method, price_iv in predictions.items():
        A = np.column_stack([price_iv, X[:, 1:]])
        b = np.linalg.solve(A.T @ X, A.T @ y)
        r2 = 1 - np.mean((p - price_iv)**2) / np.var(p)
        rows.append({'seed': seed, 'method': f'Cross-fitted {method}',
                     'price': float(b[0]), 'price_r2': float(r2)})
    return seed, rows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--workers', type=int, default=1)
    parser.add_argument('--count', type=int, default=N_SEEDS)
    parser.add_argument('--assemble', action='store_true', help='Read existing checkpoints only')
    args = parser.parse_args()
    if not 1 <= args.count <= N_SEEDS or args.workers < 1:
        parser.error('require 1–500 seeds and at least one worker')
    cells = sources()
    digest = hashlib.sha256('\n'.join(cells).encode() + Path(__file__).read_bytes() + DRAWS.read_bytes()).hexdigest()
    cache = HERE / 'data' / '.berry_price_checkpoints' / digest[:16]
    cache.mkdir(parents=True, exist_ok=True)
    seeds = range(args.count)
    missing = [seed for seed in seeds if not (cache / f'{seed}.json').is_file()]
    done = len(seeds) - len(missing)
    print(f'{done}/{len(seeds)} seeds already checkpointed ({digest[:16]})', flush=True)

    def save(result):
        nonlocal done
        seed, records = result
        dest = cache / f'{seed}.json'
        tmp = dest.with_suffix(f'.{os.getpid()}.tmp')
        tmp.write_text(json.dumps(records, allow_nan=False) + '\n')
        tmp.replace(dest)
        done += 1
        if done == 1 or done % 10 == 0 or done == len(seeds):
            print(f'Saved {done}/{len(seeds)} seeds', flush=True)

    if missing and args.assemble:
        parser.error(f'{len(missing)} seeds are missing')
    if missing and args.workers == 1:
        initialize(cells, None)
        for seed in missing:
            save(one_seed(seed))
    elif missing:
        ctx = mp.get_context('spawn')
        available = sorted(os.sched_getaffinity(0)) if hasattr(os, 'sched_getaffinity') else []
        if available and args.workers > len(available):
            parser.error('worker count exceeds available CPUs')
        cpus = ctx.Queue() if available else None
        if cpus is not None:
            for core in available[:args.workers]:
                cpus.put(core)
        with ctx.Pool(args.workers, initialize, (cells, cpus)) as pool:
            for result in pool.imap_unordered(one_seed, missing):
                save(result)
    if args.count != N_SEEDS:
        return

    import csv
    rows = []
    for seed in seeds:
        records = json.loads((cache / f'{seed}.json').read_text())
        assert tuple(r['method'] for r in records) == BENCHMARKS + LEARNERS
        assert all(r['seed'] == seed for r in records)
        rows.extend(records)
    tmp = RESULT.with_suffix(f'.{os.getpid()}.tmp')
    with tmp.open('w', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=('seed', 'method', 'price', 'price_r2'),
                                lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)
    tmp.replace(RESULT)
    print(f'Wrote {len(rows)} results to {RESULT}', flush=True)


if __name__ == '__main__':
    main()
