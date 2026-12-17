document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(location.search);
    for (const link of document.querySelectorAll('[data-project-list-back]')) {
        const url = new URL(link.href);
        for (const [key, value] of params) {
            if (['category', 'sort', 'project', 'q', 'tool', 'layout'].includes(key)) url.searchParams.append(key, value);
        }
        link.href = url.href;
    }

    const toggle = document.querySelector('.view-toggle');
    const buttons = toggle.querySelectorAll('[data-view-btn]');
    const sections = document.querySelectorAll('main [data-reading]');
    const tools = document.getElementById('tools');
    tools.open = matchMedia('(min-width: 851px)').matches;

    const picker = document.createElement('details');
    picker.className = 'section-picker';
    const trigger = document.createElement('summary');
    const links = document.createElement('nav');
    picker.append(trigger, links);
    toggle.append(picker);
    function indexSections() {
        const label = t('case.jump');
        trigger.innerHTML = createIcon('list') + '<span></span>';
        trigger.querySelector('span').textContent = label;
        trigger.setAttribute('aria-label', label);
        trigger.title = label;
        links.setAttribute('aria-label', label);
        links.replaceChildren();
        for (const section of document.querySelectorAll('#case-article > section[data-reading="technical"][id], #tools')) {
            const heading = section.querySelector('h2, summary');
            if (!heading) continue;
            const link = document.createElement('a');
            const url = new URL(location.href);
            url.searchParams.set('view', 'technical');
            url.hash = section.id;
            link.href = url.href;
            link.textContent = heading.textContent.trim();
            links.append(link);
        }
    }
    indexSections();
    document.addEventListener('portfolio:language', indexSections);
    picker.addEventListener('toggle', () => {
        if (picker.open && links.getBoundingClientRect().bottom > innerHeight) {
            toggle.scrollIntoView({ block: 'start' });
        }
    });
    picker.addEventListener('keydown', event => {
        if (event.key === 'Escape' && picker.open) {
            picker.open = false;
            trigger.focus();
        }
    });
    function closeOutside(event) {
        if (picker.open && !picker.contains(event.target)) picker.open = false;
    }
    document.addEventListener('click', closeOutside);
    document.addEventListener('focusin', closeOutside);
    links.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        picker.open = false;
        if (location.href !== link.href) history.pushState(null, '', link.href);
        followLocation();
        const target = document.getElementById(link.hash.slice(1));
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
    });

    // Keep a single caption and full-size viewer link for each shared photo.
    const photos = [...document.querySelectorAll('figure[data-technical-section]')].map(photo => {
        const section = document.getElementById(photo.dataset.technicalSection);
        let gallery = section.querySelector('.case-gallery');
        if (!gallery) {
            gallery = document.createElement('div');
            gallery.className = 'case-gallery';
            section.append(gallery);
        }
        return { photo, overview: photo.parentElement, technical: gallery };
    });

    function setView(view) {
        const changed = document.documentElement.dataset.view !== view;
        document.documentElement.dataset.view = view;
        picker.hidden = view !== 'technical';
        if (changed) document.dispatchEvent(new CustomEvent('portfolio:view'));
        for (const section of sections) section.hidden = section.dataset.reading !== view;
        for (const button of buttons) {
            button.setAttribute('aria-pressed', String(button.dataset.viewBtn === view));
        }
        for (const item of photos) {
            if (item.photo.parentElement !== item[view]) item[view].append(item.photo);
        }
    }

    function followLocation() {
        const target = document.getElementById(location.hash.slice(1));
        const requested = new URLSearchParams(location.search).get('view');
        const view = target?.closest('[data-reading]')?.dataset.reading
            || (requested === 'technical' || target === toggle ? 'technical' : 'overview');
        setView(view);
        if (!target) return;
        for (let node = target; node; node = node.parentElement) {
            if (node.matches('details')) node.open = true;
        }
        target.scrollIntoView();
    }

    toggle.hidden = false;
    followLocation();
    window.addEventListener('hashchange', followLocation);
    for (const button of buttons) {
        button.addEventListener('click', () => {
            const view = button.dataset.viewBtn;
            setView(view);
            const url = new URL(location.href);
            url.hash = '';
            if (view === 'technical') url.searchParams.set('view', view);
            else url.searchParams.delete('view');
            history.replaceState(history.state, '', url);
        });
    }
});


// A single selection can drive both the example and its technical diagram.
for (const picker of document.querySelectorAll('.space-picker')) {
    const buttons = picker.querySelectorAll('button');
    for (const button of buttons) {
        button.addEventListener('click', () => {
            for (const item of buttons) {
                item.setAttribute('aria-pressed', item === button);
                document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button;
            }
        });
    }
}
