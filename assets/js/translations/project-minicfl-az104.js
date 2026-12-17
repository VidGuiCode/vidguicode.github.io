Object.assign(translations, {
    "project.minicfl-az104.problem": {
        en: "Our team of three had to demonstrate all five areas of the AZ-104 exam in one working system. We chose a train journey with six stations.",
        pt: "A nossa equipa de três tinha de demonstrar as cinco áreas do exame AZ-104 num sistema funcional. Escolhemos uma viagem de comboio com seis estações.",
        lu: "Mir waren zu dräi a sollten déi fënnef Beräicher vum AZ-104-Examen an engem lafende System weisen. Mir hunn eng Zuchfaart mat sechs Garen erausgesicht.",
        de: "Wir sollten zu dritt alle fünf Bereiche der AZ-104-Prüfung an einem laufenden System zeigen. Wir wählten eine Zugfahrt mit sechs Bahnhöfen.",
        fr: "Notre équipe de trois devait présenter les cinq domaines de l’examen AZ-104 dans un système opérationnel. Nous avons choisi un trajet en train avec six gares."
    },
    "project.minicfl-az104.role": {
        en: "I built the web app, the service that moves the train and the monitoring dashboard. My teammates set up access rules, budgets, networking and the database.",
        pt: "Criei a aplicação web, o serviço que move o comboio e o painel de monitorização. Os meus colegas configuraram os acessos, os orçamentos, a rede e a base de dados.",
        lu: "Ech hunn d’Web-App, de Service fir d’Zuchfaart an den Tableau fir d’Iwwerwaachung entwéckelt. Meng Kolleegen hunn d’Zougrëffsrechter, d’Budgeten, d’Netz an d’Datebank ageriicht.",
        de: "Ich entwickelte die Webanwendung, die Zugsimulation und das Dashboard zur Überwachung. Meine Teamkollegen richteten Zugriffsrechte, Budgets, Netzwerk und Datenbank ein.",
        fr: "J’ai développé l’application web, le service qui déplace le train et le tableau de bord de suivi. Mes coéquipiers ont configuré les accès, les budgets, le réseau et la base de données."
    },
    "project.minicfl-az104.result": {
        en: "Visitors could follow the train on a public page. We also tested the network to confirm that the database stayed private.",
        pt: "Os visitantes podiam seguir o comboio numa página pública. Também testámos a rede para confirmar que a base de dados continuava privada.",
        lu: "D’Visiteure konnten den Zuch op enger ëffentlecher Säit suivéieren. Mat Netzwierktester hu mir kontrolléiert, datt d’Datebank privat bliwwen ass.",
        de: "Besucher konnten den Zug auf einer öffentlichen Seite verfolgen. Wir haben mit Netzwerktests geprüft, dass die Datenbank privat blieb.",
        fr: "Les visiteurs pouvaient suivre le train sur une page publique. Nous avons aussi testé le réseau pour vérifier que la base de données restait privée."
    },
    "project.minicfl-az104.simulation.title": {
        en: "What the timer function does every minute",
        pt: "O que a função com temporizador faz a cada minuto",
        lu: "Wat d’Timer-Funktioun all Minutt mécht",
        de: "Was die Timer-Funktion jede Minute tut",
        fr: "Ce que fait la fonction à minuterie chaque minute"
    },
    "project.minicfl-az104.simulation": {
        en: "A timer trigger runs <code>func-minicfl-sim-dev</code> every minute. Each run calculates the position, the progress on the current segment and the delay. The function writes the new train state to PostgreSQL and logs the run.",
        pt: "Um gatilho de temporizador executa <code>func-minicfl-sim-dev</code> a cada minuto. Cada execução calcula a posição, o progresso no troço atual e o atraso. A função grava o novo estado do comboio no PostgreSQL e regista a execução.",
        lu: "En Timer-Trigger start <code>func-minicfl-sim-dev</code> all Minutt. All Laf berechent d’Positioun, de Fortschrëtt um aktuellen Abschnitt an d’Verspéidung. D’Funktioun schreift den neien Zoustand vum Zuch an d’PostgreSQL a protokolléiert de Laf.",
        de: "Ein Timer-Trigger startet <code>func-minicfl-sim-dev</code> jede Minute. Jeder Lauf berechnet die Position, den Fortschritt im aktuellen Abschnitt und die Verspätung. Die Funktion schreibt den neuen Zugstatus in PostgreSQL und protokolliert den Lauf.",
        fr: "Un déclencheur à minuterie exécute <code>func-minicfl-sim-dev</code> chaque minute. Chaque exécution calcule la position, la progression sur le tronçon en cours et le retard. La fonction écrit le nouvel état du train dans PostgreSQL et journalise l’exécution."
    },
    "project.minicfl-az104.deploy.title": {
        en: "Resources in each environment",
        pt: "Recursos em cada ambiente",
        lu: "Ressourcen an all Ëmfeld",
        de: "Ressourcen in jeder Umgebung",
        fr: "Ressources de chaque environnement"
    },
    "project.minicfl-az104.deploy": {
        en: "I built the app as a Docker image and pushed it to Azure Container Registry. App Service runs the image as a Web App for Containers. Each environment had its own student subscription and resource group.",
        pt: "Criei a aplicação como imagem Docker e enviei-a para o Azure Container Registry. O App Service executa a imagem como Web App for Containers. Cada ambiente tinha a sua própria subscrição de estudante e o seu grupo de recursos.",
        lu: "Ech hunn d’App als Docker-Image gebaut an an d’Azure Container Registry eropgelueden. App Service leeft d’Image als Web App for Containers. All Ëmfeld hat säin eegent Studenten-Abonnement a säin eegene Ressourcegrupp.",
        de: "Ich baute die App als Docker-Image und lud es in die Azure Container Registry hoch. App Service führt das Image als Web App for Containers aus. Jede Umgebung hatte ein eigenes Studentenabonnement und eine eigene Ressourcengruppe.",
        fr: "J’ai construit l’application sous forme d’image Docker et je l’ai poussée vers Azure Container Registry. App Service exécute l’image en tant que Web App for Containers. Chaque environnement avait son propre abonnement étudiant et son propre groupe de ressources."
    },
    "project.minicfl-az104.network.title": {
        en: "How we tested the private database connection",
        pt: "Como testámos a ligação privada à base de dados",
        lu: "Eisen Test vun der privater Datebankverbindung",
        de: "So haben wir die private Datenbankverbindung getestet",
        fr: "Notre test de la connexion privée à la base de données"
    },
    "project.minicfl-az104.network": {
        en: "PostgreSQL runs on a VM in the database subnet. The web app reaches it through VNet integration. We used Azure Network Watcher to test each path.",
        pt: "O PostgreSQL corre numa VM na sub-rede da base de dados. A aplicação web acede-lhe através da integração com a VNet. Usámos o Azure Network Watcher para testar cada caminho.",
        lu: "PostgreSQL leeft op enger VM am Datebank-Subnetz. D’Webapp erreecht se iwwer d’VNet-Integratioun. Mir hunn all Wee mam Azure Network Watcher getest.",
        de: "PostgreSQL läuft auf einer VM im Datenbank-Subnetz. Die Web-App erreicht sie über die VNet-Integration. Wir testeten jeden Pfad mit Azure Network Watcher.",
        fr: "PostgreSQL tourne sur une VM dans le sous-réseau de la base de données. L’application web y accède par l’intégration au VNet. Nous avons testé chaque chemin avec Azure Network Watcher."
    },
    "project.minicfl-az104.image1": {
        en: "The tracker shows the simulated train and its next stop.",
        pt: "O mapa mostra o comboio simulado e a próxima paragem.",
        lu: "D’Kaart weist de simuléierten Zuch a säin nächsten Arrêt.",
        de: "Die Anzeige zeigt den simulierten Zug und seinen nächsten Halt.",
        fr: "La carte montre le train simulé et son prochain arrêt."
    },
    "project.minicfl-az104.image2": {
        en: "The Azure network connects the public app to the private database.",
        pt: "A rede do Azure liga a aplicação pública à base de dados privada.",
        lu: "Den Azure-Reseau verbënnt déi ëffentlech App mat der privater Datebank.",
        de: "Das Azure-Netz verbindet die öffentliche App mit der privaten Datenbank.",
        fr: "Le réseau Azure relie l’application publique à la base de données privée."
    },
    "project.minicfl-az104.story.title": {
        en: "MiniCFL",
        pt: "MiniCFL",
        lu: "MiniCFL",
        de: "MiniCFL",
        fr: "MiniCFL"
    },
    "project.minicfl-az104.story.lead": {
        en: "Our team simulated a train journey from Pétange to Luxembourg with six stops.",
        pt: "A nossa equipa simulou uma viagem de comboio de Pétange ao Luxemburgo com seis paragens.",
        lu: "Mir hunn eng Zuchfaart vu Péiteng an d’Stad mat sechs Arrêten simuléiert.",
        de: "Unser Team hat eine Zugfahrt mit sechs Halten von Petingen nach Luxemburg simuliert.",
        fr: "Notre équipe a simulé un trajet en train de Pétange à Luxembourg avec six arrêts."
    },
    "project.minicfl-az104.story.work": {
        en: "I built the map and the service that moves the train every minute. The map shows the next stop and any delay.",
        pt: "Criei o mapa e o serviço que faz o comboio avançar a cada minuto. O mapa mostra a próxima paragem e os atrasos.",
        lu: "Ech hunn d’Kaart an de Service gebaut, deen den Zuch all Minutt weiderfuere léisst. D’Kaart weist den nächsten Arrêt an d’Verspéidung.",
        de: "Ich habe die Karte und den Dienst entwickelt, der den Zug jede Minute weiterbewegt. Die Karte zeigt den nächsten Halt und Verspätungen.",
        fr: "J’ai créé la carte et le service qui fait avancer le train chaque minute. La carte indique le prochain arrêt et les retards."
    },
    "project.minicfl-az104.story.problem": {
        en: "One railway line for five exam topics",
        pt: "Uma linha de comboio para cinco temas do exame",
        lu: "Eng Zuchstreck fir fënnef Examensthemen",
        de: "Eine Bahnstrecke für fünf Prüfungsthemen",
        fr: "Une ligne de train pour cinq thèmes d’examen"
    },
    "project.minicfl-az104.story.role": {
        en: "Making the train move",
        pt: "Pôr o comboio em marcha",
        lu: "Den Zuch a Beweegung setzen",
        de: "So fährt der Zug auf der Karte",
        fr: "Faire avancer le train"
    },
    "project.minicfl-az104.story.result": {
        en: "A public map and a private database",
        pt: "Um mapa público e uma base de dados privada",
        lu: "Eng ëffentlech Kaart an eng privat Datebank",
        de: "Öffentliche Karte, private Datenbank",
        fr: "Une carte publique et une base privée"
    },
    "project.minicfl-az104.demo.title": {
        en: "Follow the train",
        pt: "Segue o comboio",
        lu: "Folleg dem Zuch",
        de: "Dem Zug folgen",
        fr: "Suivez le train"
    },
    "project.minicfl-az104.demo.hint": {
        en: "Select a station, then add a delay to see when the train reaches the remaining stops.",
        pt: "Escolhe uma estação e adiciona um atraso para veres quando o comboio chega às estações seguintes.",
        lu: "Wiel eng Gare a gëff eng Verspéidung un, fir ze kucken, wéini den Zuch op den nächste Garen ukënnt.",
        de: "Wähle einen Bahnhof und stelle eine Verspätung ein. So siehst du, wann der Zug die nächsten Stationen erreicht.",
        fr: "Choisissez une gare et ajoutez un retard pour voir quand le train arrivera aux arrêts suivants."
    },
    "project.minicfl-az104.demo.delay": {
        en: "Simulated delay",
        pt: "Atraso simulado",
        lu: "Simuléiert Verspéidung",
        de: "Simulierte Verspätung",
        fr: "Retard simulé"
    },
    "project.minicfl-az104.demo.next": {
        en: "Next stop",
        pt: "Próxima estação",
        lu: "Nächst Gare",
        de: "Nächster Halt",
        fr: "Prochain arrêt"
    },
    "project.minicfl-az104.demo.end": {
        en: "End of the line",
        pt: "Fim da linha",
        lu: "Endstatioun",
        de: "Endstation",
        fr: "Terminus"
    },
    "project.minicfl-az104.demo.time": {
        en: "Minutes from departure",
        pt: "Minutos desde a partida",
        lu: "Minutten zënter dem Depart",
        de: "Minuten seit Abfahrt",
        fr: "Minutes depuis le départ"
    },
    "project.minicfl-az104.path.title": {
        en: "How the map gets its data",
        pt: "Como o mapa recebe os dados",
        lu: "Wéi d’Kaart hir Donnéeë kritt",
        de: "So erhält die Karte ihre Daten",
        fr: "Comment la carte reçoit les données"
    },
    "project.minicfl-az104.path.write": {
        en: "Update the position",
        pt: "Atualizar a posição",
        lu: "Positioun aktualiséieren",
        de: "Position aktualisieren",
        fr: "Actualiser la position"
    },
    "project.minicfl-az104.path.read": {
        en: "Display the route",
        pt: "Mostrar o percurso",
        lu: "Streck weisen",
        de: "Strecke anzeigen",
        fr: "Afficher le trajet"
    },
    "project.minicfl-az104.path.monitor": {
        en: "Monitor the app",
        pt: "Monitorizar a aplicação",
        lu: "App iwwerwaachen",
        de: "App überwachen",
        fr: "Surveiller l’application"
    },
    "project.minicfl-az104.path.writeText": {
        en: "Every minute, a timer triggers my Azure function. It calculates the train’s new position and writes it to PostgreSQL.",
        pt: "A cada minuto, um temporizador ativa a minha função do Azure. A função calcula a nova posição do comboio e grava-a no PostgreSQL.",
        lu: "All Minutt start en Timer meng Azure-Funktioun. Si berechent déi nei Positioun vum Zuch a späichert se a PostgreSQL.",
        de: "Jede Minute startet ein Timer meine Azure-Funktion. Sie berechnet die neue Position des Zugs und speichert sie in PostgreSQL.",
        fr: "Chaque minute, un minuteur déclenche ma fonction Azure. Elle calcule la nouvelle position du train et l’enregistre dans PostgreSQL."
    },
    "project.minicfl-az104.path.readText": {
        en: "The web app reads the position through its virtual network connection. Visitors see the map in their browser. The database stays private.",
        pt: "A aplicação lê a posição através da rede virtual. Os visitantes veem o mapa no navegador. A base de dados permanece privada.",
        lu: "D’Webapp liest d’Positioun iwwer dat virtuellt Netzwierk. D’Visiteure gesinn d’Kaart am Browser. D’Datebank bleift privat.",
        de: "Die Web-App liest die Position über das virtuelle Netzwerk. Besucher sehen die Karte im Browser. Die Datenbank bleibt privat.",
        fr: "L’application lit la position via le réseau virtuel. Les visiteurs voient la carte dans leur navigateur. La base de données reste privée."
    },
    "project.minicfl-az104.path.monitorText": {
        en: "I built a dashboard in Azure Monitor to track service performance. We used Log Analytics for logs and action groups for alerts.",
        pt: "Criei um painel no Azure Monitor para acompanhar o desempenho dos serviços. Usámos o Log Analytics para os registos e grupos de ações para os alertas.",
        lu: "Ech hunn en Tableau an Azure Monitor gebaut fir d’Leeschtung vun de Servicer ze verfollegen. Mir hunn Log Analytics fir d’Logbicher an Aktiounsgruppe fir d’Alarmer benotzt.",
        de: "Ich erstellte ein Dashboard in Azure Monitor, um die Leistung der Dienste zu verfolgen. Für Protokolle nutzten wir Log Analytics, für Warnungen Aktionsgruppen.",
        fr: "J’ai créé un tableau de bord dans Azure Monitor pour suivre les performances des services. Nous avons utilisé Log Analytics pour les journaux et des groupes d’actions pour les alertes."
    },
    "project.minicfl-az104.state.title": {
        en: "Train state in PostgreSQL",
        pt: "Estado do comboio no PostgreSQL",
        lu: "Zoustand vum Zuch an der PostgreSQL",
        de: "Zugstatus in PostgreSQL",
        fr: "État du train dans PostgreSQL"
    },
    "project.minicfl-az104.state.position": {
        en: "Position",
        pt: "Posição",
        lu: "Positioun",
        de: "Position",
        fr: "Position"
    },
    "project.minicfl-az104.state.positionValue": {
        en: "Direction, previous stop, next stop, progress on the segment in %",
        pt: "Sentido, paragem anterior, próxima paragem, progresso no troço em %",
        lu: "Richtung, leschten Arrêt, nächsten Arrêt, Fortschrëtt um Abschnitt an %",
        de: "Richtung, vorheriger Halt, nächster Halt, Fortschritt im Abschnitt in %",
        fr: "Sens, arrêt précédent, arrêt suivant, progression sur le tronçon en %"
    },
    "project.minicfl-az104.state.timing": {
        en: "Timing",
        pt: "Horários",
        lu: "Zäiten",
        de: "Zeiten",
        fr: "Horaires"
    },
    "project.minicfl-az104.state.timingValue": {
        en: "Planned arrival, estimated arrival, delay in minutes",
        pt: "Chegada prevista no horário, chegada estimada, atraso em minutos",
        lu: "Geplangt Arrivée, geschate Arrivée, Verspéidung a Minutten",
        de: "Geplante Ankunft, geschätzte Ankunft, Verspätung in Minuten",
        fr: "Arrivée prévue, arrivée estimée, retard en minutes"
    },
    "project.minicfl-az104.state.status": {
        en: "Status (examples)",
        pt: "Estado (exemplos)",
        lu: "Status (Beispiller)",
        de: "Status (Beispiele)",
        fr: "Statut (exemples)"
    },
    "project.minicfl-az104.state.other": {
        en: "Also stored",
        pt: "Também guardado",
        lu: "Och gespäichert",
        de: "Ebenfalls gespeichert",
        fr: "Également stocké"
    },
    "project.minicfl-az104.state.otherValue": {
        en: "Route, stops, update history",
        pt: "Percurso, paragens, histórico de atualizações",
        lu: "Streck, Arrêten, Historique vun den Aktualiséierungen",
        de: "Strecke, Halte, Verlauf der Aktualisierungen",
        fr: "Itinéraire, arrêts, historique des mises à jour"
    },
    "project.minicfl-az104.monitor.title": {
        en: "Monitoring and alerts",
        pt: "Monitorização e alertas",
        lu: "Iwwerwaachung an Alarmer",
        de: "Überwachung und Alarme",
        fr: "Surveillance et alertes"
    },
    "project.minicfl-az104.monitor.dashboard": {
        en: "One Azure Monitor dashboard shows metrics for the VM, App Service and the function. Application Insights and a Log Analytics workspace supply the data.",
        pt: "Um painel do Azure Monitor mostra as métricas da VM, do App Service e da função. O Application Insights e um espaço de trabalho do Log Analytics fornecem os dados.",
        lu: "En Dashboard an Azure Monitor weist d’Metrike vun der VM, vum App Service a vun der Funktioun. Application Insights an e Log-Analytics-Workspace liwweren d’Donnéeën.",
        de: "Ein Dashboard in Azure Monitor zeigt die Metriken der VM, des App Service und der Funktion. Application Insights und ein Log-Analytics-Arbeitsbereich liefern die Daten.",
        fr: "Un tableau de bord Azure Monitor affiche les métriques de la VM, d’App Service et de la fonction. Application Insights et un espace de travail Log Analytics fournissent les données."
    },
    "project.minicfl-az104.monitor.logs": {
        en: "Log Analytics queries trace each simulation update.",
        pt: "As consultas do Log Analytics rastreiam cada atualização da simulação.",
        lu: "Ufroen an Log Analytics verfollegen all Aktualiséierung vun der Simulatioun.",
        de: "Abfragen in Log Analytics verfolgen jede Aktualisierung der Simulation.",
        fr: "Des requêtes Log Analytics tracent chaque mise à jour de la simulation."
    },
    "project.minicfl-az104.monitor.alerts": {
        en: "Alert rules fire when the app is unavailable or the timer stops updating the train. They notify an action group.",
        pt: "As regras de alerta disparam quando a aplicação fica indisponível ou quando o temporizador deixa de atualizar o comboio. Notificam um grupo de ações.",
        lu: "Alarmreegele ginn of, wann d’App net erreechbar ass oder wann den Timer den Zuch net méi aktualiséiert. Si informéieren eng Action Group.",
        de: "Alarmregeln lösen aus, wenn die App nicht erreichbar ist oder der Timer den Zug nicht mehr aktualisiert. Sie benachrichtigen eine Aktionsgruppe.",
        fr: "Des règles d’alerte se déclenchent quand l’application est indisponible ou quand la minuterie ne met plus le train à jour. Elles notifient un groupe d’actions."
    },
    "project.minicfl-az104.monitor.anomalies": {
        en: "Application Insights also runs the Failure Anomalies smart detector.",
        pt: "O Application Insights também executa o detetor inteligente Failure Anomalies.",
        lu: "Application Insights benotzt och de Smart Detector Failure Anomalies.",
        de: "Application Insights nutzt zusätzlich den Smart Detector Failure Anomalies.",
        fr: "Application Insights utilise aussi le détecteur intelligent Failure Anomalies."
    },
    "project.minicfl-az104.env.env": {
        en: "Environment",
        pt: "Ambiente",
        lu: "Ëmfeld",
        de: "Umgebung",
        fr: "Environnement"
    },
    "project.minicfl-az104.env.rg": {
        en: "Resource group",
        pt: "Grupo de recursos",
        lu: "Ressourcegrupp",
        de: "Ressourcengruppe",
        fr: "Groupe de ressources"
    },
    "project.minicfl-az104.env.region": {
        en: "Region",
        pt: "Região",
        lu: "Regioun",
        de: "Region",
        fr: "Région"
    },
    "project.minicfl-az104.env.dev": {
        en: "Development",
        pt: "Desenvolvimento",
        lu: "Entwécklung",
        de: "Entwicklung",
        fr: "Développement"
    },
    "project.minicfl-az104.env.prod": {
        en: "Production",
        pt: "Produção",
        lu: "Produktioun",
        de: "Produktion",
        fr: "Production"
    },
    "project.minicfl-az104.res.title": {
        en: "Resources in <code>rg-minicfl-dev</code>",
        pt: "Recursos em <code>rg-minicfl-dev</code>",
        lu: "Ressourcen an <code>rg-minicfl-dev</code>",
        de: "Ressourcen in <code>rg-minicfl-dev</code>",
        fr: "Ressources dans <code>rg-minicfl-dev</code>"
    },
    "project.minicfl-az104.res.resource": {
        en: "Resource",
        pt: "Recurso",
        lu: "Ressource",
        de: "Ressource",
        fr: "Ressource"
    },
    "project.minicfl-az104.res.name": {
        en: "Name",
        pt: "Nome",
        lu: "Numm",
        de: "Name",
        fr: "Nom"
    },
    "project.minicfl-az104.res.owner": {
        en: "Built by",
        pt: "Criado por",
        lu: "Gebaut vun",
        de: "Erstellt von",
        fr: "Créé par"
    },
    "project.minicfl-az104.res.me": {
        en: "Me",
        pt: "Eu",
        lu: "Ech",
        de: "Ich",
        fr: "Moi"
    },
    "project.minicfl-az104.res.team": {
        en: "A teammate",
        pt: "Um membro da equipa",
        lu: "Een aus der Ekipp",
        de: "Ein Teammitglied",
        fr: "Un membre de l’équipe"
    },
    "project.minicfl-az104.res.registry": {
        en: "Container registry",
        pt: "Registo de contentores",
        lu: "Container-Registry",
        de: "Container-Registry",
        fr: "Registre de conteneurs"
    },
    "project.minicfl-az104.res.web": {
        en: "Web app",
        pt: "Aplicação web",
        lu: "Webapp",
        de: "Web-App",
        fr: "Application web"
    },
    "project.minicfl-az104.res.function": {
        en: "Function app",
        pt: "Aplicação de funções",
        lu: "Function App",
        de: "Funktions-App",
        fr: "Application de fonctions"
    },
    "project.minicfl-az104.res.vnet": {
        en: "Virtual network",
        pt: "Rede virtual",
        lu: "Virtuellt Netzwierk",
        de: "Virtuelles Netzwerk",
        fr: "Réseau virtuel"
    },
    "project.minicfl-az104.res.nsg": {
        en: "Network security groups",
        pt: "Grupos de segurança de rede",
        lu: "Netzwierk-Sécherheetsgruppen",
        de: "Netzwerksicherheitsgruppen",
        fr: "Groupes de sécurité réseau"
    },
    "project.minicfl-az104.res.db": {
        en: "Database VM",
        pt: "VM da base de dados",
        lu: "Datebank-VM",
        de: "Datenbank-VM",
        fr: "VM de base de données"
    },
    "project.minicfl-az104.res.monitor": {
        en: "Monitoring",
        pt: "Monitorização",
        lu: "Iwwerwaachung",
        de: "Überwachung",
        fr: "Surveillance"
    },
    "project.minicfl-az104.deploy.prod": {
        en: "Production used the same layout in <code>rg-minicfl-prod</code>.",
        pt: "A produção usou a mesma estrutura em <code>rg-minicfl-prod</code>.",
        lu: "D’Produktioun hat deeselwechten Opbau an <code>rg-minicfl-prod</code>.",
        de: "Die Produktion nutzte denselben Aufbau in <code>rg-minicfl-prod</code>.",
        fr: "La production utilisait la même structure dans <code>rg-minicfl-prod</code>."
    },
    "project.minicfl-az104.net.path": {
        en: "Path",
        pt: "Caminho",
        lu: "Wee",
        de: "Pfad",
        fr: "Chemin"
    },
    "project.minicfl-az104.net.rule": {
        en: "NSG rule",
        pt: "Regra do NSG",
        lu: "NSG-Regel",
        de: "NSG-Regel",
        fr: "Règle NSG"
    },
    "project.minicfl-az104.net.result": {
        en: "Test result",
        pt: "Resultado do teste",
        lu: "Testresultat",
        de: "Testergebnis",
        fr: "Résultat du test"
    },
    "project.minicfl-az104.net.web": {
        en: "Internet to web subnet",
        pt: "Internet para a sub-rede web",
        lu: "Internet op d’Web-Subnetz",
        de: "Internet zum Web-Subnetz",
        fr: "Internet vers le sous-réseau web"
    },
    "project.minicfl-az104.net.webRule": {
        en: "<code>nsg-web-dev</code> allows HTTP and HTTPS",
        pt: "<code>nsg-web-dev</code> permite HTTP e HTTPS",
        lu: "<code>nsg-web-dev</code> erlaabt HTTP an HTTPS",
        de: "<code>nsg-web-dev</code> erlaubt HTTP und HTTPS",
        fr: "<code>nsg-web-dev</code> autorise HTTP et HTTPS"
    },
    "project.minicfl-az104.net.reachable": {
        en: "Reachable",
        pt: "Acessível",
        lu: "Erreechbar",
        de: "Erreichbar",
        fr: "Accessible"
    },
    "project.minicfl-az104.net.app": {
        en: "App and function to database",
        pt: "Aplicação e função para a base de dados",
        lu: "App a Funktioun op d’Datebank",
        de: "App und Funktion zur Datenbank",
        fr: "Application et fonction vers la base de données"
    },
    "project.minicfl-az104.net.appRule": {
        en: "<code>nsg-db-dev</code> allows this traffic",
        pt: "<code>nsg-db-dev</code> permite este tráfego",
        lu: "<code>nsg-db-dev</code> erlaabt dësen Traffic",
        de: "<code>nsg-db-dev</code> erlaubt diesen Verkehr",
        fr: "<code>nsg-db-dev</code> autorise ce trafic"
    },
    "project.minicfl-az104.net.public": {
        en: "Internet to database",
        pt: "Internet para a base de dados",
        lu: "Internet op d’Datebank",
        de: "Internet zur Datenbank",
        fr: "Internet vers la base de données"
    },
    "project.minicfl-az104.net.publicRule": {
        en: "<code>nsg-db-dev</code> denies public inbound traffic",
        pt: "<code>nsg-db-dev</code> bloqueia o tráfego público de entrada",
        lu: "<code>nsg-db-dev</code> refuséiert ëffentlechen Traffic vu baussen",
        de: "<code>nsg-db-dev</code> verweigert öffentlichen eingehenden Verkehr",
        fr: "<code>nsg-db-dev</code> refuse le trafic public entrant"
    },
    "project.minicfl-az104.net.blocked": {
        en: "Blocked",
        pt: "Bloqueado",
        lu: "Blockéiert",
        de: "Blockiert",
        fr: "Bloqué"
    },
    "project.minicfl-az104.net.backlog": {
        en: "<code>nsg-web-dev</code> also restricts admin access. We planned a Load Balancer demo, but it did not fit in the time. It stayed on the backlog.",
        pt: "<code>nsg-web-dev</code> também restringe o acesso de administração. Planeámos uma demonstração com Load Balancer, mas não houve tempo. Ficou no backlog.",
        lu: "<code>nsg-web-dev</code> limitéiert och den Admin-Zougang. Mir haten eng Demo mat Load Balancer geplangt, mä et war net genuch Zäit. Si ass um Backlog bliwwen.",
        de: "<code>nsg-web-dev</code> beschränkt außerdem den Admin-Zugang. Wir planten eine Demo mit Load Balancer, aber die Zeit reichte nicht. Sie blieb im Backlog.",
        fr: "<code>nsg-web-dev</code> limite aussi l’accès d’administration. Nous avions prévu une démonstration avec Load Balancer, mais le temps a manqué. Elle est restée dans le backlog."
    },
    "project.minicfl-az104.gov.title": {
        en: "Who can change what",
        pt: "Quem pode alterar o quê",
        lu: "Wien wat ännere kann",
        de: "Wer was ändern darf",
        fr: "Qui peut modifier quoi"
    },
    "project.minicfl-az104.gov.body": {
        en: "A teammate set up identity and cost control. Management groups sit above both student subscriptions. We assigned Contributor or Reader, never Owner.",
        pt: "Um membro da equipa configurou a identidade e o controlo de custos. Os grupos de gestão ficam acima das duas subscrições de estudante. Atribuímos Contributor ou Reader, nunca Owner.",
        lu: "Een aus der Ekipp huet d’Identitéiten an d’Käschtekontroll opgesat. Management Groups leien iwwer deenen zwee Studenten-Abonnementer. Mir hunn Contributor oder Reader verginn, ni Owner.",
        de: "Ein Teammitglied richtete Identitäten und Kostenkontrolle ein. Verwaltungsgruppen liegen über beiden Studentenabonnements. Wir vergaben Contributor oder Reader, nie Owner.",
        fr: "Un membre de l’équipe a configuré les identités et le contrôle des coûts. Des groupes d’administration se trouvent au-dessus des deux abonnements étudiants. Nous avons attribué Contributor ou Reader, jamais Owner."
    },
    "project.minicfl-az104.gov.group": {
        en: "Entra ID group",
        pt: "Grupo do Entra ID",
        lu: "Entra-ID-Grupp",
        de: "Entra-ID-Gruppe",
        fr: "Groupe Entra ID"
    },
    "project.minicfl-az104.gov.role": {
        en: "Role",
        pt: "Função",
        lu: "Roll",
        de: "Rolle",
        fr: "Rôle"
    },
    "project.minicfl-az104.gov.scope": {
        en: "Scope",
        pt: "Âmbito",
        lu: "Beräich",
        de: "Bereich",
        fr: "Portée"
    },
    "project.minicfl-az104.gov.policy": {
        en: "Azure Policy allows only approved regions and requires tags.",
        pt: "O Azure Policy só permite regiões aprovadas e exige etiquetas.",
        lu: "Azure Policy léisst just zougeloossen Regiounen zou a verlaangt Tags.",
        de: "Azure Policy erlaubt nur zugelassene Regionen und verlangt Tags.",
        fr: "Azure Policy n’autorise que les régions approuvées et impose des étiquettes."
    },
    "project.minicfl-az104.gov.budgets": {
        en: "Each subscription has a budget. A second budget on the management group tracks the total project cost.",
        pt: "Cada subscrição tem um orçamento. Um segundo orçamento no grupo de gestão acompanha o custo total do projeto.",
        lu: "All Abonnement huet e Budget. En zweete Budget op der Management Group verfollegt d’Gesamtkäschte vum Projet.",
        de: "Jedes Abonnement hat ein Budget. Ein zweites Budget auf der Verwaltungsgruppe verfolgt die Gesamtkosten des Projekts.",
        fr: "Chaque abonnement a un budget. Un second budget sur le groupe d’administration suit le coût total du projet."
    },
    "project.minicfl-az104.gov.alerts": {
        en: "Budget alerts warned us when we approached the spending limit.",
        pt: "Os alertas de orçamento avisavam-nos quando nos aproximávamos do limite de despesas.",
        lu: "Budgetswarnungen hunn eis gewarnt, wa mir no un d’Limit vun den Ausgaben komm sinn.",
        de: "Budgetwarnungen warnten uns, wenn wir uns der Ausgabengrenze näherten.",
        fr: "Des alertes budgétaires nous prévenaient à l’approche du plafond de dépenses."
    }
});
