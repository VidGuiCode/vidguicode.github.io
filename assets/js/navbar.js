// The same links work from the homepage, the directories and a case study.
document.addEventListener('DOMContentLoaded', () => {
    const host = document.getElementById('navbar-container');
    if (!host) return;
    const home = !!document.getElementById('home');
    const school = /\/index-school(?:\.html)?$/.test(location.pathname);
    const project = location.pathname.includes('/projects/');
    const section = home ? '' : '/';
    const links = school ? [
        ['#about', 'nav.about'], ['#skills', 'nav.skills'], ['#projects', 'nav.projects'],
        ['#certifications', 'nav.certs'], ['#experience', 'nav.experience'], ['#contact', 'nav.contact']
    ] : [
        [home ? '#projects' : '/projects', 'nav.projects'],
        [section + '#skills', 'nav.skills'],
        [section + '#experience', 'nav.experience'],
        [home ? '#certifications' : '/certifications', 'nav.certs'],
        [section + '#about', 'nav.about'],
        [section + '#contact', 'nav.contact']
    ];
    const languages = Object.keys(siteLanguages).map(code =>
        `<button type="button" data-lang="${code}" lang="${siteLanguages[code]}">
            <span class="fi fi-${code === 'en' ? 'gb' : code}" aria-hidden="true"></span>
            ${translations._meta[code].name}
        </button>`).join('');

    host.innerHTML = `
        <nav class="navbar container" aria-label="Main navigation" data-i18n-aria-label="nav.main">
            <a class="nav-brand" aria-label="VidGuiCode" href="${section}#home">
                <img src="${project ? '../' : '/'}assets/img/logos/vidguicode-favicon.svg" width="28" height="28" alt="">
                <span>VidGuiCode</span>
            </a>
            <button type="button" id="nav-toggle" class="icon-btn" aria-controls="nav-links" aria-expanded="false"
                aria-label="Menu" data-i18n-aria-label="nav.menu">${createIcon('menu')}${createIcon('x')}</button>
            <div class="nav-links" id="nav-links">
                ${links.map(([href, key]) => `<a href="${href}" data-i18n="${key}">${t(key)}</a>`).join('')}
            </div>
            <div class="nav-controls">
                <button type="button" id="search-toggle" class="icon-btn" aria-label="Search" aria-haspopup="dialog"
                    data-i18n-aria-label="nav.search" data-i18n-title="nav.search" aria-keyshortcuts="Control+k Meta+k">
                    ${createIcon('search')}<kbd>/</kbd>
                </button>
                <div class="lang-switcher">
                    <button type="button" id="lang-toggle" class="icon-btn" aria-expanded="false" aria-controls="languages"
                        data-i18n-title="nav.language">
                        ${createIcon('globe')}<span class="current-lang">EN</span>
                        <span class="sr-only" data-i18n="nav.language">Change language</span>
                    </button>
                    <div class="lang-dropdown" id="languages" hidden>${languages}</div>
                </div>
                <button type="button" id="theme-toggle" class="icon-btn" aria-label="Switch theme" data-i18n-aria-label="nav.theme"
                    data-i18n-title="nav.theme">${createIcon('sun')}${createIcon('moon')}</button>
            </div>
        </nav>`;

    const menu = host.querySelector('#nav-toggle');
    const language = host.querySelector('#lang-toggle');
    const choices = host.querySelector('#languages');
    const nav = host.querySelector('.nav-links');

    function close() {
        menu.setAttribute('aria-expanded', 'false');
        language.setAttribute('aria-expanded', 'false');
        choices.hidden = true;
    }

    for (const toggle of [menu, language]) {
        toggle.addEventListener('click', () => {
            const opening = toggle.getAttribute('aria-expanded') === 'false';
            close();
            if (!opening) return;
            toggle.focus({ preventScroll: true });
            toggle.setAttribute('aria-expanded', 'true');
            if (toggle === language) choices.hidden = false;
        });
    }

    // Some browsers omit links from the default Tab sequence. Let keyboard
    // users reach all the links in the expanded mobile navigation.
    host.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const toggle = host.querySelector('[aria-expanded="true"]');
        if (!toggle) return;
        const list = toggle === menu ? nav : choices;
        const entries = [toggle, ...list.children];
        const index = entries.indexOf(event.target);
        if (index < 0) return;
        const direction = event.key === 'Tab' ? (event.shiftKey ? -1 : 1)
            : event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
        if (direction && entries[index + direction]) {
            event.preventDefault();
            entries[index + direction].focus();
        }
    });

    document.addEventListener('click', event => {
        if (!menu.contains(event.target) && !language.contains(event.target)) close();
    });
    document.addEventListener('focusin', event => {
        const target = event.target;
        if (!choices.hidden && !target.closest('.lang-switcher')) close();
        if (menu.getAttribute('aria-expanded') === 'true' && target !== menu && !nav.contains(target)) close();
    });
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        const open = host.querySelector('[aria-expanded="true"]');
        if (open) {
            close();
            open.focus();
        }
    });
    if (!home) {
        const current = project ? '/projects' : location.pathname.replace(/\.html$/, '');
        for (const link of nav.children) {
            if (link.getAttribute('href') === current) link.setAttribute('aria-current', project ? 'location' : 'page');
        }
    }
});
