/**
 * Certifications Data
 * Central source of truth for all certifications and badges.
 * No database required - all relationships defined here.
 *
 * Generic Certification Levels:
 * - Beginner: Entry-level or foundational knowledge (e.g. "Fundamentals", "Foundational")
 * - Intermediate: Role-ready, hands-on experience (e.g. "Associate")
 * - Advanced: Deep or multi-domain expertise (e.g. "Professional", "Expert", "Specialty")
 */

// Certification level definitions with generic ranking
// Higher rank = higher level (used for sorting and "Highest Level" stat)
// Each level also carries i18n keys for its name and description.
const CERT_LEVELS = {
    ADVANCED: {
        rank: 3,
        label: 'Advanced',
        color: '#dc2626',
        description: 'Deep or multi-domain expertise',
        nameKey: 'certifications.level.advanced',
        descriptionKey: 'certifications.level.advanced.desc',
    },
    INTERMEDIATE: {
        rank: 2,
        label: 'Intermediate',
        color: '#2563eb',
        description: 'Role-ready, hands-on experience',
        nameKey: 'certifications.level.intermediate',
        descriptionKey: 'certifications.level.intermediate.desc',
    },
    BEGINNER: {
        rank: 1,
        label: 'Beginner',
        color: '#059669',
        description: 'Entry-level or foundational knowledge',
        nameKey: 'certifications.level.beginner',
        descriptionKey: 'certifications.level.beginner.desc',
    },
};

