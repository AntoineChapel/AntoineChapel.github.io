// IO² Lecture reader. Each nbconvert export loads this shared script and stylesheet.
// New episodes: add the series entry and, if available, the public source below.
(function () {
    var SERIES = {
        "empirical-search": {
            title: "Empirical Search",
            home: "/codes.html#empirical-search",
            items: [
                ["/EmpiricalSearch/Search_Ep1.html", "Episode 1", "The Eventual Purchase Theorem\u00a0🚧"],
                ["/EmpiricalSearch/Search_Ep2.html", "Episode 2", "Estimating demand with exogenous prices\u00a0🚧"],
            ],
        },
        "causal-ml": {
            title: "Causal ML",
            home: "/codes.html#causal-ml",
            items: [
                ["/CausalML/CausalML_Ep1.html", "Episode 1", "Partially linear regression with Lasso\u00a0🚧"],
                ["/CausalML/CausalML_Ep2.html", "Episode 2", "Random forests\u00a0🚧"],
                ["/CausalML/CausalML_Ep3.html", "Episode 3", "Neural networks\u00a0🚧"],
            ],
        },
        "matching-estimation": {
            title: "Matching Estimation",
            home: "/codes.html#matching-estimation",
            items: [
                ["/Matching/Matching_Ep1.html", "Episode 1", "Choo–Siow"],
                ["/Matching/Matching_Ep2.html", "Episode 2", "Parametric Estimation -- Galichon and Salanié 2022"],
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
                ["/EmpiricalIO/IO_Ep5.html", "Episode 5", "Berry with multiproduct firms"],
                ["/EmpiricalIO/IO_Ep6.html", "Episode 6", "Estimating Demand and Supply Simultaneously\u00a0🚧"],
                ["/EmpiricalIO/IO_Chamberlain.html", "Episode 7", "Chamberlain Optimal Instruments\u00a0🚧"],
                ["/EmpiricalIO/IO_Ep8.html", "Episode 8", "Berry, Levinsohn and Pakes (1995)\u00a0🚧"],
            ],
            experimental: [
                ["/EmpiricalIO/IO_Ep5b.html", "Optional reading", "Machine-learned optimal instruments"],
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

    // The six Math+Econ+Code lectures are HTML-only. Do not invent downloads.
    const sources = {
        "/EmpiricalSearch/Search_Ep1.html": "/notebooks/Search_Ep1_EPT.ipynb",
        "/EmpiricalSearch/Search_Ep2.html": "/notebooks/Search_Ep2_Demand.ipynb",
        "/CausalML/CausalML_Ep1.html": "/notebooks/CausalML_Ep1_PLR.ipynb",
        "/CausalML/CausalML_Ep2.html": "/notebooks/CausalML_Ep2_Forest.ipynb",
        "/CausalML/CausalML_Ep3.html": "/notebooks/CausalML_Ep3_Network.ipynb",
        "/Matching/Matching_Ep1.html": "/notebooks/Matching_Ep1_ChooSiow.ipynb",
        "/Matching/Matching_Ep2.html": "/notebooks/Matching_Ep2_GalichonSalanie.ipynb",
        "/Matching/Matching_Ep3.html": "/notebooks/Matching_Ep3_Fox.ipynb",
        "/EmpiricalIO/IO_Ep1.html": "/notebooks/IO_Ep1_MLE.ipynb",
        "/EmpiricalIO/IO_Ep2.html": "/notebooks/IO_Ep2_Logit.ipynb",
        "/EmpiricalIO/IO_Ep3.html": "/notebooks/IO_Ep3_Berry.ipynb",
        "/EmpiricalIO/IO_Ep4.html": "/notebooks/IO_Ep4_GMM.ipynb",
        "/EmpiricalIO/IO_Ep5.html": "/notebooks/IO_Ep5_Multiproduct.ipynb",
        "/EmpiricalIO/IO_Ep6.html": "/notebooks/IO_Ep6_Supply.ipynb",
        "/EmpiricalIO/IO_Chamberlain.html": "/notebooks/IO_Ep5_Chamberlain.ipynb",
        "/EmpiricalIO/IO_Ep8.html": "/notebooks/IO_Ep8_BLP.ipynb",
        "/EmpiricalIO/IO_OptimalPrice.html": "/notebooks/IO_OptimalPrice.ipynb",
        "/EmpiricalIO/IO_Ep5b.html": "/notebooks/IO_Ep5b_MLInstruments.ipynb",
        "/BayesSeries/Bayes_Ep1.html": "/notebooks/Bayes_Ep1_Binary.ipynb",
        "/BayesSeries/Bayes_Ep2.html": "/notebooks/Bayes_Ep2_Logit.ipynb",
        "/BayesSeries/Bayes_Ep3.html": "/notebooks/Bayes_Ep3_QuasiBayesGMM.ipynb",
        "/Presentations/intro_to_machine_learning_libraries.html": "/Presentations/intro_to_machine_learning_libraries.ipynb"
    };
    const bar = document.querySelector(".ac-homebar");
    const main = document.querySelector("main");
    if (!bar || !main || !main.querySelector(".jp-Cell")) return;
    const series = SERIES[bar.dataset.series];

    var path = window.location.pathname;
    // Resolve older section bookmarks without hijacking shared headings.
    var previous = {
        "5": {
            "Is-the-price-at-the-mean-the-mean-price-?": "Chamberlain#Is-the-price-at-the-mean-the-mean-price-?",
            "Now-predict-markups": "Chamberlain#Now-predict-markups",
            "First-predict-costs": "Chamberlain#First-predict-costs",
            "What-if-we-do-not-know-the-curve-?": "Chamberlain#What-if-we-do-not-know-the-curve-?",
            "Chamberlain-optimal-instruments": "Chamberlain#Chamberlain-optimal-instruments",
            "Why-not-just-add-a-constant-to-the-first-stage-?": "Chamberlain#Why-not-just-add-a-constant-to-the-first-stage-?",
            "One-endogenous-variable-and-one-instrument": "Chamberlain#One-endogenous-variable-and-one-instrument",
            "Episode-5:-Chamberlain-Optimal-Instruments": "Chamberlain#Episode-5:-Chamberlain-Optimal-Instruments",
            "Episode-4:-GMM-Refresher": "4#Episode-4:-GMM-Refresher",
            "The-Generalized-Method-of-Moments": "4#The-Generalized-Method-of-Moments",
            "How-precise-is-the-estimate-?": "4#How-precise-is-the-estimate-?",
            "OLS-as-GMM": "4#OLS-as-GMM",
            "IV-GMM": "4#IV-GMM",
            "Just-identified-vs.-over-identified": "4#Just-identified-vs.-over-identified",
            "Testing-the-over-identifying-restrictions": "4#Testing-the-over-identifying-restrictions",
            "Back-to-Berry-(1994)": "Chamberlain#Back-to-Berry-(1994)",
            "OLS,-written-as-GMM": "4#OLS,-written-as-GMM",
            "Just-identified-IV": "4#Just-identified-IV",
            "Over-identified-IV:-2SLS-and-the-efficient-weighting-matrix": "4#Over-identified-IV:-2SLS-and-the-efficient-weighting-matrix",
            "Testing-the-over-identifying-restrictions-on-our-sample": "4#Testing-the-over-identifying-restrictions-on-our-sample",
            "Repeating-the-experiment": "Chamberlain#Repeating-the-experiment",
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
            "Where-this-approach-comes-from": "Chamberlain#Where-this-approach-comes-from",
            "Adding-supply-moments-and-optimal-instruments": "6#Estimating-the-Two-Equations-Simultaneously",
            "Hansen's-J-test": "4#Testing-the-over-identifying-restrictions-on-our-sample",
            "Optimal-instruments": "Chamberlain#Chamberlain-optimal-instruments"
        },
        "4": {
            "Optimal-instruments": "Chamberlain#Chamberlain-optimal-instruments",
            "Chamberlain-optimal-instruments": "Chamberlain#Chamberlain-optimal-instruments",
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
            "Takeaways": "8#Takeaways",
            "Next-episode": "8#Next-episode",
            "References": "8#References"
        },
        "8": {
            "Episode-8:-BLP": "8#Episode-8:-Berry,-Levinsohn-and-Pakes-(1995)"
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
            var file = target[0] === "Chamberlain" ? "IO_Chamberlain" : "IO_Ep" + target[0];
            window.location.replace("/EmpiricalIO/" + file + ".html" + window.location.search + "#" + encodeURIComponent(target[1]));
            if (target[0] !== episode[1]) return;
        }
    }
    const current = series ? series.items.findIndex(item => item[0] === path) : -1;

    function el(tag, attrs, children) {
        var node = document.createElement(tag);
        Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
        (children || []).forEach(function (c) {
            node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
        });
        return node;
    }

    const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
    const link = (href, text) => el("a", { href }, [text]);
    const span = (cls, text) => el("span", { class: cls }, [text]);
    const number = n => String(n).padStart(2, "0");
    const headingText = h => h.textContent.replace(/[¶#]\s*$/, "").trim();
    const home = bar.querySelector(".ac-back").getAttribute("href");
    const course = series === SERIES["math-econ-code"];
    const cells = all(".jp-Cell", main);
    const cover = cells[0];
    const first = cover.querySelector(".jp-RenderedMarkdown");
    if (!first || !first.querySelector("h1,h2")) return;

    function icon(name) {
        const paths = {
            menu: "M3 6h18M3 12h18M3 18h18", down: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
            code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18", arrow: "m6 9 6 6 6-6",
            copy: "M9 8h11v13H9z M15 5V3H4v13h2"
        };
        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");
        const shape = document.createElementNS(ns, "path");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("width", "17");
        svg.setAttribute("height", "17");
        svg.setAttribute("aria-hidden", "true");
        shape.setAttribute("d", paths[name]);
        shape.setAttribute("fill", "none");
        shape.setAttribute("stroke", "currentColor");
        shape.setAttribute("stroke-width", "1.8");
        shape.setAttribute("stroke-linecap", "round");
        shape.setAttribute("stroke-linejoin", "round");
        svg.append(shape);
        return svg;
    }

    function marked(text) {
        const node = span("label", text.replace(/\s*🚧$/, ""));
        if (text.endsWith("🚧")) node.append("\u00a0", el("span", { role: "img", "aria-label": "Under construction" }, ["🚧"]));
        return node;
    }

    // Retain the original heading IDs, even on pages with a combined title,
    // multiple title aliases, course credits or prose in the first cell.
    function changeTag(old, tag) {
        const replacement = el(tag, { id: old.id });
        replacement.append(...old.childNodes);
        old.replaceWith(replacement);
        return replacement;
    }
    const seriesHeading = series && !course && first.querySelector("h2") ? first.querySelector("h1") : null;
    const title = seriesHeading ? first.querySelector("h2") : first.querySelector("h1,h2");
    const category = seriesHeading ? headingText(seriesHeading) : course ? "Math+Econ+Code" : series?.title || "Teaching";
    const topic = el("div", { class: "topic" }, [link(home, category)]);
    const prefix = headingText(title).match(/^(?:Empirical IO )?((?:Episode|Lecture) \d+):\s*/);
    if (prefix) {
        topic.append(el("span", { class: "sep" }), span("episode", prefix[1]));
        const text = (title.querySelector("center") || title).firstChild;
        if (text.nodeType === Node.TEXT_NODE) text.data = text.data.trimStart().slice(prefix[0].length);
    }
    if (seriesHeading) {
        topic.id = seriesHeading.id;
        seriesHeading.replaceWith(topic);
    } else first.prepend(topic);
    const heading = title.tagName === "H1" ? title : changeTag(title, "h1");
    all("h2,h3,h4", first).forEach(h => changeTag(h, "div").className = "byline");
    all("h1", main).filter(h => h !== heading).forEach(h => changeTag(h, "h2"));
    cover.classList.add("cover");
    document.title = headingText(heading) + " · " + category + " | IO²: Lecture Notebooks";
    document.documentElement.lang = "en";
    document.body.id = "top";
    document.body.classList.add("io2");
    const frame = el("div", { class: "frame" });
    const article = el("article", { "aria-labelledby": heading.id, id: "lecture", tabindex: "-1" });
    main.before(frame);
    frame.append(main);
    article.append(...main.childNodes);
    main.append(article);

    // Use the rendered notebook nodes directly: no second copy of the code,
    // prose, math or output, and no dependency on execution counts being unique.
    all(".jp-MarkdownCell", article).forEach(cell => {
        const md = cell.querySelector(".jp-RenderedMarkdown");
        if (!md) return;
        md.classList.remove("jp-RenderedHTMLCommon", "jp-MarkdownOutput");
        cell.replaceChildren(md);
    });
    all(".anchor-link", article).forEach(a => {
        a.textContent = "#";
        a.setAttribute("aria-label", "Link to section");
    });
    const question = article.querySelector('[id="cell-id=question"] p:last-child');
    if (question && question.textContent.trim().endsWith("?")) question.classList.add("question");

    // Use the author's top-level sections. A few early lectures have only
    // subheadings or use a single h2 for an outline.
    const headings = all(".jp-RenderedMarkdown :is(h2,h3,h4)[id]", article);
    const primary = headings.filter(h => h.tagName === "H2");
    const chapters = primary.length >= 2 ? primary : headings;
    const shortTitles = {
        "The same first-order conditions in matrix form": "First-order conditions",
        "Why should counting cars work ?": "Why count cars?",
        "The same cars, sold by seven firms": "Seven firms",
        "What do the BLP sums add up ?": "The BLP sums",
        "Estimating demand with BLP instruments": "Estimating demand",
        "Monte Carlo: the same 500 samples": "Monte Carlo"
    };
    const list = el("ol", { class: "contents" });
    [document.body, ...chapters].forEach((h, i) => {
        const full = i ? headingText(h) : /^Introduction\b/.test(headingText(chapters[0] || heading)) ? "Overview" : "Introduction";
        const text = shortTitles[full] || full.replace(/^\d+\.\s+/, "").replace(/ \?$/, "?");
        const a = link("#" + h.id, text);
        a.prepend(el("span", { "aria-hidden": "true" }, [number(i)]));
        list.append(el("li", {}, [a]));
    });
    const caption = el("div", { class: "caption" }, ["In this lecture"]);
    const aside = el("aside", { "aria-label": "Chapter contents" }, [caption, list,
        el("div", { class: "after" }, [link("#top", "↑  Back to top")])]);
    frame.append(aside);
    const menu = el("div", { class: "menu" }, [caption.cloneNode(true), list.cloneNode(true)]);
    function addSeries(label, url, items) {
        const links = el("ol", { class: "lectures" });
        items.forEach(([href, part, name], i) => {
            const a = link(href, marked(name));
            if (href === path) a.setAttribute("aria-current", "page");
            if (/^(Episode|Lecture) /.test(part)) a.prepend(span("number", number(course ? i : i + 1)));
            links.append(el("li", {}, [a]));
        });
        menu.append(el("div", { class: "caption" }, [link(url, label)]), links);
    }
    if (series) {
        const bayes = SERIES["bayesian-methods"];
        const group = series === bayes ? SERIES["empirical-io"] : series;
        if (series !== bayes) addSeries(group.title, group.home, group.items);
        if (group.experimental) {
            addSeries("Experimental notebooks ☢️", "/codes.html#experimental-notebooks", group.experimental);
            addSeries(bayes.title, bayes.home, bayes.items);
        }
        if (current >= 0) {
            const pager = el("nav", { class: "pager ac-pager", "aria-label": "Previous and next notebooks" });
            for (const step of [-1, 1]) {
                const item = series.items[current + step];
                const label = item ? (course ? "Lecture " + (current + step) : item[1]) : "Back";
                const a = link(item ? item[0] : home, item ? marked(item[2]) : series.title);
                a.className = step < 0 ? "ac-prev" : "ac-next";
                a.prepend(span("direction", step < 0 ? "← " + label : label + " →"));
                pager.append(a);
            }
            main.append(pager);
        }
    }
    main.append(el("footer", {}, [link("/", "Antoine Chapel"), link("#top", "Back to top ↑")]));

    const brand = el("a", { class: "brand", href: "/codes.html", "aria-label": "IO²: Lecture Notebooks" },
        [el("b", {}, ["IO²"]), span("name", "Lecture Notebooks")]);
    const summary = el("summary", {}, [icon("menu"), span("name", "Contents")]);
    const contents = el("details", { class: "nav-menu" }, [summary, menu]);
    const toggle = el("button", { class: "all", type: "button" }, [icon("code"), span("name", "Hide code")]);
    const buttons = el("div", { class: "buttons" }, [contents, toggle]);
    if (sources[path]) {
        buttons.append(el("a", { class: "download", href: sources[path], download: "", "aria-label": "Download the original Jupyter notebook" },
            [icon("down"), el("span", {}, [span("name", "Download "), ".ipynb"])]));
    }
    const progress = el("div", { class: "progress", "aria-hidden": "true" });
    const header = el("header", {}, [el("nav", { class: "line", "aria-label": "Notebook tools" }, [brand, buttons]), progress]);
    const status = el("span", { class: "reader-status", role: "status" });
    bar.replaceWith(el("a", { class: "skip", href: "#lecture" }, ["Skip to text"]), header, status);
    document.addEventListener("click", e => {
        if (!contents.contains(e.target) || e.target.closest("a")) contents.open = false;
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && contents.open) { contents.open = false; summary.focus(); }
    });
    contents.addEventListener("focusout", e => {
        if (e.relatedTarget && !contents.contains(e.relatedTarget)) contents.open = false;
    });

    async function copyCode(button, pre) {
        let message = "Copied";
        try {
            await navigator.clipboard.writeText(pre.textContent.replace(/\n$/, ""));
        } catch {
            const range = document.createRange();
            range.selectNodeContents(pre);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            message = "Selected";
        }
        const label = button.querySelector("span");
        label.textContent = message;
        status.textContent = message + " Python code";
        clearTimeout(button.resetLabel);
        button.resetLabel = setTimeout(() => { label.textContent = "Copy"; }, 1800);
    }
    const labels = {
        imports: "Load the samples", equilibrium: "Reprice the cars", plot: "Plot the prices",
        "matrix-check": "Check the markups", "worked-example": "Work through the BLP sums",
        instruments: "Build the instruments", "one-sample": "Estimate demand", estimator: "Estimate one sample",
        loop: "Repeat the experiment", "slope-summary": "Compare price coefficients", precision: "Check precision"
    };
    // Derive captions from the actual code for lectures without custom labels.
    function captionFor(cell, pre) {
        const label = path === "/EmpiricalIO/IO_Ep5.html" && labels[cell.id.slice(8)];
        if (label) return label;
        const source = pre.textContent.trim();
        const fn = source.match(/^def (\w+)\(/m);
        if (fn) return "Define " + fn[1];
        if (cell.querySelector(".jp-RenderedImage img")) return "Plot the results";
        if (cell.querySelector("table")) return "Build the table";
        if (/^(import |from \S+ import )/m.test(source)) return "Set up the libraries";
        const assignment = source.match(/^([A-Za-z_]\w*)\s*=(?!=)/m);
        if (assignment) return "Compute " + assignment[1];
        const call = source.match(/^([a-zA-Z_][\w.]*)\(/m);
        if (call) return "Run " + call[1];
        return "";
    }
    const inputs = [];
    all(".jp-CodeCell", article).forEach((cell, i) => {
        const wrapper = cell.querySelector(".jp-Cell-inputWrapper");
        const pre = wrapper?.querySelector(".jp-InputArea pre");
        if (!pre) return;
        const count = wrapper.querySelector(".jp-InputPrompt")?.textContent.trim();
        const n = number(i + 1);
        const title = el("summary", {}, [icon("arrow"), span("type", "Python " + n)]);
        if (count) title.title = count;
        const text = captionFor(cell, pre);
        if (text) title.append(span("cn", text));
        pre.classList.add("code-source");
        pre.tabIndex = 0;
        pre.setAttribute("aria-label", "Python input " + n + (count ? ", " + count : ""));
        const details = el("details", { class: "python", open: "" }, [title, pre]);
        const button = el("button", { type: "button", class: "copy", "aria-label": "Copy Python cell " + n },
            [icon("copy"), span("name", "Copy")]);
        button.addEventListener("click", () => copyCode(button, pre));
        inputs.push(details);
        wrapper.replaceWith(el("div", { class: "input" }, [details, button]));
        const output = cell.querySelector(".jp-OutputArea");
        if (output) {
            output.setAttribute("role", "group");
            output.setAttribute("aria-label", "Output " + n);
            all("pre", output).forEach(result => {
                result.tabIndex = 0;
                result.setAttribute("aria-label", "Text output " + n);
            });
            all(".jp-OutputArea-output", output).forEach(node => {
                node.classList.remove("jp-RenderedHTMLCommon");
                node.removeAttribute("tabindex");
            });
        }
    });
    all("table", article).forEach((table, i) => {
        const region = el("div", { class: "result-table", role: "region", tabindex: "0",
            "aria-label": "Table " + (i + 1) + ", scroll for more columns" });
        table.before(region);
        region.append(table);
    });
    // Descriptions for old exports with only the nbconvert placeholder. Keep
    // author-supplied text; use figure order only in the old ID-less exports.
    const figureByCell = {
        "4c17d5af": "Random-walk Metropolis–Hastings draws of p cluster around 0.65.",
        "4b66bbf4": "Hamiltonian Monte Carlo draws of p cluster around 0.65.",
        "bb3802d6": "BlackJAX HMC draws of p, centered near 0.65.",
        "666e2c84": "BlackJAX NUTS draws of p, centered near 0.65.",
        "c6131ea3": "Adapted NUTS draws of p, centered near 0.65.",
        "fd92254d": "The simulated posterior densities closely follow the exact posterior around p = 0.65.",
        "328eaff3": "Posterior densities for five discrete-choice parameters, with two overlapping in the middle.",
        "9453eace": "The transformed negative log likelihood falls to a minimum and then rises."
    };
    const oldFigures = {
        "/MathEconCode/mec1_python.html": ["Sine in red and cosine in green over one period.", "The parabola y = x² from x = 0 to 5."],
        "/MathEconCode/mec2_opti.html": ["Indifference curves and constraints with the solution marked at (0.8, 0.6)."],
        "/MathEconCode/mec3_dynprog.html": ["The policy curve intersects the 45-degree line at the equilibrium capital stock."],
        "/MathEconCode/mec4_numopt.html": [
            "A convex surface with a single minimum.", "The same surface from above, with contours around the minimum.",
            "Gradient descent diagram", "Gradient descent follows a red path down the surface.",
            "Coordinate descent diagram", "Coordinate descent zigzags toward the minimum.",
            "A nonconvex surface with a peak and a trough.", "A descent path on the nonconvex surface."
        ],
        "/MathEconCode/mec5_maxlik.html": ["Density of standard Gumbel draws with a long right tail.", "The difference of two Gumbel draws has a symmetric logistic density."],
        "/Presentations/intro_to_machine_learning_libraries.html": [
            "A handwritten five from MNIST.", "Confusion matrix for the digit classifier, concentrated on the diagonal.",
            "Neural network confusion matrix for digits zero through nine, concentrated on the diagonal.",
            "A wavy curve follows the observations more closely than a straight line.", "A straight line fitted to positively correlated observations.",
            "Scatterplot with a downward-sloping regression line.", "Two overlapping crescent-shaped groups of points.",
            "A fully connected neural network with two hidden layers.", "Training and validation loss fall over successive epochs.",
            "Observations projected onto two principal components.", "Shares of variance explained by the retained components.",
            "The original image of a handwritten two.", "A grid of principal component scores for that image.",
            "The reconstructed two is recognizable but blurrier than the original."
        ]
    };
    all("img", article).forEach((img, i) => {
        if (img.alt && !/^(No description has been provided|image\.png)/.test(img.alt)) return;
        const id = img.closest(".jp-Cell")?.id.slice(8);
        const descriptions = oldFigures[path];
        const alt = id ? figureByCell[id] : descriptions?.[i];
        if (alt) img.alt = alt;
    });
    // The two numerical optimization thumbnails may fail even when their
    // original Wikimedia SVGs are available. Keep the original src as well.
    all('img[src^="https://upload.wikimedia.org/wikipedia/commons/thumb/"][src*=".svg/"]', article).forEach(img => {
        const file = img.src.split("/").at(-2);
        function fallback() {
            if (img.hidden) return;
            img.hidden = true;
            img.after(link("https://commons.wikimedia.org/wiki/File:" + file, img.alt + " (Wikimedia Commons)"));
        }
        img.srcset = img.src.replace("/thumb/", "/").split(".svg/")[0] + ".svg";
        img.addEventListener("error", fallback, { once: true });
    });

    function sync() {
        const action = inputs.some(d => d.open) ? "Hide" : "Show";
        toggle.querySelector("span").textContent = action + " code";
        toggle.setAttribute("aria-label", action + " all Python inputs");
    }
    inputs.forEach(d => d.addEventListener("toggle", sync));
    if (!inputs.length) toggle.remove();
    sync();
    toggle.addEventListener("click", () => {
        const show = !inputs.some(d => d.open);
        const line = header.offsetHeight + 14;
        const anchor = all("h1,h2,h3,p,.input,.jp-OutputArea", article).find(n => n.getBoundingClientRect().bottom > line);
        const y = anchor?.getBoundingClientRect().top;
        inputs.forEach(d => { d.open = show; });
        sync();
        if (anchor && window.scrollY > 0) {
            if (!show && anchor.matches(".input") && y < 0) anchor.scrollIntoView();
            else window.scrollBy(0, anchor.getBoundingClientRect().top - y);
        }
    });

    // MathJax renders after nbconvert's markup. Give only *wide* inline
    // expressions a scroll container; never clip ordinary superscripts.
    function fitEquations() {
        const inline = all(".MathJax_CHTML", article).filter(m => !m.closest(".MJXc-display"));
        inline.forEach(m => m.classList.remove("eq-wide"));
        const wide = inline.filter(m => m.offsetWidth > m.parentElement.clientWidth && m.parentElement.clientWidth > 0);
        wide.forEach(m => m.classList.add("eq-wide"));
        all(".MJXc-display, .MathJax_Display", article).forEach(m => {
            if (m.scrollWidth > m.clientWidth + 1) {
                m.tabIndex = 0;
                m.setAttribute("role", "region");
                m.setAttribute("aria-label", "Display equation, scroll horizontally");
            } else {
                ["tabindex", "role", "aria-label"].forEach(a => m.removeAttribute(a));
            }
        });
    }
    // The deferred reader can run before the MathJax loader finishes. Wait
    // for its typesetting queue as well as the text and equation fonts.
    function mathReady() {
        const hub = window.MathJax?.Hub;
        if (hub) hub.Queue(() => { document.fonts.ready.then(fitEquations); });
        else fitEquations();
    }
    if (document.readyState === "complete") mathReady();
    else window.addEventListener("load", mathReady, { once: true });
    window.addEventListener("resize", fitEquations);

    const jumps = all(".contents a");
    let scheduled = false, active = -1;
    function update() {
        scheduled = false;
        const height = document.documentElement.scrollHeight - innerHeight;
        let index = 0;
        for (const h of chapters) {
            if (h.getBoundingClientRect().top >= header.offsetHeight + 90) break;
            index++;
        }
        if (height > 0 && scrollY >= height - 6) index = chapters.length;
        if (index !== active) {
            active = index;
            const id = active ? chapters[active - 1].id : "top";
            jumps.forEach(a => {
                if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "location");
                else a.removeAttribute("aria-current");
            });
            const currentLink = list.querySelector("[aria-current]");
            if (currentLink && aside.clientHeight) {
                const offset = currentLink.offsetTop - aside.scrollTop;
                if (offset < 0 || offset + currentLink.offsetHeight > aside.clientHeight) {
                    aside.scrollTop = currentLink.offsetTop - aside.clientHeight / 2;
                }
            }
        }
        progress.style.transform = "scaleX(" + Math.max(0, Math.min(1, scrollY / Math.max(1, height))) + ")";
    }
    function tick() {
        if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
    }
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    if (window.ResizeObserver) new ResizeObserver(tick).observe(document.body);
    update();
})();
