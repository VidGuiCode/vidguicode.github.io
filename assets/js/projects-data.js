// Projects Data - Single Source of Truth

// Centralized Category Definitions
// Add new categories here - they will automatically appear in filters and translations
const PROJECT_CATEGORIES = {
    'Infrastructure': {
        key: 'projects.category.infrastructure',
        icon: 'server-cog',
        order: 1
    },
    'Web Development': {
        key: 'projects.category.webdev',
        icon: 'code-2',
        order: 2
    },
    'AI & Automation': {
        key: 'projects.category.ai',
        icon: 'bot',
        order: 3
    },
    'IoT': {
        key: 'projects.category.iot',
        icon: 'sprout',
        order: 4
    },
    'School Projects': {
        key: 'projects.category.school',
        icon: 'graduation-cap',
        order: 5
    },
    'Cloud Computing': {
        key: 'projects.category.cloud',
        icon: 'cloud',
        order: 6
    },
    'DevOps': {
        key: 'projects.category.devops',
        icon: 'git-branch',
        order: 7
    },
    'Networking': {
        key: 'projects.category.networking',
        icon: 'network',
        order: 8
    },
    'Full-Stack': {
        key: 'projects.category.fullstack',
        icon: 'layers',
        order: 9
    },
    'Database': {
        key: 'projects.category.database',
        icon: 'database',
        order: 10
    },
    'Security': {
        key: 'projects.category.security',
        icon: 'shield',
        order: 11
    },
    'Open Source': {
        key: 'projects.category.opensource',
        icon: 'github',
        order: 12
    }
};

// Helper function to get all category names
function getAllCategoryNames() {
    return Object.keys(PROJECT_CATEGORIES);
}

// Helper function to validate if a category exists
function isValidCategory(category) {
    return PROJECT_CATEGORIES.hasOwnProperty(category);
}

