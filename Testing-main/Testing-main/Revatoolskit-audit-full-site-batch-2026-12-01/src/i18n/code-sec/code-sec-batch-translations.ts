import type { LocalizedToolMeta } from "../seo/pilot-translations";

// ==========================================
// SPANISH (ES) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Comprobador de Seguridad de Contraseñas",
    description: "Analiza la robustez, entropía y vulnerabilidades de tus contraseñas en tiempo real con total privacidad.",
    seoTitle: "Comprobador de Seguridad de Contraseñas Online - Test de Robustez",
    metaDescription: "Verifica la fuerza de tus contraseñas en tu navegador sin enviar datos a servidores. Análisis de entropía y tiempo estimado de descifrado.",
    h1Heading: "Comprobador de Seguridad de Contraseñas Online",
    shortIntro: "Evalúa la solidez y seguridad de tus contraseñas de forma privada e instantánea.",
    features: ["Cálculo de entropía en bits y puntuación de seguridad", "Estimación de tiempo de fuerza bruta", "Detección de patrones comunes y repeticiones", "Procesamiento 100% en el cliente"],
    howToUseSteps: ["Escribe tu contraseña en el campo de texto", "Observa el medidor de fuerza y el desglose de seguridad", "Revisa las sugerencias de mejora", "Asegúrate de que alcance un nivel seguro"]
  },
  "hash-generator": {
    name: "Generador de Hash Criptográficos (MD5, SHA-256, SHA-512)",
    description: "Genera hashes criptográficos seguros MD5, SHA-1, SHA-256, SHA-512 y HMAC en tiempo real.",
    seoTitle: "Generador de Hash Online - MD5, SHA-1, SHA-256, SHA-512",
    metaDescription: "Calcula hashes criptográficos instantáneamente para textos y cadenas. Soporte para algoritmos MD5, SHA-256, SHA-512 y SHA-3.",
    h1Heading: "Generador de Hashes Criptográficos Online",
    shortIntro: "Genera resúmenes criptográficos y firmas hash para cualquier texto con algoritmos estándar.",
    features: ["Algoritmos MD5, SHA-1, SHA-224, SHA-256, SHA-384, SHA-512", "Cálculo en tiempo real conforme escribes", "Copia al portapapeles con un clic", "Seguridad y privacidad total"],
    howToUseSteps: ["Introduce el texto que deseas codificar", "Selecciona el algoritmo de hash deseado", "Copia el hash generado con un clic"]
  },
  "jwt-decoder": {
    name: "Decodificador de Tokens JWT (JSON Web Tokens)",
    description: "Decodifica e inspecciona encabezados (headers) y cargas útiles (payloads) de JSON Web Tokens con validación de expiración.",
    seoTitle: "Decodificador JWT Online Gratis - Inspeccionar Tokens JSON Web Token",
    metaDescription: "Decodifica tokens JWT en tu navegador. Inspecciona claims, fechas de expiración (exp, iat) y firma con total privacidad.",
    h1Heading: "Decodificador e Inspector de Tokens JWT Online",
    shortIntro: "Inspecciona y valida el contenido de tus JSON Web Tokens de forma instantánea y segura.",
    features: ["Decodificación de Header, Payload y Signature", "Formateo legible de timestamps UNIX", "Alerta visual de tokens expirados", "Sin envío de tokens a servidores externos"],
    howToUseSteps: ["Pega tu token JWT en el área de texto", "Visualiza automáticamente los componentes descodificados", "Verifica los permisos y la vigencia del token"]
  },
  "base64-converter": {
    name: "Codificador y Decodificador Base64",
    description: "Codifica y decodifica texto y archivos binarios a formato Base64 de manera rápida y segura.",
    seoTitle: "Codificador y Decodificador Base64 Online - Texto y Archivos",
    metaDescription: "Herramienta online gratuita para codificar y decodificar cadenas Base64. Soporte para caracteres UTF-8 y descarga rápida.",
    h1Heading: "Codificador y Decodificador Base64 Online",
    shortIntro: "Transforma cadenas de texto y datos a formato Base64 o recupera el texto original al instante.",
    features: ["Codificación y decodificación bidireccional", "Soporte completo para caracteres Unicode y UTF-8", "Detección automática de formato", "Copia inmediata al portapapeles"],
    howToUseSteps: ["Pega el texto o código Base64", "Haz clic en Codificar o Decodificar", "Copia el resultado obtenido"]
  },
  "uuid-generator": {
    name: "Generador de UUID / GUID (v4 y v1)",
    description: "Genera identificadores únicos universales (UUID v4) individuales o por lotes con opciones de formato.",
    seoTitle: "Generador de UUID v4 Online Gratis - Identificadores GUID Únicos",
    metaDescription: "Genera identificadores únicos universales (UUID v4 / GUID) de forma masiva o individual. Opciones con/sin guiones y mayúsculas.",
    h1Heading: "Generador de UUID / GUID Online",
    shortIntro: "Genera identificadores únicos universales aleatorios conformes con el estándar RFC 4122.",
    features: ["Generación masiva de hasta 1000 UUIDs", "Opciones de mayúsculas/minúsculas y guiones", "Generación criptográficamente segura", "Exportación a TXT o copiado masivo"],
    howToUseSteps: ["Selecciona la cantidad de UUIDs a generar", "Configura las opciones de formato", "Haz clic en Generar y copia los resultados"]
  },
  "rsa-key-generator": {
    name: "Generador de Claves RSA (Pública y Privada)",
    description: "Genera pares de claves criptográficas RSA (2048 y 4096 bits) en formato PEM de manera 100% local en tu navegador.",
    seoTitle: "Generador de Claves RSA Online - Pares de Claves Pública y Privada",
    metaDescription: "Genera pares de claves RSA seguras en formato PEM con longitudes de 1024, 2048 o 4096 bits. Procesamiento seguro en el navegador.",
    h1Heading: "Generador de Pares de Claves RSA Online",
    shortIntro: "Crea pares de claves pública y privada RSA criptográficamente seguras para autenticación y cifrado.",
    features: ["Longitudes de clave de 1024, 2048 y 4096 bits", "Formato estándar PEM (PKCS#1 y PKCS#8)", "Cálculo local con Web Crypto API", "Descarga de archivos de clave en un clic"],
    howToUseSteps: ["Elige el tamaño de la clave RSA", "Haz clic en Generar par de claves", "Descarga o copia la clave pública y privada"]
  },
  "sql-formatter": {
    name: "Formateador y Embellecedor de Consultas SQL",
    description: "Formatea, sangra y optimiza consultas SQL complejas para MySQL, PostgreSQL, SQLite, Oracle y SQL Server.",
    seoTitle: "Formateador SQL Online Gratis - Embellecer y Ordenar Consultas SQL",
    metaDescription: "Formatea consultas SQL desordenadas en código limpio y legible. Soporte para múltiples dialectos SQL y sangrado personalizable.",
    h1Heading: "Formateador y Embellecedor de SQL Online",
    shortIntro: "Convierte consultas SQL difíciles de leer en código ordenado y estructurado con un solo clic.",
    features: ["Soporte para múltiples dialectos SQL", "Sangrado y capitalización de palabras clave configurable", "Resaltado de sintaxis en tiempo real", "Minificación y limpieza de comentarios"],
    howToUseSteps: ["Pega tu consulta SQL desordenada", "Selecciona el dialecto SQL deseado", "Haz clic en Formatear y copia la consulta limpia"]
  },
  "cron-expression-generator": {
    name: "Generador y Validador de Expresiones Cron",
    description: "Crea, edita y valida expresiones Cron con descripción en lenguaje natural y previsión de próximas ejecuciones.",
    seoTitle: "Generador de Expresiones Cron Online - Programador de Tareas Cron",
    metaDescription: "Crea expresiones Cron fácilmente con interfaz visual. Traduce cadenas cron a lenguaje natural y visualiza los próximos horarios.",
    h1Heading: "Generador y Validador de Expresiones Cron",
    shortIntro: "Construye expresiones de tareas programadas Cron de forma visual e intuitiva.",
    features: ["Constructor visual por minutos, horas, días y meses", "Traducción a lenguaje natural en tiempo real", "Cálculo de las próximas 5 fechas de ejecución", "Soporte para sintaxis estándar de 5 y 6 campos"],
    howToUseSteps: ["Selecciona la frecuencia deseada en las pestañas", "Ajusta los horarios y días de ejecución", "Copia la expresión Cron resultante"]
  }
};

