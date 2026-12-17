Object.assign(translations, {
    "project.ansible-web-infrastructure.title": {
        en: "Ansible Web Infrastructure",
        pt: "Infraestrutura web com Ansible",
        lu: "Webinfrastruktur mat Ansible",
        de: "Web-Infrastruktur mit Ansible",
        fr: "Infrastructure web avec Ansible"
    },
    "project.ansible-web-infrastructure.lead": {
        en: "I used Ansible to build a website with a load balancer, two web servers and a database. One playbook builds all four servers. A second playbook removes everything.",
        pt: "Usei o Ansible para criar um site com um balanceador de carga, dois servidores web e uma base de dados. Um playbook configura os quatro servidores. Um segundo playbook remove tudo.",
        lu: "Ech hu mat Ansible eng Websäit mat engem Load Balancer, zwee Webserveren an enger Datebank opgebaut. Ee Playbook riicht all véier Server an. En zweet Playbook läscht alles erëm.",
        de: "Mit Ansible habe ich eine Website mit Load Balancer, zwei Webservern und einer Datenbank aufgebaut. Ein Playbook richtet alle vier Server ein. Ein zweites Playbook entfernt alles wieder.",
        fr: "J’ai utilisé Ansible pour créer un site web avec un répartiteur de charge, deux serveurs web et une base de données. Un playbook configure les quatre serveurs. Un second playbook supprime tout."
    },
    "project.ansible-web-infrastructure.work": {
        en: "Devoteam set the brief for a lab in four sessions. The trainer supplied the sample app, the HAProxy template and reference versions of three roles. I wrote the rest of the load balancer role, adapted the other roles and tested everything on virtual machines that I created.",
        pt: "A Devoteam definiu o enunciado de um laboratório em quatro sessões. O formador forneceu a aplicação de exemplo, o template do HAProxy e versões de referência de três roles. Escrevi o resto do role do balanceador de carga, adaptei os outros roles e testei tudo em máquinas virtuais que criei.",
        lu: "Devoteam huet d’Aufgab fir e Labo a véier Sessioune festgeluecht. Den Trainer huet d’Beispillapplikatioun, d’HAProxy-Virlag a Referenzversioune vun dräi Rollen ginn. Ech hunn de Rescht vun der Load-Balancer-Roll geschriwwen, déi aner Rollen ugepasst an alles op virtuelle Maschinne getest, déi ech selwer ugeluecht hunn.",
        de: "Devoteam stellte die Aufgabe für ein Labor in vier Terminen. Der Trainer lieferte die Beispielanwendung, die HAProxy-Vorlage und Referenzversionen von drei Rollen. Ich schrieb den Rest der Load-Balancer-Rolle, passte die anderen Rollen an und testete alles auf virtuellen Maschinen, die ich selbst angelegt hatte.",
        fr: "Devoteam a fixé le sujet d’un lab en quatre séances. Le formateur a fourni l’application d’exemple, le modèle HAProxy et des versions de référence de trois rôles. J’ai écrit le reste du rôle du répartiteur de charge, adapté les autres rôles et tout testé sur des machines virtuelles que j’ai créées."
    },

    "project.ansible-web-infrastructure.demo.title": {
        en: "Stop a web server",
        pt: "Pare um servidor web",
        lu: "Stopp e Webserver",
        de: "Einen Webserver stoppen",
        fr: "Arrêtez un serveur web"
    },
    "project.ansible-web-infrastructure.demo.intro": {
        en: "Visitors reach the website through the load balancer. It sends each request to one of two web servers. Stop one and watch where the requests go.",
        pt: "Os visitantes chegam ao site através do balanceador de carga. Ele envia cada pedido para um de dois servidores web. Pare um deles e veja para onde vão os pedidos.",
        lu: "D’Visiteuren erreechen d’Websäit iwwer de Load Balancer. En schéckt all Ufro un ee vun zwee Webserveren. Stopp een a kuck, wou d’Ufroe higinn.",
        de: "Besucher erreichen die Website über den Load Balancer. Er schickt jede Anfrage an einen von zwei Webservern. Stoppen Sie einen und sehen Sie, wohin die Anfragen gehen.",
        fr: "Les visiteurs accèdent au site via le répartiteur de charge. Il envoie chaque requête à l’un des deux serveurs web. Arrêtez-en un et regardez où vont les requêtes."
    },
    "project.ansible-web-infrastructure.demo.stop": {
        en: "Stop web server 1",
        pt: "Parar o servidor web 1",
        lu: "Webserver 1 stoppen",
        de: "Webserver 1 stoppen",
        fr: "Arrêter le serveur web 1"
    },
    "project.ansible-web-infrastructure.demo.start": {
        en: "Start web server 1",
        pt: "Iniciar o servidor web 1",
        lu: "Webserver 1 starten",
        de: "Webserver 1 starten",
        fr: "Démarrer le serveur web 1"
    },
    "project.ansible-web-infrastructure.demo.visitors": {
        en: "Visitors",
        pt: "Visitantes",
        lu: "Visiteuren",
        de: "Besucher",
        fr: "Visiteurs"
    },
    "project.ansible-web-infrastructure.demo.balancer": {
        en: "Load balancer",
        pt: "Balanceador",
        lu: "Load Balancer",
        de: "Load Balancer",
        fr: "Répartiteur"
    },
    "project.ansible-web-infrastructure.demo.web1": {
        en: "Web server 1",
        pt: "Servidor web 1",
        lu: "Webserver 1",
        de: "Webserver 1",
        fr: "Serveur web 1"
    },
    "project.ansible-web-infrastructure.demo.web2": {
        en: "Web server 2",
        pt: "Servidor web 2",
        lu: "Webserver 2",
        de: "Webserver 2",
        fr: "Serveur web 2"
    },
    "project.ansible-web-infrastructure.demo.answered": {
        en: "Answered",
        pt: "Respondidos",
        lu: "Beäntwert",
        de: "Beantwortet",
        fr: "Traitées"
    },
    "project.ansible-web-infrastructure.demo.failed": {
        en: "Failed",
        pt: "Falhados",
        lu: "Feelgeschloen",
        de: "Fehlgeschlagen",
        fr: "En échec"
    },
    "project.ansible-web-infrastructure.demo.state.up": {
        en: "In service",
        pt: "Em serviço",
        lu: "Am Asaz",
        de: "In Betrieb",
        fr: "En service"
    },
    "project.ansible-web-infrastructure.demo.state.failing": {
        en: "Stopped · {n} of 3 checks failed",
        pt: "Parado · {n} de 3 verificações falhadas",
        lu: "Gestoppt · {n} vun 3 Kontrolle feelgeschloen",
        de: "Gestoppt · {n} von 3 Prüfungen fehlgeschlagen",
        fr: "Arrêté · {n} contrôle(s) échoué(s) sur 3"
    },
    "project.ansible-web-infrastructure.demo.state.down": {
        en: "Out of service",
        pt: "Fora de serviço",
        lu: "Ausser Betrib",
        de: "Außer Betrieb",
        fr: "Hors service"
    },
    "project.ansible-web-infrastructure.demo.state.rising": {
        en: "Started · {n} of 2 good checks",
        pt: "Iniciado · {n} de 2 verificações bem-sucedidas",
        lu: "Gestart · {n} vun 2 gudde Kontrollen",
        de: "Gestartet · {n} von 2 erfolgreichen Prüfungen",
        fr: "Démarré · {n} contrôle(s) réussi(s) sur 2"
    },
    "project.ansible-web-infrastructure.demo.settings": {
        en: "A simulation with my settings: a health check every 5 seconds. A server leaves after 3 failed checks and returns after 2 good checks.",
        pt: "Uma simulação com as minhas definições: uma verificação a cada 5 segundos. Um servidor sai após 3 verificações falhadas e volta após 2 bem-sucedidas.",
        lu: "Eng Simulatioun mat menger Konfiguratioun: all 5 Sekonnen eng Kontroll. E Server fält no 3 gescheiterte Kontrollen eraus a kënnt no 2 gudde Kontrollen zréck.",
        de: "Eine Simulation mit meinen Einstellungen: alle 5 Sekunden eine Prüfung. Ein Server fällt nach 3 fehlgeschlagenen Prüfungen heraus und kommt nach 2 erfolgreichen zurück.",
        fr: "Une simulation avec mes réglages : un contrôle toutes les 5 secondes. Un serveur sort après 3 contrôles échoués et revient après 2 contrôles réussis."
    },
    "project.ansible-web-infrastructure.demo.say.ready": {
        en: "Both web servers answer requests in turn.",
        pt: "Os dois servidores web respondem aos pedidos à vez.",
        lu: "Béid Webserveren äntweren ofwiesselnd op d’Ufroen.",
        de: "Beide Webserver beantworten die Anfragen abwechselnd.",
        fr: "Les deux serveurs web répondent aux requêtes à tour de rôle."
    },
    "project.ansible-web-infrastructure.demo.say.stopped": {
        en: "Web server 1 stopped. Until 3 health checks fail, some requests still go to it and fail.",
        pt: "O servidor web 1 parou. Até falharem 3 verificações, alguns pedidos ainda vão para ele e falham.",
        lu: "De Webserver 1 ass gestoppt. Bis 3 Kontrolle feelschloen, ginn nach Ufroen dohin a scheiteren.",
        de: "Webserver 1 ist gestoppt. Bis 3 Prüfungen fehlschlagen, gehen noch Anfragen dorthin und scheitern.",
        fr: "Le serveur web 1 est arrêté. Jusqu’à 3 contrôles échoués, certaines requêtes y vont encore et échouent."
    },
    "project.ansible-web-infrastructure.demo.say.down": {
        en: "3 health checks failed. The load balancer sends every request to web server 2.",
        pt: "Falharam 3 verificações. O balanceador envia todos os pedidos para o servidor web 2.",
        lu: "3 Kontrolle sinn feelgeschloen. De Load Balancer schéckt all Ufro un de Webserver 2.",
        de: "3 Prüfungen sind fehlgeschlagen. Der Load Balancer schickt jede Anfrage an Webserver 2.",
        fr: "3 contrôles ont échoué. Le répartiteur envoie toutes les requêtes au serveur web 2."
    },
    "project.ansible-web-infrastructure.demo.say.started": {
        en: "Web server 1 started. It needs 2 good health checks before it gets requests.",
        pt: "O servidor web 1 arrancou. Precisa de 2 verificações bem-sucedidas antes de receber pedidos.",
        lu: "De Webserver 1 ass gestart. E brauch 2 gutt Kontrollen, ier e Ufroe kritt.",
        de: "Webserver 1 ist gestartet. Er braucht 2 erfolgreiche Prüfungen, bevor er Anfragen bekommt.",
        fr: "Le serveur web 1 a démarré. Il doit réussir 2 contrôles avant de recevoir des requêtes."
    },
    "project.ansible-web-infrastructure.demo.say.back": {
        en: "2 good health checks. Both web servers answer requests again.",
        pt: "2 verificações bem-sucedidas. Os dois servidores web voltam a responder aos pedidos.",
        lu: "2 gutt Kontrollen. Béid Webserveren äntweren nees op d’Ufroen.",
        de: "2 erfolgreiche Prüfungen. Beide Webserver beantworten wieder Anfragen.",
        fr: "2 contrôles réussis. Les deux serveurs web répondent de nouveau aux requêtes."
    },

    "project.ansible-web-infrastructure.path.title": {
        en: "Build, serve, remove",
        pt: "Criar, servir, remover",
        lu: "Opbauen, bedéngen, läschen",
        de: "Aufbauen, ausliefern, entfernen",
        fr: "Créer, servir, supprimer"
    },
    "project.ansible-web-infrastructure.path.build": {
        en: "Build with site.yml",
        pt: "Criar com site.yml",
        lu: "Mat site.yml opbauen",
        de: "Mit site.yml aufbauen",
        fr: "Créer avec site.yml"
    },
    "project.ansible-web-infrastructure.path.request": {
        en: "Follow a request",
        pt: "Seguir um pedido",
        lu: "Eng Ufro verfollegen",
        de: "Einer Anfrage folgen",
        fr: "Suivre une requête"
    },
    "project.ansible-web-infrastructure.path.teardown": {
        en: "Remove with teardown.yml",
        pt: "Remover com teardown.yml",
        lu: "Mat teardown.yml läschen",
        de: "Mit teardown.yml entfernen",
        fr: "Supprimer avec teardown.yml"
    },
    "project.ansible-web-infrastructure.path.buildText": {
        en: "site.yml sets up the base on all servers first.",
        pt: "O site.yml prepara primeiro a base em todos os servidores.",
        lu: "site.yml riicht als éischt d’Basis op alle Serveren an.",
        de: "site.yml richtet zuerst die Basis auf allen Servern ein.",
        fr: "site.yml prépare d’abord la base sur tous les serveurs."
    },
    "project.ansible-web-infrastructure.path.requestText": {
        en: "HAProxy picks a healthy web server. Nginx passes the request to Gunicorn, and Flask saves the visit in PostgreSQL.",
        pt: "O HAProxy escolhe um servidor web saudável. O Nginx passa o pedido ao Gunicorn e o Flask guarda a visita no PostgreSQL.",
        lu: "HAProxy wielt e gesonde Webserver. Nginx gëtt d’Ufro un Gunicorn weider, a Flask späichert de Besuch a PostgreSQL.",
        de: "HAProxy wählt einen funktionierenden Webserver. Nginx gibt die Anfrage an Gunicorn weiter, und Flask speichert den Besuch in PostgreSQL.",
        fr: "HAProxy choisit un serveur web en bon état. Nginx transmet la requête à Gunicorn, et Flask enregistre la visite dans PostgreSQL."
    },
    "project.ansible-web-infrastructure.path.teardownText": {
        en: "teardown.yml removes the roles in reverse order.",
        pt: "O teardown.yml remove os roles pela ordem inversa.",
        lu: "teardown.yml läscht d’Rollen an ëmgedréinter Reiefolleg.",
        de: "teardown.yml entfernt die Rollen in umgekehrter Reihenfolge.",
        fr: "teardown.yml supprime les rôles dans l’ordre inverse."
    },

    "project.ansible-web-infrastructure.problem.title": {
        en: "Can one command build a whole website?",
        pt: "Um só comando pode criar um site inteiro?",
        lu: "Kann ee Kommando eng ganz Websäit opbauen?",
        de: "Kann ein einziger Befehl eine ganze Website aufbauen?",
        fr: "Une seule commande peut-elle créer tout un site web ?"
    },
    "project.ansible-web-infrastructure.problem": {
        en: "A website often runs on several servers. The brief asked for one command that sets up four of them and a second command that removes everything again. Passwords had to stay encrypted, and each service had to start again after a restart.",
        pt: "Um site corre muitas vezes em vários servidores. O enunciado pedia um comando que configurasse quatro servidores e um segundo comando que removesse tudo outra vez. As palavras-passe tinham de ficar encriptadas e cada serviço tinha de voltar a arrancar depois de um reinício.",
        lu: "Eng Websäit leeft dacks op e puer Serveren. D’Aufgab war ee Kommando, dat véier Server ariicht, an en zweet Kommando, dat alles erëm läscht. D’Passwierder hu verschlësselt misse bleiwen, an all Service huet nom Neistart nees misse lafen.",
        de: "Eine Website läuft oft auf mehreren Servern. Die Aufgabe verlangte einen Befehl, der vier Server einrichtet, und einen zweiten, der alles wieder entfernt. Die Passwörter mussten verschlüsselt bleiben, und jeder Dienst musste nach einem Neustart wieder laufen.",
        fr: "Un site web tourne souvent sur plusieurs serveurs. Le sujet demandait une commande qui configure quatre serveurs et une seconde qui supprime tout. Les mots de passe devaient rester chiffrés, et chaque service devait repartir après un redémarrage."
    },
    "project.ansible-web-infrastructure.role.title": {
        en: "What I built myself",
        pt: "O que eu próprio construí",
        lu: "Wat ech selwer gebaut hunn",
        de: "Was ich selbst gebaut habe",
        fr: "Ce que j’ai construit moi-même"
    },
    "project.ansible-web-infrastructure.role": {
        en: "I created the four virtual machines with a script and ran Ansible from my laptop. The trainer supplied a sample web app and reference versions of three of the four parts. I wrote the load balancer part from the trainer’s guide and adapted the other three to my servers.",
        pt: "Criei as quatro máquinas virtuais com um script e executei o Ansible a partir do meu portátil. O formador forneceu uma aplicação web de exemplo e versões de referência de três das quatro partes. Escrevi a parte do balanceador de carga com base no guia do formador e adaptei as outras três aos meus servidores.",
        lu: "Ech hunn déi véier virtuell Maschinne mat engem Skript ugeluecht an Ansible vu mengem Laptop aus lafe gelooss. Den Trainer huet eng Beispill-Webapp a Referenzversioune vun dräi vun de véier Deeler ginn. Ech hunn de Load-Balancer-Deel nom Guide vum Trainer geschriwwen an déi aner dräi u meng Server ugepasst.",
        de: "Ich legte die vier virtuellen Maschinen mit einem Skript an und startete Ansible von meinem Laptop aus. Der Trainer lieferte eine Beispiel-Webanwendung und Referenzversionen von drei der vier Teile. Den Load-Balancer-Teil schrieb ich nach dem Leitfaden des Trainers, die anderen drei passte ich an meine Server an.",
        fr: "J’ai créé les quatre machines virtuelles avec un script et lancé Ansible depuis mon portable. Le formateur a fourni une application web d’exemple et des versions de référence de trois des quatre parties. J’ai écrit la partie du répartiteur de charge à partir du guide du formateur et adapté les trois autres à mes serveurs."
    },
    "project.ansible-web-infrastructure.result.title": {
        en: "The site kept working with one server down",
        pt: "O site continuou a funcionar com um servidor em baixo",
        lu: "D’Websäit huet mat engem gestoppte Server weider funktionéiert",
        de: "Die Website lief mit einem ausgefallenen Server weiter",
        fr: "Le site a continué à fonctionner avec un serveur arrêté"
    },
    "project.ansible-web-infrastructure.result": {
        en: "I built the site, removed it, built it again and restarted every server. Requests reached both web servers. When I stopped one, the load balancer sent every request to the other one.",
        pt: "Criei o site, removi-o, criei-o de novo e reiniciei todos os servidores. Os pedidos chegaram aos dois servidores web. Quando parei um deles, o balanceador enviou todos os pedidos para o outro.",
        lu: "Ech hunn d’Websäit opgebaut, geläscht, nees opgebaut an all Server nei gestart. D’Ufroe sinn op béid Webserveren ukomm. Wéi ech ee gestoppt hunn, huet de Load Balancer all Ufro un deen anere geschéckt.",
        de: "Ich baute die Website auf, entfernte sie, baute sie neu auf und startete alle Server neu. Die Anfragen erreichten beide Webserver. Als ich einen stoppte, schickte der Load Balancer jede Anfrage an den anderen.",
        fr: "J’ai créé le site, je l’ai supprimé, recréé, puis j’ai redémarré tous les serveurs. Les requêtes ont atteint les deux serveurs web. Quand j’en ai arrêté un, le répartiteur a envoyé toutes les requêtes vers l’autre."
    },

    "project.ansible-web-infrastructure.arch.title": {
        en: "Four servers, one playbook",
        pt: "Quatro servidores, um playbook",
        lu: "Véier Server, ee Playbook",
        de: "Vier Server, ein Playbook",
        fr: "Quatre serveurs, un playbook"
    },
    "project.ansible-web-infrastructure.arch.body": {
        en: "A script cloned four Ubuntu 24.04 virtual machines from a cloud-init template. Each had 2 vCPUs, 2 GB of RAM and a 10 GB disk.",
        pt: "Um script clonou quatro máquinas virtuais Ubuntu 24.04 a partir de um template cloud-init. Cada uma tinha 2 vCPUs, 2 GB de RAM e um disco de 10 GB.",
        lu: "E Skript huet véier virtuell Maschinne mat Ubuntu 24.04 vun enger cloud-init-Virlag kloont. All Maschinn hat 2 vCPUen, 2 GB RAM an eng Disk vun 10 GB.",
        de: "Ein Skript klonte vier virtuelle Maschinen mit Ubuntu 24.04 aus einer cloud-init-Vorlage. Jede hatte 2 vCPUs, 2 GB RAM und eine 10-GB-Festplatte.",
        fr: "Un script a cloné quatre machines virtuelles Ubuntu 24.04 à partir d’un modèle cloud-init. Chacune avait 2 vCPU, 2 Go de RAM et un disque de 10 Go."
    },
    "project.ansible-web-infrastructure.roles.role": {
        en: "Role",
        pt: "Role",
        lu: "Roll",
        de: "Rolle",
        fr: "Rôle"
    },
    "project.ansible-web-infrastructure.roles.sets": {
        en: "What it sets up",
        pt: "O que configura",
        lu: "Wat se ariicht",
        de: "Was sie einrichtet",
        fr: "Ce qu’il configure"
    },
    "project.ansible-web-infrastructure.roles.origin": {
        en: "Origin",
        pt: "Origem",
        lu: "Hierkonft",
        de: "Herkunft",
        fr: "Origine"
    },
    "project.ansible-web-infrastructure.roles.common": {
        en: "Packages, host name, time, host list and firewall",
        pt: "Pacotes, nome do servidor, hora, lista de servidores e firewall",
        lu: "Paketen, Hostnumm, Zäit, Lëscht vun de Serveren a Firewall",
        de: "Pakete, Hostname, Zeit, Hostliste und Firewall",
        fr: "Paquets, nom d’hôte, heure, liste des hôtes et pare-feu"
    },
    "project.ansible-web-infrastructure.roles.database": {
        en: "PostgreSQL, the app database and user, tables and access rules",
        pt: "PostgreSQL, a base de dados e o utilizador da aplicação, tabelas e regras de acesso",
        lu: "PostgreSQL, d’Datebank an de Benotzer vun der App, Tabellen an Zougangsreegelen",
        de: "PostgreSQL, Datenbank und Benutzer der App, Tabellen und Zugriffsregeln",
        fr: "PostgreSQL, la base et l’utilisateur de l’application, les tables et les règles d’accès"
    },
    "project.ansible-web-infrastructure.roles.webapp": {
        en: "Nginx, Gunicorn and Flask, the database password file and a health check",
        pt: "Nginx, Gunicorn e Flask, o ficheiro com a palavra-passe da base de dados e uma verificação",
        lu: "Nginx, Gunicorn a Flask, de Fichier mam Passwuert vun der Datebank an eng Kontroll",
        de: "Nginx, Gunicorn und Flask, die Datei mit dem Datenbankpasswort und eine Prüfung",
        fr: "Nginx, Gunicorn et Flask, le fichier du mot de passe de la base et un contrôle"
    },
    "project.ansible-web-infrastructure.roles.loadbalancer": {
        en: "HAProxy, health checks, statistics page and firewall ports",
        pt: "HAProxy, verificações, página de estatísticas e portas na firewall",
        lu: "HAProxy, Kontrollen, Statistiksäit a Firewall-Ports",
        de: "HAProxy, Statusprüfungen, Statistikseite und Firewall-Ports",
        fr: "HAProxy, contrôles, page de statistiques et ports du pare-feu"
    },
    "project.ansible-web-infrastructure.roles.supplied": {
        en: "Trainer’s reference, used as supplied",
        pt: "Referência do formador, usada como fornecida",
        lu: "Referenz vum Trainer, esou benotzt",
        de: "Referenz des Trainers, unverändert",
        fr: "Référence du formateur, utilisée telle quelle"
    },
    "project.ansible-web-infrastructure.roles.adapted": {
        en: "Trainer’s reference, adapted by me",
        pt: "Referência do formador, adaptada por mim",
        lu: "Referenz vum Trainer, vu mir ugepasst",
        de: "Referenz des Trainers, von mir angepasst",
        fr: "Référence du formateur, adaptée par moi"
    },
    "project.ansible-web-infrastructure.roles.mine": {
        en: "Written by me from the trainer’s guide, with the supplied HAProxy template",
        pt: "Escrito por mim com base no guia do formador, com o template do HAProxy fornecido",
        lu: "Vu mir nom Guide vum Trainer geschriwwen, mat der geliwwerter HAProxy-Virlag",
        de: "Von mir nach dem Leitfaden des Trainers geschrieben, mit der gelieferten HAProxy-Vorlage",
        fr: "Écrit par moi à partir du guide du formateur, avec le modèle HAProxy fourni"
    },
    "project.ansible-web-infrastructure.arch.order": {
        en: "<code>site.yml</code> runs the roles in this order: common, database, webapp, loadbalancer. The web servers need the database, and HAProxy needs healthy web servers.",
        pt: "O <code>site.yml</code> executa os roles por esta ordem: common, database, webapp, loadbalancer. Os servidores web precisam da base de dados e o HAProxy precisa de servidores web saudáveis.",
        lu: "<code>site.yml</code> leeft d’Rollen an dëser Reiefolleg: common, database, webapp, loadbalancer. D’Webserveren brauchen d’Datebank, an HAProxy brauch gesond Webserveren.",
        de: "<code>site.yml</code> führt die Rollen in dieser Reihenfolge aus: common, database, webapp, loadbalancer. Die Webserver brauchen die Datenbank, und HAProxy braucht funktionierende Webserver.",
        fr: "<code>site.yml</code> exécute les rôles dans cet ordre : common, database, webapp, loadbalancer. Les serveurs web ont besoin de la base de données, et HAProxy a besoin de serveurs web en bon état."
    },

    "project.ansible-web-infrastructure.balancer.title": {
        en: "The load balancer role",
        pt: "O role do balanceador de carga",
        lu: "D’Roll vum Load Balancer",
        de: "Die Load-Balancer-Rolle",
        fr: "Le rôle du répartiteur de charge"
    },
    "project.ansible-web-infrastructure.balancer.body": {
        en: "HAProxy sends requests to the two web servers in turn. A server leaves the pool after 3 failed checks and returns after 2 good checks.",
        pt: "O HAProxy envia os pedidos aos dois servidores web à vez. Um servidor sai do grupo após 3 verificações falhadas e volta após 2 bem-sucedidas.",
        lu: "HAProxy schéckt d’Ufroen ofwiesselnd un déi zwee Webserveren. E Server fält no 3 gescheiterte Kontrollen eraus a kënnt no 2 gudde Kontrollen zréck.",
        de: "HAProxy verteilt die Anfragen abwechselnd auf die beiden Webserver. Ein Server fällt nach 3 fehlgeschlagenen Prüfungen heraus und kommt nach 2 erfolgreichen zurück.",
        fr: "HAProxy envoie les requêtes aux deux serveurs web à tour de rôle. Un serveur sort du groupe après 3 contrôles échoués et revient après 2 contrôles réussis."
    },

    "project.ansible-web-infrastructure.health.title": {
        en: "How a health check reaches the database",
        pt: "Como uma verificação chega à base de dados",
        lu: "Wéi eng Kontroll bis bei d’Datebank geet",
        de: "Wie eine Statusprüfung die Datenbank erreicht",
        fr: "Comment un contrôle de santé atteint la base de données"
    },
    "project.ansible-web-infrastructure.health.step1": {
        en: "HAProxy calls <code>/health</code> on port 80 of each web server.",
        pt: "O HAProxy chama <code>/health</code> na porta 80 de cada servidor web.",
        lu: "HAProxy rifft <code>/health</code> um Port 80 vun all Webserver op.",
        de: "HAProxy ruft <code>/health</code> auf Port 80 jedes Webservers auf.",
        fr: "HAProxy appelle <code>/health</code> sur le port 80 de chaque serveur web."
    },
    "project.ansible-web-infrastructure.health.step2": {
        en: "Nginx passes the request to Gunicorn on <code>127.0.0.1:8000</code>.",
        pt: "O Nginx passa o pedido ao Gunicorn em <code>127.0.0.1:8000</code>.",
        lu: "Nginx gëtt d’Ufro un Gunicorn op <code>127.0.0.1:8000</code> weider.",
        de: "Nginx gibt die Anfrage an Gunicorn auf <code>127.0.0.1:8000</code> weiter.",
        fr: "Nginx transmet la requête à Gunicorn sur <code>127.0.0.1:8000</code>."
    },
    "project.ansible-web-infrastructure.health.step3": {
        en: "The Flask app runs <code>SELECT 1</code> on PostgreSQL.",
        pt: "A aplicação Flask executa <code>SELECT 1</code> no PostgreSQL.",
        lu: "D’Flask-App féiert <code>SELECT 1</code> op PostgreSQL aus.",
        de: "Die Flask-App führt <code>SELECT 1</code> auf PostgreSQL aus.",
        fr: "L’application Flask exécute <code>SELECT 1</code> sur PostgreSQL."
    },
    "project.ansible-web-infrastructure.health.step4": {
        en: "The app answers 200, or 503 if the database does not reply.",
        pt: "A aplicação responde 200, ou 503 se a base de dados não responder.",
        lu: "D’App äntwert mat 200, oder mat 503, wann d’Datebank net äntwert.",
        de: "Die App antwortet mit 200, oder mit 503, wenn die Datenbank nicht antwortet.",
        fr: "L’application répond 200, ou 503 si la base ne répond pas."
    },
    "project.ansible-web-infrastructure.health.body": {
        en: "A web server that loses its database connection also leaves the pool. The webapp role waits for the same 200 before it ends.",
        pt: "Um servidor web que perde a ligação à base de dados também sai do grupo. O role webapp espera pelo mesmo 200 antes de terminar.",
        lu: "E Webserver, deen d’Verbindung zur Datebank verléiert, fält och eraus. D’Roll webapp waart op déi selwecht 200, ier se ophält.",
        de: "Ein Webserver, der die Verbindung zur Datenbank verliert, fällt ebenfalls heraus. Die Rolle webapp wartet auf dieselbe 200, bevor sie endet.",
        fr: "Un serveur web qui perd sa connexion à la base sort aussi du groupe. Le rôle webapp attend ce même 200 avant de se terminer."
    },

    "project.ansible-web-infrastructure.security.title": {
        en: "Passwords and firewall",
        pt: "Palavras-passe e firewall",
        lu: "Passwierder a Firewall",
        de: "Passwörter und Firewall",
        fr: "Mots de passe et pare-feu"
    },
    "project.ansible-web-infrastructure.security.vault": {
        en: "Ansible Vault encrypts the database password and the statistics password. The app reads the database password from a file that only root and the app’s group can read.",
        pt: "O Ansible Vault encripta a palavra-passe da base de dados e a das estatísticas. A aplicação lê a palavra-passe da base de dados num ficheiro que só o root e o grupo da aplicação conseguem ler.",
        lu: "Ansible Vault verschlësselt d’Passwuert vun der Datebank an d’Passwuert vun der Statistiksäit. D’App liest d’Passwuert vun der Datebank aus engem Fichier, deen nëmme root an de Grupp vun der App liese kënnen.",
        de: "Ansible Vault verschlüsselt das Datenbankpasswort und das Passwort der Statistikseite. Die App liest das Datenbankpasswort aus einer Datei, die nur root und die Gruppe der App lesen können.",
        fr: "Ansible Vault chiffre le mot de passe de la base de données et celui des statistiques. L’application lit le mot de passe de la base dans un fichier que seuls root et le groupe de l’application peuvent lire."
    },
    "project.ansible-web-infrastructure.fw.from": { en: "From", pt: "Origem", lu: "Vun", de: "Von", fr: "Depuis" },
    "project.ansible-web-infrastructure.fw.to": { en: "To", pt: "Destino", lu: "Op", de: "Nach", fr: "Vers" },
    "project.ansible-web-infrastructure.fw.port": { en: "Port", pt: "Porta", lu: "Port", de: "Port", fr: "Port" },
    "project.ansible-web-infrastructure.fw.why": { en: "Why", pt: "Porquê", lu: "Firwat", de: "Wozu", fr: "Pourquoi" },
    "project.ansible-web-infrastructure.fw.any": {
        en: "Any address",
        pt: "Qualquer endereço",
        lu: "All Adress",
        de: "Jede Adresse",
        fr: "Toute adresse"
    },
    "project.ansible-web-infrastructure.fw.lb": {
        en: "Load balancer",
        pt: "Balanceador",
        lu: "Load Balancer",
        de: "Load Balancer",
        fr: "Répartiteur"
    },
    "project.ansible-web-infrastructure.fw.web": {
        en: "Web servers",
        pt: "Servidores web",
        lu: "Webserveren",
        de: "Webserver",
        fr: "Serveurs web"
    },
    "project.ansible-web-infrastructure.fw.db": {
        en: "Database",
        pt: "Base de dados",
        lu: "Datebank",
        de: "Datenbank",
        fr: "Base de données"
    },
    "project.ansible-web-infrastructure.fw.all": {
        en: "All servers",
        pt: "Todos os servidores",
        lu: "All Server",
        de: "Alle Server",
        fr: "Tous les serveurs"
    },
    "project.ansible-web-infrastructure.fw.site": {
        en: "The website",
        pt: "O site",
        lu: "D’Websäit",
        de: "Die Website",
        fr: "Le site web"
    },
    "project.ansible-web-infrastructure.fw.stats": {
        en: "Statistics page",
        pt: "Página de estatísticas",
        lu: "Statistiksäit",
        de: "Statistikseite",
        fr: "Page de statistiques"
    },
    "project.ansible-web-infrastructure.fw.requests": {
        en: "Requests and health checks",
        pt: "Pedidos e verificações",
        lu: "Ufroen a Kontrollen",
        de: "Anfragen und Statusprüfungen",
        fr: "Requêtes et contrôles de santé"
    },
    "project.ansible-web-infrastructure.fw.data": {
        en: "App data, scram-sha-256 password",
        pt: "Dados da aplicação, palavra-passe scram-sha-256",
        lu: "Date vun der App, Passwuert mat scram-sha-256",
        de: "App-Daten, Passwort mit scram-sha-256",
        fr: "Données de l’application, mot de passe scram-sha-256"
    },
    "project.ansible-web-infrastructure.fw.ssh": {
        en: "Ansible over SSH",
        pt: "Ansible por SSH",
        lu: "Ansible iwwer SSH",
        de: "Ansible über SSH",
        fr: "Ansible via SSH"
    },
    "project.ansible-web-infrastructure.security.firewall": {
        en: "UFW blocks all other incoming traffic. PostgreSQL also accepts the app user only from the web servers.",
        pt: "O UFW bloqueia todo o outro tráfego de entrada. O PostgreSQL também só aceita o utilizador da aplicação vindo dos servidores web.",
        lu: "UFW blockéiert all aneren erakommenden Traffic. PostgreSQL akzeptéiert de Benotzer vun der App och just vun de Webserveren.",
        de: "UFW blockiert jeden anderen eingehenden Verkehr. PostgreSQL nimmt den Benutzer der App außerdem nur von den Webservern an.",
        fr: "UFW bloque tout autre trafic entrant. PostgreSQL n’accepte en plus l’utilisateur de l’application que depuis les serveurs web."
    },

    "project.ansible-web-infrastructure.repeat.title": {
        en: "Run it twice, nothing changes",
        pt: "Executar duas vezes, nada muda",
        lu: "Zweemol lafe loossen, näischt ännert sech",
        de: "Zweimal ausführen, nichts ändert sich",
        fr: "Deux exécutions, aucun changement"
    },
    "project.ansible-web-infrastructure.repeat.body": {
        en: "Each task describes a target state. A second run changes nothing.",
        pt: "Cada tarefa descreve um estado final, por isso uma segunda execução não altera nada.",
        lu: "All Aufgab beschreift en Zilzoustand. Dofir ännert en zweete Laf näischt.",
        de: "Jede Aufgabe beschreibt einen Zielzustand. Ein zweiter Lauf ändert deshalb nichts.",
        fr: "Chaque tâche décrit un état cible : une deuxième exécution ne change donc rien."
    },
    "project.ansible-web-infrastructure.repeat.validate": {
        en: "<strong>Test before replace.</strong> Ansible tests a new HAProxy file with <code>haproxy -c</code> before it replaces the old one. A typing error cannot stop the running load balancer.",
        pt: "<strong>Testar antes de substituir.</strong> O Ansible testa um novo ficheiro do HAProxy com <code>haproxy -c</code> antes de substituir o antigo. Um erro de escrita não pode parar o balanceador em funcionamento.",
        lu: "<strong>Testen ier ersetzen.</strong> Ansible test en neie HAProxy-Fichier mat <code>haproxy -c</code>, ier et den alen ersetzt. Esou kann en Tippfeeler de lafende Load Balancer net stoppen.",
        de: "<strong>Erst testen, dann ersetzen.</strong> Ansible testet eine neue HAProxy-Datei mit <code>haproxy -c</code>, bevor es die alte ersetzt. Ein Tippfehler kann den laufenden Load Balancer so nicht stoppen.",
        fr: "<strong>Tester avant de remplacer.</strong> Ansible teste un nouveau fichier HAProxy avec <code>haproxy -c</code> avant de remplacer l’ancien. Une faute de frappe ne peut donc pas arrêter le répartiteur en service."
    },
    "project.ansible-web-infrastructure.repeat.handlers": {
        en: "<strong>Handlers.</strong> Nginx, HAProxy and PostgreSQL reload or restart only when their configuration changed.",
        pt: "<strong>Handlers.</strong> O Nginx, o HAProxy e o PostgreSQL só recarregam ou reiniciam quando a configuração mudou.",
        lu: "<strong>Handler.</strong> Nginx, HAProxy a PostgreSQL lueden oder starten nëmmen nei, wann hir Konfiguratioun geännert huet.",
        de: "<strong>Handler.</strong> Nginx, HAProxy und PostgreSQL laden oder starten nur neu, wenn sich ihre Konfiguration geändert hat.",
        fr: "<strong>Handlers.</strong> Nginx, HAProxy et PostgreSQL ne se rechargent ou ne redémarrent que si leur configuration a changé."
    },

    "project.ansible-web-infrastructure.teardown.title": {
        en: "Remove everything",
        pt: "Remover tudo",
        lu: "Alles läschen",
        de: "Alles entfernen",
        fr: "Tout supprimer"
    },
    "project.ansible-web-infrastructure.teardown.body": {
        en: "<code>teardown.yml</code> runs the roles in reverse order. It stops a service only if the service exists.",
        pt: "O <code>teardown.yml</code> executa os roles pela ordem inversa. Só para um serviço se ele existir.",
        lu: "<code>teardown.yml</code> leeft d’Rollen an ëmgedréinter Reiefolleg. Et stoppt e Service nëmmen, wann et en gëtt.",
        de: "<code>teardown.yml</code> führt die Rollen in umgekehrter Reihenfolge aus. Es stoppt einen Dienst nur, wenn es ihn gibt.",
        fr: "<code>teardown.yml</code> exécute les rôles dans l’ordre inverse. Il n’arrête un service que s’il existe."
    },
    "project.ansible-web-infrastructure.teardown.removes": {
        en: "What it removes",
        pt: "O que remove",
        lu: "Wat se läscht",
        de: "Was sie entfernt",
        fr: "Ce qu’il supprime"
    },
    "project.ansible-web-infrastructure.teardown.loadbalancer": {
        en: "HAProxy, its package, configuration and data",
        pt: "O HAProxy, o pacote, a configuração e os dados",
        lu: "HAProxy, säi Paket, seng Konfiguratioun a seng Donnéeën",
        de: "HAProxy, sein Paket, seine Konfiguration und seine Daten",
        fr: "HAProxy, son paquet, sa configuration et ses données"
    },
    "project.ansible-web-infrastructure.teardown.webapp": {
        en: "App and Nginx services, packages, files, logs and the app user",
        pt: "Serviços da aplicação e do Nginx, pacotes, ficheiros, registos e o utilizador da aplicação",
        lu: "Servicer vun der App a vun Nginx, Paketen, Fichieren, Logs an de Benotzer vun der App",
        de: "Dienste der App und von Nginx, Pakete, Dateien, Logs und den Benutzer der App",
        fr: "Services de l’application et de Nginx, paquets, fichiers, journaux et l’utilisateur de l’application"
    },
    "project.ansible-web-infrastructure.teardown.database": {
        en: "PostgreSQL, packages, data, configuration, logs and the postgres user",
        pt: "PostgreSQL, pacotes, dados, configuração, registos e o utilizador postgres",
        lu: "PostgreSQL, Paketen, Donnéeën, Konfiguratioun, Logs an de Benotzer postgres",
        de: "PostgreSQL, Pakete, Daten, Konfiguration, Logs und den Benutzer postgres",
        fr: "PostgreSQL, paquets, données, configuration, journaux et l’utilisateur postgres"
    },
    "project.ansible-web-infrastructure.teardown.common": {
        en: "Host list entries and firewall rules. Base packages stay.",
        pt: "Entradas da lista de servidores e regras da firewall. Os pacotes de base ficam.",
        lu: "Entréeë vun der Lëscht vun de Serveren a Firewall-Reegelen. D’Basispakete bleiwen.",
        de: "Einträge der Hostliste und Firewall-Regeln. Die Basispakete bleiben.",
        fr: "Entrées de la liste des hôtes et règles du pare-feu. Les paquets de base restent."
    },

    "project.ansible-web-infrastructure.checks.title": {
        en: "How I tested it",
        pt: "Como testei",
        lu: "Wéi ech getest hunn",
        de: "Wie ich getestet habe",
        fr: "Comment j’ai testé"
    },
    "project.ansible-web-infrastructure.checks.build": {
        en: "Build",
        pt: "Criação",
        lu: "Opbau",
        de: "Aufbau",
        fr: "Création"
    },
    "project.ansible-web-infrastructure.checks.build.result": {
        en: "<code>site.yml</code> set up all four servers on fresh virtual machines.",
        pt: "O <code>site.yml</code> configurou os quatro servidores em máquinas virtuais novas.",
        lu: "<code>site.yml</code> huet déi véier Server op neie virtuelle Maschinnen ageriicht.",
        de: "<code>site.yml</code> richtete alle vier Server auf frischen virtuellen Maschinen ein.",
        fr: "<code>site.yml</code> a configuré les quatre serveurs sur des machines virtuelles neuves."
    },
    "project.ansible-web-infrastructure.checks.repeat": {
        en: "Second run",
        pt: "Segunda execução",
        lu: "Zweete Laf",
        de: "Zweiter Lauf",
        fr: "Deuxième exécution"
    },
    "project.ansible-web-infrastructure.checks.repeat.result": {
        en: "A second run of each role changed nothing.",
        pt: "Uma segunda execução de cada role não alterou nada.",
        lu: "En zweete Laf vun all Roll huet näischt geännert.",
        de: "Ein zweiter Lauf jeder Rolle änderte nichts.",
        fr: "Une deuxième exécution de chaque rôle n’a rien modifié."
    },
    "project.ansible-web-infrastructure.checks.teardown": {
        en: "Removal",
        pt: "Remoção",
        lu: "Läschen",
        de: "Entfernen",
        fr: "Suppression"
    },
    "project.ansible-web-infrastructure.checks.teardown.result": {
        en: "<code>teardown.yml</code> removed all four roles. <code>site.yml</code> then built the website again.",
        pt: "O <code>teardown.yml</code> removeu os quatro roles. Depois, o <code>site.yml</code> voltou a criar o site.",
        lu: "<code>teardown.yml</code> huet all véier Rollen ewechgeholl. Duerno huet <code>site.yml</code> d’Websäit nees opgebaut.",
        de: "<code>teardown.yml</code> entfernte alle vier Rollen. Danach baute <code>site.yml</code> die Website erneut auf.",
        fr: "<code>teardown.yml</code> a supprimé les quatre rôles. <code>site.yml</code> a ensuite recréé le site."
    },
    "project.ansible-web-infrastructure.checks.reboot": {
        en: "Reboot",
        pt: "Reinício",
        lu: "Neistart",
        de: "Neustart",
        fr: "Redémarrage"
    },
    "project.ansible-web-infrastructure.checks.reboot.result": {
        en: "All services started again without help after I restarted the servers.",
        pt: "Todos os serviços voltaram a arrancar sozinhos depois de reiniciar os servidores.",
        lu: "No dem Neistart vun de Server sinn all Servicer vu selwer nees gestart.",
        de: "Nach dem Neustart der Server liefen alle Dienste von selbst wieder an.",
        fr: "Tous les services sont repartis seuls après le redémarrage des serveurs."
    },
    "project.ansible-web-infrastructure.checks.balance": {
        en: "Load balancing",
        pt: "Distribuição",
        lu: "Lastverdeelung",
        de: "Lastverteilung",
        fr: "Répartition"
    },
    "project.ansible-web-infrastructure.checks.balance.result": {
        en: "The final check saw answers from both web servers in the <code>X-Served-By</code> header.",
        pt: "A verificação final recebeu respostas dos dois servidores web no cabeçalho <code>X-Served-By</code>.",
        lu: "Déi lescht Kontroll huet am Header <code>X-Served-By</code> Äntwerte vu béide Webserveren gesinn.",
        de: "Die letzte Prüfung sah im Header <code>X-Served-By</code> Antworten von beiden Webservern.",
        fr: "La vérification finale a reçu des réponses des deux serveurs web dans l’en-tête <code>X-Served-By</code>."
    },
    "project.ansible-web-infrastructure.checks.failover": {
        en: "Failover",
        pt: "Failover",
        lu: "Failover",
        de: "Failover",
        fr: "Bascule"
    },
    "project.ansible-web-infrastructure.checks.failover.result": {
        en: "With one web server stopped, all requests went to the other one.",
        pt: "Com um servidor web parado, todos os pedidos foram para o outro.",
        lu: "Mat engem gestoppte Webserver sinn all Ufroen op deen anere gaangen.",
        de: "Mit einem gestoppten Webserver gingen alle Anfragen an den anderen.",
        fr: "Avec un serveur web arrêté, toutes les requêtes sont allées vers l’autre."
    },

    "project.ansible-web-infrastructure.issues.title": {
        en: "Problems I solved",
        pt: "Problemas que resolvi",
        lu: "Problemer, déi ech geléist hunn",
        de: "Probleme, die ich gelöst habe",
        fr: "Problèmes résolus"
    },
    "project.ansible-web-infrastructure.issues.config.title": {
        en: "Ansible ignored its settings file",
        pt: "O Ansible ignorou o ficheiro de configuração",
        lu: "Ansible huet säi Konfiguratiounsfichier ignoréiert",
        de: "Ansible ignorierte seine Konfigurationsdatei",
        fr: "Ansible ignorait son fichier de configuration"
    },
    "project.ansible-web-infrastructure.issues.config": {
        en: "Ansible ignores <code>ansible.cfg</code> in a folder that every user can write to. Under WSL, every Windows folder is like that. I set <code>ANSIBLE_CONFIG</code> in a shell shortcut.",
        pt: "O Ansible ignora o <code>ansible.cfg</code> numa pasta em que todos os utilizadores podem escrever. No WSL, todas as pastas do Windows são assim. Defini <code>ANSIBLE_CONFIG</code> num atalho da shell.",
        lu: "Ansible ignoréiert <code>ansible.cfg</code> an engem Dossier, an deen all Benotzer schreiwe kann. Ënner WSL ass dat bei all Windows-Dossier de Fall. Ech hunn <code>ANSIBLE_CONFIG</code> an enger Ofkierzung an der Shell gesat.",
        de: "Ansible ignoriert <code>ansible.cfg</code> in einem Ordner, in den alle Benutzer schreiben dürfen. Unter WSL gilt das für jeden Windows-Ordner. Ich setzte <code>ANSIBLE_CONFIG</code> in einer Shell-Verknüpfung.",
        fr: "Ansible ignore <code>ansible.cfg</code> dans un dossier où tous les utilisateurs peuvent écrire. Sous WSL, c’est le cas de tous les dossiers Windows. J’ai défini <code>ANSIBLE_CONFIG</code> dans un raccourci du shell."
    },
    "project.ansible-web-infrastructure.issues.apt.title": {
        en: "The first run failed on new machines",
        pt: "A primeira execução falhou em máquinas novas",
        lu: "Den éischte Laf ass op neie Maschinnen ofgebrach",
        de: "Der erste Lauf scheiterte auf neuen Maschinen",
        fr: "La première exécution échouait sur les nouvelles machines"
    },
    "project.ansible-web-infrastructure.issues.apt": {
        en: "On first boot, Ubuntu installs updates for a few minutes and locks the package manager. Ansible then failed. I waited for the updates and ran the playbook again.",
        pt: "No primeiro arranque, o Ubuntu instala atualizações durante alguns minutos e bloqueia o gestor de pacotes. O Ansible falhava nessa altura. Esperei pelas atualizações e voltei a executar o playbook.",
        lu: "Beim éischte Start installéiert Ubuntu e puer Minutten Updates a spaart de Paketmanager. Ansible ass dunn ofgebrach. Ech hunn op d’Updates gewaart an de Playbook nach eng Kéier lafe gelooss.",
        de: "Beim ersten Start installiert Ubuntu einige Minuten lang Updates und sperrt den Paketmanager. Ansible brach dann ab. Ich wartete die Updates ab und startete das Playbook erneut.",
        fr: "Au premier démarrage, Ubuntu installe des mises à jour pendant quelques minutes et verrouille le gestionnaire de paquets. Ansible échouait alors. J’ai attendu la fin des mises à jour et relancé le playbook."
    },
    "project.ansible-web-infrastructure.issues.reboot.title": {
        en: "One server took all traffic after a reboot",
        pt: "Um servidor recebeu todo o tráfego após um reinício",
        lu: "Ee Server krut nom Neistart den ganzen Traffic",
        de: "Ein Server bekam nach dem Neustart den gesamten Verkehr",
        fr: "Un serveur recevait tout le trafic après un redémarrage"
    },
    "project.ansible-web-infrastructure.issues.reboot": {
        en: "After a reboot, HAProxy sent all traffic to one web server for about 20 seconds. Each server needs 2 good health checks before it gets traffic again. This is expected behavior, not an error.",
        pt: "Depois de um reinício, o HAProxy enviou todo o tráfego para um único servidor web durante cerca de 20 segundos. Cada servidor precisa de 2 verificações bem-sucedidas antes de voltar a receber tráfego. É o comportamento esperado, não um erro.",
        lu: "No engem Neistart huet HAProxy ongeféier 20 Sekonnen all Traffic op ee Webserver geschéckt. All Server brauch 2 gutt Kontrollen, ier e nees Traffic kritt. Dat ass esou virgesinn an ass kee Feeler.",
        de: "Nach einem Neustart schickte HAProxy etwa 20 Sekunden lang den gesamten Verkehr an einen Webserver. Jeder Server braucht 2 erfolgreiche Prüfungen, bevor er wieder Verkehr erhält. Das ist so vorgesehen und kein Fehler.",
        fr: "Après un redémarrage, HAProxy a envoyé tout le trafic vers un seul serveur web pendant environ 20 secondes. Chaque serveur doit réussir 2 contrôles avant de recevoir à nouveau du trafic. C’est le comportement prévu, pas une erreur."
    }
});
