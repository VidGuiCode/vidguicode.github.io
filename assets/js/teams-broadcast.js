(() => {
    const demo = document.querySelector('.broadcast-demo');
    const button = document.getElementById('run-broadcast');
    const channels = [...demo.querySelectorAll('input')];
    const messages = demo.querySelectorAll('[role="status"] p');
    let showingResults = false;

    function update(show) {
        showingResults = show;
        const selected = channels.filter(input => input.checked);
        const failed = selected.some(input => input.value === '7B');
        let status = '';
        if (!selected.length) status = 'empty';
        else if (show && !failed) status = 'ok';
        else if (show) status = selected.length === 1 ? 'only' : 'note';

        for (const input of channels) {
            const row = input.closest('label');
            row.querySelector('strong').hidden = !show || !input.checked;
            row.lastElementChild.hidden = !show || input.checked;
        }
        for (const message of messages) {
            message.hidden = message.dataset.i18n !== 'project.teams-broadcast.demo.' + status;
        }
        button.disabled = !selected.length;
        button.firstElementChild.hidden = show;
        button.lastElementChild.hidden = !show;
    }

    demo.addEventListener('change', () => update(false));
    button.addEventListener('click', () => update(!showingResults));
    update(false);
    button.hidden = false;
})();