const CERTIFICATIONS = [
    {
        id: 'azure-az900',
        shortCode: 'badge-Azure-AZ900',
        name: 'Microsoft Certified: Azure Fundamentals',
        searchTerms: ['AZ-900', 'AZ900', 'Azure Fundamentals'],
        nameKey: 'cert.azure.az900.name', // Detail page translation key
        indexTitleKey: 'cert.az900.title', // Compact title for index section
        statusKey: 'cert.az900.status', // Status/subtitle line
        provider: 'Microsoft',
        category: 'Cloud Computing',
        level: CERT_LEVELS.BEGINNER, // Generic level: Beginner / Foundational
        image: 'assets/img/certifications/badge-azure-az900.webp',
        externalUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/',
        credlyUrl: 'https://www.credly.com/badges/241c91cc-eda3-4440-a17f-94f741d7d22d/public_url',
        description: 'The exam covered how Azure provides computing, storage and networking. It also tested how to manage access and estimate costs.',
        descriptionKey: 'cert.azure.az900.description', // Translation key
        examScore: 771, // Official exam score (pass 700)
        skills: ['Cloud Concepts', 'Azure Services', 'Security & Compliance', 'Azure Pricing'],
        skillsKeys: ['cert.azure.az900.skills.cloud', 'cert.azure.az900.skills.services', 'cert.azure.az900.skills.security', 'cert.azure.az900.skills.pricing'], // Translation keys
        relatedProjects: ['minicfl-az104'], // AZ-104 demo project used Azure Fundamentals knowledge
        relatedFormations: ['azure-fundamentals-training', 'pluralsight-az900'], // IDs of related formations/trainings
        dateEarned: '2026-01-26', // January 26, 2026
        expiryDate: null,
        isFree: false, // Not free
        status: 'completed', // Status: 'completed' or 'in-progress'
    },
    {
        id: 'microsoft-powerpoint-associate',
        shortCode: 'badge-Microsoft-PowerPoint-Associate',
        name: 'Microsoft Office Specialist: PowerPoint Associate',
        nameKey: 'cert.powerpoint.associate.name', // Detail page translation key
        indexTitleKey: 'cert.ppt.title', // Compact title for index section
        statusKey: 'cert.ppt.status',
        provider: 'Microsoft',
        category: 'Productivity',
        level: CERT_LEVELS.INTERMEDIATE,
        image: 'assets/img/certifications/badge-microsoft-powerpoint-associate.webp',
        externalUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/mos-powerpoint-associate-m365-apps/',
        credlyUrl: 'https://www.credly.com/badges/855f023f-6d1b-450a-bc31-996cb29c9470/public_url',
        description: 'I used PowerPoint to organise slides, place graphics and media, and set up transitions for a presentation.',
        descriptionKey: 'cert.powerpoint.associate.description', // Translation key
        examScore: 850, // Official exam score
        skills: ['Presentation Design', 'Slide Management', 'Graphics & Media', 'Transitions & Animations'],
        skillsKeys: ['cert.powerpoint.associate.skills.design', 'cert.powerpoint.associate.skills.management', 'cert.powerpoint.associate.skills.graphics', 'cert.powerpoint.associate.skills.transitions'], // Translation keys
        relatedProjects: ['pif', 'gradingdino', 'unraid-nas', 'teams-broadcast', 'rds-documentation'],
        relatedFormations: [], // IDs of related formations/trainings
        dateEarned: '2025-10-20', // October 20, 2025
        expiryDate: null,
        isFree: false,
        status: 'completed', // Status: 'completed' or 'in-progress'
    },
    {
        id: 'microsoft-word-associate',
        shortCode: 'badge-Microsoft-Word-Associate',
        name: 'Microsoft Office Specialist: Word Associate',
        nameKey: 'cert.word.associate.name', // Detail page translation key
        indexTitleKey: 'cert.word.title',
        statusKey: 'cert.word.status',
        provider: 'Microsoft',
        category: 'Productivity',
        level: CERT_LEVELS.INTERMEDIATE,
        image: 'assets/img/certifications/badge-microsoft-word-associate.webp',
        externalUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/mos-word-associate-m365-apps/',
        credlyUrl: 'https://www.credly.com/badges/8d584202-b65d-4bde-a815-75de44ffe648/public_url',
        description: 'I used Word to organise documents with tables, lists and references. The exam also covered formatting and collaboration.',
        descriptionKey: 'cert.word.associate.description', // Translation key
        examScore: 960, // Official exam score
        skills: ['Document Management', 'Formatting', 'Tables & Lists', 'References & Collaboration'],
        skillsKeys: ['cert.word.associate.skills.management', 'cert.word.associate.skills.formatting', 'cert.word.associate.skills.tables', 'cert.word.associate.skills.references'], // Translation keys
        relatedProjects: ['pif', 'gradingdino', 'unraid-nas', 'rds-documentation'],
        relatedFormations: [], // IDs of related formations/trainings
        dateEarned: '2025-11-17', // November 17, 2025
        expiryDate: null,
        isFree: false,
        status: 'completed', // Status: 'completed' or 'in-progress'
    },
    {
        id: 'microsoft-word-expert',
        shortCode: 'badge-Microsoft-Word-Expert',
        name: 'Microsoft Office Specialist: Word Expert',
        nameKey: 'cert.word.expert.name', // Detail page translation key
        indexTitleKey: 'cert.word.expert.title', // Compact title for index section
        statusKey: 'cert.word.expert.status',
        provider: 'Microsoft',
        category: 'Productivity',
        level: CERT_LEVELS.ADVANCED, // Expert level is Advanced
        image: 'assets/img/certifications/badge-microsoft-word-expert.webp',
        externalUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/mos-word-expert-m365-apps/',
        credlyUrl: 'https://www.credly.com/badges/0ca263bf-4549-4f54-aa46-2a4144528ef5/public_url',
        description: 'The exam covered how to format complex documents, reuse custom elements and automate repeated tasks with Word macros.',
        descriptionKey: 'cert.word.expert.description', // Translation key
        examScore: 790, // Official exam score
        skills: ['Advanced Formatting', 'Custom Document Elements', 'Macros & Automation', 'Advanced Word Features'],
        skillsKeys: ['cert.word.expert.skills.formatting', 'cert.word.expert.skills.elements', 'cert.word.expert.skills.macros', 'cert.word.expert.skills.features'], // Translation keys
        relatedProjects: ['pif', 'gradingdino', 'vircl-virtualization'], // Used in PIF, GradingDino, and VIRCL project documentation
        relatedFormations: [], // IDs of related formations/trainings
        dateEarned: '2026-01-19', // January 19, 2026
        expiryDate: null,
        isFree: false,
        status: 'completed', // Status: 'completed' or 'in-progress'
    },
];

/**
 * Formations/Trainings Data
 * These are training sessions, courses, or workshops that may or may not lead to certifications.
 * Formations can exist independently or be linked to certifications.
 */