// ==========================================
// PORTUGUESE (PT) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Verificador de Força de Senhas",
    description: "Analise a segurança, entropia e vulnerabilidade das suas senhas em tempo real com total privacidade.",
    seoTitle: "Verificador de Força de Senha Online - Teste de Segurança",
    metaDescription: "Teste a robustez da sua senha diretamente no navegador sem enviar dados a servidores. Análise de entropia e tempo de quebra.",
    h1Heading: "Verificador de Força de Senhas Online",
    shortIntro: "Descubra o quão segura é sua senha e como protegê-la contra ataques de força bruta.",
    features: ["Cálculo de entropia em bits e pontuação de segurança", "Estimativa de tempo para quebra por força bruta", "Detecção de padrões comuns e repetições", "Processamento 100% no cliente"],
    howToUseSteps: ["Digite a senha no campo correspondente", "Analise a pontuação de força e recomendações", "Copie as sugestões para criar uma senha mais segura"]
  },
  "hash-generator": {
    name: "Gerador de Hashes Criptográficos (MD5, SHA-256)",
    description: "Gere hashes criptográficos seguros MD5, SHA-1, SHA-256, SHA-512 e HMAC instantaneamente.",
    seoTitle: "Gerador de Hash Online - MD5, SHA-1, SHA-256, SHA-512",
    metaDescription: "Gere hashes criptográficos para textos e dados com suporte aos algoritmos mais usados: MD5, SHA-256, SHA-512.",
    h1Heading: "Gerador de Hashes Criptográficos Online",
    shortIntro: "Crie resumos criptográficos para verificar a integridade de dados e senhas.",
    features: ["Suporte a MD5, SHA-1, SHA-256, SHA-512", "Geração em tempo real enquanto você digita", "Cópia rápida com um clique", "Privacidade e segurança totais"],
    howToUseSteps: ["Insira o texto que deseja codificar", "Selecione o algoritmo desejado", "Copie o hash resultante"]
  },
  "jwt-decoder": {
    name: "Decodificador de Tokens JWT (JSON Web Token)",
    description: "Decodifique e inspecione cabeçalhos e payloads de JSON Web Tokens com verificação de expiração.",
    seoTitle: "Decodificador JWT Online Grátis - Inspecionar Tokens JWT",
    metaDescription: "Inspecione tokens JWT no seu navegador com segurança. Veja claims, datas de expiração e estrutura do token.",
    h1Heading: "Decodificador de Tokens JWT Online",
    shortIntro: "Analise o conteúdo de JSON Web Tokens de forma simples e segura.",
    features: ["Decodificação de Header, Payload e Signature", "Formatação de timestamps UNIX para datas legíveis", "Aviso visual de tokens expirados", "Sem envio de dados para a nuvem"],
    howToUseSteps: ["Cole o token JWT na caixa de texto", "Veja os dados decodificados em formato JSON", "Verifique as claims e a validade"]
  },
  "base64-converter": {
    name: "Codificador e Decodificador Base64",
    description: "Codifique e decodifique textos e dados binários em formato Base64 com suporte a UTF-8.",
    seoTitle: "Codificador e Decodificador Base64 Online - Texto e Arquivos",
    metaDescription: "Converta texto para Base64 ou decodifique sequências Base64 de volta para texto legível instantaneamente.",
    h1Heading: "Codificador e Decodificador Base64 Online",
    shortIntro: "Ferramenta rápida e segura para conversão bidirecional de dados em Base64.",
    features: ["Conversão bidirecional em tempo real", "Suporte completo a caracteres acentuados UTF-8", "Opção de cópia rápida", "Processamento local no navegador"],
    howToUseSteps: ["Digite ou cole o texto na ferramenta", "Escolha entre Codificar ou Decodificar", "Copie o resultado final"]
  },
  "uuid-generator": {
    name: "Gerador de UUID / GUID (v4 e v1)",
    description: "Gere identificadores únicos universais (UUID v4) individuais ou em lote com personalização.",
    seoTitle: "Gerador de UUID v4 Online Grátis - Gerar Códigos GUID Únicos",
    metaDescription: "Gere UUIDs aleatórios v4 ou v1 em lote. Escolha maiúsculas/minúsculas e inclusão de hifens com facilidade.",
    h1Heading: "Gerador de UUID / GUID Online",
    shortIntro: "Crie identificadores únicos universais padrão RFC 4122 para bancos de dados e APIs.",
    features: ["Geração de até 1000 UUIDs por vez", "Personalização com/sem hifens e maiúsculas", "Geração criptograficamente segura", "Exportação fácil"],
    howToUseSteps: ["Escolha a quantidade de identificadores", "Defina o formato desejado", "Clique em Gerar e copie os códigos"]
  },
  "rsa-key-generator": {
    name: "Gerador de Chaves RSA (Pública e Privada)",
    description: "Gere pares de chaves criptográficas RSA (2048 e 4096 bits) em formato PEM de forma 100% local.",
    seoTitle: "Gerador de Chaves RSA Online - Chaves Pública e Privada PEM",
    metaDescription: "Gere pares de chaves RSA seguras com 2048 ou 4096 bits em formato PEM. Execução local via Web Crypto API.",
    h1Heading: "Gerador de Chaves RSA Online",
    shortIntro: "Crie pares de chaves criptográficas para autenticação SSH, SSL/TLS e criptografia assimétrica.",
    features: ["Tamanhos de chave de 1024, 2048 e 4096 bits", "Formato PEM compatível com OpenSSL", "Geração local segura no navegador", "Download direto dos arquivos de chave"],
    howToUseSteps: ["Escolha o tamanho da chave em bits", "Clique em Gerar par de chaves", "Baixe ou copie a chave pública e a privada"]
  },
  "sql-formatter": {
    name: "Formatador e Embelezador de Consultas SQL",
    description: "Formate e indente consultas SQL complexas para MySQL, PostgreSQL, SQLite, Oracle e SQL Server.",
    seoTitle: "Formatador SQL Online Grátis - Organizar Consultas SQL",
    metaDescription: "Embeleze consultas SQL desorganizadas. Formatação automática de palavras-chave, recuo e quebra de linhas.",
    h1Heading: "Formatador de Consultas SQL Online",
    shortIntro: "Torne seus scripts SQL legíveis, organizados e padronizados instantaneamente.",
    features: ["Suporte aos principais dialetos SQL", "Padronização de palavras-chave em maiúsculas", "Identação ajustável", "Realce de sintaxe em tempo real"],
    howToUseSteps: ["Cole a consulta SQL no editor", "Escolha o dialeto do seu banco de dados", "Clique em Formatar e copie o resultado"]
  },
  "cron-expression-generator": {
    name: "Gerador e Validador de Expressões Cron",
    description: "Crie e valide expressões Cron visualmente com tradução para linguagem natural e previsão de execuções.",
    seoTitle: "Gerador de Expressão Cron Online - Agendador de Tarefas",
    metaDescription: "Crie expressões Cron para agendamento de tarefas em servidores e crontab. Veja os próximos horários de execução.",
    h1Heading: "Gerador de Expressões Cron Online",
    shortIntro: "Construa e entenda agendamentos de rotinas cron com interface visual intuitiva.",
    features: ["Montagem visual de minutos, horas e dias", "Tradução em texto claro em tempo real", "Cálculo dos próximos 5 horários de execução", "Sintaxe padrão compatível com Linux e crontab"],
    howToUseSteps: ["Selecione o intervalo de execução desejado", "Ajuste os parâmetros de hora e dias", "Copie a expressão Cron gerada"]
  }
};

