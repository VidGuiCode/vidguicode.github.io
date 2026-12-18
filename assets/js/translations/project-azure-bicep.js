Object.assign(translations, {
    "project.azure-bicep.title": {
        en: "Azure Bicep Live Deployment",
        pt: "Implementação ao vivo com Azure Bicep",
        lu: "Azure Bicep live deployéiert",
        de: "Live-Deployment mit Azure Bicep",
        fr: "Déploiement en direct avec Azure Bicep"
    },
    "project.azure-bicep.lead": {
        en: "Sven Kugner and I gave a technical meeting on Azure Bicep with no slides, only code and a terminal. We explained Infrastructure as Code and prepared a live deployment of a real virtual machine in Azure.",
        pt: "O Sven Kugner e eu fizemos uma reunião técnica sobre o Azure Bicep sem diapositivos, só com código e um terminal. Explicámos a Infraestrutura como Código e preparámos a implementação ao vivo de uma máquina virtual real no Azure.",
        lu: "De Sven Kugner an ech hunn eng technesch Reunioun iwwer Azure Bicep ouni Slides gehalen, nëmme mat Code an engem Terminal. Mir hunn Infrastructure as Code erkläert an e Live-Deployment vun enger richteger virtueller Maschinn an Azure virbereet.",
        de: "Sven Kugner und ich hielten ein technisches Meeting über Azure Bicep ohne Folien, nur mit Code und einem Terminal. Wir erklärten Infrastructure as Code und bereiteten das Live-Deployment einer echten virtuellen Maschine in Azure vor.",
        fr: "Sven Kugner et moi avons animé une réunion technique sur Azure Bicep sans diapositives, avec seulement du code et un terminal. Nous avons expliqué l’Infrastructure as Code et préparé le déploiement en direct d’une vraie machine virtuelle dans Azure."
    },
    "project.azure-bicep.work": {
        en: "I presented what Bicep is, why Infrastructure as Code matters and how a Bicep file is built. Sven presented the VM template, the Azure CLI queries and the live deployment.",
        pt: "Apresentei o que é o Bicep, porque é que a Infraestrutura como Código é importante e como se constrói um ficheiro Bicep. O Sven apresentou o template da VM, as consultas com a Azure CLI e a implementação ao vivo.",
        lu: "Ech hu presentéiert, wat Bicep ass, firwat Infrastructure as Code wichteg ass a wéi e Bicep-Fichier opgebaut ass. De Sven huet d’VM-Virlag, d’Ufroe mat der Azure CLI an d’Live-Deployment presentéiert.",
        de: "Ich stellte vor, was Bicep ist, warum Infrastructure as Code wichtig ist und wie eine Bicep-Datei aufgebaut ist. Sven stellte die VM-Vorlage, die Abfragen mit der Azure CLI und das Live-Deployment vor.",
        fr: "J’ai présenté ce qu’est Bicep, pourquoi l’Infrastructure as Code compte et comment un fichier Bicep est construit. Sven a présenté le modèle de VM, les requêtes avec Azure CLI et le déploiement en direct."
    },
    "project.azure-bicep.image1": {
        en: "The VM template as a dependency graph. The VM uses a network interface. The interface uses a public IP address and a virtual network. A security group protects the network.",
        pt: "O template da VM como grafo de dependências. A VM usa uma interface de rede. A interface usa um endereço IP público e uma rede virtual. Um grupo de segurança protege a rede.",
        lu: "D’VM-Virlag als Ofhängegkeetsgraph. D’VM benotzt en Netzwierkinterface. Den Interface benotzt eng ëffentlech IP-Adress an e virtuellt Netzwierk. Eng Sécherheetsgrupp schützt d’Netzwierk.",
        de: "Die VM-Vorlage als Abhängigkeitsgraph. Die VM nutzt eine Netzwerkschnittstelle. Die Schnittstelle nutzt eine öffentliche IP-Adresse und ein virtuelles Netzwerk. Eine Sicherheitsgruppe schützt das Netzwerk.",
        fr: "Le modèle de VM sous forme de graphe de dépendances. La VM utilise une interface réseau. L’interface utilise une adresse IP publique et un réseau virtuel. Un groupe de sécurité protège le réseau."
    },

    "project.azure-bicep.problem.title": {
        en: "Why not click in the Azure portal?",
        pt: "Porque não clicar no portal do Azure?",
        lu: "Firwat net am Azure-Portal klicken?",
        de: "Warum nicht im Azure-Portal klicken?",
        fr: "Pourquoi ne pas cliquer dans le portail Azure ?"
    },
    "project.azure-bicep.problem": {
        en: "Our course asked for a technical meeting with no PowerPoint, only code and a terminal. Our topic was Azure Bicep. A virtual machine made by hand in the portal needs many settings. Manual work is slow, and errors are easy. Nobody can review the clicks, and the next deployment starts from zero.",
        pt: "O nosso curso pediu uma reunião técnica sem PowerPoint, só com código e um terminal. O nosso tema era o Azure Bicep. Uma máquina virtual criada à mão no portal precisa de muitas definições. O trabalho manual é lento e os erros são fáceis. Ninguém consegue rever os cliques, e a implementação seguinte começa do zero.",
        lu: "Eise Cours huet eng technesch Reunioun ouni PowerPoint gefrot, nëmme mat Code an engem Terminal. Eist Thema war Azure Bicep. Eng virtuell Maschinn, déi een am Portal mat der Hand uleet, brauch vill Astellungen. Handaarbecht ass lues, a Feeler passéiere séier. Keen kann d’Klicke nokucken, an dat nächst Deployment fänkt erëm bei null un.",
        de: "Unser Kurs verlangte ein technisches Meeting ohne PowerPoint, nur mit Code und einem Terminal. Unser Thema war Azure Bicep. Eine virtuelle Maschine, die man im Portal von Hand anlegt, braucht viele Einstellungen. Handarbeit ist langsam, und Fehler passieren leicht. Niemand kann die Klicks prüfen, und das nächste Deployment beginnt wieder bei null.",
        fr: "Notre cours demandait une réunion technique sans PowerPoint, avec seulement du code et un terminal. Notre sujet était Azure Bicep. Une machine virtuelle créée à la main dans le portail demande beaucoup de réglages. Le travail manuel est lent et les erreurs sont faciles. Personne ne peut relire les clics, et le déploiement suivant repart de zéro."
    },
    "project.azure-bicep.role.title": {
        en: "What I did",
        pt: "O que fiz",
        lu: "Wat ech gemaach hunn",
        de: "Was ich gemacht habe",
        fr: "Ce que j’ai fait"
    },
    "project.azure-bicep.role": {
        en: "I explained that Bicep is a simpler way to write ARM templates. The Azure CLI converts each Bicep file to ARM JSON before Azure deploys it. With a small storage account template, I showed the four parts of a Bicep file: <code>param</code>, <code>var</code>, <code>resource</code> and <code>output</code>. I compared a hardcoded template with a dynamic one. I also wrote the one-page command sheet for the live deployment.",
        pt: "Expliquei que o Bicep é uma forma mais simples de escrever templates ARM. A Azure CLI converte cada ficheiro Bicep em ARM JSON antes de o Azure o implementar. Com um pequeno template de conta de armazenamento, mostrei as quatro partes de um ficheiro Bicep: <code>param</code>, <code>var</code>, <code>resource</code> e <code>output</code>. Comparei um template com valores fixos com um template dinâmico. Também escrevi a folha de comandos de uma página para a implementação ao vivo.",
        lu: "Ech hunn erkläert, datt Bicep en Aart ass, ARM-Virlagen méi einfach ze schreiwen. D’Azure CLI wandelt all Bicep-Fichier an ARM JSON ëm, ier Azure en deployéiert. Mat enger klenger Virlag fir e Storage Account hunn ech déi véier Deeler vun engem Bicep-Fichier gewisen: <code>param</code>, <code>var</code>, <code>resource</code> an <code>output</code>. Ech hunn eng Virlag mat fixe Wäerter mat enger dynamescher verglach. Ech hunn och d’Kommandoblat vun enger Säit fir d’Live-Deployment geschriwwen.",
        de: "Ich erklärte, dass Bicep ein einfacherer Weg ist, ARM-Vorlagen zu schreiben. Die Azure CLI wandelt jede Bicep-Datei in ARM JSON um, bevor Azure sie bereitstellt. Mit einer kleinen Vorlage für ein Speicherkonto zeigte ich die vier Teile einer Bicep-Datei: <code>param</code>, <code>var</code>, <code>resource</code> und <code>output</code>. Ich verglich eine Vorlage mit festen Werten mit einer dynamischen. Außerdem schrieb ich das einseitige Befehlsblatt für das Live-Deployment.",
        fr: "J’ai expliqué que Bicep est une manière plus simple d’écrire des modèles ARM. Azure CLI convertit chaque fichier Bicep en ARM JSON avant qu’Azure le déploie. Avec un petit modèle de compte de stockage, j’ai montré les quatre parties d’un fichier Bicep : <code>param</code>, <code>var</code>, <code>resource</code> et <code>output</code>. J’ai comparé un modèle aux valeurs fixes avec un modèle dynamique. J’ai aussi rédigé l’aide-mémoire d’une page pour le déploiement en direct."
    },
    "project.azure-bicep.role.shared": {
        en: "Sven and I wrote the research notes, the speaker script and a full written guide together.",
        pt: "O Sven e eu escrevemos juntos as notas de pesquisa, o guião dos apresentadores e um guia escrito completo.",
        lu: "De Sven an ech hunn d’Recherchenotizen, de Skript fir d’Presentatioun an e komplette schrëftleche Guide zesumme geschriwwen.",
        de: "Sven und ich schrieben die Recherchenotizen, das Sprechskript und einen vollständigen schriftlichen Leitfaden gemeinsam.",
        fr: "Sven et moi avons rédigé ensemble les notes de recherche, le script des intervenants et un guide écrit complet."
    },
    "project.azure-bicep.result.title": {
        en: "One file builds six resources",
        pt: "Um ficheiro cria seis recursos",
        lu: "Ee Fichier baut sechs Ressourcen",
        de: "Eine Datei baut sechs Ressourcen",
        fr: "Un fichier crée six ressources"
    },
    "project.azure-bicep.result": {
        en: "The VM template creates six connected resources from one file. One parameter sets the name of each resource. A preview shows every change before Azure creates anything. After the demo, one command deletes all of it.",
        pt: "O template da VM cria seis recursos ligados a partir de um só ficheiro. Um parâmetro define o nome de cada recurso. Uma pré-visualização mostra cada alteração antes de o Azure criar alguma coisa. Depois da demonstração, um comando apaga tudo.",
        lu: "D’VM-Virlag mécht sechs verbonne Ressourcen aus engem eenzege Fichier. Ee Parameter setzt den Numm vun all Ressource. Eng Virschau weist all Ännerung, ier Azure eppes ufänkt. No der Demo läscht ee Kommando alles.",
        de: "Die VM-Vorlage erstellt sechs verbundene Ressourcen aus einer einzigen Datei. Ein Parameter legt den Namen jeder Ressource fest. Eine Vorschau zeigt jede Änderung, bevor Azure etwas erstellt. Nach der Demo löscht ein Befehl alles.",
        fr: "Le modèle de VM crée six ressources reliées à partir d’un seul fichier. Un paramètre fixe le nom de chaque ressource. Un aperçu montre chaque changement avant qu’Azure ne crée quoi que ce soit. Après la démo, une commande supprime tout."
    },

    "project.azure-bicep.template.title": {
        en: "The VM template",
        pt: "O template da VM",
        lu: "D’VM-Virlag",
        de: "Die VM-Vorlage",
        fr: "Le modèle de VM"
    },
    "project.azure-bicep.template.body": {
        en: "The template deploys into a resource group that already exists. The Azure CLI command gives the group name, not the file. The template then creates these resources:",
        pt: "O template implementa num grupo de recursos que já existe. É o comando da Azure CLI que dá o nome do grupo, não o ficheiro. Depois, o template cria estes recursos:",
        lu: "D’Virlag deployéiert an eng Ressourcegrupp, déi et scho gëtt. De Kommando vun der Azure CLI gëtt den Numm vun der Grupp un, net de Fichier. Duerno mécht d’Virlag dës Ressourcen:",
        de: "Die Vorlage stellt in eine Ressourcengruppe bereit, die schon existiert. Der Befehl der Azure CLI gibt den Gruppennamen an, nicht die Datei. Danach erstellt die Vorlage diese Ressourcen:",
        fr: "Le modèle se déploie dans un groupe de ressources qui existe déjà. C’est la commande Azure CLI qui donne le nom du groupe, pas le fichier. Le modèle crée ensuite ces ressources :"
    },
    "project.azure-bicep.template.col.resource": {
        en: "Resource",
        pt: "Recurso",
        lu: "Ressource",
        de: "Ressource",
        fr: "Ressource"
    },
    "project.azure-bicep.template.col.prefix": {
        en: "Name prefix",
        pt: "Prefixo do nome",
        lu: "Prefix vum Numm",
        de: "Namenspräfix",
        fr: "Préfixe du nom"
    },
    "project.azure-bicep.template.col.job": {
        en: "Job",
        pt: "Função",
        lu: "Aufgab",
        de: "Aufgabe",
        fr: "Rôle"
    },
    "project.azure-bicep.template.nsg": {
        en: "Network security group",
        pt: "Grupo de segurança de rede",
        lu: "Netzwierk-Sécherheetsgrupp",
        de: "Netzwerksicherheitsgruppe",
        fr: "Groupe de sécurité réseau"
    },
    "project.azure-bicep.template.nsg.job": {
        en: "Allows SSH on port 22",
        pt: "Permite SSH na porta 22",
        lu: "Erlaabt SSH um Port 22",
        de: "Erlaubt SSH auf Port 22",
        fr: "Autorise SSH sur le port 22"
    },
    "project.azure-bicep.template.vnet": {
        en: "Virtual network",
        pt: "Rede virtual",
        lu: "Virtuellt Netzwierk",
        de: "Virtuelles Netzwerk",
        fr: "Réseau virtuel"
    },
    "project.azure-bicep.template.vnet.job": {
        en: "Private network for the VM",
        pt: "Rede privada para a VM",
        lu: "Privaat Netzwierk fir d’VM",
        de: "Privates Netzwerk für die VM",
        fr: "Réseau privé pour la VM"
    },
    "project.azure-bicep.template.snet": {
        en: "Subnet",
        pt: "Sub-rede",
        lu: "Subnet",
        de: "Subnetz",
        fr: "Sous-réseau"
    },
    "project.azure-bicep.template.snet.job": {
        en: "Part of the network that the security group protects",
        pt: "Parte da rede que o grupo de segurança protege",
        lu: "Deel vum Netzwierk, deen d’Sécherheetsgrupp schützt",
        de: "Teil des Netzwerks, den die Sicherheitsgruppe schützt",
        fr: "Partie du réseau que le groupe de sécurité protège"
    },
    "project.azure-bicep.template.pip": {
        en: "Public IP address",
        pt: "Endereço IP público",
        lu: "Ëffentlech IP-Adress",
        de: "Öffentliche IP-Adresse",
        fr: "Adresse IP publique"
    },
    "project.azure-bicep.template.pip.job": {
        en: "Static address to reach the VM",
        pt: "Endereço fixo para chegar à VM",
        lu: "Fix Adress, fir d’VM z’erreechen",
        de: "Feste Adresse, um die VM zu erreichen",
        fr: "Adresse fixe pour joindre la VM"
    },
    "project.azure-bicep.template.nic": {
        en: "Network interface",
        pt: "Interface de rede",
        lu: "Netzwierkinterface",
        de: "Netzwerkschnittstelle",
        fr: "Interface réseau"
    },
    "project.azure-bicep.template.nic.job": {
        en: "Connects the VM to the subnet and the public IP",
        pt: "Liga a VM à sub-rede e ao IP público",
        lu: "Verbënnt d’VM mam Subnet an der ëffentlecher IP",
        de: "Verbindet die VM mit dem Subnetz und der öffentlichen IP",
        fr: "Relie la VM au sous-réseau et à l’IP publique"
    },
    "project.azure-bicep.template.vm": {
        en: "Virtual machine",
        pt: "Máquina virtual",
        lu: "Virtuell Maschinn",
        de: "Virtuelle Maschine",
        fr: "Machine virtuelle"
    },
    "project.azure-bicep.template.vm.job": {
        en: "Ubuntu 24.04 LTS, size Standard_B2ts_v2, with Secure Boot and a virtual TPM",
        pt: "Ubuntu 24.04 LTS, tamanho Standard_B2ts_v2, com Secure Boot e um TPM virtual",
        lu: "Ubuntu 24.04 LTS, Gréisst Standard_B2ts_v2, mat Secure Boot an engem virtuellen TPM",
        de: "Ubuntu 24.04 LTS, Größe Standard_B2ts_v2, mit Secure Boot und einem virtuellen TPM",
        fr: "Ubuntu 24.04 LTS, taille Standard_B2ts_v2, avec Secure Boot et un TPM virtuel"
    },
    "project.azure-bicep.template.excerpt": {
        en: "The live template builds each name from parameters. The password parameter is secure: Azure does not log or show its value.",
        pt: "O template ao vivo constrói cada nome a partir de parâmetros. O parâmetro da palavra-passe é seguro: o Azure não regista nem mostra o seu valor.",
        lu: "D’Live-Virlag baut all Numm aus Parameteren. De Parameter fir d’Passwuert ass sécher: Azure protokolléiert a weist säi Wäert net.",
        de: "Die Live-Vorlage baut jeden Namen aus Parametern. Der Passwortparameter ist geschützt: Azure protokolliert und zeigt seinen Wert nicht.",
        fr: "Le modèle en direct construit chaque nom à partir de paramètres. Le paramètre du mot de passe est sécurisé : Azure n’enregistre pas et n’affiche pas sa valeur."
    },
    "project.azure-bicep.template.order": {
        en: "The file does not set an order. The network interface refers to the subnet and the public IP, so Bicep creates them first. The VM refers to the network interface, so it comes last.",
        pt: "O ficheiro não define uma ordem. A interface de rede refere a sub-rede e o IP público, por isso o Bicep cria-os primeiro. A VM refere a interface de rede, por isso vem em último lugar.",
        lu: "De Fichier setzt keng Reiefolleg. D’Netzwierkinterface verweist op de Subnet an d’ëffentlech IP, dofir mécht Bicep déi als éischt. D’VM verweist op d’Netzwierkinterface, dofir kënnt si als lescht.",
        de: "Die Datei legt keine Reihenfolge fest. Die Netzwerkschnittstelle verweist auf das Subnetz und die öffentliche IP, also erstellt Bicep diese zuerst. Die VM verweist auf die Netzwerkschnittstelle, also kommt sie zuletzt.",
        fr: "Le fichier ne fixe aucun ordre. L’interface réseau fait référence au sous-réseau et à l’IP publique, donc Bicep les crée d’abord. La VM fait référence à l’interface réseau, donc elle vient en dernier."
    },

    "project.azure-bicep.naming.title": {
        en: "One parameter names everything",
        pt: "Um parâmetro dá nome a tudo",
        lu: "Ee Parameter gëtt alles en Numm",
        de: "Ein Parameter benennt alles",
        fr: "Un paramètre nomme tout"
    },
    "project.azure-bicep.naming.body": {
        en: "The teacher set a naming pattern for the class: resource type, class code, IAM user name and purpose. The template builds every name from two parameters. Change the user name in the parameter file, and every name changes with it.",
        pt: "O professor definiu um padrão de nomes para a turma: tipo de recurso, código da turma, nome de utilizador IAM e finalidade. O template constrói cada nome a partir de dois parâmetros. Mude o nome de utilizador no ficheiro de parâmetros, e todos os nomes mudam com ele.",
        lu: "De Proff huet fir d’Klass e Nummschema festgeluecht: Ressourcentyp, Klassecode, IAM-Benotzernumm an Zweck. D’Virlag baut all Numm aus zwee Parameteren. Ännert ee de Benotzernumm am Parameterfichier, ännert all Numm mat.",
        de: "Der Lehrer legte für die Klasse ein Namensschema fest: Ressourcentyp, Klassencode, IAM-Benutzername und Zweck. Die Vorlage baut jeden Namen aus zwei Parametern. Ändern Sie den Benutzernamen in der Parameterdatei, und jeder Name ändert sich mit.",
        fr: "L’enseignant a fixé un schéma de nommage pour la classe : type de ressource, code de classe, nom d’utilisateur IAM et usage. Le modèle construit chaque nom à partir de deux paramètres. Changez le nom d’utilisateur dans le fichier de paramètres, et tous les noms changent avec lui."
    },
    "project.azure-bicep.naming.storage": {
        en: "Storage account names cannot contain hyphens and must be lowercase. The storage template therefore uses <code>st</code> and the same parts without hyphens.",
        pt: "Os nomes de contas de armazenamento não podem ter hífenes e têm de estar em minúsculas. Por isso, o template de armazenamento usa <code>st</code> e as mesmas partes sem hífenes.",
        lu: "Nimm vu Storage Accounts däerfe keng Bindestricher hunn a mussen a klenge Buschtawe sinn. Dofir benotzt d’Storage-Virlag <code>st</code> an déiselwecht Deeler ouni Bindestricher.",
        de: "Namen von Speicherkonten dürfen keine Bindestriche enthalten und müssen kleingeschrieben sein. Die Speichervorlage nutzt daher <code>st</code> und dieselben Teile ohne Bindestriche.",
        fr: "Les noms de comptes de stockage ne peuvent pas contenir de tirets et doivent être en minuscules. Le modèle de stockage utilise donc <code>st</code> et les mêmes parties sans tirets."
    },
    "project.azure-bicep.naming.versions": {
        en: "Each demo has two versions. The hardcoded version writes every value in the resource blocks. It is easy to read but hard to reuse. The dynamic version takes its values from parameters and variables. The same file can deploy a second VM for another user without a name conflict.",
        pt: "Cada demonstração tem duas versões. A versão com valores fixos escreve cada valor nos blocos de recursos. É fácil de ler, mas difícil de reutilizar. A versão dinâmica vai buscar os valores a parâmetros e variáveis. O mesmo ficheiro pode implementar uma segunda VM para outro utilizador sem conflito de nomes.",
        lu: "All Demo huet zwou Versiounen. Déi Versioun mat fixe Wäerter schreift all Wäert an d’Ressourceblocken. Si ass einfach ze liesen, mee schwéier nach eng Kéier ze benotzen. Déi dynamesch Versioun hëlt hir Wäerter aus Parameteren a Variabelen. Dee selwechte Fichier kann eng zweet VM fir en anere Benotzer ouni Nummkonflikt deployéieren.",
        de: "Jede Demo hat zwei Versionen. Die Version mit festen Werten schreibt jeden Wert in die Ressourcenblöcke. Sie ist leicht zu lesen, aber schwer wiederzuverwenden. Die dynamische Version nimmt ihre Werte aus Parametern und Variablen. Dieselbe Datei kann eine zweite VM für einen anderen Benutzer ohne Namenskonflikt bereitstellen.",
        fr: "Chaque démo existe en deux versions. La version aux valeurs fixes écrit chaque valeur dans les blocs de ressources. Elle est facile à lire mais difficile à réutiliser. La version dynamique prend ses valeurs dans des paramètres et des variables. Le même fichier peut déployer une seconde VM pour un autre utilisateur sans conflit de noms."
    },
    "project.azure-bicep.naming.tags": {
        en: "Each resource also gets the tag <code>project</code>, built from the purpose. One CLI query can then find all resources of the demo.",
        pt: "Cada recurso recebe também a etiqueta <code>project</code>, construída a partir da finalidade. Uma única consulta na CLI encontra depois todos os recursos da demonstração.",
        lu: "All Ressource kritt och den Tag <code>project</code>, deen aus dem Zweck gebaut gëtt. Eng eenzeg CLI-Ufro fënnt dann all Ressourcen vun der Demo.",
        de: "Jede Ressource erhält außerdem das Tag <code>project</code>, das aus dem Zweck gebaut wird. Eine einzige CLI-Abfrage findet dann alle Ressourcen der Demo.",
        fr: "Chaque ressource reçoit aussi l’étiquette <code>project</code>, construite à partir de l’usage. Une seule requête CLI retrouve ensuite toutes les ressources de la démo."
    },

    "project.azure-bicep.deploy.title": {
        en: "Deployment steps",
        pt: "Passos da implementação",
        lu: "Schrëtt vum Deployment",
        de: "Schritte des Deployments",
        fr: "Étapes du déploiement"
    },
    "project.azure-bicep.deploy.intro": {
        en: "The deployment uses the Azure CLI in PowerShell. The CLI converts the Bicep file to ARM JSON and sends it to Azure Resource Manager. Each step is one command.",
        pt: "A implementação usa a Azure CLI no PowerShell. A CLI converte o ficheiro Bicep em ARM JSON e envia-o para o Azure Resource Manager. Cada passo é um comando.",
        lu: "D’Deployment benotzt d’Azure CLI a PowerShell. D’CLI wandelt de Bicep-Fichier an ARM JSON ëm a schéckt en un den Azure Resource Manager. All Schrëtt ass ee Kommando.",
        de: "Das Deployment nutzt die Azure CLI in PowerShell. Die CLI wandelt die Bicep-Datei in ARM JSON um und sendet sie an den Azure Resource Manager. Jeder Schritt ist ein Befehl.",
        fr: "Le déploiement utilise Azure CLI dans PowerShell. La CLI convertit le fichier Bicep en ARM JSON et l’envoie à Azure Resource Manager. Chaque étape est une commande."
    },
    "project.azure-bicep.deploy.step1": {
        en: "<code>az login</code> signs in and selects the subscription.",
        pt: "<code>az login</code> inicia a sessão e seleciona a subscrição.",
        lu: "<code>az login</code> mellt sech un a wielt d’Abonnement.",
        de: "<code>az login</code> meldet an und wählt das Abonnement.",
        fr: "<code>az login</code> ouvre la session et choisit l’abonnement."
    },
    "project.azure-bicep.deploy.step2": {
        en: "<code>az group create</code> creates the resource group with the project tag.",
        pt: "<code>az group create</code> cria o grupo de recursos com a etiqueta do projeto.",
        lu: "<code>az group create</code> mécht d’Ressourcegrupp mam Projet-Tag.",
        de: "<code>az group create</code> erstellt die Ressourcengruppe mit dem Projekt-Tag.",
        fr: "<code>az group create</code> crée le groupe de ressources avec l’étiquette du projet."
    },
    "project.azure-bicep.deploy.step3": {
        en: "<code>az deployment group what-if</code> shows what the template will create, change or delete. Azure creates nothing in this step.",
        pt: "<code>az deployment group what-if</code> mostra o que o template vai criar, alterar ou apagar. O Azure não cria nada neste passo.",
        lu: "<code>az deployment group what-if</code> weist, wat d’Virlag mécht, ännert oder läscht. Azure mécht an dësem Schrëtt näischt.",
        de: "<code>az deployment group what-if</code> zeigt, was die Vorlage erstellt, ändert oder löscht. Azure erstellt in diesem Schritt nichts.",
        fr: "<code>az deployment group what-if</code> montre ce que le modèle va créer, modifier ou supprimer. Azure ne crée rien à cette étape."
    },
    "project.azure-bicep.deploy.step4": {
        en: "<code>az deployment group create</code> deploys the template. The password goes on the command line only, never into a file.",
        pt: "<code>az deployment group create</code> implementa o template. A palavra-passe vai só na linha de comandos, nunca num ficheiro.",
        lu: "<code>az deployment group create</code> deployéiert d’Virlag. D’Passwuert kënnt nëmmen op d’Kommandozeil, ni an e Fichier.",
        de: "<code>az deployment group create</code> stellt die Vorlage bereit. Das Passwort steht nur in der Befehlszeile, nie in einer Datei.",
        fr: "<code>az deployment group create</code> déploie le modèle. Le mot de passe passe uniquement par la ligne de commande, jamais par un fichier."
    },
    "project.azure-bicep.deploy.step5": {
        en: "<code>az resource list</code> with <code>--query</code> shows only the fields we need, in a table.",
        pt: "<code>az resource list</code> com <code>--query</code> mostra só os campos de que precisamos, numa tabela.",
        lu: "<code>az resource list</code> mat <code>--query</code> weist nëmmen d’Felder, déi mir brauchen, an enger Tabell.",
        de: "<code>az resource list</code> mit <code>--query</code> zeigt nur die Felder, die wir brauchen, in einer Tabelle.",
        fr: "<code>az resource list</code> avec <code>--query</code> affiche seulement les champs utiles, dans un tableau."
    },
    "project.azure-bicep.deploy.outputs": {
        en: "At the end, the template returns the VM name, the public IP address and a ready SSH command. Nobody has to search the portal for them.",
        pt: "No fim, o template devolve o nome da VM, o endereço IP público e um comando SSH pronto a usar. Ninguém precisa de os procurar no portal.",
        lu: "Um Enn gëtt d’Virlag den Numm vun der VM, d’ëffentlech IP-Adress an e fäerdege SSH-Kommando zréck. Keen muss se am Portal sichen.",
        de: "Am Ende gibt die Vorlage den VM-Namen, die öffentliche IP-Adresse und einen fertigen SSH-Befehl aus. Niemand muss sie im Portal suchen.",
        fr: "À la fin, le modèle renvoie le nom de la VM, l’adresse IP publique et une commande SSH prête à l’emploi. Personne n’a besoin de les chercher dans le portail."
    },

    "project.azure-bicep.cleanup.title": {
        en: "Clean up after the demo",
        pt: "Limpar depois da demonstração",
        lu: "No der Demo opraumen",
        de: "Nach der Demo aufräumen",
        fr: "Nettoyer après la démo"
    },
    "project.azure-bicep.cleanup.body": {
        en: "Each deployed resource costs money. The resource group holds all demo resources, so one command deletes the group and everything in it. The OS disk and the network interface use <code>deleteOption: 'Delete'</code>, so they go with the VM.",
        pt: "Cada recurso implementado custa dinheiro. O grupo de recursos contém todos os recursos da demonstração, por isso um comando apaga o grupo e tudo o que está lá dentro. O disco do sistema e a interface de rede usam <code>deleteOption: 'Delete'</code>, por isso desaparecem com a VM.",
        lu: "All deployéiert Ressource kascht Suen. D’Ressourcegrupp huet all Demo-Ressourcen, dofir läscht ee Kommando d’Grupp an alles, wat dran ass. D’System-Disk an d’Netzwierkinterface benotzen <code>deleteOption: 'Delete'</code>, dofir verschwannen se mat der VM.",
        de: "Jede bereitgestellte Ressource kostet Geld. Die Ressourcengruppe enthält alle Demo-Ressourcen, also löscht ein Befehl die Gruppe und alles darin. Die Systemfestplatte und die Netzwerkschnittstelle nutzen <code>deleteOption: 'Delete'</code>, also verschwinden sie mit der VM.",
        fr: "Chaque ressource déployée coûte de l’argent. Le groupe de ressources contient toutes les ressources de la démo, donc une commande supprime le groupe et tout son contenu. Le disque système et l’interface réseau utilisent <code>deleteOption: 'Delete'</code>, donc ils disparaissent avec la VM."
    },
    "project.azure-bicep.cleanup.check": {
        en: "<code>az group list</code> then confirms that the group is gone. Before the meeting, our checklist asked for one full test run: preview, deploy, then delete.",
        pt: "Depois, <code>az group list</code> confirma que o grupo desapareceu. Antes da reunião, a nossa lista de verificação pedia um ensaio completo: pré-visualizar, implementar e depois apagar.",
        lu: "Duerno confirméiert <code>az group list</code>, datt d’Grupp fort ass. Virun der Reunioun huet eis Checklëscht ee komplette Testlaf gefrot: Virschau, Deployment, dann läschen.",
        de: "Danach bestätigt <code>az group list</code>, dass die Gruppe weg ist. Vor dem Meeting verlangte unsere Checkliste einen vollständigen Testlauf: Vorschau, Deployment, dann Löschen.",
        fr: "<code>az group list</code> confirme ensuite que le groupe a disparu. Avant la réunion, notre liste de contrôle demandait un essai complet : aperçu, déploiement, puis suppression."
    },

    "project.azure-bicep.export.title": {
        en: "A portal export needed fixes",
        pt: "Uma exportação do portal precisou de correções",
        lu: "En Export aus dem Portal huet Korrekture gebraucht",
        de: "Ein Portal-Export brauchte Korrekturen",
        fr: "Un export du portail a dû être corrigé"
    },
    "project.azure-bicep.export.body": {
        en: "The meeting pack also holds a template that Azure exported from a VM made in the portal. The export copied live resource IDs into the security rules, the subnet and the network interface.",
        pt: "O pacote da reunião contém também um template que o Azure exportou de uma VM criada no portal. A exportação copiou IDs reais de recursos para as regras de segurança, a sub-rede e a interface de rede.",
        lu: "De Package fir d’Reunioun huet och eng Virlag, déi Azure aus enger VM exportéiert huet, déi am Portal gemaach gouf. Den Export huet richteg Ressource-IDen an d’Sécherheetsreegelen, de Subnet an d’Netzwierkinterface kopéiert.",
        de: "Das Meeting-Paket enthält auch eine Vorlage, die Azure aus einer im Portal erstellten VM exportiert hat. Der Export kopierte echte Ressourcen-IDs in die Sicherheitsregeln, das Subnetz und die Netzwerkschnittstelle.",
        fr: "Le dossier de la réunion contient aussi un modèle qu’Azure a exporté depuis une VM créée dans le portail. L’export a copié des identifiants de ressources réels dans les règles de sécurité, le sous-réseau et l’interface réseau."
    },
    "project.azure-bicep.export.fix": {
        en: "These IDs make a cycle: a resource asks for an ID that exists only after the resource itself. A corrected copy removes the four lines and explains each removal in a comment. Bicep finds the IDs itself during the deployment.",
        pt: "Estes IDs criam um ciclo: um recurso pede um ID que só existe depois do próprio recurso. Uma cópia corrigida retira as quatro linhas e explica cada remoção num comentário. O Bicep encontra os IDs sozinho durante a implementação.",
        lu: "Dës IDen maachen e Krees: eng Ressource freet no enger ID, déi eréischt no der Ressource selwer existéiert. Eng korrigéiert Kopie hëlt déi véier Zeilen eraus an erkläert all Läschung an engem Kommentar. Bicep fënnt d’IDen beim Deployment selwer.",
        de: "Diese IDs erzeugen einen Kreis: Eine Ressource verlangt eine ID, die erst nach der Ressource selbst existiert. Eine korrigierte Kopie entfernt die vier Zeilen und erklärt jede Entfernung in einem Kommentar. Bicep findet die IDs beim Deployment selbst.",
        fr: "Ces identifiants créent un cycle : une ressource demande un identifiant qui n’existe qu’après la ressource elle-même. Une copie corrigée retire les quatre lignes et explique chaque suppression dans un commentaire. Bicep trouve les identifiants lui-même pendant le déploiement."
    },

    "project.azure-bicep.limits.title": {
        en: "Benefits and limits",
        pt: "Vantagens e limites",
        lu: "Virdeeler a Grenzen",
        de: "Vorteile und Grenzen",
        fr: "Avantages et limites"
    },
    "project.azure-bicep.limits.benefits": {
        en: "Benefits",
        pt: "Vantagens",
        lu: "Virdeeler",
        de: "Vorteile",
        fr: "Avantages"
    },
    "project.azure-bicep.limits.b1": {
        en: "Shorter and easier to read than ARM JSON",
        pt: "Mais curto e mais fácil de ler do que ARM JSON",
        lu: "Méi kuerz a méi einfach ze liese wéi ARM JSON",
        de: "Kürzer und leichter zu lesen als ARM JSON",
        fr: "Plus court et plus facile à lire que l’ARM JSON"
    },
    "project.azure-bicep.limits.b2": {
        en: "The same file gives the same result each time",
        pt: "O mesmo ficheiro dá sempre o mesmo resultado",
        lu: "Dee selwechte Fichier gëtt all Kéier dat selwecht Resultat",
        de: "Dieselbe Datei liefert jedes Mal dasselbe Ergebnis",
        fr: "Le même fichier donne chaque fois le même résultat"
    },
    "project.azure-bicep.limits.b3": {
        en: "The infrastructure lives in Git and goes through review like code",
        pt: "A infraestrutura fica no Git e passa por revisão como o código",
        lu: "D’Infrastruktur läit am Git a gëtt wéi Code nogekuckt",
        de: "Die Infrastruktur liegt in Git und wird wie Code geprüft",
        fr: "L’infrastructure vit dans Git et passe en revue comme du code"
    },
    "project.azure-bicep.limits.b4": {
        en: "Names and tags come from parameters, not from manual typing",
        pt: "Os nomes e as etiquetas vêm de parâmetros, não de escrita manual",
        lu: "Nimm an Tags kommen aus Parameteren, net vum Tippen mat der Hand",
        de: "Namen und Tags kommen aus Parametern, nicht aus Handeingaben",
        fr: "Les noms et les étiquettes viennent des paramètres, pas d’une saisie manuelle"
    },
    "project.azure-bicep.limits.limits": {
        en: "Limits",
        pt: "Limites",
        lu: "Grenzen",
        de: "Grenzen",
        fr: "Limites"
    },
    "project.azure-bicep.limits.l1": {
        en: "Bicep works only with Azure, not with AWS or GCP",
        pt: "O Bicep só funciona com o Azure, não com AWS nem GCP",
        lu: "Bicep funktionéiert nëmme mat Azure, net mat AWS oder GCP",
        de: "Bicep funktioniert nur mit Azure, nicht mit AWS oder GCP",
        fr: "Bicep fonctionne seulement avec Azure, pas avec AWS ni GCP"
    },
    "project.azure-bicep.limits.l2": {
        en: "The account that deploys still needs the correct Azure roles",
        pt: "A conta que implementa continua a precisar das funções certas no Azure",
        lu: "De Kont, deen deployéiert, brauch ëmmer nach déi richteg Azure-Rollen",
        de: "Das Konto, das bereitstellt, braucht weiterhin die richtigen Azure-Rollen",
        fr: "Le compte qui déploie a toujours besoin des bons rôles Azure"
    },
    "project.azure-bicep.limits.l3": {
        en: "Deployed resources cost money, so each demo ends with a cleanup",
        pt: "Os recursos implementados custam dinheiro, por isso cada demonstração acaba com uma limpeza",
        lu: "Deployéiert Ressource kaschte Suen, dofir hält all Demo mat engem Opraumen op",
        de: "Bereitgestellte Ressourcen kosten Geld, also endet jede Demo mit einem Aufräumen",
        fr: "Les ressources déployées coûtent de l’argent, donc chaque démo se termine par un nettoyage"
    },

    "project.azure-bicep.terraform.title": {
        en: "Bicep and Terraform",
        pt: "Bicep e Terraform",
        lu: "Bicep an Terraform",
        de: "Bicep und Terraform",
        fr: "Bicep et Terraform"
    },
    "project.azure-bicep.terraform.intro": {
        en: "Later in the same course, I deployed a similar Ubuntu VM with Terraform. My tool <a href=\"project-az-where\">az-where</a> picked a region where the VM size was available. The steps stay the same. The files and commands change.",
        pt: "Mais tarde, no mesmo curso, implementei uma VM Ubuntu parecida com o Terraform. A minha ferramenta <a href=\"project-az-where\">az-where</a> escolheu uma região onde o tamanho da VM estava disponível. Os passos são os mesmos. Os ficheiros e os comandos mudam.",
        lu: "Méi spéit am selwechte Cours hunn ech eng ähnlech Ubuntu-VM mat Terraform deployéiert. Mäin Tool <a href=\"project-az-where\">az-where</a> huet eng Regioun gewielt, wou d’VM-Gréisst disponibel war. D’Schrëtt bleiwen déiselwecht. D’Fichieren an d’Kommandoen änneren.",
        de: "Später im selben Kurs stellte ich eine ähnliche Ubuntu-VM mit Terraform bereit. Mein Tool <a href=\"project-az-where\">az-where</a> wählte eine Region, in der die VM-Größe verfügbar war. Die Schritte bleiben gleich. Die Dateien und Befehle ändern sich.",
        fr: "Plus tard dans le même cours, j’ai déployé une VM Ubuntu similaire avec Terraform. Mon outil <a href=\"project-az-where\">az-where</a> a choisi une région où la taille de VM était disponible. Les étapes restent les mêmes. Les fichiers et les commandes changent."
    },
    "project.azure-bicep.terraform.col.step": {
        en: "Step",
        pt: "Passo",
        lu: "Schrëtt",
        de: "Schritt",
        fr: "Étape"
    },
    "project.azure-bicep.terraform.row.files": {
        en: "Files",
        pt: "Ficheiros",
        lu: "Fichieren",
        de: "Dateien",
        fr: "Fichiers"
    },
    "project.azure-bicep.terraform.files.bicep": {
        en: "A <code>.bicep</code> file and a JSON parameter file",
        pt: "Um ficheiro <code>.bicep</code> e um ficheiro de parâmetros em JSON",
        lu: "E <code>.bicep</code>-Fichier an e Parameterfichier am JSON",
        de: "Eine <code>.bicep</code>-Datei und eine Parameterdatei in JSON",
        fr: "Un fichier <code>.bicep</code> et un fichier de paramètres en JSON"
    },
    "project.azure-bicep.terraform.files.tf": {
        en: "<code>main.tf</code>, <code>variables.tf</code> and a local <code>terraform.tfvars</code>",
        pt: "<code>main.tf</code>, <code>variables.tf</code> e um <code>terraform.tfvars</code> local",
        lu: "<code>main.tf</code>, <code>variables.tf</code> an e lokale <code>terraform.tfvars</code>",
        de: "<code>main.tf</code>, <code>variables.tf</code> und eine lokale <code>terraform.tfvars</code>",
        fr: "<code>main.tf</code>, <code>variables.tf</code> et un <code>terraform.tfvars</code> local"
    },
    "project.azure-bicep.terraform.row.group": {
        en: "Resource group",
        pt: "Grupo de recursos",
        lu: "Ressourcegrupp",
        de: "Ressourcengruppe",
        fr: "Groupe de ressources"
    },
    "project.azure-bicep.terraform.group.bicep": {
        en: "Created with <code>az group create</code> before the deployment",
        pt: "Criado com <code>az group create</code> antes da implementação",
        lu: "Mat <code>az group create</code> virum Deployment gemaach",
        de: "Vor dem Deployment mit <code>az group create</code> erstellt",
        fr: "Créé avec <code>az group create</code> avant le déploiement"
    },
    "project.azure-bicep.terraform.group.tf": {
        en: "A resource in the configuration",
        pt: "Um recurso na configuração",
        lu: "Eng Ressource an der Konfiguratioun",
        de: "Eine Ressource in der Konfiguration",
        fr: "Une ressource dans la configuration"
    },
    "project.azure-bicep.terraform.row.preview": {
        en: "Preview",
        pt: "Pré-visualização",
        lu: "Virschau",
        de: "Vorschau",
        fr: "Aperçu"
    },
    "project.azure-bicep.terraform.row.deploy": {
        en: "Deploy",
        pt: "Implementar",
        lu: "Deployéieren",
        de: "Bereitstellen",
        fr: "Déployer"
    },
    "project.azure-bicep.terraform.row.secret": {
        en: "VM password",
        pt: "Palavra-passe da VM",
        lu: "Passwuert vun der VM",
        de: "VM-Passwort",
        fr: "Mot de passe de la VM"
    },
    "project.azure-bicep.terraform.secret.bicep": {
        en: "A <code>@secure()</code> parameter, given on the command line",
        pt: "Um parâmetro <code>@secure()</code>, dado na linha de comandos",
        lu: "E <code>@secure()</code>-Parameter, deen op der Kommandozeil kënnt",
        de: "Ein <code>@secure()</code>-Parameter, in der Befehlszeile übergeben",
        fr: "Un paramètre <code>@secure()</code>, donné en ligne de commande"
    },
    "project.azure-bicep.terraform.secret.tf": {
        en: "A sensitive variable in a local file. A later step stores it in Azure Key Vault.",
        pt: "Uma variável sensível num ficheiro local. Um passo posterior guarda-a no Azure Key Vault.",
        lu: "Eng sensibel Variabel an engem lokale Fichier. E spéidere Schrëtt späichert se am Azure Key Vault.",
        de: "Eine sensible Variable in einer lokalen Datei. Ein späterer Schritt speichert sie in Azure Key Vault.",
        fr: "Une variable sensible dans un fichier local. Une étape suivante la stocke dans Azure Key Vault."
    },
    "project.azure-bicep.terraform.row.cleanup": {
        en: "Clean up",
        pt: "Limpeza",
        lu: "Opraumen",
        de: "Aufräumen",
        fr: "Nettoyage"
    },
    "project.azure-bicep.terraform.state": {
        en: "Terraform also keeps a state file. This file can contain sensitive values, even with Key Vault, so real projects protect it.",
        pt: "O Terraform também guarda um ficheiro de estado. Este ficheiro pode conter valores sensíveis, mesmo com o Key Vault, por isso os projetos reais protegem-no.",
        lu: "Terraform hält och e State-Fichier. Dëse Fichier kann sensibel Wäerter enthalen, och mat Key Vault, dofir schütze richteg Projeten en.",
        de: "Terraform führt außerdem eine Zustandsdatei. Diese Datei kann sensible Werte enthalten, auch mit Key Vault, also schützen echte Projekte sie.",
        fr: "Terraform garde aussi un fichier d’état. Ce fichier peut contenir des valeurs sensibles, même avec Key Vault, donc les vrais projets le protègent."
    }
});
