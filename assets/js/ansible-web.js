// Failover demo. One tick is one simulated second: a visitor request
// every second and a health check every 5 seconds, as in my HAProxy
// settings (check inter 5s fall 3 rise 2). Requests go round robin to
// the servers that are still in the pool.
(() => {
    const panel = document.querySelector('.lb-panel');
    const button = document.getElementById('toggle-web');
    if (!panel || !button) return;
    const status = panel.querySelector('.lb-status');
    const servers = [...panel.querySelectorAll('.lb-web')].map(node => ({
        node,
        label: node.querySelector('.lb-state'),
        answered: node.querySelector('[data-answered]'),
        failed: node.querySelector('[data-failed]'),
        running: true, inPool: true, fails: 0, goods: 0, ok: 0, errors: 0
    }));
    const web1 = servers[0];
    const states = {
        up: 'project.ansible-web-infrastructure.demo.state.up',
        failing: 'project.ansible-web-infrastructure.demo.state.failing',
        down: 'project.ansible-web-infrastructure.demo.state.down',
        rising: 'project.ansible-web-infrastructure.demo.state.rising'
    };
    let message = 'project.ansible-web-infrastructure.demo.say.ready';
    let second = 0;
    let next = 0;
    let timer = null;

    // The script writes these texts itself from now on.
    status.removeAttribute('data-i18n');
    for (const server of servers) server.label.removeAttribute('data-i18n');

    function stateOf(server) {
        if (server.running) return server.inPool ? 'up' : 'rising';
        return server.inPool ? 'failing' : 'down';
    }

    function render() {
        for (const server of servers) {
            const state = stateOf(server);
            const count = state === 'failing' ? server.fails : server.goods;
            server.node.dataset.state = state;
            server.label.textContent = t(states[state]).replace('{n}', count);
            server.answered.textContent = server.ok;
            server.failed.textContent = server.errors;
        }
    }

    function say(key) {
        message = key;
        status.textContent = t(key);
    }

    function flash(server, className) {
        server.node.classList.remove('lb-hit', 'lb-miss');
        void server.node.offsetWidth;
        server.node.classList.add(className);
    }

    function request() {
        const pool = servers.filter(server => server.inPool);
        if (!pool.length) return;
        const server = pool[next % pool.length];
        next = (pool.indexOf(server) + 1) % pool.length;
        if (server.running) {
            server.ok++;
            flash(server, 'lb-hit');
        } else {
            server.errors++;
            flash(server, 'lb-miss');
        }
    }

    function healthCheck() {
        for (const server of servers) {
            if (server.running) {
                server.fails = 0;
                server.goods++;
                if (!server.inPool && server.goods >= 2) {
                    server.inPool = true;
                    say('project.ansible-web-infrastructure.demo.say.back');
                }
            } else {
                server.goods = 0;
                server.fails++;
                if (server.inPool && server.fails >= 3) {
                    server.inPool = false;
                    say('project.ansible-web-infrastructure.demo.say.down');
                }
            }
        }
    }

    function tick() {
        second++;
        request();
        if (second % 5 === 0) healthCheck();
        render();
    }

    // Run until the pool matches the servers, then a few more requests.
    function run(extra) {
        clearInterval(timer);
        button.setAttribute('aria-disabled', 'true');
        let after = extra;
        timer = setInterval(() => {
            tick();
            if (web1.inPool !== web1.running) return;
            if (--after > 0) return;
            clearInterval(timer);
            timer = null;
            button.setAttribute('aria-disabled', 'false');
        }, 400);
    }

    button.addEventListener('click', () => {
        if (button.getAttribute('aria-disabled') === 'true') return;
        web1.running = !web1.running;
        web1.goods = 0;
        web1.fails = 0;
        button.firstElementChild.hidden = !web1.running;
        button.lastElementChild.hidden = web1.running;
        say(web1.running ? 'project.ansible-web-infrastructure.demo.say.started' : 'project.ansible-web-infrastructure.demo.say.stopped');
        render();
        run(4);
    });

    // A short burst of traffic when the demo first comes into view.
    new IntersectionObserver((entries, observer) => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        if (!timer && second === 0) run(6);
    }, { threshold: .4 }).observe(panel);

    document.addEventListener('portfolio:language', () => {
        status.textContent = t(message);
        render();
    });
    render();
    button.hidden = false;
})();
