import { LocalizedToolMeta } from "./pilot-translations";

// ============================================================================
// BATCH 2C - DEVELOPER & TEXT TOOLS (PART 1: ES, PT, DE, FR)
// ============================================================================

export const BATCH_2C_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "Formateador y Minificador de CSS",
    description: "Embellece, formatea o comprime tu código CSS con sangrías personalizables, limpieza de selectores y sintaxis impecable.",
    seoTitle: "Formateador de CSS Online - Embellecer y Minificar Código CSS",
    metaDescription: "Formatea, embellece y limpia código CSS online gratis. Ajusta sangrías, elimina espacios innecesarios y optimiza tus hojas de estilo.",
    h1Heading: "Formateador y Embellecedor de Código CSS",
    shortIntro: "Limpia y organiza tus hojas de estilo CSS con indentación perfecta o comprímelas en una sola línea para producción."
  },
  "epoch-converter": {
    name: "Convertidor de Timestamp Epoch / Unix",
    description: "Convierte marcas de tiempo Unix (segundos, milisegundos) a fechas legibles y viceversa en múltiples zonas horarias y formato ISO 8601.",
    seoTitle: "Convertidor de Unix Timestamp Epoch Online - Fecha a Epoch",
    metaDescription: "Convierte marcas de tiempo Epoch Unix a fechas y horas legibles en tiempo real. Soporte para milisegundos, segundos y UTC.",
    h1Heading: "Convertidor de Unix Timestamp y Tiempo Epoch",
    shortIntro: "Transforma marcas temporales Unix Epoch en fechas claras y comprensibles al instante con reloj en vivo."
  },
  "find-replace": {
    name: "Buscar y Reemplazar Texto",
    description: "Encuentra y sustituye palabras, frases o patrones de texto en masa con soporte para expresiones regulares (RegEx) y coincidencia exacta.",
    seoTitle: "Buscar y Reemplazar Texto Online - Reemplazo Masivo con RegEx",
    metaDescription: "Herramienta online para buscar y reemplazar texto en masa. Reemplaza palabras, caracteres o patrones RegEx con contador de coincidencias.",
    h1Heading: "Buscador y Reemplazador de Texto Masivo",
    shortIntro: "Sustituye términos o patrones de texto complejos en documentos completos con total precisión y rapidez."
  },
  "json-compare": {
    name: "Comparador de JSON (Diff)",
    description: "Compara dos estructuras u objetos JSON lado a lado y resalta visualmente claves añadidas, eliminadas o modificadas al instante.",
    seoTitle: "Comparador de JSON Online - Diferencias entre Archivos JSON (Diff)",
    metaDescription: "Compara dos archivos o códigos JSON online. Encuentra diferencias semánticas, claves modificadas y discrepancias de datos visualmente.",
    h1Heading: "Comparador Visual de Estructuras JSON (Diff)",
    shortIntro: "Detecta diferencias semánticas y cambios de valores entre dos documentos JSON con vista dividida interactiva."
  },
  "jwt-generator": {
    name: "Generador y Decodificador de JWT",
    description: "Genera, firma, decodifica e inspecciona tokens web JSON (JWT) con algoritmos estándar (HS256) y edición de claims.",
    seoTitle: "Generador de JWT Online - Crear y Decodificar JSON Web Tokens",
    metaDescription: "Genera y firma JSON Web Tokens (JWT) online. Inspecciona el encabezado, payload y firma criptográfica para pruebas de autenticación.",
    h1Heading: "Generador y Probador de JSON Web Tokens (JWT)",
    shortIntro: "Crea y depura tokens JWT con cabeceras y payloads personalizados para desarrollo de APIs seguras."
  },
  "markdown-previewer": {
    name: "Editor y Visor de Markdown en Vivo",
    description: "Escribe y previsualiza código Markdown (GFM) en tiempo real con renderizado HTML, tablas, bloques de código resaltados y exportación.",
    seoTitle: "Editor Markdown Online en Vivo - Previsualización y Render HTML",
    metaDescription: "Editor y visor Markdown online gratuito en tiempo real. Previsualiza sintaxis GFM, tablas, listas de tareas y exporta a HTML al instante.",
    h1Heading: "Editor y Previsualizador de Markdown en Tiempo Real",
    shortIntro: "Redacta contenido en Markdown con panel de vista previa dividido sincronizado y soporte completo para GitHub Flavored Markdown."
  },
  "regex-tester": {
    name: "Probador de Expresiones Regulares (RegEx)",
    description: "Prueba, depura y valida expresiones regulares en tiempo real con resaltado de coincidencias y explicaciones de sintaxis.",
    seoTitle: "Probador de Expresiones Regulares Online - Test RegEx en Vivo",
    metaDescription: "Prueba y valida tus expresiones regulares (RegEx) online. Resaltado de coincidencias, grupos de captura y modificadores (g, i, m).",
    h1Heading: "Probador y Depurador de Expresiones Regulares (RegEx)",
    shortIntro: "Valida patrones de expresiones regulares en tiempo real con detección visual de grupos y compatibilidad JavaScript."
  },
  "reverse-text": {
    name: "Invertir Texto y Palabras",
    description: "Invierte cadenas de texto, letras, orden de palabras o líneas completas con un solo clic para juegos de palabras y cifrados.",
    seoTitle: "Invertir Texto Online - Dar la Vuelta a Letras y Palabras",
    metaDescription: "Invierte texto online gratis. Da la vuelta a letras, palabras o líneas de texto al revés instantáneamente para redes sociales y acertijos.",
    h1Heading: "Inversor de Texto, Letras y Palabras",
    shortIntro: "Voltea cualquier frase o párrafo de izquierda a derecha o invierte el orden de las palabras de forma automática."
  },
  "text-line-counter": {
    name: "Contador de Líneas de Texto",
    description: "Cuenta líneas totales, líneas vacías, líneas con texto, párrafos y caracteres únicos en cualquier documento o fragmento de código.",
    seoTitle: "Contador de Líneas de Texto Online - Contar Líneas y Párrafos",
    metaDescription: "Cuenta las líneas de tu texto o código online. Descubre líneas totales, líneas no vacías, párrafos y longitud de cadenas al instante.",
    h1Heading: "Contador de Líneas y Párrafos de Texto",
    shortIntro: "Analiza la estructura de tus textos o archivos de programación contando líneas activas, espacios vacíos y caracteres."
  },
  "text-to-binary": {
    name: "Convertidor de Texto a Binario y Viceversa",
    description: "Convierte texto legible a código binario de 8 bits (0s y 1s) o traduce código binario a caracteres alfanuméricos ASCII / UTF-8.",
    seoTitle: "Convertidor de Texto a Binario Online - Traductor Binario a Texto",
    metaDescription: "Convierte texto a código binario (ceros y unos) y binario a texto online gratis. Codificación precisa en ASCII de 8 bits.",
    h1Heading: "Traductor de Texto a Binario y Binario a Texto",
    shortIntro: "Codifica y decodifica mensajes entre caracteres legibles y cadenas binarias de ceros y unos con total exactitud."
  },
  "vcard-qr-generator": {
    name: "Generador de QR para Tarjetas de Contacto (vCard)",
    description: "Crea códigos QR con tus datos de contacto (vCard / MeCard): nombre, teléfono, email, empresa y dirección para guardar con un escaneo.",
    seoTitle: "Generador de QR para Tarjetas vCard Online - Contacto QR",
    metaDescription: "Genera códigos QR de tarjetas de contacto vCard gratis. Permite a tus clientes escanear y guardar tu número y correo en su móvil.",
    h1Heading: "Generador de Códigos QR para Tarjetas vCard",
    shortIntro: "Diseña códigos QR profesionales que permitan a tus clientes guardar tu número y correo directamente en su agenda."
  },
  "xml-formatter": {
    name: "Formateador y Embellecedor de XML",
    description: "Formatea, sangra y valida documentos XML desordenados o minificados con resaltado de etiquetas y comprobación de sintaxis.",
    seoTitle: "Formateador de XML Online - Embellecer y Validar Código XML",
    metaDescription: "Formatea y embellece archivos XML online. Aplica sangrías limpias, valida la estructura de etiquetas y ordena tus documentos XML.",
    h1Heading: "Formateador y Validador de Código XML",
    shortIntro: "Organiza documentos XML con sangrado limpio y estructura jerárquica clara para facilitar su lectura y depuración."
  },
  "yaml-formatter": {
    name: "Formateador y Validador de YAML",
    description: "Formatea, sangra y comprueba la sintaxis de archivos de configuración YAML (Kubernetes, Docker Compose, CI/CD) en el navegador.",
    seoTitle: "Formateador de YAML Online - Validar y Embellecer Código YAML",
    metaDescription: "Formatea y valida archivos YAML online. Corrige sangrías problemáticas y detecta errores de sintaxis en tus archivos de configuración.",
    h1Heading: "Formateador y Validador de Sintaxis YAML",
    shortIntro: "Asegura la indentación y sintaxis correcta de tus archivos YAML para Docker, Kubernetes y pipelines de despliegue."
  },
  "zalgo-generator": {
    name: "Generador de Texto Zalgo (Glitch Text)",
    description: "Genera texto con caracteres diacríticos corruptos, tenebrosos o con efecto glitch (Zalgo) con selector de nivel de locura.",
    seoTitle: "Generador de Texto Zalgo Online - Texto Maldito y Glitch",
    metaDescription: "Crea texto corrupto Zalgo online. Añade caracteres diacríticos tenebrosos y efectos de texto maldito para redes sociales y juegos.",
    h1Heading: "Generador de Texto Corrupto Zalgo y Efecto Glitch",
    shortIntro: "Convierte texto común en perturbadoras composiciones con caracteres Unicode diacríticos desbordados y estilo glitch."
  }
};