const FORMATIONS = [
    {
        id: 'lgk-mock-2026',
        name: 'Job interview simulation',
        nameKey: 'formation.mock.name',
        provider: 'NTT DATA',
        category: 'Professional Development',
        description: 'LGK and NTT DATA organised a day of job interview simulations for our class. In my 30-minute interview with NTT DATA, I presented my profile and answered questions as in a real hiring process. I received positive feedback and a good grade.',
        descriptionKey: 'formation.mock.description',
        dateCompleted: '2026-01-08',
        durationKey: 'formation.mock.duration',
        duration: '30 min',
        format: 'In-person',
        location: 'Lycée Guillaume Kroll (LGK)',
        relatedCertifications: [],
        skills: ['Job interviews', 'Self-presentation', 'Professional communication'],
        skillsKeys: ['formation.mock.skills.interview', 'formation.mock.skills.presentation', 'formation.mock.skills.communication'],
        tags: ['EXTEX'],
        logo: 'assets/img/logos/ntt-data-logo.webp',
    },
    {
        id: 'lgk-management-2026',
        name: 'Starting work and project management',
        nameKey: 'formation.management.name',
        provider: 'Jamey Jager',
        category: 'Professional Development',
        description: 'Jamey Jager, a CTO who works with our school, led three sessions on working life. He started as a cloud engineer himself. He presented his career, his company and a normal working day, and showed us what this career can lead to. In June, he compared ways to manage IT projects and showed how his team plans and delivers its work.',
        descriptionKey: 'formation.management.description',
        dateCompleted: '2026-06-09',
        durationKey: 'formation.management.duration',
        duration: '7 h (3 sessions)',
        format: 'In-person',
        location: 'Lycée Guillaume Kroll (LGK)',
        relatedCertifications: [],
        skills: ['Project management methods', 'Cloud engineering careers', 'Working life in IT'],
        skillsKeys: ['formation.management.skills.methods', 'formation.management.skills.career', 'formation.management.skills.working'],
        tags: ['EXTEX'],
        logo: 'assets/img/logos/lgk-mark.webp',
    },
    {
        id: 'lgk-french-2026',
        name: 'Job interview simulation in French',
        nameKey: 'formation.french.name',
        provider: 'Devoteam',
        category: 'Professional Development',
        description: 'LGK organised a second interview simulation, this time in French and at the Devoteam office in Windhof. Noah Gallo from Devoteam interviewed me as a candidate. This interview also went well: I received positive feedback and a good grade.',
        descriptionKey: 'formation.french.description',
        dateCompleted: '2026-06-16',
        durationKey: 'formation.french.duration',
        duration: 'Half-day',
        format: 'In-person',
        location: 'Devoteam, Windhof',
        relatedCertifications: [],
        skills: ['Job interviews', 'Professional French', 'Self-presentation'],
        skillsKeys: ['formation.french.skills.interview', 'formation.french.skills.french', 'formation.french.skills.presentation'],
        tags: ['EXTEX'],
        logo: 'assets/img/logos/devoteam-logo.webp',
    },
    {
        id: 'lgk-ansible-2026',
        name: 'Ansible automation',
        nameKey: 'formation.ansible.name',
        provider: 'Devoteam',
        category: 'Infrastructure',
        description: 'Julien Louveau from Devoteam taught Ansible in four sessions at LGK. In the lab, each of us automated a web infrastructure on four servers: an HAProxy load balancer, two Nginx web servers and a PostgreSQL database. One playbook built everything and a second removed it. Ansible Vault protected the passwords. I documented my lab as a project.',
        descriptionKey: 'formation.ansible.description',
        dateCompleted: '2026-11-26',
        durationKey: 'formation.ansible.duration',
        duration: '14 h (4 sessions)',
        format: 'In-person',
        location: 'Lycée Guillaume Kroll (LGK)',
        relatedCertifications: [],
        relatedProjects: ['ansible-web-infrastructure'],
        skills: ['Ansible', 'Ansible Vault', 'HAProxy', 'Nginx', 'PostgreSQL'],
        tags: ['EXTEX'],
        logo: 'assets/img/logos/ansible-logo.svg',
    },
    {
        id: 'lgk-devops-2026',
        name: 'Hybrid cloud DevOps workshop',
        nameKey: 'formation.devops.name',
        provider: 'Devoteam',
        category: 'Cloud Computing',
        description: 'Julien Louveau from Devoteam led a DevOps workshop over three days at LGK. I used Terraform to create virtual machines on Proxmox VE and a container registry on Azure. I installed Kubernetes, built images with GitHub Actions, deployed them with Argo CD and monitored the app with Prometheus and Grafana.',
        descriptionKey: 'formation.devops.description',
        dateCompleted: '2026-12-14',
        durationKey: 'formation.devops.duration',
        duration: '18 h (3 days)',
        format: 'In-person',
        location: 'Lycée Guillaume Kroll (LGK)',
        relatedCertifications: [],
        relatedProjects: ['hybrid-cloud-devops'],
        skills: ['Terraform', 'Kubernetes', 'GitHub Actions', 'Argo CD', 'Prometheus', 'Grafana'],
        tags: ['EXTEX'],
        logo: 'assets/img/logos/devoteam-logo.webp',
    },
    {
        id: 'lgk-mistral-2026',
        name: 'Sovereign AI with Mistral',
        nameKey: 'formation.mistral.name',
        provider: 'NTT DATA',
        category: 'Artificial Intelligence',
        description: "Seyed Ziaeddin Alborzi and Amine Mhamdi from NTT DATA led an afternoon workshop on sovereign AI at LGK. They explained how AI language models work, with topics such as mixture of experts and chunking, and why it matters where your data goes. They presented Mistral as a European alternative and showed how its models can run locally. Two NVIDIA DGX Spark computers were on site for us to try. In team missions, I called Mistral models from Python, gave an assistant rules with a system prompt and compared small and large models. The last mission introduced RAG, which lets a model answer from your own documents.",
        descriptionKey: 'formation.mistral.description',
        descriptionImages: [
            { src: 'assets/img/trainings/mistral/missionHelp.webp', altKey: 'formation.mistral.image3', alt: "Me in the purple hoodie, working on a mission while a trainer from NTT DATA helps our team" },
            { src: 'assets/img/trainings/mistral/classGroupPictureMistral.webp', altKey: 'formation.mistral.image1', alt: "Our class with the NTT DATA trainers after the workshop" },
            { src: 'assets/img/trainings/mistral/nvidiaDgxSpark.webp', altKey: 'formation.mistral.image2', alt: "One of the NVIDIA DGX Spark computers we could try" },
        ],
        dateCompleted: '2026-12-16',
        durationKey: 'formation.mistral.duration',
        duration: '3 h',
        format: 'In-person',
        location: 'Lycée Guillaume Kroll (LGK)',
        relatedCertifications: [],
        skills: ['Large language models', 'Mistral API', 'System prompts', 'RAG', 'Local AI models'],
        skillsKeys: ['formation.mistral.skills.llm', 'formation.mistral.skills.mistral', 'formation.mistral.skills.prompts', 'formation.mistral.skills.rag', 'formation.mistral.skills.local'],
        tags: ['EXTEX'],
        logo: 'assets/img/logos/mistral-logo.webp',
    },
    {
        id: 'azure-fundamentals-training',
        name: 'Azure Fundamentals (AZ-900) Training',
        nameKey: 'formation.azure.az900.name',
        provider: 'Deep',
        category: 'Cloud Computing',
        description: 'I took this course with Deep to prepare for AZ-900. We covered Azure services, security and pricing as part of my cloud computing programme.',
        descriptionKey: 'formation.azure.az900.description',
        dateCompleted: '2025-11-27', // Date when training was completed
        durationKey: 'formation.azure.az900.duration',
        duration: '1 day', // Duration of training
        format: 'In-person', // Format: 'In-person', 'Online', 'Hybrid'
        location: 'Lycée Guillaume Kroll (LGK)', // Location/context
        relatedCertifications: ['azure-az900'], // Linked to AZ-900 certification
        relatedProjects: ['azure-bicep', 'minicfl-az104'], // Azure Fundamentals knowledge applied in AZ-104 demo
        skills: ['Cloud Concepts', 'Azure Services', 'Security & Compliance', 'Azure Pricing'],
        skillsKeys: ['cert.azure.az900.skills.cloud', 'cert.azure.az900.skills.services', 'cert.azure.az900.skills.security', 'cert.azure.az900.skills.pricing'],
        logo: 'assets/img/logos/azure-logo.webp', // Azure logo (certification issuer)
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'pluralsight-az900',
        name: 'Azure Fundamentals (AZ-900) Learning Path - Pluralsight',
        nameKey: 'formation.pluralsight.az900.name',
        provider: 'Pluralsight',
        category: 'Cloud Computing',
        description: 'I completed the Azure Fundamentals learning path on Pluralsight before I passed the AZ-900 exam.',
        descriptionKey: 'formation.pluralsight.az900.description',
        dateCompleted: '2025-12-17', // Last viewed Dec 17, 2025
        durationKey: 'formation.pluralsight.az900.duration',
        duration: '~19h', // Total view time (My Paths)
        format: 'Online',
        location: 'Pluralsight',
        relatedCertifications: ['azure-az900'],
        relatedProjects: ['minicfl-az104'], // Azure Fundamentals prep applied in AZ-104 demo
        skills: ['Cloud Concepts', 'Azure Services', 'Security & Compliance', 'Azure Pricing'],
        skillsKeys: ['cert.azure.az900.skills.cloud', 'cert.azure.az900.skills.services', 'cert.azure.az900.skills.security', 'cert.azure.az900.skills.pricing'],
        logo: 'assets/img/logos/pluralsight-logo.webp',
    },
    {
        id: 'pl-900-training',
        name: 'Power Platform Fundamentals (PL-900) Training',
        nameKey: 'formation.pl900.name',
        provider: 'Deep',
        category: 'Cloud Computing',
        description: 'Deep introduced the Microsoft Power Platform tools and the concepts in the PL-900 exam. The course was part of my cloud computing programme.',
        descriptionKey: 'formation.pl900.description',
        dateCompleted: '2025-12-05', // Date when training was completed
        durationKey: 'formation.pl900.duration',
        duration: '1 day (9h-17h)', // Duration of training
        format: 'In-person', // Format: 'In-person', 'Online', 'Hybrid'
        location: 'Lycée Guillaume Kroll (LGK)', // Location/context
        relatedCertifications: [], // IDs of related certifications (empty - certification not yet decided)
        relatedProjects: ['teams-broadcast'], // Power Platform knowledge applied in Teams Broadcast tool
        skills: ['Power Platform', 'Power Apps', 'Power Automate', 'Power BI'],
        skillsKeys: ['formation.pl900.skills.platform', 'formation.pl900.skills.apps', 'formation.pl900.skills.automate', 'formation.pl900.skills.bi'],
        logo: 'assets/img/logos/power-platform-logo.webp', // Power Platform logo (certification issuer)
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'sustainable-cloud-workshop',
        name: 'Sustainable Cloud Workshop',
        nameKey: 'formation.sustainablecloud.name',
        provider: 'ARHS Group',
        category: 'Cloud Computing',
        description: 'We looked at the environmental impact of cloud services. ARHS Group presented ways to reduce that impact when teams run applications in the cloud.',
        descriptionKey: 'formation.sustainablecloud.description',
        dateCompleted: '2026-01-06', // January 6, 2026
        durationKey: 'formation.sustainablecloud.duration',
        duration: '3 hours', // Duration of training (rounded from 2h45)
        format: 'In-person', // Format: 'In-person', 'Online', 'Hybrid'
        location: 'Lycée Guillaume Kroll (LGK)', // Location/context
        relatedCertifications: [], // No related certification
        skills: ['Sustainable Cloud', 'Environmental Impact', 'Cloud Best Practices', 'Green IT'],
        skillsKeys: ['formation.sustainablecloud.skills.sustainable', 'formation.sustainablecloud.skills.environmental', 'formation.sustainablecloud.skills.practices', 'formation.sustainablecloud.skills.greenit'],
        logo: 'assets/img/logos/arns-group-logo-white.webp', // ARHS Group logo - white version for dark mode
        logoLight: 'assets/img/logos/arns-group-logo-white.webp', // only a white mark exists; .arns-logo-light-mode darkens it in light theme
        logoDark: 'assets/img/logos/arns-group-logo-white.webp', // White logo for dark backgrounds
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'luxconnect-datacenter-visit',
        name: 'LuxConnect Data Center Visit',
        nameKey: 'formation.luxconnect.name',
        provider: 'LuxConnect',
        category: 'Infrastructure',
        description: 'At LuxConnect, I could follow the colour codes from the power lines to the cooling systems. We saw how two power paths, batteries and generators keep the data centre running. The site also reuses waste heat.',
        descriptionKey: 'formation.luxconnect.description',
        descriptionImages: [
            {
                src: 'assets/img/trainings/luxconnect/badgeLuxconnect.webp',
                altKey: 'formation.luxconnect.image1',
                alt: 'LuxConnect Visitor Badge'
            },
            {
                src: 'assets/img/trainings/luxconnect/classGroupPictureLuxconnect.webp',
                altKey: 'formation.luxconnect.image2',
                alt: 'LuxConnect Data Center Visit - Class Group Photo'
            }
        ],
        dateCompleted: '2026-01-09', // January 9, 2026
        durationKey: 'formation.luxconnect.duration',
        duration: '4 hours', // Duration of visit
        format: 'In-person', // Format: 'In-person', 'Online', 'Hybrid'
        location: 'LuxConnect, Bettembourg', // Location/context
        relatedCertifications: [], // No related certification
        relatedProjects: ['vircl-virtualization'], // Infrastructure redundancy and operations context applied to VIRCL clustering/HA work
        skills: ['Tier IV Data Center', 'Infrastructure Redundancy', 'Power Systems', 'Cooling Efficiency', 'Data Center Operations'],
        skillsKeys: ['formation.luxconnect.skills.tier4', 'formation.luxconnect.skills.redundancy', 'formation.luxconnect.skills.power', 'formation.luxconnect.skills.cooling', 'formation.luxconnect.skills.operations'],
        logo: 'assets/img/logos/luxconnect-icon.webp', // LuxConnect logo
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'restena-phishing-training',
        name: 'Phishing',
        nameKey: 'formation.restena.phishing.name',
        provider: 'Fondation Restena',
        category: 'Security',
        description: 'Fondation Restena showed how phishing messages try to win a reader’s trust. We covered common warning signs and ways to recognise these messages.',
        descriptionKey: 'formation.restena.phishing.description',
        dateCompleted: '2025-12-16', // December 16, 2025
        durationKey: 'formation.restena.phishing.duration',
        duration: '3 hours', // Duration of training
        format: 'In-person', // Format: 'In-person', 'Online', 'Hybrid'
        location: 'Lycée Guillaume Kroll (LGK)', // Location/context
        relatedCertifications: [], // No related certification
        skills: ['Phishing Methods', 'Social Engineering', 'Security Awareness', 'Prevention Techniques'],
        skillsKeys: ['formation.restena.phishing.skills.methods', 'formation.restena.phishing.skills.social', 'formation.restena.phishing.skills.awareness', 'formation.restena.phishing.skills.prevention'],
        logo: 'assets/img/logos/restena-logo.webp', // Restena logo
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'blockchain-introduction-training',
        name: 'Blockchain Introduction',
        nameKey: 'formation.blockchain.intro.name',
        provider: 'The Blockchain Academy',
        category: 'Blockchain',
        description: 'I set up MetaMask and used the Sepolia test network. We created and exchanged digital tokens, traced their files with IPFS and tried a voting app for token holders.',
        descriptionKey: 'formation.blockchain.intro.description',
        dateCompleted: '2026-02-03', // February 3, 2026 (final of three sessions)
        durationKey: 'formation.blockchain.intro.duration',
        duration: '9 hours (3 sessions)', // Duration of training
        format: 'In-person', // Format: 'In-person', 'Online', 'Hybrid'
        location: 'Lycée Guillaume Kroll (LGK)', // Location/context
        relatedCertifications: [], // No related certification
        skills: ['Blockchain Fundamentals', 'Distributed Ledger Technology', 'Cryptocurrency Concepts', 'Blockchain Applications'],
        skillsKeys: ['formation.blockchain.intro.skills.fundamentals', 'formation.blockchain.intro.skills.dlt', 'formation.blockchain.intro.skills.crypto', 'formation.blockchain.intro.skills.applications'],
        logo: 'assets/img/logos/blockchain-academy-logo.webp', // The Blockchain Academy logo
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'aws-reinvent-recap-2026',
        name: 'AWS re:Invent re:Cap 2026',
        nameKey: 'formation.awsrecap2026.name',
        provider: 'ARHS Group',
        category: 'Cloud Computing',
        description: 'I joined my school’s group in Belval. ARHS Group showed Amazon Connect, the Kiro code editor and how AI tools use the Model Context Protocol.',
        descriptionKey: 'formation.awsrecap2026.description',
        dateCompleted: '2026-03-04', // March 4, 2026
        durationKey: 'formation.awsrecap2026.duration',
        duration: 'Half-day (from 13:00)', // Afternoon session
        format: 'In-person', // Format: 'In-person', 'Online', 'Hybrid'
        location: 'Belval, Luxembourg', // Location/context
        externalUrl: 'https://aws-recap-2025.arhs-group.com/',
        relatedCertifications: [], // No related certification
        relatedProjects: ['ai-hermes-agent'], // MCP and enterprise AI model content mapped to the personal agent work
        skills: ['Amazon Connect', 'Cloud Security', 'Kiro IDE', 'Model Context Protocol', 'Enterprise AI Models'],
        skillsKeys: ['formation.awsrecap2026.skills.connect', 'formation.awsrecap2026.skills.security', 'formation.awsrecap2026.skills.kiro', 'formation.awsrecap2026.skills.mcp', 'formation.awsrecap2026.skills.models'],
        logo: 'assets/img/logos/aws-logo.webp', // AWS logo
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'aws-architecture-workshop',
        relatedProjects: ['aws-image-converter'],
        name: 'AWS Architecture Workshop',
        nameKey: 'formation.awsarchitecture.name',
        provider: 'ARHS Group',
        category: 'Cloud Computing',
        description: 'Arnaud Charlier from ARHS Group introduced the main AWS services. I worked through practical labs to see how those services fit into a cloud application.',
        descriptionKey: 'formation.awsarchitecture.description',
        dateCompleted: '2026-05-13', // Final workshop session
        durationKey: 'formation.awsarchitecture.duration',
        duration: '28 hours',
        format: 'In-person',
        location: 'Lycée Guillaume Kroll (LGK)',
        relatedCertifications: [],
        skills: ['AWS Architecture', 'AWS Services', 'Cloud Fundamentals', 'Hands-on Labs'],
        skillsKeys: ['formation.awsarchitecture.skills.architecture', 'formation.awsarchitecture.skills.services', 'formation.awsarchitecture.skills.fundamentals', 'formation.awsarchitecture.skills.labs'],
        logo: 'assets/img/logos/aws-logo.webp',
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'luxembourg-army-visit',
        name: 'Visit to the Luxembourg Army',
        nameKey: 'formation.luxembourgarmy.name',
        provider: 'Armée du Luxembourg',
        category: 'Security',
        description: 'My class visited the Luxembourg Army to learn about its work and careers. I was especially interested in satellite communications, cybersecurity and the IT infrastructure behind them.',
        descriptionKey: 'formation.luxembourgarmy.description',
        dateCompleted: '2026-03-13', // March 13, 2026
        durationKey: 'formation.luxembourgarmy.duration',
        duration: 'Half-day',
        format: 'In-person',
        location: 'Luxembourg',
        relatedCertifications: [],
        skills: ['Defense IT Infrastructure', 'Satellite Communications', 'Cybersecurity Operations', 'National Security Systems'],
        skillsKeys: ['formation.luxembourgarmy.skills.infrastructure', 'formation.luxembourgarmy.skills.satellite', 'formation.luxembourgarmy.skills.cybersecurity', 'formation.luxembourgarmy.skills.security'],
        logo: 'assets/img/logos/luxembourg-army-logo.webp',
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'az040-powershell-training',
        name: 'Automating Administration with PowerShell (AZ-040)',
        nameKey: 'formation.az040.name',
        provider: 'Deep',
        category: 'Infrastructure',
        description: 'I studied how to automate Windows Server tasks in PowerShell. We covered scripts, remote administration and how to pass results from one command to the next.',
        descriptionKey: 'formation.az040.description',
        dateCompleted: '2026-03-27', // March 23-27, 2026
        durationKey: 'formation.az040.duration',
        duration: '5 days',
        format: 'In-person',
        location: 'Lycée Guillaume Kroll (LGK)',
        relatedCertifications: [],
        relatedProjects: ['rds-documentation', 'vircl-virtualization'], // PowerShell/PowerCLI automation used across RDS and VIRCL administration
        skills: ['PowerShell Scripting', 'Task Automation', 'Remote Administration', 'Azure PowerShell'],
        skillsKeys: ['formation.az040.skills.scripting', 'formation.az040.skills.automation', 'formation.az040.skills.remote', 'formation.az040.skills.azure'],
        logo: 'assets/img/logos/powershell-logo.webp',
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'quantum-computing-intro',
        name: 'Introduction to Quantum Computing',
        nameKey: 'formation.quantum.name',
        provider: 'Deep',
        category: 'Cloud Computing',
        description: 'Deep explained how quantum computers work. We explored potential uses and what they could mean for cloud infrastructure.',
        descriptionKey: 'formation.quantum.description',
        dateCompleted: '2026-03-03', // March 3, 2026
        durationKey: 'formation.quantum.duration',
        duration: '2 hours',
        format: 'In-person',
        location: 'Lycée Guillaume Kroll (LGK)',
        relatedCertifications: [],
        skills: ['Quantum Computing Fundamentals', 'Quantum vs Classical Computing', 'Emerging Technologies'],
        skillsKeys: ['formation.quantum.skills.fundamentals', 'formation.quantum.skills.comparison', 'formation.quantum.skills.emerging'],
        logo: 'assets/img/logos/deep-logo.webp',
        logoDark: 'assets/img/logos/deep-logo-white.webp',
        tags: ['EXTEX'], // External extravenant (external company presenter)
    },
    {
        id: 'lgk-open-day-bts-cloud-computing',
        name: 'BTS Cloud Computing Representative - LGK Open Day',
        nameKey: 'formation.lgkopenday.name',
        provider: 'Lycée Guillaume Kroll (LGK)',
        group: 'outreach',
        category: 'Outreach',
        description: 'I spoke with future students and parents about the BTS Cloud Computing programme and careers in IT. I also made a video for the computer technician programme and helped organise the open day.',
        descriptionKey: 'formation.lgkopenday.description',
        dateCompleted: '2026-05-16', // May 16, 2026
        durationKey: 'formation.lgkopenday.duration',
        duration: '1 day',
        format: 'In-person',
        location: 'Lycée Guillaume Kroll (LGK)',
        relatedCertifications: [],
        skills: ['Public Speaking', 'Technical Communication', 'Event Coordination', 'Video Production', 'Visitor Engagement'],
        skillsKeys: ['formation.lgkopenday.skills.publicspeaking', 'formation.lgkopenday.skills.communication', 'formation.lgkopenday.skills.eventcoordination', 'formation.lgkopenday.skills.video', 'formation.lgkopenday.skills.visitorengagement'],
        logo: 'assets/img/logos/lgk-mark.webp',
    },
    // Add more formations as needed
];

