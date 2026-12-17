Object.assign(translations, {
    "project.hybrid-cloud-devops.problem": {
        en: "Devoteam supplied Mission Control for the workshop. One service feeds the dashboard. My task was to update that service while people could still follow the readings.",
        pt: "A Devoteam forneceu o Mission Control para o workshop. Um serviço alimenta o painel. A minha tarefa era atualizá-lo enquanto os utilizadores acompanhavam as leituras.",
        lu: "Devoteam huet Mission Control fir de Workshop geliwwert. Ee Service liwwert d’Date fir den Tableau. Ech sollt en aktualiséieren, wärend d’Benotzer d’Wäerter weider verfollege konnten.",
        de: "Devoteam stellte Mission Control für den Workshop bereit. Ein Dienst liefert die Messwerte für das Dashboard. Ich sollte ihn aktualisieren, während die Nutzer die Werte weiter verfolgen konnten.",
        fr: "Devoteam a fourni Mission Control pour l’atelier. Un service alimente le tableau de bord. Je devais le mettre à jour pendant que les utilisateurs suivaient les mesures."
    },
    "project.hybrid-cloud-devops.role": {
        en: "I set up separate updates for the dashboard and the data service. I chose the version in Git, then Kubernetes replaced one copy of the service at a time.",
        pt: "Separei as atualizações do painel e do serviço de dados. Escolhi a versão no Git e o Kubernetes substituiu uma cópia do serviço de cada vez.",
        lu: "Ech hunn den Tableau an den Dateservice getrennt aktualiséiert. Ech hunn d’Versioun am Git gewielt a Kubernetes huet eng Kopie nom aneren ersat.",
        de: "Ich trennte die Updates für das Dashboard und den Datendienst. Ich wählte die Version in Git aus. Kubernetes ersetzte die Kopien des Dienstes nacheinander.",
        fr: "J’ai séparé les mises à jour du tableau de bord et du service de données. J’ai choisi la version dans Git. Kubernetes a remplacé les copies du service une par une."
    },
    "project.hybrid-cloud-devops.result": {
        en: "All three copies of the data service reached version 1.0.2. Both dashboard copies stayed on 1.0.1. I saw fresh readings throughout the test.",
        pt: "As três cópias do serviço de dados passaram para a versão 1.0.2. As duas cópias do painel mantiveram a versão 1.0.1. Vi novas leituras durante todo o teste.",
        lu: "All dräi Kopië vum Dateservice loufen op der Versioun 1.0.2. Béid Kopië vum Tableau sinn op 1.0.1 bliwwen. Ech hunn de ganzen Test iwwer nei Wäerter gesinn.",
        de: "Alle drei Kopien des Datendienstes liefen am Ende mit Version 1.0.2. Beide Dashboard-Kopien blieben auf 1.0.1. Während des gesamten Tests sah ich neue Messwerte.",
        fr: "Les trois copies du service de données sont passées à la version 1.0.2. Les deux copies du tableau de bord sont restées en 1.0.1. J’ai vu de nouvelles mesures pendant tout le test."
    },
    "project.hybrid-cloud-devops.cluster.title": {
        en: "Kubernetes on three virtual machines",
        pt: "Kubernetes em três máquinas virtuais",
        lu: "Kubernetes op dräi virtuelle Maschinnen",
        de: "Kubernetes auf drei virtuellen Maschinen",
        fr: "Kubernetes sur trois machines virtuelles"
    },
    "project.hybrid-cloud-devops.cluster.body": {
        en: "I created an Ubuntu 24.04 template on Proxmox VE. Terraform made three virtual machines from the template. Each machine had 2 virtual CPUs, 8 GB of RAM and a 50 GB disk.",
        pt: "Criei um modelo do Ubuntu 24.04 no Proxmox VE. O Terraform criou três máquinas virtuais a partir desse modelo. Cada máquina tinha 2 CPUs virtuais, 8 GB de RAM e um disco de 50 GB.",
        lu: "Ech hunn op Proxmox VE eng Virlag mat Ubuntu 24.04 erstallt. Terraform huet aus dëser Virlag dräi virtuell Maschinnen erstallt. All Maschinn hat 2 virtuell CPUen, 8 GB RAM an eng Festplack vu 50 GB.",
        de: "Ich habe auf Proxmox VE eine Vorlage mit Ubuntu 24.04 erstellt. Terraform erstellte daraus drei virtuelle Maschinen. Jede Maschine hatte 2 virtuelle CPUs, 8 GB RAM und eine Festplatte mit 50 GB.",
        fr: "J’ai créé un modèle Ubuntu 24.04 sur Proxmox VE. Terraform a créé trois machines virtuelles à partir de ce modèle. Chaque machine avait 2 processeurs virtuels, 8 Go de mémoire vive et un disque de 50 Go."
    },
    "project.hybrid-cloud-devops.map.control": {
        en: "1 control plane node",
        pt: "1 nó de controlo",
        lu: "1 Control-Plane-Knuet",
        de: "1 Steuerungsknoten",
        fr: "1 nœud de contrôle"
    },
    "project.hybrid-cloud-devops.map.workers": {
        en: "2 worker nodes",
        pt: "2 nós de trabalho",
        lu: "2 Worker-Kniet",
        de: "2 Worker-Knoten",
        fr: "2 nœuds de travail"
    },
    "project.hybrid-cloud-devops.cluster.roles": {
        en: "Kubespray needed a newer version of Ansible than Ubuntu supplied. I installed ansible-core 2.19.15 in a Python virtual environment. I then used Kubespray to install Kubernetes with Calico.",
        pt: "O Kubespray exigia uma versão do Ansible mais recente do que a do Ubuntu. Instalei o ansible-core 2.19.15 num ambiente virtual de Python. Depois, usei o Kubespray para instalar o Kubernetes com o Calico.",
        lu: "D’Versioun vun Ansible op Ubuntu war ze al fir Kubespray. Ech hunn ansible-core 2.19.15 an engem virtuelle Python-Environnement installéiert. Duerno hunn ech mat Kubespray Kubernetes mat Calico installéiert.",
        de: "Die Ansible-Version von Ubuntu war für Kubespray zu alt. Ich habe ansible-core 2.19.15 in einer virtuellen Python-Umgebung installiert. Anschließend habe ich mit Kubespray Kubernetes mit Calico installiert.",
        fr: "Kubespray nécessitait une version d’Ansible plus récente que celle d’Ubuntu. J’ai installé ansible-core 2.19.15 dans un environnement virtuel Python. J’ai ensuite utilisé Kubespray pour installer Kubernetes avec Calico."
    },
    "project.hybrid-cloud-devops.cluster.ssh.title": {
        en: "Why the first clones refused SSH connections",
        pt: "Porque falharam as ligações SSH aos primeiros clones",
        lu: "Firwat déi éischt Klone keng SSH-Verbindung ugeholl hunn",
        de: "Warum die ersten Klone keine SSH-Verbindungen annahmen",
        fr: "Pourquoi les premiers clones refusaient les connexions SSH"
    },
    "project.hybrid-cloud-devops.cluster.ssh.body": {
        en: "The package upgrade failed on the first boot. The SSH service did not start. I installed the packages in the template and disabled the upgrade on the first boot.",
        pt: "A atualização dos pacotes falhou no primeiro arranque. O serviço SSH não arrancou. Instalei os pacotes no modelo e desativei a atualização no primeiro arranque.",
        lu: "Beim éischte Start ass den Update vun de Packagë feelgeschloen. Den SSH-Déngscht ass net gestart. Ech hunn d’Packagen an der Virlag installéiert an den Update beim éischte Start desaktivéiert.",
        de: "Beim ersten Start schlug die Paketaktualisierung fehl. Der SSH-Dienst startete nicht. Ich habe die Pakete in der Vorlage installiert und die Aktualisierung beim ersten Start deaktiviert.",
        fr: "La mise à jour des paquets a échoué au premier démarrage. Le service SSH n’a pas démarré. J’ai installé les paquets dans le modèle et désactivé leur mise à jour au premier démarrage."
    },
    "project.hybrid-cloud-devops.cluster.registry.title": {
        en: "The private registry in Azure",
        pt: "O registo privado no Azure",
        lu: "De private Registry op Azure",
        de: "Die private Registry in Azure",
        fr: "Le registre privé dans Azure"
    },
    "project.hybrid-cloud-devops.cluster.registry.body": {
        en: "I checked which regions my Azure for Students subscription allowed. I used Terraform to create the private registry in <code>germanywestcentral</code>.",
        pt: "Verifiquei quais as regiões que a minha subscrição do Azure for Students permitia. Usei o Terraform para criar o registo privado em <code>germanywestcentral</code>.",
        lu: "Ech hunn iwwerpréift, wéi eng Regioune mäin Azure for Students Abonnement erlaabt huet. Ech hu mat Terraform de private Registry an der Regioun <code>germanywestcentral</code> erstallt.",
        de: "Ich habe geprüft, welche Regionen mein Abonnement für Azure for Students zuließ. Mit Terraform habe ich die private Registry in der Region <code>germanywestcentral</code> erstellt.",
        fr: "J’ai vérifié quelles régions mon abonnement Azure for Students autorisait. Avec Terraform, j’ai créé le registre privé dans la région <code>germanywestcentral</code>."
    },
    "project.hybrid-cloud-devops.git.title": {
        en: "How the release reached the cluster",
        pt: "O percurso da atualização até ao cluster",
        lu: "Wéi den Update op de Cluster koum",
        de: "Wie das Update den Cluster erreichte",
        fr: "Le parcours de la mise à jour jusqu’au cluster"
    },
    "project.hybrid-cloud-devops.git.code.title": {
        en: "Application code",
        pt: "Código da aplicação",
        lu: "Code vun der Applikatioun",
        de: "Anwendungscode",
        fr: "Code de l’application"
    },
    "project.hybrid-cloud-devops.git.code.body": {
        en: "I wrote two GitHub Actions workflows for the private application repository. Each workflow checked its own folder on <code>main</code>. Each build sent the image to Azure with a version tag and the <code>latest</code> tag.",
        pt: "Criei dois fluxos de trabalho no GitHub Actions para o repositório privado da aplicação. Cada fluxo verificava a sua pasta no ramo <code>main</code>. Cada compilação enviava a imagem para o Azure com uma etiqueta de versão e a etiqueta <code>latest</code>.",
        lu: "Ech hunn zwee GitHub Actions Workflows fir de private Repository vun der Applikatioun geschriwwen. All Workflow huet säin Dossier op der Branch <code>main</code> kontrolléiert. All Build huet den Image mat engem Versiounstag an dem Tag <code>latest</code> op Azure geschéckt.",
        de: "Für das private Repository der Anwendung habe ich zwei GitHub-Actions-Workflows geschrieben. Jeder Workflow prüfte seinen Ordner auf dem Branch <code>main</code>. Jeder Build übertrug das Image mit einem Versions-Tag und dem Tag <code>latest</code> an Azure.",
        fr: "J’ai écrit deux workflows GitHub Actions pour le dépôt privé de l’application. Chaque workflow vérifiait son dossier sur la branche <code>main</code>. Chaque compilation envoyait l’image à Azure avec une étiquette de version et l’étiquette <code>latest</code>."
    },
    "project.hybrid-cloud-devops.git.config.title": {
        en: "Deployment files",
        pt: "Ficheiros de implementação",
        lu: "Fichiere fir den Deployment",
        de: "Deployment-Dateien",
        fr: "Fichiers de déploiement"
    },
    "project.hybrid-cloud-devops.git.config.body": {
        en: "I set a fixed image version in a second private repository. A new build alone could not change the running version. Argo CD read the deployment files with a read-only SSH key. It applied the version I selected in Git.",
        pt: "Defini uma versão fixa da imagem num segundo repositório privado. Uma nova compilação, por si só, não alterava a versão em execução. O Argo CD leu os ficheiros de implementação com uma chave SSH só de leitura. Aplicou a versão que escolhi no Git.",
        lu: "Ech hunn an engem zweete private Repository eng fest Versioun vum Image uginn. En neie Build eleng konnt déi aktiv Versioun net änneren. Argo CD huet d’Fichiere mat engem SSH-Schlëssel mat Liesrecht gelies. Et huet déi Versioun agesat, déi ech a Git ausgewielt hat.",
        de: "Ich habe in einem zweiten privaten Repository eine feste Image-Version angegeben. Ein neuer Build allein konnte die laufende Version nicht ändern. Argo CD las die Deployment-Dateien mit einem SSH-Schlüssel mit reinem Lesezugriff. Es übernahm die Version, die ich in Git ausgewählt hatte.",
        fr: "J’ai indiqué une version précise de l’image dans un second dépôt privé. Une nouvelle compilation seule ne changeait pas la version en service. Argo CD lisait les fichiers de déploiement avec une clé SSH en lecture seule. Il appliquait la version que j’avais choisie dans Git."
    },
    "project.hybrid-cloud-devops.git.secrets": {
        en: "I stored the registry credentials in GitHub Actions secrets and a Kubernetes Secret. I kept the credentials out of both repositories.",
        pt: "Guardei as credenciais do registo nos segredos do GitHub Actions e num Secret do Kubernetes. Mantive as credenciais fora dos dois repositórios.",
        lu: "Ech hunn d’Zougangsdate fir de Registry a GitHub Actions Secrets an an engem Kubernetes Secret gespäichert. Ech hunn dës Donnéeën a kengem vun deenen zwee Repositories gespäichert.",
        de: "Ich habe die Zugangsdaten der Registry in GitHub Actions Secrets und einem Kubernetes Secret gespeichert. Die Zugangsdaten blieben außerhalb beider Repositories.",
        fr: "J’ai enregistré les identifiants du registre dans les secrets de GitHub Actions et dans un Secret Kubernetes. J’ai conservé ces identifiants hors des deux dépôts."
    },
    "project.hybrid-cloud-devops.services.title": {
        en: "Health checks and network access",
        pt: "Verificações de estado e acesso à rede",
        lu: "Zoustandskontrollen an Netzzougang",
        de: "Zustandsprüfungen und Netzwerkzugriff",
        fr: "Contrôles de santé et accès réseau"
    },
    "project.hybrid-cloud-devops.services.probes": {
        en: "The Go backend had no <code>/health</code> endpoint. I used <code>/api/telemetry</code> for the readiness and liveness checks. I used <code>/</code> for the React frontend on Nginx.",
        pt: "O backend em Go não tinha a rota <code>/health</code>. Usei <code>/api/telemetry</code> para verificar se o backend respondia e se podia receber pedidos. Usei <code>/</code> para o frontend em React no Nginx.",
        lu: "De Backend a Go hat keen Endpunkt <code>/health</code>. Ech hunn <code>/api/telemetry</code> fir d’Readiness- an d’Liveness-Kontrolle benotzt. Fir de React-Frontend op Nginx hunn ech <code>/</code> benotzt.",
        de: "Das Go-Backend hatte keinen Endpunkt <code>/health</code>. Für die Readiness- und Liveness-Prüfungen habe ich <code>/api/telemetry</code> verwendet. Für das React-Frontend auf Nginx habe ich <code>/</code> verwendet.",
        fr: "Le backend en Go n’avait pas de route <code>/health</code>. J’ai utilisé <code>/api/telemetry</code> pour les sondes de disponibilité et de vitalité. Pour le frontend React sur Nginx, j’ai utilisé <code>/</code>."
    },
    "project.hybrid-cloud-devops.services.network": {
        en: "The lab network had no spare IP addresses for a load balancer. I used NodePort to reach each service through a port on the nodes.",
        pt: "A rede do laboratório não tinha endereços IP disponíveis para um balanceador de carga. Usei o NodePort para aceder a cada serviço por uma porta nos nós.",
        lu: "Am lokale Reseau ware keng IP-Adresse méi fräi fir e Load Balancer. Mat NodePort konnt ech all Service iwwer en eegene Port op de Kniet erreechen.",
        de: "Im Labornetz gab es keine freien IP-Adressen für einen Load Balancer. Über NodePort konnte ich jeden Dienst über einen eigenen Port auf den Knoten erreichen.",
        fr: "Le réseau du laboratoire n’avait plus d’adresses IP disponibles pour un répartiteur de charge. J’ai utilisé NodePort pour accéder à chaque service via un port sur les nœuds."
    },
    "project.hybrid-cloud-devops.monitor.title": {
        en: "Monitoring in Grafana",
        pt: "Monitorização no Grafana",
        lu: "Iwwerwaachung mat Grafana",
        de: "Überwachung mit Grafana",
        fr: "Supervision avec Grafana"
    },
    "project.hybrid-cloud-devops.monitor.body": {
        en: "Argo CD installed the <code>kube-prometheus-stack</code> Helm chart. I set Prometheus to keep metrics for seven days. I created the <strong>Mission Control Pods</strong> dashboard in Grafana to check CPU and memory use per pod.",
        pt: "O Argo CD instalou o chart Helm <code>kube-prometheus-stack</code>. Configurei o Prometheus para guardar as métricas durante sete dias. Criei o painel <strong>Mission Control Pods</strong> no Grafana para consultar o consumo de CPU e memória de cada pod.",
        lu: "Argo CD huet den Helm-Chart <code>kube-prometheus-stack</code> installéiert. Ech hunn de Prometheus esou agestallt, datt en d’Moosswäerter siwen Deeg späichert. Ech hunn am Grafana den Dashboard <strong>Mission Control Pods</strong> fir de CPU- a Späicherverbrauch vun all Pod erstallt.",
        de: "Argo CD installierte das Helm-Chart <code>kube-prometheus-stack</code>. Ich habe in Prometheus eine Aufbewahrungszeit von sieben Tagen eingestellt. In Grafana habe ich das Dashboard <strong>Mission Control Pods</strong> für die CPU- und Speichernutzung jedes Pods erstellt.",
        fr: "Argo CD a installé le chart Helm <code>kube-prometheus-stack</code>. J’ai configuré Prometheus pour conserver les mesures pendant sept jours. J’ai créé le tableau de bord <strong>Mission Control Pods</strong> dans Grafana pour suivre la consommation de processeur et de mémoire par pod."
    },
    "project.hybrid-cloud-devops.monitor.storage": {
        en: "I gave Prometheus, Grafana and Alertmanager persistent volumes on the local nodes. These volumes let each tool keep its data across pod restarts.",
        pt: "Configurei volumes persistentes nos nós locais para o Prometheus, o Grafana e o Alertmanager. Estes volumes permitem que cada ferramenta conserve os dados quando um pod reinicia.",
        lu: "Ech hu fir Prometheus, Grafana an Alertmanager permanent Volumen op de lokale Kniet ageriicht. Esou konnt all Programm seng Donnéeë behalen, wann e Pod nei gestart ass.",
        de: "Ich habe für Prometheus, Grafana und Alertmanager persistente Volumes auf den lokalen Knoten eingerichtet. Damit behielt jedes Programm seine Daten auch bei einem Pod-Neustart.",
        fr: "J’ai configuré des volumes persistants sur les nœuds locaux pour Prometheus, Grafana et Alertmanager. Ces volumes permettent à chaque outil de conserver ses données lors du redémarrage d’un pod."
    },
    "project.hybrid-cloud-devops.monitor.queries": {
        en: "PromQL queries for both panels",
        pt: "Consultas PromQL dos dois painéis",
        lu: "PromQL-Ofroe fir béid Diagrammer",
        de: "PromQL-Abfragen für beide Diagramme",
        fr: "Requêtes PromQL des deux graphiques"
    },
    "project.hybrid-cloud-devops.monitor.cpu": {
        en: "CPU use per pod over five minutes",
        pt: "Consumo de CPU por pod em cinco minutos",
        lu: "CPU-Verbrauch pro Pod iwwer fënnef Minutten",
        de: "CPU-Nutzung pro Pod über fünf Minuten",
        fr: "Utilisation du processeur par pod sur cinq minutes"
    },
    "project.hybrid-cloud-devops.monitor.memory": {
        en: "Memory use per pod in bytes",
        pt: "Memória por pod em bytes",
        lu: "Späicherverbrauch pro Pod a Bytes",
        de: "Speichernutzung pro Pod in Bytes",
        fr: "Mémoire utilisée par pod en octets"
    },
    "project.hybrid-cloud-devops.checks.title": {
        en: "Rebuilding the cluster and testing the rollout",
        pt: "Reconstrução do cluster e teste da atualização",
        lu: "De Cluster nei opbauen an den Update testen",
        de: "Cluster neu aufbauen und Rollout testen",
        fr: "Reconstruction du cluster et test du déploiement"
    },
    "project.hybrid-cloud-devops.checks.rebuild": {
        en: "Rebuild",
        pt: "Recriação",
        lu: "Neiinstallatioun",
        de: "Neuaufbau",
        fr: "Recréation"
    },
    "project.hybrid-cloud-devops.checks.rebuild.result": {
        en: "I deleted the three virtual machines and recreated them with Terraform. I connected to each machine over SSH.",
        pt: "Eliminei as três máquinas virtuais e voltei a criá-las com o Terraform. Liguei-me a cada máquina por SSH.",
        lu: "Ech hunn déi dräi virtuell Maschinne geläscht a mat Terraform nei erstallt. Ech hu mech iwwer SSH mat all Maschinn verbonnen.",
        de: "Ich habe die drei virtuellen Maschinen gelöscht und mit Terraform neu erstellt. Ich habe mich über SSH mit jeder Maschine verbunden.",
        fr: "J’ai supprimé les trois machines virtuelles et je les ai recréées avec Terraform. Je me suis connecté à chacune en SSH."
    },
    "project.hybrid-cloud-devops.checks.cluster": {
        en: "Cluster",
        pt: "Cluster",
        lu: "Cluster",
        de: "Cluster",
        fr: "Cluster"
    },
    "project.hybrid-cloud-devops.checks.cluster.result": {
        en: "All three nodes reported <code>Ready</code>. All system pods reported <code>Running</code>.",
        pt: "Os três nós indicaram o estado <code>Ready</code>. Todos os pods do sistema indicaram o estado <code>Running</code>.",
        lu: "Déi dräi Kniet haten de Status <code>Ready</code>. All Systempod hat de Status <code>Running</code>.",
        de: "Alle drei Knoten meldeten <code>Ready</code>. Alle System-Pods meldeten <code>Running</code>.",
        fr: "Les trois nœuds indiquaient <code>Ready</code>. Tous les pods système indiquaient <code>Running</code>."
    },
    "project.hybrid-cloud-devops.checks.storage": {
        en: "Storage",
        pt: "Armazenamento",
        lu: "Späicher",
        de: "Speicher",
        fr: "Stockage"
    },
    "project.hybrid-cloud-devops.checks.storage.result": {
        en: "The test volume claim reached the <code>Bound</code> state on <code>local-path</code>.",
        pt: "O pedido de volume de teste atingiu o estado <code>Bound</code> com <code>local-path</code>.",
        lu: "D’Ufro fir den Testvolume krut de Status <code>Bound</code> mat <code>local-path</code>.",
        de: "Die Testanforderung für ein Volume erreichte mit <code>local-path</code> den Status <code>Bound</code>.",
        fr: "La demande de volume de test a atteint l’état <code>Bound</code> avec <code>local-path</code>."
    },
    "project.hybrid-cloud-devops.checks.dns.result": {
        en: "The cluster DNS resolved the name of the Kubernetes service.",
        pt: "O DNS do cluster resolveu o nome do serviço Kubernetes.",
        lu: "Den DNS vum Cluster huet den Numm vum Kubernetes-Service opgeléist.",
        de: "Der DNS-Dienst im Cluster löste den Namen des Kubernetes-Dienstes auf.",
        fr: "Le DNS du cluster a résolu le nom du service Kubernetes."
    },
    "project.hybrid-cloud-devops.checks.registry": {
        en: "Registry",
        pt: "Registo",
        lu: "Registry",
        de: "Registry",
        fr: "Registre"
    },
    "project.hybrid-cloud-devops.checks.registry.result": {
        en: "I pushed a test image to Azure. I pulled the image and then deleted it from the registry.",
        pt: "Enviei uma imagem de teste para o Azure. Descarreguei a imagem e depois eliminei-a do registo.",
        lu: "Ech hunn en Testimage op Azure eropgelueden. Ech hunn den Image erofgelueden an duerno aus dem Registry geläscht.",
        de: "Ich habe ein Test-Image nach Azure hochgeladen. Dann habe ich es heruntergeladen und aus der Registry gelöscht.",
        fr: "J’ai envoyé une image de test dans Azure. Je l’ai téléchargée, puis supprimée du registre."
    },
    "project.hybrid-cloud-devops.checks.filters": {
        en: "Build filters",
        pt: "Filtros de compilação",
        lu: "Build-Filter",
        de: "Build-Filter",
        fr: "Filtres de compilation"
    },
    "project.hybrid-cloud-devops.checks.filters.result": {
        en: "I changed each folder separately. Each change started only its own workflow.",
        pt: "Alterei cada pasta em separado. Cada alteração iniciou apenas o fluxo de trabalho da respetiva pasta.",
        lu: "Ech hunn all Dossier eenzel geännert. All Ännerung huet just de Workflow fir dee betreffenden Dossier gestart.",
        de: "Ich habe jeden Ordner einzeln geändert. Jede Änderung startete nur den zugehörigen Workflow.",
        fr: "J’ai modifié chaque dossier séparément. Chaque modification a lancé uniquement le workflow du dossier concerné."
    },
    "project.hybrid-cloud-devops.checks.release": {
        en: "Release",
        pt: "Versão",
        lu: "Versioun",
        de: "Version",
        fr: "Version"
    },
    "project.hybrid-cloud-devops.checks.release.result": {
        en: "The web page showed v1.0.2 and live data. The pod restart count stayed at zero.",
        pt: "A página web mostrou a versão v1.0.2 e dados em tempo real. O número de reinícios dos pods manteve-se em zero.",
        lu: "D’Websäit huet v1.0.2 a Live-Donnéeë gewisen. D’Zuel vun de Pod-Neistarten ass op null bliwwen.",
        de: "Die Webseite zeigte v1.0.2 und Live-Daten an. Der Zähler für Pod-Neustarts blieb bei null.",
        fr: "La page web a affiché la version v1.0.2 et les données en temps réel. Le compteur de redémarrages des pods est resté à zéro."
    },
    "project.hybrid-cloud-devops.end.title": {
        en: "After the test",
        pt: "Depois do teste",
        lu: "Nom Test",
        de: "Nach dem Test",
        fr: "Après le test"
    },
    "project.hybrid-cloud-devops.end.body": {
        en: "I used Terraform to delete the private registry and its resource group in Azure. I also deleted the three virtual machines. This freed 24 GB of RAM on the local server.",
        pt: "Usei o Terraform para eliminar o registo privado e o respetivo grupo de recursos no Azure. Também eliminei as três máquinas virtuais. Assim, libertei 24 GB de RAM no servidor local.",
        lu: "Ech hu mat Terraform de private Registry a seng Ressourcegrupp op Azure geläscht. Ech hunn och déi dräi virtuell Maschinne geläscht. Domat hunn ech 24 GB RAM um lokale Server fräigemaach.",
        de: "Mit Terraform habe ich die private Registry und ihre Ressourcengruppe in Azure gelöscht. Ich habe auch die drei virtuellen Maschinen gelöscht. So habe ich auf dem lokalen Server 24 GB RAM freigegeben.",
        fr: "J’ai utilisé Terraform pour supprimer le registre privé et son groupe de ressources dans Azure. J’ai aussi supprimé les trois machines virtuelles. Cette opération a libéré 24 Go de mémoire vive sur le serveur local."
    },
    "project.hybrid-cloud-devops.release.service": {
        en: "Component",
        pt: "Componente",
        lu: "Komponent",
        de: "Komponente",
        fr: "Composant"
    },
    "project.hybrid-cloud-devops.release.before": {
        en: "Before",
        pt: "Antes",
        lu: "Virdrun",
        de: "Vorher",
        fr: "Avant"
    },
    "project.hybrid-cloud-devops.release.after": {
        en: "After",
        pt: "Depois",
        lu: "Duerno",
        de: "Nachher",
        fr: "Après"
    },
    "project.hybrid-cloud-devops.release.backendPods": {
        en: "3 pods",
        pt: "3 pods",
        lu: "3 Pods",
        de: "3 Pods",
        fr: "3 pods"
    },
    "project.hybrid-cloud-devops.release.frontendPods": {
        en: "2 pods",
        pt: "2 pods",
        lu: "2 Pods",
        de: "2 Pods",
        fr: "2 pods"
    },
    "project.hybrid-cloud-devops.release.result": {
        en: "Mission Control showed live data throughout the update.",
        pt: "O Mission Control mostrou dados em tempo real durante toda a atualização.",
        lu: "Mission Control huet wärend dem ganzen Update Live-Donnéeë gewisen.",
        de: "Mission Control zeigte während des gesamten Updates Live-Daten an.",
        fr: "Mission Control a affiché les données en temps réel pendant toute la mise à jour."
    },
    "project.hybrid-cloud-devops.release.title": {
        en: "From Git to Kubernetes",
        pt: "Do Git ao Kubernetes",
        lu: "Vu Git op Kubernetes",
        de: "Von Git zu Kubernetes",
        fr: "De Git à Kubernetes"
    },
    "project.hybrid-cloud-devops.story.title": {
        en: "Hybrid Cloud DevOps",
        pt: "Hybrid Cloud DevOps",
        lu: "Hybrid Cloud DevOps",
        de: "Hybrid Cloud DevOps",
        fr: "Hybrid Cloud DevOps"
    },
    "project.hybrid-cloud-devops.story.lead": {
        en: "In a Devoteam workshop, I built a Kubernetes cluster on an on-premises Proxmox server and connected it to Azure. During a software update, the Mission Control dashboard kept showing new readings.",
        pt: "Num workshop da Devoteam, criei um cluster Kubernetes num servidor Proxmox local e liguei-o ao Azure. Durante uma atualização, o painel do Mission Control continuou a mostrar novas leituras.",
        lu: "An engem Workshop vun Devoteam hunn ech e Kubernetes-Cluster op engem lokale Proxmox-Server opgebaut a mat Azure verbonnen. Wärend engem Update huet den Tableau vu Mission Control weider nei Wäerter gewisen.",
        de: "In einem Devoteam-Workshop habe ich einen Kubernetes-Cluster auf einem lokalen Proxmox-Server aufgebaut und mit Azure verbunden. Während eines Updates zeigte das Mission-Control-Dashboard weiter neue Messwerte an.",
        fr: "Lors d’un atelier Devoteam, j’ai créé un cluster Kubernetes sur un serveur Proxmox local et je l’ai relié à Azure. Pendant une mise à jour, le tableau de bord Mission Control a continué à afficher de nouvelles mesures."
    },
    "project.hybrid-cloud-devops.story.work": {
        en: "I separated the build from the rollout. GitHub Actions stored each build in Azure. I picked the version in Git, and Argo CD deployed it to the Kubernetes cluster on Proxmox.",
        pt: "Separei a criação de cada versão da sua publicação. O GitHub Actions guardava cada versão no Azure. Eu escolhia a versão no Git e o Argo CD instalava-a no cluster Kubernetes do Proxmox.",
        lu: "Ech hunn de Build vum Deployment getrennt. GitHub Actions huet all Build an Azure gespäichert. Ech hunn d’Versioun am Git gewielt an Argo CD huet se op de Kubernetes-Cluster um Proxmox installéiert.",
        de: "Ich habe Build und Bereitstellung getrennt. GitHub Actions speicherte jeden Build in Azure. Ich wählte die Version in Git aus und Argo CD stellte sie im Kubernetes-Cluster auf Proxmox bereit.",
        fr: "J’ai séparé la création des versions de leur mise en ligne. GitHub Actions déposait chaque version dans Azure. Je choisissais la version dans Git et Argo CD la déployait sur le cluster Kubernetes hébergé sur Proxmox."
    },
    "project.hybrid-cloud-devops.story.problem": {
        en: "Keep the readings coming",
        pt: "Manter os dados a chegar",
        lu: "D’Miesswäerter musse weider ukommen",
        de: "Die Messwerte müssen weiter ankommen",
        fr: "Continuer à recevoir les mesures"
    },
    "project.hybrid-cloud-devops.story.role": {
        en: "How I controlled the rollout",
        pt: "Como controlei a atualização",
        lu: "Wéi ech den Update gesteiert hunn",
        de: "Wie ich das Update gesteuert habe",
        fr: "Comment j’ai piloté le déploiement"
    },
    "project.hybrid-cloud-devops.story.result": {
        en: "What I verified",
        pt: "O que verifiquei",
        lu: "Wat ech iwwerpréift hunn",
        de: "Was ich überprüft habe",
        fr: "Ce que j’ai vérifié"
    },
    "project.hybrid-cloud-devops.demo.title": {
        en: "Mission Control",
        pt: "Mission Control",
        lu: "Mission Control",
        de: "Mission Control",
        fr: "Mission Control"
    },
    "project.hybrid-cloud-devops.demo.intro": {
        en: "Start the simulation. Watch the readings as Kubernetes replaces each copy of the data service.",
        pt: "Inicia a simulação. Observa as leituras enquanto o Kubernetes substitui cada cópia do serviço de dados.",
        lu: "Start eng Simulatioun. Kuck wéi d’Wäerter sech änneren, wärend Kubernetes all Kopie vum Dateservice ersetzt.",
        de: "Starte die Simulation. Beobachte die Messwerte, während Kubernetes die Kopien des Datendienstes ersetzt.",
        fr: "Lancez la simulation. Observez les mesures pendant que Kubernetes remplace chaque copie du service de données."
    },
    "project.hybrid-cloud-devops.demo.start": {
        en: "Deploy update",
        pt: "Iniciar atualização",
        lu: "Update starten",
        de: "Update starten",
        fr: "Déployer la mise à jour"
    },
    "project.hybrid-cloud-devops.demo.replay": {
        en: "Replay update",
        pt: "Repetir atualização",
        lu: "Nach eng Kéier",
        de: "Erneut abspielen",
        fr: "Rejouer la mise à jour"
    },
    "project.hybrid-cloud-devops.demo.progress": {
        en: "Copies updated",
        pt: "Cópias atualizadas",
        lu: "Aktualiséiert Kopien",
        de: "Aktualisierte Kopien",
        fr: "Copies mises à jour"
    },
    "project.hybrid-cloud-devops.demo.readings": {
        en: "Simulated readings",
        pt: "Leituras simuladas",
        lu: "Simuléiert Miesswäerter",
        de: "Simulierte Messwerte",
        fr: "Mesures simulées"
    },
    "project.hybrid-cloud-devops.demo.done": {
        en: "All three copies now run v1.0.2. The dashboard kept receiving data.",
        pt: "As três cópias já executam a versão 1.0.2. O painel continuou a receber dados.",
        lu: "All dräi Kopië lafen elo mat der Versioun 1.0.2. Den Tableau krut déi ganzen Zäit nei Donnéeën.",
        de: "Alle drei Kopien laufen jetzt mit v1.0.2. Das Dashboard hat durchgehend Daten empfangen.",
        fr: "Les trois copies utilisent maintenant la version 1.0.2. Le tableau de bord a continué à recevoir des données."
    },
    "project.hybrid-cloud-devops.path.build": {
        en: "Build the image",
        pt: "Criar a imagem",
        lu: "Image bauen",
        de: "Image erstellen",
        fr: "Créer l’image"
    },
    "project.hybrid-cloud-devops.path.sync": {
        en: "Select the version",
        pt: "Escolher a versão",
        lu: "Versioun auswielen",
        de: "Version auswählen",
        fr: "Choisir la version"
    },
    "project.hybrid-cloud-devops.path.roll": {
        en: "Roll out with Kubernetes",
        pt: "Atualizar com Kubernetes",
        lu: "Update mat Kubernetes",
        de: "Update mit Kubernetes",
        fr: "Déployer avec Kubernetes"
    },
    "project.hybrid-cloud-devops.path.buildText": {
        en: "I changed the Go backend. GitHub Actions built only that image and pushed v1.0.2 to Azure Container Registry. The cluster on Proxmox still ran v1.0.1.",
        pt: "Alterei o backend em Go. O GitHub Actions criou apenas essa imagem e enviou a versão 1.0.2 para o Azure Container Registry. No cluster do Proxmox, a versão 1.0.1 continuou ativa.",
        lu: "Ech hunn de Go-Backend geännert. GitHub Actions huet nëmmen dësen Image gebaut an d’Versioun 1.0.2 an den Azure Container Registry geschéckt. Um Cluster um Proxmox ass nach d’Versioun 1.0.1 gelaf.",
        de: "Ich änderte das Go-Backend. GitHub Actions erstellte nur dieses Image und übertrug v1.0.2 in die Azure Container Registry. Im Cluster auf Proxmox lief weiter v1.0.1.",
        fr: "J’ai modifié le backend en Go. GitHub Actions a créé uniquement cette image et envoyé la version 1.0.2 dans Azure Container Registry. Sur le cluster Proxmox, la version 1.0.1 tournait toujours."
    },
    "project.hybrid-cloud-devops.path.syncText": {
        en: "I set the backend version to v1.0.2 in a separate Git repository. Argo CD read the change and applied it to my Kubernetes cluster.",
        pt: "Defini a versão 1.0.2 do backend num repositório Git separado. O Argo CD leu a alteração e aplicou-a ao meu cluster Kubernetes.",
        lu: "Ech hunn d’Versioun vum Backend an engem separate Git-Repository op 1.0.2 gesat. Argo CD huet d’Ännerung gelies an op mäi Kubernetes-Cluster applizéiert.",
        de: "In einem separaten Git-Repository setzte ich die Backend-Version auf v1.0.2. Argo CD las die Änderung und übernahm sie in meinen Kubernetes-Cluster.",
        fr: "J’ai fixé la version du backend à 1.0.2 dans un dépôt Git distinct. Argo CD a lu la modification et l’a appliquée à mon cluster Kubernetes."
    },
    "project.hybrid-cloud-devops.path.rollText": {
        en: "Kubernetes pulled the image from Azure and replaced the three backend pods in stages. Both React pods stayed on v1.0.1.",
        pt: "O Kubernetes obteve a imagem do Azure e substituiu os três pods do backend por etapas. Os dois pods do React mantiveram a versão 1.0.1.",
        lu: "Kubernetes huet den Image vun Azure erofgelueden an déi dräi Backend-Pods noeneen ersat. Béid React-Pods sinn op der Versioun 1.0.1 bliwwen.",
        de: "Kubernetes lud das Image aus Azure und ersetzte die drei Backend-Pods schrittweise. Beide React-Pods blieben auf v1.0.1.",
        fr: "Kubernetes a récupéré l’image depuis Azure et remplacé les trois pods du backend par étapes. Les deux pods React sont restés à la version 1.0.1."
    },
    "project.hybrid-cloud-devops.map.layout": {
        en: "All three nodes ran on one physical server with Proxmox VE 9.2. I used Kubernetes v1.36.4.",
        pt: "Os três nós funcionavam num único servidor físico com Proxmox VE 9.2. Usei o Kubernetes v1.36.4.",
        lu: "All dräi Node sinn op engem physesche Server mat Proxmox VE 9.2 gelaf. Ech hunn Kubernetes v1.36.4 benotzt.",
        de: "Alle drei Knoten liefen auf einem physischen Server mit Proxmox VE 9.2. Ich verwendete Kubernetes v1.36.4.",
        fr: "Les trois nœuds fonctionnaient sur un seul serveur physique avec Proxmox VE 9.2. J’ai utilisé Kubernetes v1.36.4."
    },
    "project.hybrid-cloud-devops.git.rollout": {
        en: "For the Go update, I changed only the backend image tag to v1.0.2. Kubernetes pulled the image from Azure Container Registry and replaced the three backend pods one at a time. Both React pods kept running v1.0.1.",
        pt: "Para atualizar o serviço Go, alterei apenas a etiqueta da imagem do backend para v1.0.2. O Kubernetes obteve a imagem do Azure Container Registry e substituiu os três pods do backend um a um. Os dois pods React continuaram a executar a versão v1.0.1.",
        lu: "Fir de Go-Service ze aktualiséieren, hunn ech just den Tag vum Backend-Image op v1.0.2 gesat. Kubernetes huet den Image aus dem Azure Container Registry gelueden an déi dräi Backend-Pods een nom aneren ersat. Déi zwee React-Pods si mat der Versioun v1.0.1 weidergelaf.",
        de: "Für das Go-Update habe ich nur den Tag des Backend-Images auf v1.0.2 gesetzt. Kubernetes hat das Image aus der Azure Container Registry geladen und die drei Backend-Pods nacheinander ersetzt. Beide React-Pods liefen weiter mit v1.0.1.",
        fr: "Pour mettre à jour le service Go, j’ai uniquement changé le tag de l’image du backend en v1.0.2. Kubernetes a téléchargé l’image depuis Azure Container Registry et remplacé les trois pods du backend un par un. Les deux pods React ont continué à exécuter la version v1.0.1."
    }
});
