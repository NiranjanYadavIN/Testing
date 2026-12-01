import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// SPANISH (ES) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "Convertidor de CSV a JSON",
    description: "Convierte archivos y tablas CSV a formato JSON limpio y estructurado de forma instantánea.",
    seoTitle: "Convertidor de CSV a JSON Online - Rápido, Seguro y Gratis",
    metaDescription: "Transforma datos CSV delimitados por comas o tabulaciones a JSON estructurado y listo para usar en tu código. Conversión en el navegador 100% segura.",
    h1Heading: "Convertidor de CSV a JSON Online",
    shortIntro: "Pega tus datos CSV o carga un archivo para transformarlo al instante en objetos o matrices JSON limpios y formateados.",
    features: ["Detección automática de encabezados y delimitadores", "Salida en formato array de objetos o matriz 2D", "Procesamiento 100% local en tu navegador", "Copia o descarga JSON con un solo clic"],
    howToUseSteps: ["Pega tu texto CSV o sube un archivo .csv", "Configura las opciones de parseo (delimitador, tipos de datos)", "Visualiza el resultado JSON formateado", "Copia el resultado o descarga el archivo .json"]
  },
  "json-to-csv": {
    name: "Convertidor de JSON a CSV",
    description: "Convierte matrices y objetos JSON a archivos tabulares CSV compatibles con Excel.",
    seoTitle: "Convertidor de JSON a CSV Online - Exporta a Excel y Hojas de Cálculo",
    metaDescription: "Convierte fácilmente matrices y estructuras JSON a tablas CSV listas para abrir en Microsoft Excel o Google Sheets. Rápido y privado.",
    h1Heading: "Convertidor de JSON a CSV Online",
    shortIntro: "Transforma estructuras de datos JSON complejas en archivos CSV estándar listos para hojas de cálculo y análisis de datos.",
    features: ["Aplanamiento de objetos anidados", "Delimitadores personalizables (coma, punto y coma, tabulador)", "Soporte para grandes volúmenes de datos", "Exportación directa a archivo CSV"],
    howToUseSteps: ["Pega tu código JSON en el editor", "Ajusta las opciones de columnas y separadores", "Revisa la tabla generada en tiempo real", "Descarga tu archivo CSV listo para Excel"]
  },
  "csv-column-extractor": {
    name: "Extractor de Columnas CSV",
    description: "Filtra, extrae y reordena columnas específicas de archivos CSV con total facilidad.",
    seoTitle: "Extractor de Columnas CSV Online - Filtra y Reorganiza Tablas",
    metaDescription: "Selecciona y extrae únicamente las columnas necesarias de tus archivos CSV grandes sin necesidad de software pesado. Rápido y en el navegador.",
    h1Heading: "Extractor de Columnas CSV",
    shortIntro: "Aísla y descarga solo las columnas de datos que necesitas de cualquier archivo o tabla CSV con unos pocos clics.",
    features: ["Selección visual de columnas con casillas de verificación", "Reordenación intuitiva de columnas", "Previsualización instantánea de filas resultantes", "Exportación rápida a CSV limpio"],
    howToUseSteps: ["Carga o pega tus datos CSV completos", "Marca las columnas que deseas conservar", "Reordena las columnas si es necesario", "Descarga el nuevo CSV filtrado"]
  },
  "json-to-excel-converter": {
    name: "Convertidor de JSON a Excel",
    description: "Convierte datos JSON a hojas de cálculo de Excel (.xlsx o .csv) con formato profesional.",
    seoTitle: "Convertidor de JSON a Excel Online - Genera Hojas de Cálculo XLSX",
    metaDescription: "Convierte registros y APIs JSON a hojas de cálculo de Excel formateadas al instante. Sin enviar datos a servidores externos.",
    h1Heading: "Convertidor de JSON a Excel Online",
    shortIntro: "Exporta tus respuestas de API o colecciones de objetos JSON directamente a hojas de cálculo formateadas listas para análisis empresarial.",
    features: ["Generación de encabezados automáticos", "Compatibilidad nativa con Microsoft Excel y LibreOffice", "Procesamiento seguro en el cliente", "Soporte para estructuras jerárquicas"],
    howToUseSteps: ["Pega tu matriz de datos JSON", "Verifica la vista previa tabular", "Haz clic en Convertir a Excel", "Guarda el archivo generado en tu equipo"]
  },
  "curl-to-fetch-converter": {
    name: "Convertidor de cURL a Fetch",
    description: "Convierte comandos cURL de terminal a código JavaScript Fetch limpio y moderno.",
    seoTitle: "Convertidor de cURL a Fetch (JavaScript) Online - Generador de Código",
    metaDescription: "Convierte comandos cURL a sintaxis JavaScript fetch(), async/await o Axios al instante. Ideal para desarrolladores web y frontend.",
    h1Heading: "Convertidor de cURL a JavaScript Fetch",
    shortIntro: "Pega cualquier comando cURL complejo y obtén inmediatamente el snippet de código fetch de JavaScript listo para copiar en tu proyecto.",
    features: ["Soporte para headers, cookies, métodos POST/PUT y JSON payload", "Sintaxis moderna con async/await", "Opción para generar código Axios", "Copia instantánea al portapapeles"],
    howToUseSteps: ["Copia el comando cURL desde tu terminal o DevTools", "Pégalo en el editor de entrada", "Revisa el código JavaScript Fetch generado", "Copia el snippet directamente a tu código base"]
  },
  "color-contrast-checker": {
    name: "Verificador de Contraste de Color",
    description: "Evalúa la relación de contraste entre texto y fondo según las normas de accesibilidad WCAG 2.1 (AA / AAA).",
    seoTitle: "Verificador de Contraste de Color WCAG Online - Accesibilidad Web",
    metaDescription: "Calcula la relación de contraste de color y verifica el cumplimiento de estándares WCAG AA y AAA para texto normal y grande. Herramienta esencial de diseño UX.",
    h1Heading: "Verificador de Contraste de Color (WCAG)",
    shortIntro: "Asegura que tu diseño web sea accesible para todos los usuarios comprobando la legibilidad de colores frente a las directrices oficiales WCAG.",
    features: ["Cálculo de ratio de contraste en tiempo real (ej. 4.5:1, 7:1)", "Indicadores claros de aprobación WCAG AA y AAA", "Selector de color con soporte HEX, RGB y HSL", "Previsualizaciones de texto en tamaño regular y grande"],
    howToUseSteps: ["Selecciona o escribe el color del texto", "Selecciona el color del fondo", "Comprueba el ratio de contraste obtenido y los sellos de aprobación", "Ajusta los tonos hasta alcanzar el nivel deseado de accesibilidad"]
  },
  "color-palette-generator": {
    name: "Generador de Paletas de Colores",
    description: "Crea esquemas de colores armoniosos (análogos, complementarios, triádicos) con códigos HEX y RGB.",
    seoTitle: "Generador de Paletas de Colores Online - Diseña Esquemas Armoniosos",
    metaDescription: "Genera paletas de color equilibradas para diseño web, marcas e interfaces de usuario. Exporta combinaciones en HEX, RGB y CSS.",
    h1Heading: "Generador de Paletas de Colores",
    shortIntro: "Explora y genera combinaciones cromáticas profesionales para tus proyectos digitales con reglas matemáticas de armonía de color.",
    features: ["Modos armónicos: complementario, análogo, triádico y monocromático", "Ajuste de luminosidad y saturación", "Exportación de variables CSS y paleta en código", "Bloqueo de tonos favoritos"],
    howToUseSteps: ["Elige un color base o genera una paleta aleatoria", "Selecciona la regla de armonía de color preferida", "Ajusta los matices según tu estilo de diseño", "Copia los códigos HEX o las variables CSS"]
  },
  "opengraph-preview": {
    name: "Previsualizador de Open Graph",
    description: "Prueba y visualiza cómo se verán tus enlaces en Facebook, Twitter / X, LinkedIn y WhatsApp.",
    seoTitle: "Previsualizador de Open Graph y Tarjetas Sociales Online - Debugger SEO",
    metaDescription: "Comprueba cómo se comparten tus URLs en redes sociales. Visualiza etiquetas og:title, og:image y og:description en tiempo real.",
    h1Heading: "Previsualizador y Depurador de Open Graph",
    shortIntro: "Optimiza la presencia de tu sitio web en redes sociales simulando la vista previa de tarjetas enriquecidas antes de publicar.",
    features: ["Vistas previas fieles para Facebook, X/Twitter y LinkedIn", "Validación de tamaños y proporciones de imagen Open Graph", "Detección de etiquetas meta faltantes", "Generador de etiquetas HTML optimizadas"],
    howToUseSteps: ["Ingresa la URL de tu página o edita los campos manualmente", "Revisa la previsualización en cada plataforma social", "Corrige cualquier texto truncado o imagen mal proporcionada", "Copia las metaetiquetas perfeccionadas a tu sitio web"]
  }
};

