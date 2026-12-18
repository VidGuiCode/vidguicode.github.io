// Shared interface and project summaries.
const translations = {
    "_meta": {
        en: {"name":"English","flag":"🇬🇧"},
        pt: {"name":"Português","flag":"🇵🇹"},
        lu: {"name":"Lëtzebuergesch","flag":"🇱🇺"},
        de: {"name":"Deutsch","flag":"🇩🇪"},
        fr: {"name":"Français","flag":"🇫🇷"}
    },
    "nav.about": {
        en: "About",
        pt: "Sobre",
        lu: "Iwwer mech",
        de: "Über mich",
        fr: "À propos"
    },
    "nav.skills": {
        en: "Skills",
        pt: "Competências",
        lu: "Fäegkeeten",
        de: "Fähigkeiten",
        fr: "Compétences"
    },
    "nav.projects": {
        en: "Projects",
        pt: "Projetos",
        lu: "Projeten",
        de: "Projekte",
        fr: "Projets"
    },
    "nav.experience": {
        en: "Experience",
        pt: "Experiência",
        lu: "Erfahrung",
        de: "Erfahrung",
        fr: "Expérience"
    },
    "nav.certs": {
        en: "Certifications",
        pt: "Certificações",
        lu: "Zertifikater",
        de: "Zertifikate",
        fr: "Certifications"
    },
    "hero.cta.contact": {
        en: "Get in touch",
        pt: "Contactar",
        lu: "Kontakt ophuelen",
        de: "Kontakt aufnehmen",
        fr: "Me contacter"
    },
    "hero.cta.work": {
        en: "View projects",
        pt: "Ver projetos",
        lu: "Projete kucken",
        de: "Projekte ansehen",
        fr: "Voir les projets"
    },
    "stat.homelab": {
        en: "Homelab",
        pt: "Homelab",
        lu: "Homelab",
        de: "Homelab",
        fr: "Homelab"
    },
    "stat.homelab.desc": {
        en: "Hybrid Infrastructure",
        pt: "Infraestrutura Híbrida",
        lu: "Hybrid Infrastruktur",
        de: "Hybride Infrastruktur",
        fr: "Infrastructure Hybride"
    },
    "stat.devops": {
        en: "DevOps",
        pt: "DevOps",
        lu: "DevOps",
        de: "DevOps",
        fr: "DevOps"
    },
    "stat.devops.desc": {
        en: "Docker & Kubernetes",
        pt: "Docker & Kubernetes",
        lu: "Docker & Kubernetes",
        de: "Docker & Kubernetes",
        fr: "Docker & Kubernetes"
    },
    "stat.network": {
        en: "Network",
        pt: "Rede",
        lu: "Netzwierk",
        de: "Netzwerk",
        fr: "Réseau"
    },
    "stat.network.desc": {
        en: "Routing, VPN & Security",
        pt: "Routing, VPN & Segurança",
        lu: "Routing, VPN & Sécherheet",
        de: "Routing, VPN & Sicherheit",
        fr: "Routage, VPN & Sécurité"
    },
    "stat.development": {
        en: "Development",
        pt: "Desenvolvimento",
        lu: "Entwécklung",
        de: "Entwicklung",
        fr: "Développement"
    },
    "stat.development.desc": {
        en: "Full Stack & AI",
        pt: "Full Stack & IA",
        lu: "Full Stack & KI",
        de: "Full Stack & KI",
        fr: "Full Stack & IA"
    },
    "about.title": {
        en: "About me",
        pt: "Sobre mim",
        lu: "Iwwer mech",
        de: "Über mich",
        fr: "À propos"
    },
    "about.p1": {
        en: "I study cloud computing at Lycée Guillaume Kroll. I started with a Computer Technician diploma.",
        pt: "Estudo computação na nuvem no Lycée Guillaume Kroll. Comecei pelo diploma de Técnico de Informática.",
        lu: "Ech studéiere Cloud Computing am Lycée Guillaume Kroll. Virdrun hunn ech mäin Technikerdiplom an der Informatik gemaach.",
        de: "Ich studiere Cloud Computing am Lycée Guillaume Kroll. Zuvor habe ich meinen Abschluss als Informatiktechniker gemacht.",
        fr: "J’étudie le cloud computing au Lycée Guillaume Kroll. J’ai d’abord obtenu mon diplôme de technicien en informatique."
    },
    "about.p2": {
        en: "I run my own servers and co-founded Cylro, where I build tools for website teams.",
        pt: "Giro os meus próprios servidores e sou cofundador da Cylro, onde desenvolvo ferramentas para equipas que gerem sites.",
        lu: "Ech bedreiwe meng eege Serveren an hunn Cylro matgegrënnt. Do entwéckelen ech Tools fir Webekippen.",
        de: "Ich betreibe eigene Server und habe Cylro mitgegründet. Dort entwickle ich Werkzeuge für Website-Teams.",
        fr: "Je gère mes propres serveurs et j’ai cofondé Cylro. J’y développe des outils pour les équipes qui gèrent des sites web."
    },
    "about.languages.label": {
        en: "Languages",
        pt: "Línguas",
        lu: "Sproochen",
        de: "Sprachen",
        fr: "Langues"
    },
    "about.languages.intro": {
        en: "Fluent in 5 languages, thriving in multicultural environments:",
        pt: "Fluente em 5 idiomas e habituado a ambientes multiculturais:",
        lu: "Fléissend an 5 Sproochen, gedeihen a multikulturellen Ëmfelder:",
        de: "Fließend in 5 Sprachen, erfolgreich in multikulturellen Umgebungen:",
        fr: "Parlant couramment 5 langues, épanoui dans les environnements multiculturels:"
    },
    "about.languages.portuguese": {
        en: "Portuguese (C1)",
        pt: "Português (C1)",
        lu: "Portugisesch (C1)",
        de: "Portugiesisch (C1)",
        fr: "Portugais (C1)"
    },
    "about.languages.luxembourgish": {
        en: "Luxembourgish (C1)",
        pt: "Luxemburguês (C1)",
        lu: "Lëtzebuergesch (C1)",
        de: "Luxemburgisch (C1)",
        fr: "Luxembourgeois (C1)"
    },
    "about.languages.english": {
        en: "English (C1)",
        pt: "Inglês (C1)",
        lu: "Englesch (C1)",
        de: "Englisch (C1)",
        fr: "Anglais (C1)"
    },
    "about.languages.german": {
        en: "German (B2)",
        pt: "Alemão (B2)",
        lu: "Däitsch (B2)",
        de: "Deutsch (B2)",
        fr: "Allemand (B2)"
    },
    "about.languages.french": {
        en: "French (B2)",
        pt: "Francês (B2)",
        lu: "Franséisch (B2)",
        de: "Französisch (B2)",
        fr: "Français (B2)"
    },
    "about.hobbies.label": {
        en: "Interests",
        pt: "Interesses",
        lu: "Interessen",
        de: "Interessen",
        fr: "Centres d’intérêt"
    },
    "about.hobbies.intro": {
        en: "Beyond tech, I stay active and creative:",
        pt: "Além da tecnologia, mantenho-me ativo e criativo:",
        lu: "Nieft Tech, bleiwen ech aktiv a kreativ:",
        de: "Neben der Technik bleibe ich aktiv und kreativ:",
        fr: "Au-delà de la technologie, je reste actif et créatif :"
    },
    "about.hobbies.gym": {
        en: "Strength Training",
        pt: "Treino de Força",
        lu: "Kraafttraining",
        de: "Krafttraining",
        fr: "Musculation"
    },
    "about.hobbies.basketball": {
        en: "Basketball",
        pt: "Basquetebol",
        lu: "Basketball",
        de: "Basketball",
        fr: "Basketball"
    },
    "about.hobbies.design": {
        en: "Graphic Design",
        pt: "Design Gráfico",
        lu: "Grafescht Design",
        de: "Grafikdesign",
        fr: "Design Graphique"
    },
    "about.hobbies.building": {
        en: "Building Tech Projects",
        pt: "Desenvolver Projetos",
        lu: "Tech Projeten opbauen",
        de: "Tech-Projekte Entwickeln",
        fr: "Développement de Projets Tech"
    },
    "skills.title": {
        en: "Skills in practice",
        pt: "Competências na prática",
        lu: "Kompetenzen an der Praxis",
        de: "Kenntnisse in der Praxis",
        fr: "Compétences en pratique"
    },
    "skills.infrastructure.title": {
        en: "Cloud and infrastructure",
        pt: "Cloud e infraestrutura",
        lu: "Cloud an Infrastruktur",
        de: "Cloud und Infrastruktur",
        fr: "Cloud et infrastructure"
    },
    "skills.ai.title": {
        en: "AI and automation",
        pt: "IA e automatização",
        lu: "KI an Automatisatioun",
        de: "KI und Automatisierung",
        fr: "IA et automatisation"
    },
    "skills.network.title": {
        en: "Networks",
        pt: "Redes",
        lu: "Netzwierker",
        de: "Netzwerke",
        fr: "Réseaux"
    },
    "skills.development.title": {
        en: "Software development",
        pt: "Desenvolvimento de software",
        lu: "Softwareentwécklung",
        de: "Softwareentwicklung",
        fr: "Développement logiciel"
    },
    "skills.security.title": {
        en: "Security",
        pt: "Segurança",
        lu: "Sécherheet",
        de: "Sicherheit",
        fr: "Sécurité"
    },
    "projects.title": {
        en: "Featured projects",
        pt: "Projetos em destaque",
        lu: "Ausgewielte Projeten",
        de: "Ausgewählte Projekte",
        fr: "Projets à découvrir"
    },
    "projects.homelab.title": {
        en: "Home Lab Personal Cloud",
        pt: "Home Lab – Nuvem Pessoal",
        lu: "Home Lab Perséinlech Cloud",
        de: "Home Lab Persönliche Cloud",
        fr: "Cloud Personnel Home Lab"
    },
    "projects.homelab.desc": {
        en: "My home servers store my files and photos. They also run apps I built to track job applications and practise vocabulary.",
        pt: "Os meus servidores guardam ficheiros e fotos. Também executam aplicações que criei para acompanhar candidaturas a emprego e praticar vocabulário.",
        lu: "Meng Serveren doheem späichere meng Fichieren a Fotoen. Do lafen och meng Appe fir Bewerbungen ze verfollegen a Vokabelen ze üben.",
        de: "Meine Server zu Hause speichern meine Dateien und Fotos. Dort laufen auch meine eigenen Apps für Bewerbungen und zum Vokabellernen.",
        fr: "Mes serveurs hébergent mes fichiers et mes photos. Ils font aussi tourner mes applications de suivi des candidatures et de révision du vocabulaire."
    },
    "projects.homelab.home.desc": {
        en: "I turned my media server into a private cloud for photos, files and apps.",
        pt: "Transformei o meu servidor multimédia numa nuvem privada para fotos, ficheiros e aplicações.",
        lu: "Aus mengem Medieserver hunn ech eng privat Cloud fir Fotoen, Fichieren an Appe gemaach.",
        de: "Aus meinem Medienserver wurde eine private Cloud für Fotos, Dateien und Apps.",
        fr: "J’ai transformé mon serveur multimédia en cloud privé pour mes photos, mes fichiers et mes applications."
    },
    "projects.viewCaseStudy": {
        en: "Read the case study",
        pt: "Ler o estudo de caso",
        lu: "Fallstudie liesen",
        de: "Fallstudie lesen",
        fr: "Lire l’étude de cas"
    },
    "case.mode": {
        en: "Reading options",
        pt: "Opções de leitura",
        lu: "Liesoptiounen",
        de: "Leseansicht",
        fr: "Options de lecture"
    },
    "project.view.overview": {
        en: "Overview",
        pt: "Resumo",
        lu: "Iwwerbléck",
        de: "Überblick",
        fr: "Aperçu"
    },
    "project.view.technical": {
        en: "Technical details",
        pt: "Detalhes técnicos",
        lu: "Technesch Detailer",
        de: "Technische Details",
        fr: "Détails techniques"
    },
    "projects.plant.title": {
        en: "Smart Plant Monitoring - Final Project",
        pt: "Monitorização Inteligente de Plantas - Projeto Final",
        lu: "Smart Planz Iwwerwaachung - Final Projet",
        de: "Smart Plant Monitoring - Abschlussprojekt",
        fr: "Surveillance Intelligente des Plantes - Projet Final"
    },
    "projects.plant.desc": {
        en: "Plantimeter checks the soil and waters a plant when it gets too dry. A touchscreen shows the latest readings.",
        pt: "O Plantimeter verifica a humidade do solo e rega a planta quando a terra está demasiado seca. Um ecrã tátil mostra as últimas leituras.",
        lu: "De Plantimeter moosst d'Fiichtegkeet vum Buedem a wässert d'Planz, wann et ze dréchen ass. En Touchscreen weist déi lescht Miessungen.",
        de: "Plantimeter misst die Bodenfeuchte und gießt die Pflanze, wenn die Erde zu trocken ist. Ein Touchscreen zeigt die aktuellen Messwerte.",
        fr: "Plantimeter mesure l’humidité du sol et arrose la plante quand la terre devient trop sèche. Un écran tactile affiche les dernières mesures."
    },
    "projects.cylro.title": {
        en: "Cylro",
        pt: "Cylro",
        lu: "Cylro",
        de: "Cylro",
        fr: "Cylro"
    },
    "projects.cylro.desc": {
        en: "Teams build and manage websites in one workspace, reuse designs and choose who can work on each site.",
        pt: "As equipas criam e gerem sites num só espaço, reutilizam designs e escolhem quem pode trabalhar em cada site.",
        lu: "Ekippe bauen a geréiere Siten op enger Plaz, benotzen Designen erëm a bestëmmen, wien op wéi engem Site schaffe kann.",
        de: "Teams erstellen und verwalten Websites an einem Ort, nutzen Designs mehrfach und legen fest, wer an welcher Website arbeitet.",
        fr: "Les équipes créent et gèrent plusieurs sites dans un seul espace, réutilisent leurs designs et choisissent qui peut intervenir sur chaque site."
    },
    "projects.cylro.home.desc": {
        en: "A visual editor for teams that run several websites.",
        pt: "Um editor visual para equipas que gerem vários sites.",
        lu: "E visuellen Editeur fir Ekippen, déi méi Site geréieren.",
        de: "Ein visueller Editor für Teams, die mehrere Websites betreuen.",
        fr: "Un éditeur visuel pour les équipes qui gèrent plusieurs sites."
    },
    "projects.assemblash.title": {
        en: "Assemblash",
        pt: "Assemblash",
        lu: "Assemblash",
        de: "Assemblash",
        fr: "Assemblash"
    },
    "projects.assemblash.home.desc": {
        en: "A design editor where you and an AI agent can edit the same layers.",
        pt: "Um editor de design onde pode editar as mesmas camadas que um agente de IA.",
        lu: "En Designeditor, an deem Dir an e KI-Agent déiselwecht Schichte beaarbechte kënnt.",
        de: "Ein Designeditor, in dem du und ein KI-Agent dieselben Ebenen bearbeiten könnt.",
        fr: "Un éditeur graphique où vous et un agent IA pouvez modifier les mêmes calques."
    },
    "projects.hermes.title": {
        en: "Hermes AI Agent",
        pt: "Hermes AI Agent",
        lu: "Hermes AI Agent",
        de: "Hermes AI Agent",
        fr: "Hermes AI Agent"
    },
    "projects.hermes.desc": {
        en: "My assistant follows up on earlier research and sends reminders. It also alerts my phone when a home service stops working.",
        pt: "O meu assistente retoma pesquisas anteriores e envia lembretes. Também envia um alerta para o telemóvel quando um serviço em casa falha.",
        lu: "Mäin Assistent gräift fréier Recherchen op a schéckt Erënnerungen. E warnt mech um Handy, wann e Service doheem ausfält.",
        de: "Mein Assistent greift frühere Recherchen auf und schickt Erinnerungen. Wenn ein Dienst zu Hause ausfällt, warnt er mich auf dem Handy.",
        fr: "Mon assistant reprend des recherches et envoie des rappels. Il m’alerte sur mon téléphone si un service tombe en panne chez moi."
    },
    "projects.gradingdino.title": {
        en: "GradingDino",
        pt: "GradingDino",
        lu: "GradingDino",
        de: "GradingDino",
        fr: "GradingDino"
    },
    "projects.gradingdino.desc": {
        en: "Teachers enter grades and comments for their own courses. Students can check their progress in one place.",
        pt: "Os professores registam notas e comentários nas suas disciplinas. Os alunos podem acompanhar o progresso num só lugar.",
        lu: "D'Léierpersonal dréit Punkten a Bemierkunge fir seng Coursen an. D'Schüler gesinn hir Fortschrëtter op enger Plaz.",
        de: "Lehrkräfte tragen Noten und Kommentare für ihre Kurse ein. Die Schüler sehen ihre Fortschritte auf einen Blick.",
        fr: "Les enseignants saisissent les notes et les commentaires de leurs cours. Les élèves peuvent suivre leurs progrès au même endroit."
    },
    "projects.teamsbroadcast.title": {
        en: "Teams Broadcast System",
        pt: "Sistema de Transmissão Teams",
        lu: "Teams Broadcast System",
        de: "Teams Broadcast System",
        fr: "Système de Diffusion Teams"
    },
    "projects.teamsbroadcast.desc": {
        en: "A teacher can write one announcement for more than 20 Teams channels. The app shows which channels received the message.",
        pt: "Um professor pode escrever um único aviso para mais de 20 canais do Teams. A aplicação mostra que canais receberam a mensagem.",
        lu: "Eng Léierpersoun schreift eng Matdeelung fir méi wéi 20 Teams-Kanäl. D'App weist, wéi eng Kanäl d'Noriicht kruten.",
        de: "Eine Lehrkraft kann eine Nachricht an mehr als 20 Teams-Kanäle schicken. Die App zeigt, welche Kanäle sie erhalten haben.",
        fr: "Un enseignant peut rédiger une seule annonce pour plus de 20 canaux Teams. L’application indique quels canaux ont reçu le message."
    },
    "projects.category.infrastructure": {
        en: "Infrastructure",
        pt: "Infraestrutura",
        lu: "Infrastruktur",
        de: "Infrastruktur",
        fr: "Infrastructure"
    },
    "projects.category.iot": {
        en: "IoT",
        pt: "IoT",
        lu: "IoT",
        de: "IoT",
        fr: "IoT"
    },
    "projects.category.webdev": {
        en: "Web Development",
        pt: "Desenvolvimento Web",
        lu: "Webentwécklung",
        de: "Webentwicklung",
        fr: "Développement Web"
    },
    "projects.category.ai": {
        en: "AI & Automation",
        pt: "IA & Automação",
        lu: "KI an Automatisatioun",
        de: "KI & Automatisierung",
        fr: "IA & Automatisation"
    },
    "projects.category.school": {
        en: "School Projects",
        pt: "Projetos Escolares",
        lu: "Schoulprojeten",
        de: "Schulprojekte",
        fr: "Projets Scolaires"
    },
    "projects.category.cloud": {
        en: "Cloud Computing",
        pt: "Computação em Nuvem",
        lu: "Cloud Computing",
        de: "Cloud Computing",
        fr: "Informatique en nuage"
    },
    "projects.category.devops": {
        en: "DevOps",
        pt: "DevOps",
        lu: "DevOps",
        de: "DevOps",
        fr: "DevOps"
    },
    "projects.category.networking": {
        en: "Networking",
        pt: "Redes",
        lu: "Netzwierker",
        de: "Netzwerke",
        fr: "Réseaux"
    },
    "projects.category.fullstack": {
        en: "Full-Stack",
        pt: "Full-Stack",
        lu: "Full-Stack",
        de: "Full-Stack",
        fr: "Full-Stack"
    },
    "projects.category.database": {
        en: "Database",
        pt: "Base de Dados",
        lu: "Datenbank",
        de: "Datenbank",
        fr: "Base de données"
    },
    "projects.category.security": {
        en: "Security",
        pt: "Segurança",
        lu: "Sécherheet",
        de: "Sicherheit",
        fr: "Sécurité"
    },
    "projects.category.opensource": {
        en: "Open Source",
        pt: "Código Aberto",
        lu: "Open Source",
        de: "Open Source",
        fr: "Open Source"
    },
    "projects.status.completed": {
        en: "Completed",
        pt: "Concluído",
        lu: "Ofgeschloss",
        de: "Abgeschlossen",
        fr: "Terminé"
    },
    "projects.status.inDevelopment": {
        en: "In development",
        pt: "Em desenvolvimento",
        lu: "An der Entwécklung",
        de: "In Entwicklung",
        fr: "En développement"
    },
    "projects.portfolio.title": {
        en: "Portfolio Website",
        pt: "Site do Portfólio",
        lu: "Portfolio Websäit",
        de: "Portfolio-Website",
        fr: "Site Portfolio"
    },
    "projects.portfolio.desc": {
        en: "I built this site in five languages. Visitors can search for a skill, read a short project overview or explore the technical details.",
        pt: "Criei este site em cinco línguas. Os visitantes podem pesquisar uma competência, ler o resumo de um projeto ou consultar os detalhes técnicos.",
        lu: "Ech hunn dëse Site a fënnef Sprooche gebaut. D'Visiteure kënnen no enger Kompetenz sichen, e Resumé liesen oder d'technesch Detailer kucken.",
        de: "Ich erstellte diese Website in fünf Sprachen. Besucher können nach Kenntnissen suchen, ein Projekt überfliegen oder technische Details lesen.",
        fr: "J’ai créé ce site en cinq langues. Les visiteurs peuvent chercher une compétence, lire le résumé d’un projet ou consulter les détails techniques."
    },
    "projects.viewMore": {
        en: "All projects",
        pt: "Todos os projetos",
        lu: "All Projeten",
        de: "Alle Projekte",
        fr: "Tous les projets"
    },
    "project.allProjects": {
        en: "All projects",
        pt: "Todos os projetos",
        lu: "All Projeten",
        de: "Alle Projekte",
        fr: "Tous les projets"
    },
    "experience.title": {
        en: "Experience and education",
        pt: "Experiência e formação",
        lu: "Erfarung an Ausbildung",
        de: "Erfahrung und Ausbildung",
        fr: "Expérience et formation"
    },
    "experience.cylro.date": {
        en: "2025 – Present",
        pt: "2025 – Presente",
        lu: "2025 – Haut",
        de: "2025 – Heute",
        fr: "2025 – Présent"
    },
    "experience.cylro.title": {
        en: "Co-founder",
        pt: "Cofundador",
        lu: "Co-Grënner",
        de: "Mitgründer",
        fr: "Cofondateur"
    },
    "experience.cylro.company": {
        en: "Cylro",
        pt: "Cylro",
        lu: "Cylro",
        de: "Cylro",
        fr: "Cylro"
    },
    "experience.cylro.desc": {
        en: "I lead engineering. I built the system that checks who can edit and publish each website.",
        pt: "Lidero a engenharia. Criei o sistema que verifica quem pode editar e publicar cada site.",
        lu: "Ech leeden d'Entwécklung. Ech hunn de System gebaut, dee préift, wie wéi eng Websäit änneren a publizéiere kann.",
        de: "Ich leite die Entwicklung. Mein System prüft für jede Website, wer sie bearbeiten und veröffentlichen darf.",
        fr: "Je dirige l’équipe technique. J’ai créé le système qui vérifie qui peut modifier et publier chaque site."
    },
    "experience.bts.date": {
        en: "2025 – Present",
        pt: "2025 – Presente",
        lu: "2025 – Haut",
        de: "2025 – Heute",
        fr: "2025 – Présent"
    },
    "experience.bts.title": {
        en: "BTS Cloud Computing",
        pt: "BTS Cloud Computing",
        lu: "BTS Cloud Computing",
        de: "BTS Cloud Computing",
        fr: "BTS Cloud Computing"
    },
    "experience.bts.company": {
        en: "Lycée Guillaume Kroll",
        pt: "Lycée Guillaume Kroll",
        lu: "Lycée Guillaume Kroll",
        de: "Lycée Guillaume Kroll",
        fr: "Lycée Guillaume Kroll"
    },
    "experience.bts.desc": {
        en: "I study cloud infrastructure, virtualisation and network administration in this two-year programme.",
        pt: "Estudo infraestrutura cloud, virtualização e administração de redes neste curso de dois anos.",
        lu: "An dëser zweejäreger Ausbildung léieren ech Cloud-Infrastruktur, Virtualiséierung an Netzwierkadministratioun.",
        de: "In diesem zweijährigen Studiengang lerne ich, Cloud-Infrastruktur, virtuelle Systeme und Netzwerke zu verwalten.",
        fr: "Cette formation de deux ans porte sur le cloud, la virtualisation et l’administration des réseaux."
    },
    "experience.intern.date": {
        en: "Feb–Mar '23 & Sep–Oct '24",
        pt: "Fev–Mar '23 & Set–Out '24",
        lu: "Feb–Mäe '23 & Sep–Okt '24",
        de: "Feb–Mär '23 & Sep–Okt '24",
        fr: "Fév–Mar '23 & Sep–Oct '24"
    },
    "experience.intern.title": {
        en: "IT Intern",
        pt: "Estagiário de Informática",
        lu: "IT-Stagiaire",
        de: "IT-Praktikant",
        fr: "Stagiaire IT"
    },
    "experience.intern.company": {
        en: "PC Phone Service",
        pt: "PC Phone Service",
        lu: "PC Phone Service",
        de: "PC Phone Service",
        fr: "PC Phone Service"
    },
    "experience.intern.desc": {
        en: "I diagnosed hardware and software faults, installed operating systems and helped customers solve technical problems.",
        pt: "Identifiquei falhas de hardware e software, instalei sistemas operativos e ajudei clientes a resolver problemas técnicos.",
        lu: "Ech hu Feeler an der Hard- a Software fonnt, Betribssystemer installéiert an de Clientë bei technesche Problemer gehollef.",
        de: "Ich fand Hard- und Softwarefehler, installierte Betriebssysteme und half Kunden bei technischen Problemen.",
        fr: "J’ai diagnostiqué des pannes, installé des systèmes d’exploitation et aidé les clients à résoudre leurs problèmes techniques."
    },
    "experience.diploma.date": {
        en: "2021 – 2025",
        pt: "2021 – 2025",
        lu: "2021 – 2025",
        de: "2021 – 2025",
        fr: "2021 – 2025"
    },
    "experience.diploma.title": {
        en: "Computer Technician Diploma",
        pt: "Diploma de Técnico de Informática",
        lu: "Technikerdiplom an der Informatik",
        de: "Informatiktechniker Diplom",
        fr: "Diplôme Technicien Informatique"
    },
    "experience.diploma.company": {
        en: "Lycée Guillaume Kroll",
        pt: "Lycée Guillaume Kroll",
        lu: "Lycée Guillaume Kroll",
        de: "Lycée Guillaume Kroll",
        fr: "Lycée Guillaume Kroll"
    },
    "experience.diploma.honors": {
        en: "I graduated with the distinction “Very Good”.",
        pt: "Concluí o curso com a menção «Muito Bom».",
        lu: "Ech hunn den Diplom mat der Mentioun „Très bien“ kritt.",
        de: "Ich schloss mit der Auszeichnung „Sehr gut“ ab.",
        fr: "J’ai obtenu la mention « Très bien »."
    },
    "experience.diploma.capstone": {
        en: "Plantimeter capstone (59/60)",
        pt: "Plantimeter, projeto final (59/60)",
        lu: "Plantimeter, Ofschlossprojet (59/60)",
        de: "Plantimeter, Abschlussprojekt (59/60)",
        fr: "Plantimeter, projet de fin d’études (59/60)"
    },
    "experience.diploma.desc": {
        en: "Graduated with \"Very Good\" mention. Final Project score: 59/60.",
        pt: "Diplomado com menção \"Muito Bom\". Nota do Projeto Final: 59/60.",
        lu: "Ofgeschloss mat \"Très Bien\" Mentioun. Finale Projet Score: 59/60.",
        de: "Abschluss mit Auszeichnung \"Sehr Gut\". Abschlussprojekt: 59/60.",
        fr: "Diplômé avec mention \"Très Bien\". Note du Projet Final: 59/60."
    },
    "certifications.title": {
        en: "Certifications and training",
        pt: "Certificações e formação",
        lu: "Zertifikater a Formatiounen",
        de: "Zertifikate und Schulungen",
        fr: "Certifications et formations"
    },
    "contact.title": {
        en: "Contact",
        pt: "Contacto",
        lu: "Kontakt",
        de: "Kontakt",
        fr: "Contact"
    },
    "contact.description": {
        en: "Ask me about a project or tell me what you’re working on.",
        pt: "Faça uma pergunta sobre um projeto ou conte-me no que está a trabalhar.",
        lu: "Frot mech iwwer e Projet oder erzielt mir, u wat Dir schafft.",
        de: "Fragen Sie mich nach einem Projekt oder erzählen Sie mir, woran Sie arbeiten.",
        fr: "Posez-moi une question sur un projet ou parlez-moi du vôtre."
    },
    "contact.x": {
        en: "X",
        pt: "X",
        lu: "X",
        de: "X",
        fr: "X"
    },
    "contact.cv": {
        en: "Download CV",
        pt: "Descarregar CV",
        lu: "CV eroflueden",
        de: "Lebenslauf",
        fr: "Voir le CV"
    },
    "contact.cv.option.en": {
        en: "English (EN)",
        pt: "Inglês (EN)",
        lu: "Englesch (EN)",
        de: "Englisch (EN)",
        fr: "Anglais (EN)"
    },
    "contact.cv.option.fr": {
        en: "French (FR)",
        pt: "Francês (FR)",
        lu: "Franséisch (FR)",
        de: "Französisch (FR)",
        fr: "Français (FR)"
    },
    "certifications.viewMore": {
        en: "View all",
        pt: "Ver tudo",
        lu: "Alles kucken",
        de: "Alle ansehen",
        fr: "Tout voir"
    },
    "projects.whispflow.title": {
        en: "WhispFlow",
        pt: "WhispFlow",
        lu: "WhispFlow",
        de: "WhispFlow",
        fr: "WhispFlow"
    },
    "projects.whispflow.desc": {
        en: "WhispFlow turns meeting recordings into searchable text. Its summaries highlight decisions and tasks. You can keep the audio on your computer.",
        pt: "O WhispFlow transcreve reuniões e permite pesquisar o texto. Os resumos destacam decisões e tarefas. Pode manter o áudio no computador.",
        lu: "WhispFlow mécht aus Opname vu Reuniounen en duerchsichbaren Text. De Resumé weist Decisiounen an Aufgaben. Den Audio kann um Computer bleiwen.",
        de: "WhispFlow macht Besprechungen als Text durchsuchbar. Die Zusammenfassung zeigt Beschlüsse und Aufgaben. Die Aufnahme kann auf Ihrem Rechner bleiben.",
        fr: "WhispFlow transcrit les réunions et permet de chercher dans le texte. Les résumés indiquent les décisions et les tâches. L’audio peut rester sur votre ordinateur."
    },
    "projects.sentinel.title": {
        en: "Sentinel",
        pt: "Sentinel",
        lu: "Sentinel",
        de: "Sentinel",
        fr: "Sentinel"
    },
    "projects.sentinel.desc": {
        en: "Sentinel shows live Linux performance graphs and container activity in the terminal. An AI agent can read the same data as one line of JSON.",
        pt: "O Sentinel mostra gráficos de desempenho do Linux e atividade dos contentores em tempo real no terminal. Um agente de IA pode ler os mesmos dados numa linha de JSON.",
        lu: "Sentinel weist d'Leeschtung vu Linux an d'Aktivitéit vu Containeren am Terminal an Echtzäit. En KI-Agent kann déi selwecht Donnéeën als eng Zeil JSON liesen.",
        de: "Sentinel zeigt Linux-Leistungsdaten und Containeraktivität in Echtzeit im Terminal. Ein KI-Agent kann dieselben Daten als eine Zeile JSON lesen.",
        fr: "Sentinel affiche en direct les performances de Linux et l’activité des conteneurs dans le terminal. Un agent IA peut lire les mêmes données sur une ligne de JSON."
    },
    "projects.planecli.title": {
        en: "plane-cli",
        pt: "plane-cli",
        lu: "plane-cli",
        de: "plane-cli",
        fr: "plane-cli"
    },
    "projects.planecli.desc": {
        en: "I built this CLI mainly for AI agents. They create tasks and plan work in Plane with short commands and read the answers as JSON.",
        pt: "Criei esta CLI sobretudo para agentes de IA. Eles criam tarefas e planeiam o trabalho no Plane com comandos curtos e leem as respostas em JSON.",
        lu: "Ech hunn dës CLI virun allem fir KI-Agente gebaut. Si erstellen Aufgaben a plangen d'Aarbecht am Plane mat kuerze Kommandoen a liesen d'Äntwerten als JSON.",
        de: "Ich habe diese CLI vor allem für KI-Agenten gebaut. Sie legen in Plane mit kurzen Befehlen Aufgaben an, planen die Arbeit und lesen die Antworten als JSON.",
        fr: "J’ai créé cette CLI surtout pour des agents IA. Ils créent des tâches et planifient le travail dans Plane avec des commandes courtes et lisent les réponses en JSON."
    },
    "projects.solidtimecli.title": {
        en: "solidtime-cli",
        pt: "solidtime-cli",
        lu: "solidtime-cli",
        de: "solidtime-cli",
        fr: "solidtime-cli"
    },
    "projects.solidtimecli.desc": {
        en: "I built this CLI mainly for AI agents. An agent logs its own time in Solidtime from the terminal, separate from my hours.",
        pt: "Criei esta CLI sobretudo para agentes de IA. Um agente regista o seu próprio tempo no Solidtime a partir do terminal, separado das minhas horas.",
        lu: "Ech hunn dës CLI virun allem fir KI-Agente gebaut. En Agent erfaasst seng eege Zäit am Solidtime iwwer den Terminal, getrennt vu menge Stonnen.",
        de: "Ich habe diese CLI vor allem für KI-Agenten gebaut. Ein Agent erfasst seine eigene Zeit in Solidtime über das Terminal, getrennt von meinen Stunden.",
        fr: "J’ai créé cette CLI surtout pour des agents IA. Un agent enregistre son propre temps dans Solidtime depuis le terminal, séparé de mes heures."
    },
    "projects.dolibarrcli.title": {
        en: "dolibarr-cli",
        pt: "dolibarr-cli",
        lu: "dolibarr-cli",
        de: "dolibarr-cli",
        fr: "dolibarr-cli"
    },
    "projects.dolibarrcli.desc": {
        en: "I built this CLI mainly for AI agents. They manage customers and invoices in Dolibarr, while previews and a read-only mode control what they may change.",
        pt: "Criei esta CLI sobretudo para agentes de IA. Eles gerem clientes e faturas no Dolibarr, e as pré-visualizações e um modo só de leitura controlam o que podem alterar.",
        lu: "Ech hunn dës CLI virun allem fir KI-Agente gebaut. Si geréiere Clienten a Rechnungen am Dolibarr. Virschauen an e Lies-Modus bestëmmen, wat si ännere däerfen.",
        de: "Ich habe diese CLI vor allem für KI-Agenten gebaut. Sie verwalten Kunden und Rechnungen in Dolibarr. Vorschauen und ein Nur-Lese-Modus legen fest, was sie ändern dürfen.",
        fr: "J’ai créé cette CLI surtout pour des agents IA. Ils gèrent les clients et les factures dans Dolibarr. Des aperçus et un mode lecture seule limitent ce qu’ils peuvent modifier."
    },
    "projects.infomaniakcli.title": {
        en: "infomaniak-cli",
        pt: "infomaniak-cli",
        lu: "infomaniak-cli",
        de: "infomaniak-cli",
        fr: "infomaniak-cli"
    },
    "projects.infomaniakcli.desc": {
        en: "I built this CLI mainly for AI agents. With one command, they read my Infomaniak mail, files and calendars as JSON.",
        pt: "Criei esta CLI sobretudo para agentes de IA. Com um só comando, leem o meu correio, os ficheiros e os calendários do Infomaniak em JSON.",
        lu: "Ech hunn dës CLI virun allem fir KI-Agente gebaut. Mat engem eenzege Kommando liesen si meng E-Mailen, Fichieren a Kalenneren vun Infomaniak als JSON.",
        de: "Ich habe diese CLI vor allem für KI-Agenten gebaut. Mit einem Befehl lesen sie meine E-Mails, Dateien und Kalender bei Infomaniak als JSON.",
        fr: "J’ai créé cette CLI surtout pour des agents IA. Avec une seule commande, ils lisent mes courriels, mes fichiers et mes calendriers Infomaniak en JSON."
    },
    "projects.azwhere.title": {
        en: "az-where",
        pt: "az-where",
        lu: "az-where",
        de: "az-where",
        fr: "az-where"
    },
    "projects.azwhere.desc": {
        en: "Before I create an Azure server, I check which regions allow it and what it could cost. I can also check Terraform and Bicep files.",
        pt: "Antes de criar um servidor no Azure, verifico que regiões o permitem e quanto pode custar. Também posso verificar ficheiros Terraform e Bicep.",
        lu: "Ier ech en Azure-Server uleeën, préiwen ech, a wéi enge Regiounen dat geet a wat et kaschte kéint. Ech kann och Terraform- a Bicep-Fichiere préiwen.",
        de: "Vor dem Anlegen eines Azure-Servers prüfe ich die verfügbaren Regionen und die voraussichtlichen Kosten. Ich kann auch Terraform- und Bicep-Dateien prüfen.",
        fr: "Avant de créer un serveur Azure, je vérifie quelles régions l’autorisent et combien il pourrait coûter. Je peux aussi vérifier les fichiers Terraform et Bicep."
    },
    "projects.network-monitoring.title": {
        en: "Network Monitoring with Prometheus",
        pt: "Monitorização de rede com Prometheus",
        lu: "Netzwierk-Monitoring mat Prometheus",
        de: "Netzwerküberwachung mit Prometheus",
        fr: "Supervision réseau avec Prometheus"
    },
    "projects.network-monitoring.desc": {
        en: "Our team built a monitoring system with Prometheus, Grafana and Alertmanager for school services. We caused four failures, and each one raised the expected alert.",
        pt: "A nossa equipa criou um sistema de monitorização com Prometheus, Grafana e Alertmanager para serviços da escola. Provocámos quatro falhas, e cada uma gerou o alerta esperado.",
        lu: "Eis Equipe huet e Monitoring-System mat Prometheus, Grafana an Alertmanager fir Servicer vun der Schoul opgebaut. Mir hunn véier Feeler provozéiert, an all Feeler huet de virgesinnen Alarm ausgeléist.",
        de: "Unser Team hat ein Überwachungssystem mit Prometheus, Grafana und Alertmanager für Schuldienste aufgebaut. Wir verursachten vier Störungen, und jede löste den erwarteten Alarm aus.",
        fr: "Notre équipe a construit un système de supervision avec Prometheus, Grafana et Alertmanager pour des services de l’école. Nous avons provoqué quatre pannes, et chacune a déclenché l’alerte attendue."
    },
    "projects.gcp-infrastructure-challenge.title": {
        en: "Google Cloud Website and Private Backup",
        pt: "Site no Google Cloud com cópia privada",
        lu: "Websäit op Google Cloud mat privater Kopie",
        de: "Website auf Google Cloud mit privater Sicherung",
        fr: "Site web sur Google Cloud avec sauvegarde privée"
    },
    "projects.gcp-infrastructure-challenge.desc": {
        en: "I put a public website on a Compute Engine virtual machine with one targeted firewall rule. A copy of the page went to a private Cloud Storage bucket.",
        pt: "Coloquei um site público numa máquina virtual do Compute Engine com uma única regra de firewall dirigida. Uma cópia da página foi para um bucket privado do Cloud Storage.",
        lu: "Ech hunn eng ëffentlech Websäit op eng virtuell Maschinn vu Compute Engine mat enger eenzeger geziilter Firewallregel gesat. Eng Kopie vun der Säit ass an e private Bucket vu Cloud Storage gaangen.",
        de: "Ich habe eine öffentliche Website auf einer virtuellen Maschine von Compute Engine mit einer gezielten Firewallregel bereitgestellt. Eine Kopie der Seite kam in einen privaten Bucket von Cloud Storage.",
        fr: "J’ai mis un site web public sur une machine virtuelle Compute Engine avec une seule règle de pare-feu ciblée. Une copie de la page est allée dans un bucket Cloud Storage privé."
    },
    "projects.kubernetes-rolling-updates.title": {
        en: "Kubernetes Rolling Updates and Rollbacks",
        pt: "Rolling updates e rollbacks no Kubernetes",
        lu: "Rolling Updates a Rollbacks mat Kubernetes",
        de: "Rolling Updates und Rollbacks mit Kubernetes",
        fr: "Rolling updates et rollbacks avec Kubernetes"
    },
    "projects.kubernetes-rolling-updates.desc": {
        en: "In a class workshop, our team updated a website on Kubernetes from v1 to v2, one Pod at a time. Then we read the revision history and rolled back to v1.",
        pt: "Num workshop de turma, a nossa equipa atualizou um site no Kubernetes da v1 para a v2, um Pod de cada vez. Depois lemos o histórico de revisões e fizemos rollback para a v1.",
        lu: "An engem Workshop an der Klass huet eis Equipe eng Websäit op Kubernetes vu v1 op v2 aktualiséiert, ee Pod nom aneren. Duerno hu mir d’Revisiounsgeschicht gelies an e Rollback op v1 gemaach.",
        de: "In einem Workshop im Unterricht aktualisierte unser Team eine Website auf Kubernetes von v1 auf v2, einen Pod nach dem anderen. Danach lasen wir den Revisionsverlauf und machten einen Rollback auf v1.",
        fr: "Lors d’un atelier en classe, notre équipe a mis à jour un site sur Kubernetes de la v1 à la v2, un Pod à la fois. Ensuite, nous avons lu l’historique des révisions et fait un rollback vers la v1."
    },
    "projects.semaphore-ansible.title": {
        en: "Semaphore UI for Ansible",
        pt: "Semaphore UI para Ansible",
        lu: "Semaphore UI fir Ansible",
        de: "Semaphore UI für Ansible",
        fr: "Semaphore UI pour Ansible"
    },
    "projects.semaphore-ansible.desc": {
        en: "Our team ran an Ansible lab playbook from Semaphore UI. It starts on a click or every night, and the task history keeps the output of each run.",
        pt: "A nossa equipa executou um playbook Ansible do laboratório a partir do Semaphore UI. Inicia com um clique ou todas as noites, e o histórico de tarefas guarda o resultado de cada execução.",
        lu: "Eist Team huet e Playbook vum Ansible-Labo aus Semaphore UI lafe gelooss. E start mat engem Klick oder all Nuecht, an d’Task-Historik hält d’Ausgab vun all Laf fest.",
        de: "Unser Team hat ein Ansible-Labor-Playbook aus Semaphore UI ausgeführt. Es startet per Klick oder jede Nacht, und der Task-Verlauf speichert die Ausgabe jedes Laufs.",
        fr: "Notre équipe a exécuté un playbook Ansible du lab depuis Semaphore UI. Il démarre en un clic ou chaque nuit, et l’historique des tâches garde la sortie de chaque exécution."
    },
    "projects.lab-pilot.title": {
        en: "Lab Pilot",
        pt: "Lab Pilot",
        lu: "Lab Pilot",
        de: "Lab Pilot",
        fr: "Lab Pilot"
    },
    "projects.lab-pilot.desc": {
        en: "A small Azure lab that one command deploys with Terraform. My tool az-where selects the region and the VM size. The first deployment works, and the scenarios are next.",
        pt: "Um pequeno laboratório Azure que um único comando implementa com Terraform. A minha ferramenta az-where escolhe a região e o tamanho da VM. A primeira implementação funciona, e os cenários vêm a seguir.",
        lu: "E klengen Azure-Labo, deen ee Kommando mat Terraform deployéiert. Mäin Tool az-where wielt d’Regioun an d’VM-Gréisst. Den éischten Deployment geet, an d’Szenarie kommen als nächst.",
        de: "Ein kleines Azure-Labor, das ein einziger Befehl mit Terraform bereitstellt. Mein Tool az-where wählt die Region und die VM-Größe. Die erste Bereitstellung funktioniert, und die Szenarien folgen.",
        fr: "Un petit lab Azure qu’une seule commande déploie avec Terraform. Mon outil az-where choisit la région et la taille de la VM. Le premier déploiement fonctionne, et les scénarios suivent."
    },
    "projects.azure-bicep.title": {
        en: "Azure Bicep Live Deployment",
        pt: "Implementação ao vivo com Azure Bicep",
        lu: "Azure Bicep live deployéiert",
        de: "Live-Deployment mit Azure Bicep",
        fr: "Déploiement en direct avec Azure Bicep"
    },
    "projects.azure-bicep.desc": {
        en: "Sven Kugner and I explained Azure Bicep with code and a terminal only. One template deploys a Linux VM and its network, and one command removes it.",
        pt: "O Sven Kugner e eu explicámos o Azure Bicep só com código e um terminal. Um template implementa uma VM Linux e a sua rede, e um comando remove tudo.",
        lu: "De Sven Kugner an ech hunn Azure Bicep nëmme mat Code an engem Terminal erkläert. Eng Virlag deployéiert eng Linux-VM mat hirem Netzwierk, an ee Kommando läscht alles erëm.",
        de: "Sven Kugner und ich erklärten Azure Bicep nur mit Code und einem Terminal. Eine Vorlage stellt eine Linux-VM mit ihrem Netzwerk bereit, und ein Befehl entfernt alles wieder.",
        fr: "Sven Kugner et moi avons expliqué Azure Bicep avec seulement du code et un terminal. Un modèle déploie une VM Linux et son réseau, et une commande supprime tout."
    },
    "projects.ansible-web-infrastructure.title": {
        en: "Ansible Web Infrastructure",
        pt: "Infraestrutura web com Ansible",
        lu: "Webinfrastruktur mat Ansible",
        de: "Web-Infrastruktur mit Ansible",
        fr: "Infrastructure web avec Ansible"
    },
    "projects.ansible-web-infrastructure.desc": {
        en: "I used Ansible to build a load-balanced website on four servers. One playbook builds it, and a second one removes it.",
        pt: "Usei o Ansible para criar um site com balanceamento de carga em quatro servidores. Um playbook cria-o e outro remove-o.",
        lu: "Ech hu mat Ansible eng Websäit mat Load Balancing op véier Server opgebaut. Ee Playbook baut se op, en anert läscht se erëm.",
        de: "Mit Ansible habe ich eine Website mit Lastverteilung auf vier Servern aufgebaut. Ein Playbook baut sie auf, ein zweites entfernt sie.",
        fr: "J’ai utilisé Ansible pour créer un site web avec répartition de charge sur quatre serveurs. Un playbook le crée, un autre le supprime."
    },
    "projects.hybrid-cloud-devops.title": {
        en: "Hybrid Cloud DevOps",
        pt: "Hybrid Cloud DevOps",
        lu: "Hybrid Cloud DevOps",
        de: "Hybrid Cloud DevOps",
        fr: "Hybrid Cloud DevOps"
    },
    "projects.hybrid-cloud-devops.desc": {
        en: "I used Kubernetes to update the service behind Mission Control. The dashboard kept showing live readings as each copy changed version.",
        pt: "Usei o Kubernetes para atualizar o serviço do Mission Control. O painel continuou a mostrar novas leituras enquanto cada cópia mudava de versão.",
        lu: "Ech hu mat Kubernetes den Dateservice vu Mission Control aktualiséiert. Den Tableau huet beim Wiessel vun all Kopie weider nei Wäerter gewisen.",
        de: "Ich habe den Datendienst von Mission Control mit Kubernetes aktualisiert. Während des Versionswechsels zeigte das Dashboard weiter aktuelle Messwerte an.",
        fr: "J’ai mis à jour le service de données de Mission Control avec Kubernetes. Le tableau de bord a continué à afficher les mesures pendant le déploiement."
    },
    "projects.aws-image-converter.title": {
        en: "AWS Image Converter",
        pt: "Conversor de imagens na AWS",
        lu: "Bildkonverter op AWS",
        de: "Bildkonverter auf AWS",
        fr: "Convertisseur d’images sur AWS"
    },
    "projects.aws-image-converter.desc": {
        en: "Our team built a tool to prepare images for the web. In one test, we cut the file size by 91.6%.",
        pt: "A nossa equipa criou uma ferramenta para preparar imagens para a web. Num teste, reduzimos o tamanho do ficheiro em 91,6%.",
        lu: "Mir hunn en Tool gebaut, dat Biller fir de Web virbereet. An engem Test hu mir de Fichier ëm 91,6 % verkleinert.",
        de: "Unser Team entwickelte ein Werkzeug für Webbilder. In einem Test verringerten wir die Dateigröße um 91,6 %.",
        fr: "Notre équipe a conçu un outil pour préparer des images pour le web. Lors d’un essai, nous avons réduit la taille du fichier de 91,6 %."
    },
    "projects.minicfl-az104.title": {
        en: "MiniCFL - Azure AZ-104 Demonstration",
        pt: "MiniCFL - Demonstração Azure AZ-104",
        lu: "MiniCFL - Azure AZ-104 Demonstratioun",
        de: "MiniCFL - Azure AZ-104 Demonstration",
        fr: "MiniCFL - Démonstration Azure AZ-104"
    },
    "projects.minicfl-az104.desc": {
        en: "Our team simulated a train from Pétange to Luxembourg. The tracker shows its position, the next station and any delay.",
        pt: "A nossa equipa simulou um comboio de Pétange para o Luxemburgo. A página mostra a posição, a próxima estação e eventuais atrasos.",
        lu: "Mir hunn en Zuch vu Péiteng an d'Stad simuléiert. D'Säit weist d'Positioun, déi nächst Gare an eng eventuell Verspéidung.",
        de: "Unser Team simulierte eine Zugfahrt von Petingen nach Luxemburg. Die Anzeige zeigt Position, nächsten Halt und Verspätung.",
        fr: "Notre équipe a simulé un trajet en train de Pétange à Luxembourg. La page affiche sa position, le prochain arrêt et le retard éventuel."
    },
    "search.placeholder": {
        en: "Search projects, skills or training",
        pt: "Pesquisar projetos, competências ou formação",
        lu: "Projeten, Kompetenzen oder Formatioune sichen",
        de: "Projekte, Kenntnisse oder Kurse suchen",
        fr: "Rechercher un projet, une compétence ou une formation"
    },
    "search.hint.keyboard": {
        en: "Use the arrow keys to browse. Press Enter to open or Esc to close.",
        pt: "Use as setas para navegar. Prima Enter para abrir ou Esc para fechar.",
        lu: "Benotzt d'Feiltaste fir ze navigéieren. Dréckt Enter fir opzemaachen oder Esc fir zouzemaachen.",
        de: "Mit den Pfeiltasten auswählen, mit Enter öffnen und mit Esc schließen.",
        fr: "Utilisez les flèches pour naviguer, Entrée pour ouvrir et Échap pour fermer."
    },
    "search.empty.noResults": {
        en: "No results found for",
        pt: "Nenhum resultado encontrado para",
        lu: "Keng Resultater fonnt fir",
        de: "Keine Ergebnisse gefunden für",
        fr: "Aucun résultat trouvé pour"
    },
    "search.section.quickLinks": {
        en: "Shortcuts",
        pt: "Atalhos",
        lu: "Ofkierzungen",
        de: "Schnellzugriff",
        fr: "Raccourcis"
    },
    "search.section.recent": {
        en: "Recent searches",
        pt: "Pesquisas recentes",
        lu: "Rezent Recherchen",
        de: "Letzte Suchen",
        fr: "Recherches récentes"
    },
    "search.section.popularTech": {
        en: "Technologies",
        pt: "Tecnologias",
        lu: "Technologien",
        de: "Technologien",
        fr: "Technologies"
    },
    "search.section.projects": {
        en: "Projects",
        pt: "Projetos",
        lu: "Projeten",
        de: "Projekte",
        fr: "Projets"
    },
    "search.section.certifications": {
        en: "Certifications",
        pt: "Certificações",
        lu: "Zertifikater",
        de: "Zertifikate",
        fr: "Certifications"
    },
    "search.section.formations": {
        en: "Training and events",
        pt: "Formação e eventos",
        lu: "Formatiounen an Evenementer",
        de: "Schulungen und Veranstaltungen",
        fr: "Formations et événements"
    },
    "search.action.goHome": {
        en: "Home",
        pt: "Início",
        lu: "Startsäit",
        de: "Startseite",
        fr: "Accueil"
    },
    "search.quicklink.allProjects": {
        en: "All projects",
        pt: "Todos os projetos",
        lu: "All Projeten",
        de: "Alle Projekte",
        fr: "Tous les projets"
    },
    "search.quicklink.allCertifications": {
        en: "Certifications and training",
        pt: "Certificações e formação",
        lu: "Zertifikater a Formatiounen",
        de: "Zertifikate und Schulungen",
        fr: "Certifications et formations"
    },
    "projects.rds.title": {
        en: "Remote Desktop Services (RDS) Documentation",
        pt: "Documentação de Remote Desktop Services (RDS)",
        lu: "Remote Desktop Services (RDS) Dokumentatioun",
        de: "Remote Desktop Services (RDS) Dokumentation",
        fr: "Documentation Remote Desktop Services (RDS)"
    },
    "projects.rds.desc": {
        en: "We showed how students can open a school desktop or a single Windows app on a personal laptop.",
        pt: "Mostrámos como os alunos podem abrir o ambiente de trabalho da escola ou uma aplicação Windows num portátil pessoal.",
        lu: "Mir hu gewisen, wéi Schüler de Schoulbureau oder eng eenzel Windows-App um eegene Laptop opmaache kënnen.",
        de: "Wir zeigten, wie Schüler einen Schuldesktop oder eine einzelne Windows-App auf dem eigenen Laptop öffnen können.",
        fr: "Nous avons montré comment ouvrir le bureau de l’école ou une application Windows sur un ordinateur portable personnel."
    },
    "projects.unraid.title": {
        en: "UnRAID Storage Server (NAS)",
        pt: "Servidor de Armazenamento UnRAID (NAS)",
        lu: "UnRAID Späicherserver (NAS)",
        de: "UnRAID Speicherserver (NAS)",
        fr: "Serveur de stockage UnRAID (NAS)"
    },
    "projects.unraid.desc": {
        en: "We turned a bare server into shared storage. Each user gets access to specific folders. A Windows PC can also use a network disk.",
        pt: "Transformámos um servidor vazio em armazenamento partilhado. Cada utilizador acede a pastas específicas. Um PC Windows também pode usar um disco de rede.",
        lu: "Mir hunn e Server als gemeinsame Späicher ageriicht. All Benotzer huet Zougrëff op bestëmmten Dossieren. E Windows-PC kann och en Netzwierkdisk benotzen.",
        de: "Wir bauten einen Server zum gemeinsamen Speicher aus. Jeder Nutzer hat Zugriff auf bestimmte Ordner. Ein Windows-PC kann auch eine Netzwerkfestplatte nutzen.",
        fr: "Nous avons transformé un serveur nu en espace partagé. Chaque utilisateur accède à des dossiers précis. Un PC Windows peut aussi utiliser un disque réseau."
    },
    "projects.vircl-virtualization.title": {
        en: "Server Virtualization Systems",
        pt: "Sistemas de Virtualização de Servidores",
        lu: "Server-Virtualiséierungssystemer",
        de: "Server-Virtualisierungssysteme",
        fr: "Systèmes de virtualisation de serveurs"
    },
    "projects.vircl-virtualization.desc": {
        en: "We compared 17 features in VMware and Proxmox. On both platforms, we moved a running virtual machine between servers.",
        pt: "Comparámos 17 funcionalidades do VMware e do Proxmox. Nas duas plataformas, movemos uma máquina virtual entre servidores enquanto funcionava.",
        lu: "Mir hu 17 Funktioune vu VMware a Proxmox verglach. Op béide Plattforme hu mir eng lafend virtuell Maschinn op en anere Server geplënnert.",
        de: "Wir verglichen 17 Funktionen von VMware und Proxmox. Auf beiden Plattformen verschoben wir eine laufende virtuelle Maschine auf einen anderen Server.",
        fr: "Nous avons comparé 17 fonctions de VMware et de Proxmox. Sur chaque plateforme, nous avons déplacé une machine virtuelle en marche vers un autre serveur."
    },
    "footer.copyright": {
        en: "© {year} Guilherme Videira Marques.",
        pt: "© {year} Guilherme Videira Marques.",
        lu: "© {year} Guilherme Videira Marques.",
        de: "© {year} Guilherme Videira Marques.",
        fr: "© {year} Guilherme Videira Marques."
    },
    "contact.email": {
        en: "Email",
        pt: "E-mail",
        lu: "E-Mail",
        de: "E-Mail",
        fr: "E-mail"
    },
    "contact.allLinks": {
        en: "All my links",
        pt: "Todos os meus links",
        lu: "All meng Links",
        de: "Alle meine Links",
        fr: "Tous mes liens"
    },
    "nav.contact": {
        en: "Contact",
        pt: "Contacto",
        lu: "Kontakt",
        de: "Kontakt",
        fr: "Contact"
    },
    "nav.main": {
        en: "Main navigation",
        pt: "Navegação principal",
        lu: "Haaptnavigatioun",
        de: "Hauptnavigation",
        fr: "Navigation principale"
    },
    "nav.skip": {
        en: "Skip to content",
        pt: "Saltar para o conteúdo",
        lu: "Bei den Inhalt",
        de: "Zum Inhalt",
        fr: "Aller au contenu"
    },
    "nav.menu": {
        en: "Menu",
        pt: "Menu",
        lu: "Menü",
        de: "Menü",
        fr: "Menu"
    },
    "nav.language": {
        en: "Change language",
        pt: "Mudar de idioma",
        lu: "Sprooch wiesselen",
        de: "Sprache wechseln",
        fr: "Changer de langue"
    },
    "nav.theme": {
        en: "Switch theme",
        pt: "Mudar de tema",
        lu: "Thema wiesselen",
        de: "Darstellung wechseln",
        fr: "Changer de thème"
    },
    "nav.search": {
        en: "Search the portfolio",
        pt: "Pesquisar no portefólio",
        lu: "Am Portfolio sichen",
        de: "Portfolio durchsuchen",
        fr: "Rechercher dans le portfolio"
    },
    "action.close": {
        en: "Close",
        pt: "Fechar",
        lu: "Zoumaachen",
        de: "Schließen",
        fr: "Fermer"
    },
    "action.clear": {
        en: "Clear",
        pt: "Limpar",
        lu: "Läschen",
        de: "Löschen",
        fr: "Effacer"
    },
    "home.intro": {
        en: "I’m Gui, a Cloud Computing student in Luxembourg. I co-founded Cylro, where I build tools that help teams edit and publish websites.",
        pt: "Sou o Gui, estudante de Cloud Computing no Luxemburgo. Sou cofundador da Cylro, onde desenvolvo ferramentas para as equipas editarem e publicarem sites.",
        lu: "Ech sinn de Gui a studéiere Cloud Computing zu Lëtzebuerg. Ech hunn Cylro matgegrënnt. Do bauen ech Tools, mat deenen Ekippe Websäiten änneren a publizéieren.",
        de: "Ich bin Gui und studiere Cloud Computing in Luxemburg. Ich habe Cylro mitgegründet. Dort entwickle ich Werkzeuge, mit denen Teams Websites bearbeiten und veröffentlichen.",
        fr: "Je m’appelle Gui et j’étudie le cloud computing au Luxembourg. J’ai cofondé Cylro, où je développe des outils pour créer et publier des sites en équipe."
    },
    "skills.cloud.example": {
        en: "I deploy apps on Azure and run services on Linux with Docker and Kubernetes.",
        pt: "Publico aplicações no Azure e executo serviços em Linux com Docker e Kubernetes.",
        lu: "Ech installéieren Apps op Azure a bedreiwe Servicer op Linux mat Docker a Kubernetes.",
        de: "Ich stelle Apps in Azure bereit und betreibe Dienste unter Linux mit Docker und Kubernetes.",
        fr: "Je déploie des applications sur Azure et je gère des services Linux avec Docker et Kubernetes."
    },
    "skills.network.example": {
        en: "I separate devices on a network and set up secure remote access.",
        pt: "Separo dispositivos na rede e configuro o acesso remoto seguro.",
        lu: "Ech trenne Geräter am Netz a riichten e séchere Fernzougrëff an.",
        de: "Ich trenne Geräte im Netzwerk und richte sichere Fernzugriffe ein.",
        fr: "Je sépare les appareils sur le réseau et je configure les accès à distance."
    },
    "skills.development.example": {
        en: "I build web interfaces, databases and APIs with TypeScript and Python.",
        pt: "Crio interfaces web, bases de dados e APIs com TypeScript e Python.",
        lu: "Ech entwéckele Websäiten, Datebanken an APIe mat TypeScript a Python.",
        de: "Ich entwickle Weboberflächen, Datenbanken und APIs mit TypeScript und Python.",
        fr: "Je développe des interfaces web, des bases de données et des API avec TypeScript et Python."
    },
    "skills.ai.example": {
        en: "I connect AI agents to tools that handle voice notes and scheduled tasks.",
        pt: "Ligo agentes de IA a ferramentas para processar mensagens de voz e executar tarefas agendadas.",
        lu: "Ech verbanne KI-Agente mat Tools fir Stëmmnoriichten a geplangten Aufgaben.",
        de: "Ich verbinde KI-Agenten mit Werkzeugen für Sprachnachrichten und geplante Aufgaben.",
        fr: "Je relie des agents IA à des outils qui traitent les messages vocaux et exécutent des tâches planifiées."
    },
    "skills.security.example": {
        en: "I control access to apps, monitor services and test how to restore backups.",
        pt: "Controlo o acesso às aplicações, monitorizo serviços e testo o restauro de cópias de segurança.",
        lu: "Ech reegelen den Zougrëff op Apps, iwwerwaache Servicer a testen d'Restauratioun vu Backuppen.",
        de: "Ich verwalte App-Zugriffe, überwache Dienste und teste die Wiederherstellung aus Backups.",
        fr: "Je gère les accès aux applications, je surveille les services et je teste la restauration des sauvegardes."
    },
    "search.count": {
        en: "Results ({count})",
        pt: "Resultados ({count})",
        lu: "Resultater ({count})",
        de: "Ergebnisse ({count})",
        fr: "Résultats ({count})"
    },
    "career.work": {
        en: "Work experience",
        pt: "Experiência profissional",
        lu: "Beruffserfarung",
        de: "Berufserfahrung",
        fr: "Expérience professionnelle"
    },
    "career.education": {
        en: "Education",
        pt: "Formação académica",
        lu: "Ausbildung",
        de: "Ausbildung",
        fr: "Études"
    },
    "skills.network.summary": {
        en: "Routing, VPNs and DNS",
        pt: "Encaminhamento, VPN e DNS",
        lu: "Routing, VPN an DNS",
        de: "Routing, VPN und DNS",
        fr: "Routage, VPN et DNS"
    },
    "skills.ai.summary": {
        en: "AI agents and speech recognition",
        pt: "Agentes de IA e reconhecimento de voz",
        lu: "KI-Agenten a Sproocherkennung",
        de: "KI-Agenten und Spracherkennung",
        fr: "Agents IA et reconnaissance vocale"
    },
    "skills.security.summary": {
        en: "Access, monitoring and recovery",
        pt: "Acessos, monitorização e recuperação",
        lu: "Zougrëff, Iwwerwaachung a Restauratioun",
        de: "Zugriff, Überwachung und Wiederherstellung",
        fr: "Accès, surveillance et restauration"
    },
    "skills.intro": {
        en: "Open a skill to see how I used it in a project.",
        pt: "Selecione uma competência para ver como a apliquei num projeto.",
        lu: "Wielt eng Kompetenz fir ze gesinn, wéi ech se an engem Projet agesat hunn.",
        de: "Wählen Sie eine Fähigkeit aus, um ein Beispiel aus einem Projekt zu sehen.",
        fr: "Sélectionnez une compétence pour voir comment je l’ai appliquée dans un projet."
    },
    "projects.assemblash.desc": {
        en: "I built a local design editor where you can follow AI edits live, create variants from a spreadsheet and export a multi-page PDF.",
        pt: "Criei um editor de design local para acompanhar alterações de IA em direto, gerar variantes a partir de uma folha de cálculo e exportar um PDF com várias páginas.",
        lu: "Ech hunn e lokalen Designeditor gebaut, fir KI-Ännerunge live ze suivéieren, Varianten aus enger Tabell ze maachen an e PDF mat méi Säiten ze exportéieren.",
        de: "Ich habe einen lokalen Designeditor entwickelt, in dem du KI-Änderungen live verfolgst, Varianten aus einer Tabelle erzeugst und mehrseitige PDFs exportierst.",
        fr: "J’ai créé un éditeur graphique local pour suivre les modifications de l’IA en direct, générer des variantes à partir d’un tableau et exporter un PDF de plusieurs pages."
    },
    "case.problem": {
        en: "The problem",
        pt: "O problema",
        lu: "De Problem",
        de: "Das Problem",
        fr: "Le problème"
    },
    "case.role": {
        en: "My role",
        pt: "O meu papel",
        lu: "Meng Roll",
        de: "Meine Rolle",
        fr: "Mon rôle"
    },
    "case.result": {
        en: "The result",
        pt: "O resultado",
        lu: "D'Resultat",
        de: "Das Ergebnis",
        fr: "Le résultat"
    },
    "case.lessTools": {
        en: "Show fewer tools",
        pt: "Mostrar menos ferramentas",
        lu: "Manner Tools weisen",
        de: "Weniger Werkzeuge anzeigen",
        fr: "Afficher moins d’outils"
    },
    "case.toolHint": {
        en: "Underlined tools show other projects that use them.",
        pt: "As ferramentas sublinhadas mostram outros projetos que as utilizam.",
        lu: "Ënnerstrachen Tools weisen aner Projeten, déi se benotzen.",
        de: "Unterstrichene Werkzeuge führen zu weiteren Projekten, die sie nutzen.",
        fr: "Les outils soulignés ouvrent les autres projets qui les utilisent."
    },
    "directory.score": {
        en: "Exam score",
        pt: "Nota do exame",
        lu: "Punkten am Examen",
        de: "Prüfungsergebnis",
        fr: "Note d’examen"
    },
    "directory.proof": {
        en: "Verify on Credly",
        pt: "Verificar no Credly",
        lu: "Op Credly iwwerpréiwen",
        de: "Auf Credly prüfen",
        fr: "Vérifier sur Credly"
    },
    "directory.official": {
        en: "Official page",
        pt: "Página oficial",
        lu: "Offiziell Säit",
        de: "Offizielle Seite",
        fr: "Page officielle"
    },
    "directory.learned": {
        en: "Topics covered",
        pt: "Temas abordados",
        lu: "Behandelt Theemen",
        de: "Behandelte Themen",
        fr: "Thèmes abordés"
    },
    "directory.related": {
        en: "Related projects",
        pt: "Projetos relacionados",
        lu: "Änlech Projeten",
        de: "Verwandte Projekte",
        fr: "Projets associés"
    },
    "directory.exams": {
        en: "Related certifications",
        pt: "Certificações relacionadas",
        lu: "Zertifikater zum Theema",
        de: "Passende Zertifikate",
        fr: "Certifications associées"
    },
    "directory.prep": {
        en: "How I prepared",
        pt: "Como me preparei",
        lu: "Wéi ech mech preparéiert hunn",
        de: "Meine Vorbereitung",
        fr: "Ma préparation"
    },
    "case.jump": {
        en: "Sections",
        pt: "Secções",
        lu: "Abschnitter",
        de: "Abschnitte",
        fr: "Sections"
    },
    "case.tools": {
        en: "Tools and technologies",
        pt: "Ferramentas e tecnologias",
        lu: "Tools an Technologien",
        de: "Werkzeuge und Technologien",
        fr: "Outils et technologies"
    },
    "case.agents.title": {
        en: "Why a CLI and not an MCP server",
        pt: "Porquê uma CLI e não um servidor MCP",
        lu: "Firwat eng CLI an net en MCP-Server",
        de: "Warum eine CLI und kein MCP-Server",
        fr: "Pourquoi une CLI et pas un serveur MCP"
    },
    "case.agents.intro": {
        en: "Most coding agents already have a terminal, and a CLI needs nothing more. There is no extra server to host, start or keep up to date.",
        pt: "A maioria dos agentes de programação já tem um terminal, e uma CLI não precisa de mais nada. Não há outro servidor para alojar, iniciar ou manter atualizado.",
        lu: "Déi meescht Coding-Agenten hunn schonn en Terminal, an eng CLI brauch näischt méi. Et gëtt keen zousätzleche Server, deen ech hosten, starten oder aktuell halen muss.",
        de: "Die meisten Coding-Agenten haben bereits ein Terminal, und eine CLI braucht nicht mehr. Es gibt keinen zusätzlichen Server, den ich hosten, starten oder aktuell halten muss.",
        fr: "La plupart des agents de code ont déjà un terminal, et une CLI n’a besoin de rien d’autre. Il n’y a aucun serveur supplémentaire à héberger, démarrer ou maintenir à jour."
    },
    "case.agents.api": {
        en: "<strong>Raw HTTPS API</strong>: long requests, and the agent must read the API documentation first.",
        pt: "<strong>API HTTPS direta</strong>: pedidos longos, e o agente tem de ler primeiro a documentação da API.",
        lu: "<strong>HTTPS-API direkt</strong>: laang Ufroen, an den Agent muss fir d’éischt d’API-Dokumentatioun liesen.",
        de: "<strong>HTTPS-API direkt</strong>: lange Anfragen, und der Agent muss zuerst die API-Dokumentation lesen.",
        fr: "<strong>API HTTPS directe</strong> : des requêtes longues, et l’agent doit d’abord lire la documentation de l’API."
    },
    "case.agents.mcp": {
        en: "<strong>MCP server</strong>: one more service to run, secure and keep up to date.",
        pt: "<strong>Servidor MCP</strong>: mais um serviço para executar, proteger e manter atualizado.",
        lu: "<strong>MCP-Server</strong>: nach ee Service, deen ech lafe loossen, ofsécheren an aktuell halen muss.",
        de: "<strong>MCP-Server</strong>: ein weiterer Dienst, den ich betreiben, absichern und aktuell halten muss.",
        fr: "<strong>Serveur MCP</strong> : un service de plus à faire tourner, sécuriser et maintenir à jour."
    },
    "case.agents.cli": {
        en: "<strong>CLI</strong>: one short command, a JSON answer and help on every command.",
        pt: "<strong>CLI</strong>: um comando curto, uma resposta em JSON e ajuda em cada comando.",
        lu: "<strong>CLI</strong>: ee kuerze Kommando, eng Äntwert am JSON-Format an Hëllef bei all Kommando.",
        de: "<strong>CLI</strong>: ein kurzer Befehl, eine Antwort als JSON und Hilfe zu jedem Befehl.",
        fr: "<strong>CLI</strong> : une commande courte, une réponse en JSON et une aide pour chaque commande."
    },
    "case.related": {
        en: "Related training and certifications",
        pt: "Formação e certificações relacionadas",
        lu: "Formatiounen an Zertifikater zum Thema",
        de: "Passende Schulungen und Zertifikate",
        fr: "Formations et certifications associées"
    },
    "case.files": {
        en: "Project files",
        pt: "Ficheiros do projeto",
        lu: "Fichiere vum Projet",
        de: "Projektdateien",
        fr: "Documents du projet"
    },
    "case.report": {
        en: "Report (PDF)",
        pt: "Relatório (PDF)",
        lu: "Rapport (PDF)",
        de: "Bericht (PDF)",
        fr: "Rapport (PDF)"
    },
    "case.slides": {
        en: "Presentation (PDF)",
        pt: "Apresentação (PDF)",
        lu: "Presentatioun (PDF)",
        de: "Präsentation (PDF)",
        fr: "Présentation (PDF)"
    },
    "case.available": {
        en: "File unavailable",
        pt: "Ficheiro indisponível",
        lu: "Datei net verfügbar",
        de: "Datei nicht verfügbar",
        fr: "Fichier indisponible"
    },
    "case.preview": {
        en: "Enlarge image",
        pt: "Ampliar imagem",
        lu: "Bild vergréisseren",
        de: "Bild vergrößern",
        fr: "Agrandir l’image"
    },
    "case.previous": {
        en: "Previous image",
        pt: "Imagem anterior",
        lu: "Viregt Bild",
        de: "Vorheriges Bild",
        fr: "Image précédente"
    },
    "case.next": {
        en: "Next image",
        pt: "Imagem seguinte",
        lu: "Nächst Bild",
        de: "Nächstes Bild",
        fr: "Image suivante"
    },
    "case.more": {
        en: "Browse more projects",
        pt: "Ver mais projetos",
        lu: "Weider Projete kucken",
        de: "Weitere Projekte ansehen",
        fr: "Voir d’autres projets"
    },
    "case.source": {
        en: "Source code on GitHub",
        pt: "Código no GitHub",
        lu: "Quellcode op GitHub",
        de: "Quellcode auf GitHub",
        fr: "Code source sur GitHub"
    },
    "case.open": {
        en: "Open full image",
        pt: "Abrir imagem completa",
        lu: "Ganzt Bild opmaachen",
        de: "Vollbild öffnen",
        fr: "Ouvrir l’image"
    },
    "case.imageError": {
        en: "The image could not load.",
        pt: "Não foi possível carregar a imagem.",
        lu: "D'Bild konnt net geluede ginn.",
        de: "Das Bild konnte nicht geladen werden.",
        fr: "Impossible de charger l’image."
    },
    "projects.status.released": {
        en: "Released",
        pt: "Publicado",
        lu: "Verëffentlecht",
        de: "Veröffentlicht",
        fr: "Publié"
    },
    "projects.status.maintained": {
        en: "Maintained",
        pt: "Em manutenção",
        lu: "Ënnerhalt",
        de: "Wird gepflegt",
        fr: "En maintenance"
    },
    "missing.title": {
        en: "Page not found",
        pt: "Página não encontrada",
        lu: "Säit net fonnt",
        de: "Seite nicht gefunden",
        fr: "Page introuvable"
    },
    "missing.copy": {
        en: "I can’t find a page at this address. You can search the site or open the project list.",
        pt: "Não encontrei uma página neste endereço. Pode pesquisar no site ou abrir a lista de projetos.",
        lu: "Ech fannen op dëser Adress keng Säit. Dir kënnt um Site sichen oder d’Lëscht vun de Projeten opmaachen.",
        de: "Unter dieser Adresse finde ich keine Seite. Du kannst die Website durchsuchen oder die Projektliste öffnen.",
        fr: "Je ne trouve pas de page à cette adresse. Vous pouvez lancer une recherche ou ouvrir la liste des projets."
    },
    "missing.home": {
        en: "Back to the homepage",
        pt: "Voltar à página inicial",
        lu: "Zréck op d’Startsäit",
        de: "Zur Startseite",
        fr: "Retour à l’accueil"
    },
    "case.moreTools": {
        en: "More tools",
        pt: "Mais ferramentas",
        lu: "Méi Tools",
        de: "Weitere Werkzeuge",
        fr: "Autres outils"
    },
    "case.showUses": {
        en: "Find projects that use {name}",
        pt: "Ver projetos que usam {name}",
        lu: "Projete mat {name} fannen",
        de: "Projekte mit {name} finden",
        fr: "Trouver les projets qui utilisent {name}"
    },
    "case.stack.app": {
        en: "Application",
        pt: "Aplicação",
        lu: "Applikatioun",
        de: "Anwendung",
        fr: "Application"
    },
    "case.stack.editor": {
        en: "Editor",
        pt: "Editor",
        lu: "Editor",
        de: "Editor",
        fr: "Éditeur"
    },
    "case.stack.access": {
        en: "Access",
        pt: "Acesso",
        lu: "Zougang",
        de: "Zugriff",
        fr: "Accès"
    },
    "case.stack.storage": {
        en: "Storage",
        pt: "Armazenamento",
        lu: "Späicher",
        de: "Speicher",
        fr: "Stockage"
    },
    "case.stack.network": {
        en: "Network",
        pt: "Rede",
        lu: "Netzwierk",
        de: "Netzwerk",
        fr: "Réseau"
    },
    "case.stack.data": {
        en: "Data",
        pt: "Dados",
        lu: "Donnéeën",
        de: "Daten",
        fr: "Données"
    },
    "case.stack.server": {
        en: "Servers",
        pt: "Servidores",
        lu: "Serveren",
        de: "Server",
        fr: "Serveurs"
    },
    "case.stack.deploy": {
        en: "Deployment",
        pt: "Implementação",
        lu: "Deployment",
        de: "Bereitstellung",
        fr: "Déploiement"
    },
    "case.stack.monitor": {
        en: "Monitoring",
        pt: "Monitorização",
        lu: "Iwwerwaachung",
        de: "Überwachung",
        fr: "Supervision"
    },
    "case.stack.engine": {
        en: "Engine",
        pt: "Motor",
        lu: "Kär",
        de: "Kern",
        fr: "Moteur"
    },
    "case.stack.tests": {
        en: "Tests",
        pt: "Testes",
        lu: "Tester",
        de: "Tests",
        fr: "Tests"
    },
    "case.stack.voice": {
        en: "Speech",
        pt: "Voz",
        lu: "Sprooch",
        de: "Sprache",
        fr: "Voix"
    },
    "case.stack.hardware": {
        en: "Hardware",
        pt: "Hardware",
        lu: "Hardware",
        de: "Hardware",
        fr: "Matériel"
    },
    "case.stack.automation": {
        en: "Automation",
        pt: "Automação",
        lu: "Automatisatioun",
        de: "Automatisierung",
        fr: "Automatisation"
    },
    "case.stack.security": {
        en: "Security",
        pt: "Segurança",
        lu: "Sécherheet",
        de: "Sicherheit",
        fr: "Sécurité"
    },
    "case.stack.backup": {
        en: "Backups",
        pt: "Cópias de segurança",
        lu: "Backuppen",
        de: "Sicherungen",
        fr: "Sauvegardes"
    },
    "case.stack.chat": {
        en: "Messaging",
        pt: "Mensagens",
        lu: "Messagen",
        de: "Nachrichten",
        fr: "Messagerie"
    },
    "case.stack.cloud": {
        en: "Cloud",
        pt: "Cloud",
        lu: "Cloud",
        de: "Cloud",
        fr: "Cloud"
    },
    "case.stack.publish": {
        en: "Publishing",
        pt: "Publicação",
        lu: "Publikatioun",
        de: "Veröffentlichung",
        fr: "Publication"
    },
    "case.stack.services": {
        en: "Services",
        pt: "Serviços",
        lu: "Servicer",
        de: "Dienste",
        fr: "Services"
    },
    "case.stack.graphics": {
        en: "Graphics",
        pt: "Gráficos",
        lu: "Grafiken",
        de: "Grafiken",
        fr: "Graphisme"
    },
    "case.stack.files": {
        en: "Files",
        pt: "Ficheiros",
        lu: "Fichieren",
        de: "Dateien",
        fr: "Fichiers"
    },
    "case.stack.audio": {
        en: "Recording",
        pt: "Gravação",
        lu: "Opnam",
        de: "Aufnahme",
        fr: "Enregistrement"
    },
    "case.stack.ai": {
        en: "AI models",
        pt: "Modelos de IA",
        lu: "KI-Modeller",
        de: "KI-Modelle",
        fr: "Modèles d’IA"
    },
    "case.stack.cluster": {
        en: "Clusters",
        pt: "Clusters",
        lu: "Clusteren",
        de: "Cluster",
        fr: "Clusters"
    },
    "project.lastUpdated": {
        en: "Last updated",
        pt: "Última atualização",
        lu: "Fir d’lescht aktualiséiert",
        de: "Zuletzt aktualisiert",
        fr: "Dernière mise à jour"
    }
};
