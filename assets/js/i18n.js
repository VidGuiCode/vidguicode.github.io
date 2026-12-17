// The site uses "lu" for Luxembourgish. Browsers and Intl use "lb".
const siteLanguages = { en: 'en', pt: 'pt-PT', lu: 'lb-LU', de: 'de', fr: 'fr' };

const preferences = {
    get(key) {
        try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
        try { localStorage.setItem(key, value); } catch { /* Private browsing can block storage. */ }
    }
};

function getCurrentLang() {
    return document.documentElement.dataset.lang || 'en';
}

function preferredLanguage() {
    const saved = preferences.get('lang');
    if (Object.hasOwn(siteLanguages, saved)) return saved;
    for (const language of navigator.languages || [navigator.language]) {
        const code = language.split('-')[0].toLowerCase();
        if (code === 'lb') return 'lu';
        if (Object.hasOwn(siteLanguages, code)) return code;
    }
    return 'en';
}

function t(key, fallback = '') {
    const entry = translations[key];
    const value = entry?.[getCurrentLang()] || entry?.en || fallback;
    return value.replaceAll('{year}', String(new Date().getFullYear()));
}

// Work periods and content dates use calendar days, independent of the
// visitor's time zone. Some browsers fall back to “M11” for lb-LU.
const monthNamesLU = {
    long: ['Januar', 'Februar', 'Mäerz', 'Abrëll', 'Mee', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    short: ['Jan.', 'Feb.', 'Mäe.', 'Abr.', 'Mee', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.']
};
const calendarFormats = new Map();

function calendarDate(value, month, includeDay) {
    if (!value) return '';
    const lang = getCurrentLang();
    const date = new Date(value);
    if (lang === 'lu') {
        const day = includeDay ? date.getUTCDate() + '. ' : '';
        return day + monthNamesLU[month][date.getUTCMonth()] + ' ' + date.getUTCFullYear();
    }
    const key = lang + month + includeDay;
    if (!calendarFormats.has(key)) {
        const locale = lang === 'en' ? 'en-GB' : siteLanguages[lang];
        calendarFormats.set(key, new Intl.DateTimeFormat(locale, {
            day: includeDay ? 'numeric' : undefined, month, year: 'numeric', timeZone: 'UTC'
        }));
    }
    return calendarFormats.get(key).format(date);
}

function formatMonth(value) {
    return calendarDate(value, 'short', false);
}

function formatUpdate(value, compact = false) {
    return calendarDate(value, compact ? 'short' : 'long', true);
}

function translate(root = document) {
    root.querySelectorAll('[data-i18n]').forEach(element => {
        const value = t(element.dataset.i18n);
        if (!value) return;
        // Only hand-authored translation entries can opt into inline markup.
        if (element.hasAttribute('data-i18n-html')) element.innerHTML = value;
        else element.textContent = value;
    });
    for (const attribute of ['title', 'placeholder', 'aria-label', 'alt']) {
        const name = 'data-i18n-' + attribute;
        root.querySelectorAll('[' + name + ']').forEach(element => {
            const value = t(element.getAttribute(name));
            if (value) element.setAttribute(attribute, value);
        });
    }
}