// Project name translations for modal display
const PROJECT_NAMES = {
    'homelab': {
        key: 'projects.homelab.title',
        fallback: 'Home Lab Personal Cloud'
    },
    'gradingdino': {
        key: 'projects.gradingdino.title',
        fallback: 'GradingDino'
    },
    'pif': {
        key: 'projects.plant.title',
        fallback: 'Smart Plant Monitoring - Final Project'
    },
    'minicfl-az104': {
        key: 'projects.minicfl-az104.title',
        fallback: 'MiniCFL - Azure AZ-104 Demonstration'
    },
    'teams-broadcast': {
        key: 'projects.teamsbroadcast.title',
        fallback: 'Teams Broadcast System'
    },
    'rds-documentation': {
        key: 'projects.rds.title',
        fallback: 'Remote Desktop Services (RDS) Documentation'
    }
};

/**
 * Get certification by ID
 * @param {string} id - Certification ID
 * @returns {object|null} Certification object or null if not found
 */
function getCertificationById(id) {
    return CERTIFICATIONS.find(cert => cert.id === id) || null;
}

/**
 * Get certification by short code (used in tech stacks)
 * @param {string} shortCode - Short code like 'badge-Azure-AZ900'
 * @returns {object|null} Certification object or null if not found
 */
function getCertificationByShortCode(shortCode) {
    return CERTIFICATIONS.find(cert => cert.shortCode === shortCode) || null;
}

