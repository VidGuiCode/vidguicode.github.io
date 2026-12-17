Object.assign(translations, {
    "project.assemblash.problem": {
        en: "An AI agent used to give me a single image. Even a typo meant starting over. In Assemblash, text, photos and shapes stay separate. I can select a word and change it in place.",
        pt: "Antes, o agente de IA entregava-me uma única imagem. Até um erro de escrita obrigava-me a recomeçar. No Assemblash, o texto, as fotos e as formas ficam separados. Posso selecionar uma palavra e corrigi-la diretamente.",
        lu: "Fréier krut ech vum KI-Agent een eenzegt Bild. Bei engem Tippfeeler hunn ech missen nei ufänken. An Assemblash bleiwen Text, Fotoen a Forme getrennt. Ech kann e Wuert direkt verbesseren.",
        de: "Früher bekam ich vom KI-Agenten ein einziges Bild. Schon bei einem Tippfehler musste ich von vorne anfangen. In Assemblash bleiben Text, Fotos und Formen getrennt. Ich kann ein Wort direkt korrigieren.",
        fr: "Avant, l’agent IA me rendait une seule image. Une faute de frappe suffisait pour devoir tout refaire. Dans Assemblash, les textes, les photos et les formes restent séparés. Je peux corriger un mot sur place."
    },
    "project.assemblash.role": {
        en: "Studio shows which agents are connected and which tool is active. When an agent edits a layer, Studio highlights it. I can select the change in Activity to find that layer on the canvas.",
        pt: "O Studio mostra os agentes ligados e a ferramenta ativa. Quando um agente altera uma camada, o Studio destaca-a. Na atividade, posso selecionar a alteração para localizar a camada na tela.",
        lu: "Studio weist, wéi eng Agente verbonne sinn a wéi en Tool aktiv ass. Ännert en Agent eng Schicht, hieft Studio se ervir. An der Aktivitéitslëscht kann ech op d’Ännerung klicken, fir déi Schicht ze fannen.",
        de: "Studio zeigt die verbundenen Agenten und das aktive Werkzeug an. Ändert ein Agent eine Ebene, hebt Studio sie hervor. Über den Eintrag im Aktivitätsverlauf finde ich die Ebene auf der Zeichenfläche.",
        fr: "Studio affiche les agents connectés et l’outil actif. Quand un agent modifie un calque, Studio le met en évidence. Je peux sélectionner la modification dans le journal d’activité pour retrouver le calque sur la toile."
    },
    "project.assemblash.result": {
        en: "I can share each card as an image or arrange the cards in speaking order and export the whole programme as one PDF.",
        pt: "Posso partilhar cada cartão como imagem ou ordenar os cartões pela sequência das apresentações e exportar o programa num único PDF.",
        lu: "Ech kann all Kaart als Bild deelen oder d’Kaarten an der Reiefolleg vun de Virträg an een eenzege PDF exportéieren.",
        de: "Ich kann jede Karte als Bild teilen oder die Karten nach der Reihenfolge der Vorträge sortieren und das gesamte Programm als PDF exportieren.",
        fr: "Je peux partager chaque carte sous forme d’image ou classer les cartes par ordre de passage et exporter le programme dans un seul PDF."
    },
    "project.assemblash.model.title": {
        en: "One engine behind five interfaces",
        pt: "Um motor por trás de cinco interfaces",
        lu: "Ee Motor hannert fënnef Interfacen",
        de: "Eine Engine hinter fünf Schnittstellen",
        fr: "Un moteur derrière cinq interfaces"
    },
    "project.assemblash.model": {
        en: "Each layer has a stable ID. I can change a speaker’s name in Studio or use a script to update it across several cards. The same Rust engine checks every edit.",
        pt: "Cada camada tem um ID fixo. Posso alterar o nome de um orador no Studio ou usar um script para o atualizar em vários cartões. O mesmo motor em Rust verifica cada alteração.",
        lu: "All Schicht huet eng fest ID. Ech kann den Numm vum Spriecher am Studio änneren oder e mat engem Skript op méi Kaarte gläichzäiteg aktualiséieren. Dee selwechte Rust-Moteur préift all Ännerung.",
        de: "Jede Ebene hat eine feste ID. Ich kann einen Namen in Studio ändern oder per Skript auf mehreren Karten aktualisieren. Dieselbe Rust-Engine prüft jede Änderung.",
        fr: "Chaque calque garde le même identifiant. Je peux modifier le nom d’un intervenant dans Studio ou sur plusieurs cartes à la fois avec un script. Le même moteur Rust vérifie chaque modification."
    },
    "project.assemblash.edits.title": {
        en: "Undoing the right change",
        pt: "Anular a alteração certa",
        lu: "Déi richteg Ännerung réckgängeg maachen",
        de: "Die richtige Änderung rückgängig machen",
        fr: "Annuler la bonne modification"
    },
    "project.assemblash.edits": {
        en: "Studio receives live events from the editor, MCP agents and forwarded CLI commands. To undo an agent step, the server checks both the document version and the transaction ID. If someone edited the document afterwards, the server refuses the undo.",
        pt: "O Studio recebe eventos em tempo real do editor, dos agentes MCP e dos comandos CLI encaminhados. Para anular uma ação do agente, o servidor verifica a versão do documento e o ID da transação. Se houve outra alteração entretanto, o servidor recusa a anulação.",
        lu: "Studio kritt Live-Evenementer vum Editor, vu MCP-Agenten a vu weidergeleete CLI-Kommandoen. Fir e Schrëtt vum Agent réckgängeg ze maachen, préift de Server d’Dokumentversioun an d’Transaktiouns-ID. Bei enger méi rezenter Ännerung refuséiert en d’Aktioun.",
        de: "Studio empfängt Live-Ereignisse vom Editor, von MCP-Agenten und von weitergeleiteten CLI-Befehlen. Vor dem Rückgängigmachen prüft der Server die Dokumentversion und die Transaktions-ID. Bei einer neueren Änderung lehnt er den Vorgang ab.",
        fr: "Studio reçoit en direct les événements de l’éditeur, des agents MCP et des commandes CLI transmises. Pour annuler une action de l’agent, le serveur vérifie la version du document et l’identifiant de transaction. Il refuse l’annulation si une autre modification a eu lieu depuis."
    },
    "project.assemblash.export.title": {
        en: "Export formats and identical output",
        pt: "Formatos de exportação e resultado idêntico",
        lu: "Exportformater an identesche Resultater",
        de: "Exportformate und identische Ausgabe",
        fr: "Formats d’export et rendu identique"
    },
    "project.assemblash.export": {
        en: "The renderer loads fonts only from files I provide and verifies them by hash. It never swaps in a lookalike font. This keeps the PNG output identical on every release target.",
        pt: "O motor só carrega tipos de letra dos ficheiros que forneço e verifica-os pelo hash. Nunca usa um tipo de letra parecido em substituição. Assim, o PNG fica idêntico em todas as plataformas da versão.",
        lu: "De Renderer lued Schrëften just aus Dateien, déi ech him ginn, a préift se mam Hash. Hie setzt ni eng ähnlech Schrëft an. Esou bleift de PNG op all Plattform vun der Versioun identesch.",
        de: "Der Renderer lädt Schriften nur aus Dateien, die ich bereitstelle, und prüft sie per Hash. Er ersetzt nie eine Schrift durch eine ähnliche. So bleibt die PNG-Ausgabe auf jeder Release-Plattform identisch.",
        fr: "Le moteur charge les polices uniquement depuis les fichiers que je fournis et les vérifie par empreinte. Il ne remplace jamais une police par une police proche. Le PNG reste ainsi identique sur chaque plateforme de la version."
    },
    "project.assemblash.release.title": {
        en: "Release 1.16.4 and how I test a release",
        pt: "Versão 1.16.4 e como testo uma versão",
        lu: "Versioun 1.16.4 a wéi ech eng Versioun testen",
        de: "Version 1.16.4 und wie ich ein Release teste",
        fr: "Version 1.16.4 et comment je teste une version"
    },
    "project.assemblash.release": {
        en: "I released version 1.16.4 on 15 December 2026. Live activity uses the existing document format. The operation API, CLI flags and MCP tool names stayed compatible.",
        pt: "Lancei a versão 1.16.4 em 15 de dezembro de 2026. A atividade em tempo real usa o formato de documento existente. A API de operações, as opções da CLI e os nomes das ferramentas MCP mantiveram a compatibilidade.",
        lu: "Ech hunn d’Versioun 1.16.4 de 15. Dezember 2026 verëffentlecht. D’Live-Aktivitéit benotzt dat bestoend Dokumentformat. D’Operatiouns-API, d’CLI-Optiounen an d’Nimm vun den MCP-Tools si kompatibel bliwwen.",
        de: "Am 15. Dezember 2026 habe ich Version 1.16.4 veröffentlicht. Die Live-Aktivität nutzt das bisherige Dokumentformat. Die Operations-API, CLI-Optionen und MCP-Werkzeugnamen blieben kompatibel.",
        fr: "J’ai publié la version 1.16.4 le 15 décembre 2026. L’activité en direct utilise le format de document existant. L’API d’opérations, les options CLI et les noms des outils MCP restent compatibles."
    },
    "project.assemblash.image1": {
        en: "A person and an AI agent edit separate layers. Made entirely in Assemblash.",
        pt: "Uma pessoa e um agente de IA editam camadas distintas. Ilustração criada inteiramente no Assemblash.",
        lu: "Eng Persoun an e KI-Agent änneren zwou verschidde Schichten. Ganz an Assemblash erstallt.",
        de: "Ein Mensch und ein KI-Agent bearbeiten verschiedene Ebenen. Die Illustration entstand vollständig in Assemblash.",
        fr: "Une personne et un agent IA modifient des calques distincts. Illustration réalisée entièrement dans Assemblash."
    },
    "project.assemblash.image2": {
        en: "Three sample speaker cards generated in Assemblash from one template and three CSV rows.",
        pt: "Três cartões de exemplo gerados no Assemblash a partir de um modelo e três linhas CSV.",
        lu: "Dräi Beispillkaarte fir Virträg aus enger Schabloun an dräi CSV-Zeilen, mat Assemblash erstallt.",
        de: "Drei Vortragskarten als Beispiel, in Assemblash aus einer Vorlage und drei CSV-Zeilen erzeugt.",
        fr: "Trois exemples de fiches générées dans Assemblash à partir d’une maquette et de trois lignes CSV."
    },
    "project.assemblash.story.lead": {
        en: "Assemblash is a design editor that runs on your computer. You and an AI agent can work on the same document, one layer at a time.",
        pt: "O Assemblash é um editor de design que funciona no seu computador. Pode trabalhar com um agente de IA no mesmo documento, camada a camada.",
        lu: "Assemblash ass en Designeditor, deen op Ärem Computer leeft. Dir an e KI-Agent kënnt um selwechten Dokument schaffen, Schicht fir Schicht.",
        de: "Assemblash ist ein Designeditor, der auf deinem Rechner läuft. Du und ein KI-Agent könnt im selben Dokument einzelne Ebenen bearbeiten.",
        fr: "Assemblash est un éditeur graphique qui fonctionne sur votre ordinateur. Vous et un agent IA pouvez modifier le même document, calque par calque."
    },
    "project.assemblash.story.work": {
        en: "I built it so I could fix a headline myself, keep the rest of the design and see exactly what the agent changed.",
        pt: "Criei o editor para poder corrigir um título, manter o resto do design e ver exatamente o que o agente alterou.",
        lu: "Ech hunn en entwéckelt, fir en Titel selwer ze verbesseren, de Rescht vum Design ze behalen a genee ze gesinn, wat den Agent geännert huet.",
        de: "Ich wollte eine Überschrift selbst korrigieren, das restliche Layout behalten und genau sehen, was der Agent geändert hat. Deshalb habe ich Assemblash entwickelt.",
        fr: "Je l’ai créé pour pouvoir corriger un titre moi-même, conserver le reste de la mise en page et voir exactement ce que l’agent a modifié."
    },
    "project.assemblash.story.problem": {
        en: "From a finished image to editable layers",
        pt: "De uma imagem final a camadas editáveis",
        lu: "Vum fäerdege Bild zu ännerbare Schichten",
        de: "Vom fertigen Bild zu bearbeitbaren Ebenen",
        fr: "D’une image figée à des calques modifiables"
    },
    "project.assemblash.story.role": {
        en: "Watching an agent edit in Studio",
        pt: "Acompanhar as alterações do agente no Studio",
        lu: "Dem Agent seng Ännerungen am Studio suivéieren",
        de: "Änderungen des Agenten in Studio verfolgen",
        fr: "Suivre les modifications de l’agent dans Studio"
    },
    "project.assemblash.story.result": {
        en: "From individual cards to a programme",
        pt: "Dos cartões ao programa",
        lu: "Vun eenzele Kaarten zum Programm",
        de: "Von einzelnen Karten zum Programm",
        fr: "Des cartes au programme"
    },
    "project.assemblash.studio": {
        en: "In the Home gallery, I can search, preview and duplicate projects without losing my open tabs. The tool panels float over the canvas, so I can hide them while I check the layout.",
        pt: "Na galeria inicial, posso pesquisar, pré-visualizar e duplicar projetos sem perder os separadores abertos. Posso ocultar os painéis flutuantes para rever o design.",
        lu: "An der Galerie op der Startsäit kann ech Projete sichen, kucken a kopéieren. Meng Tabbe bleiwen op. Fir de Layout ze kontrolléieren, kann ech déi schwiewend Panneauen ausblenden.",
        de: "In der Galerie auf der Startseite kann ich Projekte suchen, ansehen und duplizieren. Meine Tabs bleiben geöffnet. Für die Layoutkontrolle blende ich die schwebenden Werkzeugleisten aus.",
        fr: "La galerie d’accueil me permet de chercher, prévisualiser et dupliquer des projets sans perdre mes onglets ouverts. Je peux masquer les panneaux flottants pour vérifier la mise en page."
    },
    "project.assemblash.batch.title": {
        en: "Generating layers and variants",
        pt: "Gerar camadas e variantes",
        lu: "Schichten a Variante generéieren",
        de: "Ebenen und Varianten erzeugen",
        fr: "Générer des calques et des variantes"
    },
    "project.assemblash.batch": {
        en: "The engine draws charts, tables and QR codes as SVG layers. It stores the source settings on each layer so I can regenerate it. For batch exports, CSV column names match template slots. The name column sets each output filename.",
        pt: "O motor desenha gráficos, tabelas e códigos QR em camadas SVG. Guarda os parâmetros em cada camada para poder recriá-la. Na exportação em lote, as colunas CSV correspondem aos campos do modelo. A coluna name define o nome de cada ficheiro.",
        lu: "De Motor zeechent Diagrammer, Tabellen a QR-Coden als SVG-Schichten. E späichert d’Astellungen an all Schicht, fir se nei ze generéieren. Beim Sammelexport passen d’CSV-Spalten op d’Felder vun der Schabloun. D’Spalt name bestëmmt de Fichiersnumm.",
        de: "Die Engine erzeugt Diagramme, Tabellen und QR-Codes als SVG-Ebenen. Sie speichert die Einstellungen in der Ebene, damit ich sie neu erzeugen kann. Beim Stapelexport entsprechen die CSV-Spalten den Vorlagenfeldern. Die Spalte name legt den Dateinamen fest.",
        fr: "Le moteur produit des graphiques, des tableaux et des codes QR sous forme de calques SVG. Chaque calque conserve ses paramètres pour pouvoir être régénéré. Pour les exports en série, les colonnes CSV correspondent aux champs du modèle. La colonne name donne le nom du fichier."
    },
    "project.assemblash.zoom.title": {
        en: "Keeping large designs responsive",
        pt: "Manter a fluidez em designs grandes",
        lu: "Flësseg mat groussen Entwërf schaffen",
        de: "Flüssiges Arbeiten mit großen Entwürfen",
        fr: "Garder une navigation fluide sur les grands documents"
    },
    "project.assemblash.zoom": {
        en: "While I zoom or pan, Studio moves the preview already on screen. When I stop, the engine renders only the visible area at full detail. It reuses the parsed document between requests.",
        pt: "Ao ampliar ou deslocar a imagem, o Studio move a pré-visualização já visível. Quando paro, o motor processa apenas a área visível com todos os detalhes. Reutiliza o documento já analisado entre pedidos.",
        lu: "Wann ech zoomen oder d’Bild verréckelen, benotzt Studio d’Virschau um Ecran. Soubal ech ophalen, berechent de Motor nëmmen de siichtbaren Deel am Detail. E benotzt dat ageliesent Dokument fir weider Ufroen.",
        de: "Beim Zoomen und Verschieben bewegt Studio zunächst die vorhandene Vorschau. Danach rendert die Engine nur den sichtbaren Bereich in voller Qualität. Sie verwendet das bereits eingelesene Dokument für weitere Anfragen.",
        fr: "Pendant le zoom ou le déplacement, Studio déplace l’aperçu déjà affiché. Quand je m’arrête, le moteur recalcule uniquement la zone visible en pleine définition. Il réutilise le document déjà analysé entre les requêtes."
    },
    "project.assemblash.agent": {
        en: "An MCP agent can import an image and group several edits into one transaction. If any edit fails validation, the document stays unchanged. A successful batch creates a single undo step.",
        pt: "Um agente MCP pode importar uma imagem e agrupar várias alterações numa transação. Se uma alteração falhar a validação, o documento fica intacto. Posso anular todo o lote de uma só vez.",
        lu: "En MCP-Agent kann e Bild importéieren a méi Ännerungen an enger Transaktioun zesummefaassen. Wann eng Ännerung ongëlteg ass, bleift d’Dokument onverännert. Ech kann de ganze Pak an engem Schrëtt réckgängeg maachen.",
        de: "Ein MCP-Agent kann ein Bild importieren und mehrere Änderungen in einer Transaktion bündeln. Scheitert eine Prüfung, bleibt das Dokument unverändert. Ein erfolgreiches Paket lässt sich in einem Schritt rückgängig machen.",
        fr: "Un agent MCP peut importer une image et regrouper plusieurs modifications dans une transaction. Si une modification échoue à la validation, le document reste intact. Une seule action suffit pour annuler tout le lot."
    },
    "project.assemblash.copies": {
        en: "Duplicating a project gives the copy new identifiers. Exporting a plain project folder keeps the original identifiers, which makes it easier to review changes in Git.",
        pt: "Ao duplicar um projeto, a cópia recebe novos identificadores. Ao exportar a pasta do projeto, os identificadores originais são mantidos, o que facilita a revisão das alterações no Git.",
        lu: "Beim Duplizéiere kritt d’Kopie nei IDen. Beim Export als Projetdossier bleiwen d’IDen erhalen. Dat mécht et méi einfach, d’Ännerungen am Git ze kontrolléieren.",
        de: "Ein Duplikat erhält neue IDs. Beim Export als Projektordner bleiben die ursprünglichen IDs erhalten. So kann ich Änderungen in Git leichter prüfen.",
        fr: "Une copie du projet reçoit de nouveaux identifiants. L’export sous forme de dossier conserve les identifiants d’origine, ce qui facilite la revue des modifications dans Git."
    },
    "project.assemblash.download": {
        en: "Download SVG",
        pt: "Descarregar SVG",
        lu: "SVG eroflueden",
        de: "SVG herunterladen",
        fr: "Télécharger le SVG"
    },
    "project.assemblash.demo.title": {
        en: "One template, three speakers",
        pt: "Um modelo, três oradores",
        lu: "Eng Virlag, dräi Spriecher",
        de: "Eine Vorlage, drei Vortragende",
        fr: "Un modèle, trois intervenants"
    },
    "project.assemblash.demo.pick": {
        en: "Pick a spreadsheet row to see the card Assemblash generated from it.",
        pt: "Escolhe uma linha da folha de cálculo para ver o cartão que o Assemblash criou.",
        lu: "Wiel eng Zeil aus der Tabell fir déi passend Kaart am Assemblash ze gesinn.",
        de: "Wähle eine Tabellenzeile, um die passende Karte aus Assemblash zu sehen.",
        fr: "Choisissez une ligne du tableau pour voir la carte créée par Assemblash."
    },
    "project.assemblash.arch.check": {
        en: "Check",
        pt: "Verificar",
        lu: "Préiwen",
        de: "Prüfen",
        fr: "Vérifier"
    },
    "project.assemblash.arch.save": {
        en: "Save",
        pt: "Guardar",
        lu: "Späicheren",
        de: "Speichern",
        fr: "Enregistrer"
    },
    "project.assemblash.arch.export": {
        en: "Export",
        pt: "Exportar",
        lu: "Exportéieren",
        de: "Exportieren",
        fr: "Exporter"
    },
    "project.assemblash.arch.validate": {
        en: "I use <code>dryRun</code> to test an edit without saving it. If <code>expectedVersion</code> no longer matches the document, <code>assemblash-core</code> rejects the edit.",
        pt: "Uso <code>dryRun</code> para testar uma alteração sem a guardar. Se <code>expectedVersion</code> já não corresponder à versão do documento, o <code>assemblash-core</code> rejeita a alteração.",
        lu: "Mat <code>dryRun</code> testen ech eng Ännerung, ouni se ze späicheren. Wann <code>expectedVersion</code> net méi mat der Dokumentversioun iwwereneestëmmt, refuséiert <code>assemblash-core</code> d’Ännerung.",
        de: "Mit <code>dryRun</code> teste ich eine Änderung, ohne sie zu speichern. Stimmt <code>expectedVersion</code> nicht mehr mit der Dokumentversion überein, lehnt <code>assemblash-core</code> die Änderung ab.",
        fr: "Avec <code>dryRun</code>, je teste une modification sans l’enregistrer. Si <code>expectedVersion</code> ne correspond plus à la version du document, <code>assemblash-core</code> refuse la modification."
    },
    "project.assemblash.arch.persist": {
        en: "Assemblash stores the layer tree in <code>document.json</code> and logs changes in <code>history/</code> so I can undo them after a restart.",
        pt: "O Assemblash guarda a árvore de camadas em <code>document.json</code> e regista as alterações em <code>history/</code> para que eu possa desfazê-las mesmo depois de reiniciar.",
        lu: "Assemblash späichert d’Struktur vun de Schichten an <code>document.json</code> a protokolléiert d’Ännerungen an <code>history/</code>. Esou kann ech se och no engem Neistart réckgängeg maachen.",
        de: "Assemblash speichert die Ebenenstruktur in <code>document.json</code> und protokolliert Änderungen in <code>history/</code>. So kann ich sie auch nach einem Neustart rückgängig machen.",
        fr: "Assemblash enregistre l’arborescence des calques dans <code>document.json</code> et consigne les modifications dans <code>history/</code> pour que je puisse les annuler même après un redémarrage."
    },
    "project.assemblash.arch.pixels": {
        en: "For a PNG export, <code>resvg</code> and <code>tiny-skia</code> convert the SVG into pixels.",
        pt: "Na exportação para PNG, <code>resvg</code> e <code>tiny-skia</code> convertem o SVG em píxeis.",
        lu: "Beim PNG-Export maachen <code>resvg</code> an <code>tiny-skia</code> aus der SVG-Grafik Pixel.",
        de: "Beim PNG-Export wandeln <code>resvg</code> und <code>tiny-skia</code> die SVG-Grafik in Pixel um.",
        fr: "Pour l’export PNG, <code>resvg</code> et <code>tiny-skia</code> convertissent le SVG en pixels."
    },
    "project.assemblash.iface.name": {
        en: "Interface",
        pt: "Interface",
        lu: "Interface",
        de: "Schnittstelle",
        fr: "Interface"
    },
    "project.assemblash.iface.use": {
        en: "Use",
        pt: "Utilização",
        lu: "Gebrauch",
        de: "Einsatz",
        fr: "Usage"
    },
    "project.assemblash.iface.studio": {
        en: "Browser editor. Its TypeScript interface ships inside the Rust executable.",
        pt: "Editor no navegador. A interface em TypeScript vem dentro do executável Rust.",
        lu: "Editor am Browser. Seng TypeScript-Uewerfläch ass am Rust-Programm dran.",
        de: "Editor im Browser. Die TypeScript-Oberfläche steckt in der ausführbaren Rust-Datei.",
        fr: "Éditeur dans le navigateur. Son interface TypeScript est intégrée à l’exécutable Rust."
    },
    "project.assemblash.iface.cli": {
        en: "Commands and shell scripts",
        pt: "Comandos e scripts",
        lu: "Befeeler a Shell-Scripten",
        de: "Befehle und Shell-Skripte",
        fr: "Commandes et scripts shell"
    },
    "project.assemblash.iface.http": {
        en: "Local server on 127.0.0.1. A bind to any other address needs an access token.",
        pt: "Servidor local em 127.0.0.1. Qualquer outro endereço exige um token de acesso.",
        lu: "Lokale Server op 127.0.0.1. All aner Adress brauch en Zougrëffstoken.",
        de: "Lokaler Server auf 127.0.0.1. Jede andere Adresse braucht ein Zugriffstoken.",
        fr: "Serveur local sur 127.0.0.1. Toute autre adresse exige un jeton d’accès."
    },
    "project.assemblash.iface.rust": {
        en: "Embeds the engine in another program",
        pt: "Integra o motor noutro programa",
        lu: "Baut de Motor an en anert Programm an",
        de: "Bettet die Engine in ein anderes Programm ein",
        fr: "Intègre le moteur dans un autre programme"
    },
    "project.assemblash.iface.mcp": {
        en: "AI agents",
        pt: "Agentes de IA",
        lu: "KI-Agenten",
        de: "KI-Agenten",
        fr: "Agents d’IA"
    },
    "project.assemblash.out.use": {
        en: "Use",
        pt: "Utilização",
        lu: "Gebrauch",
        de: "Einsatz",
        fr: "Usage"
    },
    "project.assemblash.out.output": {
        en: "Output",
        pt: "Resultado",
        lu: "Resultat",
        de: "Ausgabe",
        fr: "Sortie"
    },
    "project.assemblash.out.screen": {
        en: "Screen",
        pt: "Ecrã",
        lu: "Ecran",
        de: "Bildschirm",
        fr: "Écran"
    },
    "project.assemblash.out.screenFormats": {
        en: "PNG, SVG, JPEG, lossless WebP",
        pt: "PNG, SVG, JPEG, WebP sem perdas",
        lu: "PNG, SVG, JPEG, WebP ouni Verloscht",
        de: "PNG, SVG, JPEG, verlustfreies WebP",
        fr: "PNG, SVG, JPEG, WebP sans perte"
    },
    "project.assemblash.out.print": {
        en: "Print",
        pt: "Impressão",
        lu: "Drock",
        de: "Druck",
        fr: "Impression"
    },
    "project.assemblash.out.printFormat": {
        en: "PDF with margins, bleed and crop marks",
        pt: "PDF com margens, sangria e marcas de corte",
        lu: "PDF mat Ränner, Beschnëtt a Schnëttmarken",
        de: "PDF mit Rändern, Beschnitt und Schnittmarken",
        fr: "PDF avec marges, fond perdu et traits de coupe"
    },
    "project.assemblash.out.programme": {
        en: "Programme",
        pt: "Programa",
        lu: "Programm",
        de: "Programm",
        fr: "Programme"
    },
    "project.assemblash.out.programmeFormat": {
        en: "An ordered page set in one PDF",
        pt: "Páginas ordenadas num único PDF",
        lu: "Säiten an der Rei an engem PDF",
        de: "Geordnete Seiten in einer PDF-Datei",
        fr: "Des pages ordonnées dans un seul PDF"
    },
    "project.assemblash.blend.title": {
        en: "Why two blend modes are missing",
        pt: "Porque faltam dois modos de mistura",
        lu: "Firwat zwee Mëschmodi feelen",
        de: "Warum zwei Mischmodi fehlen",
        fr: "Pourquoi deux modes de fusion manquent"
    },
    "project.assemblash.blend": {
        en: "<code>color-dodge</code> and <code>color-burn</code> drew correctly, but not identically on every platform. The engine returns a typed error for them instead of drawing them. Identical output mattered more to me than two extra options.",
        pt: "<code>color-dodge</code> e <code>color-burn</code> eram desenhados corretamente, mas não de forma idêntica em todas as plataformas. O motor devolve um erro tipado em vez de os desenhar. Um resultado idêntico era mais importante para mim do que duas opções extra.",
        lu: "<code>color-dodge</code> a <code>color-burn</code> goufe richteg gezeechent, awer net op all Plattform identesch. De Motor gëtt fir si e typiséierte Feeler zeréck, amplaz se ze zeechnen. Identesch Resultater ware mir méi wichteg wéi zwou Optiounen extra.",
        de: "<code>color-dodge</code> und <code>color-burn</code> wurden korrekt gezeichnet, aber nicht auf jeder Plattform identisch. Die Engine gibt dafür einen typisierten Fehler zurück, statt sie zu zeichnen. Identische Ausgabe war mir wichtiger als zwei zusätzliche Optionen.",
        fr: "<code>color-dodge</code> et <code>color-burn</code> s’affichaient correctement, mais pas de façon identique sur chaque plateforme. Le moteur renvoie une erreur typée au lieu de les dessiner. Un rendu identique comptait plus pour moi que deux options de plus."
    },
    "project.assemblash.release.smoke": {
        en: "Each release ships for Windows, Linux and macOS on x86_64 and ARM64. One smoke test drives the real binary through the CLI, HTTP and MCP on all six targets. It runs again on the published archives after a checksum check.",
        pt: "Cada versão sai para Windows, Linux e macOS em x86_64 e ARM64. Um teste rápido usa o binário real através da CLI, do HTTP e do MCP nas seis plataformas. Volta a correr nos arquivos publicados depois de verificar os checksums.",
        lu: "All Versioun erschéngt fir Windows, Linux a macOS op x86_64 an ARM64. Ee Smoke-Test bedéngt dat richtegt Programm iwwer CLI, HTTP an MCP op alle sechs Plattformen. Hie leeft nach eng Kéier op de publizéierten Archiven, no enger Kontroll vun de Checksummen.",
        de: "Jedes Release erscheint für Windows, Linux und macOS auf x86_64 und ARM64. Ein Smoke-Test steuert die echte Binärdatei über CLI, HTTP und MCP auf allen sechs Plattformen. Nach einer Prüfsummenkontrolle läuft er erneut mit den veröffentlichten Archiven.",
        fr: "Chaque version sort pour Windows, Linux et macOS en x86_64 et ARM64. Un test de fumée pilote le vrai binaire via la CLI, HTTP et MCP sur les six plateformes. Il tourne de nouveau sur les archives publiées après un contrôle des sommes de contrôle."
    },
    "project.assemblash.tests.title": {
        en: "A test suite that never failed",
        pt: "Um conjunto de testes que nunca falhava",
        lu: "Eng Testsuite, déi ni feelgeschloen ass",
        de: "Eine Testsuite, die nie fehlschlug",
        fr: "Une suite de tests qui n’échouait jamais"
    },
    "project.assemblash.tests": {
        en: "One release only fixed the test suite. Some tests checked an old build, and a hung run reported nothing. That release changed no feature.",
        pt: "Uma versão serviu apenas para corrigir os testes. Alguns testes verificavam uma compilação antiga, e uma execução bloqueada não reportava nada. Essa versão não alterou nenhuma função.",
        lu: "Eng Versioun huet just d’Testsuite verbessert. E puer Tester hunn en ale Build gepréift, an e blockéierte Laf huet näischt gemellt. Dës Versioun huet keng Funktioun geännert.",
        de: "Ein Release reparierte nur die Testsuite. Einige Tests prüften einen alten Build, und ein hängender Lauf meldete nichts. Dieses Release änderte keine Funktion.",
        fr: "Une version a seulement corrigé la suite de tests. Certains tests vérifiaient une ancienne compilation, et une exécution bloquée ne signalait rien. Cette version n’a changé aucune fonction."
    }
});
