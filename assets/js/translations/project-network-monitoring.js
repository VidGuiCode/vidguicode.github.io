Object.assign(translations, {
    "project.network-monitoring.title": {
        en: "Network Monitoring with Prometheus",
        pt: "Monitorização de rede com Prometheus",
        lu: "Netzwierk-Monitoring mat Prometheus",
        de: "Netzwerküberwachung mit Prometheus",
        fr: "Supervision réseau avec Prometheus"
    },
    "project.network-monitoring.lead": {
        en: "Our team built a monitoring system for the school’s IT services. Every minute, it checks the school website, the mail server and our two virtual machines. When a check fails, an alert goes to Discord.",
        pt: "A nossa equipa criou um sistema de monitorização para os serviços informáticos da escola. A cada minuto, verifica o site da escola, o servidor de correio e as nossas duas máquinas virtuais. Quando uma verificação falha, um alerta chega ao Discord.",
        lu: "Eis Equipe huet e Monitoring-System fir d’IT-Servicer vun der Schoul opgebaut. All Minutt kontrolléiert et d’Websäit vun der Schoul, de Mailserver an eis zwou virtuell Maschinnen. Wann eng Kontroll feelschléit, geet en Alarm op Discord.",
        de: "Unser Team hat ein Überwachungssystem für die IT-Dienste der Schule aufgebaut. Jede Minute prüft es die Website der Schule, den Mailserver und unsere zwei virtuellen Maschinen. Schlägt eine Prüfung fehl, geht ein Alarm an Discord.",
        fr: "Notre équipe a construit un système de supervision pour les services informatiques de l’école. Chaque minute, il vérifie le site web de l’école, le serveur de messagerie et nos deux machines virtuelles. Quand un contrôle échoue, une alerte part sur Discord."
    },
    "project.network-monitoring.work": {
        en: "This was a two-person project in the ITMOS module of my BTS Cloud Computing. Eric built and tested the running system. I picked the tools, drew the diagrams, assembled the report and made the slides.",
        pt: "Foi um projeto a dois no módulo ITMOS do meu BTS Cloud Computing. O Eric construiu e testou o sistema em funcionamento. Eu escolhi as ferramentas, desenhei os diagramas, montei o relatório e fiz os diapositivos.",
        lu: "Dat war e Projet zu zwee am Modul ITMOS vu mengem BTS Cloud Computing. Den Eric huet de lafende System opgebaut a getest. Ech hunn d’Tools ausgewielt, d’Diagrammer gezeechent, de Rapport zesummegesat an d’Folie gemaach.",
        de: "Es war ein Zweierprojekt im Modul ITMOS meines BTS Cloud Computing. Eric baute und testete das laufende System. Ich wählte die Werkzeuge aus, zeichnete die Diagramme, stellte den Bericht zusammen und erstellte die Folien.",
        fr: "C’était un projet à deux dans le module ITMOS de mon BTS Cloud Computing. Eric a construit et testé le système en service. J’ai choisi les outils, dessiné les schémas, assemblé le rapport et préparé les diapositives."
    },

    "project.network-monitoring.flow.title": {
        en: "What happens when a web service stops",
        pt: "O que acontece quando um serviço web para",
        lu: "Wat geschitt, wann e Webservice stoppt",
        de: "Was passiert, wenn ein Webdienst stoppt",
        fr: "Ce qui se passe quand un service web s’arrête"
    },
    "project.network-monitoring.flow.intro": {
        en: "In test T1, we stopped the web server on our demo virtual machine. The machine still answered ping. Only the web page check failed.",
        pt: "No teste T1, parámos o servidor web na nossa máquina virtual de demonstração. A máquina continuou a responder ao ping. Só a verificação da página web falhou.",
        lu: "Am Test T1 hu mir de Webserver op eiser Demo-VM gestoppt. D’Maschinn huet nach ëmmer op de Ping geäntwert. Just d’Kontroll vun der Websäit ass feelgeschloen.",
        de: "Im Test T1 stoppten wir den Webserver auf unserer virtuellen Demo-Maschine. Die Maschine antwortete weiter auf Ping. Nur die Prüfung der Webseite schlug fehl.",
        fr: "Dans le test T1, nous avons arrêté le serveur web de notre machine virtuelle de démonstration. La machine répondait toujours au ping. Seul le contrôle de la page web a échoué."
    },
    "project.network-monitoring.flow.stop": {
        en: "We stop nginx.",
        pt: "Paramos o nginx.",
        lu: "Mir stoppen nginx.",
        de: "Wir stoppen nginx.",
        fr: "Nous arrêtons nginx."
    },
    "project.network-monitoring.flow.pending": {
        en: "The web page check fails.",
        pt: "A verificação da página web falha.",
        lu: "D’Kontroll vun der Websäit schléit feel.",
        de: "Die Prüfung der Webseite schlägt fehl.",
        fr: "Le contrôle de la page web échoue."
    },
    "project.network-monitoring.flow.firing": {
        en: "Prometheus sends the alert to Alertmanager.",
        pt: "O Prometheus envia o alerta para o Alertmanager.",
        lu: "Prometheus schéckt den Alarm un den Alertmanager.",
        de: "Prometheus sendet den Alarm an Alertmanager.",
        fr: "Prometheus envoie l’alerte à Alertmanager."
    },
    "project.network-monitoring.flow.resolved": {
        en: "After the restart, the check passes again.",
        pt: "Após o reinício, a verificação volta a passar.",
        lu: "Nom Neistart ass d’Kontroll nees an der Rei.",
        de: "Nach dem Neustart ist die Prüfung wieder erfolgreich.",
        fr: "Après le redémarrage, le contrôle réussit à nouveau."
    },
    "project.network-monitoring.flow.note": {
        en: "Times from test T1 on 29 October 2026. We tested the Discord messages in a separate test.",
        pt: "Tempos do teste T1 de 29 de outubro de 2026. Testámos as mensagens do Discord num teste separado.",
        lu: "Zäite vum Test T1 vum 29. Oktober 2026. D’Discord-Messagen hu mir an engem separaten Test getest.",
        de: "Zeiten aus Test T1 vom 29. Oktober 2026. Die Discord-Nachrichten haben wir in einem eigenen Test geprüft.",
        fr: "Temps du test T1 du 29 octobre 2026. Nous avons testé les messages Discord dans un test séparé."
    },

    "project.network-monitoring.problem.title": {
        en: "Find the fault before the users do",
        pt: "Encontrar a falha antes dos utilizadores",
        lu: "De Feeler fannen, ier d’Benotzer en mierken",
        de: "Den Fehler finden, bevor die Nutzer ihn bemerken",
        fr: "Trouver la panne avant les utilisateurs"
    },
    "project.network-monitoring.problem": {
        en: "The brief asked our team to plan, install, configure and present a network monitoring system for the school’s IT services. Good monitoring finds a problem before a user reports it. We could only read from the school servers. We could not install software on them or change them.",
        pt: "O enunciado pedia à nossa equipa que planeasse, instalasse, configurasse e apresentasse um sistema de monitorização de rede para os serviços informáticos da escola. Uma boa monitorização encontra um problema antes de um utilizador o comunicar. Nos servidores da escola, só podíamos ler. Não podíamos instalar software nem alterar nada.",
        lu: "D’Aufgab war, e System fir d’Netzwierk-Monitoring vun den IT-Servicer vun der Schoul ze plangen, z’installéieren, ze konfiguréieren a virzestellen. Gutt Monitoring fënnt e Problem, ier e Benotzer en mellt. Op de Serveure vun der Schoul duerfte mir just liesen. Mir konnten do keng Software installéieren an näischt änneren.",
        de: "Die Aufgabe verlangte von unserem Team, ein Netzwerküberwachungssystem für die IT-Dienste der Schule zu planen, zu installieren, zu konfigurieren und vorzustellen. Gute Überwachung findet ein Problem, bevor ein Nutzer es meldet. Auf den Servern der Schule durften wir nur lesen. Wir konnten dort keine Software installieren und nichts ändern.",
        fr: "Le sujet demandait à notre équipe de planifier, installer, configurer et présenter un système de supervision réseau pour les services informatiques de l’école. Une bonne supervision trouve un problème avant qu’un utilisateur ne le signale. Sur les serveurs de l’école, nous pouvions seulement lire. Nous ne pouvions ni y installer de logiciel ni les modifier."
    },
    "project.network-monitoring.role.title": {
        en: "What I did",
        pt: "O que eu fiz",
        lu: "Wat ech gemaach hunn",
        de: "Was ich gemacht habe",
        fr: "Ce que j’ai fait"
    },
    "project.network-monitoring.role": {
        en: "We split the work into two halves. Eric built the running system: the virtual machines, the Docker Compose stack, the exporters, the alert rules, the dashboard and the incident tests. I picked the tools and got the teacher’s approval. I drew the network plan and the architecture diagram, merged our chapters into one report and made the slides.",
        pt: "Dividimos o trabalho em duas metades. O Eric construiu o sistema em funcionamento: as máquinas virtuais, a stack Docker Compose, os exporters, as regras de alerta, o dashboard e os testes de incidentes. Eu escolhi as ferramentas e obtive a aprovação do professor. Desenhei o plano de rede e o diagrama de arquitetura, juntei os nossos capítulos num só relatório e fiz os diapositivos.",
        lu: "Mir hunn d’Aarbecht an zwou Hälften opgedeelt. Den Eric huet de lafende System opgebaut: déi virtuell Maschinnen, de Docker-Compose-Stack, d’Exporter, d’Alarmreegelen, den Dashboard an d’Incident-Tester. Ech hunn d’Tools ausgewielt an d’Zoustëmmung vum Enseignant kritt. Ech hunn den Netzwierkplang an d’Architekturdiagramm gezeechent, eis Kapitelen zu engem Rapport zesummegesat an d’Folie gemaach.",
        de: "Wir teilten die Arbeit in zwei Hälften. Eric baute das laufende System: die virtuellen Maschinen, den Docker-Compose-Stack, die Exporter, die Alarmregeln, das Dashboard und die Störungstests. Ich wählte die Werkzeuge aus und holte die Zustimmung des Lehrers ein. Ich zeichnete den Netzwerkplan und das Architekturdiagramm, fügte unsere Kapitel zu einem Bericht zusammen und erstellte die Folien.",
        fr: "Nous avons partagé le travail en deux moitiés. Eric a construit le système en service : les machines virtuelles, la stack Docker Compose, les exporters, les règles d’alerte, le tableau de bord et les tests d’incident. J’ai choisi les outils et obtenu l’accord du professeur. J’ai dessiné le plan réseau et le schéma d’architecture, réuni nos chapitres en un seul rapport et préparé les diapositives."
    },
    "project.network-monitoring.role.checks": {
        en: "Before the presentation, I checked the configuration with <code>promtool</code> and <code>amtool</code>. I ran a copy of the stack on my laptop to rehearse both live demos, and I added a dashboard group for network devices.",
        pt: "Antes da apresentação, verifiquei a configuração com <code>promtool</code> e <code>amtool</code>. Corri uma cópia da stack no meu portátil para ensaiar as duas demonstrações ao vivo e acrescentei ao dashboard um grupo para os equipamentos de rede.",
        lu: "Virun der Presentatioun hunn ech d’Konfiguratioun mat <code>promtool</code> an <code>amtool</code> iwwerpréift. Ech hunn eng Kopie vum Stack op mengem Laptop lafe gelooss, fir déi zwou Live-Demoen ze proben, an ech hunn um Dashboard e Grupp fir Netzwierkgeräter derbäigesat.",
        de: "Vor der Präsentation prüfte ich die Konfiguration mit <code>promtool</code> und <code>amtool</code>. Ich ließ eine Kopie des Stacks auf meinem Laptop laufen, um beide Live-Demos zu proben, und ergänzte das Dashboard um eine Gruppe für Netzwerkgeräte.",
        fr: "Avant la présentation, j’ai vérifié la configuration avec <code>promtool</code> et <code>amtool</code>. J’ai lancé une copie de la stack sur mon ordinateur portable pour répéter les deux démonstrations en direct, et j’ai ajouté au tableau de bord un groupe pour les équipements réseau."
    },
    "project.network-monitoring.result.title": {
        en: "Four failures, four alerts",
        pt: "Quatro falhas, quatro alertas",
        lu: "Véier Feeler, véier Alarmer",
        de: "Vier Störungen, vier Alarme",
        fr: "Quatre pannes, quatre alertes"
    },
    "project.network-monitoring.result": {
        en: "Prometheus checks 14 targets every minute, and all 14 were up after the deployment. We caused four failures on our own demo machine. Each failure raised the expected alert in the expected time, and each alert cleared after the fix. When someone deleted our demo machine, we rebuilt it from our own installation guide in about 30 minutes.",
        pt: "O Prometheus verifica 14 alvos a cada minuto, e os 14 estavam ativos após a instalação. Provocámos quatro falhas na nossa própria máquina de demonstração. Cada falha gerou o alerta esperado no tempo esperado, e cada alerta desapareceu após a correção. Quando alguém apagou a nossa máquina de demonstração, reconstruímo-la com o nosso próprio guia de instalação em cerca de 30 minutos.",
        lu: "Prometheus kontrolléiert all Minutt 14 Ziler, an no der Installatioun waren all 14 erreechbar. Mir hunn op eiser eegener Demo-Maschinn véier Feeler provozéiert. All Feeler huet de virgesinnen Alarm an der virgesinner Zäit ausgeléist, an all Alarm ass no der Korrektur nees verschwonnen. Wéi een eis Demo-Maschinn geläscht huet, hu mir se mat eisem eegenen Installatiounsguide an ongeféier 30 Minutten nei opgebaut.",
        de: "Prometheus prüft jede Minute 14 Ziele, und nach der Bereitstellung waren alle 14 erreichbar. Wir verursachten vier Störungen auf unserer eigenen Demo-Maschine. Jede Störung löste den erwarteten Alarm in der erwarteten Zeit aus, und jeder Alarm verschwand nach der Behebung. Als jemand unsere Demo-Maschine löschte, bauten wir sie mit unserer eigenen Installationsanleitung in etwa 30 Minuten neu auf.",
        fr: "Prometheus vérifie 14 cibles chaque minute, et les 14 étaient actives après le déploiement. Nous avons provoqué quatre pannes sur notre propre machine de démonstration. Chaque panne a déclenché l’alerte attendue dans le délai attendu, et chaque alerte a disparu après la correction. Quand quelqu’un a supprimé notre machine de démonstration, nous l’avons reconstruite avec notre propre guide d’installation en 30 minutes environ."
    },
    "project.network-monitoring.image1": {
        en: "The Status overview dashboard on 10 December 2026. The long red bars belong to the deleted demo machine. The short red gap is test T1 on the rebuilt machine.",
        pt: "O dashboard Status overview a 10 de dezembro de 2026. As barras vermelhas longas pertencem à máquina de demonstração apagada. A pequena falha vermelha é o teste T1 na máquina reconstruída.",
        lu: "Den Dashboard Status overview den 10. Dezember 2026. Déi laang rout Balke gehéieren zu der geläschter Demo-Maschinn. Déi kuerz rout Lück ass den Test T1 op der nei opgebauter Maschinn.",
        de: "Das Dashboard Status overview am 10. Dezember 2026. Die langen roten Balken gehören zur gelöschten Demo-Maschine. Die kurze rote Lücke ist Test T1 auf der neu aufgebauten Maschine.",
        fr: "Le tableau de bord Status overview le 10 décembre 2026. Les longues barres rouges correspondent à la machine de démonstration supprimée. La courte interruption rouge est le test T1 sur la machine reconstruite."
    },

    "project.network-monitoring.arch.title": {
        en: "Two virtual machines, one Compose file",
        pt: "Duas máquinas virtuais, um ficheiro Compose",
        lu: "Zwou virtuell Maschinnen, ee Compose-Fichier",
        de: "Zwei virtuelle Maschinen, eine Compose-Datei",
        fr: "Deux machines virtuelles, un fichier Compose"
    },
    "project.network-monitoring.arch.body": {
        en: "Both virtual machines run on a Proxmox server that the school gave us. The nms machine runs the whole stack in Docker Compose. The demo machine runs nginx and node_exporter, and we break it on purpose in the tests.",
        pt: "As duas máquinas virtuais correm num servidor Proxmox que a escola nos deu. A máquina nms corre toda a stack em Docker Compose. A máquina demo corre o nginx e o node_exporter, e avariamo-la de propósito nos testes.",
        lu: "Béid virtuell Maschinne lafen op engem Proxmox-Server, deen d’Schoul eis ginn huet. D’Maschinn nms leeft de ganze Stack an Docker Compose. D’Maschinn demo leeft nginx an node_exporter, a mir maachen se an den Tester express futti.",
        de: "Beide virtuellen Maschinen laufen auf einem Proxmox-Server, den uns die Schule gegeben hat. Die Maschine nms betreibt den ganzen Stack in Docker Compose. Die Maschine demo betreibt nginx und node_exporter, und wir legen sie in den Tests absichtlich lahm.",
        fr: "Les deux machines virtuelles tournent sur un serveur Proxmox que l’école nous a donné. La machine nms exécute toute la stack dans Docker Compose. La machine demo exécute nginx et node_exporter, et nous la cassons exprès pendant les tests."
    },
    "project.network-monitoring.image2": {
        en: "The architecture diagram that I drew for the report, without the addresses. Prometheus probes the school servers read-only and scrapes both virtual machines. Alerts go to Discord.",
        pt: "O diagrama de arquitetura que desenhei para o relatório, sem os endereços. O Prometheus testa os servidores da escola só em leitura e recolhe as métricas das duas máquinas virtuais. Os alertas vão para o Discord.",
        lu: "D’Architekturdiagramm, dat ech fir de Rapport gezeechent hunn, ouni d’Adressen. Prometheus testt d’Serveure vun der Schoul just mat Lieszougrëff a sammelt d’Metrike vu béide virtuelle Maschinnen. D’Alarmer ginn op Discord.",
        de: "Das Architekturdiagramm, das ich für den Bericht gezeichnet habe, ohne die Adressen. Prometheus prüft die Schulserver nur lesend und sammelt die Metriken beider virtuellen Maschinen. Die Alarme gehen an Discord.",
        fr: "Le schéma d’architecture que j’ai dessiné pour le rapport, sans les adresses. Prometheus teste les serveurs de l’école en lecture seule et collecte les métriques des deux machines virtuelles. Les alertes partent sur Discord."
    },
    "project.network-monitoring.comp.component": {
        en: "Component",
        pt: "Componente",
        lu: "Komponent",
        de: "Komponente",
        fr: "Composant"
    },
    "project.network-monitoring.comp.role": {
        en: "What it does",
        pt: "O que faz",
        lu: "Wat et mécht",
        de: "Aufgabe",
        fr: "Rôle"
    },
    "project.network-monitoring.comp.where": {
        en: "Runs on",
        pt: "Corre em",
        lu: "Leeft op",
        de: "Läuft auf",
        fr: "Tourne sur"
    },
    "project.network-monitoring.comp.prometheus": {
        en: "Pulls metrics every minute, stores them and checks the alert rules",
        pt: "Recolhe métricas a cada minuto, guarda-as e verifica as regras de alerta",
        lu: "Hëlt all Minutt Metriken of, späichert se a kontrolléiert d’Alarmreegelen",
        de: "Holt jede Minute Metriken ab, speichert sie und prüft die Alarmregeln",
        fr: "Collecte les métriques chaque minute, les stocke et vérifie les règles d’alerte"
    },
    "project.network-monitoring.comp.blackbox": {
        en: "Tests ping, open ports and web pages from the outside",
        pt: "Testa ping, portas abertas e páginas web a partir do exterior",
        lu: "Testt Ping, oppe Ports a Websäite vu baussen",
        de: "Prüft Ping, offene Ports und Webseiten von außen",
        fr: "Teste le ping, les ports ouverts et les pages web depuis l’extérieur"
    },
    "project.network-monitoring.comp.snmp": {
        en: "Reads the interface traffic of network devices",
        pt: "Lê o tráfego das interfaces dos equipamentos de rede",
        lu: "Liest den Traffic vun den Interfacë vun Netzwierkgeräter",
        de: "Liest den Schnittstellenverkehr von Netzwerkgeräten",
        fr: "Lit le trafic des interfaces des équipements réseau"
    },
    "project.network-monitoring.comp.node": {
        en: "Reports CPU, memory, disk and network of a Linux machine",
        pt: "Indica CPU, memória, disco e rede de uma máquina Linux",
        lu: "Mellt CPU, Memoire, Disk an Netzwierk vun enger Linux-Maschinn",
        de: "Meldet CPU, Arbeitsspeicher, Festplatte und Netzwerk eines Linux-Rechners",
        fr: "Indique le CPU, la mémoire, le disque et le réseau d’une machine Linux"
    },
    "project.network-monitoring.comp.alertmanager": {
        en: "Groups the alerts and sends them to Discord",
        pt: "Agrupa os alertas e envia-os para o Discord",
        lu: "Gruppéiert d’Alarmer a schéckt se op Discord",
        de: "Gruppiert die Alarme und sendet sie an Discord",
        fr: "Regroupe les alertes et les envoie sur Discord"
    },
    "project.network-monitoring.comp.grafana": {
        en: "Shows dashboards that query Prometheus",
        pt: "Mostra dashboards que consultam o Prometheus",
        lu: "Weist Dashboards, déi Prometheus ofroen",
        de: "Zeigt Dashboards, die Prometheus abfragen",
        fr: "Affiche des tableaux de bord qui interrogent Prometheus"
    },
    "project.network-monitoring.where.docker": {
        en: "nms, in Docker",
        pt: "nms, em Docker",
        lu: "nms, an Docker",
        de: "nms, in Docker",
        fr: "nms, dans Docker"
    },
    "project.network-monitoring.where.both": {
        en: "nms and demo, as a system package",
        pt: "nms e demo, como pacote do sistema",
        lu: "nms an demo, als Systempak",
        de: "nms und demo, als Systempaket",
        fr: "nms et demo, en paquet système"
    },
    "project.network-monitoring.arch.versions": {
        en: "The image versions are fixed: Prometheus <code>v3.1.0</code>, Alertmanager <code>v0.28.0</code>, Grafana <code>11.4.0</code>, blackbox exporter <code>v0.25.0</code> and SNMP exporter <code>v0.26.0</code>.",
        pt: "As versões das imagens são fixas: Prometheus <code>v3.1.0</code>, Alertmanager <code>v0.28.0</code>, Grafana <code>11.4.0</code>, blackbox exporter <code>v0.25.0</code> e SNMP exporter <code>v0.26.0</code>.",
        lu: "D’Versioune vun den Images si fix: Prometheus <code>v3.1.0</code>, Alertmanager <code>v0.28.0</code>, Grafana <code>11.4.0</code>, blackbox exporter <code>v0.25.0</code> an SNMP exporter <code>v0.26.0</code>.",
        de: "Die Image-Versionen sind fest vorgegeben: Prometheus <code>v3.1.0</code>, Alertmanager <code>v0.28.0</code>, Grafana <code>11.4.0</code>, blackbox exporter <code>v0.25.0</code> und SNMP exporter <code>v0.26.0</code>.",
        fr: "Les versions des images sont fixées : Prometheus <code>v3.1.0</code>, Alertmanager <code>v0.28.0</code>, Grafana <code>11.4.0</code>, blackbox exporter <code>v0.25.0</code> et SNMP exporter <code>v0.26.0</code>."
    },

    "project.network-monitoring.plan.title": {
        en: "What we monitor",
        pt: "O que monitorizamos",
        lu: "Wat mir iwwerwaachen",
        de: "Was wir überwachen",
        fr: "Ce que nous supervisons"
    },
    "project.network-monitoring.plan.body": {
        en: "We monitor the two school services that the brief names: the website and the mail server. We also monitor the health of our own two machines.",
        pt: "Monitorizamos os dois serviços da escola que o enunciado indica: o site e o servidor de correio. Também monitorizamos o estado das nossas duas máquinas.",
        lu: "Mir iwwerwaachen déi zwee Servicer vun der Schoul, déi d’Aufgab nennt: d’Websäit an de Mailserver. Mir iwwerwaachen och den Zoustand vun eisen zwou eegene Maschinnen.",
        de: "Wir überwachen die zwei Schuldienste, die die Aufgabe nennt: die Website und den Mailserver. Außerdem überwachen wir den Zustand unserer zwei eigenen Maschinen.",
        fr: "Nous supervisons les deux services de l’école cités dans le sujet : le site web et le serveur de messagerie. Nous supervisons aussi l’état de nos deux machines."
    },
    "project.network-monitoring.plan.service": {
        en: "Service",
        pt: "Serviço",
        lu: "Service",
        de: "Dienst",
        fr: "Service"
    },
    "project.network-monitoring.plan.checks": {
        en: "Checks",
        pt: "Verificações",
        lu: "Kontrollen",
        de: "Prüfungen",
        fr: "Contrôles"
    },
    "project.network-monitoring.plan.website": {
        en: "School website",
        pt: "Site da escola",
        lu: "Websäit vun der Schoul",
        de: "Website der Schule",
        fr: "Site web de l’école"
    },
    "project.network-monitoring.plan.website.checks": {
        en: "Ping, TCP ports 80 and 443, web page (HTTP 2xx), SNMP traffic",
        pt: "Ping, portas TCP 80 e 443, página web (HTTP 2xx), tráfego SNMP",
        lu: "Ping, TCP-Ports 80 an 443, Websäit (HTTP 2xx), SNMP-Traffic",
        de: "Ping, TCP-Ports 80 und 443, Webseite (HTTP 2xx), SNMP-Verkehr",
        fr: "Ping, ports TCP 80 et 443, page web (HTTP 2xx), trafic SNMP"
    },
    "project.network-monitoring.plan.mail": {
        en: "Mail server",
        pt: "Servidor de correio",
        lu: "Mailserver",
        de: "Mailserver",
        fr: "Serveur de messagerie"
    },
    "project.network-monitoring.plan.mail.checks": {
        en: "Ping, SMTP port 25, IMAPS port 993",
        pt: "Ping, porta SMTP 25, porta IMAPS 993",
        lu: "Ping, SMTP-Port 25, IMAPS-Port 993",
        de: "Ping, SMTP-Port 25, IMAPS-Port 993",
        fr: "Ping, port SMTP 25, port IMAPS 993"
    },
    "project.network-monitoring.plan.demo": {
        en: "Demo web service",
        pt: "Serviço web de demonstração",
        lu: "Demo-Webservice",
        de: "Demo-Webdienst",
        fr: "Service web de démonstration"
    },
    "project.network-monitoring.plan.demo.checks": {
        en: "Ping, web page, CPU, memory, disk, traffic",
        pt: "Ping, página web, CPU, memória, disco, tráfego",
        lu: "Ping, Websäit, CPU, Memoire, Disk, Traffic",
        de: "Ping, Webseite, CPU, Arbeitsspeicher, Festplatte, Verkehr",
        fr: "Ping, page web, CPU, mémoire, disque, trafic"
    },
    "project.network-monitoring.plan.nms": {
        en: "Monitoring server",
        pt: "Servidor de monitorização",
        lu: "Monitoring-Server",
        de: "Überwachungsserver",
        fr: "Serveur de supervision"
    },
    "project.network-monitoring.plan.nms.checks": {
        en: "Prometheus and Alertmanager up, CPU, memory, disk, traffic",
        pt: "Prometheus e Alertmanager ativos, CPU, memória, disco, tráfego",
        lu: "Prometheus an Alertmanager erreechbar, CPU, Memoire, Disk, Traffic",
        de: "Prometheus und Alertmanager erreichbar, CPU, Arbeitsspeicher, Festplatte, Verkehr",
        fr: "Prometheus et Alertmanager actifs, CPU, mémoire, disque, trafic"
    },
    "project.network-monitoring.plan.scope": {
        en: "We first planned more checks. The printers did not answer from our network, and the mail server did not answer SNMP. We left them out and wrote down why.",
        pt: "Começámos por planear mais verificações. As impressoras não respondiam a partir da nossa rede, e o servidor de correio não respondia ao SNMP. Deixámo-las de fora e registámos o motivo.",
        lu: "Am Ufank hu mir méi Kontrollen ageplangt. D’Drécker hunn aus eisem Netzwierk net geäntwert, an de Mailserver huet net op SNMP geäntwert. Mir hunn se ewechgelooss an opgeschriwwen, firwat.",
        de: "Zuerst planten wir mehr Prüfungen. Die Drucker antworteten aus unserem Netz nicht, und der Mailserver antwortete nicht auf SNMP. Wir ließen sie weg und hielten den Grund fest.",
        fr: "Au départ, nous avions prévu plus de contrôles. Les imprimantes ne répondaient pas depuis notre réseau, et le serveur de messagerie ne répondait pas en SNMP. Nous les avons retirés et avons noté pourquoi."
    },

    "project.network-monitoring.decisions.title": {
        en: "Key decisions",
        pt: "Decisões principais",
        lu: "Wichteg Decisiounen",
        de: "Wichtige Entscheidungen",
        fr: "Décisions clés"
    },
    "project.network-monitoring.decisions.poll": {
        en: "<strong>Poll every minute.</strong> The course suggests 5 minutes for CPU and memory and 15 minutes for disk. Prometheus marks a series as stale after 5 minutes without a sample, so the graphs get gaps. We poll everything every minute and put the longer window in the <code>for:</code> time of each rule.",
        pt: "<strong>Recolher a cada minuto.</strong> O curso sugere 5 minutos para CPU e memória e 15 minutos para o disco. O Prometheus marca uma série como obsoleta após 5 minutos sem amostra, e os gráficos ficam com falhas. Recolhemos tudo a cada minuto e pomos a janela mais longa no tempo <code>for:</code> de cada regra.",
        lu: "<strong>All Minutt ofroen.</strong> De Cours schléit 5 Minutte fir CPU a Memoire a 15 Minutte fir den Disk vir. Prometheus markéiert eng Serie no 5 Minutten ouni Wäert als vereelst, an d’Grafike kréie Lücken. Mir froen alles all Minutt of a setzen déi méi laang Zäitfënster an d’<code>for:</code>-Zäit vun all Reegel.",
        de: "<strong>Jede Minute abfragen.</strong> Der Kurs empfiehlt 5 Minuten für CPU und Arbeitsspeicher und 15 Minuten für die Festplatte. Prometheus markiert eine Reihe nach 5 Minuten ohne Messwert als veraltet, und die Graphen bekommen Lücken. Wir fragen alles jede Minute ab und legen das längere Zeitfenster in die <code>for:</code>-Zeit jeder Regel.",
        fr: "<strong>Interroger chaque minute.</strong> Le cours propose 5 minutes pour le CPU et la mémoire et 15 minutes pour le disque. Prometheus marque une série comme périmée après 5 minutes sans mesure, et les graphiques ont des trous. Nous interrogeons tout chaque minute et plaçons la fenêtre plus longue dans la durée <code>for:</code> de chaque règle."
    },
    "project.network-monitoring.decisions.exporters": {
        en: "<strong>Exporters on school servers, not agents.</strong> We may not install software on the school servers. The blackbox and SNMP exporters test them from the outside. node_exporter runs only on our own machines.",
        pt: "<strong>Exporters nos servidores da escola, não agentes.</strong> Não podemos instalar software nos servidores da escola. Os exporters blackbox e SNMP testam-nos a partir do exterior. O node_exporter corre apenas nas nossas próprias máquinas.",
        lu: "<strong>Exporter op de Serveure vun der Schoul, keng Agenten.</strong> Mir däerfen op de Serveure vun der Schoul keng Software installéieren. D’Blackbox- an SNMP-Exporter teste se vu baussen. node_exporter leeft just op eisen eegene Maschinnen.",
        de: "<strong>Exporter für die Schulserver, keine Agenten.</strong> Wir dürfen auf den Schulservern keine Software installieren. Die Blackbox- und SNMP-Exporter prüfen sie von außen. node_exporter läuft nur auf unseren eigenen Maschinen.",
        fr: "<strong>Des exporters pour les serveurs de l’école, pas d’agents.</strong> Nous ne pouvons pas installer de logiciel sur les serveurs de l’école. Les exporters blackbox et SNMP les testent depuis l’extérieur. node_exporter tourne seulement sur nos propres machines."
    },
    "project.network-monitoring.decisions.code": {
        en: "<strong>Configuration as code.</strong> Targets, rules, dashboards and alert routing are text files in Git. Another group can rebuild the same setup from the files and our guide.",
        pt: "<strong>Configuração como código.</strong> Alvos, regras, dashboards e encaminhamento de alertas são ficheiros de texto no Git. Outro grupo pode reconstruir a mesma instalação com os ficheiros e o nosso guia.",
        lu: "<strong>Konfiguratioun als Code.</strong> Ziler, Reegelen, Dashboards an d’Weiderleedung vun den Alarmer sinn Textfichieren an Git. Eng aner Grupp kann déiselwecht Installatioun mat de Fichieren an eisem Guide nei opbauen.",
        de: "<strong>Konfiguration als Code.</strong> Ziele, Regeln, Dashboards und die Alarmweiterleitung sind Textdateien in Git. Eine andere Gruppe kann dieselbe Umgebung mit den Dateien und unserer Anleitung neu aufbauen.",
        fr: "<strong>La configuration comme du code.</strong> Les cibles, les règles, les tableaux de bord et le routage des alertes sont des fichiers texte dans Git. Un autre groupe peut reconstruire la même installation avec les fichiers et notre guide."
    },
    "project.network-monitoring.decisions.secrets": {
        en: "<strong>Secrets in separate files.</strong> The exporters and Alertmanager do not read environment variables in their configuration. The Grafana password, the SNMP community and the Discord webhook are in three files that Git ignores.",
        pt: "<strong>Segredos em ficheiros separados.</strong> Os exporters e o Alertmanager não leem variáveis de ambiente na sua configuração. A palavra-passe do Grafana, a community SNMP e o webhook do Discord estão em três ficheiros que o Git ignora.",
        lu: "<strong>Geheimnisser a separate Fichieren.</strong> D’Exporter an den Alertmanager liesen an hirer Konfiguratioun keng Ëmfeldvariabelen. D’Passwuert vu Grafana, d’SNMP-Community an de Discord-Webhook sinn an dräi Fichieren, déi Git ignoréiert.",
        de: "<strong>Geheimnisse in eigenen Dateien.</strong> Die Exporter und Alertmanager lesen in ihrer Konfiguration keine Umgebungsvariablen. Das Grafana-Passwort, die SNMP-Community und der Discord-Webhook liegen in drei Dateien, die Git ignoriert.",
        fr: "<strong>Des secrets dans des fichiers séparés.</strong> Les exporters et Alertmanager ne lisent pas les variables d’environnement dans leur configuration. Le mot de passe Grafana, la communauté SNMP et le webhook Discord sont dans trois fichiers que Git ignore."
    },
    "project.network-monitoring.decisions.add.title": {
        en: "Add a host without a restart",
        pt: "Acrescentar um host sem reiniciar",
        lu: "En Host derbäisetzen ouni Neistart",
        de: "Einen Host ohne Neustart hinzufügen",
        fr: "Ajouter un hôte sans redémarrage"
    },
    "project.network-monitoring.decisions.add": {
        en: "A new host is one entry in a target file. Prometheus reads the file again without a restart, and the <code>ProbeFailed</code> rule covers the new host at once. We prepared this step with the school gateway as the first live demo.",
        pt: "Um novo host é uma entrada num ficheiro de alvos. O Prometheus volta a ler o ficheiro sem reiniciar, e a regra <code>ProbeFailed</code> cobre logo o novo host. Preparámos este passo com o gateway da escola como primeira demonstração ao vivo.",
        lu: "En neie Host ass eng Entrée an engem Zil-Fichier. Prometheus liest de Fichier ouni Neistart nees an, an d’Reegel <code>ProbeFailed</code> deckt den neie Host direkt of. Mir hunn dëse Schrëtt mat der Gateway vun der Schoul als éischt Live-Demo virbereet.",
        de: "Ein neuer Host ist ein Eintrag in einer Zieldatei. Prometheus liest die Datei ohne Neustart neu ein, und die Regel <code>ProbeFailed</code> deckt den neuen Host sofort ab. Diesen Schritt bereiteten wir mit dem Gateway der Schule als erste Live-Demo vor.",
        fr: "Un nouvel hôte est une entrée dans un fichier de cibles. Prometheus relit le fichier sans redémarrage, et la règle <code>ProbeFailed</code> couvre tout de suite le nouvel hôte. Nous avons préparé cette étape avec la passerelle de l’école comme première démonstration en direct."
    },

    "project.network-monitoring.alerts.title": {
        en: "Alert rules and notifications",
        pt: "Regras de alerta e notificações",
        lu: "Alarmreegelen a Notifikatiounen",
        de: "Alarmregeln und Benachrichtigungen",
        fr: "Règles d’alerte et notifications"
    },
    "project.network-monitoring.alerts.body": {
        en: "Prometheus checks 8 alert rules every 30 seconds. Two levels, warning and critical, show how serious a problem is.",
        pt: "O Prometheus verifica 8 regras de alerta a cada 30 segundos. Dois níveis, aviso e crítico, mostram a gravidade de um problema.",
        lu: "Prometheus kontrolléiert all 30 Sekonnen 8 Alarmreegelen. Zwee Niveauen, Warnung a kritesch, weisen, wéi eescht e Problem ass.",
        de: "Prometheus prüft alle 30 Sekunden 8 Alarmregeln. Zwei Stufen, Warnung und kritisch, zeigen, wie ernst ein Problem ist.",
        fr: "Prometheus vérifie 8 règles d’alerte toutes les 30 secondes. Deux niveaux, avertissement et critique, montrent la gravité d’un problème."
    },
    "project.network-monitoring.alerts.alert": {
        en: "Alert",
        pt: "Alerta",
        lu: "Alarm",
        de: "Alarm",
        fr: "Alerte"
    },
    "project.network-monitoring.alerts.warning": {
        en: "Warning",
        pt: "Aviso",
        lu: "Warnung",
        de: "Warnung",
        fr: "Avertissement"
    },
    "project.network-monitoring.alerts.critical": {
        en: "Critical",
        pt: "Crítico",
        lu: "Kritesch",
        de: "Kritisch",
        fr: "Critique"
    },
    "project.network-monitoring.alerts.down": {
        en: "Host or service down",
        pt: "Host ou serviço em baixo",
        lu: "Host oder Service ausgefall",
        de: "Host oder Dienst ausgefallen",
        fr: "Hôte ou service hors service"
    },
    "project.network-monitoring.alerts.none": {
        en: "None",
        pt: "Nenhum",
        lu: "Keen",
        de: "Keine",
        fr: "Aucun"
    },
    "project.network-monitoring.alerts.down.critical": {
        en: "Down for more than 1 min",
        pt: "Em baixo há mais de 1 min",
        lu: "Méi wéi 1 min ausgefall",
        de: "Länger als 1 min ausgefallen",
        fr: "Hors service depuis plus de 1 min"
    },
    "project.network-monitoring.alerts.memory": {
        en: "Memory",
        pt: "Memória",
        lu: "Memoire",
        de: "Arbeitsspeicher",
        fr: "Mémoire"
    },
    "project.network-monitoring.alerts.disk": {
        en: "Disk",
        pt: "Disco",
        lu: "Disk",
        de: "Festplatte",
        fr: "Disque"
    },
    "project.network-monitoring.alerts.discord": {
        en: "Alertmanager groups the alerts by name and host and sends them to the Discord channel <code>#alerts</code>. When the problem ends, it sends a resolved message. A test on 12 November 2026 delivered both messages.",
        pt: "O Alertmanager agrupa os alertas por nome e host e envia-os para o canal do Discord <code>#alerts</code>. Quando o problema termina, envia uma mensagem de resolução. Um teste a 12 de novembro de 2026 entregou as duas mensagens.",
        lu: "Den Alertmanager gruppéiert d’Alarmer no Numm an Host a schéckt se an den Discord-Kanal <code>#alerts</code>. Wann de Problem eriwwer ass, schéckt en e Message, datt e geléist ass. En Test den 12. November 2026 huet béid Messagen zougestallt.",
        de: "Alertmanager gruppiert die Alarme nach Name und Host und sendet sie an den Discord-Kanal <code>#alerts</code>. Wenn das Problem vorbei ist, sendet er eine Entwarnung. Ein Test am 12. November 2026 stellte beide Nachrichten zu.",
        fr: "Alertmanager regroupe les alertes par nom et par hôte et les envoie sur le canal Discord <code>#alerts</code>. Quand le problème se termine, il envoie un message de résolution. Un test du 12 novembre 2026 a livré les deux messages."
    },

    "project.network-monitoring.dashboard.title": {
        en: "The Status overview dashboard",
        pt: "O dashboard Status overview",
        lu: "Den Dashboard Status overview",
        de: "Das Dashboard Status overview",
        fr: "Le tableau de bord Status overview"
    },
    "project.network-monitoring.dashboard.body": {
        en: "Grafana loads the data source and our dashboard from files when it starts. The dashboard goes from general to specific: summary numbers first, then the state of each group over time, then the resources of our machines and the network traffic.",
        pt: "O Grafana carrega a fonte de dados e o nosso dashboard a partir de ficheiros quando arranca. O dashboard vai do geral para o específico: primeiro os números de resumo, depois o estado de cada grupo ao longo do tempo e, por fim, os recursos das nossas máquinas e o tráfego de rede.",
        lu: "Grafana lued d’Datequell an eisen Dashboard beim Start aus Fichieren. Den Dashboard geet vum Allgemengen zum Detail: fir d’éischt Resumészuelen, dann den Zoustand vun all Grupp iwwer d’Zäit, dann d’Ressourcë vun eise Maschinnen an den Netzwierk-Traffic.",
        de: "Grafana lädt die Datenquelle und unser Dashboard beim Start aus Dateien. Das Dashboard geht vom Allgemeinen zum Besonderen: zuerst Kennzahlen, dann der Zustand jeder Gruppe im Zeitverlauf, dann die Ressourcen unserer Maschinen und der Netzwerkverkehr.",
        fr: "Grafana charge la source de données et notre tableau de bord depuis des fichiers au démarrage. Le tableau de bord va du général au particulier : d’abord des chiffres de synthèse, puis l’état de chaque groupe dans le temps, puis les ressources de nos machines et le trafic réseau."
    },
    "project.network-monitoring.dashboard.mine": {
        en: "In my rehearsal, the new gateway target appeared in no group of the dashboard. I added a fourth group, Network devices, and tested it on my local copy.",
        pt: "No meu ensaio, o novo alvo do gateway não aparecia em nenhum grupo do dashboard. Acrescentei um quarto grupo, Network devices, e testei-o na minha cópia local.",
        lu: "Bei menger Prouf ass dat neit Gateway-Zil a kenger Grupp vum Dashboard opgetaucht. Ech hunn eng véiert Grupp, Network devices, derbäigesat an se op menger lokaler Kopie getest.",
        de: "Bei meiner Probe erschien das neue Gateway-Ziel in keiner Gruppe des Dashboards. Ich fügte eine vierte Gruppe hinzu, Network devices, und testete sie auf meiner lokalen Kopie.",
        fr: "Pendant ma répétition, la nouvelle cible de la passerelle n’apparaissait dans aucun groupe du tableau de bord. J’ai ajouté un quatrième groupe, Network devices, et je l’ai testé sur ma copie locale."
    },

    "project.network-monitoring.tests.title": {
        en: "How we tested it",
        pt: "Como o testámos",
        lu: "Wéi mir et getest hunn",
        de: "So haben wir es getestet",
        fr: "Comment nous l’avons testé"
    },
    "project.network-monitoring.tests.body": {
        en: "We caused every failure on our own demo machine, never on a school server. During each test, we read the alert state every 10 seconds. The table gives the times from the start of the failure and from the start of the fix.",
        pt: "Provocámos todas as falhas na nossa própria máquina de demonstração, nunca num servidor da escola. Durante cada teste, lemos o estado dos alertas a cada 10 segundos. A tabela mostra os tempos desde o início da falha e desde o início da correção.",
        lu: "Mir hunn all Feeler op eiser eegener Demo-Maschinn provozéiert, ni op engem Server vun der Schoul. Wärend all Test hu mir all 10 Sekonnen den Zoustand vun den Alarmer ofgelies. D’Tabell weist d’Zäite vum Ufank vum Feeler a vum Ufank vun der Korrektur un.",
        de: "Wir verursachten jede Störung auf unserer eigenen Demo-Maschine, nie auf einem Schulserver. Während jedes Tests lasen wir den Alarmzustand alle 10 Sekunden ab. Die Tabelle zeigt die Zeiten ab Beginn der Störung und ab Beginn der Behebung.",
        fr: "Nous avons provoqué chaque panne sur notre propre machine de démonstration, jamais sur un serveur de l’école. Pendant chaque test, nous avons relevé l’état des alertes toutes les 10 secondes. Le tableau donne les temps depuis le début de la panne et depuis le début de la correction."
    },
    "project.network-monitoring.tests.test": {
        en: "Test",
        pt: "Teste",
        lu: "Test",
        de: "Test",
        fr: "Test"
    },
    "project.network-monitoring.tests.t1": {
        en: "T1: web service stopped",
        pt: "T1: serviço web parado",
        lu: "T1: Webservice gestoppt",
        de: "T1: Webdienst gestoppt",
        fr: "T1 : service web arrêté"
    },
    "project.network-monitoring.tests.t2": {
        en: "T2: disk filled to 95 %",
        pt: "T2: disco cheio a 95 %",
        lu: "T2: Disk zu 95 % gefëllt",
        de: "T2: Festplatte zu 95 % gefüllt",
        fr: "T2 : disque rempli à 95 %"
    },
    "project.network-monitoring.tests.t3": {
        en: "T3: CPU at 100 %",
        pt: "T3: CPU a 100 %",
        lu: "T3: CPU op 100 %",
        de: "T3: CPU bei 100 %",
        fr: "T3 : CPU à 100 %"
    },
    "project.network-monitoring.tests.t4": {
        en: "T4: network cable pulled",
        pt: "T4: cabo de rede desligado",
        lu: "T4: Netzwierkkabel gezunn",
        de: "T4: Netzwerkkabel gezogen",
        fr: "T4 : câble réseau débranché"
    },
    "project.network-monitoring.tests.detect": {
        en: "The detection time has three parts: up to 1 minute until the next poll, the <code>for:</code> time of the rule, and up to 30 seconds until the next rule check. The CPU alert is the slowest, because its rule averages the load over 2 minutes first.",
        pt: "O tempo de deteção tem três partes: até 1 minuto até à recolha seguinte, o tempo <code>for:</code> da regra e até 30 segundos até à verificação seguinte das regras. O alerta de CPU é o mais lento, porque a sua regra calcula primeiro a média da carga em 2 minutos.",
        lu: "D’Detektiounszäit huet dräi Deeler: bis zu 1 Minutt bis zur nächster Ofro, d’<code>for:</code>-Zäit vun der Reegel, a bis zu 30 Sekonne bis zur nächster Kontroll vun de Reegelen. Den CPU-Alarm ass am luesten, well seng Reegel fir d’éischt den Duerchschnëtt vun der Laascht iwwer 2 Minutte rechent.",
        de: "Die Erkennungszeit hat drei Teile: bis zu 1 Minute bis zur nächsten Abfrage, die <code>for:</code>-Zeit der Regel und bis zu 30 Sekunden bis zur nächsten Regelprüfung. Der CPU-Alarm ist am langsamsten, weil seine Regel die Last zuerst über 2 Minuten mittelt.",
        fr: "Le temps de détection a trois parties : jusqu’à 1 minute avant la prochaine interrogation, la durée <code>for:</code> de la règle, et jusqu’à 30 secondes avant la prochaine vérification des règles. L’alerte CPU est la plus lente, car sa règle calcule d’abord la moyenne de la charge sur 2 minutes."
    },
    "project.network-monitoring.tests.learn": {
        en: "T1 and T4 show the difference between a service and a host. When nginx stopped, only the web page check failed. When the cable was pulled, every check of the machine failed together.",
        pt: "O T1 e o T4 mostram a diferença entre um serviço e um host. Quando o nginx parou, só falhou a verificação da página web. Quando o cabo foi desligado, todas as verificações da máquina falharam ao mesmo tempo.",
        lu: "T1 an T4 weisen den Ënnerscheed tëscht engem Service an engem Host. Wéi nginx gestoppt war, ass just d’Kontroll vun der Websäit feelgeschloen. Wéi de Kabel gezu war, sinn all Kontrolle vun der Maschinn zesumme feelgeschloen.",
        de: "T1 und T4 zeigen den Unterschied zwischen einem Dienst und einem Host. Als nginx stoppte, schlug nur die Prüfung der Webseite fehl. Als das Kabel gezogen war, schlugen alle Prüfungen der Maschine gleichzeitig fehl.",
        fr: "T1 et T4 montrent la différence entre un service et un hôte. Quand nginx s’est arrêté, seul le contrôle de la page web a échoué. Quand le câble a été débranché, tous les contrôles de la machine ont échoué ensemble."
    },
    "project.network-monitoring.image3": {
        en: "The Prometheus alerts page during the repeat of T1 on 10 December 2026. ProbeFailed is firing.",
        pt: "A página de alertas do Prometheus durante a repetição do T1 a 10 de dezembro de 2026. O ProbeFailed está ativo.",
        lu: "D’Alarmsäit vu Prometheus wärend der Widderhuelung vum T1 den 10. Dezember 2026. ProbeFailed ass ausgeléist.",
        de: "Die Alarmseite von Prometheus bei der Wiederholung von T1 am 10. Dezember 2026. ProbeFailed ist ausgelöst.",
        fr: "La page des alertes de Prometheus pendant la répétition de T1 le 10 décembre 2026. ProbeFailed est déclenchée."
    },

    "project.network-monitoring.issues.title": {
        en: "Problems we solved",
        pt: "Problemas que resolvemos",
        lu: "Problemer, déi mir geléist hunn",
        de: "Probleme, die wir gelöst haben",
        fr: "Problèmes que nous avons résolus"
    },
    "project.network-monitoring.issues.disk.title": {
        en: "The disk test filled the disk to 100 %",
        pt: "O teste do disco encheu o disco a 100 %",
        lu: "Den Disk-Test huet den Disk op 100 % gefëllt",
        de: "Der Festplattentest füllte die Festplatte zu 100 %",
        fr: "Le test du disque a rempli le disque à 100 %"
    },
    "project.network-monitoring.issues.disk": {
        en: "The first disk script calculated from the total size. But ext4 keeps 5 % of the disk for root, so the disk filled up completely. The script now calculates from the free space.",
        pt: "O primeiro script do disco calculava a partir do tamanho total. Mas o ext4 reserva 5 % do disco para o root, e o disco ficou completamente cheio. Agora o script calcula a partir do espaço livre.",
        lu: "Den éischte Skript fir den Disk huet vun der Gesamtgréisst aus gerechent. Mee ext4 reservéiert 5 % vum Disk fir root, dofir war den Disk komplett voll. Elo rechent de Skript vun der fräier Plaz aus.",
        de: "Das erste Festplattenskript rechnete mit der Gesamtgröße. Aber ext4 reserviert 5 % der Festplatte für root, also lief die Festplatte ganz voll. Jetzt rechnet das Skript mit dem freien Speicher.",
        fr: "Le premier script du disque calculait à partir de la taille totale. Mais ext4 réserve 5 % du disque à root, et le disque s’est rempli complètement. Le script calcule maintenant à partir de l’espace libre."
    },
    "project.network-monitoring.issues.overlap.title": {
        en: "Two people tested at the same time",
        pt: "Duas pessoas testaram ao mesmo tempo",
        lu: "Zwou Persoune hu gläichzäiteg getest",
        de: "Zwei Personen testeten gleichzeitig",
        fr: "Deux personnes testaient en même temps"
    },
    "project.network-monitoring.issues.overlap": {
        en: "In our first runs, another person ran the same scripts on the demo machine. Alerts were already firing when our test started, so the times were wrong. We repeated the tests on an idle machine. Now only one person tests at a time, and the alerts page must be empty first.",
        pt: "Nas primeiras execuções, outra pessoa correu os mesmos scripts na máquina de demonstração. Já havia alertas ativos quando o nosso teste começou, por isso os tempos estavam errados. Repetimos os testes numa máquina sem carga. Agora só uma pessoa testa de cada vez, e a página de alertas tem de estar vazia antes.",
        lu: "Bei eisen éischte Leef huet eng aner Persoun déiselwecht Skripter op der Demo-Maschinn lafe gelooss. Et ware schonn Alarmer ausgeléist, wéi eisen Test ugefaangen huet, dofir ware d’Zäite falsch. Mir hunn d’Tester op enger roueger Maschinn widderholl. Elo testt just eng Persoun gläichzäiteg, an d’Alarmsäit muss virdrun eidel sinn.",
        de: "Bei unseren ersten Durchläufen ließ eine andere Person dieselben Skripte auf der Demo-Maschine laufen. Beim Start unseres Tests waren schon Alarme ausgelöst, also stimmten die Zeiten nicht. Wir wiederholten die Tests auf einer ruhigen Maschine. Jetzt testet nur eine Person zur selben Zeit, und die Alarmseite muss vorher leer sein.",
        fr: "Lors de nos premiers essais, une autre personne lançait les mêmes scripts sur la machine de démonstration. Des alertes étaient déjà déclenchées au début de notre test, donc les temps étaient faux. Nous avons répété les tests sur une machine au repos. Désormais, une seule personne teste à la fois, et la page des alertes doit d’abord être vide."
    },
    "project.network-monitoring.issues.deleted.title": {
        en: "Someone deleted our demo machine",
        pt: "Alguém apagou a nossa máquina de demonstração",
        lu: "Een huet eis Demo-Maschinn geläscht",
        de: "Jemand löschte unsere Demo-Maschine",
        fr: "Quelqu’un a supprimé notre machine de démonstration"
    },
    "project.network-monitoring.issues.deleted": {
        en: "The Proxmox server has a shared root account. On 9 December 2026, someone used it to delete our demo machine. We rebuilt the machine from our installation guide, changed its address in three target files and repeated T1.",
        pt: "O servidor Proxmox tem uma conta root partilhada. A 9 de dezembro de 2026, alguém a usou para apagar a nossa máquina de demonstração. Reconstruímos a máquina com o nosso guia de instalação, alterámos o endereço dela em três ficheiros de alvos e repetimos o T1.",
        lu: "De Proxmox-Server huet e gedeelte root-Kont. Den 9. Dezember 2026 huet een en benotzt, fir eis Demo-Maschinn ze läschen. Mir hunn d’Maschinn mat eisem Installatiounsguide nei opgebaut, hir Adress an dräi Zil-Fichieren geännert an den T1 widderholl.",
        de: "Der Proxmox-Server hat ein gemeinsames root-Konto. Am 9. Dezember 2026 löschte jemand damit unsere Demo-Maschine. Wir bauten die Maschine nach unserer Installationsanleitung neu auf, änderten ihre Adresse in drei Zieldateien und wiederholten T1.",
        fr: "Le serveur Proxmox a un compte root partagé. Le 9 décembre 2026, quelqu’un l’a utilisé pour supprimer notre machine de démonstration. Nous avons reconstruit la machine avec notre guide d’installation, changé son adresse dans trois fichiers de cibles et répété T1."
    },
    "project.network-monitoring.issues.oid.title": {
        en: "SNMP did not know the object name",
        pt: "O SNMP não conhecia o nome do objeto",
        lu: "SNMP huet den Numm vum Objet net kannt",
        de: "SNMP kannte den Objektnamen nicht",
        fr: "SNMP ne connaissait pas le nom de l’objet"
    },
    "project.network-monitoring.issues.oid": {
        en: "The Ubuntu <code>snmp</code> package has no MIB files, so <code>snmpwalk</code> could not find <code>sysName</code>. We used the numeric OID <code>1.3.6.1.2.1.1.5.0</code> instead.",
        pt: "O pacote <code>snmp</code> do Ubuntu não tem ficheiros MIB, por isso o <code>snmpwalk</code> não encontrava o <code>sysName</code>. Usámos antes o OID numérico <code>1.3.6.1.2.1.1.5.0</code>.",
        lu: "De Pak <code>snmp</code> vun Ubuntu huet keng MIB-Fichieren, dofir huet <code>snmpwalk</code> den Numm <code>sysName</code> net fonnt. Mir hunn amplaz déi numeresch OID <code>1.3.6.1.2.1.1.5.0</code> benotzt.",
        de: "Das Ubuntu-Paket <code>snmp</code> hat keine MIB-Dateien, deshalb fand <code>snmpwalk</code> den Namen <code>sysName</code> nicht. Wir nutzten stattdessen die numerische OID <code>1.3.6.1.2.1.1.5.0</code>.",
        fr: "Le paquet <code>snmp</code> d’Ubuntu n’a pas de fichiers MIB, donc <code>snmpwalk</code> ne trouvait pas <code>sysName</code>. Nous avons utilisé à la place l’OID numérique <code>1.3.6.1.2.1.1.5.0</code>."
    },

    "project.network-monitoring.limits.title": {
        en: "Limits",
        pt: "Limites",
        lu: "Grenzen",
        de: "Grenzen",
        fr: "Limites"
    },
    "project.network-monitoring.limits.hostlist": {
        en: "There is no built-in host list. To add a host, we edit a YAML file.",
        pt: "Não há uma lista de hosts integrada. Para acrescentar um host, editamos um ficheiro YAML.",
        lu: "Et gëtt keng agebaute Lëscht vun den Hosten. Fir en Host derbäizesetzen, änneren mir e YAML-Fichier.",
        de: "Es gibt keine eingebaute Host-Liste. Um einen Host hinzuzufügen, bearbeiten wir eine YAML-Datei.",
        fr: "Il n’y a pas de liste d’hôtes intégrée. Pour ajouter un hôte, nous modifions un fichier YAML."
    },
    "project.network-monitoring.limits.parts": {
        en: "To follow one alert, we must look at several tools: Prometheus, Alertmanager and Discord.",
        pt: "Para seguir um alerta, temos de olhar para várias ferramentas: Prometheus, Alertmanager e Discord.",
        lu: "Fir engem Alarm nozegoen, musse mir a verschidden Tools kucken: Prometheus, Alertmanager an Discord.",
        de: "Um einem Alarm zu folgen, müssen wir mehrere Werkzeuge ansehen: Prometheus, Alertmanager und Discord.",
        fr: "Pour suivre une alerte, nous devons regarder plusieurs outils : Prometheus, Alertmanager et Discord."
    },
    "project.network-monitoring.limits.promql": {
        en: "We had to learn PromQL to write the rules.",
        pt: "Tivemos de aprender PromQL para escrever as regras.",
        lu: "Mir hu PromQL missen léieren, fir d’Reegelen ze schreiwen.",
        de: "Wir mussten PromQL lernen, um die Regeln zu schreiben.",
        fr: "Nous avons dû apprendre PromQL pour écrire les règles."
    },
    "project.network-monitoring.limits.login": {
        en: "The Prometheus and Alertmanager web pages have no login.",
        pt: "As páginas web do Prometheus e do Alertmanager não têm autenticação.",
        lu: "D’Websäite vu Prometheus an Alertmanager hu keen Login.",
        de: "Die Webseiten von Prometheus und Alertmanager haben keine Anmeldung.",
        fr: "Les pages web de Prometheus et d’Alertmanager n’ont pas d’authentification."
    }
});