// lastUpdated is the date the published facts changed (YYYY-MM-DD).
// Keep it for wording, style and build changes. Work dates describe the project itself.
const PROJECTS = [
    {
        id: 'assemblash',
        name: 'Assemblash',
        nameKey: 'projects.assemblash.title',
        description: 'I built a local design editor where you can follow AI edits live, create variants from a spreadsheet and export a multi-page PDF.',
        descriptionKey: 'projects.assemblash.desc',
        category: 'AI & Automation',
        categoryKey: 'projects.category.ai',
        categories: ['AI & Automation', 'Open Source'],
        categoryKeys: ['projects.category.ai', 'projects.category.opensource'],
        searchTerms: ['v1.16.4', 'Studio', 'charts', 'tables', 'QR codes', 'page sets', 'print', 'CSV', 'PDF', 'JPEG', 'WebP', 'graphic design', 'graphics', 'images', 'templates', 'SVG', 'PNG', 'TypeScript', 'CLI', 'Rust API'],
        tags: ['Rust', 'TypeScript', 'MCP', 'SVG', 'CLI', 'Web Editor', 'HTTP API', 'Editable Documents', 'Open Source'],
        stack: [
            { group: 'engine', section: 'model', tools: ['Rust', 'MCP', 'CLI', 'HTTP API'] },
            { group: 'editor', section: 'edits', tools: ['TypeScript', 'Web Editor', 'CSV'] },
            { group: 'graphics', section: 'export', tools: ['PNG', 'SVG', 'JPEG', 'WebP', 'PDF', 'resvg', 'tiny-skia'] },
            { group: 'tests', section: 'release', tools: ['GitHub Actions'] }
        ],
        icon: 'layers',
        iconImage: 'assets/img/projects/assemblash/assemblash-mark.svg',
        status: 'released',
        statusKey: 'projects.status.released',
        dateCompleted: '2026-09-05',
        lastUpdated: '2026-12-16',
        githubUrl: 'https://github.com/VidGuiCode/assemblash',
        link: 'projects/project-assemblash',
        featured: true,
        priority: 1
    },
    {
        id: 'homelab',
        name: 'Home Lab Personal Cloud',
        nameKey: 'projects.homelab.title',
        description: 'My home servers store my files and photos. They also run apps I built to track job applications and practise vocabulary.',
        descriptionKey: 'projects.homelab.desc',
        category: 'Infrastructure',
        categoryKey: 'projects.category.infrastructure',
        categories: ['Infrastructure', 'Cloud Computing', 'DevOps', 'Full-Stack', 'Security', 'Networking', 'Database', 'Web Development', 'AI & Automation'],
        categoryKeys: ['projects.category.infrastructure', 'projects.category.cloud', 'projects.category.devops', 'projects.category.fullstack', 'projects.category.security', 'projects.category.networking', 'projects.category.database', 'projects.category.webdev', 'projects.category.ai'],
        searchTerms: ['Transcription', 'Video search', 'Embeddings', 'Full-text search', 'SSO', 'Single Sign On', 'Single Sign-On', 'JWT SSO', 'OIDC', 'OAuth', 'OAuth2', 'OAuth 2.0', 'OpenID Connect', 'Identity Provider', 'Federated Login', 'Passkeys', 'Passwordless', 'WebAuthn', 'FIDO2', '2FA', 'MFA', 'Authentication', 'Authorization', 'CrowdSec', 'SearXNG', 'Retriever Agent', 'Research Agent', 'Web Research', 'Private Meta Search', 'Headless Browsing', 'LiveKit', 'WebRTC', 'Keyframe Video', 'Typer CLI', 'S3 Object Storage', 'Object Storage', 'Home Lab', 'Cloud Storage', 'backups', 'photos', 'files', 'security', 'Self hosting', 'TypeScript', 'React', 'VPN', 'Linux'],
        tags: ['Kubernetes', 'Docker', 'WireGuard', 'TrueNAS', 'FastAPI', 'K3s', 'Docker Compose', 'Python', 'SvelteKit', 'Caddy', 'Traefik', 'JWT', 'TOTP', 'SQLite', 'Alembic', 'Portainer', 'Playwright', 'AI', 'Ollama', 'AI Agents', 'ZFS', 'MinIO', 'Jellyfin', 'Immich', 'Nextcloud', 'Navidrome', 'Forgejo', 'Tailscale'],
        stack: [
            { group: 'server', section: 'apps', tools: ['Kubernetes', 'K3s', 'Docker Compose', 'Traefik', 'Portainer'] },
            { group: 'storage', section: 'storage', tools: ['TrueNAS SCALE', 'ZFS', 'Nextcloud', 'Immich', 'MinIO'] },
            { group: 'access', section: 'access', tools: ['WireGuard', 'Tailscale', 'Caddy', 'CrowdSec', 'OpenID Connect', 'OAuth 2.0', 'JWT', 'Passkeys'] },
            { group: 'app', section: 'apps', tools: ['FastAPI', 'SvelteKit', 'React', 'TypeScript', 'Python', 'SQLAlchemy', 'SQLite', 'Alembic', 'Typer'] },
            { group: 'ai', section: 'ai', tools: ['Ollama', 'Playwright', 'Sharp', 'SearXNG'] },
            { group: 'data', section: 'video-search', tools: ['Whisper', 'FTS5', 'sqlite-vec'] },
            { group: 'voice', section: 'voice', tools: ['Kokoro', 'Piper', 'LiveKit', 'WebRTC'] },
            { group: 'services', section: 'apps', tools: ['Forgejo', 'Jellyfin', 'Navidrome', 'Resend'] },
            { group: 'graphics', section: 'ai', tools: ['Qwen Wan', 'Seedance'] }
        ],
        icon: 'server-cog',
        status: 'maintained',
        statusKey: 'projects.status.maintained',
        milestoneDate: '2025-03',
        dateStarted: '2025-03',
        lastUpdated: '2026-12-16',
        link: 'projects/project-homelab',
        featured: true,
        priority: 3
    },
    {
        id: 'cylro',
        name: 'Cylro',
        nameKey: 'projects.cylro.title',
        description: 'Teams build and manage websites in one workspace, reuse designs and choose who can work on each site.',
        descriptionKey: 'projects.cylro.desc',
        category: 'Web Development',
        categoryKey: 'projects.category.webdev',
        categories: ['Web Development', 'Full-Stack', 'Infrastructure', 'Cloud Computing', 'DevOps', 'Database', 'Security', 'AI & Automation'],
        categoryKeys: ['projects.category.webdev', 'projects.category.fullstack', 'projects.category.infrastructure', 'projects.category.cloud', 'projects.category.devops', 'projects.category.database', 'projects.category.security', 'projects.category.ai'],
        searchTerms: ['website builder', 'team permissions', 'content management', 'CMS', 'static site', 'MCP', 'Redis', 'SuperTokens', 'S3', 'Forgejo', 'CI', 'Plane', 'Backups', 'NetBird', 'Grafana', 'Prometheus', 'restic', 'Linux', 'Debian', 'Caddy', 'VPN'],
        tags: ['Nuxt', 'PostgreSQL', 'Docker', 'Vue', 'Node.js', 'Website Operations', 'Multi-site', 'Structured Editing', 'Controlled Publishing', 'Role-based Access', 'Express'],
        stack: [
            { group: 'editor', section: 'cylro-tech-stack', tools: ['Nuxt', 'Vue', 'Pinia', 'Tailwind CSS'] },
            { group: 'access', section: 'cylro-tech-backend', tools: ['Node.js', 'Express', 'SuperTokens'] },
            { group: 'data', section: 'cylro-tech-stack', tools: ['PostgreSQL', 'pgvector', 'Redis'] },
            { group: 'publish', section: 'cylro-tech-publishing', tools: ['S3 API'] },
            { group: 'deploy', section: 'cylro-tech-infrastructure', tools: ['Docker', 'Docker Compose', 'Debian', 'systemd'] },
            { group: 'services', section: 'cylro-internal-platform', tools: ['Forgejo', 'Forgejo Actions', 'Plane', 'Postfix', 'OpenDKIM', 'MariaDB'] },
            { group: 'security', section: 'cylro-tech-security', tools: ['NetBird', 'WireGuard', 'Caddy', 'CrowdSec', 'nftables', 'Let’s Encrypt', 'Infisical'] },
            { group: 'monitor', section: 'cylro-internal-platform', tools: ['Uptime Kuma', 'Prometheus', 'Grafana', 'Alertmanager'] },
            { group: 'backup', section: 'cylro-internal-platform', tools: ['restic'] }
        ],
        icon: 'layout',
        iconImage: 'assets/img/projects/cylro/cylro-app-icon-brand.svg',
        status: 'in-development',
        statusKey: 'projects.status.inDevelopment',
        dateStarted: '2025-08',
        lastUpdated: '2026-12-16',
        link: 'projects/project-cylro',
        featured: true,
        priority: 2
    },
    {
        id: 'pif',
        name: 'Smart Plant Monitoring - Final Project',
        nameKey: 'projects.plant.title',
        description: 'Plantimeter checks the soil and waters a plant when it gets too dry. A touchscreen shows the latest readings.',
        descriptionKey: 'projects.plant.desc',
        category: 'IoT',
        categoryKey: 'projects.category.iot',
        categories: ['IoT', 'School Projects', 'Full-Stack', 'Networking', 'Database', 'Infrastructure'],
        categoryKeys: ['projects.category.iot', 'projects.category.school', 'projects.category.fullstack', 'projects.category.networking', 'projects.category.database', 'projects.category.infrastructure'],
        searchTerms: ['Plantimeter', 'PIF', 'plants', 'gardening', 'automatic watering', 'soil moisture', 'sensors', 'Raspberry Pi', 'Internet of Things'],
        tags: ['ESP8266', 'Raspberry Pi', 'PHP', 'MariaDB', 'Cisco', 'IoT', 'Wemos D1 Mini', 'Raspberry Pi 4', 'phpMyAdmin', 'Apache', 'SSL', 'Fail2Ban', 'UFW', 'VLAN', 'NAT', 'RAID1', 'Backup', 'Bash', 'DHT22', 'BH1750', 'SEN0193', 'ULN2803', 'Water Pump', 'Grow LED', 'RGB LED'],
        stack: [
            { group: 'hardware', section: 'sensing', tools: ['ESP8266', 'Wemos D1 Mini', 'DHT22', 'BH1750', 'SEN0193', 'ULN2803', 'Wi-Fi'] },
            { group: 'app', section: 'screen', tools: ['Raspberry Pi 4', 'PHP', 'MariaDB', 'Apache', 'phpMyAdmin'] },
            { group: 'network', section: 'network', tools: ['Cisco Packet Tracer', 'Cisco ISR4331', 'VLAN', 'NAT'] },
            { group: 'backup', section: 'storage', tools: ['RAID 1', 'Bash', 'rsync', 'SSH', 'Ubuntu'] },
            { group: 'security', section: 'network', tools: ['SSL', 'Fail2Ban', 'UFW'] }
        ],
        icon: 'sprout',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2025-06',
        dateStarted: '2024-09',
        lastUpdated: '2026-11-20',
        score: '59/60',
        link: 'projects/project-pif',
        featured: true,
        priority: 13
    },
    {
        id: 'ai-hermes-agent',
        name: 'Hermes AI Agent',
        nameKey: 'projects.hermes.title',
        description: 'My assistant follows up on earlier research and sends reminders. It also alerts my phone when a home service stops working.',
        descriptionKey: 'projects.hermes.desc',
        category: 'AI & Automation',
        categoryKey: 'projects.category.ai',
        categories: ['AI & Automation', 'Infrastructure', 'DevOps', 'Networking'],
        categoryKeys: ['projects.category.ai', 'projects.category.infrastructure', 'projects.category.devops', 'projects.category.networking'],
        searchTerms: ['Hermes', 'personal assistant', 'reminders', 'voice messages', 'research', 'monitoring', 'Linux', 'MCP', 'Home Lab', 'Model Context Protocol'],
        tags: ['Matrix', 'Groq', 'Docker', 'VPS', 'Synapse', 'Piper TTS', 'AI', 'Hermes Agent', 'AI Agents', 'Self-hosted', 'ntfy', 'Voice Notes', 'Mobiliteit.lu', 'Git Server', 'Email', 'Calendar', 'Homelab APIs', 'Markdown Wiki', 'Model Routing', 'Image Generation'],
        stack: [
            { group: 'chat', section: 'voice', tools: ['Matrix', 'Synapse', 'ntfy'] },
            { group: 'automation', section: 'hermes-tools', tools: ['Hermes Agent', 'MCP', 'Mobiliteit.lu'] },
            { group: 'voice', section: 'voice', tools: ['Groq', 'Piper'] },
            { group: 'data', section: 'memory', tools: ['Markdown', 'Git'] },
            { group: 'server', section: 'checks', tools: ['VPS', 'Docker', 'cron'] }
        ],
        icon: 'bot',
        iconImage: 'assets/img/projects/hermes/hermes.webp',
        status: 'in-development',
        statusKey: 'projects.status.inDevelopment',
        dateStarted: '2026-05',
        lastUpdated: '2026-12-16',
        link: 'projects/project-ai-hermes-agent',
        featured: true,
        priority: 4
    },
    {
        id: 'whispflow',
        name: 'WhispFlow',
        nameKey: 'projects.whispflow.title',
        description: 'WhispFlow turns meeting recordings into searchable text. Its summaries highlight decisions and tasks. You can keep the audio on your computer.',
        descriptionKey: 'projects.whispflow.desc',
        category: 'School Projects',
        categoryKey: 'projects.category.school',
        categories: ['School Projects', 'Full-Stack', 'Cloud Computing', 'AI & Automation'],
        categoryKeys: ['projects.category.school', 'projects.category.fullstack', 'projects.category.cloud', 'projects.category.ai'],
        searchTerms: ['meeting notes', 'captions', 'meetings', 'summary', 'audio', 'speech recognition', 'Whisper', 'subtitles'],
        tags: ['Whisper', 'Electron', 'Python', 'Node.js', 'FFmpeg', 'Ollama', 'faster-whisper', 'whisper.cpp', 'Groq', 'OpenAI', 'Mistral', 'Anthropic', 'AI', 'Transcription', 'Speech-to-Text', 'Local-First'],
        stack: [
            { group: 'audio', section: 'capture', tools: ['Electron', 'Node.js', 'MediaRecorder', 'FFmpeg'] },
            { group: 'voice', section: 'local', tools: ['Python', 'faster-whisper', 'whisper.cpp', 'Groq', 'OpenAI'] },
            { group: 'ai', section: 'summary', tools: ['Ollama', 'LM Studio', 'Mistral', 'Anthropic'] },
            { group: 'files', section: 'summary', tools: ['JSON', 'PDF', 'Word'] }
        ],
        icon: 'audio-waveform',
        iconImage: 'assets/img/projects/whispflow/whispflow-submark-96.webp',
        status: 'in-development',
        statusKey: 'projects.status.inDevelopment',
        dateStarted: '2025-10',
        lastUpdated: '2026-12-16',
        link: 'projects/project-whispflow',
        featured: true,
        priority: 11
    },
    {
        id: 'az-where',
        name: 'az-where',
        nameKey: 'projects.azwhere.title',
        description: 'Before I create an Azure server, I check which regions allow it and what it could cost. I can also check Terraform and Bicep files.',
        descriptionKey: 'projects.azwhere.desc',
        category: 'Cloud Computing',
        categoryKey: 'projects.category.cloud',
        categories: ['Cloud Computing', 'DevOps', 'Open Source'],
        categoryKeys: ['projects.category.cloud', 'projects.category.devops', 'projects.category.opensource'],
        searchTerms: ['azw', 'PostgreSQL', 'Azure Storage', 'Bicep', 'ZRS', 'preflight', 'VM size', 'regions', 'costs', 'location', 'quota'],
        tags: ['Azure', 'Terraform', 'Bicep', 'TypeScript', 'Node.js', 'CLI', 'Azure CLI', 'ARM REST', 'Regions', 'VM SKUs', 'Quota', 'Azure Policy', 'Resource Availability', 'Pricing', 'CI', 'Open Source', 'Commander.js', 'Vitest'],
        icon: 'map-pin',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-04',
        dateStarted: '2026-04',
        lastUpdated: '2026-12-16',
        githubUrl: 'https://github.com/VidGuiCode/az-where',
        link: 'projects/project-az-where',
        stack: [
            { group: 'engine', section: 'engine', tools: ['TypeScript', 'Node.js', 'Commander.js'] },
            { group: 'cloud', section: 'engine', tools: ['Azure CLI', 'Azure Resource Manager', 'Azure Policy'] },
            { group: 'services', section: 'quota', tools: ['Azure Storage', 'PostgreSQL Flexible Server'] },
            { group: 'files', section: 'files', tools: ['Terraform', 'Bicep'] },
            { group: 'tests', section: 'tests', tools: ['Vitest'] }
        ],
        featured: false,
        priority: 9
    },
    {
        id: 'network-monitoring',
        name: 'Network Monitoring with Prometheus',
        nameKey: 'projects.network-monitoring.title',
        description: 'Our team built a monitoring system with Prometheus, Grafana and Alertmanager for school services. We caused four failures, and each one raised the expected alert.',
        descriptionKey: 'projects.network-monitoring.desc',
        category: 'Networking',
        categoryKey: 'projects.category.networking',
        categories: ['Networking', 'Infrastructure', 'School Projects'],
        categoryKeys: ['projects.category.networking', 'projects.category.infrastructure', 'projects.category.school'],
        tags: ['Prometheus', 'Grafana', 'Alertmanager', 'Docker Compose', 'SNMP', 'Proxmox VE', 'Discord', 'Linux'],
        stack: [
            { group: 'monitor', section: 'architecture', tools: ['Prometheus', 'Grafana', 'Alertmanager', 'PromQL'] },
            { group: 'network', section: 'plan', tools: ['Blackbox exporter', 'SNMP exporter', 'SNMP', 'ICMP'] },
            { group: 'server', section: 'architecture', tools: ['Proxmox VE', 'Ubuntu', 'node_exporter'] },
            { group: 'deploy', section: 'decisions', tools: ['Docker', 'Docker Compose', 'Git'] },
            { group: 'chat', section: 'alerts', tools: ['Discord'] },
            { group: 'tests', section: 'tests', tools: ['Nginx', 'stress-ng', 'promtool', 'amtool'] }
        ],
        searchTerms: ['ITMOS', 'BTS Cloud Computing', 'LGK', 'network monitoring', 'NMS', 'monitoring', 'alerting', 'observability', 'blackbox', 'node exporter', 'SNMP exporter', 'time series', 'dashboard', 'uptime', 'incident test', 'thresholds', 'Discord webhook', 'configuration as code'],
        icon: 'activity',
        iconImage: 'assets/img/logos/prometheus.svg',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-12',
        lastUpdated: '2026-12-17',
        link: 'projects/project-network-monitoring',
        featured: false,
        priority: 8
    },
    {
        id: 'gcp-infrastructure-challenge',
        name: 'Google Cloud Website and Private Backup',
        nameKey: 'projects.gcp-infrastructure-challenge.title',
        description: 'I put a public website on a Compute Engine virtual machine with one targeted firewall rule. A copy of the page went to a private Cloud Storage bucket.',
        descriptionKey: 'projects.gcp-infrastructure-challenge.desc',
        category: 'Cloud Computing',
        categoryKey: 'projects.category.cloud',
        categories: ['Cloud Computing', 'Infrastructure', 'School Projects'],
        categoryKeys: ['projects.category.cloud', 'projects.category.infrastructure', 'projects.category.school'],
        tags: ['Google Cloud', 'Compute Engine', 'Cloud Storage', 'Cloud Shell', 'VPC', 'Nginx', 'Debian', 'Linux'],
        stack: [
            { group: 'cloud', section: 'architecture', tools: ['Google Cloud', 'Compute Engine', 'Cloud Storage', 'Cloud Shell'] },
            { group: 'network', section: 'network', tools: ['Google Cloud VPC', 'Firewall rules', 'HTTP'] },
            { group: 'server', section: 'compute', tools: ['Debian', 'Nginx', 'Startup script'] },
            { group: 'storage', section: 'storage', tools: ['Cloud Storage', 'Uniform bucket-level access', 'Public access prevention'] },
            { group: 'backup', section: 'backup', tools: ['gcloud CLI', 'curl', 'Bash'] }
        ],
        searchTerms: ['GCP', 'Google Cloud Platform', 'BTS Cloud Computing', 'CLOSO1', 'sandbox', 'virtual machine', 'VM', 'e2-micro', 'firewall', 'network tag', 'subnet', 'bucket', 'object storage', 'block storage', 'backup', 'europe-west1', 'IAM', 'web server'],
        icon: 'cloud',
        iconImage: 'assets/img/logos/google-cloud.svg',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-12',
        lastUpdated: '2026-12-17',
        link: 'projects/project-gcp-infrastructure-challenge',
        featured: false,
        priority: 19
    },
    {
        id: 'kubernetes-rolling-updates',
        name: 'Kubernetes Rolling Updates and Rollbacks',
        nameKey: 'projects.kubernetes-rolling-updates.title',
        description: 'In a class workshop, our team updated a website on Kubernetes from v1 to v2, one Pod at a time. Then we read the revision history and rolled back to v1.',
        descriptionKey: 'projects.kubernetes-rolling-updates.desc',
        category: 'DevOps',
        categoryKey: 'projects.category.devops',
        categories: ['DevOps', 'Cloud Computing', 'School Projects'],
        categoryKeys: ['projects.category.devops', 'projects.category.cloud', 'projects.category.school'],
        tags: ['Kubernetes', 'Docker Desktop', 'kubectl', 'Apache', 'Nginx', 'Python', 'RBAC', 'YAML'],
        stack: [
            { group: 'cluster', section: 'setup', tools: ['Kubernetes', 'Docker Desktop', 'kubectl'] },
            { group: 'deploy', section: 'strategy', tools: ['YAML', 'ReplicaSet'] },
            { group: 'app', section: 'browser', tools: ['Apache', 'Nginx', 'Python'] },
            { group: 'security', section: 'browser', tools: ['RBAC'] },
            { group: 'tests', section: 'checks', tools: ['BusyBox', 'Bash', 'WSL'] }
        ],
        searchTerms: ['BTS Cloud Computing', 'K8s', 'rolling update', 'rollback', 'rollout undo', 'rollout history', 'rollout status', 'revision history', 'Deployment', 'ReplicaSet', 'maxSurge', 'maxUnavailable', 'minReadySeconds', 'readiness probe', 'ImagePullBackOff', 'ErrImagePull', 'port-forward', 'zero downtime', 'workshop'],
        icon: 'layers',
        iconImage: 'assets/img/logos/kubernetes.svg',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-11',
        lastUpdated: '2026-12-17',
        link: 'projects/project-kubernetes-rolling-updates',
        featured: false,
        priority: 15
    },
    {
        id: 'semaphore-ansible',
        name: 'Semaphore UI for Ansible',
        nameKey: 'projects.semaphore-ansible.title',
        description: 'Our team ran an Ansible lab playbook from Semaphore UI. It starts on a click or every night, and the task history keeps the output of each run.',
        descriptionKey: 'projects.semaphore-ansible.desc',
        category: 'DevOps',
        categoryKey: 'projects.category.devops',
        categories: ['DevOps', 'Infrastructure', 'School Projects'],
        categoryKeys: ['projects.category.devops', 'projects.category.infrastructure', 'projects.category.school'],
        tags: ['Semaphore UI', 'Ansible', 'Ansible Vault', 'Docker', 'ansible-lint', 'Nginx', 'HAProxy', 'MariaDB', 'Linux'],
        stack: [
            { group: 'automation', section: 'setup', tools: ['Semaphore UI', 'Ansible', 'Jinja2'] },
            { group: 'server', section: 'setup', tools: ['Docker', 'Docker Compose', 'Linux'] },
            { group: 'network', section: 'setup', tools: ['Nginx', 'HAProxy'] },
            { group: 'data', section: 'setup', tools: ['MariaDB', 'SQLite'] },
            { group: 'deploy', section: 'run', tools: ['Git', 'GitHub', 'Ansible Galaxy'] },
            { group: 'security', section: 'secrets', tools: ['Ansible Vault', 'SSH'] },
            { group: 'tests', section: 'tests', tools: ['ansible-lint'] }
        ],
        searchTerms: ['ICODE', 'BTS Cloud Computing', 'infrastructure as code', 'Semaphore', 'AWX', 'task template', 'schedule', 'cron', 'task history', 'Key Store', 'deploy key', 'idempotent', 'playbook', 'roles', 'web interface', 'configuration management'],
        icon: 'timer',
        iconImage: 'assets/img/logos/semaphore.svg',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-12',
        lastUpdated: '2026-12-17',
        link: 'projects/project-semaphore-ansible',
        featured: false,
        priority: 12
    },
    {
        id: 'lab-pilot',
        name: 'Lab Pilot',
        nameKey: 'projects.lab-pilot.title',
        description: 'A small Azure lab that one command deploys with Terraform. My tool az-where selects the region and the VM size. The first deployment works, and the scenarios are next.',
        descriptionKey: 'projects.lab-pilot.desc',
        category: 'Cloud Computing',
        categoryKey: 'projects.category.cloud',
        categories: ['Cloud Computing', 'Infrastructure', 'DevOps', 'School Projects'],
        categoryKeys: ['projects.category.cloud', 'projects.category.infrastructure', 'projects.category.devops', 'projects.category.school'],
        tags: ['Azure', 'Terraform', 'az-where', 'AZ-104', 'PowerShell', 'cloud-init', 'Docker', 'Nginx', 'Ubuntu', 'Infrastructure as Code', 'Azure Budgets', 'Network Security Group'],
        stack: [
            { group: 'cloud', section: 'design', tools: ['Azure', 'Azure Virtual Network', 'Network Security Group'] },
            { group: 'deploy', section: 'design', tools: ['Terraform', 'PowerShell'] },
            { group: 'automation', section: 'region-choice', tools: ['az-where', 'Azure CLI', 'Azure Policy'] },
            { group: 'server', section: 'first-deploy', tools: ['Ubuntu', 'cloud-init', 'Docker', 'Nginx'] },
            { group: 'monitor', section: 'first-deploy', tools: ['Azure Cost Management'] }
        ],
        searchTerms: ['AZ-104', 'BTS Cloud Computing', 'Lab Pilot', 'LabPilot', 'student subscription', 'region', 'VM size', 'quota', 'budget', 'break and repair', 'Network Watcher', 'Run Command', 'infrastructure as code'],
        icon: 'cloud-cog',
        iconImage: 'assets/img/logos/azure-logo.webp',
        status: 'in-development',
        statusKey: 'projects.status.inDevelopment',
        dateStarted: '2026-10',
        lastUpdated: '2026-12-17',
        link: 'projects/project-lab-pilot',
        featured: false,
        priority: 16
    },
    {
        id: 'azure-bicep',
        name: 'Azure Bicep Live Deployment',
        nameKey: 'projects.azure-bicep.title',
        description: 'Sven Kugner and I explained Azure Bicep with code and a terminal only. One template deploys a Linux VM and its network, and one command removes it.',
        descriptionKey: 'projects.azure-bicep.desc',
        category: 'Cloud Computing',
        categoryKey: 'projects.category.cloud',
        categories: ['Cloud Computing', 'DevOps', 'School Projects'],
        categoryKeys: ['projects.category.cloud', 'projects.category.devops', 'projects.category.school'],
        tags: ['Bicep', 'Azure', 'Azure CLI', 'Infrastructure as Code', 'ARM', 'Terraform', 'Ubuntu'],
        stack: [
            { group: 'deploy', section: 'deployment', tools: ['Bicep', 'Azure CLI', 'Azure Resource Manager', 'PowerShell', 'JMESPath'] },
            { group: 'network', section: 'template', tools: ['VNet', 'NSG', 'Public IP'] },
            { group: 'server', section: 'template', tools: ['Azure VM', 'Ubuntu', 'Trusted Launch'] },
            { group: 'automation', section: 'terraform', tools: ['Terraform', 'az-where'] },
            { group: 'security', section: 'terraform', tools: ['Azure Key Vault', 'SSH'] }
        ],
        searchTerms: ['BTS Cloud Computing', 'TBUCO2', 'IaC', 'infrastructure as code', 'ARM template', 'ARM JSON', 'what-if', 'az deployment group create', 'naming convention', 'resource group', 'virtual machine', 'technical meeting', 'live demo', 'Sven Kugner', 'Azure for Students'],
        icon: 'file-code-2',
        iconImage: 'assets/img/logos/bicep.webp',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-03',
        lastUpdated: '2026-12-17',
        link: 'projects/project-azure-bicep',
        featured: false,
        priority: 20
    },
    {
        id: 'ansible-web-infrastructure',
        name: 'Ansible Web Infrastructure',
        nameKey: 'projects.ansible-web-infrastructure.title',
        description: 'I used Ansible to build a load-balanced website on four servers. One playbook builds it, and a second one removes it.',
        descriptionKey: 'projects.ansible-web-infrastructure.desc',
        category: 'DevOps',
        categoryKey: 'projects.category.devops',
        categories: ['DevOps', 'Infrastructure', 'School Projects'],
        categoryKeys: ['projects.category.devops', 'projects.category.infrastructure', 'projects.category.school'],
        tags: ['Ansible', 'Ansible Vault', 'HAProxy', 'Nginx', 'PostgreSQL', 'Proxmox VE', 'Flask', 'Linux'],
        stack: [
            { group: 'automation', section: 'architecture', tools: ['Ansible', 'Ansible Vault', 'Jinja2', 'WSL'] },
            { group: 'network', section: 'balancer', tools: ['HAProxy', 'Nginx'] },
            { group: 'app', section: 'health', tools: ['Python', 'Flask', 'Gunicorn', 'systemd'] },
            { group: 'data', section: 'health', tools: ['PostgreSQL'] },
            { group: 'security', section: 'security', tools: ['UFW', 'SSH'] },
            { group: 'server', section: 'architecture', tools: ['Proxmox VE', 'Ubuntu', 'cloud-init'] }
        ],
        searchTerms: ['Devoteam', 'EXTEX', 'BTS Cloud Computing', 'load balancer', 'load balancing', 'round robin', 'playbook', 'roles', 'handlers', 'idempotent', 'infrastructure as code', 'configuration management', 'teardown', 'failover', 'health check', 'firewall'],
        icon: 'network',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-11',
        lastUpdated: '2026-12-17',
        link: 'projects/project-ansible-web-infrastructure',
        featured: false,
        priority: 6
    },
    {
        id: 'hybrid-cloud-devops',
        name: 'Hybrid Cloud DevOps',
        nameKey: 'projects.hybrid-cloud-devops.title',
        description: 'I used Kubernetes to update the service behind Mission Control. The dashboard kept showing live readings as each copy changed version.',
        descriptionKey: 'projects.hybrid-cloud-devops.desc',
        category: 'DevOps',
        categoryKey: 'projects.category.devops',
        categories: ['DevOps', 'Cloud Computing', 'Infrastructure', 'School Projects'],
        categoryKeys: ['projects.category.devops', 'projects.category.cloud', 'projects.category.infrastructure', 'projects.category.school'],
        tags: ['Kubernetes', 'Azure', 'Terraform', 'GitHub Actions', 'Argo CD', 'Proxmox VE', 'Kubespray', 'Docker', 'GitOps', 'Prometheus', 'Grafana'],
        stack: [
            { group: 'cluster', section: 'cluster', tools: ['Kubernetes', 'Kubespray', 'Ansible', 'Calico', 'etcd'] },
            { group: 'deploy', section: 'git', tools: ['GitHub Actions', 'Docker', 'Azure Container Registry', 'Git', 'Argo CD', 'SSH'] },
            { group: 'monitor', section: 'monitor', tools: ['Helm', 'Prometheus', 'Grafana', 'Alertmanager', 'PromQL'] },
            { group: 'server', section: 'cluster', tools: ['Proxmox VE', 'Ubuntu', 'Terraform'] },
            { group: 'network', section: 'services', tools: ['NodePort', 'DNS'] },
            { group: 'app', section: 'services', tools: ['Go', 'React', 'Nginx'] }
        ],
        searchTerms: ['Mission Control', 'Devoteam', 'EXTEX', 'BTS Cloud Computing', 'Hybrid Cloud', 'CI/CD', 'ACR', 'Linux', 'K8s', 'rolling update', 'readiness', 'liveness', 'kube-prometheus-stack', 'local-path', 'Azure for Students'],
        icon: 'git-branch',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-12',
        lastUpdated: '2026-12-15',
        link: 'projects/project-hybrid-cloud-devops',
        featured: false,
        priority: 5
    },
    {
        id: 'aws-image-converter',
        name: 'AWS Image Converter',
        nameKey: 'projects.aws-image-converter.title',
        description: 'Our team built a tool to prepare images for the web. In one test, we cut the file size by 91.6%.',
        descriptionKey: 'projects.aws-image-converter.desc',
        category: 'Cloud Computing',
        categoryKey: 'projects.category.cloud',
        categories: ['Cloud Computing', 'School Projects', 'DevOps', 'Security'],
        categoryKeys: ['projects.category.cloud', 'projects.category.school', 'projects.category.devops', 'projects.category.security'],
        searchTerms: ['AWS', 'S3', 'Serverless', 'resize', 'photo', 'image compression', 'WebP', 'JPEG', 'PNG', 'cleanup', 'AWS Academy'],
        tags: ['AWS Lambda', 'Python', 'S3', 'Amazon EC2', 'Flask', 'Amazon S3', 'CloudWatch', 'EventBridge', 'Pillow'],
        stack: [
            { group: 'app', section: 'trigger', tools: ['Flask', 'Python', 'Pillow', 'Amazon EC2'] },
            { group: 'cloud', section: 'trigger', tools: ['Amazon S3', 'AWS Lambda'] },
            { group: 'monitor', section: 'logs', tools: ['Amazon CloudWatch'] },
            { group: 'automation', section: 'limits', tools: ['Amazon EventBridge', 'Bash', 'AWS CLI'] }
        ],
        icon: 'image',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-11',
        lastUpdated: '2026-11-20',
        link: 'projects/project-aws-image-converter',
        featured: false,
        priority: 10
    },
    {
        id: 'minicfl-az104',
        name: 'MiniCFL - Azure AZ-104 Demonstration',
        nameKey: 'projects.minicfl-az104.title',
        description: 'Our team simulated a train from Pétange to Luxembourg. The tracker shows its position, the next station and any delay.',
        descriptionKey: 'projects.minicfl-az104.desc',
        category: 'Cloud Computing',
        categoryKey: 'projects.category.cloud',
        categories: ['Cloud Computing', 'School Projects', 'Infrastructure', 'Networking', 'DevOps', 'Security'],
        categoryKeys: ['projects.category.cloud', 'projects.category.school', 'projects.category.infrastructure', 'projects.category.networking', 'projects.category.devops', 'projects.category.security'],
        searchTerms: ['MiniCFL', 'train tracker', 'Pétange', 'cost control', 'Azure Administrator', 'railway'],
        tags: ['Azure', 'Docker', 'PostgreSQL', 'Azure Functions', 'AZ-104', 'Team Project', 'Microsoft Entra ID', 'RBAC', 'Management Groups', 'Azure Policy', 'Budgets', 'Resource Groups', 'ACR', 'App Service', 'Web App for Containers', 'Azure VM', 'Managed Disks', 'VNet', 'Subnets', 'NSG', 'Azure Monitor', 'Log Analytics', 'Network Watcher', 'CFL'],
        stack: [
            { group: 'app', section: 'simulation', tools: ['Azure Functions', 'PostgreSQL', 'Azure Monitor'] },
            { group: 'cloud', section: 'deploy', tools: ['Azure App Service', 'Docker', 'Azure Container Registry'] },
            { group: 'network', section: 'network', tools: ['VNet', 'NSG', 'Network Watcher', 'Azure VM'] },
            { group: 'access', section: 'governance', tools: ['Microsoft Entra ID', 'RBAC', 'Azure Policy', 'Management Groups', 'Azure Budgets'] },
            { group: 'storage', section: 'network', tools: ['Azure Storage', 'Managed Disks'] },
            { group: 'monitor', section: 'simulation', tools: ['Application Insights', 'Log Analytics', 'Action Groups'] }
        ],
        icon: 'route',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-06',
        dateStarted: '2026-06',
        lastUpdated: '2026-06-26',
        link: 'projects/project-minicfl-az104',
        featured: true,
        priority: 7
    },
    {
        id: 'plane-cli',
        name: 'plane-cli',
        nameKey: 'projects.planecli.title',
        description: 'I built this CLI mainly for AI agents. They create tasks and plan work in Plane with short commands and read the answers as JSON.',
        descriptionKey: 'projects.planecli.desc',
        category: 'DevOps',
        categoryKey: 'projects.category.devops',
        categories: ['DevOps', 'Open Source', 'AI & Automation'],
        categoryKeys: ['projects.category.devops', 'projects.category.opensource', 'projects.category.ai'],
        tags: ['TypeScript', 'Node.js', 'CLI', 'Plane', 'REST API', 'AI Agents', 'Open Source', 'Automation', 'Vitest', 'Bun', 'Rust', 'TUI'],
        icon: 'square-kanban',
        iconImage: 'assets/img/logos/plane.png',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateStarted: '2026-03',
        lastUpdated: '2026-12-17',
        githubUrl: 'https://github.com/VidGuiCode/plane-cli',
        searchTerms: ['bulk import', 'issues', 'YAML', 'JSON', 'cycles', 'dry run', 'tasks', 'dashboard'],
        link: 'projects/project-plane-cli',
        stack: [
            { group: 'engine', section: 'engine', tools: ['TypeScript', 'Node.js', 'Commander.js'] },
            { group: 'automation', section: 'engine', tools: ['Plane', 'REST API', 'AI Agents'] },
            { group: 'files', section: 'preview', tools: ['JSON', 'YAML'] },
            { group: 'tests', section: 'tests', tools: ['Vitest'] }
        ],
        featured: false,
        priority: 18
    },
    {
        id: 'solidtime-cli',
        name: 'solidtime-cli',
        nameKey: 'projects.solidtimecli.title',
        description: 'I built this CLI mainly for AI agents. An agent logs its own time in Solidtime from the terminal, separate from my hours.',
        descriptionKey: 'projects.solidtimecli.desc',
        category: 'DevOps',
        categoryKey: 'projects.category.devops',
        categories: ['DevOps', 'Open Source', 'AI & Automation'],
        categoryKeys: ['projects.category.devops', 'projects.category.opensource', 'projects.category.ai'],
        tags: ['TypeScript', 'Node.js', 'CLI', 'Solidtime', 'REST API', 'AI Agents', 'Open Source', 'Time Tracking', 'Commander.js', 'Rust', 'TUI'],
        icon: 'timer',
        iconImage: 'assets/img/logos/solidtime.png',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-04',
        dateStarted: '2026-04',
        lastUpdated: '2026-12-17',
        githubUrl: 'https://github.com/VidGuiCode/solidtime-cli',
        searchTerms: ['timer', 'time entries', 'timesheet', 'parallel timers', 'reports', 'tags', 'dashboard'],
        link: 'projects/project-solidtime-cli',
        stack: [
            { group: 'engine', section: 'engine', tools: ['TypeScript', 'Node.js', 'Commander.js'] },
            { group: 'automation', section: 'engine', tools: ['Solidtime', 'REST API', 'AI Agents'] },
            { group: 'data', section: 'files', tools: ['JSON'] },
            { group: 'tests', section: 'tests', tools: ['Vitest'] }
        ],
        featured: false,
        priority: 24
    },
    {
        id: 'dolibarr-cli',
        name: 'dolibarr-cli',
        nameKey: 'projects.dolibarrcli.title',
        description: 'I built this CLI mainly for AI agents. They manage customers and invoices in Dolibarr, while previews and a read-only mode control what they may change.',
        descriptionKey: 'projects.dolibarrcli.desc',
        category: 'DevOps',
        categoryKey: 'projects.category.devops',
        categories: ['DevOps', 'Open Source', 'AI & Automation'],
        categoryKeys: ['projects.category.devops', 'projects.category.opensource', 'projects.category.ai'],
        tags: ['TypeScript', 'Node.js', 'CLI', 'Dolibarr', 'ERP', 'REST API', 'AI Agents', 'Open Source', 'Commander.js'],
        icon: 'receipt',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-04',
        dateStarted: '2026-04',
        lastUpdated: '2026-12-17',
        githubUrl: 'https://github.com/VidGuiCode/dolibarr-cli',
        searchTerms: ['invoice', 'customers', 'ERP', 'products', 'dry run', 'read-only', 'explain'],
        link: 'projects/project-dolibarr-cli',
        stack: [
            { group: 'engine', section: 'engine', tools: ['TypeScript', 'Node.js', 'Commander.js'] },
            { group: 'automation', section: 'engine', tools: ['Dolibarr', 'REST API', 'AI Agents'] },
            { group: 'data', section: 'files', tools: ['JSON'] },
            { group: 'tests', section: 'tests', tools: ['Vitest'] }
        ],
        featured: false,
        priority: 23
    },
    {
        id: 'infomaniak-cli',
        name: 'infomaniak-cli',
        nameKey: 'projects.infomaniakcli.title',
        description: 'I built this CLI mainly for AI agents. With one command, they read my Infomaniak mail, files and calendars as JSON.',
        descriptionKey: 'projects.infomaniakcli.desc',
        category: 'DevOps',
        categoryKey: 'projects.category.devops',
        categories: ['DevOps', 'Cloud Computing', 'Open Source', 'AI & Automation'],
        categoryKeys: ['projects.category.devops', 'projects.category.cloud', 'projects.category.opensource', 'projects.category.ai'],
        tags: ['Python', 'CLI', 'kSuite', 'IMAP', 'CalDAV', 'argparse', 'uv', 'Infomaniak', 'kDrive', 'kChat', 'Mail', 'CardDAV', 'Mattermost', 'REST API', 'AI Agents', 'Open Source'],
        icon: 'cloud',
        iconImage: 'assets/img/logos/infomaniak.png',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-06',
        dateStarted: '2026-06',
        lastUpdated: '2026-12-17',
        githubUrl: 'https://github.com/VidGuiCode/infomaniak-cli',
        searchTerms: ['ik', 'mailbox', 'contacts', 'calendar', 'sender lists', 'email', 'profiles'],
        link: 'projects/project-infomaniak-cli',
        stack: [
            { group: 'engine', section: 'engine', tools: ['Python', 'argparse', 'uv'] },
            { group: 'automation', section: 'profiles', tools: ['REST API', 'IMAP', 'CardDAV', 'CalDAV'] },
            { group: 'services', section: 'profiles', tools: ['kSuite', 'kDrive', 'kChat'] },
            { group: 'data', section: 'profiles', tools: ['JSON'] }
        ],
        featured: false,
        priority: 22
    },
    {
        id: 'sentinel',
        name: 'Sentinel',
        nameKey: 'projects.sentinel.title',
        description: 'Sentinel shows live Linux performance graphs and container activity in the terminal. An AI agent can read the same data as one line of JSON.',
        descriptionKey: 'projects.sentinel.desc',
        category: 'Infrastructure',
        categoryKey: 'projects.category.infrastructure',
        categories: ['Infrastructure', 'DevOps', 'Security', 'Open Source'],
        categoryKeys: ['projects.category.infrastructure', 'projects.category.devops', 'projects.category.security', 'projects.category.opensource'],
        searchTerms: ['system monitoring', 'graphs', 'server health', 'fleet', 'webhooks', 'CPU', 'SSH', 'performance'],
        tags: ['Linux', 'Python', 'Docker', 'Kubernetes', 'TUI', 'System Monitor', 'Security', 'Raspberry Pi', 'btop', 'Open Source'],
        icon: 'activity',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-01',
        dateStarted: '2025-12',
        lastUpdated: '2026-12-17',
        githubUrl: 'https://github.com/VidGuiCode/sentinel',
        link: 'projects/project-sentinel',
        stack: [
            { group: 'engine', section: 'engine', tools: ['Python', 'Linux', 'Raspberry Pi'] },
            { group: 'monitor', section: 'files', tools: ['Docker', 'Kubernetes'] },
            { group: 'network', section: 'collection', tools: ['SSH', 'JSON'] },
            { group: 'automation', section: 'lifecycle', tools: ['Webhooks'] }
        ],
        featured: false,
        priority: 17
    },
    {
        id: 'teams-broadcast',
        name: 'Teams Broadcast System',
        nameKey: 'projects.teamsbroadcast.title',
        description: 'A teacher can write one announcement for more than 20 Teams channels. The app shows which channels received the message.',
        descriptionKey: 'projects.teamsbroadcast.desc',
        category: 'School Projects',
        categoryKey: 'projects.category.school',
        categories: ['School Projects', 'Web Development', 'Cloud Computing', 'Database'],
        categoryKeys: ['projects.category.school', 'projects.category.webdev', 'projects.category.cloud', 'projects.category.database'],
        searchTerms: ['announcements', 'broadcast', 'school', 'teacher', 'message automation', 'Teams channels'],
        tags: ['Power Apps', 'Dataverse', 'Teams', 'Power Automate', 'Power Platform', 'Microsoft Teams', 'Low-code', 'Canvas App', 'Teams Connector', 'Microsoft 365', 'State Management', 'Audit Trail'],
        stack: [
            { group: 'app', section: 'state', tools: ['Power Apps', 'Power Fx'] },
            { group: 'automation', section: 'flows', tools: ['Power Automate', 'Teams connector', 'Apply to each', 'Microsoft Teams', 'Microsoft 365'] },
            { group: 'data', section: 'history', tools: ['Dataverse'] }
        ],
        icon: 'radio',
        iconImage: 'assets/img/logos/power-platform-logo.webp',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-01',
        dateStarted: '2025-11',
        lastUpdated: '2026-06-26',
        link: 'projects/project-teams-broadcast',
        featured: false,
        priority: 26
    },
    {
        id: 'gradingdino',
        name: 'GradingDino',
        nameKey: 'projects.gradingdino.title',
        description: 'Teachers enter grades and comments for their own courses. Students can check their progress in one place.',
        descriptionKey: 'projects.gradingdino.desc',
        category: 'School Projects',
        categoryKey: 'projects.category.school',
        categories: ['School Projects', 'Web Development', 'Full-Stack', 'Database'],
        categoryKeys: ['projects.category.school', 'projects.category.webdev', 'projects.category.fullstack', 'projects.category.database'],
        searchTerms: ['school grades', 'education', 'student', 'grades', 'grading', 'teacher'],
        tags: ['Django', 'PostgreSQL', 'Docker', 'Python', 'Argon2', 'Docker Compose', 'GitHub', 'Pico.css', 'SSR', 'Team Project'],
        stack: [
            { group: 'app', section: 'model', tools: ['Python', 'Django', 'Django admin'] },
            { group: 'access', section: 'access', tools: ['Argon2', 'Pico.css'] },
            { group: 'data', section: 'startup', tools: ['PostgreSQL', 'Docker Compose'] },
            { group: 'deploy', section: 'startup', tools: ['GitHub'] }
        ],
        icon: 'graduation-cap',
        iconImage: 'assets/img/projects/gradingdino/dino-icon.webp',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2025-11',
        dateStarted: '2025-10',
        lastUpdated: '2026-06-26',
        link: 'projects/project-gradingdino',
        featured: true,
        priority: 25
    },
    {
        id: 'rds-documentation',
        name: 'Remote Desktop Services (RDS) Documentation',
        nameKey: 'projects.rds.title',
        description: 'We showed how students can open a school desktop or a single Windows app on a personal laptop.',
        descriptionKey: 'projects.rds.desc',
        category: 'School Projects',
        categoryKey: 'projects.category.school',
        categories: ['School Projects', 'Infrastructure', 'Networking', 'Cloud Computing', 'Security'],
        categoryKeys: ['projects.category.school', 'projects.category.infrastructure', 'projects.category.networking', 'projects.category.cloud', 'projects.category.security'],
        searchTerms: ['remote learning', 'RemoteApp', 'RDP', 'shared desktop'],
        tags: ['Windows Server', 'RDS', 'DNS', 'Active Directory', 'Windows Server 2022', 'Remote Desktop Services', 'AD DS', 'RD Web Access', 'Session-based deployment', 'RDS_Students', 'Windows 11', 'Hosts file', 'Self-signed certificate'],
        stack: [
            { group: 'server', section: 'roles', tools: ['Windows Server 2022', 'Remote Desktop Services', 'RD Connection Broker', 'RD Session Host', 'DNS'] },
            { group: 'access', section: 'identity', tools: ['Active Directory', 'RD Web Access'] },
            { group: 'app', section: 'client', tools: ['Windows 11', 'RDP', 'RemoteApp'] }
        ],
        icon: 'monitor',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2025-12',
        dateStarted: '2025-11',
        lastUpdated: '2026-06-26',
        link: 'projects/project-rds-documentation',
        featured: false,
        priority: 27
    },
    {
        id: 'unraid-nas',
        name: 'UnRAID Storage Server (NAS)',
        nameKey: 'projects.unraid.title',
        description: 'We turned a bare server into shared storage. Each user gets access to specific folders. A Windows PC can also use a network disk.',
        descriptionKey: 'projects.unraid.desc',
        category: 'School Projects',
        categoryKey: 'projects.category.school',
        categories: ['School Projects', 'Infrastructure', 'Networking', 'Security'],
        categoryKeys: ['projects.category.school', 'projects.category.infrastructure', 'projects.category.networking', 'projects.category.security'],
        searchTerms: ['storage', 'shared drive', 'file sharing', 'network disk'],
        tags: ['UnRAID', 'RAID 5', 'iSCSI', 'Btrfs', 'SMB', 'SATA', 'NAS', 'Intel SR2600', 'Xeon X5650', 'Areca ARC-1880', 'RAID 1', 'XFS', 'SAS', 'LUN', 'NFS', 'IPMI', 'Intel RMM3', 'Linux', 'Rack Server', 'Block Storage', 'Access Control'],
        stack: [
            { group: 'hardware', section: 'hardware', tools: ['Intel SR2600', 'Xeon X5650', 'IPMI', 'Intel RMM3'] },
            { group: 'storage', section: 'arrays', tools: ['UnRAID', 'Areca ARC-1880', 'RAID 5', 'Btrfs', 'RAID 1', 'XFS', 'SAS', 'SATA'] },
            { group: 'network', section: 'sharing', tools: ['SMB', 'iSCSI', 'NTFS'] }
        ],
        icon: 'hard-drive',
        iconImage: 'assets/img/logos/unraid-mark.svg',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-03',
        dateStarted: '2026-02',
        lastUpdated: '2026-11-20',
        link: 'projects/project-unraid-nas',
        featured: true,
        priority: 21
    },
    {
        id: 'vircl-virtualization',
        name: 'Server Virtualization Systems',
        nameKey: 'projects.vircl-virtualization.title',
        description: 'We compared 17 features in VMware and Proxmox. On both platforms, we moved a running virtual machine between servers.',
        descriptionKey: 'projects.vircl-virtualization.desc',
        category: 'School Projects',
        categoryKey: 'projects.category.school',
        categories: ['School Projects', 'Infrastructure', 'Cloud Computing', 'Networking', 'DevOps'],
        categoryKeys: ['projects.category.school', 'projects.category.infrastructure', 'projects.category.cloud', 'projects.category.networking', 'projects.category.devops'],
        searchTerms: ['VIRCL', 'virtual machines', 'server migration', 'high availability'],
        tags: ['VMware ESXi', 'Proxmox VE', 'NFS', 'vCenter', 'VCSA', 'KVM', 'LXC', 'Type-1 Hypervisor', 'Clustering', 'vSphere HA', 'DRS', 'Corosync', 'Quorum', 'vMotion', 'Live Migration', 'PowerCLI', 'qm', 'iSCSI', 'Unraid', 'VMFS', 'LVM-thin', 'Snapshots', 'Templates', 'vzdump', 'Nested Virtualization', 'HP ProLiant', 'iLO'],
        stack: [
            { group: 'cluster', section: 'quorum', tools: ['VMware ESXi', 'vCenter', 'Proxmox VE', 'KVM', 'LXC'] },
            { group: 'automation', section: 'scheduling', tools: ['vSphere HA', 'DRS', 'Corosync', 'PowerCLI', 'qm', 'pveum'] },
            { group: 'storage', section: 'storage', tools: ['UnRAID', 'NFS', 'iSCSI', 'vMotion', 'VMFS', 'LVM-thin'] },
            { group: 'hardware', section: 'lab', tools: ['HP ProLiant DL380 Gen10', 'iLO'] },
            { group: 'backup', section: 'storage', tools: ['vzdump'] },
            { group: 'app', section: 'quorum', tools: ['Windows 10', 'Lubuntu'] }
        ],
        icon: 'server',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2026-06',
        dateStarted: '2026-04',
        lastUpdated: '2026-06-26',
        link: 'projects/project-vircl-virtualization',
        featured: true,
        priority: 14
    },
    {
        id: 'portfolio',
        name: 'Portfolio Website',
        nameKey: 'projects.portfolio.title',
        description: 'I built this site in five languages. Visitors can search for a skill, read a short project overview or explore the technical details.',
        descriptionKey: 'projects.portfolio.desc',
        category: 'Web Development',
        categoryKey: 'projects.category.webdev',
        categories: ['Web Development', 'Full-Stack'],
        categoryKeys: ['projects.category.webdev', 'projects.category.fullstack'],
        searchTerms: ['accessibility', 'translations', 'languages', 'web design'],
        tags: ['HTML', 'CSS', 'JavaScript', 'Vanilla JS', 'i18n', 'Fuse.js', 'Lucide', 'Responsive Design', 'Dark Mode', 'Search', 'Modals', 'SEO', 'Accessibility', 'Performance'],
        icon: 'code-2',
        status: 'completed',
        statusKey: 'projects.status.completed',
        dateCompleted: '2025-11',
        dateStarted: '2025-11',
        lastUpdated: '2026-12-15',
        link: '/',
        featured: false,
        priority: 28
    }
];