/**
 * Get all certifications by category
 * @param {string} category - Category name
 * @returns {array} Array of certification objects
 */
function getCertificationsByCategory(category) {
    return CERTIFICATIONS.filter(cert => cert.category === category);
}

/**
 * Get all certifications by provider
 * @param {string} provider - Provider name
 * @returns {array} Array of certification objects
 */
function getCertificationsByProvider(provider) {
    return CERTIFICATIONS.filter(cert => cert.provider === provider);
}

/**
 * Get all unique categories (from both certifications and formations)
 * @returns {array} Array of unique category names
 */
function getAllCategories() {
    const certCategories = CERTIFICATIONS.map(cert => cert.category);
    const formCategories = FORMATIONS.map(form => form.category);
    return [...new Set([...certCategories, ...formCategories])];
}

/**
 * Get all unique providers
 * @returns {array} Array of unique provider names
 */
function getAllProviders() {
    return [...new Set(CERTIFICATIONS.map(cert => cert.provider))];
}

/**
 * Get certifications related to a project
 * @param {string} projectSlug - Project slug/ID
 * @returns {array} Array of certification objects
 */
function getCertificationsByProject(projectSlug) {
    return CERTIFICATIONS.filter(cert =>
        cert.relatedProjects.includes(projectSlug)
    );
}