export const BATCH_2C_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "Formatador e Minificador de CSS",
    description: "Embeleze, formate ou comprima código CSS com recuo personalizado, limpeza de seletores e sintaxe impecável.",
    seoTitle: "Formatador de CSS Online - Embelezar e Minificar CSS",
    metaDescription: "Formate e organize código CSS online grátis. Ajuste indentação, remova espaços desnecessários e otimize folhas de estilo.",
    h1Heading: "Formatador e Otimizador de Código CSS",
    shortIntro: "Organize folhas de estilo CSS com indentação legível ou comprima para arquivos de produção ultraleves."
  },
  "epoch-converter": {
    name: "Conversor de Timestamp Unix / Epoch",
    description: "Converta timestamps Unix em datas legíveis e vice-versa em múltiplos fusos horários e formato padrão ISO 8601.",
    seoTitle: "Conversor de Unix Timestamp Online - Data para Epoch",
    metaDescription: "Converta timestamps Unix Epoch em datas legíveis em tempo real. Suporte a segundos, milissegundos e fuso UTC.",
    h1Heading: "Conversor de Timestamp Unix e Tempo Epoch",
    shortIntro: "Converta números de timestamp Epoch em datas claras e compreensíveis instantaneamente com relógio em tempo real."
  },
  "find-replace": {
    name: "Localizar e Substituir Texto",
    description: "Localize e substitua termos ou padrões de texto em massa com suporte a expressões regulares (RegEx) e contagem de ocorrências.",
    seoTitle: "Localizar e Substituir Texto Online - Substituição com RegEx",
    metaDescription: "Ferramenta para buscar e substituir texto em massa online. Substitua palavras ou padrões RegEx com contador em tempo real.",
    h1Heading: "Localizador e Substituidor de Texto em Massa",
    shortIntro: "Substitua palavras ou padrões complexos em textos longos com rapidez e precisão matemática."
  },
  "json-compare": {
    name: "Comparador de JSON (Diff)",
    description: "Compare dois objetos ou arquivos JSON lado a lado e visualize diferenças de chaves e valores adicionados ou removidos.",
    seoTitle: "Comparador de JSON Online - Diferenças entre Arquivos JSON (Diff)",
    metaDescription: "Compare dois códigos JSON online. Encontre diferenças estruturais, valores modificados e inconsistências de dados visualmente.",
    h1Heading: "Comparador Visual de JSON (JSON Diff)",
    shortIntro: "Identifique discrepâncias de dados e alterações entre dois documentos JSON com visualização dividida."
  },
  "jwt-generator": {
    name: "Gerador e Decodificador de JWT",
    description: "Gere, assine, decodifique e inspecione tokens JSON Web (JWT) com algoritmos padrão (HS256) e edição de payloads.",
    seoTitle: "Gerador de JWT Online - Criar e Decodificar JSON Web Tokens",
    metaDescription: "Crie e assine JSON Web Tokens (JWT) online. Inspecione cabeçalho, payload e assinatura criptográfica para testes de autenticação.",
    h1Heading: "Gerador e Depurador de JSON Web Tokens (JWT)",
    shortIntro: "Crie e valide tokens JWT para desenvolvimento e testes de segurança de APIs web."
  },
  "markdown-previewer": {
    name: "Visualizador e Editor Markdown em Tempo Real",
    description: "Escreva e visualize código Markdown (GFM) em tempo real com renderização HTML, suporte a tabelas e exportação.",
    seoTitle: "Editor Markdown Online em Tempo Real - Preview e Render HTML",
    metaDescription: "Editor e visualizador de Markdown online grátis. Visualize formatação GFM, tabelas e listas de tarefas instantaneamente.",
    h1Heading: "Editor e Pré-visualizador de Markdown em Tempo Real",
    shortIntro: "Escreva textos em Markdown com visualização instantânea lado a lado e suporte completo à especificação GitHub."
  },
  "regex-tester": {
    name: "Testador de Expressões Regulares (RegEx)",
    description: "Teste, depure e valide padrões de expressões regulares em tempo real com destaque visual de correspondências e grupos.",
    seoTitle: "Testador de RegEx Online - Testar Expressões Regulares",
    metaDescription: "Teste e valide expressões regulares (RegEx) online. Destaque de correspondências, grupos de captura e modificadores (g, i, m).",
    h1Heading: "Testador e Depurador de Expressões Regulares (RegEx)",
    shortIntro: "Valide padrões RegEx em tempo real com detecção visual instantânea de correspondências e grupos de captura."
  },
  "reverse-text": {
    name: "Inverter Texto e Palavras",
    description: "Inverta textos, letras, ordem de palavras ou linhas inteiras com um clique para charadas, postagens e cifras.",
    seoTitle: "Inverter Texto Online - Escrever de Trás para Frente",
    metaDescription: "Inverta textos online grátis. Escreva palavras de trás para frente, inverta a ordem das frases ou linhas de texto instantaneamente.",
    h1Heading: "Inversor de Texto, Letras e Frases",
    shortIntro: "Inverta qualquer texto da direita para a esquerda ou altere a ordem das palavras de forma automática."
  },
  "text-line-counter": {
    name: "Contador de Linhas de Texto",
    description: "Conte linhas totais, linhas em branco, linhas preenchidas, parágrafos e caracteres em textos ou códigos-fonte.",
    seoTitle: "Contador de Linhas de Texto Online - Contar Linhas e Parágrafos",
    metaDescription: "Conte linhas de texto ou código online. Descubra total de linhas, linhas vazias, parágrafos e caracteres imediatamente.",
    h1Heading: "Contador de Linhas e Parágrafos de Texto",
    shortIntro: "Analise a estrutura do seu texto ou arquivo de código contabilizando linhas ativas e quebras de parágrafo."
  },
  "text-to-binary": {
    name: "Conversor de Texto para Binário",
    description: "Converta texto legível para código binário de 8 bits (0s e 1s) ou traduza código binário de volta para caracteres ASCII / UTF-8.",
    seoTitle: "Conversor de Texto para Binário Online - Tradutor Binário",
    metaDescription: "Converta texto para código binário e binário para texto online grátis. Tradução precisa em ASCII de 8 bits.",
    h1Heading: "Tradutor de Texto para Binário e Binário para Texto",
    shortIntro: "Codifique e decodifique mensagens entre caracteres alfanuméricos e sequências binárias de zeros e uns."
  },
  "vcard-qr-generator": {
    name: "Gerador de QR Code vCard (Contato)",
    description: "Crie códigos QR com seus dados de contato (vCard / MeCard): nome, telefone, email e empresa para salvar com um escaneamento.",
    seoTitle: "Gerador de QR Code vCard Online - Cartão de Visita Digital",
    metaDescription: "Crie códigos QR de contato vCard grátis. Permita que clientes escaneiem e salvem seu telefone e email na agenda do celular.",
    h1Heading: "Gerador de QR Code para Cartões de Contato (vCard)",
    shortIntro: "Gere cartões de contato digitais em QR Code para que as pessoas salvem suas informações na agenda com um simples escaneamento."
  },
  "xml-formatter": {
    name: "Formatador e Embelezador de XML",
    description: "Formate, indente e valide documentos XML desorganizados ou minificados com verificação de sintaxe de tags.",
    seoTitle: "Formatador de XML Online - Embelezar e Validar Código XML",
    metaDescription: "Formate e organize arquivos XML online. Aplique recuos perfeitos, valide a estrutura de tags e melhore a legibilidade.",
    h1Heading: "Formatador e Validador de Código XML",
    shortIntro: "Estruture arquivos XML com recuos legíveis e hierarquia visual clara para facilitar a leitura de dados."
  },
  "yaml-formatter": {
    name: "Formatador e Validador de YAML",
    description: "Formate, alinhe e valide a sintaxe de arquivos de configuração YAML (Kubernetes, Docker Compose, CI/CD) no navegador.",
    seoTitle: "Formatador de YAML Online - Validar e Organizar Arquivos YAML",
    metaDescription: "Formate e valide arquivos YAML online. Corrija problemas de recuo e detecte erros de sintaxe em arquivos de configuração.",
    h1Heading: "Formatador e Validador de Sintaxe YAML",
    shortIntro: "Garanta a indentação e a conformidade sintática dos seus manifestos YAML para contêineres e automações."
  },
  "zalgo-generator": {
    name: "Gerador de Texto Zalgo (Glitch)",
    description: "Crie textos corrompidos com diacríticos bizarros e efeito glitch (Zalgo Text) com ajuste de nível de intensidade.",
    seoTitle: "Gerador de Texto Zalgo Online - Texto Glitch e Bizarro",
    metaDescription: "Gere textos amaldiçoados Zalgo online. Adicione caracteres diacríticos assustadores e efeitos glitch para jogos e redes sociais.",
    h1Heading: "Gerador de Texto Corrompido Zalgo e Efeito Glitch",
    shortIntro: "Transforme palavras normais em textos assustadores e cheios de interferências Unicode para postagens e jogos."
  }
};

