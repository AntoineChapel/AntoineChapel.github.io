"""Run the notebooks of the site and export them to HTML pages with the site navigation.

Usage (from the repository root, with the environment of notebooks/requirements.txt):
    python notebooks/export.py IO_Ep4_GMM            # execute + export one notebook
    python notebooks/export.py --all                 # execute + export every notebook below
    python notebooks/export.py --no-execute IO_Ep4_GMM  # export only (e.g. after a markdown edit)
"""
from html import escape
import json
import os
import re
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent

# notebook name -> (output HTML, page title, series id used by notebook-nav.js)
PAGES = {
    "Search_Ep1_EPT": ("EmpiricalSearch/Search_Ep1.html", "Empirical Search, Episode 1: The Eventual Purchase Theorem", "empirical-search"),
    "Search_Ep2_Demand": ("EmpiricalSearch/Search_Ep2.html", "Empirical Search, Episode 2: Estimating demand with exogenous prices", "empirical-search"),
    "CausalML_Ep1_PLR": ("CausalML/CausalML_Ep1.html", "Causal ML, Episode 1: Partially linear regression with Lasso", "causal-ml"),
    "CausalML_Ep2_Forest": ("CausalML/CausalML_Ep2.html", "Causal ML, Episode 2: Random forests", "causal-ml"),
    "CausalML_Ep3_Network": ("CausalML/CausalML_Ep3.html", "Causal ML, Episode 3: Neural networks", "causal-ml"),
    "Matching_Ep1_ChooSiow": ("Matching/Matching_Ep1.html", "Matching Estimation, Episode 1: Choo–Siow", "matching-estimation"),
    "Matching_Ep2_GalichonSalanie": ("Matching/Matching_Ep2.html", "Matching Estimation, Episode 2: Parametric Estimation -- Galichon and Salanié 2022", "matching-estimation"),
    "Matching_Ep3_Fox": ("Matching/Matching_Ep3.html", "Matching Estimation, Episode 3: Fox", "matching-estimation"),
    "IO_Ep1_MLE": ("EmpiricalIO/IO_Ep1.html", "Empirical IO, Episode 1: Maximum Likelihood Refresher", "empirical-io"),
    "IO_Ep2_Logit": ("EmpiricalIO/IO_Ep2.html", "Empirical IO, Episode 2: Multinomial Logit", "empirical-io"),
    "IO_Ep3_Berry": ("EmpiricalIO/IO_Ep3.html", "Empirical IO, Episode 3: Berry (1994)", "empirical-io"),
    "IO_Ep4_GMM": ("EmpiricalIO/IO_Ep4.html", "Empirical IO, Episode 4: GMM Refresher", "empirical-io"),
    "IO_Ep5_Multiproduct": ("EmpiricalIO/IO_Ep5.html", "Empirical IO, Episode 5: Berry with multiproduct firms", "empirical-io"),
    "IO_Ep6_Supply": ("EmpiricalIO/IO_Ep6.html", "Empirical IO, Episode 6: Estimating Demand and Supply Simultaneously", "empirical-io"),
    "IO_Ep5_Chamberlain": ("EmpiricalIO/IO_Chamberlain.html", "Empirical IO, Episode 7: Chamberlain Optimal Instruments", "empirical-io"),
    "IO_Ep8_BLP": ("EmpiricalIO/IO_Ep8.html", "Empirical IO, Episode 8: Berry, Levinsohn and Pakes (1995)", "empirical-io"),
    "IO_Ep5b_MLInstruments": ("EmpiricalIO/IO_Ep5b.html", "Empirical IO, Experimental: Machine-learned optimal instruments", "empirical-io"),
    "IO_OptimalPrice": ("EmpiricalIO/IO_OptimalPrice.html", "Empirical IO: Learning the Expected-Price Instrument", "empirical-io"),
    "Bayes_Ep1_Binary": ("BayesSeries/Bayes_Ep1.html", "Bayesian Methods, Episode 1: The mean of binary data", "bayesian-methods"),
    "Bayes_Ep2_Logit": ("BayesSeries/Bayes_Ep2.html", "Bayesian Methods, Episode 2: Multinomial Discrete Choice", "bayesian-methods"),
    "Bayes_Ep3_QuasiBayesGMM": ("BayesSeries/Bayes_Ep3.html", "Bayesian Methods, Episode 3: Quasi-Bayesian GMM", "bayesian-methods"),
}


def nav_block(series):
    return (
        "<!-- site-home-bar -->\n"
        '<link rel="stylesheet" href="/notebook-nav.css" />\n'
        f'<nav class="ac-homebar" data-series="{series}" aria-label="Site navigation">'
        f'<a class="ac-back" href="/codes.html#{series}">&larr; Notes and Code</a>'
        '<a class="ac-name" href="/">Antoine Chapel</a></nav>\n'
        '<script src="/notebook-nav.js" defer></script>\n'
        "<!-- /site-home-bar -->\n"
    )


def jupyter(*args):
    exe = Path(sys.executable).with_name("jupyter")
    env = dict(os.environ, JAX_PLATFORMS="cpu")  # all notebooks run on CPU (silences the GPU warning)
    subprocess.run([str(exe), "nbconvert", *args], check=True, cwd=REPO, env=env)


def export(name, execute=True):
    out, title, series = PAGES[name]
    notebook = f"notebooks/{name}.ipynb"
    if execute:
        jupyter("--to", "notebook", "--execute", "--inplace",
                "--ExecutePreprocessor.timeout=3600", "--ExecutePreprocessor.kernel_name=python3", notebook)
    out = REPO / out
    jupyter("--to", "html", "--output-dir", str(out.parent), "--output", out.stem, notebook)
    page = out.read_text()
    # The Lab template ignores figure descriptions. Keep them on the cell so
    # that they survive re-execution, and fill only that cell's placeholder.
    placeholder = 'alt="No description has been provided for this image"'
    for cell in json.loads((REPO / notebook).read_text())["cells"]:
        alt = cell.get("metadata", {}).get("alt")
        if not alt or not cell.get("id"):
            continue
        before, marker, rest = page.partition(f'id="cell-id={cell["id"]}"')
        if marker:
            block, sep, after = rest.partition('id="cell-id=')
            block = block.replace(placeholder, f'alt="{escape(alt)}"', 1)
            page = before + marker + block + sep + after
    theme = '<script src="/theme.js"></script>\n<link rel="stylesheet" href="/theme.css" />\n'
    page = page.replace("<title>", theme + "<title>", 1)
    body = re.search(r"<body[^>]*>\n?", page)
    page = page[:body.end()] + nav_block(series) + page[body.end():]
    page = re.sub(r"<title>[^<]*</title>", f"<title>{title}</title>", page, count=1)
    out.write_text(page)
    print(f"exported {notebook} -> {out.relative_to(REPO)}")


if __name__ == "__main__":
    args = sys.argv[1:]
    execute = "--no-execute" not in args
    names = [a for a in args if not a.startswith("--")]
    if "--all" in args:
        names = [n for n in PAGES if (REPO / f"notebooks/{n}.ipynb").exists()]
    for name in names:
        export(name, execute)
