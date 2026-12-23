// Shared by the main site and the IO² reader. Apply the preference before first paint.
(() => {
    const key = 'ac-color-scheme';
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const root = document.documentElement;
    let button;
    let choice;

    function readChoice() {
        try {
            const value = localStorage.getItem(key);
            return value === 'dark' || value === 'light' ? value : null;
        } catch {
            return null;
        }
    }

    function apply() {
        const dark = choice ? choice === 'dark' : system.matches;
        root.dataset.theme = dark ? 'dark' : 'light';
        if (button) {
            button.setAttribute('aria-pressed', String(dark));
            button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
        }
    }

    choice = readChoice();
    apply();
    system.addEventListener('change', apply);
    window.addEventListener('storage', event => {
        if (event.key === key || event.key === null) {
            choice = readChoice();
            apply();
        }
    });
    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            choice = readChoice();
            apply();
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
        const bar = document.querySelector('.site-nav, .io2 header .buttons, .ac-homebar');
        if (!bar) return;
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-toggle';
        button.setAttribute('aria-label', 'Dark mode');
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        for (const path of [
            'M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11Z',
            'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5'
        ]) {
            const shape = document.createElementNS(svg.namespaceURI, 'path');
            shape.setAttribute('d', path);
            svg.append(shape);
        }
        button.append(svg);
        button.addEventListener('click', () => {
            choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
            apply();
            try { localStorage.setItem(key, choice); } catch { /* Keep the change on this page. */ }
        });
        apply();
        bar.append(button);
    });
})();