export const BATCH_2C_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "CSS Formatierer & Minifier",
    description: "Formatieren, bereinigen oder komprimieren Sie CSS-Code mit anpassbarer Einrückung, Selektor-Sortierung und Syntax-Korrektur.",
    seoTitle: "CSS Formatierer Online - CSS-Code Verschönern & Minifizieren",
    metaDescription: "CSS-Code online formatieren und verschönern. Passen Sie Einrückungen an, entfernen Sie Leerzeichen und optimieren Sie Stylesheets.",
    h1Heading: "CSS Formatierer und Code-Bereiniger",
    shortIntro: "Organisieren Sie Ihre Stylesheets mit sauberer Einrückung oder komprimieren Sie CSS auf minimale Dateigröße."
  },
  "epoch-converter": {
    name: "Unix Epoch Timestamp Konverter",
    description: "Konvertieren Sie Unix-Timestamps in lesbare Datumsangaben und umgekehrt mit Zeitzonenunterstützung und ISO 8601 Format.",
    seoTitle: "Unix Timestamp Konverter Online - Epoch Zeit in Datum Umwandeln",
    metaDescription: "Wandeln Sie Unix-Timestamps in lesbare Uhrzeiten um. Unterstützt Sekunden, Millisekunden und UTC-Zeitzonen in Echtzeit.",
    h1Heading: "Unix Timestamp und Epoch-Zeit Konverter",
    shortIntro: "Wandeln Sie kryptische Unix-Zeitstempel sekundenschnell in verständliche Datums- und Zeitangaben um."
  },
  "find-replace": {
    name: "Text Suchen und Ersetzen",
    description: "Finden und ersetzen Sie Wörter oder Textmuster massenhaft mit Unterstützung für reguläre Ausdrücke (RegEx).",
    seoTitle: "Text Suchen und Ersetzen Online - Massenersetzung mit RegEx",
    metaDescription: "Suchen und ersetzen Sie Text online. Ersetzen Sie Wörter, Zeichen oder RegEx-Muster mit Live-Trefferzähler.",
    h1Heading: "Werkzeug zum Suchen und Ersetzen von Text",
    shortIntro: "Ersetzen Sie Begriffe oder komplexe Textmuster in langen Texten schnell, präzise und zuverlässig."
  },
  "json-compare": {
    name: "JSON Vergleicher (Diff)",
    description: "Vergleichen Sie zwei JSON-Objekte nebeneinander und erkennen Sie hinzugefügte, entfernte oder geänderte Werte sofort.",
    seoTitle: "JSON Vergleicher Online - JSON-Dateien Vergleichen (Diff Tool)",
    metaDescription: "Zwei JSON-Dateien online vergleichen. Finden Sie semantische Unterschiede, geänderte Schlüssel und Datenabweichungen visuell hervorgehoben.",
    h1Heading: "Visuelles JSON Diff- und Vergleichswerkzeug",
    shortIntro: "Erkennen Sie strukturelle Abweichungen zwischen zwei JSON-Dateien in einer übersichtlichen Side-by-Side-Ansicht."
  },
  "jwt-generator": {
    name: "JWT Generator & Decoder",
    description: "Erstellen, signieren, decodieren und prüfen Sie JSON Web Tokens (JWT) mit Standardalgorithmen (HS256) und Claim-Bearbeitung.",
    seoTitle: "JWT Generator Online - JSON Web Tokens Erstellen & Decodieren",
    metaDescription: "JSON Web Tokens (JWT) online erstellen und signieren. Inspizieren Sie Header, Payload und Signatur für API-Tests.",
    h1Heading: "JSON Web Token (JWT) Generator und Tester",
    shortIntro: "Erstellen und analysieren Sie JWT-Tokens für die Entwicklung und Authentifizierungsprüfung moderner Schnittstellen."
  },
  "markdown-previewer": {
    name: "Markdown Live-Editor & Vorschau",
    description: "Schreiben und betrachten Sie Markdown-Code (GFM) in Echtzeit mit HTML-Rendering, Tabellen und Code-Highlighting.",
    seoTitle: "Markdown Editor Online mit Live-Vorschau - GFM & HTML Export",
    metaDescription: "Kostenloser Online Markdown Editor mit Live-Vorschau. Unterstützt GitHub Flavored Markdown, Tabellen und sofortigen Export.",
    h1Heading: "Echtzeit Markdown-Editor und Vorschau",
    shortIntro: "Verfassen Sie Texte in Markdown mit geteilter Live-Vorschau und vollständiger Unterstützung von Tabellen und Checklisten."
  },
  "regex-tester": {
    name: "Reguläre Ausdrücke (RegEx) Tester",
    description: "Testen, analysieren und validieren Sie reguläre Ausdrücke in Echtzeit mit visueller Treffer-Hervorhebung und Gruppenanzeige.",
    seoTitle: "RegEx Tester Online - Reguläre Ausdrücke Testen & Validieren",
    metaDescription: "Reguläre Ausdrücke online testen und prüfen. Visuelle Treffer-Hervorhebung, Erfassungsgruppen und Flag-Unterstützung (g, i, m).",
    h1Heading: "RegEx Tester und Debugger für reguläre Ausdrücke",
    shortIntro: "Prüfen Sie reguläre Ausdrücke direkt im Browser mit sofortiger farblicher Hervorhebung aller Texttreffer."
  },
  "reverse-text": {
    name: "Text & Wörter Umkehren",
    description: "Kehren Sie Texte, Buchstaben, Wortreihenfolgen oder ganze Zeilen mit einem Klick um – für Rätsel und Social Media.",
    seoTitle: "Text Rückwärts Schreiben Online - Buchstaben & Wörter Umkehren",
    metaDescription: "Text rückwärts schreiben online kostenlos. Drehen Sie Buchstaben, Wörter oder ganze Absätze sofort um.",
    h1Heading: "Text- und Buchstaben-Umkehrer",
    shortIntro: "Drehen Sie Sätze von hinten nach vorne um oder spiegeln Sie Textzeilen für kreative Formatierungen."
  },
  "text-line-counter": {
    name: "Textzeilen Zähler",
    description: "Zählen Sie Gesamtzahlen von Zeilen, Leerzeilen, gefüllten Zeilen, Absätzen und Zeichen in Texten und Programmcode.",
    seoTitle: "Zeilenzähler Online - Zeilen, Absätze & Zeichen Zählen",
    metaDescription: "Zählen Sie Zeilen in Texten oder Quellcode online. Zeigt Gesamtzahl, gefüllte Zeilen und Absatzanzahl sofort an.",
    h1Heading: "Zähler für Zeilen, Absätze und Wörter",
    shortIntro: "Ermitteln Sie die genaue Struktur Ihres Textes oder Codes mit übersichtlichen Zeilen- und Absatzstatistiken."
  },
  "text-to-binary": {
    name: "Text zu Binär Konverter",
    description: "Wandeln Sie Klartext in 8-Bit-Binärcode (0 und 1) um oder übersetzen Sie Binärcode zurück in lesbare Zeichen.",
    seoTitle: "Text in Binärcode Umwandeln Online - Binär Übersetzer",
    metaDescription: "Text in Binärcode umwandeln und Binärcode in Text übersetzen online. Präzise Kodierung im 8-Bit-ASCII-Standard.",
    h1Heading: "Text-zu-Binär und Binär-zu-Text Übersetzer",
    shortIntro: "Kodieren und dekodieren Sie Nachrichten zwischen herkömmlichem Text und Binärfolgen aus Nullen und Einsen."
  },
  "vcard-qr-generator": {
    name: "vCard QR-Code Generator",
    description: "Erstellen Sie QR-Codes für digitale Visitenkarten (vCard / MeCard): Name, Telefon, E-Mail und Adresse mit einem Scan speichern.",
    seoTitle: "vCard QR-Code Generator Online - Digitale Visitenkarte",
    metaDescription: "Erstellen Sie kostenlose vCard QR-Codes. Ermöglichen Sie es Kontakten, Ihre Kontaktdaten mit dem Smartphone zu speichern.",
    h1Heading: "QR-Code Generator für Visitenkarten (vCard)",
    shortIntro: "Erstellen Sie moderne Visitenkarten-QR-Codes, damit Partner Ihre Kontaktdaten mit einem Klick ins Adressbuch übernehmen."
  },
  "xml-formatter": {
    name: "XML Formatierer & Validierer",
    description: "Formatieren, rücken Sie ein und validieren Sie unübersichtlichen XML-Code mit Tag-Prüfung und Syntax-Hervorhebung.",
    seoTitle: "XML Formatierer Online - XML-Code Verschönern & Validieren",
    metaDescription: "Formatieren Sie XML-Dateien online. Saubere Einrückung, Syntaxvalidierung und verbesserte Lesbarkeit für Ihre Daten.",
    h1Heading: "XML Formatierer und Syntax-Validierer",
    shortIntro: "Bringen Sie unstrukturierte XML-Dateien in ein sauberes, hierarchisches Layout für schnelle Übersicht und Fehleranalyse."
  },
  "yaml-formatter": {
    name: "YAML Formatierer & Validierer",
    description: "Formatieren und prüfen Sie die Syntax von YAML-Dateien (Kubernetes, Docker Compose, CI/CD) direkt im Browser.",
    seoTitle: "YAML Formatierer Online - YAML Prüfen & Formatieren",
    metaDescription: "YAML-Dateien online formatieren und validieren. Korrigieren Sie Einrückungsfehler in Ihren Konfigurationsdateien.",
    h1Heading: "YAML Formatierer und Syntaxprüfer",
    shortIntro: "Überprüfen und bereinigen Sie YAML-Konfigurationsdateien für reibungslose Container- und Cloud-Deployments."
  },
  "zalgo-generator": {
    name: "Zalgo Text Generator (Glitch)",
    description: "Erzeugen Sie gruseligen Glitch-Text mit chaotischen diakritischen Zeichen (Zalgo Text) mit einstellbarer Verrücktheitsstufe.",
    seoTitle: "Zalgo Text Generator Online - Glitch & Creepy Schrift",
    metaDescription: "Zalgo Text online generieren. Verwandeln Sie normalen Text in unheimlichen Glitch-Text mit überlagernden Unicode-Zeichen.",
    h1Heading: "Zalgo Glitch-Text und Creepy Schrift Generator",
    shortIntro: "Verwandeln Sie normale Wörter in verzerrte, chaotische Unicode-Schriftzeichen mit individuellem Glitch-Effekt."
  }
};

