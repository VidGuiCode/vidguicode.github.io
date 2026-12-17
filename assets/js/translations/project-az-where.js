Object.assign(translations, {
    "project.az-where.title": {
        en: "az-where",
        pt: "az-where",
        lu: "az-where",
        de: "az-where",
        fr: "az-where"
    },
    "project.az-where.lead": {
        en: "Azure can list a virtual machine in a region even when my subscription can’t deploy it there. I built az-where to find out why before I start a deployment.",
        pt: "O Azure pode indicar uma máquina virtual numa região onde a minha subscrição não permite criá-la. Criei o az-where para descobrir a razão antes de iniciar a implementação.",
        lu: "Azure kann eng virtuell Maschinn an enger Regioun weisen, och wann ech se mat mengem Abonnement do net uleeë kann. Ech hu mat az-where e Wee gebaut, fir de Grond am Viraus ze fannen.",
        de: "Azure kann eine virtuelle Maschine in einer Region anzeigen, in der mein Abo die Bereitstellung nicht zulässt. Mit az-where finde ich den Grund vor dem Start heraus.",
        fr: "Azure peut afficher une machine virtuelle dans une région où mon abonnement ne permet pas de la créer. J’ai développé az-where pour comprendre pourquoi avant de lancer le déploiement."
    },
    "project.az-where.work": {
        en: "One command compares regions and explains what blocks a deployment. The checks use my Azure login and leave my resources unchanged.",
        pt: "Um comando compara regiões e explica o que impede a implementação. As verificações usam a minha sessão do Azure e não alteram os recursos.",
        lu: "Ee Kommando vergläicht Regiounen a weist, wat den Deploiement blockéiert. D’Kontrolle benotze meng Azure-Sessioun an ännere keng Ressourcen.",
        de: "Ein Befehl vergleicht Regionen und zeigt, was die Bereitstellung verhindert. Die Prüfungen nutzen meine Azure-Anmeldung und ändern keine Ressourcen.",
        fr: "Une commande compare les régions et explique ce qui bloque le déploiement. Les vérifications utilisent ma session Azure sans modifier mes ressources."
    },
    "project.az-where.demo.title": {
        en: "Where will this server fit?",
        pt: "Onde posso criar este servidor?",
        lu: "Wou ass Plaz fir dëse Server?",
        de: "Wo ist Platz für diesen Server?",
        fr: "Où déployer ce serveur ?"
    },
    "project.az-where.demo.hint": {
        en: "Compare the same B1s virtual machine in two regions. These sample limits come from the project guide.",
        pt: "Compara a mesma máquina virtual B1s em duas regiões. Os limites deste exemplo vêm do guia do projeto.",
        lu: "Vergläich déi selwecht B1s-Maschinn an zwou Regiounen. Dës Beispillwäerter kommen aus der Projetsdokumentatioun.",
        de: "Vergleiche dieselbe virtuelle Maschine vom Typ B1s in zwei Regionen. Die Beispielwerte stammen aus der Projektanleitung.",
        fr: "Comparez la même machine virtuelle B1s dans deux régions. Ces limites illustratives viennent du guide du projet."
    },
    "project.az-where.demo.amsterdam": {
        en: "Amsterdam",
        pt: "Amesterdão",
        lu: "Amsterdam",
        de: "Amsterdam",
        fr: "Amsterdam"
    },
    "project.az-where.demo.paris": {
        en: "Paris",
        pt: "Paris",
        lu: "Paräis",
        de: "Paris",
        fr: "Paris"
    },
    "project.az-where.demo.free": {
        en: "Available CPU cores",
        pt: "Núcleos de CPU disponíveis",
        lu: "Fräi CPU-Kären",
        de: "Freie CPU-Kerne",
        fr: "Cœurs de processeur disponibles"
    },
    "project.az-where.demo.yes": {
        en: "Enough quota",
        pt: "Quota suficiente",
        lu: "Genuch Quota",
        de: "Genügend Kontingent",
        fr: "Quota suffisant"
    },
    "project.az-where.demo.no": {
        en: "Quota full",
        pt: "Quota esgotada",
        lu: "Quota ausgenotzt",
        de: "Kontingent ausgeschöpft",
        fr: "Quota épuisé"
    },
    "project.az-where.demo.yesText": {
        en: "The subscription has six cores left in this region. The B1s fits within that limit.",
        pt: "A subscrição ainda tem seis núcleos disponíveis nesta região. A B1s cabe nesse limite.",
        lu: "D’Abonnement huet an dëser Regioun nach sechs Käre fräi. Dat geet fir d’B1s duer.",
        de: "In dieser Region sind noch sechs Kerne frei. Das reicht für die B1s.",
        fr: "Dans cette région, l’abonnement dispose encore de six cœurs. Cela suffit pour la B1s."
    },
    "project.az-where.demo.noText": {
        en: "Azure offers the B1s here, but the subscription has used all ten cores. I would try another region or request more quota.",
        pt: "O Azure oferece a B1s nesta região, mas a subscrição já usa os dez núcleos. Eu escolheria outra região ou pediria mais quota.",
        lu: "Azure bitt d’B1s hei un, mee all zéng Käre si schonn am Asaz. Ech géif eng aner Regioun wielen oder méi Quota ufroen.",
        de: "Azure bietet die B1s hier an, aber alle zehn Kerne sind belegt. Ich würde eine andere Region wählen oder mehr Kontingent beantragen.",
        fr: "Azure propose la B1s ici, mais l’abonnement utilise déjà les dix cœurs. Je choisirais une autre région ou demanderais un quota supérieur."
    },
    "project.az-where.problem.title": {
        en: "Why the region matters",
        pt: "Porque é que a região importa",
        lu: "Firwat d’Regioun wichteg ass",
        de: "Warum die Region zählt",
        fr: "Pourquoi la région compte"
    },
    "project.az-where.problem": {
        en: "Azure lists many locations for each server size. My subscription can restrict those locations and limit how many processor cores I use in each one.",
        pt: "O Azure lista várias regiões para cada tamanho de servidor. A minha subscrição pode restringir as regiões e limitar os núcleos que uso em cada uma.",
        lu: "Azure weist fir all Servergréisst méi Regiounen un. Mäin Abonnement kann d’Regiounen an d’Zuel vun de Käre pro Regioun limitéieren.",
        de: "Azure listet für jede Servergröße mehrere Regionen auf. Mein Abonnement kann die Regionen und die Zahl der Kerne je Region einschränken.",
        fr: "Azure répertorie plusieurs régions par taille de serveur. Mon abonnement peut limiter les régions autorisées et le nombre de cœurs par région."
    },
    "project.az-where.role.title": {
        en: "A shortlist before deployment",
        pt: "Uma seleção antes da implementação",
        lu: "Eng Auswiel virum Deploiement",
        de: "Die Vorauswahl",
        fr: "Sélectionner les régions"
    },
    "project.az-where.role": {
        en: "I wrote a command-line tool that checks those limits together. I can compare server sizes or ask for a region near Luxembourg.",
        pt: "Criei uma ferramenta de linha de comandos que verifica esses limites em conjunto. Posso comparar tamanhos de servidor ou procurar uma região perto do Luxemburgo.",
        lu: "Ech hunn e Programm fir d’Kommandozeil geschriwwen, deen dës Grenze gläichzäiteg préift. Ech ka Servergréisste vergläichen oder eng Regioun no bei Lëtzebuerg sichen.",
        de: "Mein Kommandozeilenprogramm prüft diese Grenzen gemeinsam. Ich kann Servergrößen vergleichen oder eine Region in der Nähe von Luxemburg suchen.",
        fr: "J’ai écrit un outil en ligne de commande qui vérifie ces limites ensemble. Je peux comparer des tailles de serveur ou chercher une région proche du Luxembourg."
    },
    "project.az-where.result.title": {
        en: "What would it cost?",
        pt: "Quanto custaria?",
        lu: "Wat géif et kaschten?",
        de: "Was würde das kosten?",
        fr: "Combien cela coûterait-il ?"
    },
    "project.az-where.result": {
        en: "I can sort the options by estimated computing cost in euros. The estimate excludes disks, network traffic, taxes, credits and discounts.",
        pt: "Posso ordenar as opções pelo custo estimado de computação em euros. A estimativa exclui discos, tráfego de rede, impostos, créditos e descontos.",
        lu: "Ech kann d’Optiounen no de geschate Rechekäschten an Euro sortéieren. Disken, Netzwierkverkéier, Steieren, Guthaben a Remisë sinn ausgeschloss.",
        de: "Ich kann die Optionen nach geschätzten Rechenkosten in Euro sortieren. Festplatten, Datenverkehr, Steuern, Guthaben und Rabatte sind nicht eingerechnet.",
        fr: "Je peux trier les options par coût de calcul estimé en euros. L’estimation exclut les disques, le trafic réseau, les taxes, les crédits et les remises."
    },
    "project.az-where.path.title": {
        en: "What does az-where check?",
        pt: "O que verifica o az-where?",
        lu: "Wat préift az-where?",
        de: "Was prüft az-where?",
        fr: "Que vérifie az-where ?"
    },
    "project.az-where.path.vm": {
        en: "Virtual machines",
        pt: "Máquinas virtuais",
        lu: "Virtuell Maschinnen",
        de: "Virtuelle Maschinen",
        fr: "Machines virtuelles"
    },
    "project.az-where.path.storage": {
        en: "Azure Storage",
        pt: "Azure Storage",
        lu: "Azure Storage",
        de: "Azure Storage",
        fr: "Azure Storage"
    },
    "project.az-where.path.pg": {
        en: "PostgreSQL",
        pt: "PostgreSQL",
        lu: "PostgreSQL",
        de: "PostgreSQL",
        fr: "PostgreSQL"
    },
    "project.az-where.path.vmText": {
        en: "I check the location policy, the VM sizes Azure offers and the remaining quota for that VM family. A positive result does not reserve capacity.",
        pt: "Verifico a política de localização, os tamanhos disponíveis e a quota restante da família de máquinas virtuais. Um resultado positivo não reserva capacidade.",
        lu: "Ech préiwen d’Reegele fir d’Regioun, d’VM-Gréissten an déi fräi Quota vun der VM-Famill. E positivt Resultat reservéiert keng Kapazitéit.",
        de: "Ich prüfe die Standortrichtlinie, die verfügbaren VM-Größen und das Restkontingent der VM-Familie. Ein positives Ergebnis reserviert keine Kapazität.",
        fr: "Je vérifie la politique de localisation, les tailles proposées et le quota restant pour cette famille de machines. Un résultat positif ne réserve aucune capacité."
    },
    "project.az-where.path.storageText": {
        en: "I compare storage account types and replication options against the subscription’s catalogue. The tool distinguishes a restriction from a missing entry.",
        pt: "Comparo tipos de conta e opções de replicação com o catálogo da subscrição. A ferramenta distingue uma restrição de uma entrada em falta.",
        lu: "Ech vergläichen d’Kontentypen an d’Replikatiounsoptioune mam Katalog vum Abonnement. De Programm ënnerscheet eng Restriktioun vun engem feelenden Entrée.",
        de: "Ich vergleiche Kontotypen und Replikationsoptionen mit dem Katalog des Abonnements. Das Programm unterscheidet eine Einschränkung von einem fehlenden Eintrag.",
        fr: "Je compare les types de compte et les options de réplication au catalogue de l’abonnement. L’outil distingue une restriction d’une entrée absente."
    },
    "project.az-where.path.pgText": {
        en: "In v0.6.0 I added a check for a PostgreSQL Flexible Server tier and compute size. The result lists location policy separately. It leaves quota and live capacity unchecked.",
        pt: "Na versão 0.6.0 adicionei uma verificação do escalão e tamanho de computação do PostgreSQL Flexible Server. O resultado separa a política de localização. Não verifica a quota nem a capacidade atual.",
        lu: "An der Versioun 0.6.0 hunn ech en Test fir den Tarif an d’Gréisst vum PostgreSQL Flexible Server bäigesat. D’Standuertreegele stinn extra. De Programm préift weder d’Quota nach déi aktuell Kapazitéit.",
        de: "Mit v0.6.0 kam meine Prüfung für Tarif und Rechengröße von PostgreSQL Flexible Server hinzu. Die Standortrichtlinie erscheint separat. Kontingent und aktuelle Kapazität bleiben ungeprüft.",
        fr: "Dans la version 0.6.0, j’ai ajouté une vérification du niveau et de la taille de calcul de PostgreSQL Flexible Server. La politique de localisation apparaît séparément. L’outil ne vérifie ni le quota ni la capacité actuelle."
    },
    "project.az-where.engine.title": {
        en: "Read Azure with the current login",
        pt: "Consultar o Azure com a sessão atual",
        lu: "Azure mat der aktueller Sessioun ofroen",
        de: "Azure mit der aktuellen Anmeldung abfragen",
        fr: "Interroger Azure avec la session active"
    },
    "project.az-where.engine": {
        en: "I built the CLI in TypeScript with Node.js. It uses the active Azure CLI subscription to query Azure Resource Manager. I use JSON output in scripts.",
        pt: "Desenvolvi a ferramenta em TypeScript com Node.js. Usa a subscrição ativa da CLI do Azure para consultar o Azure Resource Manager. Uso a saída JSON em scripts.",
        lu: "Ech hunn d’CLI mat TypeScript an Node.js gebaut. Si benotzt dat aktivt Abonnement vun der Azure CLI fir Azure Resource Manager ofzefroen. A Skripter benotzen ech JSON.",
        de: "Ich habe die CLI mit TypeScript und Node.js entwickelt. Sie fragt Azure Resource Manager mit dem aktiven Abonnement der Azure CLI ab. In Skripten verwende ich JSON.",
        fr: "J’ai développé la CLI en TypeScript avec Node.js. Elle utilise l’abonnement actif de la CLI Azure pour interroger Azure Resource Manager. J’utilise la sortie JSON dans mes scripts."
    },
    "project.az-where.files.title": {
        en: "Check Terraform and Bicep files",
        pt: "Verificar ficheiros Terraform e Bicep",
        lu: "Terraform- a Bicep-Dateie préiwen",
        de: "Terraform- und Bicep-Dateien prüfen",
        fr: "Vérifier les fichiers Terraform et Bicep"
    },
    "project.az-where.files": {
        en: "The verifier reads explicit regions and sizes from the files. If a value depends on a variable, it reports the file and line it skipped.",
        pt: "O verificador lê as regiões e os tamanhos explícitos nos ficheiros. Quando um valor depende de uma variável, indica o ficheiro e a linha que ignorou.",
        lu: "De Programm liest Regiounen a Gréissten direkt aus den Dateien. Bei enger Variabel weist en d’Datei an déi iwwerspronge Zeil un.",
        de: "Die Prüfung liest direkt angegebene Regionen und Größen aus den Dateien. Bei variablen Werten nennt sie Datei und übersprungene Zeile.",
        fr: "L’outil lit les régions et les tailles explicites dans les fichiers. Si une valeur dépend d’une variable, il indique le fichier et la ligne ignorée."
    },
    "project.az-where.tests.title": {
        en: "How a script reads the result",
        pt: "Como um script lê o resultado",
        lu: "Wéi e Skript d’Resultat liest",
        de: "Wie ein Skript das Ergebnis liest",
        fr: "Comment un script lit le résultat"
    },
    "project.az-where.tests": {
        en: "A blocked VM check makes verify exit with code 1. Skipped values alone return 0, so I also check the list of skipped lines.",
        pt: "Uma máquina virtual bloqueada leva o comando verify a devolver o código 1. Se apenas ignorar valores, devolve 0. Por isso, consulto também a lista de linhas ignoradas.",
        lu: "Wann eng VM blockéiert ass, gëtt verify de Code 1 zeréck. Bei iwwersprongene Wäerter eleng ass de Code 0. Dofir kontrolléieren ech och déi iwwersprongen Zeilen.",
        de: "Eine blockierte VM führt bei verify zum Exitcode 1. Übersprungene Werte allein ergeben 0. Deshalb prüfe ich auch die Liste der übersprungenen Zeilen.",
        fr: "Si une machine virtuelle est bloquée, verify renvoie le code 1. Les valeurs ignorées seules donnent 0. Je vérifie donc aussi la liste des lignes ignorées."
    },
    "project.az-where.quota.title": {
        en: "Why a listed VM can still fail",
        pt: "Porque pode falhar uma VM disponível",
        lu: "Firwat eng opgelëschte VM ka scheiteren",
        de: "Warum eine gelistete VM scheitern kann",
        fr: "Pourquoi une VM proposée peut rester inaccessible"
    },
    "project.az-where.quota": {
        en: "Two regions can offer B1s. If one has no free vCPUs left in that VM family, my subscription cannot use it there. I compare the remaining quota before choosing a region.",
        pt: "Duas regiões podem oferecer B1s. Se uma já não tiver vCPUs livres para essa família de máquinas, a minha subscrição não permite criar a VM nessa região. Comparo a quota disponível antes de escolher.",
        lu: "Zwou Regioune kënne B1s ubidden. Wann de Kontingent fir dës VM-Famill an enger Regioun opgebraucht ass, kann ech do keng VM mat mengem Abonnement erstellen. Dofir vergläichen ech déi fräi vCPUs.",
        de: "Zwei Regionen können B1s anbieten. Ist das Kontingent für diese VM-Familie in einer Region ausgeschöpft, kann ich dort mit meinem Abonnement keine solche VM erstellen. Deshalb vergleiche ich die freien vCPUs.",
        fr: "Deux régions peuvent proposer B1s. Si le quota de vCPU de cette famille est épuisé dans une région, mon abonnement ne permet plus d’y créer cette VM. Je compare donc les quotas disponibles."
    },
    "project.az-where.quota.detail": {
        en: "For Storage I check the account type and replication option. For PostgreSQL Flexible Server I check the tier and SKU. Neither check reserves capacity.",
        pt: "Para o Storage, verifico o tipo de conta e a opção de replicação. Para o PostgreSQL Flexible Server, verifico o escalão e o SKU. Nenhuma destas consultas reserva capacidade.",
        lu: "Beim Storage iwwerpréiwen ech de Kontotyp an d’Replikatioun. Beim PostgreSQL Flexible Server kontrolléieren ech den Tarif an d'SKU. Béid Kontrolle reservéiere keng Kapazitéit.",
        de: "Bei Storage prüfe ich den Kontotyp und die Replikationsoption. Bei PostgreSQL Flexible Server prüfe ich die Leistungsstufe und die SKU. Beide Prüfungen reservieren keine Kapazität.",
        fr: "Pour Storage, je vérifie le type de compte et le mode de réplication. Pour PostgreSQL Flexible Server, je vérifie le niveau de service et la référence SKU. Ces contrôles ne réservent aucune capacité."
    }
});
