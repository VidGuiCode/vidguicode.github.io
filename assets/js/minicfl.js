(() => {
    const stations = [...document.querySelectorAll('.train-board button')];
    const delay = document.getElementById('train-delay');
    const minutes = document.querySelector('output[for="train-delay"]');
    const next = document.querySelector('.next-station');
    let current = 0;
    let delayFrom = null;

    function updateBoard() {
        const last = current === stations.length - 1;
        delay.disabled = last;
        minutes.value = delay.value + ' min';
        stations.forEach((station, index) => {
            station.setAttribute('aria-pressed', String(index === current));
            const extra = delayFrom !== null && index > delayFrom ? delay.valueAsNumber : 0;
            station.lastElementChild.textContent = Number(station.dataset.minute) + extra + ' min';
        });
        next.firstElementChild.hidden = last;
        next.lastElementChild.hidden = !last;
        const stop = stations[last ? current : current + 1];
        next.querySelector('strong').textContent = stop.firstElementChild.textContent + ' · ' + stop.lastElementChild.textContent;
    }

    stations.forEach((station, index) => {
        station.addEventListener('click', () => {
            current = index;
            updateBoard();
        });
    });
    delay.addEventListener('input', () => {
        // Keep the delay from its first affected leg as the visitor advances.
        delayFrom = delay.valueAsNumber ? Math.min(current, delayFrom ?? current) : null;
        updateBoard();
    });
    updateBoard();
})();