// ==========================================
// GERMAN (DE) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Passwort-Sicherheitsprüfer",
    description: "Überprüfen Sie die Sicherheit, Entropie und Verwundbarkeit Ihrer Passwörter in Echtzeit mit maximalem Datenschutz.",
    seoTitle: "Passwort-Sicherheitsprüfer Online - Passwortstärke testen",
    metaDescription: "Testen Sie die Stärke Ihrer Passwörter direkt im Browser ohne Server-Übertragung. Entropieanalyse und Brute-Force-Zeitschätzung.",
    h1Heading: "Online Passwort-Sicherheitsprüfer",
    shortIntro: "Bewerten Sie die Belastbarkeit Ihrer Passwörter gegen Hacking-Angriffe absolut privat in Ihrem Browser.",
    features: ["Berechnung der Bit-Entropie und Sicherheitsbewertung", "Geschätzte Zeit für Brute-Force-Angriffe", "Erkennung gängiger Muster und Wiederholungen", "100% clientseitige Verarbeitung"],
    howToUseSteps: ["Geben Sie das Passwort in das Eingabefeld ein", "Prüfen Sie die Stärkeskala und Verbesserungstipps", "Erstellen Sie ein sicheres, langes Passwort"]
  },
  "hash-generator": {
    name: "Kryptografischer Hash-Generator (MD5, SHA-256)",
    description: "Erzeugen Sie sichere kryptografische Hashes wie MD5, SHA-1, SHA-256 und SHA-512 in Echtzeit.",
    seoTitle: "Hash-Generator Online - MD5, SHA-1, SHA-256, SHA-512 Hashes erstellen",
    metaDescription: "Berechnen Sie kryptografische Prüfsummen für Texte und Strings online mit MD5, SHA-256 und SHA-512.",
    h1Heading: "Online Kryptografischer Hash-Generator",
    shortIntro: "Erstellen Sie digitale Fingerabdrücke und Prüfsummen für beliebige Texte und Zeichenketten.",
    features: ["Unterstützt MD5, SHA-1, SHA-256, SHA-512", "Echtzeit-Berechnung während der Eingabe", "1-Klick-Kopieren in die Zwischenablage", "Vollständige Privatsphäre ohne Upload"],
    howToUseSteps: ["Geben Sie den gewünschten Text ein", "Wählen Sie den gewünschten Hash-Algorithmus", "Kopieren Sie den erzeugten Hash"]
  },
  "jwt-decoder": {
    name: "JWT Token Decoder (JSON Web Token)",
    description: "Dekodieren und analysieren Sie Header und Nutzdaten (Payloads) von JSON Web Tokens mit Ablaufprüfung.",
    seoTitle: "JWT Decoder Online Kostenlos - JSON Web Tokens entschlüsseln",
    metaDescription: "Dekodieren Sie JWT-Tokens sicher im Browser. Überprüfen Sie Claims, Ablaufdaten (exp) und Signaturen.",
    h1Heading: "Online JWT Token Decoder & Inspektor",
    shortIntro: "Prüfen und verstehen Sie den Inhalt von JSON Web Tokens schnell und sicher.",
    features: ["Dekodierung von Header, Payload und Signatur", "Umwandlung von UNIX-Timestamps in lesbare Daten", "Optische Warnung bei abgelaufenen Tokens", "Keine Weitergabe von Tokens an Server"],
    howToUseSteps: ["Fügen Sie das JWT-Token in das Textfeld ein", "Prüfen Sie die dekodierten JSON-Bestandteile", "Kontrollieren Sie Gültigkeit und Berechtigungen"]
  },
  "base64-converter": {
    name: "Base64 Encoder & Decoder",
    description: "Kodieren und dekodieren Sie Texte und Binärdaten schnell und sicher in das Base64-Format.",
    seoTitle: "Base64 Encoder und Decoder Online - Text umwandeln",
    metaDescription: "Kostenloses Online-Tool zum Kodieren und Dekodieren von Base64-Strings mit nativer UTF-8-Unterstützung.",
    h1Heading: "Online Base64 Encoder & Decoder",
    shortIntro: "Wandeln Sie Zeichenketten in das Base64-Format um oder stellen Sie den Ursprungstext wieder her.",
    features: ["Echtzeit-Kodierung und Dekodierung", "Vollständige UTF-8-Unterstützung für Sonderzeichen", "Automatische Format-Erkennung", "Schnelles Kopieren"],
    howToUseSteps: ["Geben Sie den Text oder Base64-Code ein", "Klicken Sie auf Kodieren oder Dekodieren", "Kopieren Sie das Ergebnis"]
  },
  "uuid-generator": {
    name: "UUID / GUID Generator (v4 & v1)",
    description: "Erstellen Sie universell eindeutige Bezeichner (UUID v4) einzeln oder im Batch mit Formatoptionen.",
    seoTitle: "UUID v4 Generator Online Kostenlos - GUIDs generieren",
    metaDescription: "Generieren Sie standardkonforme UUIDs (v4 / GUID) einzeln oder massenhaft. Optionen für Großschreibung und Bindestriche.",
    h1Heading: "Online UUID / GUID Generator",
    shortIntro: "Generieren Sie zufällige, RFC 4122-konforme eindeutige Identifikatoren für Datenbanken und APIs.",
    features: ["Massen-Generierung von bis zu 1000 UUIDs", "Optionen für Groß-/Kleinschreibung und Bindestriche", "Kryptografisch sichere Zufallswerte", "Einfacher Export"],
    howToUseSteps: ["Wählen Sie die gewünschte Anzahl an UUIDs", "Stellen Sie die Formatierungsoptionen ein", "Kopieren Sie die erzeugten Bezeichner"]
  },
  "rsa-key-generator": {
    name: "RSA-Schlüsselgenerator (Public & Private Key)",
    description: "Erstellen Sie kryptografische RSA-Schlüsselpaare (2048 und 4096 Bit) im PEM-Format lokal im Browser.",
    seoTitle: "RSA-Schlüsselgenerator Online - Öffentliche & Private PEM-Schlüssel",
    metaDescription: "Erzeugen Sie sichere RSA-Schlüsselpaare mit 2048 oder 4096 Bit im PEM-Format über die Web Crypto API.",
    h1Heading: "Online RSA-Schlüsselpaar-Generator",
    shortIntro: "Generieren Sie asymmetrische Schlüsselpaare für SSH, Zertifikate und Verschlüsselungen sicher im Browser.",
    features: ["Schlüssellängen von 1024, 2048 und 4096 Bit", "Standardisiertes PEM-Format (PKCS#1 / PKCS#8)", "Sichere lokale Generierung per Web Crypto API", "1-Klick-Download der Schlüsseldateien"],
    howToUseSteps: ["Wählen Sie die Schlüssellänge in Bit", "Klicken Sie auf Schlüsselpaar generieren", "Kopieren oder laden Sie die Schlüssel herunter"]
  },
  "sql-formatter": {
    name: "SQL-Formatierer & Beautifier",
    description: "Formatieren und strukturieren Sie komplexe SQL-Abfragen für MySQL, PostgreSQL, SQLite und Oracle.",
    seoTitle: "SQL Formatierer Online Kostenlos - SQL-Code verschönern & strukturieren",
    metaDescription: "Bringen Sie unübersichtliche SQL-Befehle in eine strukturierte, lesbare Form mit sauberem Einzug und Großschreibung.",
    h1Heading: "Online SQL-Formatierer & Beautifier",
    shortIntro: "Formatieren Sie verschachtelte SQL-Abfragen automatisch in lesbaren, einheitlichen Code.",
    features: ["Unterstützung verschiedener SQL-Dialekte", "Großschreibung von SQL-Schlüsselwörtern", "Anpassbarer Einzug und Zeilenumbruch", "Syntax-Highlighting in Echtzeit"],
    howToUseSteps: ["Fügen Sie die unformatierte SQL-Abfrage ein", "Wählen Sie den passenden SQL-Dialekt", "Kopieren Sie das formatierte SQL-Skript"]
  },
  "cron-expression-generator": {
    name: "Cron-Ausdruck-Generator & Validator",
    description: "Erstellen und prüfen Sie Cron-Ausdrücke visuell mit klarer Textübersetzung und Vorschau nächster Ausführungszeiten.",
    seoTitle: "Cron Expression Generator Online - Crontab-Zeitpläne erstellen",
    metaDescription: "Bauen Sie Cron-Zeitpläne visuell für Linux-Crontab und Scheduler. Erkennen Sie nächste Ausführungszeiten sofort.",
    h1Heading: "Online Cron-Ausdruck-Generator & Validator",
    shortIntro: "Erstellen Sie zeitgesteuerte Cron-Jobs mit einem leicht verständlichen visuellen Editor.",
    features: ["Visuelle Auswahl von Minuten, Stunden und Wochentagen", "Echtzeit-Übersetzung in verständliche Sprache", "Vorschau auf die nächsten 5 Ausführungszeitpunkte", "Standardkonforme 5- und 6-Felder-Syntax"],
    howToUseSteps: ["Wählen Sie das gewünschte Wiederholungsintervall", "Passen Sie Uhrzeiten und Tage an", "Kopieren Sie den fertigen Cron-Ausdruck"]
  }
};

