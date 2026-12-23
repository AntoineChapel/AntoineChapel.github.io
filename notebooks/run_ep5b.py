"""Run the cost uncertainty experiment and checkpoint each completed seed.

From the repository root with notebooks/requirements.txt installed:
    python notebooks/run_ep5b.py
Use --count 1 for a smoke test; omit it to complete the saved comparison.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path

for variable in ('OMP_NUM_THREADS', 'MKL_NUM_THREADS', 'OPENBLAS_NUM_THREADS'):
    os.environ[variable] = '1'

import nbformat
from importlib.metadata import version

HERE = Path(__file__).resolve().parent
NOTEBOOK = HERE / 'IO_Ep5b_MLInstruments.ipynb'
RESULT = HERE / 'data' / 'price_risk.csv'
CHECKPOINT = HERE / 'data' / '.ep5b_checkpoints'


def load_model():
    notebook = nbformat.read(NOTEBOOK, as_version=4)
    sources = [cell.source for cell in notebook.cells
               if cell.cell_type == 'code' and 'estimation' in cell.metadata.get('tags', [])]
    assert sources, 'No estimation cells found'
    namespace = {}
    for source in sources:
        exec(compile(source, str(NOTEBOOK), 'exec'), namespace)
    versions = [version(name) for name in ['numpy', 'pandas', 'scipy']]
    digest = hashlib.sha256('\n'.join(sources + versions).encode() + Path(__file__).read_bytes()).hexdigest()
    return namespace, digest


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--count', type=int, help='Only process the first N seeds')
    parser.add_argument('--start', type=int, default=0, help='Skip the first N seeds (for disjoint batches)')
    parser.add_argument('--assemble', action='store_true', help='Only build the CSV; never estimate missing seeds')
    args = parser.parse_args()
    model, digest = load_model()
    seeds, methods = list(model['SEEDS']), model['METHODS']
    expected = [(n, risk, m) for n in model['SIZES'] for risk in (True, False) for m in methods]
    count = args.count if args.count is not None else len(seeds) - args.start
    if not 0 <= args.start < len(seeds) or not 1 <= count <= len(seeds) - args.start:
        parser.error('--start and --count must select a nonempty slice of the seed list')
    if args.assemble and (args.start != 0 or count != len(seeds)):
        parser.error('--assemble requires the full seed list')
    cache = CHECKPOINT / digest[:16]
    cache.mkdir(parents=True, exist_ok=True)
    rows = []
    for seed in seeds[args.start:args.start + count]:
        file = cache / f'{seed}.json'
        if file.exists():
            record = json.loads(file.read_text())
        elif args.assemble:
            raise SystemExit(f'Missing checkpoint for seed {seed} ({digest[:16]})')
        else:
            estimates = model['compare_one_dataset'](seed)
            record = {'digest': digest, 'rows': estimates}
            tmp = file.with_suffix(f'.{os.getpid()}.tmp')
            tmp.write_text(json.dumps(record, allow_nan=False) + '\n')
            tmp.replace(file)
            if seed % 20 == 0:
                print(f'Completed seed {seed}', flush=True)
        assert record['digest'] == digest
        estimates = record['rows']
        assert [(r['markets'], r['seasonal'], r['method']) for r in estimates] == expected
        assert all(r['seed'] == seed for r in estimates)
        rows.extend(estimates)
    if len(rows) == len(seeds) * len(expected):
        tmp = RESULT.with_suffix(f'.{os.getpid()}.tmp')
        model['pd'].DataFrame(rows).to_csv(tmp, index=False, lineterminator='\n')
        tmp.replace(RESULT)
        print(f'Wrote {len(rows)} rows to {RESULT}', flush=True)
    else:
        print(f'Saved {len(rows) // len(expected)} of {len(seeds)} seeds; final CSV not changed', flush=True)


if __name__ == '__main__':
    main()
