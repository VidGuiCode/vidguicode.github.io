Object.assign(translations, {
    "project.lab-pilot.title": {
        en: "Lab Pilot",
        pt: "Lab Pilot",
        lu: "Lab Pilot",
        de: "Lab Pilot",
        fr: "Lab Pilot"
    },
    "project.lab-pilot.lead": {
        en: "Lab Pilot is my AZ-104 school project: a small Azure lab that one command deploys with Terraform. Before each deployment, my own tool az-where selects a region and a VM size that my student subscription can use.",
        pt: "O Lab Pilot é o meu projeto escolar de AZ-104: um pequeno laboratório Azure que um único comando implementa com Terraform. Antes de cada implementação, a minha própria ferramenta az-where escolhe uma região e um tamanho de VM que a minha subscrição de estudante pode usar.",
        lu: "Lab Pilot ass mäi Schoulprojet fir AZ-104: e klengen Azure-Labo, deen ee Kommando mat Terraform deployéiert. Virun all Deployment wielt mäin eegent Tool az-where eng Regioun an eng VM-Gréisst, déi mäi Studenten-Abonnement notze kann.",
        de: "Lab Pilot ist mein AZ-104-Schulprojekt: ein kleines Azure-Labor, das ein einziger Befehl mit Terraform bereitstellt. Vor jeder Bereitstellung wählt mein eigenes Tool az-where eine Region und eine VM-Größe, die mein Studenten-Abonnement nutzen kann.",
        fr: "Lab Pilot est mon projet scolaire AZ-104 : un petit lab Azure qu’une seule commande déploie avec Terraform. Avant chaque déploiement, mon propre outil az-where choisit une région et une taille de VM que mon abonnement étudiant peut utiliser."
    },
    "project.lab-pilot.work": {
        en: "I defined the project, its limits and its milestones. The first minimum deployment ran on 12 November 2026. The break-and-repair scenarios are still open.",
        pt: "Defini o projeto, os seus limites e as suas etapas. A primeira implementação mínima correu a 12 de novembro de 2026. Os cenários de avaria e reparação ainda estão por fazer.",
        lu: "Ech hunn de Projet, seng Grenzen a seng Etappe festgeluecht. Den éischte minimalen Deployment ass den 12. November 2026 gelaf. D’Szenarie mat Futtmaachen a Flécken sinn nach op.",
        de: "Ich habe das Projekt, seine Grenzen und seine Meilensteine festgelegt. Die erste minimale Bereitstellung lief am 12. November 2026. Die Szenarien mit Fehler und Reparatur sind noch offen.",
        fr: "J’ai défini le projet, ses limites et ses jalons. Le premier déploiement minimal a eu lieu le 12 novembre 2026. Les scénarios de panne et de réparation restent à faire."
    },

    "project.lab-pilot.problem.title": {
        en: "A fixed region would fail",
        pt: "Uma região fixa falharia",
        lu: "Eng fix Regioun géif net goen",
        de: "Eine feste Region würde scheitern",
        fr: "Une région fixe échouerait"
    },
    "project.lab-pilot.problem": {
        en: "My student subscription can use only 2 of the 17 EU regions. The usual student VM size, B1s, is not available in any of them. A fixed region or size in the code can make the deployment fail. What the subscription can use also changes over time.",
        pt: "A minha subscrição de estudante só pode usar 2 das 17 regiões da UE. O tamanho de VM habitual para estudantes, B1s, não está disponível em nenhuma delas. Uma região ou um tamanho fixo no código pode fazer falhar a implementação. O que a subscrição pode usar também muda com o tempo.",
        lu: "Mäi Studenten-Abonnement kann nëmmen 2 vun de 17 EU-Regiounen notzen. Déi üblech Studenten-VM-Gréisst, B1s, gëtt et a kenger dovun. Eng fix Regioun oder Gréisst am Code kann den Deployment scheitere loossen. Wat den Abonnement notze kann, ännert sech och mat der Zäit.",
        de: "Mein Studenten-Abonnement kann nur 2 der 17 EU-Regionen nutzen. Die übliche Studenten-VM-Größe B1s ist in keiner davon verfügbar. Eine feste Region oder Größe im Code kann die Bereitstellung scheitern lassen. Was das Abonnement nutzen kann, ändert sich außerdem mit der Zeit.",
        fr: "Mon abonnement étudiant ne peut utiliser que 2 des 17 régions de l’UE. La taille de VM habituelle pour les étudiants, B1s, n’est disponible dans aucune d’elles. Une région ou une taille fixe dans le code peut faire échouer le déploiement. Ce que l’abonnement peut utiliser change aussi avec le temps."
    },
    "project.lab-pilot.problem.plan": {
        en: "The plan has short scenarios. In each one, I set something up, break it on purpose, find the cause with Azure tools and repair it. I keep proof of each step.",
        pt: "O plano tem cenários curtos. Em cada um, configuro algo, avario-o de propósito, encontro a causa com ferramentas do Azure e reparo-o. Guardo uma prova de cada passo.",
        lu: "De Plang huet kuerz Szenarien. An all Szenario riichten ech eppes an, maachen et mat Absicht futti, fannen d’Ursaach mat Azure-Tools a fléckt et. Vun all Schrëtt halen ech e Beweis.",
        de: "Der Plan hat kurze Szenarien. In jedem richte ich etwas ein, mache es absichtlich kaputt, finde die Ursache mit Azure-Tools und repariere es. Von jedem Schritt behalte ich einen Nachweis.",
        fr: "Le plan contient de courts scénarios. Dans chacun, je configure quelque chose, je le casse exprès, je trouve la cause avec les outils Azure et je le répare. Je garde une preuve de chaque étape."
    },
    "project.lab-pilot.role.title": {
        en: "What I did myself",
        pt: "O que fiz eu próprio",
        lu: "Wat ech selwer gemaach hunn",
        de: "Was ich selbst gemacht habe",
        fr: "Ce que j’ai fait moi-même"
    },
    "project.lab-pilot.role": {
        en: "I chose the scope: one Ubuntu VM with a web page, one network and a small budget. I set the limits: Terraform only, no Azure Bastion and a low cost. I ran az-where on my subscription to get real data for the proposal.",
        pt: "Escolhi o âmbito: uma VM Ubuntu com uma página web, uma rede e um orçamento pequeno. Defini os limites: só Terraform, sem Azure Bastion e com um custo baixo. Corri o az-where na minha subscrição para obter dados reais para a proposta.",
        lu: "Ech hunn den Ëmfang gewielt: eng Ubuntu-VM mat enger Websäit, ee Netzwierk an e klenge Budget. Ech hunn d’Grenze festgeluecht: nëmmen Terraform, keen Azure Bastion an niddreg Käschten. Ech hunn az-where op mengem Abonnement lafe gelooss, fir richteg Donnéeë fir d’Propositioun ze kréien.",
        de: "Ich habe den Umfang gewählt: eine Ubuntu-VM mit einer Webseite, ein Netzwerk und ein kleines Budget. Ich habe die Grenzen gesetzt: nur Terraform, kein Azure Bastion und niedrige Kosten. Ich habe az-where auf meinem Abonnement ausgeführt, um echte Daten für den Projektvorschlag zu bekommen.",
        fr: "J’ai choisi le périmètre : une VM Ubuntu avec une page web, un réseau et un petit budget. J’ai fixé les limites : Terraform uniquement, pas d’Azure Bastion et un coût faible. J’ai lancé az-where sur mon abonnement pour obtenir des données réelles pour la proposition."
    },
    "project.lab-pilot.role.ai": {
        en: "I worked with an AI coding assistant on the proposal and the lab code. The teacher accepted the proposal. On 12 November 2026, I showed the class how I made it.",
        pt: "Trabalhei com um assistente de programação com IA na proposta e no código do laboratório. O professor aceitou a proposta. A 12 de novembro de 2026, mostrei à turma como a fiz.",
        lu: "Ech hu mat engem KI-Programméierassistent un der Propositioun an um Code vum Labo geschafft. De Proff huet d’Propositioun ugeholl. Den 12. November 2026 hunn ech der Klass gewisen, wéi ech se gemaach hunn.",
        de: "Ich habe mit einem KI-Programmierassistenten am Projektvorschlag und am Code des Labors gearbeitet. Der Lehrer hat den Vorschlag angenommen. Am 12. November 2026 habe ich der Klasse gezeigt, wie ich ihn erstellt habe.",
        fr: "J’ai travaillé avec un assistant de programmation IA sur la proposition et le code du lab. L’enseignant a accepté la proposition. Le 12 novembre 2026, j’ai montré à la classe comment je l’ai préparée."
    },
    "project.lab-pilot.result.title": {
        en: "Where the project is now",
        pt: "Em que ponto está o projeto",
        lu: "Wou de Projet elo steet",
        de: "Wo das Projekt jetzt steht",
        fr: "Où en est le projet"
    },
    "project.lab-pilot.result": {
        en: "The first minimum deployment worked. The web page answered from the VM in Azure. After the test, the VM was stopped to save cost. Storage, monitoring and backup are not built yet. I have not done the scenarios myself yet.",
        pt: "A primeira implementação mínima funcionou. A página web respondeu a partir da VM no Azure. Depois do teste, a VM foi parada para poupar custos. O armazenamento, a monitorização e a cópia de segurança ainda não estão construídos. Ainda não fiz os cenários eu próprio.",
        lu: "Den éischte minimalen Deployment huet geklappt. D’Websäit huet vun der VM an Azure geäntwert. Nom Test gouf d’VM gestoppt, fir Käschten ze spueren. Späicher, Monitoring a Backup sinn nach net opgebaut. D’Szenarien hunn ech nach net selwer gemaach.",
        de: "Die erste minimale Bereitstellung hat funktioniert. Die Webseite hat von der VM in Azure geantwortet. Nach dem Test wurde die VM gestoppt, um Kosten zu sparen. Speicher, Monitoring und Backup sind noch nicht aufgebaut. Die Szenarien habe ich noch nicht selbst durchgeführt.",
        fr: "Le premier déploiement minimal a fonctionné. La page web a répondu depuis la VM dans Azure. Après le test, la VM a été arrêtée pour économiser les coûts. Le stockage, la supervision et la sauvegarde ne sont pas encore construits. Je n’ai pas encore fait les scénarios moi-même."
    },

    "project.lab-pilot.design.title": {
        en: "Two layers and one command",
        pt: "Duas camadas e um comando",
        lu: "Zwou Schichten an ee Kommando",
        de: "Zwei Schichten und ein Befehl",
        fr: "Deux couches et une commande"
    },
    "project.lab-pilot.design.body": {
        en: "The lab has two Terraform layers. The base layer holds the network, the firewall rules and the budgets. The VM layer holds one Ubuntu 24.04 VM and its public IP address. I can remove and recreate the VM layer, and the base stays.",
        pt: "O laboratório tem duas camadas Terraform. A camada base contém a rede, as regras de firewall e os orçamentos. A camada da VM contém uma VM Ubuntu 24.04 e o seu endereço IP público. Posso remover e recriar a camada da VM, e a base mantém-se.",
        lu: "De Labo huet zwou Terraform-Schichten. D’Basisschicht huet d’Netzwierk, d’Firewallreegelen an d’Budgeten. D’VM-Schicht huet eng Ubuntu-24.04-VM an hir ëffentlech IP-Adress. Ech kann d’VM-Schicht läschen an nei uleeën, an d’Basis bleift.",
        de: "Das Labor hat zwei Terraform-Schichten. Die Basisschicht enthält das Netzwerk, die Firewall-Regeln und die Budgets. Die VM-Schicht enthält eine Ubuntu-24.04-VM und ihre öffentliche IP-Adresse. Ich kann die VM-Schicht entfernen und neu anlegen, und die Basis bleibt.",
        fr: "Le lab a deux couches Terraform. La couche de base contient le réseau, les règles de pare-feu et les budgets. La couche VM contient une VM Ubuntu 24.04 et son adresse IP publique. Je peux supprimer et recréer la couche VM, et la base reste."
    },
    "project.lab-pilot.cmd.command": {
        en: "Command",
        pt: "Comando",
        lu: "Kommando",
        de: "Befehl",
        fr: "Commande"
    },
    "project.lab-pilot.cmd.does": {
        en: "What it does",
        pt: "O que faz",
        lu: "Wat et mécht",
        de: "Was er macht",
        fr: "Ce qu’elle fait"
    },
    "project.lab-pilot.cmd.state": {
        en: "State",
        pt: "Estado",
        lu: "Stand",
        de: "Stand",
        fr: "État"
    },
    "project.lab-pilot.cmd.up": {
        en: "Selects the region and the size, then deploys the base and the VM layer",
        pt: "Escolhe a região e o tamanho e depois implementa a base e a camada da VM",
        lu: "Wielt d’Regioun an d’Gréisst an deployéiert dann d’Basis an d’VM-Schicht",
        de: "Wählt Region und Größe und stellt dann die Basis und die VM-Schicht bereit",
        fr: "Choisit la région et la taille, puis déploie la base et la couche VM"
    },
    "project.lab-pilot.cmd.used": {
        en: "Used on 12 November 2026",
        pt: "Usado a 12 de novembro de 2026",
        lu: "Den 12. November 2026 benotzt",
        de: "Am 12. November 2026 genutzt",
        fr: "Utilisée le 12 novembre 2026"
    },
    "project.lab-pilot.cmd.vm": {
        en: "Removes or recreates only the VM layer",
        pt: "Remove ou recria só a camada da VM",
        lu: "Läscht oder mécht nëmmen d’VM-Schicht nei",
        de: "Entfernt oder erstellt nur die VM-Schicht neu",
        fr: "Supprime ou recrée uniquement la couche VM"
    },
    "project.lab-pilot.cmd.untested": {
        en: "Written, not tested yet",
        pt: "Escrito, ainda não testado",
        lu: "Geschriwwen, nach net getest",
        de: "Geschrieben, noch nicht getestet",
        fr: "Écrite, pas encore testée"
    },
    "project.lab-pilot.cmd.down": {
        en: "Removes everything, budgets included",
        pt: "Remove tudo, incluindo os orçamentos",
        lu: "Läscht alles, d’Budgeten abegraff",
        de: "Entfernt alles, auch die Budgets",
        fr: "Supprime tout, budgets compris"
    },
    "project.lab-pilot.design.access": {
        en: "SSH is open only from my IP address. Run Command is the emergency way in. I do not use Azure Bastion, because it costs too much for this lab.",
        pt: "O SSH só está aberto a partir do meu endereço IP. O Run Command é o acesso de emergência. Não uso o Azure Bastion, porque custa demasiado para este laboratório.",
        lu: "SSH ass nëmme vu menger IP-Adress op. Run Command ass den Noutzougang. Ech benotzen keen Azure Bastion, well en ze vill fir dëse Labo kascht.",
        de: "SSH ist nur von meiner IP-Adresse aus offen. Run Command ist der Notfallzugang. Ich nutze kein Azure Bastion, weil es für dieses Labor zu viel kostet.",
        fr: "SSH n’est ouvert que depuis mon adresse IP. Run Command sert d’accès de secours. Je n’utilise pas Azure Bastion, car il coûte trop cher pour ce lab."
    },
    "project.lab-pilot.image1": {
        en: "The planned lab from my proposal. The first deployment built only the network, the firewall rules, the budgets and the VM.",
        pt: "O laboratório planeado na minha proposta. A primeira implementação construiu só a rede, as regras de firewall, os orçamentos e a VM.",
        lu: "De geplangte Labo aus menger Propositioun. Den éischten Deployment huet nëmmen d’Netzwierk, d’Firewallreegelen, d’Budgeten an d’VM opgebaut.",
        de: "Das geplante Labor aus meinem Projektvorschlag. Die erste Bereitstellung hat nur das Netzwerk, die Firewall-Regeln, die Budgets und die VM aufgebaut.",
        fr: "Le lab prévu dans ma proposition. Le premier déploiement n’a construit que le réseau, les règles de pare-feu, les budgets et la VM."
    },

    "project.lab-pilot.region.title": {
        en: "az-where selects the region and the size",
        pt: "O az-where escolhe a região e o tamanho",
        lu: "az-where wielt d’Regioun an d’Gréisst",
        de: "az-where wählt Region und Größe",
        fr: "az-where choisit la région et la taille"
    },
    "project.lab-pilot.region.body": {
        en: "The Terraform code has no fixed region and no fixed VM size. Before each deployment, the lab script runs <a href=\"project-az-where\">az-where</a>, my open-source command-line tool.",
        pt: "O código Terraform não tem nenhuma região fixa nem nenhum tamanho de VM fixo. Antes de cada implementação, o script do laboratório corre o <a href=\"project-az-where\">az-where</a>, a minha ferramenta de linha de comandos open source.",
        lu: "Den Terraform-Code huet keng fix Regioun a keng fix VM-Gréisst. Virun all Deployment start de Labo-Skript <a href=\"project-az-where\">az-where</a>, mäi Open-Source-Kommandozeilentool.",
        de: "Der Terraform-Code hat keine feste Region und keine feste VM-Größe. Vor jeder Bereitstellung führt das Labor-Skript <a href=\"project-az-where\">az-where</a> aus, mein Open-Source-Kommandozeilentool.",
        fr: "Le code Terraform n’a ni région fixe ni taille de VM fixe. Avant chaque déploiement, le script du lab lance <a href=\"project-az-where\">az-where</a>, mon outil open source en ligne de commande."
    },
    "project.lab-pilot.region.step1": {
        en: "az-where scans all EU regions for the two accepted sizes: B2als v2 first, B2ats v2 second.",
        pt: "O az-where analisa todas as regiões da UE para os dois tamanhos aceites: primeiro B2als v2, depois B2ats v2.",
        lu: "az-where scannt all EU-Regioune fir déi zwou akzeptéiert Gréissten: als éischt B2als v2, als zweet B2ats v2.",
        de: "az-where prüft alle EU-Regionen für die zwei akzeptierten Größen: zuerst B2als v2, dann B2ats v2.",
        fr: "az-where analyse toutes les régions de l’UE pour les deux tailles acceptées : d’abord B2als v2, puis B2ats v2."
    },
    "project.lab-pilot.region.step2": {
        en: "A region counts only if Azure offers the size there, the quota has room and Azure Policy allows the region.",
        pt: "Uma região só conta se o Azure oferecer lá o tamanho, se houver quota livre e se a Azure Policy permitir a região.",
        lu: "Eng Regioun zielt nëmmen, wann Azure d’Gréisst do ubitt, d’Quota Plaz huet an d’Azure Policy d’Regioun erlaabt.",
        de: "Eine Region zählt nur, wenn Azure die Größe dort anbietet, das Kontingent frei ist und Azure Policy die Region erlaubt.",
        fr: "Une région ne compte que si Azure y propose la taille, si le quota a de la place et si Azure Policy autorise la région."
    },
    "project.lab-pilot.region.step3": {
        en: "The first size on the list that works wins. If it works in more than one region, the script compares the hourly prices and takes the cheapest region.",
        pt: "Ganha o primeiro tamanho da lista que funciona. Se funcionar em mais de uma região, o script compara os preços por hora e escolhe a região mais barata.",
        lu: "Déi éischt Gréisst op der Lëscht, déi geet, gewënnt. Wann se a méi wéi enger Regioun geet, vergläicht de Skript d’Stonnepräisser an hëlt déi bëllegst Regioun.",
        de: "Die erste Größe auf der Liste, die funktioniert, gewinnt. Funktioniert sie in mehreren Regionen, vergleicht das Skript die Stundenpreise und nimmt die günstigste Region.",
        fr: "La première taille de la liste qui fonctionne l’emporte. Si elle fonctionne dans plusieurs régions, le script compare les prix horaires et prend la région la moins chère."
    },
    "project.lab-pilot.region.step4": {
        en: "The script gives the region and the size to Terraform and adds one line to a decision log.",
        pt: "O script passa a região e o tamanho ao Terraform e acrescenta uma linha a um registo de decisões.",
        lu: "De Skript gëtt d’Regioun an d’Gréisst un Terraform weider a schreift eng Zeil an e Log vun den Entscheedungen.",
        de: "Das Skript übergibt Region und Größe an Terraform und schreibt eine Zeile in ein Entscheidungsprotokoll.",
        fr: "Le script transmet la région et la taille à Terraform et ajoute une ligne à un journal des décisions."
    },
    "project.lab-pilot.region.price": {
        en: "On its own, <code>azw pick</code> returns the first region that works. In my test, it returned Norway East, but Sweden Central is cheaper. For this reason, the script compares the prices.",
        pt: "Sozinho, o <code>azw pick</code> devolve a primeira região que funciona. No meu teste, devolveu Norway East, mas Sweden Central é mais barata. Por isso, o script compara os preços.",
        lu: "Eleng gëtt <code>azw pick</code> déi éischt Regioun zréck, déi geet. A mengem Test war dat Norway East, mee Sweden Central ass méi bëlleg. Dofir vergläicht de Skript d’Präisser.",
        de: "Allein gibt <code>azw pick</code> die erste Region zurück, die funktioniert. In meinem Test war das Norway East, aber Sweden Central ist günstiger. Deshalb vergleicht das Skript die Preise.",
        fr: "Seul, <code>azw pick</code> renvoie la première région qui fonctionne. Lors de mon test, il a renvoyé Norway East, mais Sweden Central est moins cher. C’est pourquoi le script compare les prix."
    },

    "project.lab-pilot.milestones.title": {
        en: "Milestones",
        pt: "Etapas",
        lu: "Etappen",
        de: "Meilensteine",
        fr: "Jalons"
    },
    "project.lab-pilot.milestones.intro": {
        en: "The teacher said that the plan had too many scenarios for the time. I made Compute and Storage optional. The core is the deployment, Networking, Governance and Cost. Monitoring stays in scope if time allows.",
        pt: "O professor disse que o plano tinha demasiados cenários para o tempo disponível. Tornei Compute e Storage opcionais. O núcleo é a implementação, Networking, Governance e Cost. Monitoring fica no âmbito se houver tempo.",
        lu: "De Proff sot, datt de Plang ze vill Szenarie fir déi Zäit hat. Ech hunn Compute a Storage optional gemaach. De Kär ass den Deployment, Networking, Governance a Cost. Monitoring bleift dran, wann d’Zäit duergeet.",
        de: "Der Lehrer sagte, dass der Plan zu viele Szenarien für die verfügbare Zeit hatte. Ich habe Compute und Storage optional gemacht. Der Kern sind die Bereitstellung, Networking, Governance und Cost. Monitoring bleibt im Umfang, wenn die Zeit reicht.",
        fr: "L’enseignant a dit que le plan avait trop de scénarios pour le temps disponible. J’ai rendu Compute et Storage optionnels. Le cœur est le déploiement, Networking, Governance et Cost. Monitoring reste prévu si le temps le permet."
    },
    "project.lab-pilot.ms.step": {
        en: "Step",
        pt: "Etapa",
        lu: "Etapp",
        de: "Schritt",
        fr: "Étape"
    },
    "project.lab-pilot.ms.done": {
        en: "Done when",
        pt: "Concluída quando",
        lu: "Fäerdeg, wann",
        de: "Erledigt, wenn",
        fr: "Terminée quand"
    },
    "project.lab-pilot.ms.state": {
        en: "State",
        pt: "Estado",
        lu: "Stand",
        de: "Stand",
        fr: "État"
    },
    "project.lab-pilot.ms.proposal": {
        en: "Proposal",
        pt: "Proposta",
        lu: "Propositioun",
        de: "Projektvorschlag",
        fr: "Proposition"
    },
    "project.lab-pilot.ms.proposal.done": {
        en: "The proposal is submitted as a PDF.",
        pt: "A proposta é entregue em PDF.",
        lu: "D’Propositioun ass als PDF ofginn.",
        de: "Der Vorschlag ist als PDF eingereicht.",
        fr: "La proposition est remise en PDF."
    },
    "project.lab-pilot.ms.proposal.state": {
        en: "Done. The teacher accepted it.",
        pt: "Concluída. O professor aceitou-a.",
        lu: "Fäerdeg. De Proff huet se ugeholl.",
        de: "Erledigt. Der Lehrer hat ihn angenommen.",
        fr: "Terminée. L’enseignant l’a acceptée."
    },
    "project.lab-pilot.ms.m1": {
        en: "M1 Lab deploys",
        pt: "M1 O laboratório é implementado",
        lu: "M1 De Labo gëtt deployéiert",
        de: "M1 Labor wird bereitgestellt",
        fr: "M1 Le lab se déploie"
    },
    "project.lab-pilot.ms.m1.done": {
        en: "One command deploys the lab in the region that az-where selects. The budgets are active.",
        pt: "Um comando implementa o laboratório na região que o az-where escolhe. Os orçamentos estão ativos.",
        lu: "Ee Kommando deployéiert de Labo an der Regioun, déi az-where wielt. D’Budgete sinn aktiv.",
        de: "Ein Befehl stellt das Labor in der Region bereit, die az-where wählt. Die Budgets sind aktiv.",
        fr: "Une commande déploie le lab dans la région choisie par az-where. Les budgets sont actifs."
    },
    "project.lab-pilot.ms.m1.state": {
        en: "Partly done. First minimum deployment on 12 November 2026.",
        pt: "Parcialmente concluída. Primeira implementação mínima a 12 de novembro de 2026.",
        lu: "Deelweis fäerdeg. Éischte minimalen Deployment den 12. November 2026.",
        de: "Teilweise erledigt. Erste minimale Bereitstellung am 12. November 2026.",
        fr: "En partie terminée. Premier déploiement minimal le 12 novembre 2026."
    },
    "project.lab-pilot.ms.m2": {
        en: "M2 Networking and Governance",
        pt: "M2 Networking e Governance",
        lu: "M2 Networking a Governance",
        de: "M2 Networking und Governance",
        fr: "M2 Networking et Governance"
    },
    "project.lab-pilot.ms.m2.done": {
        en: "Proof exists for each scenario.",
        pt: "Existe uma prova para cada cenário.",
        lu: "Fir all Szenario gëtt et e Beweis.",
        de: "Für jedes Szenario gibt es einen Nachweis.",
        fr: "Une preuve existe pour chaque scénario."
    },
    "project.lab-pilot.ms.m2.state": {
        en: "Networking is prepared. I have not done it myself yet.",
        pt: "Networking está preparado. Ainda não o fiz eu próprio.",
        lu: "Networking ass virbereet. Ech hunn et nach net selwer gemaach.",
        de: "Networking ist vorbereitet. Ich habe es noch nicht selbst durchgeführt.",
        fr: "Networking est préparé. Je ne l’ai pas encore fait moi-même."
    },
    "project.lab-pilot.ms.m3": {
        en: "M3 Cost, then Monitoring if time allows",
        pt: "M3 Cost e depois Monitoring, se houver tempo",
        lu: "M3 Cost, dann Monitoring, wann d’Zäit duergeet",
        de: "M3 Cost, dann Monitoring, wenn die Zeit reicht",
        fr: "M3 Cost, puis Monitoring si le temps le permet"
    },
    "project.lab-pilot.ms.m3.done": {
        en: "Proof exists for each scenario done.",
        pt: "Existe uma prova para cada cenário feito.",
        lu: "Fir all gemaachte Szenario gëtt et e Beweis.",
        de: "Für jedes durchgeführte Szenario gibt es einen Nachweis.",
        fr: "Une preuve existe pour chaque scénario réalisé."
    },
    "project.lab-pilot.ms.notStarted": {
        en: "Not started",
        pt: "Por começar",
        lu: "Nach net ugefaangen",
        de: "Nicht begonnen",
        fr: "Pas commencé"
    },
    "project.lab-pilot.ms.m4": {
        en: "M4 Demo",
        pt: "M4 Demonstração",
        lu: "M4 Demo",
        de: "M4 Demo",
        fr: "M4 Démo"
    },
    "project.lab-pilot.ms.m4.done": {
        en: "The report, the README and the demo are ready. The lab is deleted.",
        pt: "O relatório, o README e a demonstração estão prontos. O laboratório é apagado.",
        lu: "De Rapport, de README an d’Demo si prett. De Labo ass geläscht.",
        de: "Der Bericht, das README und die Demo sind fertig. Das Labor ist gelöscht.",
        fr: "Le rapport, le README et la démo sont prêts. Le lab est supprimé."
    },

    "project.lab-pilot.deploy.title": {
        en: "What the first deployment proved",
        pt: "O que a primeira implementação provou",
        lu: "Wat den éischten Deployment beweist huet",
        de: "Was die erste Bereitstellung gezeigt hat",
        fr: "Ce que le premier déploiement a prouvé"
    },
    "project.lab-pilot.deploy.select": {
        en: "<code>lab up</code> selected the B2als v2 size in Sweden Central at €0.0349 per hour. Norway East cost €0.0426 per hour.",
        pt: "O <code>lab up</code> escolheu o tamanho B2als v2 em Sweden Central, a 0,0349 € por hora. Norway East custava 0,0426 € por hora.",
        lu: "<code>lab up</code> huet d’Gréisst B2als v2 a Sweden Central fir 0,0349 € pro Stonn gewielt. Norway East hätt 0,0426 € pro Stonn kascht.",
        de: "<code>lab up</code> wählte die Größe B2als v2 in Sweden Central für 0,0349 € pro Stunde. Norway East kostete 0,0426 € pro Stunde.",
        fr: "<code>lab up</code> a choisi la taille B2als v2 dans Sweden Central à 0,0349 € par heure. Norway East coûtait 0,0426 € par heure."
    },
    "project.lab-pilot.deploy.resources": {
        en: "Terraform created the resource group, the network, the firewall rules and the VM with its public IP address. The VM shuts down every day at 22:00.",
        pt: "O Terraform criou o grupo de recursos, a rede, as regras de firewall e a VM com o seu endereço IP público. A VM desliga-se todos os dias às 22:00.",
        lu: "Terraform huet d’Ressourcegrupp, d’Netzwierk, d’Firewallreegelen an d’VM mat hirer ëffentlecher IP-Adress ugeluecht. D’VM schalt all Dag um 22:00 Auer of.",
        de: "Terraform legte die Ressourcengruppe, das Netzwerk, die Firewall-Regeln und die VM mit ihrer öffentlichen IP-Adresse an. Die VM schaltet sich jeden Tag um 22:00 Uhr ab.",
        fr: "Terraform a créé le groupe de ressources, le réseau, les règles de pare-feu et la VM avec son adresse IP publique. La VM s’éteint chaque jour à 22 h 00."
    },
    "project.lab-pilot.deploy.budgets": {
        en: "Two budgets are active on the resource group: €20 and a €2 test budget. The €2 budget must prove that an alert email arrives.",
        pt: "Há dois orçamentos ativos no grupo de recursos: 20 € e um orçamento de teste de 2 €. O orçamento de 2 € deve provar que chega um email de alerta.",
        lu: "Zwee Budgete sinn op der Ressourcegrupp aktiv: 20 € an en Testbudget vun 2 €. Den 2-€-Budget soll beweisen, datt eng Alarm-E-Mail ukënnt.",
        de: "Zwei Budgets sind auf der Ressourcengruppe aktiv: 20 € und ein Testbudget von 2 €. Das 2-€-Budget soll zeigen, dass eine Warn-E-Mail ankommt.",
        fr: "Deux budgets sont actifs sur le groupe de ressources : 20 € et un budget de test de 2 €. Le budget de 2 € doit prouver qu’un email d’alerte arrive."
    },
    "project.lab-pilot.deploy.page": {
        en: "cloud-init installed Docker and started an Nginx container with the Lab Pilot page. The page answered with HTTP 200.",
        pt: "O cloud-init instalou o Docker e iniciou um contentor Nginx com a página do Lab Pilot. A página respondeu com HTTP 200.",
        lu: "cloud-init huet Docker installéiert an en Nginx-Container mat der Lab-Pilot-Säit gestart. D’Säit huet mat HTTP 200 geäntwert.",
        de: "cloud-init installierte Docker und startete einen Nginx-Container mit der Lab-Pilot-Seite. Die Seite antwortete mit HTTP 200.",
        fr: "cloud-init a installé Docker et lancé un conteneur Nginx avec la page Lab Pilot. La page a répondu avec HTTP 200."
    },
    "project.lab-pilot.deploy.stopped": {
        en: "After the test, the VM was stopped (deallocated). Nothing was deleted.",
        pt: "Depois do teste, a VM foi parada (desalocada). Nada foi apagado.",
        lu: "Nom Test gouf d’VM gestoppt (deallokéiert). Näischt gouf geläscht.",
        de: "Nach dem Test wurde die VM gestoppt (freigegeben). Nichts wurde gelöscht.",
        fr: "Après le test, la VM a été arrêtée (désallouée). Rien n’a été supprimé."
    },
    "project.lab-pilot.deploy.log": {
        en: "The decision log line from this deployment:",
        pt: "A linha do registo de decisões desta implementação:",
        lu: "D’Zeil am Log vun den Entscheedunge vun dësem Deployment:",
        de: "Die Zeile im Entscheidungsprotokoll zu dieser Bereitstellung:",
        fr: "La ligne du journal des décisions pour ce déploiement :"
    },
    "project.lab-pilot.deploy.priority.title": {
        en: "The deny rule needed a new priority",
        pt: "A regra de bloqueio precisou de outra prioridade",
        lu: "D’Spärreegel huet eng nei Prioritéit gebraucht",
        de: "Die Sperrregel brauchte eine neue Priorität",
        fr: "La règle de blocage a dû changer de priorité"
    },
    "project.lab-pilot.deploy.priority": {
        en: "Azure accepts firewall rule priorities from 100 to 4096 only. The first plan put the test deny rule at 90, which is not possible. The web rule now uses 110, and the test deny rule will use 100.",
        pt: "O Azure só aceita prioridades de regras de firewall entre 100 e 4096. O primeiro plano punha a regra de bloqueio de teste em 90, o que não é possível. A regra web usa agora 110, e a regra de bloqueio de teste vai usar 100.",
        lu: "Azure akzeptéiert Prioritéite fir Firewallreegelen nëmme vun 100 bis 4096. Den éischte Plang hat d’Test-Spärreegel op 90, an dat geet net. D’Webreegel benotzt elo 110, an d’Test-Spärreegel wäert 100 benotzen.",
        de: "Azure akzeptiert für Firewall-Regeln nur Prioritäten von 100 bis 4096. Der erste Plan setzte die Test-Sperrregel auf 90, und das ist nicht möglich. Die Web-Regel nutzt jetzt 110, und die Test-Sperrregel wird 100 nutzen.",
        fr: "Azure n’accepte que des priorités de 100 à 4096 pour les règles de pare-feu. Le premier plan mettait la règle de blocage de test à 90, ce qui n’est pas possible. La règle web utilise maintenant 110, et la règle de blocage de test utilisera 100."
    },
    "project.lab-pilot.deploy.rescan.title": {
        en: "One scan returned no quota",
        pt: "Uma análise não devolveu a quota",
        lu: "E Scan huet keng Quota zréckginn",
        de: "Ein Scan lieferte kein Kontingent",
        fr: "Une analyse n’a renvoyé aucun quota"
    },
    "project.lab-pilot.deploy.rescan": {
        en: "One scan returned no quota data for Sweden Central and selected the more expensive region. The script now scans again, up to 3 times, when a region returns an unknown quota.",
        pt: "Uma análise não devolveu dados de quota para Sweden Central e escolheu a região mais cara. Agora o script volta a analisar, até 3 vezes, quando uma região devolve uma quota desconhecida.",
        lu: "E Scan huet fir Sweden Central keng Quota-Donnéeë zréckginn an déi méi deier Regioun gewielt. De Skript scannt elo nach eng Kéier, bis zu 3 Mol, wann eng Regioun eng onbekannt Quota zréckgëtt.",
        de: "Ein Scan lieferte für Sweden Central keine Kontingentdaten und wählte die teurere Region. Das Skript scannt jetzt erneut, bis zu 3 Mal, wenn eine Region ein unbekanntes Kontingent meldet.",
        fr: "Une analyse n’a renvoyé aucune donnée de quota pour Sweden Central et a choisi la région la plus chère. Le script relance maintenant l’analyse, jusqu’à 3 fois, quand une région renvoie un quota inconnu."
    },

    "project.lab-pilot.next.title": {
        en: "Next steps",
        pt: "Próximos passos",
        lu: "Nächst Schrëtt",
        de: "Nächste Schritte",
        fr: "Prochaines étapes"
    },
    "project.lab-pilot.next.network": {
        en: "<strong>Networking.</strong> Block HTTP with a firewall rule, find the rule with IP flow verify in Network Watcher and repair it. Then block SSH and use Run Command. The steps are written. I still have to do them myself.",
        pt: "<strong>Networking.</strong> Bloquear o HTTP com uma regra de firewall, encontrar a regra com o IP flow verify do Network Watcher e reparar. Depois bloquear o SSH e usar o Run Command. Os passos estão escritos. Ainda tenho de os fazer eu próprio.",
        lu: "<strong>Networking.</strong> HTTP mat enger Firewallreegel spären, d’Reegel mat IP flow verify am Network Watcher fannen a flécken. Duerno SSH spären a Run Command benotzen. D’Schrëtt si geschriwwen. Ech muss se nach selwer maachen.",
        de: "<strong>Networking.</strong> HTTP mit einer Firewall-Regel sperren, die Regel mit IP flow verify im Network Watcher finden und reparieren. Danach SSH sperren und Run Command nutzen. Die Schritte sind geschrieben. Ich muss sie noch selbst durchführen.",
        fr: "<strong>Networking.</strong> Bloquer HTTP avec une règle de pare-feu, trouver la règle avec IP flow verify dans Network Watcher et réparer. Ensuite, bloquer SSH et utiliser Run Command. Les étapes sont écrites. Je dois encore les faire moi-même."
    },
    "project.lab-pilot.next.governance": {
        en: "<strong>Governance.</strong> A policy blocks the current region, and az-where moves the lab to the other region. I also test allowed and denied access with RBAC and add a delete lock.",
        pt: "<strong>Governance.</strong> Uma política bloqueia a região atual, e o az-where muda o laboratório para a outra região. Também testo acessos permitidos e negados com RBAC e adiciono um bloqueio contra eliminação.",
        lu: "<strong>Governance.</strong> Eng Policy spärt déi aktuell Regioun, an az-where réckelt de Labo an déi aner Regioun. Ech teste och erlaabten a verbuedenen Zougrëff mat RBAC a setzen e Läschspär.",
        de: "<strong>Governance.</strong> Eine Richtlinie sperrt die aktuelle Region, und az-where verschiebt das Labor in die andere Region. Ich teste außerdem erlaubten und verweigerten Zugriff mit RBAC und setze eine Löschsperre.",
        fr: "<strong>Governance.</strong> Une stratégie bloque la région actuelle, et az-where déplace le lab vers l’autre région. Je teste aussi un accès autorisé et refusé avec RBAC et j’ajoute un verrou contre la suppression."
    },
    "project.lab-pilot.next.cost": {
        en: "<strong>Cost.</strong> Show the cost per tag and receive the email from the €2 test budget.",
        pt: "<strong>Cost.</strong> Mostrar o custo por etiqueta e receber o email do orçamento de teste de 2 €.",
        lu: "<strong>Cost.</strong> D’Käschte pro Ressourcen-Tag weisen an d’E-Mail vum Testbudget vun 2 € kréien.",
        de: "<strong>Cost.</strong> Die Kosten je Ressourcen-Tag anzeigen und die E-Mail des 2-€-Testbudgets erhalten.",
        fr: "<strong>Cost.</strong> Afficher le coût par étiquette et recevoir l’email du budget de test de 2 €."
    },
    "project.lab-pilot.next.base": {
        en: "<strong>Base layer.</strong> Add the storage account, the Log Analytics workspace, the heartbeat alert and the backup vault.",
        pt: "<strong>Camada base.</strong> Adicionar a conta de armazenamento, o espaço de trabalho do Log Analytics, o alerta de heartbeat e o cofre de cópias de segurança.",
        lu: "<strong>Basisschicht.</strong> De Storage-Account, de Log-Analytics-Workspace, den Heartbeat-Alarm an de Backup-Vault derbäisetzen.",
        de: "<strong>Basisschicht.</strong> Das Speicherkonto, den Log-Analytics-Arbeitsbereich, die Heartbeat-Warnung und den Backup-Tresor hinzufügen.",
        fr: "<strong>Couche de base.</strong> Ajouter le compte de stockage, l’espace de travail Log Analytics, l’alerte de heartbeat et le coffre de sauvegarde."
    },
    "project.lab-pilot.next.demo": {
        en: "<strong>Demo.</strong> Write the report and the README and give a live demo. Then <code>lab down</code> deletes the whole lab.",
        pt: "<strong>Demonstração.</strong> Escrever o relatório e o README e fazer uma demonstração ao vivo. Depois, o <code>lab down</code> apaga todo o laboratório.",
        lu: "<strong>Demo.</strong> De Rapport an de README schreiwen an eng Live-Demo weisen. Duerno läscht <code>lab down</code> de ganze Labo.",
        de: "<strong>Demo.</strong> Den Bericht und das README schreiben und eine Live-Demo zeigen. Danach löscht <code>lab down</code> das ganze Labor.",
        fr: "<strong>Démo.</strong> Rédiger le rapport et le README et faire une démo en direct. Ensuite, <code>lab down</code> supprime tout le lab."
    }
});
