Object.assign(translations, {
    "project.sentinel.title": {
        en: "Sentinel",
        pt: "Sentinel",
        lu: "Sentinel",
        de: "Sentinel",
        fr: "Sentinel"
    },
    "project.sentinel.lead": {
        en: "I built Sentinel to spot a failing service across several Linux servers. I can compare the machines in one terminal, even on a Raspberry Pi.",
        pt: "Criei o Sentinel para detetar falhas nos serviços de vários servidores Linux. Posso comparar as máquinas num único terminal, mesmo num Raspberry Pi.",
        lu: "Ech hunn de Sentinel gebaut, fir op e puer Linux-Serveren ze gesinn, wéi ee Service ausgefall ass. Ech kann d’Maschinnen an engem Terminal vergläichen, och op engem Raspberry Pi.",
        de: "Ich habe Sentinel entwickelt, um ausgefallene Dienste auf mehreren Linux-Servern zu finden. Ich kann die Rechner in einem Terminal vergleichen, sogar auf einem Raspberry Pi.",
        fr: "J’ai créé Sentinel pour repérer les services en panne sur plusieurs serveurs Linux. Je peux comparer les machines dans un seul terminal, même sur un Raspberry Pi."
    },
    "project.sentinel.work": {
        en: "I can check processor use, memory and containers together. If a service stops responding, I can see which check failed.",
        pt: "Posso ver o uso do processador, a memória e os contentores em conjunto. Se um serviço deixar de responder, vejo que teste falhou.",
        lu: "Ech gesinn d’Prozessorlaascht, d’Späichernotzung an d’Container zesummen. Wann e Service net méi äntwert, gesinn ech wéi een Test feelgeschloen ass.",
        de: "Ich sehe CPU-Auslastung, Speicher und Container zusammen. Antwortet ein Dienst nicht mehr, sehe ich, welche Prüfung fehlgeschlagen ist.",
        fr: "Je vois la charge du processeur, la mémoire et les conteneurs ensemble. Si un service ne répond plus, je vois quel contrôle a échoué."
    },
    "project.sentinel.demo.title": {
        en: "A server under load",
        pt: "Um servidor sob carga",
        lu: "E Server ënner Laascht",
        de: "Ein Server unter Last",
        fr: "Un serveur sous charge"
    },
    "project.sentinel.demo.hint": {
        en: "Follow a simulated CPU alert over ten minutes. The example uses a five-minute reminder interval.",
        pt: "Acompanha um alerta de CPU simulado durante dez minutos. O exemplo usa lembretes a cada cinco minutos.",
        lu: "Verfolleg eng simuléiert CPU-Warnung iwwer zéng Minutten. An dësem Beispill kënnt all fënnef Minutten eng Erënnerung.",
        de: "Verfolge eine simulierte CPU-Warnung über zehn Minuten. Das Beispiel nutzt einen Erinnerungsabstand von fünf Minuten.",
        fr: "Suivez une alerte CPU simulée sur dix minutes. L’exemple utilise un intervalle de rappel de cinq minutes."
    },
    "project.sentinel.demo.fired": {
        en: "Load rises",
        pt: "A carga aumenta",
        lu: "D’Laascht klëmmt",
        de: "Die Last steigt",
        fr: "La charge augmente"
    },
    "project.sentinel.demo.still": {
        en: "Five minutes later",
        pt: "Cinco minutos depois",
        lu: "Fënnef Minutte méi spéit",
        de: "Fünf Minuten später",
        fr: "Cinq minutes plus tard"
    },
    "project.sentinel.demo.clear": {
        en: "Back to normal",
        pt: "Regresso ao normal",
        lu: "Erëm normal",
        de: "Zurück im Normalbereich",
        fr: "Retour à la normale"
    },
    "project.sentinel.demo.first": {
        en: "Processor use passes the 85% warning threshold. Sentinel sends the first alert.",
        pt: "O uso do processador ultrapassa o limite de 85%. O Sentinel envia o primeiro alerta.",
        lu: "D’Prozessorlaascht klëmmt iwwer d’Grenz vun 85 %. Sentinel schéckt déi éischt Warnung.",
        de: "Die CPU-Auslastung überschreitet die Warnschwelle von 85 %. Sentinel sendet die erste Warnung.",
        fr: "La charge du processeur dépasse le seuil de 85 %. Sentinel envoie la première alerte."
    },
    "project.sentinel.demo.second": {
        en: "The load stayed high. Sentinel sends a reminder after the waiting period.",
        pt: "A carga manteve-se elevada. O Sentinel envia um lembrete após o período de espera.",
        lu: "D’Laascht ass héich bliwwen. Sentinel schéckt no der Waardezäit eng Erënnerung.",
        de: "Die Last blieb hoch. Nach der Wartezeit sendet Sentinel eine Erinnerung.",
        fr: "La charge reste élevée. Sentinel envoie un rappel après le délai prévu."
    },
    "project.sentinel.demo.last": {
        en: "Processor use has dropped below the threshold. Sentinel reports that the alert has cleared.",
        pt: "O uso do processador desceu abaixo do limite. O Sentinel indica que o alerta terminou.",
        lu: "D’Laascht ass nees ënner der Grenz. Sentinel mellt datt d’Warnung eriwwer ass.",
        de: "Die CPU-Auslastung liegt wieder unter der Schwelle. Sentinel meldet Entwarnung.",
        fr: "La charge est repassée sous le seuil. Sentinel signale la fin de l’alerte."
    },
    "project.sentinel.problem.title": {
        en: "Which machine needs attention?",
        pt: "Que máquina precisa de atenção?",
        lu: "Wéi eng Maschinn brauch Opmierksamkeet?",
        de: "Welcher Rechner braucht Aufmerksamkeit?",
        fr: "Quelle machine faut-il examiner ?"
    },
    "project.sentinel.problem": {
        en: "When an app feels slow, I want to know which server to check first. Opening a separate terminal for every machine makes comparison difficult.",
        pt: "Quando uma aplicação fica lenta, quero saber que servidor verificar primeiro. Abrir um terminal por máquina dificulta a comparação.",
        lu: "Wann eng App lues ass, wëll ech wësse wéi ee Server ech als éischt kucke soll. Mat engem Terminal pro Maschinn ass de Verglach schwéier.",
        de: "Wenn eine App langsam reagiert, möchte ich wissen, welchen Server ich zuerst prüfen soll. Einzelne Terminalfenster erschweren den Vergleich.",
        fr: "Quand une application ralentit, je veux savoir quel serveur examiner en premier. Comparer les machines dans des terminaux séparés prend du temps."
    },
    "project.sentinel.role.title": {
        en: "One row per server",
        pt: "Uma linha por servidor",
        lu: "Eng Zeil pro Server",
        de: "Eine Zeile pro Server",
        fr: "Une ligne par serveur"
    },
    "project.sentinel.role": {
        en: "I built a fleet view that puts each server’s readings and alerts on one line. I can select a machine and open a remote session from there.",
        pt: "Criei uma vista com as leituras e alertas de cada servidor numa linha. Posso escolher uma máquina e abrir uma sessão remota.",
        lu: "Ech hunn eng Vue mat de Wäerter a Warnunge vun all Server an enger Zeil gebaut. Vun do aus kann ech eng Fernsessioun opmaachen.",
        de: "Meine Übersicht zeigt Messwerte und Warnungen pro Server in einer Zeile. Von dort kann ich einen Rechner auswählen und eine Remote-Sitzung öffnen.",
        fr: "J’ai regroupé les mesures et alertes de chaque serveur sur une ligne. Je peux choisir une machine et ouvrir une session à distance."
    },
    "project.sentinel.result.title": {
        en: "Is the app responding?",
        pt: "A aplicação responde?",
        lu: "Äntwert d’App?",
        de: "Antwortet die App?",
        fr: "L’application répond-elle ?"
    },
    "project.sentinel.result": {
        en: "A container can keep running while its app stops answering. I added optional checks so I can see both results together.",
        pt: "Um contentor pode continuar ativo mesmo quando a aplicação deixa de responder. Adicionei verificações opcionais para ver ambos os resultados.",
        lu: "E Container ka weiderlafen, och wann d’App net méi äntwert. Ech hunn optional Tester bäigesat fir béid Resultater ze gesinn.",
        de: "Ein Container kann weiterlaufen, obwohl die App nicht mehr antwortet. Mit optionalen Prüfungen sehe ich beide Ergebnisse zusammen.",
        fr: "Un conteneur peut continuer à fonctionner alors que son application ne répond plus. J’ai ajouté des contrôles facultatifs pour voir les deux résultats ensemble."
    },
    "project.sentinel.path.title": {
        en: "From Linux to the terminal",
        pt: "Do Linux ao terminal",
        lu: "Vu Linux an den Terminal",
        de: "Von Linux ins Terminal",
        fr: "De Linux au terminal"
    },
    "project.sentinel.path.local": {
        en: "Read CPU usage",
        pt: "Ler a utilização da CPU",
        lu: "CPU-Laascht liesen",
        de: "CPU-Auslastung lesen",
        fr: "Lire la charge CPU"
    },
    "project.sentinel.path.fleet": {
        en: "Compare servers",
        pt: "Comparar servidores",
        lu: "Server vergläichen",
        de: "Server vergleichen",
        fr: "Comparer les serveurs"
    },
    "project.sentinel.path.alert": {
        en: "Send an alert",
        pt: "Enviar um alerta",
        lu: "Eng Warnung schécken",
        de: "Warnung senden",
        fr: "Envoyer une alerte"
    },
    "project.sentinel.path.localText": {
        en: "Sentinel reads the CPU counters in /proc/stat once per sample. It reuses that data for the individual core graphs.",
        pt: "O Sentinel lê os contadores em /proc/stat uma vez por amostra. Reutiliza os dados nos gráficos de cada núcleo.",
        lu: "Sentinel liest d’CPU-Zieler aus /proc/stat eemol pro Miessung a benotzt déi selwecht Date fir d’Grafike vun den eenzele Kären.",
        de: "Sentinel liest die CPU-Zähler in /proc/stat einmal pro Messung und nutzt die Daten auch für die Diagramme der einzelnen Kerne.",
        fr: "Sentinel lit les compteurs dans /proc/stat une fois par mesure. Il réutilise ces données pour les graphiques de chaque cœur."
    },
    "project.sentinel.path.fleetText": {
        en: "The fleet view connects over SSH. Each host runs Sentinel once and returns a single line of JSON.",
        pt: "A vista de servidores usa SSH. Cada máquina executa o Sentinel uma vez e devolve uma linha de JSON.",
        lu: "D’Iwwersiicht verbënnt sech iwwer SSH. All Server start Sentinel eemol a schéckt eng Zeil JSON zeréck.",
        de: "Die Übersicht verbindet sich über SSH. Jeder Rechner führt Sentinel einmal aus und liefert eine Zeile JSON zurück.",
        fr: "La vue d’ensemble utilise SSH. Chaque serveur exécute Sentinel une fois et renvoie une ligne de JSON."
    },
    "project.sentinel.path.alertText": {
        en: "With notifications enabled, Sentinel sends a JSON message to each configured webhook when an alert changes state.",
        pt: "Com as notificações ativas, o Sentinel envia uma mensagem JSON a cada webhook configurado quando um alerta muda de estado.",
        lu: "Wann d’Notifikatiounen aktiv sinn, schéckt Sentinel bei all Statuswiessel vun enger Warnung eng JSON-Noriicht un all agestallte Webhook.",
        de: "Bei aktivierten Benachrichtigungen sendet Sentinel bei einem Statuswechsel eine JSON-Nachricht an jeden konfigurierten Webhook.",
        fr: "Si les notifications sont actives, Sentinel envoie un message JSON à chaque webhook configuré quand une alerte change d’état."
    },
    "project.sentinel.engine.title": {
        en: "Why one Python file",
        pt: "Porquê um único ficheiro Python",
        lu: "Firwat eng eenzeg Python-Datei",
        de: "Warum eine einzige Python-Datei",
        fr: "Pourquoi un seul fichier Python"
    },
    "project.sentinel.engine": {
        en: "I kept the monitor in one file and used only the Python standard library. I can run it on a small Linux host without installing extra packages.",
        pt: "Mantive o monitor num ficheiro e usei apenas a biblioteca padrão do Python. Posso executá-lo num servidor Linux pequeno sem instalar pacotes adicionais.",
        lu: "Ech hunn de Monitor an enger Datei geschriwwen an nëmmen d’Standardbibliothéik vu Python benotzt. En leeft op klenge Linux-Serveren ouni zousätzlech Paketen.",
        de: "Ich habe den Monitor in einer Datei mit der Python-Standardbibliothek geschrieben. Er läuft ohne zusätzliche Pakete auf kleinen Linux-Rechnern.",
        fr: "J’ai regroupé le moniteur dans un fichier avec la bibliothèque standard de Python. Il fonctionne sur une petite machine Linux sans paquet supplémentaire."
    },
    "project.sentinel.files.title": {
        en: "What happens when a host times out?",
        pt: "O que acontece se um servidor não responder?",
        lu: "Wat geschitt wann e Server net äntwert?",
        de: "Was passiert bei einer Zeitüberschreitung?",
        fr: "Et si un serveur ne répond pas ?"
    },
    "project.sentinel.files": {
        en: "Sentinel shows the timeout in that host’s row. I can still compare CPU, memory, Docker containers and Kubernetes pods on the other hosts.",
        pt: "O Sentinel mostra o erro na linha desse servidor. Ainda posso comparar CPU, memória, contentores Docker e pods Kubernetes nos restantes servidores.",
        lu: "Sentinel weist de Feeler an der Zeil vum betraffene Server. Ech kann d’CPU, de Späicher, d’Docker-Container an d’Kubernetes-Pods vun deenen anere Servere vergläichen.",
        de: "Sentinel zeigt den Fehler in der Zeile des Rechners. Ich kann CPU, Speicher, Docker-Container und Kubernetes-Pods der übrigen Rechner weiter vergleichen.",
        fr: "Sentinel affiche le délai dépassé sur la ligne du serveur. Je peux toujours comparer le processeur, la mémoire, les conteneurs Docker et les pods Kubernetes des autres machines."
    },
    "project.sentinel.collection.title": {
        en: "How the fleet view collects data",
        pt: "Como a vista geral recolhe os dados",
        lu: "Wéi d’Iwwersiicht d’Donnéeë sammelt",
        de: "Wie die Serverübersicht Daten sammelt",
        fr: "Comment la vue d’ensemble collecte les données"
    },
    "project.sentinel.collection": {
        en: "Each host runs sentinel --dump over SSH and returns one line of JSON. I use the same command locally to inspect the data behind a single row of the fleet view.",
        pt: "Cada servidor executa sentinel --dump por SSH e devolve uma linha de JSON. Uso o mesmo comando localmente para consultar os dados de uma linha da vista geral.",
        lu: "All Server féiert sentinel --dump iwwer SSH aus a schéckt eng Zeil JSON zeréck. Mam selwechte Befeel kann ech lokal d’Donnéeë vun enger Zeil aus der Iwwersiicht nokucken.",
        de: "Auf jedem Host läuft sentinel --dump über SSH und liefert eine Zeile JSON. Mit demselben Befehl prüfe ich lokal die Daten hinter einer einzelnen Zeile der Serverübersicht.",
        fr: "Chaque serveur exécute sentinel --dump via SSH et renvoie une ligne de JSON. J’utilise la même commande en local pour examiner les données d’une ligne de la vue d’ensemble."
    },
    "project.sentinel.lifecycle.title": {
        en: "How an alert fires, repeats and clears",
        pt: "Como um alerta dispara, se repete e termina",
        lu: "Wéi eng Warnung ausgeléist, widderholl an opgehuewe gëtt",
        de: "Wie eine Warnung auslöst, sich wiederholt und endet",
        fr: "Comment une alerte se déclenche, se répète et se termine"
    },
    "project.sentinel.lifecycle.step1": {
        en: "<code>fired</code>: CPU use crosses the configured threshold. The webhook receives a new alert.",
        pt: "<code>fired</code>: o uso do CPU ultrapassa o limite configurado. O webhook recebe um novo alerta.",
        lu: "<code>fired</code>: d’CPU-Auslaaschtung klëmmt iwwer déi agestallte Grenz. De Webhook kritt eng nei Warnung.",
        de: "<code>fired</code>: Die CPU-Last überschreitet den eingestellten Grenzwert. Der Webhook erhält eine neue Warnung.",
        fr: "<code>fired</code> : la charge du processeur dépasse le seuil configuré. Le webhook reçoit une nouvelle alerte."
    },
    "project.sentinel.lifecycle.step2": {
        en: "<code>still firing</code>: CPU use stays high. Sentinel sends a reminder after the reminder interval.",
        pt: "<code>still firing</code>: o uso do CPU continua alto. O Sentinel envia um lembrete após o intervalo definido.",
        lu: "<code>still firing</code>: d’CPU-Auslaaschtung bleift héich. Sentinel schéckt no dem agestallten Intervall eng Erënnerung.",
        de: "<code>still firing</code>: Die CPU-Last bleibt hoch. Sentinel sendet nach dem Erinnerungsintervall eine Erinnerung.",
        fr: "<code>still firing</code> : la charge reste élevée. Sentinel envoie un rappel après l’intervalle défini."
    },
    "project.sentinel.lifecycle.step3": {
        en: "<code>resolved</code>: CPU use drops below the threshold. Sentinel sends a resolved event.",
        pt: "<code>resolved</code>: o uso do CPU desce abaixo do limite. O Sentinel envia um evento de resolução.",
        lu: "<code>resolved</code>: d’CPU-Auslaaschtung fält ënner d’Grenz. Sentinel mellt d’Enn vun der Warnung.",
        de: "<code>resolved</code>: Die CPU-Last sinkt unter den Grenzwert. Sentinel sendet eine Entwarnung.",
        fr: "<code>resolved</code> : la charge repasse sous le seuil. Sentinel envoie un événement de résolution."
    },
    "project.sentinel.lifecycle.rules": {
        en: "Notification rules in v0.6.6",
        pt: "Regras de notificação na versão 0.6.6",
        lu: "Notifikatiounsreegelen an der Versioun 0.6.6",
        de: "Benachrichtigungsregeln in v0.6.6",
        fr: "Règles de notification dans la version 0.6.6"
    },
    "project.sentinel.lifecycle.rule1": {
        en: "Notifications are off by default. I enable them in the dashboard or the service.",
        pt: "As notificações estão desativadas por predefinição. Ativo-as no painel ou no serviço.",
        lu: "D’Notifikatioune si par défaut aus. Ech aktivéieren se am Tableau oder am Service.",
        de: "Benachrichtigungen sind standardmäßig aus. Ich aktiviere sie im Dashboard oder im Dienst.",
        fr: "Les notifications sont désactivées par défaut. Je les active dans le tableau de bord ou le service."
    },
    "project.sentinel.lifecycle.rule2": {
        en: "Sentinel tracks the reminder interval separately for each alert name.",
        pt: "O Sentinel conta o intervalo entre lembretes para cada nome de alerta.",
        lu: "Sentinel zielt den Intervall fir all Numm vun enger Warnung separat.",
        de: "Sentinel führt das Erinnerungsintervall für jeden Warnungsnamen getrennt.",
        fr: "Sentinel suit l’intervalle de rappel séparément pour chaque nom d’alerte."
    },
    "project.sentinel.lifecycle.rule3": {
        en: "Fleet queries and one-time snapshots never send notifications.",
        pt: "As consultas de grupo e as leituras pontuais nunca enviam notificações.",
        lu: "D’Serveriwwersiicht an eenzel Miessunge schécken ni Notifikatiounen.",
        de: "Die Serverübersicht und Einzelabfragen senden nie Benachrichtigungen.",
        fr: "La vue d’ensemble et les relevés ponctuels n’envoient jamais de notification."
    },
    "project.sentinel.agents.title": {
        en: "For people and for AI agents",
        pt: "Para pessoas e para agentes de IA",
        lu: "Fir Mënschen a fir KI-Agenten",
        de: "Für Menschen und für KI-Agenten",
        fr: "Pour les personnes et pour les agents IA"
    },
    "project.sentinel.agents": {
        en: "I built Sentinel to be easy to read for a person and for an AI agent. I read the dashboard. An agent with SSH access runs sentinel --dump and reads one line of JSON with the same CPU, memory and container data.",
        pt: "Criei o Sentinel para ser fácil de ler por uma pessoa e por um agente de IA. Eu leio o painel. Um agente com acesso SSH executa sentinel --dump e lê uma linha de JSON com os mesmos dados de CPU, memória e contentores.",
        lu: "Ech hunn Sentinel gebaut, fir datt e Mënsch an en KI-Agent et einfach liese kënnen. Ech liesen den Dashboard. En Agent mat SSH-Zougang start sentinel --dump a liest eng Zeil JSON mat deene selwechten Donnéeën iwwer CPU, Späicher a Container.",
        de: "Ich habe Sentinel so gebaut, dass ein Mensch und ein KI-Agent es leicht lesen können. Ich lese das Dashboard. Ein Agent mit SSH-Zugang führt sentinel --dump aus und liest eine Zeile JSON mit denselben Daten zu CPU, Arbeitsspeicher und Containern.",
        fr: "J’ai conçu Sentinel pour qu’une personne et un agent IA puissent le lire facilement. Je lis le tableau de bord. Un agent avec un accès SSH lance sentinel --dump et lit une ligne de JSON avec les mêmes données sur le processeur, la mémoire et les conteneurs."
    },
    "project.sentinel.agents.detail": {
        en: "That one line costs the agent few tokens. Sentinel needs only Python, with no extra packages and no account. --dump needs no background service and calls no outside endpoint.",
        pt: "Essa linha custa poucos tokens ao agente. O Sentinel só precisa de Python, sem pacotes extra e sem conta. O --dump não precisa de nenhum serviço em segundo plano e não contacta nenhum serviço externo.",
        lu: "Déi eng Zeil kascht den Agent wéineg Tokens. Sentinel brauch just Python, ouni zousätzlech Packagen an ouni Kont. --dump brauch keen Hannergrondservice a kontaktéiert keen externe Service.",
        de: "Diese eine Zeile kostet den Agenten wenige Tokens. Sentinel braucht nur Python, ohne zusätzliche Pakete und ohne Konto. --dump braucht keinen Hintergrunddienst und ruft keinen externen Dienst auf.",
        fr: "Cette ligne coûte peu de tokens à l’agent. Sentinel n’a besoin que de Python, sans paquet supplémentaire ni compte. --dump n’a besoin d’aucun service en arrière-plan et n’appelle aucun service externe."
    },
    "project.sentinel.hardening.title": {
        en: "Security fixes in v0.6.7",
        pt: "Correções de segurança na v0.6.7",
        lu: "Sécherheetskorrekturen an der v0.6.7",
        de: "Sicherheitskorrekturen in v0.6.7",
        fr: "Correctifs de sécurité dans la v0.6.7"
    },
    "project.sentinel.hardening": {
        en: "I fixed the findings from a security audit of v0.6.6. Fleet mode refuses host names that SSH could read as options, and the URL check also covers redirects and IPv6 addresses. New configuration files are readable only by their owner. A CI pipeline now runs every test suite on Ubuntu and Windows.",
        pt: "Corrigi os problemas encontrados numa auditoria de segurança da v0.6.6. O modo de frota recusa nomes de servidor que o SSH possa ler como opções, e a verificação de URL cobre também redirecionamentos e endereços IPv6. Os novos ficheiros de configuração só podem ser lidos pelo dono. Um pipeline de CI corre agora todos os testes em Ubuntu e Windows.",
        lu: "Ech hunn d’Feeler aus engem Sécherheetsaudit vun der v0.6.6 verbessert. De Flottemodus refuséiert Servernimm, déi SSH als Optioune liese kéint, an d’URL-Kontroll deckt och Weiderleedungen an IPv6-Adressen of. Nei Konfiguratiounsdateie ka just hire Besëtzer liesen. Eng CI-Pipeline leeft elo all Testserie op Ubuntu a Windows.",
        de: "Ich habe die Befunde eines Sicherheitsaudits von v0.6.6 behoben. Der Flottenmodus lehnt Hostnamen ab, die SSH als Optionen lesen könnte, und die URL-Prüfung deckt auch Weiterleitungen und IPv6-Adressen ab. Neue Konfigurationsdateien kann nur ihr Besitzer lesen. Eine CI-Pipeline führt jetzt alle Testreihen unter Ubuntu und Windows aus.",
        fr: "J’ai corrigé les problèmes relevés par un audit de sécurité de la v0.6.6. Le mode flotte refuse les noms d’hôte que SSH pourrait lire comme des options, et le contrôle des URL couvre aussi les redirections et les adresses IPv6. Les nouveaux fichiers de configuration ne sont lisibles que par leur propriétaire. Un pipeline CI lance désormais toutes les séries de tests sous Ubuntu et Windows."
    }
});
