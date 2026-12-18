Object.assign(translations, {
    "project.gcp-infrastructure-challenge.title": {
        en: "Google Cloud Website and Private Backup",
        pt: "Site no Google Cloud com cópia privada",
        lu: "Websäit op Google Cloud mat privater Kopie",
        de: "Website auf Google Cloud mit privater Sicherung",
        fr: "Site web sur Google Cloud avec sauvegarde privée"
    },
    "project.gcp-infrastructure-challenge.lead": {
        en: "I put a public website on a Compute Engine virtual machine in Google Cloud. A copy of the page went to a private Cloud Storage bucket.",
        pt: "Coloquei um site público numa máquina virtual do Compute Engine no Google Cloud. Uma cópia da página foi para um bucket privado do Cloud Storage.",
        lu: "Ech hunn eng ëffentlech Websäit op eng virtuell Maschinn vu Compute Engine a Google Cloud gesat. Eng Kopie vun der Säit ass an e private Bucket vu Cloud Storage gaangen.",
        de: "Ich habe eine öffentliche Website auf einer virtuellen Maschine von Compute Engine in Google Cloud bereitgestellt. Eine Kopie der Seite kam in einen privaten Bucket von Cloud Storage.",
        fr: "J’ai mis un site web public sur une machine virtuelle Compute Engine dans Google Cloud. Une copie de la page est allée dans un bucket Cloud Storage privé."
    },
    "project.gcp-infrastructure-challenge.work": {
        en: "This was an individual school lab in a temporary Google Cloud sandbox. The brief set the names, the network range and the firewall rule. I built each part, tested it against the brief and recorded the evidence in a report.",
        pt: "Foi um laboratório escolar individual num ambiente temporário (sandbox) do Google Cloud. O enunciado definiu os nomes, a gama de rede e a regra de firewall. Criei cada parte, testei-a segundo o enunciado e registei as provas num relatório.",
        lu: "Dëst war en individuelle Schoullabo an enger temporärer Sandbox vu Google Cloud. D’Aufgab huet d’Nimm, de Netzwierkberäich an d’Firewallregel festgeluecht. Ech hunn all Deel opgebaut, no der Aufgab getest an d’Beweiser an engem Bericht festgehalen.",
        de: "Das war ein Einzellabor in der Schule, in einer temporären Sandbox von Google Cloud. Die Aufgabe legte die Namen, den Netzwerkbereich und die Firewallregel fest. Ich habe jeden Teil aufgebaut, nach der Aufgabe getestet und die Nachweise in einem Bericht festgehalten.",
        fr: "C’était un lab scolaire individuel dans un bac à sable temporaire de Google Cloud. Le sujet fixait les noms, la plage réseau et la règle de pare-feu. J’ai construit chaque partie, je l’ai testée selon le sujet et j’ai consigné les preuves dans un rapport."
    },

    "project.gcp-infrastructure-challenge.flow.title": {
        en: "Two paths, two rules",
        pt: "Dois caminhos, duas regras",
        lu: "Zwee Weeër, zwou Reegelen",
        de: "Zwei Wege, zwei Regeln",
        fr: "Deux chemins, deux règles"
    },
    "project.gcp-infrastructure-challenge.flow.intro": {
        en: "Visitors reach the website through one firewall rule. The backup takes a separate path to private storage. Pick a path.",
        pt: "Os visitantes chegam ao site através de uma regra de firewall. A cópia de segurança segue outro caminho até ao armazenamento privado. Escolha um caminho.",
        lu: "D’Visiteuren erreechen d’Websäit iwwer eng Firewallregel. D’Sécherung hëlt en anere Wee bis an de private Späicher. Wiel e Wee.",
        de: "Besucher erreichen die Website über eine Firewallregel. Die Sicherung nimmt einen eigenen Weg zum privaten Speicher. Wählen Sie einen Weg.",
        fr: "Les visiteurs accèdent au site par une seule règle de pare-feu. La sauvegarde suit un autre chemin vers le stockage privé. Choisissez un chemin."
    },
    "project.gcp-infrastructure-challenge.flow.site": {
        en: "Open the website",
        pt: "Abrir o site",
        lu: "D’Websäit opmaachen",
        de: "Website öffnen",
        fr: "Ouvrir le site"
    },
    "project.gcp-infrastructure-challenge.flow.backup": {
        en: "Back up the page",
        pt: "Copiar a página",
        lu: "D’Säit sécheren",
        de: "Seite sichern",
        fr: "Sauvegarder la page"
    },
    "project.gcp-infrastructure-challenge.flow.siteText": {
        en: "The firewall lets web traffic on port 80 reach only the server with the web tag. Nginx on that server returns the page.",
        pt: "A firewall só deixa o tráfego web na porta 80 chegar ao servidor com a etiqueta web. O Nginx nesse servidor devolve a página.",
        lu: "D’Firewall léisst Webverkéier um Port 80 just bei de Server mat der Web-Etikett. Nginx op deem Server schéckt d’Säit zréck.",
        de: "Die Firewall lässt Webverkehr auf Port 80 nur zum Server mit dem Web-Tag durch. Nginx auf diesem Server liefert die Seite aus.",
        fr: "Le pare-feu laisse le trafic web sur le port 80 atteindre uniquement le serveur qui porte le tag web. Nginx sur ce serveur renvoie la page."
    },
    "project.gcp-infrastructure-challenge.flow.backupText": {
        en: "Cloud Shell downloads the public page and uploads the copy to the bucket. The bucket stays closed to the public.",
        pt: "O Cloud Shell descarrega a página pública e envia a cópia para o bucket. O bucket continua fechado ao público.",
        lu: "Cloud Shell luet déi ëffentlech Säit erof a lued d’Kopie an de Bucket erop. De Bucket bleift fir de Public zou.",
        de: "Cloud Shell lädt die öffentliche Seite herunter und lädt die Kopie in den Bucket hoch. Der Bucket bleibt für die Öffentlichkeit geschlossen.",
        fr: "Cloud Shell télécharge la page publique et envoie la copie dans le bucket. Le bucket reste fermé au public."
    },

    "project.gcp-infrastructure-challenge.problem.title": {
        en: "A public site with a private copy",
        pt: "Um site público com uma cópia privada",
        lu: "Eng ëffentlech Säit mat enger privater Kopie",
        de: "Eine öffentliche Website mit privater Kopie",
        fr: "Un site public avec une copie privée"
    },
    "project.gcp-infrastructure-challenge.problem": {
        en: "The brief described a small organization that needs a simple public website. The site had to run on Google Cloud in its own network, with only the web port open. A copy of the page had to stay in private storage.",
        pt: "O enunciado descrevia uma pequena organização que precisa de um site público simples. O site tinha de funcionar no Google Cloud, numa rede própria, só com a porta web aberta. Uma cópia da página tinha de ficar num armazenamento privado.",
        lu: "D’Aufgab huet eng kleng Organisatioun beschriwwen, déi eng einfach ëffentlech Websäit brauch. D’Säit huet missen op Google Cloud an engem eegene Netzwierk lafen, mat just dem Webport op. Eng Kopie vun der Säit huet missen an engem private Späicher bleiwen.",
        de: "Die Aufgabe beschrieb eine kleine Organisation, die eine einfache öffentliche Website braucht. Die Website musste auf Google Cloud in einem eigenen Netzwerk laufen, nur mit offenem Webport. Eine Kopie der Seite musste in privatem Speicher bleiben.",
        fr: "Le sujet décrivait une petite organisation qui a besoin d’un site public simple. Le site devait tourner sur Google Cloud dans son propre réseau, avec seulement le port web ouvert. Une copie de la page devait rester dans un stockage privé."
    },
    "project.gcp-infrastructure-challenge.role.title": {
        en: "What I did",
        pt: "O que fiz",
        lu: "Wat ech gemaach hunn",
        de: "Was ich gemacht habe",
        fr: "Ce que j’ai fait"
    },
    "project.gcp-infrastructure-challenge.role": {
        en: "I worked alone in the sandbox. I created the network, the firewall rule, the virtual machine and the storage bucket in the Google Cloud console. I used Cloud Shell for the backup and tested each requirement of the brief.",
        pt: "Trabalhei sozinho na sandbox. Criei a rede, a regra de firewall, a máquina virtual e o bucket de armazenamento na consola do Google Cloud. Usei o Cloud Shell para a cópia de segurança e testei cada requisito do enunciado.",
        lu: "Ech hunn eleng an der Sandbox geschafft. Ech hunn d’Netzwierk, d’Firewallregel, déi virtuell Maschinn an de Bucket an der Google-Cloud-Konsol ugeluecht. Fir d’Sécherung hunn ech Cloud Shell benotzt, an ech hunn all Ufuerderung vun der Aufgab getest.",
        de: "Ich habe allein in der Sandbox gearbeitet. Ich habe das Netzwerk, die Firewallregel, die virtuelle Maschine und den Speicher-Bucket in der Google-Cloud-Konsole angelegt. Für die Sicherung habe ich Cloud Shell benutzt und jede Anforderung der Aufgabe getestet.",
        fr: "J’ai travaillé seul dans le bac à sable. J’ai créé le réseau, la règle de pare-feu, la machine virtuelle et le bucket de stockage dans la console Google Cloud. J’ai utilisé Cloud Shell pour la sauvegarde et j’ai testé chaque exigence du sujet."
    },
    "project.gcp-infrastructure-challenge.result.title": {
        en: "What the tests showed",
        pt: "O que os testes mostraram",
        lu: "Wat d’Tester gewisen hunn",
        de: "Was die Tests zeigten",
        fr: "Ce que les tests ont montré"
    },
    "project.gcp-infrastructure-challenge.result": {
        en: "The website answered over HTTP at the public address of the server. The bucket stayed private, and the backup copy contained my lab code. One check stayed incomplete: the sandbox did not show me the firewall policies above the project.",
        pt: "O site respondeu por HTTP no endereço público do servidor. O bucket ficou privado, e a cópia de segurança continha o meu código de laboratório. Uma verificação ficou incompleta: a sandbox não me mostrou as políticas de firewall acima do projeto.",
        lu: "D’Websäit huet iwwer HTTP op der ëffentlecher Adress vum Server geäntwert. De Bucket ass privat bliwwen, an d’Sécherungskopie hat mäi Labo-Code dran. Ee Test ass onvollstänneg bliwwen: d’Sandbox huet mir d’Firewallpolitiken iwwer dem Projet net gewisen.",
        de: "Die Website antwortete über HTTP an der öffentlichen Adresse des Servers. Der Bucket blieb privat, und die Sicherungskopie enthielt meinen Laborcode. Eine Prüfung blieb unvollständig: Die Sandbox zeigte mir die Firewall-Richtlinien oberhalb des Projekts nicht.",
        fr: "Le site a répondu en HTTP à l’adresse publique du serveur. Le bucket est resté privé, et la copie de sauvegarde contenait mon code de lab. Une vérification est restée incomplète : le bac à sable ne m’a pas montré les stratégies de pare-feu au-dessus du projet."
    },
    "project.gcp-infrastructure-challenge.image.architecture": {
        en: "The architecture from my report. Blue paths reach the server, and the green path writes the backup. I removed the project ID and the address.",
        pt: "A arquitetura do meu relatório. Os caminhos azuis chegam ao servidor, e o caminho verde grava a cópia de segurança. Retirei o ID do projeto e o endereço.",
        lu: "D’Architektur aus mengem Bericht. Déi blo Weeër ginn op de Server, an de gréngen Wee schreift d’Sécherung. Ech hunn d’Projet-ID an d’Adress ewechgeholl.",
        de: "Die Architektur aus meinem Bericht. Die blauen Wege führen zum Server, der grüne Weg schreibt die Sicherung. Die Projekt-ID und die Adresse habe ich entfernt.",
        fr: "L’architecture de mon rapport. Les chemins bleus mènent au serveur, et le chemin vert écrit la sauvegarde. J’ai retiré l’ID du projet et l’adresse."
    },

    "project.gcp-infrastructure-challenge.arch.title": {
        en: "One project, one region",
        pt: "Um projeto, uma região",
        lu: "Ee Projet, eng Regioun",
        de: "Ein Projekt, eine Region",
        fr: "Un projet, une région"
    },
    "project.gcp-infrastructure-challenge.arch.body": {
        en: "All resources ran in one sandbox project in the <code>europe-west1</code> region. The virtual machine ran in the zone <code>europe-west1-b</code>.",
        pt: "Todos os recursos funcionaram num único projeto da sandbox, na região <code>europe-west1</code>. A máquina virtual funcionou na zona <code>europe-west1-b</code>.",
        lu: "All Ressourcen sinn an engem Sandbox-Projet an der Regioun <code>europe-west1</code> gelaf. Déi virtuell Maschinn ass an der Zon <code>europe-west1-b</code> gelaf.",
        de: "Alle Ressourcen liefen in einem Sandbox-Projekt in der Region <code>europe-west1</code>. Die virtuelle Maschine lief in der Zone <code>europe-west1-b</code>.",
        fr: "Toutes les ressources tournaient dans un seul projet du bac à sable, dans la région <code>europe-west1</code>. La machine virtuelle tournait dans la zone <code>europe-west1-b</code>."
    },
    "project.gcp-infrastructure-challenge.arch.col.resource": {
        en: "Resource",
        pt: "Recurso",
        lu: "Ressource",
        de: "Ressource",
        fr: "Ressource"
    },
    "project.gcp-infrastructure-challenge.arch.col.name": {
        en: "Name",
        pt: "Nome",
        lu: "Numm",
        de: "Name",
        fr: "Nom"
    },
    "project.gcp-infrastructure-challenge.arch.col.setting": {
        en: "Settings",
        pt: "Definições",
        lu: "Astellungen",
        de: "Einstellungen",
        fr: "Paramètres"
    },
    "project.gcp-infrastructure-challenge.arch.vpc": {
        en: "VPC network",
        pt: "Rede VPC",
        lu: "VPC-Netzwierk",
        de: "VPC-Netzwerk",
        fr: "Réseau VPC"
    },
    "project.gcp-infrastructure-challenge.arch.vpc.setting": {
        en: "Custom subnet mode",
        pt: "Modo de sub-redes personalizado",
        lu: "Benotzerdefinéierte Subnet-Modus",
        de: "Benutzerdefinierter Subnetzmodus",
        fr: "Mode de sous-réseau personnalisé"
    },
    "project.gcp-infrastructure-challenge.arch.subnet": {
        en: "Subnet",
        pt: "Sub-rede",
        lu: "Subnet",
        de: "Subnetz",
        fr: "Sous-réseau"
    },
    "project.gcp-infrastructure-challenge.arch.subnet.setting": {
        en: "<code>europe-west1</code>, range <code>10.20.10.0/24</code>",
        pt: "<code>europe-west1</code>, gama <code>10.20.10.0/24</code>",
        lu: "<code>europe-west1</code>, Beräich <code>10.20.10.0/24</code>",
        de: "<code>europe-west1</code>, Bereich <code>10.20.10.0/24</code>",
        fr: "<code>europe-west1</code>, plage <code>10.20.10.0/24</code>"
    },
    "project.gcp-infrastructure-challenge.arch.rule": {
        en: "Firewall rule",
        pt: "Regra de firewall",
        lu: "Firewallregel",
        de: "Firewallregel",
        fr: "Règle de pare-feu"
    },
    "project.gcp-infrastructure-challenge.arch.rule.setting": {
        en: "Incoming <code>tcp:80</code> from any address, tag <code>bts-web</code> only",
        pt: "<code>tcp:80</code> de entrada a partir de qualquer endereço, só para a etiqueta <code>bts-web</code>",
        lu: "Erakommend <code>tcp:80</code> vun all Adress, just fir d’Etikett <code>bts-web</code>",
        de: "Eingehend <code>tcp:80</code> von jeder Adresse, nur für das Tag <code>bts-web</code>",
        fr: "<code>tcp:80</code> entrant depuis toute adresse, uniquement pour le tag <code>bts-web</code>"
    },
    "project.gcp-infrastructure-challenge.arch.vm": {
        en: "Virtual machine",
        pt: "Máquina virtual",
        lu: "Virtuell Maschinn",
        de: "Virtuelle Maschine",
        fr: "Machine virtuelle"
    },
    "project.gcp-infrastructure-challenge.arch.vm.setting": {
        en: "<code>e2-micro</code>, Debian 13, 10 GB balanced boot disk, temporary public address",
        pt: "<code>e2-micro</code>, Debian 13, disco de arranque equilibrado de 10 GB, endereço público temporário",
        lu: "<code>e2-micro</code>, Debian 13, equilibréiert Bootdisk vun 10 GB, temporär ëffentlech Adress",
        de: "<code>e2-micro</code>, Debian 13, ausgewogene Bootdisk mit 10 GB, temporäre öffentliche Adresse",
        fr: "<code>e2-micro</code>, Debian 13, disque de démarrage équilibré de 10 Go, adresse publique temporaire"
    },
    "project.gcp-infrastructure-challenge.arch.bucket": {
        en: "Storage bucket",
        pt: "Bucket de armazenamento",
        lu: "Späicher-Bucket",
        de: "Speicher-Bucket",
        fr: "Bucket de stockage"
    },
    "project.gcp-infrastructure-challenge.arch.bucket.name": {
        en: "Not shown, it contains the project ID",
        pt: "Não indicado, contém o ID do projeto",
        lu: "Net gewisen, en enthält d’Projet-ID",
        de: "Nicht gezeigt, er enthält die Projekt-ID",
        fr: "Non affiché, il contient l’ID du projet"
    },
    "project.gcp-infrastructure-challenge.arch.bucket.setting": {
        en: "Standard class, <code>europe-west1</code>, uniform access, public access prevention",
        pt: "Classe Standard, <code>europe-west1</code>, acesso uniforme, prevenção de acesso público",
        lu: "Klass Standard, <code>europe-west1</code>, eenheetlechen Zougang, Schutz géint ëffentlechen Zougang",
        de: "Klasse Standard, <code>europe-west1</code>, einheitlicher Zugriff, Verhinderung des öffentlichen Zugriffs",
        fr: "Classe Standard, <code>europe-west1</code>, accès uniforme, prévention de l’accès public"
    },

    "project.gcp-infrastructure-challenge.network.title": {
        en: "Network and firewall",
        pt: "Rede e firewall",
        lu: "Netzwierk a Firewall",
        de: "Netzwerk und Firewall",
        fr: "Réseau et pare-feu"
    },
    "project.gcp-infrastructure-challenge.network.body": {
        en: "I created the custom VPC network <code>bts-gcp-vpc</code> and the regional subnet <code>bts-web-subnet</code>.",
        pt: "Criei a rede VPC personalizada <code>bts-gcp-vpc</code> e a sub-rede regional <code>bts-web-subnet</code>.",
        lu: "Ech hunn dat personaliséiert VPC-Netzwierk <code>bts-gcp-vpc</code> an de regionale Subnet <code>bts-web-subnet</code> ugeluecht.",
        de: "Ich habe das benutzerdefinierte VPC-Netzwerk <code>bts-gcp-vpc</code> und das regionale Subnetz <code>bts-web-subnet</code> angelegt.",
        fr: "J’ai créé le réseau VPC personnalisé <code>bts-gcp-vpc</code> et le sous-réseau régional <code>bts-web-subnet</code>."
    },
    "project.gcp-infrastructure-challenge.image.network": {
        en: "The console shows custom subnet mode, the region and the IPv4 range.",
        pt: "A consola mostra o modo de sub-redes personalizado, a região e a gama IPv4.",
        lu: "D’Konsol weist de personaliséierte Subnet-Modus, d’Regioun an den IPv4-Beräich.",
        de: "Die Konsole zeigt den benutzerdefinierten Subnetzmodus, die Region und den IPv4-Bereich.",
        fr: "La console montre le mode de sous-réseau personnalisé, la région et la plage IPv4."
    },
    "project.gcp-infrastructure-challenge.network.rule": {
        en: "The rule <code>bts-allow-http</code> allows incoming TCP port 80 from all addresses. It applies only to virtual machines with the network tag <code>bts-web</code>. No other VPC rule opens a port.",
        pt: "A regra <code>bts-allow-http</code> permite a porta TCP 80 de entrada a partir de todos os endereços. Só se aplica a máquinas virtuais com a etiqueta de rede <code>bts-web</code>. Nenhuma outra regra VPC abre uma porta.",
        lu: "D’Regel <code>bts-allow-http</code> erlaabt erakommenden TCP-Port 80 vun allen Adressen. Si gëllt just fir virtuell Maschinne mat der Netzwierk-Etikett <code>bts-web</code>. Keng aner VPC-Regel mécht e Port op.",
        de: "Die Regel <code>bts-allow-http</code> erlaubt eingehenden TCP-Port 80 von allen Adressen. Sie gilt nur für virtuelle Maschinen mit dem Netzwerk-Tag <code>bts-web</code>. Keine andere VPC-Regel öffnet einen Port.",
        fr: "La règle <code>bts-allow-http</code> autorise le port TCP 80 entrant depuis toutes les adresses. Elle s’applique uniquement aux machines virtuelles qui portent le tag réseau <code>bts-web</code>. Aucune autre règle VPC n’ouvre de port."
    },
    "project.gcp-infrastructure-challenge.image.firewall": {
        en: "The only VPC firewall rule targets the web tag and allows tcp:80.",
        pt: "A única regra de firewall VPC visa a etiqueta web e permite tcp:80.",
        lu: "Déi eenzeg VPC-Firewallregel zielt op d’Web-Etikett an erlaabt tcp:80.",
        de: "Die einzige VPC-Firewallregel zielt auf das Web-Tag und erlaubt tcp:80.",
        fr: "La seule règle de pare-feu VPC cible le tag web et autorise tcp:80."
    },
    "project.gcp-infrastructure-challenge.network.http": {
        en: "HTTP was enough for a lab page with no sensitive content. For a production site, I would use HTTPS. I did not open SSH to the internet, because that would expose an administrative login.",
        pt: "O HTTP bastava para uma página de laboratório sem conteúdo sensível. Para um site em produção, usaria HTTPS. Não abri o SSH à internet, porque isso exporia um acesso de administração.",
        lu: "HTTP huet fir eng Labosäit ouni sensibelen Inhalt duergereecht. Fir eng Produktiounssäit géif ech HTTPS benotzen. Ech hunn SSH net fir den Internet opgemaach, well dat en Administratiounslogin bläistelle géif.",
        de: "HTTP reichte für eine Laborseite ohne sensible Inhalte. Für eine Produktionswebsite würde ich HTTPS verwenden. SSH habe ich nicht für das Internet geöffnet, weil das einen Administrationszugang offenlegen würde.",
        fr: "HTTP suffisait pour une page de lab sans contenu sensible. Pour un site en production, j’utiliserais HTTPS. Je n’ai pas ouvert SSH à Internet, car cela exposerait un accès d’administration."
    },

    "project.gcp-infrastructure-challenge.compute.title": {
        en: "The web server",
        pt: "O servidor web",
        lu: "De Webserver",
        de: "Der Webserver",
        fr: "Le serveur web"
    },
    "project.gcp-infrastructure-challenge.compute.body": {
        en: "I created <code>bts-web-vm</code> in the custom subnet and added the <code>bts-web</code> tag. It used an <code>e2-micro</code> machine with Debian 13 and a 10 GB balanced boot disk.",
        pt: "Criei <code>bts-web-vm</code> na sub-rede personalizada e acrescentei a etiqueta <code>bts-web</code>. Usava uma máquina <code>e2-micro</code> com Debian 13 e um disco de arranque equilibrado de 10 GB.",
        lu: "Ech hunn <code>bts-web-vm</code> am personaliséierte Subnet ugeluecht an d’Etikett <code>bts-web</code> derbäigesat. Si hat eng <code>e2-micro</code>-Maschinn mat Debian 13 an enger equilibréierter Bootdisk vun 10 GB.",
        de: "Ich habe <code>bts-web-vm</code> im benutzerdefinierten Subnetz angelegt und das Tag <code>bts-web</code> hinzugefügt. Sie nutzte eine <code>e2-micro</code>-Maschine mit Debian 13 und einer ausgewogenen Bootdisk mit 10 GB.",
        fr: "J’ai créé <code>bts-web-vm</code> dans le sous-réseau personnalisé et j’ai ajouté le tag <code>bts-web</code>. Elle utilisait une machine <code>e2-micro</code> avec Debian 13 et un disque de démarrage équilibré de 10 Go."
    },
    "project.gcp-infrastructure-challenge.image.vm": {
        en: "The creation form shows the machine type, the Debian version and the web tag.",
        pt: "O formulário de criação mostra o tipo de máquina, a versão do Debian e a etiqueta web.",
        lu: "De Formulaire weist de Maschinnentyp, d’Debian-Versioun an d’Web-Etikett.",
        de: "Das Formular zeigt den Maschinentyp, die Debian-Version und das Web-Tag.",
        fr: "Le formulaire de création montre le type de machine, la version de Debian et le tag web."
    },
    "project.gcp-infrastructure-challenge.compute.script": {
        en: "The brief supplied an example startup script. I used it with my lab code in the page. The script installed Nginx, wrote the page to <code>/var/www/html/index.html</code> and started the service. I opened the public address over HTTP and saw my lab code.",
        pt: "O enunciado forneceu um script de arranque de exemplo. Usei-o com o meu código de laboratório na página. O script instalou o Nginx, escreveu a página em <code>/var/www/html/index.html</code> e iniciou o serviço. Abri o endereço público por HTTP e vi o meu código de laboratório.",
        lu: "D’Aufgab huet e Beispill-Startskript ginn. Ech hunn et mat mengem Labo-Code an der Säit benotzt. De Skript huet Nginx installéiert, d’Säit an <code>/var/www/html/index.html</code> geschriwwen an de Service gestart. Ech hunn déi ëffentlech Adress iwwer HTTP opgemaach a mäi Labo-Code gesinn.",
        de: "Die Aufgabe lieferte ein Beispiel-Startskript. Ich habe es mit meinem Laborcode auf der Seite benutzt. Das Skript installierte Nginx, schrieb die Seite nach <code>/var/www/html/index.html</code> und startete den Dienst. Ich öffnete die öffentliche Adresse über HTTP und sah meinen Laborcode.",
        fr: "Le sujet fournissait un exemple de script de démarrage. Je l’ai utilisé avec mon code de lab dans la page. Le script a installé Nginx, écrit la page dans <code>/var/www/html/index.html</code> et démarré le service. J’ai ouvert l’adresse publique en HTTP et j’ai vu mon code de lab."
    },

    "project.gcp-infrastructure-challenge.storage.title": {
        en: "A private bucket",
        pt: "Um bucket privado",
        lu: "E private Bucket",
        de: "Ein privater Bucket",
        fr: "Un bucket privé"
    },
    "project.gcp-infrastructure-challenge.storage.body": {
        en: "I created a Standard bucket in europe-west1. Uniform bucket-level access applies one permission model to the whole bucket. Public access prevention blocks all public grants.",
        pt: "Criei um bucket Standard em europe-west1. O acesso uniforme ao nível do bucket aplica um só modelo de permissões a todo o bucket. A prevenção de acesso público bloqueia qualquer permissão pública.",
        lu: "Ech hunn e Standard-Bucket an europe-west1 ugeluecht. Den eenheetlechen Zougang um Bucket-Niveau gëllt mat engem eenzege Rechtmodell fir de ganze Bucket. De Schutz géint ëffentlechen Zougang blockéiert all ëffentlech Rechter.",
        de: "Ich habe einen Standard-Bucket in europe-west1 angelegt. Der einheitliche Zugriff auf Bucket-Ebene wendet ein einziges Berechtigungsmodell auf den ganzen Bucket an. Die Verhinderung des öffentlichen Zugriffs blockiert alle öffentlichen Freigaben.",
        fr: "J’ai créé un bucket Standard dans europe-west1. L’accès uniforme au niveau du bucket applique un seul modèle d’autorisations à tout le bucket. La prévention de l’accès public bloque toute autorisation publique."
    },
    "project.gcp-infrastructure-challenge.storage.files": {
        en: "I uploaded two text files. <code>readme.txt</code> gives the purpose and the date. <code>operations.txt</code> lists three checks for the web server: the homepage, the Nginx service and the Nginx error log.",
        pt: "Enviei dois ficheiros de texto. <code>readme.txt</code> indica o objetivo e a data. <code>operations.txt</code> lista três verificações para o servidor web: a página inicial, o serviço Nginx e o registo de erros do Nginx.",
        lu: "Ech hunn zwee Textdateien eropgelueden. <code>readme.txt</code> gëtt den Zweck an den Datum un. <code>operations.txt</code> lëscht dräi Kontrolle fir de Webserver op: d’Haaptsäit, de Nginx-Service an den Nginx-Feelerlog.",
        de: "Ich habe zwei Textdateien hochgeladen. <code>readme.txt</code> nennt den Zweck und das Datum. <code>operations.txt</code> listet drei Prüfungen für den Webserver auf: die Startseite, den Nginx-Dienst und das Nginx-Fehlerprotokoll.",
        fr: "J’ai envoyé deux fichiers texte. <code>readme.txt</code> donne l’objectif et la date. <code>operations.txt</code> liste trois contrôles pour le serveur web : la page d’accueil, le service Nginx et le journal d’erreurs de Nginx."
    },
    "project.gcp-infrastructure-challenge.image.bucket": {
        en: "Uniform access, enforced public access prevention and the status Not public.",
        pt: "Acesso uniforme, prevenção de acesso público ativa e o estado Not public (não público).",
        lu: "Eenheetlechen Zougang, aktiven Schutz géint ëffentlechen Zougang an de Status Not public (net ëffentlech).",
        de: "Einheitlicher Zugriff, aktive Verhinderung des öffentlichen Zugriffs und der Status Not public (nicht öffentlich).",
        fr: "Accès uniforme, prévention de l’accès public appliquée et statut Not public (non public)."
    },
    "project.gcp-infrastructure-challenge.image.files": {
        en: "Both text files in the bucket, each marked Not public.",
        pt: "Os dois ficheiros de texto no bucket, cada um marcado como Not public (não público).",
        lu: "Déi zwou Textdateien am Bucket, all eenzel als Not public (net ëffentlech) markéiert.",
        de: "Beide Textdateien im Bucket, jede als Not public (nicht öffentlich) markiert.",
        fr: "Les deux fichiers texte dans le bucket, chacun marqué Not public (non public)."
    },
    "project.gcp-infrastructure-challenge.storage.disk": {
        en: "The boot disk is block storage. It holds Debian, Nginx and the live page. The bucket keeps separate objects. Authorized users can read them when the virtual machine is off.",
        pt: "O disco de arranque é armazenamento em bloco. Contém o Debian, o Nginx e a página em produção. O bucket guarda objetos separados. Os utilizadores autorizados podem lê-los quando a máquina virtual está desligada.",
        lu: "D’Bootdisk ass Blockspäicher. Si enthält Debian, Nginx an déi aktiv Säit. De Bucket hält separat Objeten. Autoriséiert Benotzer kënne se liesen, wann déi virtuell Maschinn aus ass.",
        de: "Die Bootdisk ist Blockspeicher. Sie enthält Debian, Nginx und die aktive Seite. Der Bucket speichert getrennte Objekte. Berechtigte Benutzer können sie lesen, wenn die virtuelle Maschine ausgeschaltet ist.",
        fr: "Le disque de démarrage est un stockage en mode bloc. Il contient Debian, Nginx et la page en ligne. Le bucket garde des objets séparés. Les utilisateurs autorisés peuvent les lire quand la machine virtuelle est éteinte."
    },

    "project.gcp-infrastructure-challenge.backup.title": {
        en: "The backup from Cloud Shell",
        pt: "A cópia de segurança a partir do Cloud Shell",
        lu: "D’Sécherung aus Cloud Shell",
        de: "Die Sicherung aus Cloud Shell",
        fr: "La sauvegarde depuis Cloud Shell"
    },
    "project.gcp-infrastructure-challenge.backup.body": {
        en: "The sandbox did not allow changes to IAM permissions. As the brief suggested, I ran the backup in Cloud Shell. Cloud Shell used the existing sandbox identity, so the virtual machine needed no storage access.",
        pt: "A sandbox não permitia alterar as permissões IAM. Como o enunciado sugeria, fiz a cópia de segurança no Cloud Shell. O Cloud Shell usou a identidade já existente da sandbox, por isso a máquina virtual não precisou de acesso ao armazenamento.",
        lu: "D’Sandbox huet keng Ännerunge vun IAM-Rechter erlaabt. Wéi d’Aufgab et virgeschloen huet, hunn ech d’Sécherung an Cloud Shell gemaach. Cloud Shell huet déi bestoend Identitéit vun der Sandbox benotzt, dofir huet déi virtuell Maschinn keen Zougang zum Späicher gebraucht.",
        de: "Die Sandbox erlaubte keine Änderungen an IAM-Berechtigungen. Wie in der Aufgabe vorgeschlagen, habe ich die Sicherung in Cloud Shell ausgeführt. Cloud Shell nutzte die vorhandene Identität der Sandbox, deshalb brauchte die virtuelle Maschine keinen Speicherzugriff.",
        fr: "Le bac à sable n’autorisait aucune modification des autorisations IAM. Comme le sujet le proposait, j’ai fait la sauvegarde dans Cloud Shell. Cloud Shell utilisait l’identité existante du bac à sable, donc la machine virtuelle n’avait besoin d’aucun accès au stockage."
    },
    "project.gcp-infrastructure-challenge.backup.chain": {
        en: "I joined the commands with <code>&amp;&amp;</code>, so each step runs only when the previous step succeeds. <code>test -s</code> stops the upload if the download is empty. The last command reads the stored copy back and looks for my lab code. Here, variables replace the address, the bucket name and the lab code.",
        pt: "Liguei os comandos com <code>&amp;&amp;</code>, para que cada passo só corra quando o anterior tem êxito. <code>test -s</code> trava o envio se a transferência estiver vazia. O último comando relê a cópia guardada e procura o meu código de laboratório. Aqui, variáveis substituem o endereço, o nome do bucket e o código de laboratório.",
        lu: "Ech hunn d’Befeeler mat <code>&amp;&amp;</code> verbonnen, sou datt all Schrëtt just leeft, wann de Schrëtt virdrun erfollegräich war. <code>test -s</code> stoppt den Upload, wann den Download eidel ass. De leschte Befeel liest déi gespäichert Kopie erëm a sicht mäi Labo-Code. Hei ersetze Variabelen d’Adress, den Numm vum Bucket an de Labo-Code.",
        de: "Ich habe die Befehle mit <code>&amp;&amp;</code> verbunden, damit jeder Schritt nur läuft, wenn der vorherige erfolgreich war. <code>test -s</code> stoppt den Upload, wenn der Download leer ist. Der letzte Befehl liest die gespeicherte Kopie zurück und sucht meinen Laborcode. Hier ersetzen Variablen die Adresse, den Bucket-Namen und den Laborcode.",
        fr: "J’ai relié les commandes avec <code>&amp;&amp;</code>, pour que chaque étape ne s’exécute que si la précédente réussit. <code>test -s</code> arrête l’envoi si le téléchargement est vide. La dernière commande relit la copie stockée et cherche mon code de lab. Ici, des variables remplacent l’adresse, le nom du bucket et le code de lab."
    },
    "project.gcp-infrastructure-challenge.backup.result": {
        en: "The upload copied 176 bytes. The read-back returned the line with my lab code.",
        pt: "O envio copiou 176 bytes. A releitura devolveu a linha com o meu código de laboratório.",
        lu: "Den Upload huet 176 Bytes kopéiert. D’Kontrollliesen huet d’Linn mat mengem Labo-Code zréckginn.",
        de: "Der Upload kopierte 176 Bytes. Das Zurücklesen lieferte die Zeile mit meinem Laborcode.",
        fr: "L’envoi a copié 176 octets. La relecture a renvoyé la ligne avec mon code de lab."
    },
    "project.gcp-infrastructure-challenge.image.backup": {
        en: "The 176-byte HTML copy under the backup prefix.",
        pt: "A cópia HTML de 176 bytes sob o prefixo backup.",
        lu: "D’HTML-Kopie vun 176 Bytes ënner dem Präfix backup.",
        de: "Die HTML-Kopie mit 176 Bytes unter dem Präfix backup.",
        fr: "La copie HTML de 176 octets sous le préfixe backup."
    },

    "project.gcp-infrastructure-challenge.checks.title": {
        en: "How I tested it",
        pt: "Como testei",
        lu: "Wéi ech et getest hunn",
        de: "Wie ich es getestet habe",
        fr: "Comment je l’ai testé"
    },
    "project.gcp-infrastructure-challenge.checks.test": {
        en: "Test",
        pt: "Teste",
        lu: "Test",
        de: "Test",
        fr: "Test"
    },
    "project.gcp-infrastructure-challenge.checks.expected": {
        en: "Expected",
        pt: "Esperado",
        lu: "Erwaart",
        de: "Erwartet",
        fr: "Attendu"
    },
    "project.gcp-infrastructure-challenge.checks.observed": {
        en: "Result",
        pt: "Resultado",
        lu: "Resultat",
        de: "Ergebnis",
        fr: "Résultat"
    },
    "project.gcp-infrastructure-challenge.checks.web": {
        en: "Website",
        pt: "Site",
        lu: "Websäit",
        de: "Website",
        fr: "Site web"
    },
    "project.gcp-infrastructure-challenge.checks.web.expected": {
        en: "HTTP returns my page.",
        pt: "O HTTP devolve a minha página.",
        lu: "HTTP gëtt meng Säit zréck.",
        de: "HTTP liefert meine Seite.",
        fr: "HTTP renvoie ma page."
    },
    "project.gcp-infrastructure-challenge.checks.web.result": {
        en: "Pass. The browser showed my lab code.",
        pt: "Aprovado. O navegador mostrou o meu código de laboratório.",
        lu: "Bestanen. De Browser huet mäi Labo-Code gewisen.",
        de: "Bestanden. Der Browser zeigte meinen Laborcode.",
        fr: "Réussi. Le navigateur a affiché mon code de lab."
    },
    "project.gcp-infrastructure-challenge.checks.rule": {
        en: "HTTP rule",
        pt: "Regra HTTP",
        lu: "HTTP-Regel",
        de: "HTTP-Regel",
        fr: "Règle HTTP"
    },
    "project.gcp-infrastructure-challenge.checks.rule.expected": {
        en: "Port 80 opens only to tagged servers.",
        pt: "A porta 80 só abre para os servidores com a etiqueta.",
        lu: "De Port 80 ass just fir Serveren mat der Etikett op.",
        de: "Port 80 ist nur für Server mit dem Tag offen.",
        fr: "Le port 80 s’ouvre seulement aux serveurs qui portent le tag."
    },
    "project.gcp-infrastructure-challenge.checks.rule.result": {
        en: "Pass. The rule targets the <code>bts-web</code> tag.",
        pt: "Aprovado. A regra visa a etiqueta <code>bts-web</code>.",
        lu: "Bestanen. D’Regel zielt op d’Etikett <code>bts-web</code>.",
        de: "Bestanden. Die Regel zielt auf das Tag <code>bts-web</code>.",
        fr: "Réussi. La règle cible le tag <code>bts-web</code>."
    },
    "project.gcp-infrastructure-challenge.checks.ports": {
        en: "Other ports",
        pt: "Outras portas",
        lu: "Aner Ports",
        de: "Andere Ports",
        fr: "Autres ports"
    },
    "project.gcp-infrastructure-challenge.checks.ports.expected": {
        en: "No broad rule opens TCP port 22 or 8080.",
        pt: "Nenhuma regra ampla abre a porta TCP 22 ou 8080.",
        lu: "Keng breet Regel mécht den TCP-Port 22 oder 8080 op.",
        de: "Keine breite Regel öffnet TCP-Port 22 oder 8080.",
        fr: "Aucune règle large n’ouvre le port TCP 22 ou 8080."
    },
    "project.gcp-infrastructure-challenge.checks.ports.result": {
        en: "Incomplete. No such rule in the VPC list. The policies above the project were not visible.",
        pt: "Incompleto. Nenhuma regra deste tipo na lista VPC. As políticas acima do projeto não estavam visíveis.",
        lu: "Onvollstänneg. Keng esou Regel an der VPC-Lëscht. D’Politiken iwwer dem Projet waren net ze gesinn.",
        de: "Unvollständig. Keine solche Regel in der VPC-Liste. Die Richtlinien oberhalb des Projekts waren nicht sichtbar.",
        fr: "Incomplet. Aucune règle de ce type dans la liste VPC. Les stratégies au-dessus du projet n’étaient pas visibles."
    },
    "project.gcp-infrastructure-challenge.checks.storage": {
        en: "Storage",
        pt: "Armazenamento",
        lu: "Späicher",
        de: "Speicher",
        fr: "Stockage"
    },
    "project.gcp-infrastructure-challenge.checks.storage.expected": {
        en: "The bucket and its files stay private.",
        pt: "O bucket e os seus ficheiros ficam privados.",
        lu: "De Bucket a seng Dateie bleiwe privat.",
        de: "Der Bucket und seine Dateien bleiben privat.",
        fr: "Le bucket et ses fichiers restent privés."
    },
    "project.gcp-infrastructure-challenge.checks.storage.result": {
        en: "Pass. Public access prevention was enforced.",
        pt: "Aprovado. A prevenção de acesso público estava ativa.",
        lu: "Bestanen. De Schutz géint ëffentlechen Zougang war aktiv.",
        de: "Bestanden. Die Verhinderung des öffentlichen Zugriffs war aktiv.",
        fr: "Réussi. La prévention de l’accès public était appliquée."
    },
    "project.gcp-infrastructure-challenge.checks.backup": {
        en: "Backup",
        pt: "Cópia de segurança",
        lu: "Sécherung",
        de: "Sicherung",
        fr: "Sauvegarde"
    },
    "project.gcp-infrastructure-challenge.checks.backup.expected": {
        en: "The stored copy contains my lab code.",
        pt: "A cópia guardada contém o meu código de laboratório.",
        lu: "Déi gespäichert Kopie enthält mäi Labo-Code.",
        de: "Die gespeicherte Kopie enthält meinen Laborcode.",
        fr: "La copie stockée contient mon code de lab."
    },
    "project.gcp-infrastructure-challenge.checks.backup.result": {
        en: "Pass. The object existed, and the read-back found the lab code.",
        pt: "Aprovado. O objeto existia, e a releitura encontrou o código de laboratório.",
        lu: "Bestanen. Den Objet war do, an d’Kontrollliesen huet de Labo-Code fonnt.",
        de: "Bestanden. Das Objekt war vorhanden, und das Zurücklesen fand den Laborcode.",
        fr: "Réussi. L’objet existait, et la relecture a trouvé le code de lab."
    },

    "project.gcp-infrastructure-challenge.issues.title": {
        en: "Limits and troubleshooting",
        pt: "Limites e resolução de problemas",
        lu: "Grenzen a Feelersich",
        de: "Grenzen und Fehlersuche",
        fr: "Limites et dépannage"
    },
    "project.gcp-infrastructure-challenge.issues.policy.title": {
        en: "Firewall policies I could not see",
        pt: "Políticas de firewall que não consegui ver",
        lu: "Firewallpolitiken, déi ech net gesi konnt",
        de: "Firewall-Richtlinien, die ich nicht sehen konnte",
        fr: "Des stratégies de pare-feu que je ne voyais pas"
    },
    "project.gcp-infrastructure-challenge.issues.policy": {
        en: "The console showed a permission warning for hierarchical firewall policies. These policies apply above the project. I could check the VPC rules, but not those policies. For this reason, I did not mark the port test as a pass.",
        pt: "A consola mostrou um aviso de permissões para as políticas de firewall hierárquicas. Estas políticas aplicam-se acima do projeto. Consegui verificar as regras VPC, mas não essas políticas. Por isso, não marquei o teste das portas como aprovado.",
        lu: "D’Konsol huet eng Rechter-Warnung fir hierarchesch Firewallpolitike gewisen. Dës Politike gëllen iwwer dem Projet. Ech konnt d’VPC-Reegele kontrolléieren, mä net dës Politiken. Dofir hunn ech den Test vun de Ports net als bestanen markéiert.",
        de: "Die Konsole zeigte eine Berechtigungswarnung für hierarchische Firewall-Richtlinien. Diese Richtlinien gelten oberhalb des Projekts. Ich konnte die VPC-Regeln prüfen, aber nicht diese Richtlinien. Deshalb habe ich den Port-Test nicht als bestanden markiert.",
        fr: "La console affichait un avertissement d’autorisations pour les stratégies de pare-feu hiérarchiques. Ces stratégies s’appliquent au-dessus du projet. J’ai pu vérifier les règles VPC, mais pas ces stratégies. Pour cette raison, je n’ai pas marqué le test des ports comme réussi."
    },
    "project.gcp-infrastructure-challenge.issues.timeout.title": {
        en: "If the site does not answer",
        pt: "Se o site não responder",
        lu: "Wann d’Säit net äntwert",
        de: "Wenn die Website nicht antwortet",
        fr: "Si le site ne répond pas"
    },
    "project.gcp-infrastructure-challenge.issues.timeout": {
        en: "This case is hypothetical. The deployment had no real failure. For an HTTP timeout, I would first check that the virtual machine runs and note its current public address. Then I would check the web tag and the firewall rule. If both are correct, I would read the startup logs for Nginx errors, fix the failed step and try HTTP again.",
        pt: "Este caso é hipotético. A implementação não teve nenhuma falha real. Perante um tempo limite HTTP, verificaria primeiro se a máquina virtual está a funcionar e anotaria o seu endereço público atual. Depois verificaria a etiqueta web e a regra de firewall. Se ambas estiverem corretas, leria os registos de arranque à procura de erros do Nginx, corrigiria o passo que falhou e tentaria o HTTP de novo.",
        lu: "Dëse Fall ass hypothetesch. Den Deployment hat kee richtege Feeler. Bei engem HTTP-Timeout géif ech fir d’éischt kontrolléieren, ob déi virtuell Maschinn leeft, an hir aktuell ëffentlech Adress notéieren. Duerno géif ech d’Web-Etikett an d’Firewallregel kontrolléieren. Wann allebéid stëmmen, géif ech d’Startlogs no Nginx-Feeler duerchliesen, de feelerhafte Schrëtt flécken an HTTP nach eng Kéier probéieren.",
        de: "Dieser Fall ist hypothetisch. Die Bereitstellung hatte keinen echten Fehler. Bei einem HTTP-Timeout würde ich zuerst prüfen, ob die virtuelle Maschine läuft, und ihre aktuelle öffentliche Adresse notieren. Dann würde ich das Web-Tag und die Firewallregel prüfen. Wenn beide stimmen, würde ich die Startprotokolle auf Nginx-Fehler lesen, den fehlerhaften Schritt beheben und HTTP erneut versuchen.",
        fr: "Ce cas est hypothétique. Le déploiement n’a eu aucune vraie panne. En cas de délai d’attente HTTP, je vérifierais d’abord que la machine virtuelle tourne et je noterais son adresse publique actuelle. Je vérifierais ensuite le tag web et la règle de pare-feu. Si les deux sont corrects, je lirais les journaux de démarrage pour trouver des erreurs Nginx, je corrigerais l’étape en échec et je réessaierais HTTP."
    },
    "project.gcp-infrastructure-challenge.issues.app.title": {
        en: "What the firewall does not cover",
        pt: "O que a firewall não cobre",
        lu: "Wat d’Firewall net ofdeckt",
        de: "Was die Firewall nicht abdeckt",
        fr: "Ce que le pare-feu ne couvre pas"
    },
    "project.gcp-infrastructure-challenge.issues.app": {
        en: "The firewall controls which traffic reaches the virtual machine. Nginx still needs security updates, and only HTTPS protects traffic in transit.",
        pt: "A firewall controla que tráfego chega à máquina virtual. O Nginx continua a precisar de atualizações de segurança, e só o HTTPS protege o tráfego em trânsito.",
        lu: "D’Firewall kontrolléiert, wéi en Traffic bei déi virtuell Maschinn kënnt. Nginx brauch trotzdem Sécherheetsupdates, an nëmmen HTTPS schützt den Traffic ënnerwee.",
        de: "Die Firewall steuert, welcher Verkehr die virtuelle Maschine erreicht. Nginx braucht trotzdem Sicherheitsupdates, und nur HTTPS schützt den Verkehr während der Übertragung.",
        fr: "Le pare-feu contrôle le trafic qui atteint la machine virtuelle. Nginx a quand même besoin de mises à jour de sécurité, et seul HTTPS protège le trafic en transit."
    },
    "project.gcp-infrastructure-challenge.issues.cleanup.title": {
        en: "Cleanup",
        pt: "Limpeza",
        lu: "Opraumen",
        de: "Aufräumen",
        fr: "Nettoyage"
    },
    "project.gcp-infrastructure-challenge.issues.cleanup": {
        en: "I did not verify the cleanup of the sandbox resources when I wrote the report.",
        pt: "Não verifiquei a limpeza dos recursos da sandbox quando escrevi o relatório.",
        lu: "Ech hunn d’Opraume vun de Sandbox-Ressourcen net kontrolléiert, wéi ech de Bericht geschriwwen hunn.",
        de: "Ich habe das Aufräumen der Sandbox-Ressourcen nicht überprüft, als ich den Bericht schrieb.",
        fr: "Je n’ai pas vérifié le nettoyage des ressources du bac à sable quand j’ai rédigé le rapport."
    }
});