// ==========================================
// PORTUGUESE (PT) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "Conversor de CSV para JSON",
    description: "Converta arquivos e tabelas CSV para o formato JSON estruturado e limpo instantaneamente.",
    seoTitle: "Conversor de CSV para JSON Online - Rápido, Seguro e Grátis",
    metaDescription: "Transforme dados CSV delimitados por vírgulas ou tabulações em JSON estruturado pronto para usar em suas aplicações. 100% no navegador.",
    h1Heading: "Conversor de CSV para JSON Online",
    shortIntro: "Cole seus dados CSV ou carregue um arquivo para transformá-lo imediatamente em objetos ou arrays JSON formatados.",
    features: ["Detecção automática de cabeçalhos e separadores", "Saída em formato array de objetos ou matriz 2D", "Processamento 100% local no seu navegador", "Cópia ou download de JSON com um clique"],
    howToUseSteps: ["Cole o texto CSV ou carregue um arquivo .csv", "Configure as opções de conversão (delimitador, tipos de dados)", "Visualize o resultado JSON formatado", "Copie o resultado ou baixe o arquivo .json"]
  },
  "json-to-csv": {
    name: "Conversor de JSON para CSV",
    description: "Converta arrays e objetos JSON em tabelas CSV compatíveis com Excel e planilhas.",
    seoTitle: "Conversor de JSON para CSV Online - Exporte para Excel e Planilhas",
    metaDescription: "Converta facilmente arrays e estruturas JSON em tabelas CSV prontas para abrir no Microsoft Excel ou Google Planilhas.",
    h1Heading: "Conversor de JSON para CSV Online",
    shortIntro: "Transforme dados JSON complexos em arquivos CSV padrão prontos para análise em planilhas.",
    features: ["Aplainamento de objetos aninhados", "Delimitadores personalizáveis (vírgula, ponto e vírgula, tabulação)", "Suporte a grandes volumes de dados", "Exportação direta para arquivo CSV"],
    howToUseSteps: ["Cole seu código JSON no editor", "Ajuste as opções de colunas e delimitadores", "Confira a tabela gerada em tempo real", "Baixe seu arquivo CSV pronto para o Excel"]
  },
  "csv-column-extractor": {
    name: "Extrator de Colunas CSV",
    description: "Filtre, extraia e reordene colunas específicas de arquivos CSV com total simplicidade.",
    seoTitle: "Extrator de Colunas CSV Online - Filtre e Reorganize Tabelas",
    metaDescription: "Selecione e extraia apenas as colunas necessárias de seus arquivos CSV sem precisar de programas pesados. Rápido e privado.",
    h1Heading: "Extrator de Colunas CSV",
    shortIntro: "Isole e baixe apenas as colunas de dados de que você precisa de qualquer arquivo CSV com poucos cliques.",
    features: ["Seleção visual de colunas com caixas de seleção", "Reordenação intuitiva de colunas", "Pré-visualização instantânea das linhas", "Exportação rápida para um novo CSV limpo"],
    howToUseSteps: ["Carregue ou cole seus dados CSV completos", "Marque as colunas que deseja manter", "Reordene as colunas conforme necessário", "Baixe o novo arquivo CSV filtrado"]
  },
  "json-to-excel-converter": {
    name: "Conversor de JSON para Excel",
    description: "Converta dados JSON em planilhas do Excel (.xlsx ou .csv) com formatação profissional.",
    seoTitle: "Conversor de JSON para Excel Online - Crie Planilhas XLSX",
    metaDescription: "Converta coleções de objetos e retornos de API JSON em planilhas Excel formatadas instantaneamente. Seguro e direto no navegador.",
    h1Heading: "Conversor de JSON para Excel Online",
    shortIntro: "Exporte respostas de API ou dados JSON diretamente para planilhas formatadas prontas para relatórios empresariais.",
    features: ["Geração automática de cabeçalhos de coluna", "Compatibilidade nativa com Excel e Google Planilhas", "Processamento seguro sem envio a servidores", "Suporte a estruturas hierárquicas"],
    howToUseSteps: ["Cole sua matriz de dados JSON", "Confira a pré-visualização tabular", "Clique em Converter para Excel", "Baixe o arquivo gerado em seu computador"]
  },
  "curl-to-fetch-converter": {
    name: "Conversor de cURL para Fetch",
    description: "Converta comandos cURL do terminal para código JavaScript Fetch moderno e limpo.",
    seoTitle: "Conversor de cURL para Fetch (JavaScript) Online - Gerador de Código",
    metaDescription: "Transforme comandos cURL em código JavaScript fetch(), async/await ou Axios instantaneamente. Ideal para desenvolvedores web.",
    h1Heading: "Conversor de cURL para JavaScript Fetch",
    shortIntro: "Cole qualquer comando cURL e obtenha imediatamente o código JavaScript fetch pronto para colar no seu projeto.",
    features: ["Suporte a headers, cookies, métodos HTTP e payloads JSON", "Sintaxe moderna com async/await", "Opção para gerar código Axios", "Cópia rápida para a área de transferência"],
    howToUseSteps: ["Copie o comando cURL do terminal ou DevTools", "Cole no campo de entrada", "Veja o código Fetch gerado em tempo real", "Copie o código diretamente para seu projeto"]
  },
  "color-contrast-checker": {
    name: "Verificador de Contraste de Cores",
    description: "Avalie a taxa de contraste entre texto e fundo conforme as diretrizes de acessibilidade WCAG 2.1 (AA / AAA).",
    seoTitle: "Verificador de Contraste de Cores WCAG Online - Acessibilidade Web",
    metaDescription: "Calcule a taxa de contraste de cores e verifique a conformidade com as normas WCAG AA e AAA para design web inclusivo e acessível.",
    h1Heading: "Verificador de Contraste de Cores (WCAG)",
    shortIntro: "Garanta que suas interfaces sejam legíveis e acessíveis para todos os usuários validando o contraste de cores segundo as normas WCAG.",
    features: ["Cálculo de taxa de contraste em tempo real (ex: 4.5:1, 7:1)", "Indicadores claros de conformidade AA e AAA", "Seletores com suporte a HEX, RGB e HSL", "Pré-visualizações com textos em tamanhos variados"],
    howToUseSteps: ["Escolha a cor do texto", "Escolha a cor do fundo", "Verifique o índice de contraste e os selos de aprovação", "Ajuste os tons até atingir o nível desejado de acessibilidade"]
  },
  "color-palette-generator": {
    name: "Gerador de Paleta de Cores",
    description: "Crie esquemas de cores harmoniosos (análogos, complementares, triádicos) com códigos HEX e RGB.",
    seoTitle: "Gerador de Paletas de Cores Online - Crie Esquemas de Cores Perfeitos",
    metaDescription: "Gere paletas de cores profissionais e harmônicas para design de interfaces, branding e sites. Exporte em HEX, RGB e CSS.",
    h1Heading: "Gerador de Paletas de Cores",
    shortIntro: "Descubra e crie paletas de cores atraentes e equilibradas para seus projetos usando regras consagradas da teoria das cores.",
    features: ["Harmonias: complementares, análogas, triádicas e monocromáticas", "Ajuste fino de saturação e brilho", "Exportação para variáveis CSS e códigos HEX", "Fixação de tons favoritos"],
    howToUseSteps: ["Escolha uma cor base ou gere uma combinação aleatória", "Selecione o tipo de harmonia desejada", "Refine as cores conforme o estilo do seu projeto", "Copie os códigos HEX ou as variáveis CSS"]
  },
  "opengraph-preview": {
    name: "Pré-visualizador de Open Graph",
    description: "Teste e visualize como seus links aparecem no Facebook, Twitter / X, LinkedIn e WhatsApp.",
    seoTitle: "Pré-visualizador de Open Graph Online - Teste Cards Sociais e SEO",
    metaDescription: "Veja como suas páginas são compartilhadas nas redes sociais. Depure tags og:title, og:image e og:description em tempo real.",
    h1Heading: "Pré-visualizador e Depurador de Open Graph",
    shortIntro: "Otimize o visual dos seus links nas redes sociais simulando cards de compartilhamento antes de publicar seu conteúdo.",
    features: ["Pré-visualizações fiéis para Facebook, X/Twitter e LinkedIn", "Validação de proporções e dimensões da imagem de destaque", "Identificação de meta tags ausentes", "Gerador de tags HTML prontas para colar"],
    howToUseSteps: ["Digite a URL da página ou preencha os dados manualmente", "Confira a exibição nas diferentes plataformas sociais", "Ajuste títulos e imagens para maximizar os cliques", "Copie as meta tags ajustadas para o código do seu site"]
  }
};

