// Keep each sample site's local edits when switching sites or languages.
for (const site of document.querySelectorAll('.space-site')) {
    const field = site.querySelector('input[type="text"]');
    const headline = site.querySelector('strong');
    const output = document.createElement('strong');
    headline.after(output);
    function preview() {
        output.textContent = field.value.trim() || '\u00a0';
        headline.hidden = !!field.dataset.edited;
        output.hidden = !headline.hidden;
    }
    function syncPlaceholder() {
        if (!field.dataset.edited) field.value = headline.textContent;
    }
    new MutationObserver(syncPlaceholder).observe(headline, { childList: true });
    field.addEventListener('input', () => {
        field.dataset.edited = 'true';
        preview();
    });
    syncPlaceholder();
    preview();
}

const cover = document.querySelector('.cover input');
const image = document.querySelector('#festival-preview img');
const night = image.src;
function changeCover() {
    image.src = cover.checked ? night : night.replace('echo-night.jpg', 'echo-sunset.jpg');
}
cover.addEventListener('change', changeCover);
changeCover();