export const BATCH_2C_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "Formateur et Minificateur CSS",
    description: "Embellissez, formatez ou compressez votre code CSS avec indentation réglable, nettoyage des sélecteurs et syntaxe propre.",
    seoTitle: "Formateur CSS en Ligne - Embellir et Minifier le Code CSS",
    metaDescription: "Formatez et nettoyez votre code CSS en ligne gratuitement. Ajustez l'indentation et optimisez vos feuilles de style rapidement.",
    h1Heading: "Formateur et Nettoyeur de Code CSS",
    shortIntro: "Structurez vos feuilles de style CSS avec une indentation lisible ou compressez-les pour la production."
  },
  "epoch-converter": {
    name: "Convertisseur Timestamp Unix / Epoch",
    description: "Convertissez des horodatages Unix en dates compréhensibles et inversement avec prise en charge des fuseaux horaires et de la norme ISO 8601.",
    seoTitle: "Convertisseur Unix Timestamp en Ligne - Date vers Epoch",
    metaDescription: "Convertissez des timestamps Unix Epoch en dates lisibles en temps réel. Supporte secondes, millisecondes et fuseau UTC.",
    h1Heading: "Convertisseur de Timestamp Unix et Temps Epoch",
    shortIntro: "Transformez des horodatages numériques Unix en dates claires et immédiatement compréhensibles."
  },
  "find-replace": {
    name: "Rechercher et Remplacer du Texte",
    description: "Trouvez et remplacez des termes ou motifs textuels en masse avec prise en charge des expressions régulières (RegEx).",
    seoTitle: "Rechercher et Remplacer du Texte en Ligne - Outil RegEx",
    metaDescription: "Recherchez et remplacez du texte en masse en ligne. Remplacez mots, caractères ou motifs RegEx avec compteur de correspondances.",
    h1Heading: "Outil de Recherche et Remplacement de Texte en Masse",
    shortIntro: "Remplacez des mots ou des motifs d'expressions régulières complexes dans de longs textes en un clin d'œil."
  },
  "json-compare": {
    name: "Comparateur de JSON (Diff)",
    description: "Comparez deux fichiers ou codes JSON côte à côte pour détecter visuellement les clés ajoutées, modifiées ou supprimées.",
    seoTitle: "Comparateur JSON en Ligne - Détecter les Différences JSON (Diff)",
    metaDescription: "Comparez deux codes JSON en ligne. Visualisez les différences de structure, les valeurs modifiées et les anomalies de données.",
    h1Heading: "Comparateur Visuel de Fichiers JSON (Diff)",
    shortIntro: "Identifiez les modifications de valeurs et de structure entre deux documents JSON grâce à une vue comparative scindée."
  },
  "jwt-generator": {
    name: "Générateur et Décodeur de JWT",
    description: "Générez, signez, décodez et inspectez des jetons web JSON (JWT) avec des algorithmes standards (HS256) et édition des claims.",
    seoTitle: "Générateur JWT en Ligne - Créer et Décoder des JSON Web Tokens",
    metaDescription: "Générez et signez des JSON Web Tokens (JWT) en ligne. Inspectez le header, le payload et la signature pour vos tests d'API.",
    h1Heading: "Générateur et Testeur de JSON Web Tokens (JWT)",
    shortIntro: "Créez et déboguez des jetons JWT avec en-têtes et charges utiles personnalisées pour vos tests d'authentification."
  },
  "markdown-previewer": {
    name: "Éditeur Markdown avec Aperçu en Direct",
    description: "Rédigez et visualisez du code Markdown (GFM) en temps réel avec rendu HTML, prise en charge des tableaux et coloration syntaxique.",
    seoTitle: "Éditeur Markdown en Ligne en Direct - Prévisualisation & HTML",
    metaDescription: "Éditeur Markdown gratuit en ligne avec rendu en temps réel. Supporte GitHub Flavored Markdown, tableaux et export HTML instantané.",
    h1Heading: "Éditeur et Prévisualisateur Markdown en Direct",
    shortIntro: "Rédigez vos textes en Markdown avec affichage scindé en direct et prise en charge complète des spécifications GitHub."
  },
  "regex-tester": {
    name: "Testeur d'Expressions Régulières (RegEx)",
    description: "Testez, analysez et validez des motifs RegEx en temps réel avec mise en valeur visuelle des correspondances et groupes de capture.",
    seoTitle: "Testeur RegEx en Ligne - Tester et Valider Expressions Régulières",
    metaDescription: "Testez et vérifiez vos expressions régulières (RegEx) en ligne. Surlignage visuel, groupes de capture et modificateurs (g, i, m).",
    h1Heading: "Testeur et Débogueur d'Expressions Régulières (RegEx)",
    shortIntro: "Vérifiez vos motifs RegEx directement dans votre navigateur avec identification instantanée des correspondances."
  },
  "reverse-text": {
    name: "Inverser Texte et Mots",
    description: "Inversez le sens des lettres, des mots ou des lignes de texte entières en un clic pour jeux, énigmes et réseaux sociaux.",
    seoTitle: "Inverser du Texte en Ligne - Écrire à l'Envers",
    metaDescription: "Inversez du texte en ligne gratuitement. Écrivez des mots à l'envers ou inversez l'ordre des phrases instantanément.",
    h1Heading: "Inverseur de Texte, Lettres et Phrases",
    shortIntro: "Basculez n'importe quelle phrase de droite à gauche ou inversez l'ordre des mots automatiquement."
  },
  "text-line-counter": {
    name: "Compteur de Lignes de Texte",
    description: "Comptez le nombre total de lignes, lignes vides, lignes non vides, paragraphes et caractères dans vos textes ou morceaux de code.",
    seoTitle: "Compteur de Lignes de Texte en Ligne - Compter Lignes et Paragraphes",
    metaDescription: "Comptez les lignes de votre texte ou code en ligne. Affiche le total de lignes, lignes pleines et paragraphes en direct.",
    h1Heading: "Compteur de Lignes, Paragraphes et Caractères",
    shortIntro: "Analysez la composition de vos documents textuels ou codes sources avec des statistiques détaillées de lignes."
  },
  "text-to-binary": {
    name: "Convertisseur Texte en Binaire",
    description: "Convertissez du texte lisible en code binaire 8 bits (0 et 1) ou traduisez du code binaire en caractères alphabétiques ASCII / UTF-8.",
    seoTitle: "Convertisseur Texte en Binaire en Ligne - Traducteur Binaire",
    metaDescription: "Convertissez du texte en binaire et du binaire en texte en ligne gratuitement. Traduction précise en binaire 8 bits ASCII.",
    h1Heading: "Traducteur de Texte en Binaire et Binaire en Texte",
    shortIntro: "Codez et décodez vos messages entre alphabet classique et chaînes binaires de zéros et de uns."
  },
  "vcard-qr-generator": {
    name: "Générateur de QR Code vCard (Contact)",
    description: "Créez des codes QR de cartes de contact (vCard / MeCard) : nom, téléphone, email et adresse à enregistrer d'un simple scan.",
    seoTitle: "Générateur QR Code vCard en Ligne - Carte de Visite Virtuelle",
    metaDescription: "Générez des QR codes vCard gratuits. Permettez à vos contacts d'enregistrer votre numéro et adresse email sur leur smartphone.",
    h1Heading: "Générateur de QR Code pour Cartes de Visite (vCard)",
    shortIntro: "Créez des QR codes de contact pour permettre à vos interlocuteurs d'enregistrer vos coordonnées en un seul scan."
  },
  "xml-formatter": {
    name: "Formateur et Validateur XML",
    description: "Formatez, indentez et validez des documents XML condensés ou désordonnés avec vérification de la fermeture des balises.",
    seoTitle: "Formateur XML en Ligne - Embellir et Valider du Code XML",
    metaDescription: "Formatez et organisez vos fichiers XML en ligne. Indentation propre, validation de la structure des balises et lisibilité accrue.",
    h1Heading: "Formateur et Validateur de Code XML",
    shortIntro: "Restructurez vos documents XML avec une indentation claire et une hiérarchie visuelle fluide."
  },
  "yaml-formatter": {
    name: "Formateur et Validateur YAML",
    description: "Formatez et vérifiez la syntaxe de vos fichiers de configuration YAML (Kubernetes, Docker Compose, CI/CD) dans le navigateur.",
    seoTitle: "Formateur YAML en Ligne - Valider et Structurer Fichiers YAML",
    metaDescription: "Formatez et validez vos fichiers YAML en ligne. Corrigez les erreurs d'indentation dans vos fichiers de configuration cloud.",
    h1Heading: "Formateur et Validateur de Syntaxe YAML",
    shortIntro: "Assurez la conformité syntaxique et l'alignement strict de vos fichiers YAML pour vos déploiements."
  },
  "zalgo-generator": {
    name: "Générateur de Texte Zalgo (Glitch)",
    description: "Créez des textes corrompus avec des signes diacritiques chaotiques et un effet glitch (Zalgo) avec intensité ajustable.",
    seoTitle: "Générateur de Texte Zalgo en Ligne - Écriture Glitch et Maudite",
    metaDescription: "Générez du texte Zalgo corrompu en ligne. Ajoutez des caractères diacritiques étranges et des effets glitch pour les réseaux sociaux.",
    h1Heading: "Générateur de Texte Zalgo et Effet Glitch",
    shortIntro: "Transformez vos textes ordinaires en typographies déstructurées et mystérieuses avec des caractères Unicode superposés."
  }
};