// ==========================================
// GERMAN (DE) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "CSV zu JSON Konverter",
    description: "Konvertieren Sie CSV-Dateien und -Tabellen sofort in sauberes, strukturiertes JSON-Format.",
    seoTitle: "CSV zu JSON Konverter Online - Schnell, Sicher & Kostenlos",
    metaDescription: "Wandeln Sie kommagetrennte oder tabulatorgetrennte CSV-Daten direkt im Browser in strukturiertes JSON um. 100 % clientseitig und privat.",
    h1Heading: "CSV zu JSON Konverter Online",
    shortIntro: "Fügen Sie Ihre CSV-Daten ein oder laden Sie eine Datei hoch, um blitzschnell formatierte JSON-Objekte oder -Arrays zu erstellen.",
    features: ["Automatische Erkennung von Kopfzeilen und Trennzeichen", "Ausgabe als Objekt-Array oder 2D-Matrix", "100 % lokale Verarbeitung im Browser", "JSON mit einem Klick kopieren oder herunterladen"],
    howToUseSteps: ["CSV-Text einfügen oder .csv-Datei hochladen", "Parsing-Optionen anpassen (Trennzeichen, Datentypen)", "Formatiertes JSON-Ergebnis in Echtzeit prüfen", "JSON-Ergebnis kopieren oder als Datei speichern"]
  },
  "json-to-csv": {
    name: "JSON zu CSV Konverter",
    description: "Wandeln Sie JSON-Arrays und -Objekte in Excel-kompatible tabellarische CSV-Dateien um.",
    seoTitle: "JSON zu CSV Konverter Online - Export nach Excel & Tabellen",
    metaDescription: "Konvertieren Sie JSON-Datenstrukturen einfach in CSV-Tabellen für Microsoft Excel und Google Tabellen. Schnell, privat und unkompliziert.",
    h1Heading: "JSON zu CSV Konverter Online",
    shortIntro: "Verwandeln Sie JSON-Datenstrukturen in saubere CSV-Dateien für Tabellenkalkulationen und Datenanalysen.",
    features: ["Automatisches Glätten verschachtelter Objekte", "Anpassbare Trennzeichen (Komma, Semikolon, Tab)", "Ideal für große Datenmengen", "Direkter CSV-Dateidownload"],
    howToUseSteps: ["JSON-Code in den Editor einfügen", "Spalten- und Trennzeichen-Optionen festlegen", "Generierte Tabelle in der Vorschau prüfen", "CSV-Datei für Excel herunterladen"]
  },
  "csv-column-extractor": {
    name: "CSV-Spalten-Extraktor",
    description: "Filtern, extrahieren und sortieren Sie bestimmte Spalten aus CSV-Dateien mühelos.",
    seoTitle: "CSV-Spalten-Extraktor Online - Tabellen filtern & reorganisieren",
    metaDescription: "Extrahieren Sie genau die benötigten Spalten aus großen CSV-Dateien ohne zusätzliche Software. Schnell und sicher im Webbrowser.",
    h1Heading: "CSV-Spalten-Extraktor",
    shortIntro: "Isolieren und exportieren Sie nur die relevanten Spalten aus beliebigen CSV-Tabellen mit wenigen Klicks.",
    features: ["Visuelle Spaltenauswahl per Checkbox", "Intuitive Neuanordnung von Spalten", "Sofortige Zeilenvorschau", "Schneller Export in eine neue CSV-Datei"],
    howToUseSteps: ["Vollständige CSV-Daten hochladen oder einfügen", "Gewünschte Spalten auswählen", "Reihenfolge bei Bedarf anpassen", "Gefilterte CSV-Datei herunterladen"]
  },
  "json-to-excel-converter": {
    name: "JSON zu Excel Konverter",
    description: "Konvertieren Sie JSON-Daten in professionell formatierte Excel-Dateien (.xlsx oder .csv).",
    seoTitle: "JSON zu Excel Konverter Online - XLSX Tabellenkalkulation erstellen",
    metaDescription: "Wandeln Sie JSON-Objekte und API-Antworten direkt in formatierte Excel-Dateien um. Keine Serverübertragung, absolute Datensicherheit.",
    h1Heading: "JSON zu Excel Konverter Online",
    shortIntro: "Exportieren Sie API-Ergebnisse oder JSON-Arrays direkt in übersichtliche Tabellen für Business-Reports und Analysen.",
    features: ["Automatische Spaltenüberschriften", "Vollständig kompatibel mit Microsoft Excel und Google Sheets", "Sichere clientseitige Generierung", "Unterstützung hierarchischer Daten"],
    howToUseSteps: ["JSON-Datenarray einfügen", "Tabellarische Vorschau prüfen", "Auf 'In Excel umwandeln' klicken", "Generierte Arbeitsmappe speichern"]
  },
  "curl-to-fetch-converter": {
    name: "cURL zu Fetch Konverter",
    description: "Wandeln Sie Terminal-cURL-Befehle in modernen, sauberen JavaScript Fetch-Code um.",
    seoTitle: "cURL zu Fetch (JavaScript) Konverter Online - Code Generator",
    metaDescription: "Konvertieren Sie cURL-Befehle sofort in JavaScript fetch(), async/await oder Axios-Code. Unverzichtbar für Webentwickler.",
    h1Heading: "cURL zu JavaScript Fetch Konverter",
    shortIntro: "Fügen Sie einen beliebigen cURL-Befehl ein und erhalten Sie sofort den passenden JavaScript-Fetch-Code für Ihr Projekt.",
    features: ["Unterstützung für Header, Cookies, POST/PUT und JSON-Bodies", "Moderne Syntax mit async/await", "Axios-Code-Option verfügbar", "Schnelles Kopieren mit einem Klick"],
    howToUseSteps: ["cURL-Befehl aus Terminal oder Browser-DevTools kopieren", "In das Eingabefeld einfügen", "Generierten JavaScript Fetch-Code prüfen", "Code-Snippet in Ihr Projekt übernehmen"]
  },
  "color-contrast-checker": {
    name: "Farbkontrast-Prüfer",
    description: "Überprüfen Sie das Kontrastverhältnis zwischen Text und Hintergrund nach WCAG 2.1 Richtlinien (AA / AAA).",
    seoTitle: "WCAG Farbkontrast-Prüfer Online - Barrierefreies Webdesign",
    metaDescription: "Testen Sie Farbkontraste für barrierefreies Design nach WCAG AA & AAA Standards. Wichtiges Werkzeug für UI/UX-Designer und Frontend-Entwickler.",
    h1Heading: "Farbkontrast-Prüfer (WCAG)",
    shortIntro: "Stellen Sie sicher, dass Ihre Benutzeroberflächen für alle Menschen optimal lesbar und barrierefrei gemäß den offiziellen WCAG-Kriterien sind.",
    features: ["Echtzeit-Kontrastverhältnis-Berechnung (z. B. 4.5:1, 7:1)", "Klare Erfolgsindikatoren für AA und AAA", "Farbwähler mit HEX-, RGB- und HSL-Unterstützung", "Textvorschau für normale und große Schriftgrößen"],
    howToUseSteps: ["Textfarbe auswählen oder HEX-Code eingeben", "Hintergrundfarbe festlegen", "Kontrastverhältnis und WCAG-Ergebnis ablesen", "Farben bei Bedarf anpassen, um die Kriterien zu erfüllen"]
  },
  "color-palette-generator": {
    name: "Farbpaletten-Generator",
    description: "Erstellen Sie harmonische Farbschemata (komplementär, analog, triadisch) mit HEX- und RGB-Werten.",
    seoTitle: "Farbpaletten-Generator Online - Harmonische Farbschemata erstellen",
    metaDescription: "Generieren Sie ästhetische und ausgewogene Farbpaletten für Websites, Apps und Branding. Export als HEX, RGB und CSS-Variablen.",
    h1Heading: "Farbpaletten-Generator",
    shortIntro: "Entdecken und erstellen Sie professionelle Farbkombinationen für Ihre digitalen Designs basierend auf den Gesetzen der Farbenlehre.",
    features: ["Farbharmonien: Komplementär, Analog, Triadisch und Monochrom", "Feinabstimmung von Helligkeit und Sättigung", "Export in CSS-Variablen und HEX-Codes", "Farbtöne sperren und gezielt variieren"],
    howToUseSteps: ["Basisfarbe wählen oder Zufallspalette generieren", "Gewünschtes Harmonieschema auswählen", "Nuancen an Ihr Designkonzept anpassen", "HEX-Werte oder CSS-Code kopieren"]
  },
  "opengraph-preview": {
    name: "Open Graph Vorschau",
    description: "Testen und visualisieren Sie, wie Ihre Links auf Facebook, Twitter / X, LinkedIn und WhatsApp erscheinen.",
    seoTitle: "Open Graph Vorschau & Social Card Debugger Online - SEO Tool",
    metaDescription: "Prüfen Sie die Social-Media-Vorschau Ihrer Webseiten. Optimieren Sie og:title, og:image und og:description für maximale Klickraten.",
    h1Heading: "Open Graph Vorschau & Debugger",
    shortIntro: "Optimieren Sie Ihre Social-Media-Präsenz, indem Sie Social-Share-Cards vor der Veröffentlichung realistisch simulieren und prüfen.",
    features: ["Präzise Kartenvorschau für Facebook, X/Twitter und LinkedIn", "Validierung der Bildabmessungen für og:image", "Erkennung fehlender Meta-Tags", "HTML-Tag-Generator zum direkten Einfügen"],
    howToUseSteps: ["Webseiten-URL eingeben oder Metadaten manuell anpassen", "Vorschau in verschiedenen Social-Media-Ansichten prüfen", "Titel und Bilder optimieren", "Generierte Meta-Tags in Ihre Website einbauen"]
  }
};

