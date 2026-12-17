(() => {
    const panel = document.querySelector('.mission-panel');
    const button = document.getElementById('deploy-update');
    const copies = panel.querySelectorAll('.service-copies li');
    const count = document.getElementById('copy-count');
    const progress = count.parentElement;
    const complete = progress.nextElementSibling;
    const readings = [32, 34, 30, 31, 39, 38, 42, 48, 41, 44, 37, 34, 39, 36, 44, 51, 47, 42, 44, 37, 32, 35, 40, 39, 45];
    const samples = [...readings];

    function draw() {
        panel.querySelector('polyline').setAttribute('points',
            samples.map((value, i) => `${i * 15},${110 - value * 2}`).join(' '));
        document.getElementById('reading').textContent = samples.at(-1);
    }

    function showStep(updated) {
        const finished = updated === copies.length;
        copies.forEach((copy, index) => {
            copy.classList.toggle('updated', index < updated);
            copy.querySelector('span').textContent = index < updated ? 'v1.0.2' : 'v1.0.1';
        });
        count.textContent = `${updated} / ${copies.length}`;
        progress.hidden = finished;
        complete.hidden = !finished;
    }

    draw();
    button.hidden = false;
    button.addEventListener('click', () => {
        if (button.ariaDisabled === 'true') return;
        button.ariaDisabled = 'true';
        showStep(0);
        let tick = 0;
        const timer = setInterval(() => {
            samples.shift();
            samples.push(readings[tick++]);
            draw();
            if (tick % 4 !== 0) return;
            showStep(tick / 4);
            if (tick === copies.length * 4) {
                clearInterval(timer);
                button.firstElementChild.hidden = true;
                button.lastElementChild.hidden = false;
                button.ariaDisabled = 'false';
            }
        }, 350);
    });
})();
