// Use native dialogs so focus stays inside and returns to the opener.
function openDialog(dialog, trigger = document.activeElement) {
    if (dialog.open) return;
    dialog.addEventListener('close', () => {
        if (trigger?.isConnected && !trigger.closest('dialog:not([open])')) {
            trigger.focus({ preventScroll: true });
        }
    }, { once: true });
    dialog.showModal();
}

document.addEventListener('click', event => {
    const dialog = event.target.closest('dialog');
    if (!dialog) return;
    if (event.target.closest('[data-close]')) dialog.close();
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

function openCvDownload(trigger) {
    let modal = document.querySelector('dialog#cv-modal');
    if (!modal) {
        modal = document.createElement('dialog');
        modal.id = 'cv-modal';
        modal.className = 'panel cv-modal';
        modal.setAttribute('aria-labelledby', 'cv-modal-title');
        modal.innerHTML = `
            <header class="panel-head">
                <h2 id="cv-modal-title" data-i18n="contact.cv">Download CV</h2>
                <button type="button" class="icon-btn" data-close data-i18n-aria-label="action.close">${createIcon('x')}</button>
            </header>
            <div class="cv-list">
                ${[['en', 'contact.cv.option.en'], ['fr', 'contact.cv.option.fr']].map(([code, key]) => `
                    <a href="/assets/docs/cv-guilherme-videira-marques-${code}.pdf" target="_blank" rel="noopener noreferrer" hreflang="${code}">
                        ${createIcon('file-text')}<span data-i18n="${key}"></span>
                        <small>PDF</small>${createIcon('external-link')}
                    </a>`).join('')}
            </div>`;
        document.body.append(modal);
        translate(modal);
    }
    openDialog(modal, trigger);
}

document.addEventListener('DOMContentLoaded', () => {
    const html = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const languageToggle = document.getElementById('lang-toggle');
    const choices = document.querySelectorAll('.lang-dropdown button[data-lang]');

    function setTheme(theme) {
        html.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0b0d' : '#f3f3f2');
        document.dispatchEvent(new Event('portfolio:theme'));
    }

    function setLanguage(code) {
        html.lang = siteLanguages[code].split('-')[0];
        html.dataset.lang = code;
        const current = document.querySelector('.current-lang');
        if (current) current.textContent = code.toUpperCase();
        for (const button of choices) {
            button.setAttribute('aria-pressed', String(button.dataset.lang === code));
        }
        translate();
        const titleKey = document.body.dataset.titleKey;
        if (titleKey) document.title = t(titleKey) + ' | VidGuiCode';
        document.dispatchEvent(new Event('portfolio:language'));
    }

    themeToggle?.addEventListener('click', () => {
        setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
        preferences.set('theme', html.dataset.theme);
    });
    for (const choice of choices) {
        choice.addEventListener('click', () => {
            setLanguage(choice.dataset.lang);
            preferences.set('lang', choice.dataset.lang);
            languageToggle.focus();
        });
    }

    const email = document.getElementById('email-link');
    if (email) email.href = 'mailto:' + email.dataset.user + '@' + email.dataset.domain;

    document.querySelectorAll('[data-cv]').forEach(button => {
        button.setAttribute('aria-haspopup', 'dialog');
        button.addEventListener('click', event => {
            event.preventDefault();
            openCvDownload(button);
        });
    });
    renderIcons();
    setTheme(html.dataset.theme === 'light' ? 'light' : 'dark');
    setLanguage(preferredLanguage());

    const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const sections = navLinks.map(link => document.getElementById(link.hash.slice(1)));
    if (!sections.length) return;
    let scheduled = false;
    function updateCurrentSection() {
        scheduled = false;
        const atEnd = window.scrollY + innerHeight >= html.scrollHeight - 2;
        let active = atEnd ? sections.length - 1 : -1;
        if (!atEnd) {
            for (const [index, section] of sections.entries()) {
                if (section && section.getBoundingClientRect().top <= 110) active = index;
            }
        }
        navLinks.forEach((link, index) => {
            if (index === active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    function scheduleUpdate() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(updateCurrentSection);
    }
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    document.addEventListener('portfolio:language', scheduleUpdate);
    scheduleUpdate();
});