// ==========================================
// FRENCH (FR) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "Convertisseur CSV en JSON",
    description: "Convertissez instantanément des fichiers et tableaux CSV au format JSON propre et structuré.",
    seoTitle: "Convertisseur CSV en JSON Gratuit en Ligne - Rapide et Sécurisé",
    metaDescription: "Transformez vos données CSV séparées par des virgules ou tabulations en JSON structuré prêt pour vos applications. 100% dans le navigateur.",
    h1Heading: "Convertisseur CSV en JSON en Ligne",
    shortIntro: "Collez votre texte CSV ou chargez un fichier pour obtenir instantanément des objets ou tableaux JSON parfaitement formatés.",
    features: ["Détection automatique des en-têtes et des séparateurs", "Sortie en tableau d'objets ou matrice 2D", "Traitement 100% local dans votre navigateur", "Copie ou téléchargement du JSON en un clic"],
    howToUseSteps: ["Collez vos données CSV ou importez un fichier .csv", "Ajustez les options de conversion (délimiteur, types de données)", "Visualisez le résultat JSON structuré", "Copiez le résultat ou téléchargez le fichier .json"]
  },
  "json-to-csv": {
    name: "Convertisseur JSON en CSV",
    description: "Convertissez des tableaux et objets JSON en fichiers CSV tabulaires compatibles Excel.",
    seoTitle: "Convertisseur JSON en CSV en Ligne - Exportez vers Excel et Tableurs",
    metaDescription: "Convertissez facilement vos structures de données JSON en fichiers CSV prêts à être ouverts dans Microsoft Excel ou Google Sheets.",
    h1Heading: "Convertisseur JSON en CSV en Ligne",
    shortIntro: "Transformez des données JSON complexes en fichiers CSV tabulaires prêts pour l'analyse de données et les feuilles de calcul.",
    features: ["Aplatissement automatique des objets imbriqués", "Séparateurs personnalisables (virgule, point-virgule, tabulation)", "Support pour les gros volumes de données", "Export direct en fichier CSV"],
    howToUseSteps: ["Collez votre code JSON dans l'éditeur", "Configurez les colonnes et séparateurs souhaités", "Vérifiez le tableau généré en temps réel", "Téléchargez votre fichier CSV prêt pour Excel"]
  },
  "csv-column-extractor": {
    name: "Extracteur de Colonnes CSV",
    description: "Filtrez, extrayez et réorganisez facilement des colonnes spécifiques de vos fichiers CSV.",
    seoTitle: "Extracteur de Colonnes CSV en Ligne - Filtrez et Réorganisez vos Données",
    metaDescription: "Sélectionnez et extrayez uniquement les colonnes utiles de vos fichiers CSV volumineux sans installer de logiciel lourd.",
    h1Heading: "Extracteur de Colonnes CSV",
    shortIntro: "Isolez et téléchargez uniquement les colonnes dont vous avez besoin à partir de n'importe quel fichier CSV en quelques clics.",
    features: ["Sélection visuelle des colonnes par cases à cocher", "Réorganisation intuitive de l'ordre des colonnes", "Aperçu instantané des lignes", "Export rapide vers un nouveau fichier CSV"],
    howToUseSteps: ["Importez ou collez vos données CSV complètes", "Cochez les colonnes que vous souhaitez conserver", "Réorganisez les colonnes si nécessaire", "Téléchargez le fichier CSV filtré"]
  },
  "json-to-excel-converter": {
    name: "Convertisseur JSON en Excel",
    description: "Convertissez des données JSON en feuilles de calcul Excel (.xlsx ou .csv) avec mise en page soignée.",
    seoTitle: "Convertisseur JSON en Excel en Ligne - Créez des Fichiers XLSX",
    metaDescription: "Convertissez vos données d'API et tableaux JSON en fichiers Excel prêts pour l'analyse professionnelle. Sécurisé et sans serveur.",
    h1Heading: "Convertisseur JSON en Excel en Ligne",
    shortIntro: "Exportez vos réponses d'API ou collections JSON directement sous forme de feuilles de calcul prêtes à l'emploi.",
    features: ["Génération automatique des en-têtes de colonnes", "Compatibilité totale avec Excel et Google Sheets", "Traitement local sécurisé", "Prise en charge des structures hiérarchiques"],
    howToUseSteps: ["Collez votre tableau de données JSON", "Vérifiez l'aperçu sous forme de tableau", "Cliquez sur 'Convertir en Excel'", "Enregistrez le classeur généré sur votre appareil"]
  },
  "curl-to-fetch-converter": {
    name: "Convertisseur cURL vers Fetch",
    description: "Convertissez des commandes cURL de terminal en code JavaScript Fetch moderne et élégant.",
    seoTitle: "Convertisseur cURL en Fetch (JavaScript) en Ligne - Générateur de Code",
    metaDescription: "Transformez des commandes cURL en requêtes JavaScript fetch(), async/await ou Axios en un clin d'œil. Outil idéal pour développeurs web.",
    h1Heading: "Convertisseur cURL en JavaScript Fetch",
    shortIntro: "Collez n'importe quelle commande cURL complexe et obtenez instantanément le code JavaScript fetch correspondant prêt à intégrer.",
    features: ["Support complet des headers, cookies, requêtes POST/PUT et corps JSON", "Syntaxe moderne basée sur async/await", "Option pour générer du code Axios", "Copie instantanée dans le presse-papier"],
    howToUseSteps: ["Copiez la commande cURL depuis le terminal ou la console réseau", "Collez-la dans l'éditeur", "Consultez le code Fetch JavaScript généré", "Copiez le snippet dans votre projet"]
  },
  "color-contrast-checker": {
    name: "Vérificateur de Contraste de Couleurs",
    description: "Évaluez le rapport de contraste entre texte et arrière-plan selon les normes d'accessibilité WCAG 2.1 (AA / AAA).",
    seoTitle: "Vérificateur de Contraste de Couleurs WCAG en Ligne - Accessibilité Web",
    metaDescription: "Calculez le ratio de contraste des couleurs et vérifiez la conformité aux normes WCAG AA et AAA pour créer des sites web accessibles à tous.",
    h1Heading: "Vérificateur de Contraste de Couleurs (WCAG)",
    shortIntro: "Assurez-vous que vos interfaces utilisateur respectent les critères officiels d'accessibilité numérique pour une lisibilité optimale.",
    features: ["Calcul du ratio de contraste en direct (ex: 4.5:1, 7:1)", "Indicateurs clairs de conformité AA et AAA", "Sélecteur de couleurs avec support HEX, RVB et HSL", "Aperçus de texte standard et en grand format"],
    howToUseSteps: ["Sélectionnez la couleur du texte", "Sélectionnez la couleur d'arrière-plan", "Observez le ratio de contraste et les statuts de validation", "Ajustez les teintes pour atteindre le niveau d'accessibilité voulu"]
  },
  "color-palette-generator": {
    name: "Générateur de Palettes de Couleurs",
    description: "Créez des palettes de couleurs harmonieuses (complémentaires, analogues, triadiques) avec codes HEX et RVB.",
    seoTitle: "Générateur de Palettes de Couleurs en Ligne - Harmonies Graphiques",
    metaDescription: "Générez des palettes de couleurs équilibrées pour vos sites web, chartes graphiques et applications. Export en HEX, RVB et variables CSS.",
    h1Heading: "Générateur de Palettes de Couleurs",
    shortIntro: "Explorez et concevez des combinaisons de couleurs percutantes pour vos projets digitaux grâce aux règles fondamentales de l'harmonie des couleurs.",
    features: ["Modes d'harmonie : complémentaire, analogue, triadique et monochrome", "Ajustement précis de la luminosité et de la saturation", "Export facile en variables CSS et codes HEX", "Verrouillage de nuances favorites"],
    howToUseSteps: ["Choisissez une teinte de départ ou lancez une génération aléatoire", "Sélectionnez la règle d'harmonie souhaitée", "Ajustez les nuances selon l'ambiance de votre projet", "Copiez les codes HEX ou le code CSS"]
  },
  "opengraph-preview": {
    name: "Aperçu Open Graph",
    description: "Testez et visualisez l'affichage de vos liens sur Facebook, Twitter / X, LinkedIn et WhatsApp.",
    seoTitle: "Aperçu Open Graph et Débogueur de Cartes Sociales en Ligne",
    metaDescription: "Vérifiez comment vos pages web sont partagées sur les réseaux sociaux. Déboguez vos balises og:title, og:image et og:description en temps réel.",
    h1Heading: "Aperçu et Débogueur Open Graph",
    shortIntro: "Optimisez la visibilité de vos articles et pages sur les réseaux sociaux en prévisualisant vos cartes de partage avant publication.",
    features: ["Aperçus fidèles pour Facebook, X/Twitter et LinkedIn", "Validation des dimensions de l'image og:image", "Détection des balises meta manquantes", "Générateur de balises HTML prêtes à l'emploi"],
    howToUseSteps: ["Entrez l'URL de votre page ou saisissez les informations à la main", "Observez le rendu sur les différents réseaux sociaux", "Corrigez les titres trop longs ou les images mal cadrées", "Copiez les balises meta optimisées dans votre code"]
  }
};