function categorySlug(category) {
    return category.toLowerCase().replace(/\s+/g, '');
}

// Helper Functions
function getAllProjects() {
    return PROJECTS;
}

function getProjectById(id) {
    return PROJECTS.find(p => p.id === id);
}

function getProjectsByCategory(category) {
    if (!category || category === 'all') return PROJECTS;
    return PROJECTS.filter(p => {
        // Check if project has this category in its categories array or single category
        if (p.categories && p.categories.length > 0) {
            return p.categories.includes(category);
        }
        return p.category === category;
    });
}

function getFeaturedProjects() {
    return PROJECTS.filter(p => p.featured);
}

function getCategories() {
    // Return all categories in defined order from PROJECT_CATEGORIES
    // This includes categories even if no projects use them yet
    return getAllCategoryNames().sort((a, b) => {
        const orderA = PROJECT_CATEGORIES[a]?.order || 999;
        const orderB = PROJECT_CATEGORIES[b]?.order || 999;
        return orderA - orderB;
    });
}

function projectTools(project) {
    return project.stack?.flatMap(row => row.tools) || [];
}

// Preserve the editor’s ordering, but only display tools in the documented stack.
function projectHighlights(project) {
    const tools = projectTools(project);
    if (!tools.length) return project.tags.slice(0, 3);
    const preferred = project.tags.filter(tag => tools.includes(tag));
    return [...new Set([...preferred, ...tools])].slice(0, 3);
}

// A tool can occur in several sections on one page. Count projects, not
// mentions, before linking it to a search in the directory.
let toolUsage;
function projectToolLink(name) {
    if (!toolUsage) {
        toolUsage = new Map();
        for (const project of PROJECTS) {
            const names = projectTools(project);
            for (const term of new Set(names)) {
                toolUsage.set(term, (toolUsage.get(term) || 0) + 1);
            }
        }
    }
    if (!(toolUsage.get(name) > 1)) return name;
    const label = t('case.showUses').replace('{name}', name);
    return `<a href="/projects?tool=${encodeURIComponent(name)}" title="${label}" aria-label="${label}">${name}</a>`;
}

function projectMark(item) {
    return item.iconImage
        ? `<img src="/${item.iconImage}" alt="" width="44" height="44">`
        : createIcon(item.icon);
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PROJECTS,
        PROJECT_CATEGORIES,
        getAllProjects,
        getProjectById,
        getProjectsByCategory,
        getFeaturedProjects,
        getCategories,
        getAllCategoryNames,
        isValidCategory
    };
}
