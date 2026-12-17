Object.assign(translations, {
    "project.gradingdino.problem": {
        en: "A teacher might mark a test out of 20 and a project out of 60. Another might use letters. Students needed to see which scale went with each result.",
        pt: "Um professor pode avaliar um teste em 20 pontos e um projeto em 60. Outro pode usar letras. Os alunos precisavam de saber qual era a escala de cada nota.",
        lu: "En Enseignant ka fir en Test 20 Punkten a fir e Projet 60 Punkte ginn. En anere benotzt Buschtawen. D’Schüler hu misse gesinn, wéi eng Skala bei all Nott gëllt.",
        de: "Eine Lehrkraft vergibt für einen Test 20 Punkte und für ein Projekt 60. Eine andere verwendet Buchstaben. Die Schüler mussten erkennen können, welche Skala für welche Note gilt.",
        fr: "Un enseignant peut noter un contrôle sur 20 et un projet sur 60. Un autre peut utiliser des lettres. Les élèves devaient pouvoir identifier le barème de chaque note."
    },
    "project.gradingdino.role": {
        en: "Another developer and I built the app and designed its database. Our two other teammates documented user needs, set priorities and tracked the work.",
        pt: "Desenvolvi a aplicação e desenhei a base de dados com um colega. Os outros dois membros da equipa documentaram as necessidades dos utilizadores, definiram prioridades e acompanharam o trabalho.",
        lu: "Ech hunn d’App an d’Datebank mat engem aneren Entwéckler opgebaut. Déi aner zwee aus der Ekipp hunn d’Besoine festgehalen, d’Prioritéite gesat an d’Aarbecht suivéiert.",
        de: "Ein anderer Entwickler und ich haben die App und ihre Datenbank entwickelt. Die beiden anderen Teammitglieder dokumentierten die Anforderungen, setzten Prioritäten und verfolgten den Fortschritt.",
        fr: "Un autre développeur et moi avons créé l’application et conçu sa base de données. Les deux autres membres de l’équipe ont documenté les besoins, fixé les priorités et suivi le travail."
    },
    "project.gradingdino.result": {
        en: "We delivered a working first version. Teachers could record marks for their courses. Each student could sign in to see their own results and comments.",
        pt: "Entregámos uma primeira versão funcional. Os professores podiam registar notas das suas disciplinas. Cada aluno podia iniciar sessão para consultar os próprios resultados e comentários.",
        lu: "Mir hunn eng éischt Versioun geliwwert, déi funktionéiert huet. D’Léierkräfte konnten Notte fir hir Coursen androen. D’Schüler konnten sech umellen an hir eege Resultater a Kommentaren nokucken.",
        de: "Wir lieferten eine funktionsfähige erste Version. Lehrkräfte konnten Noten für ihre Kurse eintragen. Die Lernenden konnten sich anmelden und ihre eigenen Ergebnisse und Kommentare lesen.",
        fr: "Nous avons livré une première version fonctionnelle. Les enseignants pouvaient saisir les notes de leurs cours. Chaque élève pouvait se connecter pour voir ses résultats et ses commentaires."
    },
    "project.gradingdino.model.title": {
        en: "Link a mark to a course",
        pt: "Associar uma nota a uma disciplina",
        lu: "Eng Nott mat engem Cours verbannen",
        de: "Eine Note einem Kurs zuordnen",
        fr: "Associer une note à un cours"
    },
    "project.gradingdino.model": {
        en: "We wrote Django models for classes, courses, enrolments and grades. Seed data loads the three grading scales: out of 20, out of 60 and letters. Administrators manage the records in Django admin.",
        pt: "Escrevemos modelos Django para turmas, disciplinas, inscrições e notas. Os dados iniciais carregam as três escalas: em 20, em 60 e por letras. Os administradores gerem os registos no Django admin.",
        lu: "Mir hunn Django-Modeller fir Klassen, Coursen, Aschreiwungen an Notte geschriwwen. Initial Donnéeë lueden déi dräi Skalen: op 20, op 60 a mat Buschtawen. D’Administrateure verwalten d’Donnéeën am Django admin.",
        de: "Wir schrieben Django-Modelle für Klassen, Kurse, Einschreibungen und Noten. Startdaten laden die drei Notenskalen: von 20, von 60 und Buchstaben. Administratoren verwalten die Datensätze im Django admin.",
        fr: "Nous avons écrit des modèles Django pour les classes, les cours, les inscriptions et les notes. Des données initiales chargent les trois barèmes : sur 20, sur 60 et en lettres. Les administrateurs gèrent les enregistrements dans Django admin."
    },
    "project.gradingdino.access.title": {
        en: "Check who can see each page",
        pt: "Verificar o acesso a cada página",
        lu: "Den Zougrëff op all Säit iwwerpréiwen",
        de: "Zugriff auf jede Seite prüfen",
        fr: "Vérifier l’accès à chaque page"
    },
    "project.gradingdino.access": {
        en: "Django identifies the user from the session and checks the role on the server. The results query filters on the signed-in student before Django renders the HTML.",
        pt: "O Django identifica o utilizador pela sessão e verifica a função no servidor. A consulta dos resultados filtra pelo aluno com sessão iniciada antes de o Django gerar o HTML.",
        lu: "Django erkennt de Benotzer iwwer d’Sessioun a kontrolléiert d’Roll um Server. D’Ufro fir d’Resultater filtert no dem ugemellte Schüler, ier Django den HTML generéiert.",
        de: "Django erkennt den Benutzer anhand der Sitzung und prüft die Rolle auf dem Server. Die Abfrage der Ergebnisse filtert nach dem angemeldeten Schüler, bevor Django das HTML rendert.",
        fr: "Django identifie l’utilisateur à partir de la session et vérifie son rôle sur le serveur. La requête des résultats filtre sur l’élève connecté avant que Django génère le HTML."
    },
    "project.gradingdino.startup.title": {
        en: "Why the app waits for the database",
        pt: "Porque espera a aplicação pela base de dados",
        lu: "Firwat d’App op d’Datebank waart",
        de: "Warum die App auf die Datenbank wartet",
        fr: "Pourquoi l’application attend la base de données"
    },
    "project.gradingdino.startup": {
        en: "Django runs its migrations against PostgreSQL. The web container therefore waits for the database health check.",
        pt: "O Django executa as migrações no PostgreSQL. Por isso, o contentor web espera pela verificação de saúde da base de dados.",
        lu: "Django leeft seng Migratiounen op der PostgreSQL. Dofir waart de Web-Container op den Health Check vun der Datebank.",
        de: "Django führt seine Migrationen auf PostgreSQL aus. Deshalb wartet der Web-Container auf den Health Check der Datenbank.",
        fr: "Django exécute ses migrations sur PostgreSQL. Le conteneur web attend donc le contrôle de santé de la base de données."
    },
    "project.gradingdino.arch.web.title": {
        en: "Web container",
        pt: "Contentor web",
        lu: "Web-Container",
        de: "Web-Container",
        fr: "Conteneur web"
    },
    "project.gradingdino.arch.web.meta": {
        en: "port 8000",
        pt: "port 8000",
        lu: "port 8000",
        de: "port 8000",
        fr: "port 8000"
    },
    "project.gradingdino.arch.db.title": {
        en: "Database container",
        pt: "Contentor de base de dados",
        lu: "Datebank-Container",
        de: "Datenbank-Container",
        fr: "Conteneur de base de données"
    },
    "project.gradingdino.arch.db.meta": {
        en: "port 5432",
        pt: "port 5432",
        lu: "port 5432",
        de: "port 5432",
        fr: "port 5432"
    },
    "project.gradingdino.story.lead": {
        en: "GradingDino lets students see their grades and teachers’ comments in one place.",
        pt: "O GradingDino reúne as notas dos alunos e os comentários dos professores num só lugar.",
        lu: "Mat GradingDino gesinn d’Schüler hir Notten an d’Kommentarer vun de Léierkräften op enger Plaz.",
        de: "Mit GradingDino sehen Schüler ihre Noten und die Kommentare ihrer Lehrkräfte an einem Ort.",
        fr: "GradingDino regroupe les notes des élèves et les commentaires de leurs enseignants."
    },
    "project.gradingdino.story.work": {
        en: "Another developer and I built the app and its database. Each student can see only their own results.",
        pt: "Desenvolvi a aplicação e a base de dados com outro programador. Cada aluno só vê os seus resultados.",
        lu: "Ech hunn d’App an d’Datebank mat engem aneren Entwéckler gebaut. All Schüler gesäit nëmme seng eege Resultater.",
        de: "Ein weiterer Entwickler und ich haben die App und die Datenbank erstellt. Jeder sieht nur die eigenen Ergebnisse.",
        fr: "J’ai développé l’application et sa base de données avec un autre développeur. Chaque élève ne voit que ses propres résultats."
    },
    "project.gradingdino.story.problem": {
        en: "Marks out of 20, marks out of 60 and letters",
        pt: "Notas em 20, em 60 e por letras",
        lu: "Punkten op 20, Punkten op 60 a Buschtawen",
        de: "20 Punkte, 60 Punkte oder Buchstaben",
        fr: "Des notes sur 20, sur 60 et en lettres"
    },
    "project.gradingdino.story.role": {
        en: "How we split the work",
        pt: "Como dividimos o trabalho",
        lu: "Wéi mir d’Aarbecht opgedeelt hunn",
        de: "So haben wir die Arbeit aufgeteilt",
        fr: "Comment nous avons réparti le travail"
    },
    "project.gradingdino.story.result": {
        en: "One private view per student",
        pt: "Uma vista privada por aluno",
        lu: "Eng privat Vue pro Schüler",
        de: "Eine persönliche Ansicht pro Schüler",
        fr: "Une vue privée par élève"
    },
    "project.gradingdino.demo.title": {
        en: "One student, three grading scales",
        pt: "Um aluno, três escalas de avaliação",
        lu: "Ee Schüler, dräi Bewäertungsskalen",
        de: "Ein Schüler, drei Notenskalen",
        fr: "Un élève, trois barèmes"
    },
    "project.gradingdino.demo.hint": {
        en: "Choose a course to see a sample grade and the teacher’s feedback.",
        pt: "Escolhe uma disciplina para veres um exemplo de nota e o comentário do professor.",
        lu: "Wiel e Cours fir eng Beispillnott an de Kommentar vum Enseignant ze gesinn.",
        de: "Wähle ein Fach, um eine Beispielnote und den Kommentar der Lehrkraft zu sehen.",
        fr: "Choisissez une matière pour voir un exemple de note et le commentaire de l’enseignant."
    },
    "project.gradingdino.demo.math": {
        en: "Mathematics",
        pt: "Matemática",
        lu: "Mathematik",
        de: "Mathematik",
        fr: "Mathématiques"
    },
    "project.gradingdino.demo.coding": {
        en: "Programming",
        pt: "Programação",
        lu: "Programméieren",
        de: "Programmierung",
        fr: "Programmation"
    },
    "project.gradingdino.demo.art": {
        en: "Art",
        pt: "Artes",
        lu: "Konscht",
        de: "Kunst",
        fr: "Arts plastiques"
    },
    "project.gradingdino.demo.mathTask": {
        en: "Geometry test",
        pt: "Teste de geometria",
        lu: "Geometristest",
        de: "Geometrietest",
        fr: "Contrôle de géométrie"
    },
    "project.gradingdino.demo.codingTask": {
        en: "Timetable app",
        pt: "Aplicação de horários",
        lu: "Stonneplang-App",
        de: "Stundenplan-App",
        fr: "Application d’emploi du temps"
    },
    "project.gradingdino.demo.artTask": {
        en: "Exhibition poster",
        pt: "Cartaz da exposição",
        lu: "Affiche fir d’Ausstellung",
        de: "Ausstellungsplakat",
        fr: "Affiche de l’exposition"
    },
    "project.gradingdino.demo.mathNote": {
        en: "You found the right area. Show how you split the shape into two triangles.",
        pt: "Calculaste bem a área. Mostra como dividiste a figura em dois triângulos.",
        lu: "Du hues d’Fläch richteg berechent. Weis, wéi s du d’Figur an zwee Dräiecker opgedeelt hues.",
        de: "Du hast die Fläche richtig berechnet. Zeige, wie du die Figur in zwei Dreiecke geteilt hast.",
        fr: "Tu as trouvé la bonne aire. Montre comment tu as découpé la figure en deux triangles."
    },
    "project.gradingdino.demo.codingNote": {
        en: "The timetable is easy to read. Add a message for days with no classes.",
        pt: "O horário é fácil de ler. Acrescenta uma mensagem para os dias sem aulas.",
        lu: "De Stonneplang ass gutt liesbar. Setz e Message fir Deeg ouni Coursen dobäi.",
        de: "Der Stundenplan ist gut lesbar. Ergänze einen Hinweis für Tage ohne Unterricht.",
        fr: "L’emploi du temps est facile à lire. Ajoute un message pour les jours sans cours."
    },
    "project.gradingdino.demo.artNote": {
        en: "The title stands out from across the room. You used the same colours to draw attention to the date.",
        pt: "O título destaca-se mesmo do outro lado da sala. Usaste as mesmas cores para chamar a atenção para a data.",
        lu: "Den Titel fält och vun där anerer Säit vum Sall op. Mat deene selwechte Faarwen hues du den Datum ervirgehuewen.",
        de: "Der Titel fällt schon von der anderen Seite des Raums auf. Mit denselben Farben hast du das Datum hervorgehoben.",
        fr: "Le titre se voit depuis l’autre bout de la salle. Tu as repris les mêmes couleurs pour attirer le regard sur la date."
    },
    "project.gradingdino.demo.feedback": {
        en: "Teacher’s comment",
        pt: "Comentário do professor",
        lu: "Kommentar vum Enseignant",
        de: "Kommentar der Lehrkraft",
        fr: "Commentaire de l’enseignant"
    },
    "project.gradingdino.path.title": {
        en: "How a grade reaches a student",
        pt: "Como a nota chega ao aluno",
        lu: "Wéi eng Nott beim Schüler ukënnt",
        de: "So kommt die Note beim Schüler an",
        fr: "Comment une note arrive à l’élève"
    },
    "project.gradingdino.path.save": {
        en: "Record a grade",
        pt: "Registar uma nota",
        lu: "Eng Nott androen",
        de: "Note eintragen",
        fr: "Saisir une note"
    },
    "project.gradingdino.path.view": {
        en: "Show my results",
        pt: "Mostrar os meus resultados",
        lu: "Meng Resultater weisen",
        de: "Meine Ergebnisse anzeigen",
        fr: "Afficher mes résultats"
    },
    "project.gradingdino.path.start": {
        en: "Restart the app",
        pt: "Reiniciar a aplicação",
        lu: "D’App nei starten",
        de: "App neu starten",
        fr: "Redémarrer l’application"
    },
    "project.gradingdino.path.saveText": {
        en: "A teacher submits the form. Django checks the teacher’s role and validates the data before saving the grade for that student and course.",
        pt: "O professor envia o formulário. O Django verifica a função do professor e valida os dados antes de guardar a nota do aluno nessa disciplina.",
        lu: "Den Enseignant schéckt de Formulaire of. Django iwwerpréift seng Roll an d’Donnéeën, éier et d’Nott fir dee Schüler an dee Cours späichert.",
        de: "Eine Lehrkraft sendet das Formular ab. Django prüft die Rolle und die Eingaben, bevor es die Note dem Schüler und dem Kurs zuordnet.",
        fr: "L’enseignant envoie le formulaire. Django vérifie son rôle et les données avant d’enregistrer la note pour cet élève et ce cours."
    },
    "project.gradingdino.path.viewText": {
        en: "Django identifies the student from the session. It retrieves only that student’s grades and comments and renders the page on the server.",
        pt: "O Django identifica o aluno através da sessão. Obtém apenas as notas e os comentários desse aluno e gera a página no servidor.",
        lu: "Django erkennt de Schüler un der Sessioun. Et liest just seng Notten a Kommentarer a baut d’Säit um Server op.",
        de: "Django erkennt den Schüler anhand der Sitzung. Es lädt nur seine Noten und Kommentare und erstellt die Seite auf dem Server.",
        fr: "Django identifie l’élève grâce à sa session. Il récupère uniquement ses notes et ses commentaires et génère la page sur le serveur."
    },
    "project.gradingdino.path.startText": {
        en: "Docker Compose starts PostgreSQL. Once the database passes its health check, Django runs the migrations. The grades stay in a named volume.",
        pt: "O Docker Compose inicia o PostgreSQL. Quando a base de dados passa na verificação de estado, o Django executa as migrações. As notas ficam num volume com nome.",
        lu: "Docker Compose start PostgreSQL. Soubal d’Datebank den Test besteet, féiert Django d’Migratiounen aus. D’Notte bleiwen an engem Volume mat engem Numm.",
        de: "Docker Compose startet PostgreSQL. Sobald die Datenbank den Healthcheck besteht, führt Django die Migrationen aus. Die Noten bleiben in einem benannten Volume erhalten.",
        fr: "Docker Compose démarre PostgreSQL. Une fois le contrôle de santé de la base réussi, Django applique les migrations. Les notes restent dans un volume nommé."
    },
    "project.gradingdino.role.role": {
        en: "Role",
        pt: "Função",
        lu: "Roll",
        de: "Rolle",
        fr: "Rôle"
    },
    "project.gradingdino.role.can": {
        en: "Can do",
        pt: "Pode fazer",
        lu: "Däerf",
        de: "Darf",
        fr: "Peut"
    },
    "project.gradingdino.role.where": {
        en: "Where",
        pt: "Onde",
        lu: "Wou",
        de: "Wo",
        fr: "Où"
    },
    "project.gradingdino.role.student": {
        en: "Student",
        pt: "Aluno",
        lu: "Schüler",
        de: "Schüler",
        fr: "Élève"
    },
    "project.gradingdino.role.studentCan": {
        en: "Read own grades and comments per course, with semester, school year and averages",
        pt: "Ler as próprias notas e comentários por disciplina, com semestre, ano letivo e médias",
        lu: "Déi eege Notten a Kommentarer pro Cours liesen, mat Semester, Schouljoer an Duerchschnëtter",
        de: "Eigene Noten und Kommentare je Kurs lesen, mit Semester, Schuljahr und Durchschnitten",
        fr: "Lire ses propres notes et commentaires par cours, avec semestre, année scolaire et moyennes"
    },
    "project.gradingdino.role.studentWhere": {
        en: "Results page",
        pt: "Página de resultados",
        lu: "Säit mat de Resultater",
        de: "Ergebnisseite",
        fr: "Page des résultats"
    },
    "project.gradingdino.role.teacher": {
        en: "Teacher",
        pt: "Professor",
        lu: "Enseignant",
        de: "Lehrkraft",
        fr: "Enseignant"
    },
    "project.gradingdino.role.teacherCan": {
        en: "Enter grades with comments, only for own courses",
        pt: "Registar notas com comentários, apenas nas próprias disciplinas",
        lu: "Notte mat Kommentarer androen, just fir déi eege Coursen",
        de: "Noten mit Kommentaren eintragen, nur für eigene Kurse",
        fr: "Saisir des notes avec commentaires, uniquement pour ses propres cours"
    },
    "project.gradingdino.role.teacherWhere": {
        en: "Grade form",
        pt: "Formulário de notas",
        lu: "Formulaire fir Notten",
        de: "Notenformular",
        fr: "Formulaire de notes"
    },
    "project.gradingdino.role.admin": {
        en: "Administrator",
        pt: "Administrador",
        lu: "Administrateur",
        de: "Administrator",
        fr: "Administrateur"
    },
    "project.gradingdino.role.adminCan": {
        en: "Manage users, subjects, classes and enrolments",
        pt: "Gerir utilizadores, disciplinas, turmas e inscrições",
        lu: "Benotzer, Fächer, Klassen an Aschreiwunge verwalten",
        de: "Benutzer, Fächer, Klassen und Einschreibungen verwalten",
        fr: "Gérer les utilisateurs, les matières, les classes et les inscriptions"
    },
    "project.gradingdino.sec.title": {
        en: "Security settings",
        pt: "Definições de segurança",
        lu: "Sécherheetsastellungen",
        de: "Sicherheitseinstellungen",
        fr: "Paramètres de sécurité"
    },
    "project.gradingdino.sec.hash": {
        en: "Passwords: Argon2 through <code>Argon2PasswordHasher</code>",
        pt: "Palavras-passe: Argon2 através de <code>Argon2PasswordHasher</code>",
        lu: "Passwierder: Argon2 iwwer <code>Argon2PasswordHasher</code>",
        de: "Passwörter: Argon2 über <code>Argon2PasswordHasher</code>",
        fr: "Mots de passe : Argon2 via <code>Argon2PasswordHasher</code>"
    },
    "project.gradingdino.sec.forms": {
        en: "Forms: CSRF tokens and server-side validation",
        pt: "Formulários: tokens CSRF e validação no servidor",
        lu: "Formulairen: CSRF-Tokens a Validatioun um Server",
        de: "Formulare: CSRF-Token und Validierung auf dem Server",
        fr: "Formulaires : jetons CSRF et validation côté serveur"
    },
    "project.gradingdino.sec.templates": {
        en: "Templates: automatic escaping against XSS",
        pt: "Templates: escape automático contra XSS",
        lu: "Templates: automatescht Escaping géint XSS",
        de: "Templates: automatisches Escaping gegen XSS",
        fr: "Templates : échappement automatique contre le XSS"
    },
    "project.gradingdino.sec.orm": {
        en: "Database: ORM queries with parameters against SQL injection",
        pt: "Base de dados: consultas ORM com parâmetros contra injeção de SQL",
        lu: "Datebank: ORM-Ufroe mat Parameteren géint SQL-Injectioun",
        de: "Datenbank: ORM-Abfragen mit Parametern gegen SQL-Injection",
        fr: "Base de données : requêtes ORM paramétrées contre l’injection SQL"
    },
    "project.gradingdino.start.up": {
        en: "<code>docker compose up</code> builds and starts both containers.",
        pt: "<code>docker compose up</code> cria e inicia os dois contentores.",
        lu: "<code>docker compose up</code> baut a start béid Container.",
        de: "<code>docker compose up</code> baut und startet beide Container.",
        fr: "<code>docker compose up</code> construit et démarre les deux conteneurs."
    },
    "project.gradingdino.start.health": {
        en: "PostgreSQL 16 passes its health check.",
        pt: "O PostgreSQL 16 passa a verificação de saúde.",
        lu: "PostgreSQL 16 besteet säin Health Check.",
        de: "PostgreSQL 16 besteht seinen Health Check.",
        fr: "PostgreSQL 16 réussit son contrôle de santé."
    },
    "project.gradingdino.start.migrate": {
        en: "Django applies the committed migrations.",
        pt: "O Django aplica as migrações guardadas no repositório.",
        lu: "Django applizéiert d’Migratiounen aus dem Repository.",
        de: "Django wendet die eingecheckten Migrationen an.",
        fr: "Django applique les migrations versionnées."
    },
    "project.gradingdino.start.admin": {
        en: "Django creates the admin user.",
        pt: "O Django cria o utilizador administrador.",
        lu: "Django leet den Admin-Benotzer un.",
        de: "Django legt den Admin-Benutzer an.",
        fr: "Django crée l’utilisateur administrateur."
    },
    "project.gradingdino.start.serve": {
        en: "Django serves the app on port 8000.",
        pt: "O Django serve a aplicação na porta 8000.",
        lu: "Django stellt d’App um Port 8000 zur Verfügung.",
        de: "Django stellt die App auf Port 8000 bereit.",
        fr: "Django sert l’application sur le port 8000."
    },
    "project.gradingdino.startup.volume": {
        en: "A named volume keeps the data across restarts. In development, the mounted code folder reloads after each change.",
        pt: "Um volume com nome mantém os dados entre reinícios. Em desenvolvimento, a pasta de código montada recarrega após cada alteração.",
        lu: "E benannte Volume behält d’Donnéeën iwwer en Neistart eraus. An der Entwécklung lued de montéierte Code-Dossier no all Ännerung nei.",
        de: "Ein benanntes Volume behält die Daten über Neustarts hinweg. In der Entwicklung lädt der eingebundene Code-Ordner nach jeder Änderung neu.",
        fr: "Un volume nommé conserve les données entre les redémarrages. En développement, le dossier de code monté se recharge après chaque modification."
    },
    "project.gradingdino.choice.title": {
        en: "Why we chose this stack",
        pt: "Porque escolhemos esta stack",
        lu: "Firwat mir dëse Stack gewielt hunn",
        de: "Warum wir diesen Stack wählten",
        fr: "Pourquoi nous avons choisi cette pile"
    },
    "project.gradingdino.choice.layer": {
        en: "Layer",
        pt: "Camada",
        lu: "Schicht",
        de: "Schicht",
        fr: "Couche"
    },
    "project.gradingdino.choice.choice": {
        en: "Choice",
        pt: "Escolha",
        lu: "Wiel",
        de: "Wahl",
        fr: "Choix"
    },
    "project.gradingdino.choice.reason": {
        en: "Reason",
        pt: "Motivo",
        lu: "Grond",
        de: "Grund",
        fr: "Raison"
    },
    "project.gradingdino.choice.backend": {
        en: "Backend",
        pt: "Backend",
        lu: "Backend",
        de: "Backend",
        fr: "Backend"
    },
    "project.gradingdino.choice.backendReason": {
        en: "Built-in admin, authentication, form validation and ORM",
        pt: "Administração, autenticação, validação de formulários e ORM incluídos",
        lu: "Admin, Authentifikatioun, Validatioun vu Formulairen an ORM sinn dobäi",
        de: "Admin, Authentifizierung, Formularvalidierung und ORM sind eingebaut",
        fr: "Administration, authentification, validation des formulaires et ORM intégrés"
    },
    "project.gradingdino.choice.db": {
        en: "Database",
        pt: "Base de dados",
        lu: "Datebank",
        de: "Datenbank",
        fr: "Base de données"
    },
    "project.gradingdino.choice.dbReason": {
        en: "No file permission issues in Docker. Several teachers can write grades at the same time.",
        pt: "Sem problemas de permissões de ficheiros no Docker. Vários professores podem registar notas ao mesmo tempo.",
        lu: "Keng Problemer mat Dateirechter am Docker. Méi Enseignante kënnen zur selwechter Zäit Notten androen.",
        de: "Keine Probleme mit Dateirechten in Docker. Mehrere Lehrkräfte können gleichzeitig Noten eintragen.",
        fr: "Pas de problème de droits sur les fichiers dans Docker. Plusieurs enseignants peuvent saisir des notes en même temps."
    },
    "project.gradingdino.choice.ui": {
        en: "Interface",
        pt: "Interface",
        lu: "Interface",
        de: "Oberfläche",
        fr: "Interface"
    },
    "project.gradingdino.choice.uiValue": {
        en: "Pico.css · server-side rendering",
        pt: "Pico.css · renderização no servidor",
        lu: "Pico.css · Rendering um Server",
        de: "Pico.css · serverseitiges Rendering",
        fr: "Pico.css · rendu côté serveur"
    },
    "project.gradingdino.choice.uiReason": {
        en: "Styles semantic HTML without classes. All validation stays on the server.",
        pt: "Formata HTML semântico sem classes. Toda a validação fica no servidor.",
        lu: "Stylt semantesch HTML ouni Klassen. All Validatioun bleift um Server.",
        de: "Gestaltet semantisches HTML ohne Klassen. Die gesamte Validierung bleibt auf dem Server.",
        fr: "Met en forme le HTML sémantique sans classes. Toute la validation reste sur le serveur."
    },
    "project.gradingdino.choice.containers": {
        en: "Containers",
        pt: "Contentores",
        lu: "Container",
        de: "Container",
        fr: "Conteneurs"
    },
    "project.gradingdino.choice.containersReason": {
        en: "The project required one <code>docker compose up</code> command to start everything.",
        pt: "O projeto exigia um único comando <code>docker compose up</code> para iniciar tudo.",
        lu: "De Projet huet verlaangt, datt een eenzege Kommando <code>docker compose up</code> alles start.",
        de: "Das Projekt verlangte einen einzigen Befehl <code>docker compose up</code>, der alles startet.",
        fr: "Le projet exigeait une seule commande <code>docker compose up</code> pour tout démarrer."
    },
    "project.gradingdino.choice.lesson": {
        en: "We also compared Flask and FastAPI. Django fit the requirements, but we did not know its conventions well. On a tight deadline, we spent time working against the framework instead of building features.",
        pt: "Também comparámos o Flask e o FastAPI. O Django cumpria os requisitos, mas não conhecíamos bem as suas convenções. Com um prazo apertado, gastámos tempo a lutar contra o framework em vez de criar funcionalidades.",
        lu: "Mir hunn och Flask a FastAPI verglach. Django huet zu den Ufuerderunge gepasst, mä mir hunn seng Konventiounen net gutt kannt. Mat engem knappen Delai hu mir Zäit verluer, well mir géint de Framework geschafft hunn amplaz Funktiounen ze bauen.",
        de: "Wir verglichen auch Flask und FastAPI. Django passte zu den Anforderungen, aber wir kannten seine Konventionen nicht gut. Unter Zeitdruck arbeiteten wir gegen das Framework, statt Funktionen zu bauen.",
        fr: "Nous avons aussi comparé Flask et FastAPI. Django répondait aux exigences, mais nous connaissions mal ses conventions. Avec un délai serré, nous avons perdu du temps à lutter contre le framework au lieu de créer des fonctionnalités."
    }
});