/**
 * Get all certifications sorted by rank (highest first)
 * Cached for performance - only recomputes if CERTIFICATIONS array changes
 * @returns {array} Array of certification objects sorted by level rank
 */
let _cachedSortedCerts = null;
let _cachedCertsLength = 0;

function getCertificationsSortedByRank() {
    // Cache sorted results (only recompute if array length changed)
    if (!_cachedSortedCerts || CERTIFICATIONS.length !== _cachedCertsLength) {
        _cachedSortedCerts = [...CERTIFICATIONS].sort((a, b) => {
            // Sort by level rank (descending - highest first)
            return b.level.rank - a.level.rank;
        });
        _cachedCertsLength = CERTIFICATIONS.length;
    }
    return _cachedSortedCerts;
}

/**
 * Get formation by ID
 * @param {string} id - Formation ID
 * @returns {object|null} Formation object or null if not found
 */
function getFormationById(id) {
    return FORMATIONS.find(formation => formation.id === id) || null;
}

/**
 * Get all formations
 * @returns {array} Array of all formation objects
 */
function getAllFormations() {
    return FORMATIONS;
}

/**
 * Get all formations sorted by date (newest first)
 * Filters out future trainings (dateCompleted is in the future)
 * @returns {array} Array of formation objects sorted by dateCompleted (newest first)
 */
