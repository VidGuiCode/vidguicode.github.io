// These independent examples never connect to a Solidtime account.
for (const timer of document.querySelectorAll('.local-timer')) {
    const button = timer.querySelector('button');
    const display = timer.querySelector('.elapsed');
    let startedAt;
    let interval;
    function render() {
        const seconds = Math.floor((performance.now() - startedAt) / 1000);
        display.textContent = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
            .map(value => String(value).padStart(2, '0')).join(':');
    }
    function showAction(index) {
        [...button.children].forEach((label, i) => { label.hidden = i !== index; });
    }
    button.disabled = false;
    button.addEventListener('click', () => {
        if (interval !== undefined) {
            clearInterval(interval);
            interval = undefined;
            render();
            showAction(2);
        } else if (startedAt !== undefined) {
            startedAt = undefined;
            display.textContent = '00:00:00';
            showAction(0);
        } else {
            startedAt = performance.now();
            interval = setInterval(render, 250);
            showAction(1);
        }
    });
}
