Object.assign(translations, {
    "project.aws-image-converter.problem": {
        en: "In our AWS Academy exercise, a school communications team needed smaller images for its website and newsletter. Staff needed to check the picture quality before downloading a file.",
        pt: "No nosso exercício da AWS Academy, a equipa de comunicação de uma escola precisava de imagens mais pequenas para o site e a newsletter. Antes de descarregar cada ficheiro, precisava de verificar a qualidade da imagem.",
        lu: "An eiser Aufgab an der AWS Academy huet eng Schoul méi kleng Biller fir hir Websäit an hiren Newsletter gebraucht. D’Ekipp sollt d’Qualitéit virum Eroflueden iwwerpréiwe kënnen.",
        de: "In unserer Aufgabe an der AWS Academy brauchte eine Schule kleinere Bilder für ihre Website und ihren Newsletter. Das Team sollte die Qualität vor dem Download prüfen können.",
        fr: "Dans notre exercice AWS Academy, une école avait besoin d’images plus légères pour son site et sa newsletter. L’équipe de communication devait pouvoir vérifier la qualité avant le téléchargement."
    },
    "project.aws-image-converter.role": {
        en: "I built the upload page, the image converter and the checks that report failed conversions. Marios led the tests for storage protection, network security and access. We deployed and tested the system together.",
        pt: "Criei a página de envio, o conversor e os controlos que assinalam conversões falhadas. O Marios dirigiu os testes de proteção dos dados, segurança da rede e acesso. Instalámos e testámos o sistema em conjunto.",
        lu: "Ech hunn d’Säit fir den Upload, de Konverter an d’Kontrolle fir Feeler entwéckelt. De Marios huet d’Tester fir den Dateschutz, d’Netzsécherheet an den Zougrëff geleet. Mir hunn de System zesummen installéiert a getest.",
        de: "Ich habe die Upload-Seite, den Bildkonverter und die Fehlerüberwachung entwickelt. Marios leitete die Tests zu Speicherschutz, Netzwerksicherheit und Zugriff. Gemeinsam haben wir das System bereitgestellt und getestet.",
        fr: "J’ai développé la page d’envoi, le convertisseur et le suivi des échecs de conversion. Marios a dirigé les tests de protection des données, de sécurité réseau et d’accès. Nous avons déployé et testé le système ensemble."
    },
    "project.aws-image-converter.result": {
        en: "We converted a 2,400 × 1,600 JPEG to a 1,280 × 853 WebP. This file went from 113.2 KiB to 9.6 KiB. The page showed both images side by side.",
        pt: "Convertemos um JPEG de 2 400 × 1 600 num WebP de 1 280 × 853. O ficheiro passou de 113,2 KiB para 9,6 KiB. A página mostrou as duas imagens lado a lado.",
        lu: "Mir hunn e JPEG vun 2.400 × 1.600 an e WebP vun 1.280 × 853 ëmgewandelt. D’Datei ass vun 113,2 KiB op 9,6 KiB erofgaangen. D’Säit huet béid Biller niewentenee gewisen.",
        de: "Wir wandelten ein JPEG mit 2.400 × 1.600 Pixeln in ein WebP mit 1.280 × 853 Pixeln um. Die Dateigröße sank von 113,2 KiB auf 9,6 KiB. Die Seite zeigte beide Bilder nebeneinander.",
        fr: "Nous avons converti un JPEG de 2 400 × 1 600 pixels en WebP de 1 280 × 853 pixels. Le fichier est passé de 113,2 Kio à 9,6 Kio. La page affichait les deux images côte à côte."
    },
    "project.aws-image-converter.trigger.title": {
        en: "Start one job per upload",
        pt: "Iniciar uma tarefa por envio",
        lu: "Eng Aufgab pro Upload starten",
        de: "Pro Upload einen Auftrag starten",
        fr: "Lancer une tâche par envoi"
    },
    "project.aws-image-converter.trigger": {
        en: "The Flask portal on EC2 writes the original to a private S3 input bucket. An ObjectCreated event starts the Python worker in Lambda. The result goes to a second private bucket, so it cannot start another job.",
        pt: "O portal Flask no EC2 grava o original num bucket S3 privado de entrada. Um evento ObjectCreated inicia o worker Python no Lambda. O resultado vai para um segundo bucket privado e por isso não inicia outra tarefa.",
        lu: "De Flask-Portal op EC2 schreift d’Original an e private S3-Bucket fir d’Agab. En ObjectCreated-Event start de Python-Worker am Lambda. D’Resultat kënnt an en zweete private Bucket, dofir start et keen neien Job.",
        de: "Das Flask-Portal auf EC2 schreibt das Original in einen privaten S3-Eingabe-Bucket. Ein ObjectCreated-Ereignis startet den Python-Worker in Lambda. Das Ergebnis landet in einem zweiten privaten Bucket und startet daher keinen weiteren Auftrag.",
        fr: "Le portail Flask sur EC2 écrit l’original dans un bucket S3 d’entrée privé. Un événement ObjectCreated lance le worker Python dans Lambda. Le résultat va dans un second bucket privé et ne peut donc pas lancer une autre tâche."
    },
    "project.aws-image-converter.access.title": {
        en: "Limit access to the result",
        pt: "Limitar o acesso ao resultado",
        lu: "Den Zougrëff op d’Resultat limitéieren",
        de: "Zugriff auf das Ergebnis begrenzen",
        fr: "Limiter l’accès au résultat"
    },
    "project.aws-image-converter.access": {
        en: "The portal polls the JSON status file. When the result is ready, the portal creates a presigned link for the download.",
        pt: "O portal consulta regularmente o ficheiro de estado JSON. Quando o resultado está pronto, o portal cria uma ligação pré-assinada para o download.",
        lu: "De Portal fréit d’JSON-Statusdatei regelméisseg of. Wann d’Resultat prett ass, mécht de Portal e virsignéierte Link fir den Download.",
        de: "Das Portal fragt die JSON-Statusdatei regelmäßig ab. Wenn das Ergebnis bereit ist, erstellt das Portal einen vorsignierten Link für den Download.",
        fr: "Le portail interroge régulièrement le fichier d’état JSON. Quand le résultat est prêt, le portail crée un lien présigné pour le téléchargement."
    },
    "project.aws-image-converter.lab.title": {
        en: "Why a bucket seemed to disappear",
        pt: "Porque parecia faltar um bucket",
        lu: "Firwat e Bucket verschwonne geschéngt huet",
        de: "Warum ein Bucket zu fehlen schien",
        fr: "Pourquoi un compartiment semblait avoir disparu"
    },
    "project.aws-image-converter.lab": {
        en: "During a test, a check reported a missing bucket. Calls to other AWS services also failed. The cause was an expired Learner Lab session.",
        pt: "Durante um teste, uma verificação indicou que faltava um bucket. Os pedidos a outros serviços AWS também falharam. A causa era uma sessão do Learner Lab expirada.",
        lu: "Wärend engem Test huet eng Kontroll e feelende Bucket gemellt. Ufroen un aner AWS-Servicer sinn och feelgeschloen. D’Ursaach war eng ofgelafe Learner-Lab-Sessioun.",
        de: "Während eines Tests meldete eine Prüfung einen fehlenden Bucket. Aufrufe anderer AWS-Dienste schlugen ebenfalls fehl. Die Ursache war eine abgelaufene Learner-Lab-Sitzung.",
        fr: "Pendant un test, une vérification a signalé un bucket manquant. Les appels à d’autres services AWS échouaient aussi. La cause était une session Learner Lab expirée."
    },
    "project.aws-image-converter.limits.title": {
        en: "What we verified in the lab",
        pt: "O que verificámos no laboratório",
        lu: "Wat mir am Labo getest hunn",
        de: "Was wir im Labor geprüft haben",
        fr: "Ce que nous avons vérifié en laboratoire"
    },
    "project.aws-image-converter.limits": {
        en: "We created the buckets, the S3 event and the portal security group in the console. I wrote Bash scripts with the AWS CLI for Lambda packaging, monitoring, the scheduled cleanup, the EC2 portal and teardown.",
        pt: "Criámos os buckets, o evento do S3 e o grupo de segurança do portal na consola. Escrevi scripts Bash com a AWS CLI para empacotar o Lambda, a monitorização, a limpeza agendada, o portal no EC2 e a remoção dos recursos.",
        lu: "Mir hunn d’Buckets, den S3-Event an d’Sécherheetsgrupp vum Portal an der Konsol ugeluecht. Ech hu Bash-Skripter mat der AWS CLI geschriwwe fir d’Lambda-Package, d’Iwwerwaachung, d’geplangt Opraumen, de Portal op EC2 an d’Ofbaue vun de Ressourcen.",
        de: "Wir erstellten die Buckets, das S3-Ereignis und die Sicherheitsgruppe des Portals in der Konsole. Ich schrieb Bash-Skripte mit der AWS CLI für das Lambda-Paket, die Überwachung, die geplante Bereinigung, das EC2-Portal und den Rückbau.",
        fr: "Nous avons créé les buckets, l’événement S3 et le groupe de sécurité du portail dans la console. J’ai écrit des scripts Bash avec l’AWS CLI pour le paquet Lambda, la surveillance, le nettoyage planifié, le portail EC2 et le démontage."
    },
    "project.aws-image-converter.image1": {
        en: "The original JPEG and the smaller WebP.",
        pt: "O JPEG original e o WebP mais pequeno.",
        lu: "Den originale JPEG an dee méi klenge WebP.",
        de: "Das ursprüngliche JPEG und das kleinere WebP.",
        fr: "Le JPEG original et le WebP plus léger."
    },
    "project.aws-image-converter.image2": {
        en: "The upload starts a conversion in Lambda.",
        pt: "O envio inicia a conversão no Lambda.",
        lu: "Den Upload start d’Konversioun a Lambda.",
        de: "Der Upload startet die Konvertierung in Lambda.",
        fr: "L’envoi déclenche la conversion dans Lambda."
    },
    "project.aws-image-converter.image3": {
        en: "CloudWatch tracks conversion failures and Lambda errors separately.",
        pt: "O CloudWatch distingue falhas de conversão de erros do Lambda.",
        lu: "CloudWatch erfaasst Konversiounsfeeler a Lambda-Feeler getrennt.",
        de: "CloudWatch erfasst Konvertierungsfehler und Lambda-Fehler getrennt.",
        fr: "CloudWatch distingue les échecs de conversion des erreurs Lambda."
    },
    "project.aws-image-converter.image4": {
        en: "S3 holds the WebP and its status file.",
        pt: "O S3 guarda o WebP e o ficheiro de estado.",
        lu: "S3 späichert de WebP an d’Statusdatei.",
        de: "S3 speichert das WebP und die Statusdatei.",
        fr: "S3 contient le WebP et le fichier d’état."
    },
    "project.aws-image-converter.image5": {
        en: "The log shows 1,008 ms of processing time for this image.",
        pt: "O registo indica 1 008 ms de processamento para esta imagem.",
        lu: "De Protokoll weist 1.008 ms Veraarbechtungszäit fir dëst Bild.",
        de: "Das Protokoll zeigt 1.008 ms Verarbeitungszeit für dieses Bild.",
        fr: "Le journal indique 1 008 ms de traitement pour cette image."
    },
    "project.aws-image-converter.logs.title": {
        en: "Tracing a conversion",
        pt: "Seguir uma conversão",
        lu: "Eng Konvertéierung novollzéien",
        de: "Eine Konvertierung nachverfolgen",
        fr: "Suivre une conversion"
    },
    "project.aws-image-converter.logs": {
        en: "Each job has an ID. I used it to match the output in S3 to its structured log entry in CloudWatch. I set separate alarms for recorded job failures and Lambda errors.",
        pt: "Cada tarefa tem um ID. Usei-o para associar o resultado no S3 à respetiva entrada estruturada no CloudWatch. Configurei alarmes separados para falhas registadas e para erros do Lambda.",
        lu: "All Job huet eng ID. Domat hunn ech d’Resultat an S3 mat sengem strukturéierten Androg am CloudWatch verbonnen. Ech hunn eegen Alarmer fir registréiert Jobfeeler a fir Lambda-Feeler agestallt.",
        de: "Jeder Auftrag hat eine ID. Damit ordnete ich das Ergebnis in S3 dem strukturierten Logeintrag in CloudWatch zu. Ich richtete getrennte Alarme für erfasste Auftragsfehler und für Lambda-Fehler ein.",
        fr: "Chaque tâche a un identifiant. Je l’ai utilisé pour relier le résultat dans S3 à son entrée structurée dans CloudWatch. J’ai configuré des alarmes distinctes pour les échecs enregistrés et pour les erreurs Lambda."
    },
    "project.aws-image-converter.story.lead": {
        en: "Our team built a tool to make images smaller for a school website. One test file shrank by 91.6%.",
        pt: "Criámos uma ferramenta para reduzir o tamanho das imagens do site de uma escola. Num teste, o ficheiro ficou 91,6% mais pequeno.",
        lu: "Mir hunn en Outil gebaut, fir Biller fir e Schoulsite ze verklengeren. Eng Testdatei gouf 91,6 % méi kleng.",
        de: "Unser Werkzeug verkleinert Bilder für eine Schulwebsite. Eine Testdatei wurde um 91,6 % kleiner.",
        fr: "Notre outil réduit le poids des images pour un site scolaire. Un fichier de test a perdu 91,6 % de son poids."
    },
    "project.aws-image-converter.story.work": {
        en: "I built the converter and a preview that shows both images side by side so staff can check the quality.",
        pt: "Criei o conversor e a pré-visualização que mostra as imagens lado a lado para a equipa avaliar a qualidade.",
        lu: "Ech hunn de Konverter an eng Virschau gebaut. D’Ekipp kann d’Qualitéit vun de Biller niewentenee vergläichen.",
        de: "Ich habe den Konverter und eine Vorschau gebaut. Darin kann das Schulteam die Bildqualität direkt vergleichen.",
        fr: "J’ai créé le convertisseur et un aperçu qui permet au personnel de comparer les deux images côte à côte."
    },
    "project.aws-image-converter.story.problem": {
        en: "Smaller pictures for a school website",
        pt: "Imagens mais leves para o site de uma escola",
        lu: "Méi kleng Biller fir de Schoulsite",
        de: "Kleinere Bilder für eine Schulwebsite",
        fr: "Des images plus légères pour un site scolaire"
    },
    "project.aws-image-converter.story.role": {
        en: "From upload to quality check",
        pt: "Do envio ao controlo da qualidade",
        lu: "Vum Eroplueden zur Qualitéitskontroll",
        de: "Vom Hochladen zur Qualitätsprüfung",
        fr: "Du dépôt au contrôle de qualité"
    },
    "project.aws-image-converter.story.result": {
        en: "91.6% smaller in one test",
        pt: "Menos 91,6% num teste",
        lu: "91,6 % méi kleng an engem Test",
        de: "91,6 % kleiner in einem Test",
        fr: "Une réduction de 91,6 % lors d’un test"
    },
    "project.aws-image-converter.demo.title": {
        en: "Try the converter",
        pt: "Experimenta o conversor",
        lu: "Test de Konverter",
        de: "Konverter ausprobieren",
        fr: "Essayez le convertisseur"
    },
    "project.aws-image-converter.demo.hint": {
        en: "Adjust the WebP quality or choose a JPEG or PNG. This demo runs in your browser. Your image stays on your device.",
        pt: "Ajusta a qualidade do WebP ou escolhe um JPEG ou PNG. Esta demonstração funciona no navegador. A imagem fica no teu dispositivo.",
        lu: "Stell d’WebP-Qualitéit an oder wiel eng JPEG- oder PNG-Datei. Dës Demo leeft am Browser. Däi Bild bleift op dengem Apparat.",
        de: "Passe die WebP-Qualität an oder wähle eine JPEG- oder PNG-Datei. Diese Demo läuft im Browser. Dein Bild bleibt auf deinem Gerät.",
        fr: "Réglez la qualité du WebP ou choisissez un fichier JPEG ou PNG. Cette démo fonctionne dans votre navigateur. Votre image reste sur votre appareil."
    },
    "project.aws-image-converter.demo.quality": {
        en: "WebP quality",
        pt: "Qualidade do WebP",
        lu: "WebP-Qualitéit",
        de: "WebP-Qualität",
        fr: "Qualité WebP"
    },
    "project.aws-image-converter.demo.choose": {
        en: "Choose image",
        pt: "Escolher imagem",
        lu: "Bild auswielen",
        de: "Bild auswählen",
        fr: "Choisir une image"
    },
    "project.aws-image-converter.demo.reset": {
        en: "Use sample",
        pt: "Usar exemplo",
        lu: "Beispill benotzen",
        de: "Beispiel laden",
        fr: "Reprendre l’exemple"
    },
    "project.aws-image-converter.demo.original": {
        en: "Original",
        pt: "Original",
        lu: "Original",
        de: "Original",
        fr: "Original"
    },
    "project.aws-image-converter.demo.download": {
        en: "Download WebP",
        pt: "Transferir WebP",
        lu: "WebP eroflueden",
        de: "WebP herunterladen",
        fr: "Télécharger le WebP"
    },
    "project.aws-image-converter.demo.error": {
        en: "I couldn’t open this image. Try another JPEG or PNG.",
        pt: "Não foi possível abrir a imagem. Experimenta outro JPEG ou PNG.",
        lu: "D’Bild konnt net opgemaach ginn. Probéier eng aner JPEG- oder PNG-Datei.",
        de: "Das Bild konnte nicht geöffnet werden. Versuche eine andere JPEG- oder PNG-Datei.",
        fr: "Impossible d’ouvrir cette image. Essayez un autre fichier JPEG ou PNG."
    },
    "project.aws-image-converter.demo.unsupported": {
        en: "This browser can’t create WebP files. The screenshot above shows the lab test.",
        pt: "Este navegador não cria ficheiros WebP. A imagem acima mostra o teste no laboratório.",
        lu: "Dëse Browser ka keng WebP-Dateien erstellen. De Screenshot uewen weist den Test am Labo.",
        de: "Dieser Browser kann keine WebP-Dateien erstellen. Der Screenshot oben zeigt den Labortest.",
        fr: "Ce navigateur ne peut pas créer de fichiers WebP. La capture ci-dessus montre le test en laboratoire."
    },
    "project.aws-image-converter.path.title": {
        en: "Follow one image through AWS",
        pt: "Percurso de uma imagem na AWS",
        lu: "De Wee vun engem Bild duerch AWS",
        de: "Der Weg eines Bildes durch AWS",
        fr: "Le parcours d’une image dans AWS"
    },
    "project.aws-image-converter.path.upload": {
        en: "Upload the original",
        pt: "Enviar o original",
        lu: "Original eroplueden",
        de: "Original hochladen",
        fr: "Envoyer l’original"
    },
    "project.aws-image-converter.path.convert": {
        en: "Convert the image",
        pt: "Converter a imagem",
        lu: "Bild konvertéieren",
        de: "Bild konvertieren",
        fr: "Convertir l’image"
    },
    "project.aws-image-converter.path.download": {
        en: "Get the result",
        pt: "Obter o resultado",
        lu: "Resultat ofruffen",
        de: "Ergebnis abrufen",
        fr: "Récupérer le résultat"
    },
    "project.aws-image-converter.path.uploadText": {
        en: "The Flask portal runs on EC2. It saves the original in a private S3 bucket. Each upload starts a Lambda function.",
        pt: "O portal Flask funciona no EC2. Guarda o original num bucket S3 privado. Cada envio inicia uma função Lambda.",
        lu: "De Flask-Portal leeft op EC2. E späichert d’Original an engem private S3-Bucket. All Upload start eng Lambda-Funktioun.",
        de: "Das Flask-Portal läuft auf EC2. Es speichert das Original in einem privaten S3-Bucket. Jeder Upload startet eine Lambda-Funktion.",
        fr: "Le portail Flask fonctionne sur EC2. Il enregistre l’original dans un compartiment S3 privé. Chaque envoi déclenche une fonction Lambda."
    },
    "project.aws-image-converter.path.convertText": {
        en: "Lambda uses Pillow to resize the image. It writes the WebP and a JSON status file to a separate S3 bucket. This prevents a second conversion.",
        pt: "O Lambda usa o Pillow para redimensionar a imagem. Guarda o WebP e um ficheiro JSON de estado noutro bucket S3. Assim evita uma segunda conversão.",
        lu: "Lambda benotzt Pillow fir d’Gréisst vum Bild unzepassen. Et späichert de WebP an eng JSON-Statusdatei an engem anere S3-Bucket. Sou gëtt d’Bild nëmmen eemol konvertéiert.",
        de: "Lambda passt die Bildgröße mit Pillow an. Es speichert die WebP-Datei und eine JSON-Statusdatei in einem separaten S3-Bucket. So startet keine zweite Konvertierung.",
        fr: "Lambda utilise Pillow pour redimensionner l’image. La fonction écrit le WebP et un fichier d’état JSON dans un autre compartiment S3. Cela évite une seconde conversion."
    },
    "project.aws-image-converter.path.downloadText": {
        en: "The portal reads the job status from S3. When the file is ready, the portal offers a signed HTTPS link that expires after five minutes.",
        pt: "O portal lê o estado da tarefa no S3. Quando o ficheiro está pronto, o portal apresenta uma ligação HTTPS assinada que expira após cinco minutos.",
        lu: "De Portal liest de Status vum Optrag aus S3. Wann d’Datei prett ass, bitt de Portal en ënnerschriwwenen HTTPS-Link un, dee fënnef Minutte gëllt.",
        de: "Das Portal liest den Auftragsstatus aus S3. Sobald die Datei bereit ist, bietet das Portal einen signierten HTTPS-Link an, der nach fünf Minuten abläuft.",
        fr: "Le portail lit l’état de la tâche dans S3. Dès que le fichier est prêt, le portail propose un lien HTTPS signé qui expire au bout de cinq minutes."
    },
    "project.aws-image-converter.limits.deployment": {
        en: "The report estimated about $12.85 per month for continuous operation. Most of the cost came from EC2, its public IPv4 address and its disk. We removed the lab resources after the demo.",
        pt: "O relatório estimou cerca de 12,85 $ por mês em funcionamento contínuo. A maior parte do custo vinha do EC2, do seu endereço IPv4 público e do seu disco. Removemos os recursos do laboratório depois da demonstração.",
        lu: "De Rapport huet ongeféier 12,85 $ pro Mount fir en Dauerbetrib geschat. Déi meeschte Käschte koumen vum EC2, senger ëffentlecher IPv4-Adress a senger Disk. No der Demo hu mir d’Ressourcen aus dem Labo geläscht.",
        de: "Der Bericht schätzte für den Dauerbetrieb etwa 12,85 $ pro Monat. Den größten Teil der Kosten verursachten EC2, seine öffentliche IPv4-Adresse und seine Festplatte. Nach der Demo entfernten wir die Laborressourcen.",
        fr: "Le rapport estimait environ 12,85 $ par mois en fonctionnement continu. L’essentiel du coût venait d’EC2, de son adresse IPv4 publique et de son disque. Après la démo, nous avons supprimé les ressources du laboratoire."
    },
    "project.aws-image-converter.worker.title": {
        en: "What the worker does",
        pt: "O que o worker faz",
        lu: "Wat de Worker mécht",
        de: "Was der Worker tut",
        fr: "Ce que fait le worker"
    },
    "project.aws-image-converter.worker.validate": {
        en: "Checks that the file is a valid image.",
        pt: "Verifica se o ficheiro é uma imagem válida.",
        lu: "Iwwerpréift, ob d’Datei e gëltegt Bild ass.",
        de: "Prüft, ob die Datei ein gültiges Bild ist.",
        fr: "Vérifie que le fichier est une image valide."
    },
    "project.aws-image-converter.worker.orient": {
        en: "Applies the EXIF orientation.",
        pt: "Aplica a orientação EXIF.",
        lu: "Applizéiert d’EXIF-Orientéierung.",
        de: "Wendet die EXIF-Ausrichtung an.",
        fr: "Applique l’orientation EXIF."
    },
    "project.aws-image-converter.worker.convert": {
        en: "Converts the JPEG or PNG to JPEG, PNG or WebP with Pillow.",
        pt: "Converte o JPEG ou PNG em JPEG, PNG ou WebP com o Pillow.",
        lu: "Wandelt de JPEG oder PNG mat Pillow an e JPEG, PNG oder WebP ëm.",
        de: "Wandelt das JPEG oder PNG mit Pillow in JPEG, PNG oder WebP um.",
        fr: "Convertit le JPEG ou le PNG en JPEG, PNG ou WebP avec Pillow."
    },
    "project.aws-image-converter.worker.resize": {
        en: "Resizes the image if the user capped the width at 1,280 pixels.",
        pt: "Redimensiona a imagem se o utilizador limitou a largura a 1 280 píxeis.",
        lu: "Ännert d’Gréisst vum Bild, wann de Benotzer d’Breet op 1.280 Pixel limitéiert huet.",
        de: "Skaliert das Bild, wenn der Benutzer die Breite auf 1.280 Pixel begrenzt hat.",
        fr: "Redimensionne l’image si l’utilisateur a limité la largeur à 1 280 pixels."
    },
    "project.aws-image-converter.worker.strip": {
        en: "Removes the metadata.",
        pt: "Remove os metadados.",
        lu: "Läscht d’Metadaten.",
        de: "Entfernt die Metadaten.",
        fr: "Supprime les métadonnées."
    },
    "project.aws-image-converter.worker.write": {
        en: "Writes the image and a JSON status file to the output bucket.",
        pt: "Grava a imagem e um ficheiro de estado JSON no bucket de saída.",
        lu: "Schreift d’Bild an eng JSON-Statusdatei an de Bucket fir d’Resultater.",
        de: "Schreibt das Bild und eine JSON-Statusdatei in den Ausgabe-Bucket.",
        fr: "Écrit l’image et un fichier d’état JSON dans le bucket de sortie."
    },
    "project.aws-image-converter.ctl.control": {
        en: "Control",
        pt: "Controlo",
        lu: "Kontroll",
        de: "Kontrolle",
        fr: "Contrôle"
    },
    "project.aws-image-converter.ctl.setting": {
        en: "Setting",
        pt: "Configuração",
        lu: "Astellung",
        de: "Einstellung",
        fr: "Réglage"
    },
    "project.aws-image-converter.ctl.buckets": {
        en: "Both S3 buckets",
        pt: "Os dois buckets S3",
        lu: "Béid S3-Buckets",
        de: "Beide S3-Buckets",
        fr: "Les deux buckets S3"
    },
    "project.aws-image-converter.ctl.bucketsValue": {
        en: "Public access blocked, encryption at rest, HTTPS required",
        pt: "Acesso público bloqueado, encriptação em repouso, HTTPS obrigatório",
        lu: "Ëffentlechen Zougang gespaart, Verschlësselung vun de gespäicherten Donnéeën, HTTPS obligatoresch",
        de: "Öffentlicher Zugriff gesperrt, Verschlüsselung ruhender Daten, HTTPS erforderlich",
        fr: "Accès public bloqué, chiffrement au repos, HTTPS obligatoire"
    },
    "project.aws-image-converter.ctl.download": {
        en: "Download",
        pt: "Download",
        lu: "Download",
        de: "Download",
        fr: "Téléchargement"
    },
    "project.aws-image-converter.ctl.downloadValue": {
        en: "Presigned link, valid for 5 minutes, direct HTTPS download from S3",
        pt: "Ligação pré-assinada, válida durante 5 minutos, download direto do S3 por HTTPS",
        lu: "Virsignéierte Link, 5 Minutte gëlteg, direkten HTTPS-Download vun S3",
        de: "Vorsignierter Link, 5 Minuten gültig, direkter HTTPS-Download aus S3",
        fr: "Lien présigné, valable 5 minutes, téléchargement HTTPS direct depuis S3"
    },
    "project.aws-image-converter.ctl.portal": {
        en: "Portal on EC2",
        pt: "Portal no EC2",
        lu: "Portal op EC2",
        de: "Portal auf EC2",
        fr: "Portail sur EC2"
    },
    "project.aws-image-converter.ctl.portalValue": {
        en: "Security group with an IP allowlist. The portal used HTTP.",
        pt: "Grupo de segurança com uma lista de IP permitidos. O portal usava HTTP.",
        lu: "Sécherheetsgrupp mat enger Lëscht vun erlaabten IP-Adressen. De Portal huet HTTP benotzt.",
        de: "Sicherheitsgruppe mit einer IP-Positivliste. Das Portal nutzte HTTP.",
        fr: "Groupe de sécurité avec une liste d’adresses IP autorisées. Le portail utilisait HTTP."
    },
    "project.aws-image-converter.ctl.iamValue": {
        en: "Existing Learner Lab roles",
        pt: "Funções existentes do Learner Lab",
        lu: "Bestoend Rolle vum Learner Lab",
        de: "Vorhandene Rollen des Learner Lab",
        fr: "Rôles existants du Learner Lab"
    },
    "project.aws-image-converter.measure.title": {
        en: "One measured job",
        pt: "Uma tarefa medida",
        lu: "Ee gemoossene Job",
        de: "Ein gemessener Auftrag",
        fr: "Une tâche mesurée"
    },
    "project.aws-image-converter.measure.input": {
        en: "Input",
        pt: "Entrada",
        lu: "Agab",
        de: "Eingabe",
        fr: "Entrée"
    },
    "project.aws-image-converter.measure.inputValue": {
        en: "JPEG · 2,400 × 1,600 px · 113.2 KiB",
        pt: "JPEG · 2 400 × 1 600 px · 113,2 KiB",
        lu: "JPEG · 2.400 × 1.600 px · 113,2 KiB",
        de: "JPEG · 2.400 × 1.600 px · 113,2 KiB",
        fr: "JPEG · 2 400 × 1 600 px · 113,2 Kio"
    },
    "project.aws-image-converter.measure.output": {
        en: "Output",
        pt: "Saída",
        lu: "Resultat",
        de: "Ausgabe",
        fr: "Sortie"
    },
    "project.aws-image-converter.measure.outputValue": {
        en: "WebP · 1,280 × 853 px · 9.6 KiB (9,788 bytes)",
        pt: "WebP · 1 280 × 853 px · 9,6 KiB (9 788 bytes)",
        lu: "WebP · 1.280 × 853 px · 9,6 KiB (9.788 Bytes)",
        de: "WebP · 1.280 × 853 px · 9,6 KiB (9.788 Byte)",
        fr: "WebP · 1 280 × 853 px · 9,6 Kio (9 788 octets)"
    },
    "project.aws-image-converter.measure.reduction": {
        en: "Size reduction",
        pt: "Redução do tamanho",
        lu: "Méi kleng ëm",
        de: "Größenreduktion",
        fr: "Réduction de taille"
    },
    "project.aws-image-converter.measure.reductionValue": {
        en: "91.6%",
        pt: "91,6%",
        lu: "91,6 %",
        de: "91,6 %",
        fr: "91,6 %"
    },
    "project.aws-image-converter.measure.lambda": {
        en: "Lambda processing",
        pt: "Processamento no Lambda",
        lu: "Veraarbechtung am Lambda",
        de: "Verarbeitung in Lambda",
        fr: "Traitement dans Lambda"
    },
    "project.aws-image-converter.measure.lambdaValue": {
        en: "1,008 ms",
        pt: "1 008 ms",
        lu: "1.008 ms",
        de: "1.008 ms",
        fr: "1 008 ms"
    },
    "project.aws-image-converter.measure.ready": {
        en: "Upload to JSON status file",
        pt: "Do envio ao ficheiro de estado JSON",
        lu: "Vum Eropluede bis zur JSON-Statusdatei",
        de: "Vom Upload bis zur JSON-Statusdatei",
        fr: "Du téléversement au fichier d’état JSON"
    },
    "project.aws-image-converter.measure.readyValue": {
        en: "About 5 s",
        pt: "Cerca de 5 s",
        lu: "Ongeféier 5 s",
        de: "Etwa 5 s",
        fr: "Environ 5 s"
    },
    "project.aws-image-converter.lab.fix": {
        en: "A restart of the lab restored access to the same bucket. I would now show the original AWS error in the check script.",
        pt: "Reiniciar o laboratório restaurou o acesso ao mesmo bucket. Hoje mostraria o erro original da AWS no script de verificação.",
        lu: "Nom Neistart vum Labo war de selwechte Bucket erëm erreechbar. Haut géif ech de originale AWS-Feeler am Kontrollskript uweisen.",
        de: "Ein Neustart des Labors stellte den Zugriff auf denselben Bucket wieder her. Heute würde ich den ursprünglichen AWS-Fehler im Prüfskript anzeigen.",
        fr: "Un redémarrage du laboratoire a rétabli l’accès au même bucket. Aujourd’hui, j’afficherais l’erreur AWS d’origine dans le script de vérification."
    },
    "project.aws-image-converter.test.test": {
        en: "Test",
        pt: "Teste",
        lu: "Test",
        de: "Test",
        fr: "Test"
    },
    "project.aws-image-converter.test.result": {
        en: "Result",
        pt: "Resultado",
        lu: "Resultat",
        de: "Ergebnis",
        fr: "Résultat"
    },
    "project.aws-image-converter.test.local": {
        en: "Local checks of the converter, portal and cleanup",
        pt: "Verificações locais do conversor, do portal e da limpeza",
        lu: "Lokal Kontrolle vum Konverter, vum Portal a vum Opraumen",
        de: "Lokale Prüfungen von Konverter, Portal und Bereinigung",
        fr: "Vérifications locales du convertisseur, du portail et du nettoyage"
    },
    "project.aws-image-converter.test.localValue": {
        en: "53 of 53 passed",
        pt: "53 de 53 aprovadas",
        lu: "53 vun 53 bestanen",
        de: "53 von 53 bestanden",
        fr: "53 sur 53 réussies"
    },
    "project.aws-image-converter.test.formats": {
        en: "All six format combinations",
        pt: "As seis combinações de formatos",
        lu: "All sechs Formatkombinatiounen",
        de: "Alle sechs Formatkombinationen",
        fr: "Les six combinaisons de formats"
    },
    "project.aws-image-converter.test.formatsValue": {
        en: "Tested locally",
        pt: "Testadas localmente",
        lu: "Lokal getest",
        de: "Lokal getestet",
        fr: "Testées en local"
    },
    "project.aws-image-converter.test.trigger": {
        en: "S3 upload trigger in AWS",
        pt: "Gatilho de envio do S3 na AWS",
        lu: "S3-Trigger beim Eropluede an AWS",
        de: "S3-Upload-Trigger in AWS",
        fr: "Déclencheur de téléversement S3 dans AWS"
    },
    "project.aws-image-converter.test.download": {
        en: "Download from the portal",
        pt: "Download a partir do portal",
        lu: "Download vum Portal",
        de: "Download über das Portal",
        fr: "Téléchargement depuis le portail"
    },
    "project.aws-image-converter.test.verified": {
        en: "Verified",
        pt: "Verificado",
        lu: "Verifizéiert",
        de: "Bestätigt",
        fr: "Vérifié"
    },
    "project.aws-image-converter.test.invalid": {
        en: "Invalid input",
        pt: "Entrada inválida",
        lu: "Ongëlteg Agab",
        de: "Ungültige Eingabe",
        fr: "Entrée invalide"
    },
    "project.aws-image-converter.test.invalidValue": {
        en: "The portal recovered",
        pt: "O portal recuperou",
        lu: "De Portal huet sech erholl",
        de: "Das Portal lief weiter",
        fr: "Le portail a repris normalement"
    },
    "project.aws-image-converter.test.anonymous": {
        en: "Anonymous S3 request",
        pt: "Pedido anónimo ao S3",
        lu: "Anonym S3-Ufro",
        de: "Anonyme S3-Anfrage",
        fr: "Requête S3 anonyme"
    },
    "project.aws-image-converter.test.denied": {
        en: "Denied",
        pt: "Recusado",
        lu: "Refuséiert",
        de: "Abgelehnt",
        fr: "Refusé"
    },
    "project.aws-image-converter.test.allowlist": {
        en: "Portal access from outside the IP allowlist",
        pt: "Acesso ao portal de fora da lista de IP permitidos",
        lu: "Zougang zum Portal vu baussent der IP-Lëscht",
        de: "Portalzugriff von außerhalb der IP-Positivliste",
        fr: "Accès au portail hors de la liste d’adresses IP autorisées"
    },
    "project.aws-image-converter.test.refresh": {
        en: "Cleanup after a page refresh",
        pt: "Limpeza após atualizar a página",
        lu: "Opraumen nom Neiluede vun der Säit",
        de: "Bereinigung nach dem Neuladen der Seite",
        fr: "Nettoyage après rechargement de la page"
    },
    "project.aws-image-converter.test.refreshValue": {
        en: "Job files deleted",
        pt: "Ficheiros da tarefa apagados",
        lu: "Dateie vum Job geläscht",
        de: "Auftragsdateien gelöscht",
        fr: "Fichiers de la tâche supprimés"
    },
    "project.aws-image-converter.test.schedule": {
        en: "EventBridge cleanup every 10 minutes for files older than 30 minutes, with a 1-day S3 lifecycle rule as fallback",
        pt: "Limpeza pelo EventBridge a cada 10 minutos dos ficheiros com mais de 30 minutos, com uma regra de ciclo de vida S3 de 1 dia como recurso",
        lu: "Opraumen mat EventBridge all 10 Minutte fir Dateien, déi méi al wéi 30 Minutte sinn, mat enger S3-Lifecycle-Regel vun 1 Dag als Reserve",
        de: "Bereinigung durch EventBridge alle 10 Minuten für Dateien, die älter als 30 Minuten sind, mit einer S3-Lifecycle-Regel von 1 Tag als Rückfallebene",
        fr: "Nettoyage par EventBridge toutes les 10 minutes des fichiers de plus de 30 minutes, avec une règle de cycle de vie S3 d’un jour en secours"
    },
    "project.aws-image-converter.test.scheduleValue": {
        en: "Configured, not observed",
        pt: "Configurada, não observada",
        lu: "Agestallt, net observéiert",
        de: "Eingerichtet, nicht beobachtet",
        fr: "Configuré, non observé"
    },
    "project.aws-image-converter.prod.title": {
        en: "What I would change for production",
        pt: "O que mudaria para produção",
        lu: "Wat ech fir d’Produktioun ännere géif",
        de: "Was ich für den Produktivbetrieb ändern würde",
        fr: "Ce que je changerais pour la production"
    },
    "project.aws-image-converter.prod.https": {
        en: "Serve the portal over HTTPS.",
        pt: "Servir o portal por HTTPS.",
        lu: "De Portal iwwer HTTPS uschalten.",
        de: "Das Portal über HTTPS bereitstellen.",
        fr: "Servir le portail en HTTPS."
    },
    "project.aws-image-converter.prod.iam": {
        en: "Give the portal and the worker separate least-privilege IAM roles.",
        pt: "Dar ao portal e ao worker funções IAM separadas com privilégios mínimos.",
        lu: "Dem Portal an dem Worker getrennt IAM-Rolle mat de mannste Rechter ginn.",
        de: "Portal und Worker getrennte IAM-Rollen mit minimalen Rechten geben.",
        fr: "Donner au portail et au worker des rôles IAM distincts à privilèges minimaux."
    },
    "project.aws-image-converter.prod.deploy": {
        en: "Create the full stack with one automated deployment.",
        pt: "Criar toda a infraestrutura com uma implementação automatizada.",
        lu: "De ganze Stack mat engem automatiséierten Deployment opsetzen.",
        de: "Den gesamten Stack mit einem automatisierten Deployment erstellen.",
        fr: "Créer toute la pile avec un déploiement automatisé."
    },
    "project.aws-image-converter.prod.cleanup": {
        en: "Run a timed end-to-end test to prove that job files expire without a request from the browser.",
        pt: "Executar um teste completo cronometrado para provar que os ficheiros das tarefas expiram sem um pedido do navegador.",
        lu: "En zäitgesteierten End-to-End-Test maachen, fir ze beweisen, datt d’Dateie vum Job ouni Ufro vum Browser oflafen.",
        de: "Einen zeitgesteuerten End-to-End-Test durchführen, der zeigt, dass Auftragsdateien ohne Anfrage des Browsers ablaufen.",
        fr: "Lancer un test de bout en bout chronométré pour prouver que les fichiers des tâches expirent sans requête du navigateur."
    }
});
