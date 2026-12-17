// Keep the cloud credential first, then show the highest-ranked remaining
// credential and two recent training events. Outreach has its own directory tab.
(() => {
    const earned = getCertificationsSortedByRank().filter(item => item.status === 'completed');
    const cloud = item => item.category === 'Cloud Computing';
    const credentials = [...earned].sort((a, b) => cloud(b) - cloud(a)).slice(0, 2);
    const training = getFormationsSortedByDate()
        .filter(item => item.group !== 'outreach' && item.category !== 'Outreach')
        .slice(0, 2);

    for (const card of document.querySelectorAll('.selected-work-card')) {
        const project = getAllProjects().find(item => item.link === card.getAttribute('href'));
        if (!project?.stack) continue;
        const line = document.createElement('span');
        line.className = 'work-tools';
        for (const name of projectHighlights(project)) {
            const tool = document.createElement('span');
            tool.textContent = name;
            line.append(tool);
        }
        card.querySelector('.work-copy').append(line);
    }

    function renderHighlights() {
        const container = document.getElementById('credential-highlights');
        container.innerHTML = [...credentials, ...training].map(item => {
            const title = t(item.indexTitleKey || item.nameKey, item.name);
            const subtitle = item.statusKey ? t(item.statusKey) :
                t('certifications.type.training') + ' · ' + formatMonth(item.dateCompleted);
            return `<a class="credential" data-credential="${item.id}" aria-haspopup="dialog" href="certifications#${item.id}">
                ${credentialImage(item)}
                <div><h3>${title}</h3><p>${subtitle}</p></div>
                ${createIcon('arrow-up-right')}
            </a>`;
        }).join('');
    }
    document.addEventListener('portfolio:language', renderHighlights);
    document.addEventListener('portfolio:theme', renderHighlights);
    document.getElementById('certifications-structured-data').textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Professional Certifications',
        itemListElement: earned.map((cert, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
                '@type': 'EducationalOccupationalCredential',
                name: cert.name, credentialCategory: cert.category,
                recognizedBy: { '@type': 'Organization', name: cert.provider },
                url: cert.credlyUrl || cert.externalUrl
            }
        }))
    });
})();
