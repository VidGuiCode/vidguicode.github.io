Object.assign(translations, {
    "project.semaphore-ansible.title": {
        en: "Semaphore UI for Ansible",
        pt: "Semaphore UI para Ansible",
        lu: "Semaphore UI fir Ansible",
        de: "Semaphore UI für Ansible",
        fr: "Semaphore UI pour Ansible"
    },
    "project.semaphore-ansible.lead": {
        en: "In a pair project, we ran our Ansible lab from a web interface instead of a terminal. Semaphore UI starts the playbook on a click or every night and keeps the output of each run.",
        pt: "Num projeto a dois, executámos o nosso laboratório Ansible a partir de uma interface web em vez de um terminal. O Semaphore UI inicia o playbook com um clique ou todas as noites e guarda o resultado de cada execução.",
        lu: "An engem Projet zu zwee hu mir eisen Ansible-Labo iwwer eng Weboberfläch amplaz vun engem Terminal lafe gelooss. Semaphore UI start de Playbook mat engem Klick oder all Nuecht an hält d’Ausgab vun all Laf fest.",
        de: "In einem Projekt zu zweit haben wir unser Ansible-Labor über eine Weboberfläche statt über ein Terminal ausgeführt. Semaphore UI startet das Playbook per Klick oder jede Nacht und speichert die Ausgabe jedes Laufs.",
        fr: "Dans un projet en binôme, nous avons exécuté notre lab Ansible depuis une interface web au lieu d’un terminal. Semaphore UI lance le playbook en un clic ou chaque nuit et garde la sortie de chaque exécution."
    },
    "project.semaphore-ansible.work": {
        en: "This was the first mini project of an infrastructure-as-code course. I prepared the shared repository, imported our lab playbook and started Semaphore in Docker. My teammate set up the Semaphore project and ran the tests.",
        pt: "Foi o primeiro miniprojeto de uma unidade de infraestrutura como código. Preparei o repositório partilhado, importei o playbook do laboratório e iniciei o Semaphore em Docker. O meu colega configurou o projeto no Semaphore e fez os testes.",
        lu: "Dat war dat éischt Mini-Projet vun engem Cours iwwer Infrastructure as Code. Ech hunn de gemeinsame Repository virbereet, de Playbook vum Labo importéiert an Semaphore an Docker gestart. Mäi Teamkolleg huet de Semaphore-Projet ageriicht an d’Tester gemaach.",
        de: "Es war das erste Miniprojekt eines Kurses zu Infrastructure as Code. Ich habe das gemeinsame Repository vorbereitet, unser Labor-Playbook importiert und Semaphore in Docker gestartet. Mein Teamkollege hat das Semaphore-Projekt eingerichtet und die Tests durchgeführt.",
        fr: "C’était le premier mini-projet d’un cours d’infrastructure as code. J’ai préparé le dépôt partagé, importé le playbook du lab et lancé Semaphore dans Docker. Mon coéquipier a configuré le projet Semaphore et a fait les tests."
    },
    "project.semaphore-ansible.image.output": {
        en: "Task #4 in Semaphore: all three lab servers report <code>changed=0</code> and <code>failed=0</code>.",
        pt: "Tarefa #4 no Semaphore: os três servidores do laboratório indicam <code>changed=0</code> e <code>failed=0</code>.",
        lu: "Task #4 an Semaphore: all dräi Labo-Server mellen <code>changed=0</code> an <code>failed=0</code>.",
        de: "Task #4 in Semaphore: Alle drei Laborserver melden <code>changed=0</code> und <code>failed=0</code>.",
        fr: "Tâche #4 dans Semaphore : les trois serveurs du lab indiquent <code>changed=0</code> et <code>failed=0</code>."
    },
    "project.semaphore-ansible.problem.title": {
        en: "Who ran the playbook, and what changed?",
        pt: "Quem executou o playbook e o que mudou?",
        lu: "Wien huet de Playbook gestart, a wat huet sech geännert?",
        de: "Wer hat das Playbook gestartet, und was hat sich geändert?",
        fr: "Qui a lancé le playbook, et qu’est-ce qui a changé ?"
    },
    "project.semaphore-ansible.problem": {
        en: "In Week 08 we ran our lab playbook from a terminal on the course’s Ansible manager. One person logged in over SSH, and the manager held the credentials. Only that terminal showed the output. The brief asked us to run and schedule the same playbook from Semaphore UI and to check each run in the task history.",
        pt: "Na semana 8, executámos o playbook do laboratório a partir de um terminal no gestor Ansible da unidade. Uma pessoa ligava-se por SSH e o gestor guardava as credenciais. Só esse terminal mostrava o resultado. O enunciado pedia-nos para executar e agendar o mesmo playbook a partir do Semaphore UI e verificar cada execução no histórico de tarefas.",
        lu: "An der Woch 8 hu mir de Playbook vum Labo aus engem Terminal um Ansible-Manager vum Cours gestart. Eng Persoun huet sech iwwer SSH ageloggt, an de Manager hat d’Zougangsdaten. Nëmmen dësen Terminal huet d’Ausgab gewisen. D’Aufgab war, deeselwechte Playbook aus Semaphore UI ze starten an ze plangen, an all Laf an der Task-Historik ze kontrolléieren.",
        de: "In Woche 8 haben wir das Labor-Playbook aus einem Terminal auf dem Ansible-Manager des Kurses ausgeführt. Eine Person meldete sich per SSH an, und der Manager hielt die Zugangsdaten. Nur dieses Terminal zeigte die Ausgabe. Die Aufgabe verlangte, dasselbe Playbook aus Semaphore UI zu starten und zu planen und jeden Lauf im Task-Verlauf zu prüfen.",
        fr: "En semaine 8, nous lancions le playbook du lab depuis un terminal sur le manager Ansible du cours. Une personne se connectait en SSH, et le manager gardait les identifiants. Seul ce terminal montrait la sortie. Le sujet demandait de lancer et de planifier le même playbook depuis Semaphore UI et de vérifier chaque exécution dans l’historique des tâches."
    },
    "project.semaphore-ansible.role.title": {
        en: "What I did",
        pt: "O que fiz",
        lu: "Wat ech gemaach hunn",
        de: "Was ich gemacht habe",
        fr: "Ce que j’ai fait"
    },
    "project.semaphore-ansible.role": {
        en: "I prepared our shared Git repository and imported the playbook, inventory and roles from our Week 08 lab. I started Semaphore in Docker on the Ansible manager and checked that it answered. I also prepared the requirements checklist from the brief, a setup handoff for my teammate and the slides for our demo. My teammate wrote the Docker Compose file, set up the Semaphore project, ran ansible-lint and took the screenshots.",
        pt: "Preparei o nosso repositório Git partilhado e importei o playbook, o inventário e os roles do laboratório da semana 8. Iniciei o Semaphore em Docker no gestor Ansible e verifiquei que respondia. Também preparei a lista de requisitos a partir do enunciado, as instruções de configuração para o meu colega e os diapositivos da nossa demonstração. O meu colega escreveu o ficheiro Docker Compose, configurou o projeto no Semaphore, executou o ansible-lint e fez as capturas de ecrã.",
        lu: "Ech hunn eise gemeinsame Git-Repository virbereet an de Playbook, d’Inventaire an d’Rollen aus eisem Labo vun der Woch 8 importéiert. Ech hunn Semaphore an Docker um Ansible-Manager gestart a gepréift, datt et äntwert. Ech hunn och d’Lëscht vun den Ufuerderungen aus der Aufgab, eng Iwwergab mat den Installatiounsschrëtt fir mäi Teamkolleg an d’Folie fir eis Demo virbereet. Mäi Teamkolleg huet d’Docker-Compose-Datei geschriwwen, de Semaphore-Projet ageriicht, ansible-lint lafe gelooss an d’Screenshots gemaach.",
        de: "Ich habe unser gemeinsames Git-Repository vorbereitet und Playbook, Inventar und Rollen aus unserem Labor von Woche 8 importiert. Ich habe Semaphore in Docker auf dem Ansible-Manager gestartet und geprüft, dass es antwortet. Außerdem habe ich die Anforderungsliste aus der Aufgabe, eine Übergabe mit den Einrichtungsschritten für meinen Teamkollegen und die Folien für unsere Demo vorbereitet. Mein Teamkollege hat die Docker-Compose-Datei geschrieben, das Semaphore-Projekt eingerichtet, ansible-lint ausgeführt und die Screenshots erstellt.",
        fr: "J’ai préparé notre dépôt Git partagé et importé le playbook, l’inventaire et les rôles de notre lab de la semaine 8. J’ai lancé Semaphore dans Docker sur le manager Ansible et vérifié qu’il répondait. J’ai aussi préparé la liste des exigences à partir du sujet, une note de passation avec les étapes d’installation pour mon coéquipier et les diapositives de notre démo. Mon coéquipier a écrit le fichier Docker Compose, configuré le projet Semaphore, lancé ansible-lint et pris les captures d’écran."
    },
    "project.semaphore-ansible.result.title": {
        en: "A repeat run changed nothing",
        pt: "Uma nova execução não alterou nada",
        lu: "E weidere Laf huet näischt geännert",
        de: "Ein weiterer Lauf änderte nichts",
        fr: "Une nouvelle exécution n’a rien changé"
    },
    "project.semaphore-ansible.result": {
        en: "Semaphore ran the playbook on all three lab servers from the browser. A later run reported no changes and no failures on every server, so the servers already matched the playbook. A schedule starts the same template every night at 02:00, Luxembourg time. We tagged the hand-in in Git on 8 December 2026.",
        pt: "O Semaphore executou o playbook nos três servidores do laboratório a partir do navegador. Uma execução posterior não indicou alterações nem falhas em nenhum servidor, porque os servidores já correspondiam ao playbook. Um agendamento inicia o mesmo template todas as noites às 02:00, hora do Luxemburgo. Marcámos a entrega no Git a 8 de dezembro de 2026.",
        lu: "Semaphore huet de Playbook aus dem Browser op allen dräi Labo-Server lafe gelooss. E spéidere Laf huet op kengem Server Ännerungen oder Feeler gemellt, well d’Server schonn dem Playbook entsprach hunn. E Plang start deeselwechten Template all Nuecht um 02:00, Lëtzebuerger Zäit. Mir hunn d’Ofgab den 8. Dezember 2026 am Git markéiert.",
        de: "Semaphore führte das Playbook aus dem Browser auf allen drei Laborservern aus. Ein späterer Lauf meldete auf keinem Server Änderungen oder Fehler, denn die Server entsprachen schon dem Playbook. Ein Zeitplan startet dasselbe Template jede Nacht um 02:00 Uhr Luxemburger Zeit. Am 8. Dezember 2026 haben wir die Abgabe in Git markiert.",
        fr: "Semaphore a exécuté le playbook sur les trois serveurs du lab depuis le navigateur. Une exécution suivante n’a signalé aucun changement ni aucune erreur sur les serveurs, car ils correspondaient déjà au playbook. Une planification lance le même template chaque nuit à 02:00, heure du Luxembourg. Nous avons marqué le rendu dans Git le 8 décembre 2026."
    },
    "project.semaphore-ansible.setup.title": {
        en: "One container on the Ansible manager",
        pt: "Um contentor no gestor Ansible",
        lu: "Een Container um Ansible-Manager",
        de: "Ein Container auf dem Ansible-Manager",
        fr: "Un conteneur sur le manager Ansible"
    },
    "project.semaphore-ansible.setup.body": {
        en: "Semaphore runs in one Docker container on the course’s Ansible manager. It gets the playbook from our private GitHub repository with a read-only deploy key. Ansible then connects to three lab servers over SSH.",
        pt: "O Semaphore corre num contentor Docker no gestor Ansible da unidade. Obtém o playbook do nosso repositório privado no GitHub com uma chave de implementação só de leitura. Depois, o Ansible liga-se a três servidores do laboratório por SSH.",
        lu: "Semaphore leeft an engem Docker-Container um Ansible-Manager vum Cours. Et hëlt de Playbook aus eisem private GitHub-Repository mat engem Deploy-Schlëssel, deen nëmme liese kann. Duerno verbënnt Ansible sech iwwer SSH mat dräi Labo-Server.",
        de: "Semaphore läuft in einem Docker-Container auf dem Ansible-Manager des Kurses. Es holt das Playbook mit einem schreibgeschützten Deploy-Schlüssel aus unserem privaten GitHub-Repository. Danach verbindet sich Ansible per SSH mit drei Laborservern.",
        fr: "Semaphore tourne dans un conteneur Docker sur le manager Ansible du cours. Il récupère le playbook dans notre dépôt GitHub privé avec une clé de déploiement en lecture seule. Ensuite, Ansible se connecte en SSH à trois serveurs du lab."
    },
    "project.semaphore-ansible.setup.compose": {
        en: "The Compose file pins Semaphore <code>v2.20.24</code> and keeps its SQLite database in a Docker volume. The web interface uses port <code>3000</code>.",
        pt: "O ficheiro Compose fixa o Semaphore na versão <code>v2.20.24</code> e guarda a base de dados SQLite num volume Docker. A interface web usa a porta <code>3000</code>.",
        lu: "D’Compose-Datei fixéiert Semaphore op <code>v2.20.24</code> an hält seng SQLite-Datebank an engem Docker-Volume. D’Weboberfläch benotzt de Port <code>3000</code>.",
        de: "Die Compose-Datei legt Semaphore auf <code>v2.20.24</code> fest und speichert die SQLite-Datenbank in einem Docker-Volume. Die Weboberfläche nutzt Port <code>3000</code>.",
        fr: "Le fichier Compose fixe Semaphore en <code>v2.20.24</code> et garde sa base SQLite dans un volume Docker. L’interface web utilise le port <code>3000</code>."
    },
    "project.semaphore-ansible.roles.role": {
        en: "Role",
        pt: "Role",
        lu: "Roll",
        de: "Rolle",
        fr: "Rôle"
    },
    "project.semaphore-ansible.roles.hosts": {
        en: "Servers",
        pt: "Servidores",
        lu: "Server",
        de: "Server",
        fr: "Serveurs"
    },
    "project.semaphore-ansible.roles.does": {
        en: "What it does",
        pt: "O que faz",
        lu: "Wat se mécht",
        de: "Was sie macht",
        fr: "Ce qu’il fait"
    },
    "project.semaphore-ansible.roles.all": {
        en: "All three",
        pt: "Os três",
        lu: "All dräi",
        de: "Alle drei",
        fr: "Les trois"
    },
    "project.semaphore-ansible.roles.common": {
        en: "Packages, time zone, login message, admin accounts and no root login over SSH",
        pt: "Pacotes, fuso horário, mensagem de início de sessão, contas de administração e nenhum acesso root por SSH",
        lu: "Paketen, Zäitzon, Umeldungsmessage, Admin-Konten a kee Root-Login iwwer SSH",
        de: "Pakete, Zeitzone, Anmeldemeldung, Admin-Konten und kein Root-Login über SSH",
        fr: "Paquets, fuseau horaire, message de connexion, comptes d’administration et pas de connexion root en SSH"
    },
    "project.semaphore-ansible.roles.webserver": {
        en: "NGINX with a start page from a template",
        pt: "NGINX com uma página inicial gerada a partir de um template",
        lu: "NGINX mat enger Startsäit aus engem Template",
        de: "NGINX mit einer Startseite aus einem Template",
        fr: "NGINX avec une page d’accueil générée par un template"
    },
    "project.semaphore-ansible.roles.loadbalancer": {
        en: "HAProxy, which sends requests to both web servers in turn",
        pt: "HAProxy, que envia os pedidos aos dois servidores web à vez",
        lu: "HAProxy, deen d’Ufroen ofwiesselnd un déi zwee Webserver schéckt",
        de: "HAProxy, das Anfragen abwechselnd an beide Webserver schickt",
        fr: "HAProxy, qui envoie les requêtes aux deux serveurs web à tour de rôle"
    },
    "project.semaphore-ansible.roles.database": {
        en: "MariaDB with the application database and user",
        pt: "MariaDB com a base de dados e o utilizador da aplicação",
        lu: "MariaDB mat der Datebank an dem Benotzer vun der Applikatioun",
        de: "MariaDB mit der Datenbank und dem Benutzer der Anwendung",
        fr: "MariaDB avec la base de données et l’utilisateur de l’application"
    },
    "project.semaphore-ansible.setup.origin": {
        en: "The roles come from our Week 08 lab. We changed how the playbook gets its credentials, so it runs the same way from Semaphore and from the terminal.",
        pt: "Os roles vêm do laboratório da semana 8. Mudámos a forma como o playbook obtém as credenciais, para que corra da mesma maneira no Semaphore e no terminal.",
        lu: "D’Rolle kommen aus eisem Labo vun der Woch 8. Mir hunn geännert, wéi de Playbook seng Zougangsdaten kritt. Esou leeft e gläich aus Semaphore an aus dem Terminal.",
        de: "Die Rollen stammen aus unserem Labor von Woche 8. Wir haben geändert, wie das Playbook seine Zugangsdaten bekommt. So läuft es aus Semaphore und aus dem Terminal gleich.",
        fr: "Les rôles viennent de notre lab de la semaine 8. Nous avons changé la façon dont le playbook obtient ses identifiants. Il tourne ainsi de la même manière depuis Semaphore et depuis le terminal."
    },
    "project.semaphore-ansible.project.title": {
        en: "The Semaphore project",
        pt: "O projeto no Semaphore",
        lu: "De Semaphore-Projet",
        de: "Das Semaphore-Projekt",
        fr: "Le projet Semaphore"
    },
    "project.semaphore-ansible.project.body": {
        en: "The task template connects the other parts. One click then runs the playbook with the correct code, servers and passwords.",
        pt: "O template de tarefa liga as outras partes. Um clique executa então o playbook com o código, os servidores e as palavras-passe certos.",
        lu: "De Task-Template verbënnt déi aner Deeler. Ee Klick start dann de Playbook mam richtege Code, de richtege Server an de richtege Passwierder.",
        de: "Das Task-Template verbindet die anderen Teile. Ein Klick startet dann das Playbook mit dem richtigen Code, den richtigen Servern und Passwörtern.",
        fr: "Le template de tâche relie les autres éléments. Un clic lance alors le playbook avec le bon code, les bons serveurs et les bons mots de passe."
    },
    "project.semaphore-ansible.project.where": {
        en: "Where",
        pt: "Onde",
        lu: "Wou",
        de: "Wo",
        fr: "Où"
    },
    "project.semaphore-ansible.project.name": {
        en: "Name",
        pt: "Nome",
        lu: "Numm",
        de: "Name",
        fr: "Nom"
    },
    "project.semaphore-ansible.project.settings": {
        en: "Settings",
        pt: "Definições",
        lu: "Astellungen",
        de: "Einstellungen",
        fr: "Paramètres"
    },
    "project.semaphore-ansible.project.keystore": {
        en: "Key Store",
        pt: "Key Store",
        lu: "Key Store",
        de: "Key Store",
        fr: "Key Store"
    },
    "project.semaphore-ansible.project.ssh": {
        en: "SSH key for the lab servers",
        pt: "Chave SSH para os servidores do laboratório",
        lu: "SSH-Schlëssel fir d’Labo-Server",
        de: "SSH-Schlüssel für die Laborserver",
        fr: "Clé SSH pour les serveurs du lab"
    },
    "project.semaphore-ansible.project.deploy": {
        en: "Private part of the read-only GitHub deploy key",
        pt: "Parte privada da chave de implementação do GitHub, só de leitura",
        lu: "Private Deel vum GitHub-Deploy-Schlëssel, deen nëmme liese kann",
        de: "Privater Teil des schreibgeschützten GitHub-Deploy-Schlüssels",
        fr: "Partie privée de la clé de déploiement GitHub en lecture seule"
    },
    "project.semaphore-ansible.project.vault": {
        en: "Only the Ansible Vault password",
        pt: "Só a palavra-passe do Ansible Vault",
        lu: "Nëmmen d’Ansible-Vault-Passwuert",
        de: "Nur das Ansible-Vault-Passwort",
        fr: "Seulement le mot de passe Ansible Vault"
    },
    "project.semaphore-ansible.project.repo": {
        en: "Repository",
        pt: "Repositório",
        lu: "Repository",
        de: "Repository",
        fr: "Dépôt"
    },
    "project.semaphore-ansible.project.repoSettings": {
        en: "Our private repository, branch <code>main</code>, key <code>github-deploy</code>",
        pt: "O nosso repositório privado, ramo <code>main</code>, chave <code>github-deploy</code>",
        lu: "Eise private Repository, Branch <code>main</code>, Schlëssel <code>github-deploy</code>",
        de: "Unser privates Repository, Branch <code>main</code>, Schlüssel <code>github-deploy</code>",
        fr: "Notre dépôt privé, branche <code>main</code>, clé <code>github-deploy</code>"
    },
    "project.semaphore-ansible.project.inventory": {
        en: "Inventory",
        pt: "Inventário",
        lu: "Inventaire",
        de: "Inventar",
        fr: "Inventaire"
    },
    "project.semaphore-ansible.project.inventorySettings": {
        en: "File <code>inventory.ini</code>, key <code>lab-ssh</code>",
        pt: "Ficheiro <code>inventory.ini</code>, chave <code>lab-ssh</code>",
        lu: "Datei <code>inventory.ini</code>, Schlëssel <code>lab-ssh</code>",
        de: "Datei <code>inventory.ini</code>, Schlüssel <code>lab-ssh</code>",
        fr: "Fichier <code>inventory.ini</code>, clé <code>lab-ssh</code>"
    },
    "project.semaphore-ansible.project.template": {
        en: "Task template",
        pt: "Template de tarefa",
        lu: "Task-Template",
        de: "Task-Template",
        fr: "Template de tâche"
    },
    "project.semaphore-ansible.project.templateSettings": {
        en: "Runs <code>site.yml</code> with the repository, the inventory and the Vault password",
        pt: "Executa <code>site.yml</code> com o repositório, o inventário e a palavra-passe do Vault",
        lu: "Start <code>site.yml</code> mam Repository, der Inventaire an dem Vault-Passwuert",
        de: "Startet <code>site.yml</code> mit dem Repository, dem Inventar und dem Vault-Passwort",
        fr: "Lance <code>site.yml</code> avec le dépôt, l’inventaire et le mot de passe Vault"
    },
    "project.semaphore-ansible.project.schedule": {
        en: "Schedule",
        pt: "Agendamento",
        lu: "Plang",
        de: "Zeitplan",
        fr: "Planification"
    },
    "project.semaphore-ansible.project.scheduleSettings": {
        en: "Cron <code>0 2 * * *</code>: every day at 02:00",
        pt: "Cron <code>0 2 * * *</code>: todos os dias às 02:00",
        lu: "Cron <code>0 2 * * *</code>: all Dag um 02:00",
        de: "Cron <code>0 2 * * *</code>: jeden Tag um 02:00 Uhr",
        fr: "Cron <code>0 2 * * *</code> : chaque jour à 02:00"
    },
    "project.semaphore-ansible.image.template": {
        en: "The Deploy site template with its repository, playbook path, inventory and Vault password.",
        pt: "O template Deploy site com o repositório, o caminho do playbook, o inventário e a palavra-passe do Vault.",
        lu: "Den Template Deploy site mam Repository, dem Playbook-Pfad, der Inventaire an dem Vault-Passwuert.",
        de: "Das Template Deploy site mit Repository, Playbook-Pfad, Inventar und Vault-Passwort.",
        fr: "Le template Deploy site avec son dépôt, le chemin du playbook, l’inventaire et le mot de passe Vault."
    },
    "project.semaphore-ansible.run.title": {
        en: "What happens on Run",
        pt: "O que acontece ao clicar em Run",
        lu: "Wat geschitt bei Run",
        de: "Was bei Run passiert",
        fr: "Ce qui se passe avec Run"
    },
    "project.semaphore-ansible.run.step1": {
        en: "Semaphore gets the playbook from GitHub with the deploy key.",
        pt: "O Semaphore obtém o playbook do GitHub com a chave de implementação.",
        lu: "Semaphore hëlt de Playbook mam Deploy-Schlëssel vu GitHub.",
        de: "Semaphore holt das Playbook mit dem Deploy-Schlüssel von GitHub.",
        fr: "Semaphore récupère le playbook sur GitHub avec la clé de déploiement."
    },
    "project.semaphore-ansible.run.step2": {
        en: "It installs the collections in <code>requirements.yml</code> with <code>ansible-galaxy</code>.",
        pt: "Instala as coleções de <code>requirements.yml</code> com <code>ansible-galaxy</code>.",
        lu: "Et installéiert d’Collectiounen aus <code>requirements.yml</code> mat <code>ansible-galaxy</code>.",
        de: "Es installiert die Collections aus <code>requirements.yml</code> mit <code>ansible-galaxy</code>.",
        fr: "Il installe les collections de <code>requirements.yml</code> avec <code>ansible-galaxy</code>."
    },
    "project.semaphore-ansible.run.step3": {
        en: "It reads the SSH key and the Vault password from the Key Store.",
        pt: "Lê a chave SSH e a palavra-passe do Vault no Key Store.",
        lu: "Et liest den SSH-Schlëssel an d’Vault-Passwuert aus dem Key Store.",
        de: "Es liest den SSH-Schlüssel und das Vault-Passwort aus dem Key Store.",
        fr: "Il lit la clé SSH et le mot de passe Vault dans le Key Store."
    },
    "project.semaphore-ansible.run.step4": {
        en: "It starts <code>ansible-playbook</code> with <code>site.yml</code> and the lab inventory.",
        pt: "Inicia <code>ansible-playbook</code> com <code>site.yml</code> e o inventário do laboratório.",
        lu: "Et start <code>ansible-playbook</code> mat <code>site.yml</code> an der Inventaire vum Labo.",
        de: "Es startet <code>ansible-playbook</code> mit <code>site.yml</code> und dem Laborinventar.",
        fr: "Il lance <code>ansible-playbook</code> avec <code>site.yml</code> et l’inventaire du lab."
    },
    "project.semaphore-ansible.run.step5": {
        en: "It saves the output in the task history, also when the run fails.",
        pt: "Guarda o resultado no histórico de tarefas, mesmo quando a execução falha.",
        lu: "Et späichert d’Ausgab an der Task-Historik, och wann de Laf feelschléit.",
        de: "Es speichert die Ausgabe im Task-Verlauf, auch wenn der Lauf fehlschlägt.",
        fr: "Il enregistre la sortie dans l’historique des tâches, même en cas d’échec."
    },
    "project.semaphore-ansible.run.note": {
        en: "Semaphore turns off SSH host key checking for its runs. New lab servers therefore work without a <code>known_hosts</code> file.",
        pt: "O Semaphore desativa a verificação das chaves de anfitrião SSH nas suas execuções. Por isso, novos servidores do laboratório funcionam sem ficheiro <code>known_hosts</code>.",
        lu: "Semaphore schalt d’Kontroll vun den SSH-Host-Schlësselen fir seng Leef aus. Dofir funktionéieren nei Labo-Server ouni <code>known_hosts</code>-Datei.",
        de: "Semaphore schaltet die Prüfung der SSH-Host-Schlüssel für seine Läufe ab. Neue Laborserver funktionieren deshalb ohne <code>known_hosts</code>-Datei.",
        fr: "Semaphore désactive la vérification des clés d’hôte SSH pour ses exécutions. Les nouveaux serveurs du lab fonctionnent donc sans fichier <code>known_hosts</code>."
    },
    "project.semaphore-ansible.schedule.title": {
        en: "A run every night",
        pt: "Uma execução todas as noites",
        lu: "E Laf all Nuecht",
        de: "Ein Lauf jede Nacht",
        fr: "Une exécution chaque nuit"
    },
    "project.semaphore-ansible.schedule.body": {
        en: "The <code>nightly</code> schedule starts the same template with the cron expression <code>0 2 * * *</code>: every day at 02:00.",
        pt: "O agendamento <code>nightly</code> inicia o mesmo template com a expressão cron <code>0 2 * * *</code>: todos os dias às 02:00.",
        lu: "De Plang <code>nightly</code> start deeselwechten Template mam Cron-Ausdrock <code>0 2 * * *</code>: all Dag um 02:00.",
        de: "Der Zeitplan <code>nightly</code> startet dasselbe Template mit dem Cron-Ausdruck <code>0 2 * * *</code>: jeden Tag um 02:00 Uhr.",
        fr: "La planification <code>nightly</code> lance le même template avec l’expression cron <code>0 2 * * *</code> : chaque jour à 02:00."
    },
    "project.semaphore-ansible.schedule.tz": {
        en: "Without a setting, Semaphore uses UTC for schedules. The Compose file sets <code>SEMAPHORE_SCHEDULE_TIMEZONE</code> to <code>Europe/Luxembourg</code>.",
        pt: "Sem definição, o Semaphore usa UTC nos agendamentos. O ficheiro Compose define <code>SEMAPHORE_SCHEDULE_TIMEZONE</code> como <code>Europe/Luxembourg</code>.",
        lu: "Ouni Astellung benotzt Semaphore UTC fir Pläng. D’Compose-Datei setzt <code>SEMAPHORE_SCHEDULE_TIMEZONE</code> op <code>Europe/Luxembourg</code>.",
        de: "Ohne Einstellung nutzt Semaphore UTC für Zeitpläne. Die Compose-Datei setzt <code>SEMAPHORE_SCHEDULE_TIMEZONE</code> auf <code>Europe/Luxembourg</code>.",
        fr: "Sans réglage, Semaphore utilise UTC pour les planifications. Le fichier Compose fixe <code>SEMAPHORE_SCHEDULE_TIMEZONE</code> à <code>Europe/Luxembourg</code>."
    },
    "project.semaphore-ansible.image.schedule": {
        en: "The nightly schedule and its next run time in Luxembourg time.",
        pt: "O agendamento nightly e a próxima execução, na hora do Luxemburgo.",
        lu: "De Plang nightly an déi nächst Lafzäit, Lëtzebuerger Zäit.",
        de: "Der Zeitplan nightly und der nächste Lauf in Luxemburger Zeit.",
        fr: "La planification nightly et sa prochaine exécution, heure du Luxembourg."
    },
    "project.semaphore-ansible.secrets.title": {
        en: "Where the credentials are",
        pt: "Onde estão as credenciais",
        lu: "Wou d’Zougangsdate sinn",
        de: "Wo die Zugangsdaten liegen",
        fr: "Où sont les identifiants"
    },
    "project.semaphore-ansible.secrets.vault": {
        en: "<strong>Database password.</strong> Ansible Vault encrypts it in <code>group_vars/db/vault.yml</code>.",
        pt: "<strong>Palavra-passe da base de dados.</strong> O Ansible Vault cifra-a em <code>group_vars/db/vault.yml</code>.",
        lu: "<strong>Passwuert vun der Datebank.</strong> Ansible Vault verschlësselt et an <code>group_vars/db/vault.yml</code>.",
        de: "<strong>Datenbankpasswort.</strong> Ansible Vault verschlüsselt es in <code>group_vars/db/vault.yml</code>.",
        fr: "<strong>Mot de passe de la base de données.</strong> Ansible Vault le chiffre dans <code>group_vars/db/vault.yml</code>."
    },
    "project.semaphore-ansible.secrets.keystore": {
        en: "<strong>Vault password and SSH keys.</strong> Semaphore keeps them in its Key Store. They are not in Git.",
        pt: "<strong>Palavra-passe do Vault e chaves SSH.</strong> O Semaphore guarda-as no seu Key Store. Não estão no Git.",
        lu: "<strong>Vault-Passwuert an SSH-Schlësselen.</strong> Semaphore hält se a sengem Key Store. Si sinn net am Git.",
        de: "<strong>Vault-Passwort und SSH-Schlüssel.</strong> Semaphore bewahrt sie in seinem Key Store auf. Sie liegen nicht in Git.",
        fr: "<strong>Mot de passe Vault et clés SSH.</strong> Semaphore les garde dans son Key Store. Ils ne sont pas dans Git."
    },
    "project.semaphore-ansible.secrets.env": {
        en: "<strong>Semaphore admin password and encryption key.</strong> Docker reads them from a <code>.env</code> file that Git ignores.",
        pt: "<strong>Palavra-passe de administração e chave de cifra do Semaphore.</strong> O Docker lê-as de um ficheiro <code>.env</code> que o Git ignora.",
        lu: "<strong>Admin-Passwuert a Verschlësselungsschlëssel vu Semaphore.</strong> Docker liest se aus enger <code>.env</code>-Datei, déi Git ignoréiert.",
        de: "<strong>Admin-Passwort und Verschlüsselungsschlüssel von Semaphore.</strong> Docker liest sie aus einer <code>.env</code>-Datei, die Git ignoriert.",
        fr: "<strong>Mot de passe admin et clé de chiffrement de Semaphore.</strong> Docker les lit dans un fichier <code>.env</code> que Git ignore."
    },
    "project.semaphore-ansible.secrets.key": {
        en: "Semaphore encrypts the Key Store with that encryption key. If the key changes after the first start, Semaphore cannot decrypt the stored keys.",
        pt: "O Semaphore cifra o Key Store com essa chave. Se a chave mudar depois do primeiro arranque, o Semaphore já não consegue decifrar as chaves guardadas.",
        lu: "Semaphore verschlësselt de Key Store mat deem Schlëssel. Wann de Schlëssel sech nom éischte Start ännert, kann Semaphore déi gespäichert Schlësselen net méi entschlësselen.",
        de: "Semaphore verschlüsselt den Key Store mit diesem Schlüssel. Ändert sich der Schlüssel nach dem ersten Start, kann Semaphore die gespeicherten Schlüssel nicht mehr entschlüsseln.",
        fr: "Semaphore chiffre le Key Store avec cette clé. Si la clé change après le premier démarrage, Semaphore ne peut plus déchiffrer les clés enregistrées."
    },
    "project.semaphore-ansible.image.keystore": {
        en: "The Key Store shows the name and type of each key, not its value.",
        pt: "O Key Store mostra o nome e o tipo de cada chave, não o seu valor.",
        lu: "De Key Store weist den Numm an den Typ vun all Schlëssel, net säi Wäert.",
        de: "Der Key Store zeigt Name und Typ jedes Schlüssels, nicht seinen Wert.",
        fr: "Le Key Store affiche le nom et le type de chaque clé, pas sa valeur."
    },
    "project.semaphore-ansible.tests.title": {
        en: "How we tested it",
        pt: "Como testámos",
        lu: "Wéi mir et getest hunn",
        de: "Wie wir es getestet haben",
        fr: "Comment nous l’avons testé"
    },
    "project.semaphore-ansible.tests.first": {
        en: "First run",
        pt: "Primeira execução",
        lu: "Éischte Laf",
        de: "Erster Lauf",
        fr: "Première exécution"
    },
    "project.semaphore-ansible.tests.first.result": {
        en: "Task #1 failed: Semaphore could not find <code>site.yml</code>.",
        pt: "A tarefa #1 falhou: o Semaphore não encontrou <code>site.yml</code>.",
        lu: "Task #1 ass feelgeschloen: Semaphore huet <code>site.yml</code> net fonnt.",
        de: "Task #1 schlug fehl: Semaphore fand <code>site.yml</code> nicht.",
        fr: "La tâche #1 a échoué : Semaphore n’a pas trouvé <code>site.yml</code>."
    },
    "project.semaphore-ansible.tests.fixed": {
        en: "Tasks #2 and #3",
        pt: "Tarefas #2 e #3",
        lu: "Tasks #2 an #3",
        de: "Tasks #2 und #3",
        fr: "Tâches #2 et #3"
    },
    "project.semaphore-ansible.tests.fixed.result": {
        en: "Both runs succeeded after we typed the playbook path again.",
        pt: "As duas execuções correram bem depois de escrevermos de novo o caminho do playbook.",
        lu: "Béid Leef sinn duerchgaang, nodeems mir de Playbook-Pfad nei aginn hunn.",
        de: "Beide Läufe gelangen, nachdem wir den Playbook-Pfad neu eingegeben hatten.",
        fr: "Les deux exécutions ont réussi après que nous avons retapé le chemin du playbook."
    },
    "project.semaphore-ansible.tests.repeat": {
        en: "Repeat run",
        pt: "Nova execução",
        lu: "Weidere Laf",
        de: "Weiterer Lauf",
        fr: "Nouvelle exécution"
    },
    "project.semaphore-ansible.tests.repeat.result": {
        en: "Task #4 reported <code>changed=0</code> and <code>failed=0</code> on all three servers.",
        pt: "A tarefa #4 indicou <code>changed=0</code> e <code>failed=0</code> nos três servidores.",
        lu: "Task #4 huet op allen dräi Server <code>changed=0</code> an <code>failed=0</code> gemellt.",
        de: "Task #4 meldete auf allen drei Servern <code>changed=0</code> und <code>failed=0</code>.",
        fr: "La tâche #4 a indiqué <code>changed=0</code> et <code>failed=0</code> sur les trois serveurs."
    },
    "project.semaphore-ansible.tests.lint": {
        en: "Code check",
        pt: "Verificação do código",
        lu: "Code-Kontroll",
        de: "Codeprüfung",
        fr: "Contrôle du code"
    },
    "project.semaphore-ansible.tests.lint.result": {
        en: "<code>ansible-lint</code> with the <code>production</code> profile: 0 failures and 0 warnings.",
        pt: "<code>ansible-lint</code> com o perfil <code>production</code>: 0 falhas e 0 avisos.",
        lu: "<code>ansible-lint</code> mam Profil <code>production</code>: 0 Feeler an 0 Warnungen.",
        de: "<code>ansible-lint</code> mit dem Profil <code>production</code>: 0 Fehler und 0 Warnungen.",
        fr: "<code>ansible-lint</code> avec le profil <code>production</code> : 0 erreur et 0 avertissement."
    },
    "project.semaphore-ansible.tests.schedule": {
        en: "Schedule",
        pt: "Agendamento",
        lu: "Plang",
        de: "Zeitplan",
        fr: "Planification"
    },
    "project.semaphore-ansible.tests.schedule.result": {
        en: "Semaphore showed the next run at 02:00, Luxembourg time.",
        pt: "O Semaphore mostrou a próxima execução às 02:00, hora do Luxemburgo.",
        lu: "Semaphore huet den nächste Laf um 02:00 gewisen, Lëtzebuerger Zäit.",
        de: "Semaphore zeigte den nächsten Lauf um 02:00 Uhr Luxemburger Zeit.",
        fr: "Semaphore a affiché la prochaine exécution à 02:00, heure du Luxembourg."
    },
    "project.semaphore-ansible.tests.skips": {
        en: "The lint settings skip <code>var-naming[no-role-prefix]</code>, because several roles share variables such as <code>web_port</code>. They exclude <code>vault.yml</code>, because that file is encrypted.",
        pt: "As definições do lint ignoram <code>var-naming[no-role-prefix]</code>, porque vários roles partilham variáveis como <code>web_port</code>. Excluem <code>vault.yml</code>, porque esse ficheiro está cifrado.",
        lu: "D’Lint-Astellungen iwwersprangen <code>var-naming[no-role-prefix]</code>, well e puer Rollen Variabele wéi <code>web_port</code> deelen. Si schléissen <code>vault.yml</code> aus, well dës Datei verschlësselt ass.",
        de: "Die Lint-Einstellungen überspringen <code>var-naming[no-role-prefix]</code>, weil mehrere Rollen Variablen wie <code>web_port</code> teilen. Sie schließen <code>vault.yml</code> aus, weil diese Datei verschlüsselt ist.",
        fr: "Les réglages du lint ignorent <code>var-naming[no-role-prefix]</code>, car plusieurs rôles partagent des variables comme <code>web_port</code>. Ils excluent <code>vault.yml</code>, car ce fichier est chiffré."
    },
    "project.semaphore-ansible.image.history": {
        en: "The task history: task #1 failed, tasks #2 and #3 succeeded.",
        pt: "O histórico de tarefas: a tarefa #1 falhou, as tarefas #2 e #3 correram bem.",
        lu: "D’Task-Historik: Task #1 ass feelgeschloen, Tasks #2 an #3 sinn duerchgaang.",
        de: "Der Task-Verlauf: Task #1 schlug fehl, Tasks #2 und #3 gelangen.",
        fr: "L’historique des tâches : la tâche #1 a échoué, les tâches #2 et #3 ont réussi."
    },
    "project.semaphore-ansible.issues.title": {
        en: "Problems we solved",
        pt: "Problemas que resolvemos",
        lu: "Problemer, déi mir geléist hunn",
        de: "Probleme, die wir gelöst haben",
        fr: "Problèmes que nous avons résolus"
    },
    "project.semaphore-ansible.issues.tab.title": {
        en: "An invisible tab in the playbook path",
        pt: "Uma tabulação invisível no caminho do playbook",
        lu: "En onsiichtbaren Tab am Playbook-Pfad",
        de: "Ein unsichtbarer Tab im Playbook-Pfad",
        fr: "Une tabulation invisible dans le chemin du playbook"
    },
    "project.semaphore-ansible.issues.tab": {
        en: "The first run failed with <code>site.yml could not be found</code>. The playbook path field contained an invisible tab. We typed the name again.",
        pt: "A primeira execução falhou com <code>site.yml could not be found</code>. O campo do caminho do playbook tinha uma tabulação invisível. Escrevemos o nome de novo.",
        lu: "Den éischte Laf ass mat <code>site.yml could not be found</code> feelgeschloen. D’Feld fir de Playbook-Pfad hat en onsiichtbaren Tab. Mir hunn den Numm nei aginn.",
        de: "Der erste Lauf schlug mit <code>site.yml could not be found</code> fehl. Das Feld für den Playbook-Pfad enthielt einen unsichtbaren Tab. Wir haben den Namen neu eingegeben.",
        fr: "La première exécution a échoué avec <code>site.yml could not be found</code>. Le champ du chemin du playbook contenait une tabulation invisible. Nous avons retapé le nom."
    },
    "project.semaphore-ansible.issues.key.title": {
        en: "GitHub rejected the deploy key",
        pt: "O GitHub rejeitou a chave de implementação",
        lu: "GitHub huet den Deploy-Schlëssel refuséiert",
        de: "GitHub lehnte den Deploy-Schlüssel ab",
        fr: "GitHub a refusé la clé de déploiement"
    },
    "project.semaphore-ansible.issues.key": {
        en: "Only the public key goes to GitHub: the one line in the <code>.pub</code> file. The private key goes into the Semaphore Key Store.",
        pt: "Só a chave pública vai para o GitHub: a única linha do ficheiro <code>.pub</code>. A chave privada vai para o Key Store do Semaphore.",
        lu: "Nëmmen den ëffentleche Schlëssel kënnt op GitHub: déi eng Zeil aus der <code>.pub</code>-Datei. De private Schlëssel kënnt an de Key Store vu Semaphore.",
        de: "Nur der öffentliche Schlüssel gehört zu GitHub: die eine Zeile aus der <code>.pub</code>-Datei. Der private Schlüssel gehört in den Key Store von Semaphore.",
        fr: "Seule la clé publique va sur GitHub : l’unique ligne du fichier <code>.pub</code>. La clé privée va dans le Key Store de Semaphore."
    },
    "project.semaphore-ansible.issues.mysql.title": {
        en: "A collection version failed the lint check",
        pt: "Uma versão de coleção falhou no lint",
        lu: "Eng Versioun vun enger Collectioun ass beim Lint feelgeschloen",
        de: "Eine Collection-Version fiel beim Lint durch",
        fr: "Une version de collection a échoué au lint"
    },
    "project.semaphore-ansible.issues.mysql": {
        en: "The database role uses the <code>community.mysql</code> module names. Version 4 of the collection moves these modules, and <code>ansible-lint</code> reported <code>fqcn[canonical]</code>. We kept the version below 4.0 in <code>requirements.yml</code>.",
        pt: "O role da base de dados usa os nomes de módulos de <code>community.mysql</code>. A versão 4 da coleção muda estes módulos de sítio, e o <code>ansible-lint</code> indicou <code>fqcn[canonical]</code>. Mantivemos a versão abaixo de 4.0 em <code>requirements.yml</code>.",
        lu: "D’Datebank-Roll benotzt d’Modulnimm vu <code>community.mysql</code>. D’Versioun 4 vun der Collectioun réckelt dës Moduler, an <code>ansible-lint</code> huet <code>fqcn[canonical]</code> gemellt. Mir hunn d’Versioun an <code>requirements.yml</code> ënner 4.0 gehalen.",
        de: "Die Datenbankrolle nutzt die Modulnamen von <code>community.mysql</code>. Version 4 der Collection verschiebt diese Module, und <code>ansible-lint</code> meldete <code>fqcn[canonical]</code>. Wir haben die Version in <code>requirements.yml</code> unter 4.0 gehalten.",
        fr: "Le rôle de base de données utilise les noms de modules de <code>community.mysql</code>. La version 4 de la collection déplace ces modules, et <code>ansible-lint</code> a signalé <code>fqcn[canonical]</code>. Nous avons gardé la version sous 4.0 dans <code>requirements.yml</code>."
    },
    "project.semaphore-ansible.issues.creds.title": {
        en: "Credential paths from the manager",
        pt: "Caminhos de credenciais do gestor",
        lu: "Pfade fir Zougangsdaten um Manager",
        de: "Pfade zu Zugangsdaten auf dem Manager",
        fr: "Chemins d’identifiants du manager"
    },
    "project.semaphore-ansible.issues.creds": {
        en: "The Week 08 settings pointed to key and password files on the manager. The shared playbook now gets its credentials from the task template, or from the command on the manager.",
        pt: "As definições da semana 8 apontavam para ficheiros de chaves e palavras-passe no gestor. O playbook partilhado obtém agora as credenciais do template de tarefa, ou do comando no gestor.",
        lu: "D’Astellunge vun der Woch 8 hunn op Schlëssel- a Passwuertdateien um Manager gewisen. De gemeinsame Playbook kritt seng Zougangsdaten elo aus dem Task-Template oder aus dem Kommando um Manager.",
        de: "Die Einstellungen aus Woche 8 verwiesen auf Schlüssel- und Passwortdateien auf dem Manager. Das gemeinsame Playbook bekommt seine Zugangsdaten jetzt aus dem Task-Template oder aus dem Befehl auf dem Manager.",
        fr: "Les réglages de la semaine 8 pointaient vers des fichiers de clés et de mots de passe sur le manager. Le playbook partagé obtient maintenant ses identifiants depuis le template de tâche, ou depuis la commande sur le manager."
    },
    "project.semaphore-ansible.awx.title": {
        en: "Why Semaphore and not AWX",
        pt: "Porquê o Semaphore e não o AWX",
        lu: "Firwat Semaphore an net AWX",
        de: "Warum Semaphore und nicht AWX",
        fr: "Pourquoi Semaphore et pas AWX"
    },
    "project.semaphore-ansible.awx.body": {
        en: "AWX can link jobs into a workflow with different paths after success or failure. For a small lab, the installation was more important. Semaphore runs in one container next to our manager.",
        pt: "O AWX pode ligar jobs num fluxo de trabalho com caminhos diferentes após sucesso ou falha. Para um laboratório pequeno, a instalação era mais importante. O Semaphore corre num contentor ao lado do nosso gestor.",
        lu: "AWX kann Jobs an engem Workflow mat verschiddene Weeër no Erfolleg oder Feeler verbannen. Fir e klenge Labo war d’Installatioun méi wichteg. Semaphore leeft an engem Container nieft eisem Manager.",
        de: "AWX kann Jobs zu einem Workflow mit verschiedenen Wegen nach Erfolg oder Fehler verbinden. Für ein kleines Labor war die Installation wichtiger. Semaphore läuft in einem Container neben unserem Manager.",
        fr: "AWX peut relier des jobs dans un workflow avec des chemins différents après un succès ou un échec. Pour un petit lab, l’installation comptait davantage. Semaphore tourne dans un conteneur à côté de notre manager."
    },
    "project.semaphore-ansible.awx.install": {
        en: "Installation",
        pt: "Instalação",
        lu: "Installatioun",
        de: "Installation",
        fr: "Installation"
    },
    "project.semaphore-ansible.awx.install.sem": {
        en: "One container or one binary",
        pt: "Um contentor ou um binário",
        lu: "Een Container oder eng Binärdatei",
        de: "Ein Container oder eine Binärdatei",
        fr: "Un conteneur ou un binaire"
    },
    "project.semaphore-ansible.awx.install.awx": {
        en: "Kubernetes with the AWX Operator",
        pt: "Kubernetes com o AWX Operator",
        lu: "Kubernetes mam AWX Operator",
        de: "Kubernetes mit dem AWX Operator",
        fr: "Kubernetes avec l’AWX Operator"
    },
    "project.semaphore-ansible.awx.resources": {
        en: "Resources",
        pt: "Recursos",
        lu: "Ressourcen",
        de: "Ressourcen",
        fr: "Ressources"
    },
    "project.semaphore-ansible.awx.resources.sem": {
        en: "Small, runs next to our manager",
        pt: "Poucos, corre ao lado do nosso gestor",
        lu: "Wéineg, leeft nieft eisem Manager",
        de: "Gering, läuft neben unserem Manager",
        fr: "Faibles, tourne à côté de notre manager"
    },
    "project.semaphore-ansible.awx.resources.awx": {
        en: "Needs much more CPU and RAM",
        pt: "Precisa de muito mais CPU e RAM",
        lu: "Brauch vill méi CPU a RAM",
        de: "Braucht viel mehr CPU und RAM",
        fr: "Demande beaucoup plus de CPU et de RAM"
    },
    "project.semaphore-ansible.awx.tools": {
        en: "Tools",
        pt: "Ferramentas",
        lu: "Tools",
        de: "Werkzeuge",
        fr: "Outils"
    },
    "project.semaphore-ansible.awx.tools.sem": {
        en: "Ansible, Terraform and shell scripts",
        pt: "Ansible, Terraform e scripts de shell",
        lu: "Ansible, Terraform a Shell-Skripter",
        de: "Ansible, Terraform und Shell-Skripte",
        fr: "Ansible, Terraform et scripts shell"
    },
    "project.semaphore-ansible.awx.background": {
        en: "Background",
        pt: "Origem",
        lu: "Hannergrond",
        de: "Hintergrund",
        fr: "Origine"
    },
    "project.semaphore-ansible.awx.background.sem": {
        en: "Independent open-source project",
        pt: "Projeto open source independente",
        lu: "Onofhängegt Open-Source-Projet",
        de: "Unabhängiges Open-Source-Projekt",
        fr: "Projet open source indépendant"
    },
    "project.semaphore-ansible.awx.background.awx": {
        en: "Upstream project of Red Hat’s automation controller",
        pt: "Projeto de origem do automation controller da Red Hat",
        lu: "Upstream-Projet vum Automation Controller vu Red Hat",
        de: "Upstream-Projekt des Automation Controllers von Red Hat",
        fr: "Projet amont de l’automation controller de Red Hat"
    },
    "project.semaphore-ansible.awx.when": {
        en: "A team can choose AWX when its process needs a series of jobs with different paths after success or failure.",
        pt: "Uma equipa pode escolher o AWX quando o seu processo precisa de uma série de jobs com caminhos diferentes após sucesso ou falha.",
        lu: "Eng Equipe kann AWX wielen, wann hire Prozess eng Rei vu Jobs mat verschiddene Weeër no Erfolleg oder Feeler brauch.",
        de: "Ein Team kann AWX wählen, wenn sein Prozess eine Reihe von Jobs mit verschiedenen Wegen nach Erfolg oder Fehler braucht.",
        fr: "Une équipe peut choisir AWX quand son processus demande une série de jobs avec des chemins différents après un succès ou un échec."
    }
});