function getFormationsSortedByDate() {
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    // Compare calendar dates without shifting a completion date across time zones.
    return FORMATIONS.filter(item => item.dateCompleted && item.dateCompleted <= today)
        .sort((a, b) => b.dateCompleted.localeCompare(a.dateCompleted));
}

/**
 * Get formations related to a certification
 * @param {string} certId - Certification ID
 * @returns {array} Array of formation objects
 */
function getFormationsByCertification(certId) {
    return FORMATIONS.filter(formation =>
        formation.relatedCertifications && formation.relatedCertifications.includes(certId)
    );
}

/**
 * Get certifications related to a formation
 * @param {string} formationId - Formation ID
 * @returns {array} Array of certification objects
 */
function getCertificationsByFormation(formationId) {
    const formation = getFormationById(formationId);
    if (!formation || !formation.relatedCertifications) return [];
    return formation.relatedCertifications
        .map(certId => getCertificationById(certId))
        .filter(cert => cert !== null);
}

/**
 * Get all items (certifications + formations) sorted appropriately
 * Filters out future trainings (dateCompleted is in the future)
 * @returns {array} Combined array with type indicator
 */
function getAllItemsSorted() {
    return [
        ...getCertificationsSortedByRank().map(item => ({ ...item, type: 'certification' })),
        ...getFormationsSortedByDate().map(item => ({ ...item, type: 'formation' }))
    ];
}

// Catalogue logos are decorative. The adjacent heading gives the full name.
function credentialImage(item) {
    const dark = document.documentElement.dataset.theme === 'dark';
    const src = item.image || (dark ? item.logoDark : item.logoLight) || item.logo;
    if (!src) return createIcon('book-open');
    return `<img class="credential-logo" src="/${src}" width="48" height="48" loading="lazy" alt="">`;
}
