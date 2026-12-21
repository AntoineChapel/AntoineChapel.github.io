// Navigation for the notebook series: sidebar with the episodes of the series,
// and previous/next buttons at the bottom of each notebook.
// To add an episode, add a line to the matching list below.
(function () {
    var SERIES = {
        "matching-estimation": {
            title: "Matching Estimation",
            home: "/codes.html#matching-estimation",
            items: [
                ["/Matching/Matching_Ep1.html", "Episode 1", "Choo–Siow"],
                ["/Matching/Matching_Ep2.html", "Episode 2", "Galichon–Salanié"],
                ["/Matching/Matching_Ep3.html", "Episode 3", "Fox\u00a0🚧"],
            ],
        },
        "empirical-io": {
            title: "Empirical IO",
            home: "/codes.html#empirical-io",
            items: [
                ["/EmpiricalIO/IO_Ep1.html", "Episode 1", "Maximum Likelihood Refresher"],
                ["/EmpiricalIO/IO_Ep2.html", "Episode 2", "Multinomial Logit"],
                ["/EmpiricalIO/IO_Ep3.html", "Episode 3", "Berry (1994)"],
                ["/EmpiricalIO/IO_Ep4.html", "Episode 4", "GMM Refresher"],
                ["/EmpiricalIO/IO_Ep5.html", "Episode 5", "Chamberlain Optimal Instruments"],
                ["/EmpiricalIO/IO_Ep6.html", "Episode 6", "Estimating Demand and Supply Simultaneously"],
                ["/EmpiricalIO/IO_Ep7.html", "Episode 7", "Generalized Extreme Value Models (GEV)\u00a0🚧"],
                ["/EmpiricalIO/IO_Ep8.html", "Episode 8", "Berry, Levinsohn and Pakes (1995)\u00a0🚧"],
                ["/EmpiricalIO/IO_Ep9.html", "Episode 9", "Berry and Jia (2010): Airline Demand and Supply\u00a0🚧"],
                ["/EmpiricalIO/IO_Ep10.html", "Episode 10", "MPEC\u00a0🚧"],
                ["/EmpiricalIO/IO_Ep11.html", "Episode 11", "Merger Simulation\u00a0🚧"],
                ["/EmpiricalIO/IO_Ep12.html", "Episode 12", "Berry (1992): Static Entry Games\u00a0🚧"],
            ],
            experimental: [
                ["/EmpiricalIO/IO_OptimalPrice.html", "Optional reading", "Learning the Expected-Price Instrument"],
            ],
        },
        "bayesian-methods": {
            title: "Bayesian Methods",
            home: "/codes.html#bayesian-methods",
            items: [
                ["/BayesSeries/Bayes_Ep1.html", "Episode 1", "Mean of Binary Data"],
                ["/BayesSeries/Bayes_Ep2.html", "Episode 2", "Multinomial Discrete Choice"],
                ["/BayesSeries/Bayes_Ep3.html", "Episode 3", "Quasi-Bayesian GMM for Berry (1994)"],
            ],
        },
        "math-econ-code": {
            title: "Math+Econ+Code Materials",
            home: "/codes.html#math-econ-code",
            items: [
                ["/MathEconCode/mec1_python.html", "Lecture 1", "Introduction to Python"],
                ["/MathEconCode/mec2_opti.html", "Lecture 2", "Optimization"],
                ["/MathEconCode/mec3_dynprog.html", "Lecture 3", "Dynamic Programming"],
                ["/MathEconCode/mec4_numopt.html", "Lecture 4", "Numerical Methods for Optimization"],
                ["/MathEconCode/mec5_maxlik.html", "Lecture 5", "Maximum Likelihood and Discrete Choice"],
                ["/MathEconCode/mec6_blprust.html", "Lecture 6", "Nested Fixed-Point Algorithms: BLP, Rust"],
            ],
        },
    };

    var bar = document.querySelector(".ac-homebar");
    if (!bar) return;
    var series = SERIES[bar.getAttribute("data-series")];
    if (!series) return;

    var path = window.location.pathname;
    // Resolve older section bookmarks without hijacking shared headings.
    var previous = {
        "5": {
            "Episode-4:-GMM-Refresher": "4#Episode-4:-GMM-Refresher",
            "The-Generalized-Method-of-Moments": "4#The-Generalized-Method-of-Moments",
            "How-precise-is-the-estimate-?": "4#How-precise-is-the-estimate-?",
            "OLS-as-GMM": "4#OLS-as-GMM",
            "IV-GMM": "4#IV-GMM",
            "Just-identified-vs.-over-identified": "4#Just-identified-vs.-over-identified",
            "Testing-the-over-identifying-restrictions": "4#Testing-the-over-identifying-restrictions",
            "Back-to-Berry-(1994)": "4#Back-to-Berry-(1994)",
            "OLS,-written-as-GMM": "4#OLS,-written-as-GMM",
            "Just-identified-IV": "4#Just-identified-IV",
            "Over-identified-IV:-2SLS-and-the-efficient-weighting-matrix": "4#Over-identified-IV:-2SLS-and-the-efficient-weighting-matrix",
            "Testing-the-over-identifying-restrictions-on-our-sample": "4#Testing-the-over-identifying-restrictions-on-our-sample",
            "Repeating-the-experiment": "4#Repeating-the-experiment",
            "Takeaways": "4#Takeaways",
            "References": "4#References",
            "Episode-5:-Estimating-Demand-and-Supply-Simultaneously": "6#Episode-6:-Estimating-Demand-and-Supply-Simultaneously",
            "Data-Simulation": "6#The-data-from-Episode-3",
            "Recovering-Marginal-Costs": "6#Recovering-Marginal-Costs",
            "Estimation:-Adding-a-Supply-Side": "6#Estimation:-Adding-a-Supply-Side",
            "What-instruments-can-we-use-?": "6#What-instruments-can-we-use-?",
            "Estimating-the-Two-Equations-Simultaneously": "6#Estimating-the-Two-Equations-Simultaneously",
            "First-step": "6#First-step",
            "Second-step": "6#Second-step",
            "Standard-errors": "6#Standard-errors",
            "Estimation-with-PyBLP": "6#Estimation-with-PyBLP",
            "Monte-Carlo:-Demand-Only-vs.-Demand-and-Supply": "6#Monte-Carlo:-Demand-Only-vs.-Demand-and-Supply",
            "Where-this-approach-comes-from": "6#Where-this-approach-comes-from",
            "Adding-supply-moments-and-optimal-instruments": "6#Estimating-the-Two-Equations-Simultaneously",
            "Hansen's-J-test": "4#Testing-the-over-identifying-restrictions-on-our-sample",
            "Optimal-instruments": "5#Chamberlain-optimal-instruments"
        },
        "4": {
            "Optimal-instruments": "5#Chamberlain-optimal-instruments",
            "Chamberlain-optimal-instruments": "5#Chamberlain-optimal-instruments",
            "Episode-5:-Estimating-Demand-and-Supply-Simultaneously": "6#Episode-6:-Estimating-Demand-and-Supply-Simultaneously",
            "Data-Simulation": "6#The-data-from-Episode-3",
            "Recovering-Marginal-Costs": "6#Recovering-Marginal-Costs",
            "Estimation:-Adding-a-Supply-Side": "6#Estimation:-Adding-a-Supply-Side",
            "What-instruments-can-we-use-?": "6#What-instruments-can-we-use-?",
            "Estimating-the-Two-Equations-Simultaneously": "6#Estimating-the-Two-Equations-Simultaneously",
            "First-step": "6#First-step",
            "Second-step": "6#Second-step",
            "Standard-errors": "6#Standard-errors",
            "Estimation-with-PyBLP": "6#Estimation-with-PyBLP",
            "Monte-Carlo:-Demand-Only-vs.-Demand-and-Supply": "6#Monte-Carlo:-Demand-Only-vs.-Demand-and-Supply",
            "Where-this-approach-comes-from": "6#Where-this-approach-comes-from"
        },
        "6": {
            "Episode-6:-Generalized-Extreme-Value-Models-(GEV)": "7#Episode-7:-Generalized-Extreme-Value-Models-(GEV)",
            "Where-do-the-customers-go-?": "7#Where-do-the-customers-go-?",
            "What-is-a-GEV-model-?": "7#What-is-a-GEV-model-?",
            "Why-would-we-want-to-write-the-distribution-this-way-?": "7#Why-would-we-want-to-write-the-distribution-this-way-?",
            "Logit-is-a-special-case": "7#Logit-is-a-special-case",
            "Nested-logit": "7#Nested-logit",
            "Mixed-logit:-who-was-buying-A-?": "7#Mixed-logit:-who-was-buying-A-?",
            "Davis-and-Schiraldi's-flexible-coefficient-MNL": "7#Davis-and-Schiraldi's-flexible-coefficient-MNL",
            "Could-we-have-chosen-a-model-from-the-initial-shares-?": "7#Could-we-have-chosen-a-model-from-the-initial-shares-?",
            "Where-this-approach-comes-from": "7#Where-this-approach-comes-from",
            "Episode-6:-BLP": "8#Episode-8:-Berry,-Levinsohn-and-Pakes-(1995)",
            "Why-random-coefficients?-Substitution-patterns": "8#Why-random-coefficients?-Substitution-patterns",
            "The-random-coefficients-logit-model": "8#The-random-coefficients-logit-model",
            "The-same-utility-in-matrix-notation": "8#The-same-utility-in-matrix-notation",
            "From-consumer-choices-to-market-shares": "8#From-consumer-choices-to-market-shares",
            "Estimation:-the-nested-fixed-point-(NFXP)": "8#Estimation:-the-nested-fixed-point-(NFXP)",
            "Inner-loop:-match-the-observed-shares": "8#Inner-loop:-match-the-observed-shares",
            "Outer-loop:-compare-trials-using-the-IV-moments": "8#Outer-loop:-compare-trials-using-the-IV-moments",
            "The-gradient-used-in-the-code": "8#The-gradient-used-in-the-code",
            "Two-step-efficient-GMM,-standard-errors-and-instruments": "8#Two-step-efficient-GMM,-standard-errors-and-instruments",
            "Simulation": "8#Simulation",
            "Instruments": "8#Instruments",
            "Benchmark:-the-plain-logit-model": "8#Benchmark:-the-plain-logit-model",
            "The-NFXP-estimator,-by-hand": "8#The-NFXP-estimator,-by-hand",
            "Step-1:-GMM-with-$W-=-(Z'Z/N)^{-1}$": "8#Step-1:-GMM-with-$W-=-(Z'Z/N)%5E%7B-1%7D$",
            "Step-2:-efficient-GMM": "8#Step-2:-efficient-GMM",
            "Substitution-patterns:-logit-vs.-BLP": "8#Substitution-patterns:-logit-vs.-BLP",
            "Adding-the-supply-side": "8#Adding-the-supply-side",
            "Two-step-GMM-with-demand-and-supply": "8#Two-step-GMM-with-demand-and-supply",
            "Optimal-instruments": "8#Optimal-instruments",
            "Demand-only": "8#Demand-only",
            "Demand-and-supply-together": "8#Demand-and-supply-together",
            "Benchmark:-PyBLP": "8#Benchmark:-PyBLP",
            "PyBLP-with-a-supply-side": "8#PyBLP-with-a-supply-side",
            "Takeaways": "8#Takeaways",
            "Next-episode": "8#Next-episode",
            "References": "8#References"
        },
        "7": {
            "Episode-7:-BLP": "8#Episode-8:-Berry,-Levinsohn-and-Pakes-(1995)",
            "Why-random-coefficients?-Substitution-patterns": "8#Why-random-coefficients?-Substitution-patterns",
            "The-random-coefficients-logit-model": "8#The-random-coefficients-logit-model",
            "The-same-utility-in-matrix-notation": "8#The-same-utility-in-matrix-notation",
            "From-consumer-choices-to-market-shares": "8#From-consumer-choices-to-market-shares",
            "Estimation:-the-nested-fixed-point-(NFXP)": "8#Estimation:-the-nested-fixed-point-(NFXP)",
            "Inner-loop:-match-the-observed-shares": "8#Inner-loop:-match-the-observed-shares",
            "Outer-loop:-compare-trials-using-the-IV-moments": "8#Outer-loop:-compare-trials-using-the-IV-moments",
            "The-gradient-used-in-the-code": "8#The-gradient-used-in-the-code",
            "Two-step-efficient-GMM,-standard-errors-and-instruments": "8#Two-step-efficient-GMM,-standard-errors-and-instruments",
            "Simulation": "8#Simulation",
            "Instruments": "8#Instruments",
            "Benchmark:-the-plain-logit-model": "8#Benchmark:-the-plain-logit-model",
            "The-NFXP-estimator,-by-hand": "8#The-NFXP-estimator,-by-hand",
            "Step-1:-GMM-with-$W-=-(Z'Z/N)^{-1}$": "8#Step-1:-GMM-with-$W-=-(Z'Z/N)%5E%7B-1%7D$",
            "Step-2:-efficient-GMM": "8#Step-2:-efficient-GMM",
            "Substitution-patterns:-logit-vs.-BLP": "8#Substitution-patterns:-logit-vs.-BLP",
            "Adding-the-supply-side": "8#Adding-the-supply-side",
            "Two-step-GMM-with-demand-and-supply": "8#Two-step-GMM-with-demand-and-supply",
            "Optimal-instruments": "8#Optimal-instruments",
            "Demand-only": "8#Demand-only",
            "Demand-and-supply-together": "8#Demand-and-supply-together",
            "Benchmark:-PyBLP": "8#Benchmark:-PyBLP",
            "PyBLP-with-a-supply-side": "8#PyBLP-with-a-supply-side",
            "Takeaways": "10#Takeaways",
            "Next-episode": "10#Next-episode",
            "References": "10#References",
            "Episode-7:-MPEC": "10#Episode-10:-MPEC",
            "The-principle": "10#The-principle",
            "BLP-as-an-MPEC": "10#BLP-as-an-MPEC",
            "The-data-and-the-NFXP-estimator-of-Episode-6": "10#The-data-and-the-NFXP-estimator-of-Episode-8",
            "The-MPEC-estimator": "10#The-MPEC-estimator",
            "NFXP-vs.-MPEC": "10#NFXP-vs.-MPEC",
            "The-inner-tolerance-of-NFXP": "10#The-inner-tolerance-of-NFXP",
            "A-remark-on-the-sign-of-the-standard-deviations": "10#A-remark-on-the-sign-of-the-standard-deviations"
        },
        "8": {
            "Episode-8:-BLP": "8#Episode-8:-Berry,-Levinsohn-and-Pakes-(1995)",
            "Episode-8:-MPEC": "10#Episode-10:-MPEC",
            "The-principle": "10#The-principle",
            "BLP-as-an-MPEC": "10#BLP-as-an-MPEC",
            "The-data-and-the-NFXP-estimator-of-Episode-7": "10#The-data-and-the-NFXP-estimator-of-Episode-8",
            "The-MPEC-estimator": "10#The-MPEC-estimator",
            "NFXP-vs.-MPEC": "10#NFXP-vs.-MPEC",
            "The-inner-tolerance-of-NFXP": "10#The-inner-tolerance-of-NFXP",
            "A-remark-on-the-sign-of-the-standard-deviations": "10#A-remark-on-the-sign-of-the-standard-deviations",
            "Takeaways": "11#Takeaways",
            "Next-episode": "10#Next-episode",
            "References": "11#References",
            "Episode-8:-Merger-Simulation": "11#Episode-11:-Merger-Simulation",
            "Theory": "11#Theory",
            "Multi-product-Bertrand-Nash-pricing": "11#Multi-product-Bertrand-Nash-pricing",
            "Is-the-old-price-still-optimal-?": "11#Is-the-old-price-still-optimal-?",
            "Merger-simulation-in-three-steps": "11#Merger-simulation-in-three-steps",
            "Welfare": "11#Welfare",
            "A-merger-in-our-simulated-markets": "11#A-merger-in-our-simulated-markets",
            "Consumer-surplus": "11#Consumer-surplus",
            "A-check-with-PyBLP": "11#A-check-with-PyBLP",
            "Nevo's-cereal-data,-with-PyBLP": "11#Nevo's-cereal-data,-with-PyBLP",
            "Elasticities,-costs-and-markups": "11#Elasticities,-costs-and-markups",
            "Simulating-a-merger": "11#Simulating-a-merger"
        },
        "9": {
            "Episode-9:-Merger-Simulation": "11#Episode-11:-Merger-Simulation",
            "Theory": "11#Theory",
            "Multi-product-Bertrand-Nash-pricing": "11#Multi-product-Bertrand-Nash-pricing",
            "Is-the-old-price-still-optimal-?": "11#Is-the-old-price-still-optimal-?",
            "Merger-simulation-in-three-steps": "11#Merger-simulation-in-three-steps",
            "Welfare": "11#Welfare",
            "A-merger-in-our-simulated-markets": "11#A-merger-in-our-simulated-markets",
            "Consumer-surplus": "11#Consumer-surplus",
            "A-check-with-PyBLP": "11#A-check-with-PyBLP",
            "Nevo's-cereal-data,-with-PyBLP": "11#Nevo's-cereal-data,-with-PyBLP",
            "Elasticities,-costs-and-markups": "11#Elasticities,-costs-and-markups",
            "Simulating-a-merger": "11#Simulating-a-merger",
            "Takeaways": "11#Takeaways",
            "References": "11#References"
        },
        "3": {
            "Estimation:-Adding-a-Supply-Side": "6#Estimation:-Adding-a-Supply-Side"
        }
    };
    var episode = path.match(/^\/EmpiricalIO\/IO_Ep(\d+)\.html$/);
    if (episode && window.location.hash) {
        var fragment = window.location.hash.slice(1);
        try { fragment = decodeURIComponent(fragment); } catch (e) { /* Keep malformed fragments as-is. */ }
        var redirects = previous[episode[1]];
        if (redirects && Object.prototype.hasOwnProperty.call(redirects, fragment) && !document.getElementById(fragment)) {
            var target = redirects[fragment].split("#");
            // A same-page fragment change does not reload the script. Still build the sidebar and pager.
            window.location.replace("/EmpiricalIO/IO_Ep" + target[0] + ".html" + window.location.search + "#" + encodeURIComponent(target[1]));
            if (target[0] !== episode[1]) return;
        }
    }
    var current = -1;
    series.items.forEach(function (item, i) {
        if (path === item[0]) current = i;
    });

    function el(tag, attrs, children) {
        var node = document.createElement(tag);
        Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
        (children || []).forEach(function (c) {
            node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
        });
        return node;
    }

    // Section headings of the current notebook (h2), shown under the current episode
    function headingLinks() {
        var list = el("ul", { class: "ac-toc" });
        var firstCell = document.querySelector(".jp-Cell");
        document.querySelectorAll(".jp-RenderedMarkdown h2[id]").forEach(function (h) {
            if (firstCell && firstCell.contains(h)) return; // skip the title block (title, author)
            var text = h.textContent.replace(/¶\s*$/, "").trim();
            list.appendChild(el("li", {}, [el("a", { href: "#" + h.id }, [text])]));
        });
        return list.children.length ? list : null;
    }

    // Sidebar
    var bayes = SERIES["bayesian-methods"];
    var sidebarSeries = series === bayes ? SERIES["empirical-io"] : series;
    var sidebar = el("aside", { class: "ac-sidebar", id: "ac-sidebar", "aria-label": sidebarSeries.title });
    sidebar.appendChild(el("a", { class: "ac-series", href: sidebarSeries.home }, [sidebarSeries.title]));
    function episodeList(items, tag) {
        var list = el(tag, { class: "ac-episodes" });
        items.forEach(function (item) {
            var link = el("a", { href: item[0] }, [el("span", { class: "ac-ep" }, [item[1]]), item[2]]);
            var li = el("li", {}, [link]);
            if (path === item[0]) {
                link.setAttribute("aria-current", "page");
                var toc = headingLinks();
                if (toc) li.appendChild(toc);
            }
            list.appendChild(li);
        });
        return list;
    }
    if (series !== bayes) sidebar.appendChild(episodeList(series.items, "ol"));
    if (sidebarSeries.experimental) {
        // List Bayesian notebooks here without changing their own previous/next sequence.
        var bayesLinks = bayes.items.map(function (item) {
            return [item[0], bayes.title + " · " + item[1], item[2]];
        });
        sidebar.appendChild(el("a", { class: "ac-series ac-experimental", href: "/codes.html#experimental-notebooks" }, ["Experimental Notebooks ☢️"]));
        sidebar.appendChild(episodeList(sidebarSeries.experimental.concat(bayesLinks), "ul"));
    }
    document.body.appendChild(sidebar);
    document.body.classList.add("ac-has-sidebar");

    // Toggle button for small screens
    var toggle = el("button", { class: "ac-toggle", type: "button", "aria-controls": "ac-sidebar", "aria-expanded": "false" }, ["\u2630 Episodes"]);
    bar.insertBefore(toggle, bar.firstChild);
    toggle.addEventListener("click", function () {
        var open = sidebar.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    sidebar.addEventListener("click", function (e) {
        if (e.target.closest("a")) sidebar.classList.remove("open");
    });

    // Previous / next buttons at the bottom
    if (current >= 0) {
        var pager = el("nav", { class: "ac-pager", "aria-label": "Previous and next notebooks" });
        var prev = series.items[current - 1];
        var next = series.items[current + 1];
        pager.appendChild(prev
            ? el("a", { class: "ac-prev", href: prev[0] }, [el("span", {}, ["\u2190 Previous"]), prev[1] + ": " + prev[2]])
            : el("a", { class: "ac-prev", href: series.home }, [el("span", {}, ["\u2190 Back"]), series.title]));
        pager.appendChild(next
            ? el("a", { class: "ac-next", href: next[0] }, [el("span", {}, ["Next \u2192"]), next[1] + ": " + next[2]])
            : el("a", { class: "ac-next", href: series.home }, [el("span", {}, ["Back \u2192"]), "All " + series.title]));
        (document.querySelector("main") || document.body).appendChild(pager);
    }
})();
