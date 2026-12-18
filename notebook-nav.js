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
                ["/Matching/Matching_Ep3.html", "Episode 3", "Fox"],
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
                ["/EmpiricalIO/IO_Ep5.html", "Episode 5", "Estimating Demand and Supply Simultaneously"],
                ["/EmpiricalIO/IO_Ep6.html", "Episode 6", "BLP"],
                ["/EmpiricalIO/IO_Ep7.html", "Episode 7", "MPEC"],
                ["/EmpiricalIO/IO_Ep8.html", "Episode 8", "Merger Simulation"],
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
                ["/mec1_python.html", "Lecture 1", "Introduction to Python"],
                ["/mec2_opti.html", "Lecture 2", "Optimization"],
                ["/mec3_dynprog.html", "Lecture 3", "Dynamic Programming"],
                ["/mec4_numopt.html", "Lecture 4", "Numerical Methods for Optimization"],
                ["/mec5_maxlik.html", "Lecture 5", "Maximum Likelihood and Discrete Choice"],
                ["/mec6_blprust.html", "Lecture 6", "Nested Fixed-Point Algorithms: BLP, Rust"],
            ],
        },
    };

    var bar = document.querySelector(".ac-homebar");
    if (!bar) return;
    var series = SERIES[bar.getAttribute("data-series")];
    if (!series) return;

    var path = window.location.pathname;
    // Keep links to sections that traded episode numbers working.
    var oldSupplySections = ["#Data-Simulation", "#Recovering-Marginal-Costs", "#Estimation:-Adding-a-Supply-Side",
        "#Estimating-the-Two-Equations-Simultaneously", "#Estimation-with-PyBLP", "#Monte-Carlo:-Demand-Only-vs.-Demand-and-Supply",
        "#What-instruments-can-we-use-?", "#Where-this-approach-comes-from"];
    var oldGmmSections = ["#The-Generalized-Method-of-Moments", "#OLS-as-GMM", "#IV-GMM", "#Just-identified-vs.-over-identified",
        "#Testing-the-over-identifying-restrictions", "#Optimal-instruments", "#Back-to-Berry-(1994)", "#OLS,-written-as-GMM",
        "#Just-identified-IV", "#Over-identified-IV:-2SLS-and-the-efficient-weighting-matrix", "#Chamberlain-optimal-instruments",
        "#Repeating-the-experiment", "#Takeaways", "#References"];
    if (path === "/EmpiricalIO/IO_Ep4.html" && oldSupplySections.includes(window.location.hash)) {
        window.location.replace("/EmpiricalIO/IO_Ep5.html" + window.location.hash);
        return;
    }
    if (path === "/EmpiricalIO/IO_Ep5.html" && ["#Hansen's-J-test", "#Hansen%27s-J-test"].includes(window.location.hash)) {
        window.location.replace("/EmpiricalIO/IO_Ep4.html#Testing-the-over-identifying-restrictions-on-our-sample");
        return;
    }
    if (path === "/EmpiricalIO/IO_Ep5.html" && oldGmmSections.includes(window.location.hash)) {
        window.location.replace("/EmpiricalIO/IO_Ep4.html" + window.location.hash);
        return;
    }
    if (path === "/EmpiricalIO/IO_Ep5.html" && window.location.hash === "#Adding-supply-moments-and-optimal-instruments") {
        window.location.replace("/EmpiricalIO/IO_Ep5.html#Estimating-the-Two-Equations-Simultaneously");
        return;
    }
    // Bookmarks to the former supply section of the Berry notebook.
    if (path === "/EmpiricalIO/IO_Ep3.html" && window.location.hash === "#Estimation:-Adding-a-Supply-Side") {
        window.location.replace("/EmpiricalIO/IO_Ep5.html");
        return;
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
    var sidebar = el("aside", { class: "ac-sidebar", id: "ac-sidebar", "aria-label": series.title });
    sidebar.appendChild(el("a", { class: "ac-series", href: series.home }, [series.title]));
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
    sidebar.appendChild(episodeList(series.items, "ol"));
    if (series.experimental) {
        sidebar.appendChild(el("a", { class: "ac-series ac-experimental", href: "/codes.html#experimental-notebooks" }, ["Experimental Notebooks"]));
        sidebar.appendChild(episodeList(series.experimental, "ul"));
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