// ==========================================
// FRENCH (FR) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Testeur de Sécurité de Mot de Passe",
    description: "Analysez la robustesse, l'entropie et les vulnérabilités de vos mots de passe en temps réel et en toute confidentialité.",
    seoTitle: "Testeur de Mot de Passe Online - Vérifier la Robustesse",
    metaDescription: "Testez la sécurité de votre mot de passe directement dans votre navigateur sans envoi vers un serveur. Calcul d'entropie.",
    h1Heading: "Testeur de Sécurité de Mot de Passe en Ligne",
    shortIntro: "Évaluez la résistance de vos mots de passe face aux attaques par force brute de façon instantanée et privée.",
    features: ["Calcul d'entropie en bits et score de sécurité", "Estimation du temps nécessaire au piratage", "Détection des motifs courants et répétitions", "Traitement 100% local dans le navigateur"],
    howToUseSteps: ["Saisissez le mot de passe dans le champ dédié", "Consultez l'indicateur visuel et les conseils", "Améliorez le mot de passe selon les recommandations"]
  },
  "hash-generator": {
    name: "Générateur de Hash Cryptographique (MD5, SHA-256)",
    description: "Générez des empreintes cryptographiques sécurisées MD5, SHA-1, SHA-256 et SHA-512 en temps réel.",
    seoTitle: "Générateur de Hash en Ligne - MD5, SHA-1, SHA-256, SHA-512",
    metaDescription: "Calculez des empreintes et sommes de contrôle de texte avec MD5, SHA-256 et SHA-512 de façon instantanée.",
    h1Heading: "Générateur de Hash Cryptographique en Ligne",
    shortIntro: "Créez des signatures de hachage sécurisées pour vérifier l'intégrité de vos textes et mots de passe.",
    features: ["Support de MD5, SHA-1, SHA-256, SHA-512", "Calcul instantané au fil de la frappe", "Copie rapide en un clic", "Confidentialité totale sans envoi de données"],
    howToUseSteps: ["Saisissez le texte à hacher", "Sélectionnez l'algorithme souhaité", "Copiez le hash généré"]
  },
  "jwt-decoder": {
    name: "Décodeur de Tokens JWT (JSON Web Token)",
    description: "Décodez et inspectez l'en-tête et le contenu utile (payload) des JSON Web Tokens avec contrôle de validité.",
    seoTitle: "Décodeur JWT en Ligne Gratuit - Inspecter des Tokens JWT",
    metaDescription: "Inspectez le contenu des jetons JWT en toute sécurité dans votre navigateur. Vérifiez les dates d'expiration et les claims.",
    h1Heading: "Décodeur et Inspecteur de Tokens JWT en Ligne",
    shortIntro: "Visualisez et vérifiez la structure et les données de vos tokens JWT en toute simplicité.",
    features: ["Décodage séparé du Header, Payload et Signature", "Conversion des timestamps UNIX en dates lisibles", "Alerte visuelle pour les tokens expirés", "Aucune donnée transmise à des tiers"],
    howToUseSteps: ["Collez le token JWT dans la zone de texte", "Explorez le contenu JSON décodé", "Vérifiez les dates de validité"]
  },
  "base64-converter": {
    name: "Encodeur et Décodeur Base64",
    description: "Encodez et décodez du texte et des données binaires au format Base64 avec prise en charge UTF-8.",
    seoTitle: "Encodeur et Décodeur Base64 en Ligne - Texte et Fichiers",
    metaDescription: "Outil gratuit pour encoder en Base64 ou décoder une chaîne Base64 en texte clair de manière instantanée.",
    h1Heading: "Encodeur et Décodeur Base64 en Ligne",
    shortIntro: "Convertissez facilement vos chaînes de caractères en Base64 et inversement en toute sécurité.",
    features: ["Conversion bidirectionnelle en temps réel", "Support complet de l'encodage UTF-8", "Détection automatique de format", "Copie rapide dans le presse-papiers"],
    howToUseSteps: ["Entrez le texte ou le code Base64", "Cliquez sur Encoder ou Décoder", "Copiez le résultat obtenu"]
  },
  "uuid-generator": {
    name: "Générateur d'UUID / GUID (v4 et v1)",
    description: "Générez des identifiants uniques universels (UUID v4) individuellement ou par lot avec options de formatage.",
    seoTitle: "Générateur d'UUID v4 en Ligne Gratuit - Créer des GUIDs",
    metaDescription: "Générez des identifiants UUID v4 uniques en masse ou à l'unité. Options majuscules/minuscules et tirets.",
    h1Heading: "Générateur d'UUID / GUID en Ligne",
    shortIntro: "Créez des identifiants uniques aléatoires conformes à la norme RFC 4122 pour vos bases de données et APIs.",
    features: ["Génération par lot jusqu'à 1000 UUIDs", "Personnalisation avec/sans tirets et majuscules", "Génération sécurisée par cryptographie", "Exportation simplifiée"],
    howToUseSteps: ["Choisissez le nombre d'UUIDs à générer", "Configurez les options de format", "Copiez les identifiants générés"]
  },
  "rsa-key-generator": {
    name: "Générateur de Clés RSA (Publique et Privée)",
    description: "Générez des paires de clés asymétriques RSA (2048 et 4096 bits) au format PEM localement dans votre navigateur.",
    seoTitle: "Générateur de Clés RSA en Ligne - Paires de Clés PEM Publiques et Privées",
    metaDescription: "Générez des clés RSA sécurisées en 2048 ou 4096 bits au format PEM via la Web Crypto API sans risque pour vos données.",
    h1Heading: "Générateur de Paires de Clés RSA en Ligne",
    shortIntro: "Créez des paires de clés publique/privée pour SSH, certificats SSL et protocoles de chiffrement asymétrique.",
    features: ["Tailles de clés disponibles : 1024, 2048 et 4096 bits", "Format PEM standard (PKCS#1 et PKCS#8)", "Calcul local 100% sécurisé", "Téléchargement immédiat des fichiers"],
    howToUseSteps: ["Sélectionnez la taille de clé souhaitée", "Cliquez sur Générer la paire de clés", "Téléchargez ou copiez les clés"]
  },
  "sql-formatter": {
    name: "Formateur et Embellisseur SQL",
    description: "Formatez, indentez et structurez des requêtes SQL complexes pour MySQL, PostgreSQL, SQLite et Oracle.",
    seoTitle: "Formateur SQL en Ligne Gratuit - Embellir et Indenter du Code SQL",
    metaDescription: "Rendez vos requêtes SQL claires et ordonnées. Indentation automatique, mise en majuscules des mots-clés et lisibilité parfaite.",
    h1Heading: "Formateur et Embellisseur de Requêtes SQL",
    shortIntro: "Transformez des requêtes SQL désorganisées en code propre et prêt pour la production.",
    features: ["Support de plusieurs dialectes SQL", "Mise en majuscules des mots-clés SQL", "Indentation personnalisable", "Coloration syntaxique intégrée"],
    howToUseSteps: ["Collez votre requête SQL brute", "Sélectionnez le dialecte de votre base de données", "Cliquez sur Formater et copiez le résultat"]
  },
  "cron-expression-generator": {
    name: "Générateur et Validateur d'Expressions Cron",
    description: "Créez et validez des expressions Cron visuellement avec explication en langage clair et prévision des exécutions.",
    seoTitle: "Générateur d'Expressions Cron en Ligne - Planificateur de Tâches",
    metaDescription: "Créez facilement des expressions Cron pour planifier vos tâches récurrentes. Prévisualisez les prochaines heures d'exécution.",
    h1Heading: "Générateur et Validateur d'Expressions Cron",
    shortIntro: "Construisez vos règles de planification cron sans risque d'erreur de syntaxe grâce à un éditeur visuel.",
    features: ["Constructeur visuel par minutes, heures et jours", "Traduction en français en temps réel", "Calcul des 5 prochaines occurrences d'exécution", "Syntaxe standard compatible Linux et crontab"],
    howToUseSteps: ["Sélectionnez la fréquence de récurrence voulue", "Ajustez les heures et jours d'exécution", "Copiez l'expression Cron finale"]
  }
};
