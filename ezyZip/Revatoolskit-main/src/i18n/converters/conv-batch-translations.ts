import type { LocalizedToolMeta } from "../seo/pilot-translations";

// ==========================================
// SPANISH (ES) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "Conversor YAML a JSON y JSON a YAML",
    description: "Convierte archivos y estructuras YAML a JSON y viceversa al instante con validación de sintaxis.",
    seoTitle: "Conversor YAML a JSON Online Gratis - Transformar JSON a YAML",
    metaDescription: "Convierte estructuras YAML a JSON y viceversa en línea. Validación de sangría, descarga de archivos y procesamiento seguro en el navegador.",
    h1Heading: "Conversor YAML a JSON / JSON a YAML Online",
    shortIntro: "Transforma tus archivos de configuración entre YAML y JSON con detección automática de sintaxis y formateo limpio.",
    features: ["Conversión bidireccional instantánea (YAML <-> JSON)", "Validación estricta de sintaxis en tiempo real", "Preserva tipos de datos (números, booleanos, arrays)", "Procesamiento 100% en el cliente sin enviar datos"],
    howToUseSteps: ["Pega tu código YAML o JSON en el panel de entrada", "Selecciona la dirección de conversión deseada", "Revisa la estructura convertida en el panel de salida", "Copia el resultado o descarga el archivo"]
  },
  "json-to-excel-converter": {
    name: "Conversor JSON a Excel y CSV",
    description: "Convierte matrices y objetos JSON en hojas de cálculo de Excel (.xlsx) y archivos CSV tabulares al instante.",
    seoTitle: "Conversor JSON a Excel Online - Convertir JSON a XLSX y CSV",
    metaDescription: "Transforma datos JSON complejos en archivos Excel XLSX descargables y tablas CSV limpias sin costo.",
    h1Heading: "Conversor JSON a Excel / CSV Online",
    shortIntro: "Exporta respuestas de API y datos JSON anidados a hojas de cálculo de Excel listas para análisis empresarial.",
    features: ["Aplanamiento automático de objetos JSON anidados", "Exportación directa a formato Microsoft Excel (.xlsx)", "Descarga alternativa en formato CSV", "Visualización previa en tabla interactiva"],
    howToUseSteps: ["Pega tu array o datos JSON en el editor", "Visualiza la vista previa tabular generada", "Elige exportar a Excel (.xlsx) o CSV", "Descarga tu archivo de hoja de cálculo al instante"]
  },
  "curl-to-fetch-converter": {
    name: "Conversor cURL a Fetch (JavaScript)",
    description: "Convierte comandos cURL de terminal en código JavaScript fetch() moderno listo para usar en tus aplicaciones.",
    seoTitle: "Conversor cURL a Fetch Online - Convertir cURL a JavaScript Fetch",
    metaDescription: "Transforma comandos cURL en código JavaScript nativo fetch(), async/await o Axios al instante para desarrollo web.",
    h1Heading: "Conversor de cURL a Fetch (JavaScript) Online",
    shortIntro: "Pega cualquier comando cURL complejo para obtener su equivalente en JavaScript fetch con encabezados y cuerpo de solicitud estructurados.",
    features: ["Soporte para métodos GET, POST, PUT, DELETE, PATCH", "Mapeo automático de headers y tokens de autorización", "Generación de código async/await limpio", "Soporte para payloads JSON y form-data"],
    howToUseSteps: ["Pega tu comando cURL copiado de Postman o terminal", "El código JavaScript fetch() se generará automáticamente", "Selecciona el estilo de código (promesas o async/await)", "Copia el fragmento de código a tu proyecto"]
  },
  "diff-checker": {
    name: "Comparador de Texto y Código (Diff Checker)",
    description: "Compara dos textos o fragmentos de código línea por línea para encontrar adiciones, eliminaciones y cambios visuales.",
    seoTitle: "Comparador de Textos Online - Diff Checker de Código y Texto",
    metaDescription: "Compara dos textos o archivos de código lado a lado. Resalta diferencias, líneas añadidas y eliminadas con colores claros.",
    h1Heading: "Comparador de Texto y Código Online (Diff Checker)",
    shortIntro: "Encuentra diferencias exactas entre dos versiones de un documento o código fuente con una vista clara y coloreada.",
    features: ["Comparación línea por línea y palabra por palabra", "Vista dividida (Split) y unificada (Unified)", "Resaltado por colores: verde (nuevo), rojo (eliminado)", "Estadísticas de diferencias totales encontradas"],
    howToUseSteps: ["Pega el texto original a la izquierda", "Pega el texto modificado a la derecha", "Haz clic en Comparar Textos", "Examina los cambios resaltados en pantalla"]
  },
  "html-to-markdown": {
    name: "Conversor HTML a Markdown",
    description: "Convierte código HTML enriquecido en sintaxis limpia de Markdown (.md) conservando encabezados, enlaces y tablas.",
    seoTitle: "Conversor HTML a Markdown Online - Convertir HTML a MD",
    metaDescription: "Transforma código HTML en formato Markdown limpio. Compatible con tablas, listas, citas, bloques de código e imágenes.",
    h1Heading: "Conversor de HTML a Markdown Online",
    shortIntro: "Pega código HTML o contenido web para convertirlo rápidamente en texto plano con formato Markdown estándar.",
    features: ["Conversión limpia sin etiquetas HTML innecesarias", "Soporte para tablas, encabezados y enlaces de GitHub Flavored Markdown", "Preserva bloques de código con lenguaje de programación", "Copia con un clic o descarga de archivo .md"],
    howToUseSteps: ["Pega tu fragmento de código HTML en el área de entrada", "La conversión a Markdown se realiza en tiempo real", "Revisa la vista previa renderizada", "Copia el texto Markdown resultante"]
  },
  "markdown-to-html": {
    name: "Conversor Markdown a HTML",
    description: "Convierte texto Markdown (.md) en código HTML limpio y semántico con vista previa renderizada en vivo.",
    seoTitle: "Conversor Markdown a HTML Online - Renderizar MD a HTML",
    metaDescription: "Convierte archivos Markdown a código HTML semántico. Genera etiquetas limpias para blogs, documentación y páginas web.",
    h1Heading: "Conversor de Markdown a HTML Online",
    shortIntro: "Escribe o pega texto Markdown y obtén instantáneamente el código HTML formateado con vista previa visual.",
    features: ["Soporte completo para GitHub Flavored Markdown (GFM)", "Generación de HTML semántico y limpio", "Vista previa renderizada en vivo", "Opciones para copiar HTML crudo o minificado"],
    howToUseSteps: ["Escribe o pega tu texto Markdown en el editor", "Observa la vista previa visual y el código HTML generado", "Selecciona las opciones de etiquetas deseadas", "Copia el código HTML generado"]
  },
  "css-clamp-calculator": {
    name: "Calculadora CSS Clamp (Tipografía Fluida)",
    description: "Calcula funciones clamp() de CSS para fuentes y espaciados responsivos y fluidos entre diferentes anchos de pantalla.",
    seoTitle: "Calculadora CSS Clamp Online - Tipografía y Espaciado Fluido",
    metaDescription: "Genera código CSS clamp(min, val, max) para tipografía y márgenes responsivos que escalan suavemente entre móviles y escritorios.",
    h1Heading: "Calculadora de Tipografía Fluida CSS Clamp",
    shortIntro: "Crea tamaños de fuente y espaciados fluidos y modernos sin necesidad de escribir múltiples media queries.",
    features: ["Cálculo automático de pendiente (slope) e intersección en rem/vw", "Gráfico interactivo de escala en tiempo real", "Ajuste de anchos mínimos y máximos de viewport", "Generación de variables CSS personalizables"],
    howToUseSteps: ["Define los tamaños mínimo y máximo de fuente en px o rem", "Establece los anchos mínimo y máximo de pantalla (viewport)", "Revisa la curva de escala interactiva", "Copia la función CSS clamp() generada"]
  },
  "words-to-time-calculator": {
    name: "Calculadora de Palabras a Tiempo de Lectura y Locución",
    description: "Calcula el tiempo estimado de lectura y locución (discurso) según la cantidad de palabras o texto ingresado.",
    seoTitle: "Calculadora de Palabras a Tiempo - Tiempo de Lectura y Discurso",
    metaDescription: "Calcula cuántos minutos tomará leer o hablar un texto. Ajusta la velocidad de palabras por minuto (WPM) para discursos, podcasts y videos.",
    h1Heading: "Calculadora de Palabras a Tiempo de Lectura y Voz",
    shortIntro: "Estima con precisión la duración de discursos, presentaciones, artículos de blog y guiones de video a partir del conteo de palabras.",
    features: ["Velocidades ajustables: lectura silenciosa, habla lenta, normal y rápida", "Cálculo en minutos y segundos en tiempo real", "Contador simultáneo de palabras, caracteres y párrafos", "Ideal para podcasters, oradores y creadores de contenido"],
    howToUseSteps: ["Pega tu guion o texto en el área de cálculo", "Selecciona el tipo de velocidad (palabras por minuto - WPM)", "Observa el tiempo exacto estimado de locución", "Ajusta la velocidad según tu ritmo de presentación"]
  }
};

// ==========================================
// PORTUGUESE (PT) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "Conversor YAML para JSON e JSON para YAML",
    description: "Converta estruturas YAML para JSON e vice-versa instantaneamente com validação precisa de sintaxe.",
    seoTitle: "Conversor YAML para JSON Online Grátis - Transformar JSON em YAML",
    metaDescription: "Converta YAML em JSON e JSON em YAML online. Validação de recuo, download de arquivos e processamento seguro no navegador.",
    h1Heading: "Conversor YAML para JSON / JSON para YAML Online",
    shortIntro: "Transforme seus arquivos de configuração entre os formatos YAML e JSON com detecção automática e formatação limpa.",
    features: ["Conversão bidirecional instantânea (YAML <-> JSON)", "Validação rigorosa de sintaxe em tempo real", "Preserva tipos de dados nativos (números, listas, booleanos)", "Processamento 100% no cliente com total privacidade"],
    howToUseSteps: ["Cole o conteúdo YAML ou JSON no editor de entrada", "Selecione o sentido da conversão desejada", "Analise a estrutura gerada no painel de saída", "Copie o código ou faça o download do arquivo"]
  },
  "json-to-excel-converter": {
    name: "Conversor JSON para Excel e CSV",
    description: "Converta matrizes e objetos JSON em planilhas do Microsoft Excel (.xlsx) e arquivos CSV tabulares em segundos.",
    seoTitle: "Conversor JSON para Excel Online - Converter JSON em XLSX e CSV",
    metaDescription: "Transforme dados JSON complexos em planilhas Excel XLSX e tabelas CSV estruturadas gratuitamente.",
    h1Heading: "Conversor JSON para Excel / CSV Online",
    shortIntro: "Exporte respostas de APIs e estruturas JSON aninhadas para planilhas prontas para relatórios e análise de dados.",
    features: ["Nivelamento automático de estruturas aninhadas", "Exportação direta para Microsoft Excel (.xlsx)", "Opção de download em formato CSV", "Pré-visualização em tabela interativa"],
    howToUseSteps: ["Cole sua lista ou objeto JSON no editor", "Visualize a tabela gerada automaticamente", "Escolha entre formato Excel (.xlsx) ou CSV", "Baixe o arquivo de planilha pronto para uso"]
  },
  "curl-to-fetch-converter": {
    name: "Conversor cURL para Fetch (JavaScript)",
    description: "Converta comandos cURL do terminal em código JavaScript fetch() moderno e pronto para suas aplicações web.",
    seoTitle: "Conversor cURL para Fetch Online - Transformar cURL em JS Fetch",
    metaDescription: "Converta comandos cURL de terminal em chamadas JavaScript fetch() nativas ou async/await instantaneamente.",
    h1Heading: "Conversor de cURL para Fetch (JavaScript) Online",
    shortIntro: "Cole comandos cURL copiados de ferramentas como Postman e obtenha a requisição correspondente em JavaScript fetch limpo.",
    features: ["Suporte para métodos HTTP (GET, POST, PUT, DELETE, PATCH)", "Mapeamento automático de cabeçalhos e tokens de autenticação", "Geração de código async/await moderno", "Compatível com corpos JSON e multipart form-data"],
    howToUseSteps: ["Cole o comando cURL no campo de texto", "O código JavaScript fetch() será gerado na hora", "Escolha entre Promises ou async/await", "Copie o código diretamente para o seu projeto"]
  },
  "diff-checker": {
    name: "Comparador de Texto e Código (Diff Checker)",
    description: "Compare dois textos ou códigos-fonte linha por linha para identificar alterações, inclusões e exclusões com destaque em cores.",
    seoTitle: "Comparador de Textos Online - Diff Checker de Código e Texto",
    metaDescription: "Compare dois trechos de texto ou arquivos de código lado a lado. Destaque colorido para linhas alteradas, removidas e adicionadas.",
    h1Heading: "Comparador de Texto e Código Online (Diff)",
    shortIntro: "Descubra as diferenças exatas entre duas versões de um texto ou código com uma visualização comparativa clara.",
    features: ["Comparação precisa linha por linha e palavra por palavra", "Visualização dividida (Split) ou unificada (Unified)", "Cores intuitivas: verde (adicionado), vermelho (removido)", "Contador detalhado de alterações encontradas"],
    howToUseSteps: ["Cole o texto original no painel da esquerda", "Cole o texto alterado no painel da direita", "Clique no botão Comparar Textos", "Examine as diferenças destacadas visualmente"]
  },
  "html-to-markdown": {
    name: "Conversor HTML para Markdown",
    description: "Converta código HTML estruturado em sintaxe Markdown (.md) limpa, preservando tabelas, listas, links e cabeçalhos.",
    seoTitle: "Conversor HTML para Markdown Online - Transformar HTML em MD",
    metaDescription: "Converta código HTML em texto puro formatado em Markdown. Suporte para tabelas, citações, blocos de código e imagens.",
    h1Heading: "Conversor de HTML para Markdown Online",
    shortIntro: "Converta artigos da web ou trechos de código HTML em arquivos Markdown padronizados e prontos para publicação.",
    features: ["Remoção automática de tags desnecessárias", "Suporte completo a GitHub Flavored Markdown (GFM)", "Preserva blocos de código com identificação de linguagem", "Cópia rápida ou download de arquivo .md"],
    howToUseSteps: ["Cole o código HTML na caixa de entrada", "A conversão para Markdown é feita em tempo real", "Confira a pré-visualização renderizada", "Copie o texto Markdown gerado"]
  },
  "markdown-to-html": {
    name: "Conversor Markdown para HTML",
    description: "Converta texto em formato Markdown (.md) em código HTML semântico com pré-visualização em tempo real.",
    seoTitle: "Conversor Markdown para HTML Online - Renderizar MD em HTML",
    metaDescription: "Converta arquivos Markdown em código HTML semântico. Estrutura limpa para blogs, documentações e páginas estáticas.",
    h1Heading: "Conversor de Markdown para HTML Online",
    shortIntro: "Escreva ou cole textos em Markdown e obtenha o código HTML correspondente com visualização instantânea.",
    features: ["Suporte total a GitHub Flavored Markdown (GFM)", "Geração de HTML semântico e organizado", "Painel de pré-visualização visual ao vivo", "Opção de exportar HTML formatado ou minificado"],
    howToUseSteps: ["Digite ou cole o texto Markdown no editor", "Visualize a renderização e o código HTML gerado", "Ajuste opções de formatação se desejar", "Copie o código HTML resultante"]
  },
  "css-clamp-calculator": {
    name: "Calculadora CSS Clamp (Tipografia Fluida)",
    description: "Calcule funções clamp() de CSS para criar fontes e espaçamentos fluidos e responsivos entre diferentes tamanhos de tela.",
    seoTitle: "Calculadora CSS Clamp Online - Tipografia e Espaçamento Fluido",
    metaDescription: "Gere funções CSS clamp(min, val, max) para fontes e margens responsivas que escalam suavemente do celular ao desktop.",
    h1Heading: "Calculadora de Tipografia Fluida CSS Clamp",
    shortIntro: "Crie designs responsivos modernos com tipografia fluida contínua sem depender de dezenas de media queries.",
    features: ["Cálculo automático de taxa de escala (slope) e intercept em rem/vw", "Gráfico interativo com a curva de dimensionamento", "Personalização de larguras mínimas e máximas de tela", "Código CSS pronto para colar no seu projeto"],
    howToUseSteps: ["Defina os tamanhos de fonte mínimo e máximo em px ou rem", "Configure as larguras de viewport inicial e final", "Analise a curva de escala calculada", "Copie a propriedade CSS clamp() gerada"]
  },
  "words-to-time-calculator": {
    name: "Calculadora de Palavras para Tempo de Leitura e Fala",
    description: "Calcule o tempo estimado de leitura e fala (locução) com base na contagem de palavras ou no texto colado.",
    seoTitle: "Calculadora de Palavras para Tempo - Tempo de Leitura e Discurso",
    metaDescription: "Calcule quantos minutos são necessários para ler ou apresentar um texto. Ajuste a velocidade de palavras por minuto (PPM) para podcasts e vídeos.",
    h1Heading: "Calculadora de Palavras para Tempo de Leitura e Voz",
    shortIntro: "Estime com precisão a duração de discursos, apresentações, artigos de blog e roteiros de vídeo a partir do volume de palavras.",
    features: ["Opções de ritmo: leitura silenciosa, fala lenta, normal e rápida", "Cálculo em minutos e segundos em tempo real", "Contador simultâneo de palavras, caracteres e parágrafos", "Essencial para palestrantes, podcasters e redatores"],
    howToUseSteps: ["Cole o seu texto ou roteiro no campo principal", "Escolha o ritmo de leitura ou fala desejado (PPM)", "Veja o tempo de duração estimado na hora", "Ajuste a velocidade conforme o estilo da sua apresentação"]
  }
};

// ==========================================
// GERMAN (DE) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "YAML zu JSON & JSON zu YAML Konverter",
    description: "Konvertieren Sie YAML- und JSON-Dateien und -Strukturen blitzschnell mit präziser Syntaxvalidierung in beide Richtungen.",
    seoTitle: "YAML zu JSON Konverter Online - JSON in YAML umwandeln",
    metaDescription: "Wandeln Sie YAML in JSON und JSON in YAML online um. Automatische Syntaxprüfung, Einrückungskorrektur und sichere Browserverarbeitung.",
    h1Heading: "YAML zu JSON & JSON zu YAML Konverter Online",
    shortIntro: "Konvertieren Sie Ihre Konfigurationsdateien zwischen YAML und JSON mit automatischer Formaterkennung und sauberer Formatierung.",
    features: ["Bidirektionale Konvertierung in Echtzeit (YAML <-> JSON)", "Strikte Syntaxprüfung und Fehlererkennung", "Behält alle Datentypen wie Arrays, Zahlen und Booleans bei", "100% clientseitige Verarbeitung ohne Datenspeicherung"],
    howToUseSteps: ["Fügen Sie Ihren YAML- oder JSON-Code in das Eingabefeld ein", "Wählen Sie die gewünschte Konvertierungsrichtung", "Überprüfen Sie das formatierte Ergebnis im Ausgabefenster", "Kopieren Sie das Ergebnis oder laden Sie die Datei herunter"]
  },
  "json-to-excel-converter": {
    name: "JSON zu Excel & CSV Konverter",
    description: "Konvertieren Sie JSON-Arrays und Objekte in Sekundenschnelle in Microsoft Excel-Tabellen (.xlsx) und CSV-Dateien.",
    seoTitle: "JSON zu Excel Konverter Online - JSON in XLSX und CSV umwandeln",
    metaDescription: "Transformieren Sie komplexe JSON-Daten kostenlos in herunterladbare Excel-Dateien (.xlsx) und tabellarische CSV-Dateien.",
    h1Heading: "JSON zu Excel / CSV Konverter Online",
    shortIntro: "Exportieren Sie API-Antworten und verschachtelte JSON-Objekte in strukturierte Excel-Tabellen für Berichte und Analysen.",
    features: ["Automatisches Glätten verschachtelter JSON-Strukturen", "Direkter Export in das Microsoft Excel Format (.xlsx)", "Zusätzlicher Export als saubere CSV-Datei", "Interaktive Tabellenvorschau vor dem Download"],
    howToUseSteps: ["Fügen Sie Ihre JSON-Daten in den Editor ein", "Betrachten Sie die automatisch generierte Tabellenvorschau", "Wählen Sie das Excel (.xlsx) oder CSV Format", "Laden Sie die fertige Tabellendatei herunter"]
  },
  "curl-to-fetch-converter": {
    name: "cURL zu Fetch (JavaScript) Konverter",
    description: "Wandeln Sie cURL-Befehle aus dem Terminal in modernen JavaScript fetch()-Code um, der direkt in Web-Apps einsatzbereit ist.",
    seoTitle: "cURL zu Fetch Konverter Online - cURL in JS Fetch umwandeln",
    metaDescription: "Konvertieren Sie cURL-Terminalbefehle sofort in nativen JavaScript fetch()-Code oder async/await-Funktionen.",
    h1Heading: "cURL zu JavaScript Fetch Konverter Online",
    shortIntro: "Fügen Sie cURL-Befehle aus Postman oder dem Terminal ein und erhalten Sie sauberen JavaScript fetch-Code mit Headern und Parametern.",
    features: ["Unterstützt alle gängigen HTTP-Methoden (GET, POST, PUT, DELETE)", "Automatische Zuordnung von Headern und Auth-Tokens", "Generierung von modernem async/await Code", "Unterstützung für JSON-Payloads und Formulardaten"],
    howToUseSteps: ["Fügen Sie Ihren kopierten cURL-Befehl ein", "Der JavaScript fetch()-Code wird sofort generiert", "Wählen Sie zwischen Promises oder async/await", "Kopieren Sie das fertige Code-Snippet in Ihr Projekt"]
  },
  "diff-checker": {
    name: "Text- und Code-Vergleicher (Diff Checker)",
    description: "Vergleichen Sie zwei Texte oder Code-Dateien Zeile für Zeile, um Änderungen, Hinzufügungen und Löschungen farblich hervorzuheben.",
    seoTitle: "Text & Code Diff Checker Online - Unterschiede vergleichen",
    metaDescription: "Vergleichen Sie zwei Texte oder Quellcode-Auszüge nebeneinander. Farbige Hervorhebung geänderter, gelöschter und neuer Zeilen.",
    h1Heading: "Online Text & Code Diff Checker",
    shortIntro: "Finden Sie die genauen Unterschiede zwischen zwei Versionen eines Dokuments oder Programm-Codes auf einen Blick.",
    features: ["Präziser Zeilen- und Wortvergleich", "Geteilte (Split) und zusammengeführte (Unified) Ansicht", "Intuitive Farbcodierung: Grün (Neu), Rot (Gelöscht)", "Übersichtliche Statistik aller gefundenen Differenzen"],
    howToUseSteps: ["Fügen Sie den Originaltext links ein", "Fügen Sie den geänderten Text rechts ein", "Klicken Sie auf Texte vergleichen", "Sehen Sie die Unterschiede farblich markiert"]
  },
  "html-to-markdown": {
    name: "HTML zu Markdown Konverter",
    description: "Konvertieren Sie formatierten HTML-Code in saubere Markdown-Syntax (.md) unter Beibehaltung von Tabellen, Listen und Links.",
    seoTitle: "HTML zu Markdown Konverter Online - HTML in MD umwandeln",
    metaDescription: "Wandeln Sie HTML-Code in sauberes Markdown um. Unterstützt Tabellen, Überschriften, Code-Blöcke, Zitate und Bilder.",
    h1Heading: "HTML zu Markdown Konverter Online",
    shortIntro: "Wandeln Sie Webseiteninhalte oder HTML-Schnipsel in sauberen Markdown-Text für Dokumentationen und Blogs um.",
    features: ["Entfernt überflüssige HTML-Tags automatisch", "Vollständige Unterstützung von GitHub Flavored Markdown (GFM)", "Erhält Codeblöcke mit Programmiersprachen-Angabe", "Kopieren mit einem Klick oder Download als .md-Datei"],
    howToUseSteps: ["Fügen Sie Ihren HTML-Code in das Eingabefeld ein", "Die Konvertierung in Markdown erfolgt in Echtzeit", "Prüfen Sie die gerenderte Vorschau", "Kopieren Sie den Markdown-Text"]
  },
  "markdown-to-html": {
    name: "Markdown zu HTML Konverter",
    description: "Wandeln Sie Markdown-Texte (.md) in semantischen HTML-Code um – inklusive Live-Vorschau des gerenderten Ergebnisses.",
    seoTitle: "Markdown zu HTML Konverter Online - MD in HTML rendern",
    metaDescription: "Konvertieren Sie Markdown-Dateien in semantischen HTML-Code. Saubere Struktur für Blogs, Webseiten und Dokumentationen.",
    h1Heading: "Markdown zu HTML Konverter Online",
    shortIntro: "Schreiben oder fügen Sie Markdown ein und erhalten Sie sofort den entsprechenden HTML-Code mit Live-Vorschau.",
    features: ["Vollständige GitHub Flavored Markdown (GFM) Kompatibilität", "Erzeugt sauberen und semantischen HTML5-Code", "Integrierte visuelle Live-Vorschau", "Option für formatiertes oder minifiziertes HTML"],
    howToUseSteps: ["Schreiben oder fügen Sie Ihren Markdown-Text ein", "Betrachten Sie die Live-Vorschau und den HTML-Code", "Passen Sie Formatierungsoptionen nach Wunsch an", "Kopieren Sie den erzeugten HTML-Code"]
  },
  "css-clamp-calculator": {
    name: "CSS Clamp Rechner (Fluide Typografie)",
    description: "Berechnen Sie moderne CSS clamp()-Werte für stufenlos responsive Schriftgrößen und Abstände zwischen Viewport-Breiten.",
    seoTitle: "CSS Clamp Rechner Online - Fluide Typografie & Abstände",
    metaDescription: "Erzeugen Sie CSS clamp(min, val, max) Werte für Schriftgrößen und Abstände, die flüssig zwischen Mobil und Desktop skalieren.",
    h1Heading: "CSS Clamp Rechner für Fluide Typografie",
    shortIntro: "Erstellen Sie moderne fluide Layouts und dynamische Schriftgrößen ganz ohne unzählige statische Media Queries.",
    features: ["Automatische Berechnung von Steigung (Slope) und Achsenabschnitt", "Interaktives Skalierungsdiagramm in Echtzeit", "Einstellbare minimale und maximale Viewport-Breiten", "Direkt kopierbarer CSS-Code"],
    howToUseSteps: ["Geben Sie die minimale und maximale Schriftgröße in px oder rem ein", "Legen Sie die Start- und End-Bildschirmbreiten fest", "Überprüfen Sie den berechneten Skalierungsverlauf", "Kopieren Sie die fertige CSS clamp() Funktion"]
  },
  "words-to-time-calculator": {
    name: "Wörter zu Lese- und Sprechzeit Rechner",
    description: "Berechnen Sie die geschätzte Lese- und Vortragszeit für beliebige Texte und Wortanzahlen in Minuten und Sekunden.",
    seoTitle: "Wörter in Lesezeit & Sprechzeit umrechnen - Online Rechner",
    metaDescription: "Berechnen Sie, wie viele Minuten ein Text beim Lesen oder Sprechen dauert. Anpassbare Wörter pro Minute (WPM) für Reden und Videos.",
    h1Heading: "Wörter zu Lese- und Sprechzeit Rechner",
    shortIntro: "Ermitteln Sie die genaue Dauer von Reden, Präsentationen, Blogartikeln und Videoskripten anhand der Wortanzahl.",
    features: ["Einstellbare Modi: leises Lesen, langsames, normales und schnelles Sprechen", "Echtzeitberechnung in Minuten und Sekunden", "Gleichzeitige Zählung von Wörtern, Zeichen und Absätzen", "Unverzichtbar für Redner, Podcaster und Autoren"],
    howToUseSteps: ["Fügen Sie Ihren Text oder Ihr Skript in das Textfeld ein", "Wählen Sie das gewünschte Sprech- oder Lesetempo (WPM)", "Sehen Sie die exakte berechnete Dauer auf einen Blick", "Passen Sie die Sprechgeschwindigkeit an Ihren Vortragsstil an"]
  }
};

// ==========================================
// FRENCH (FR) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "Convertisseur YAML en JSON et JSON en YAML",
    description: "Convertissez instantanément vos fichiers et structures YAML en JSON et inversement avec validation syntaxique.",
    seoTitle: "Convertisseur YAML en JSON en Ligne Gratuit - Transformer JSON en YAML",
    metaDescription: "Convertissez du YAML en JSON et du JSON en YAML en ligne. Validation de l'indentation, téléchargement et traitement sécurisé.",
    h1Heading: "Convertisseur YAML vers JSON / JSON vers YAML en Ligne",
    shortIntro: "Transformez vos fichiers de configuration entre YAML et JSON avec détection automatique et mise en forme soignée.",
    features: ["Conversion bidirectionnelle instantanée (YAML <-> JSON)", "Validation stricte de la syntaxe en temps réel", "Conservation exacte des types de données", "Traitement 100% côté client et sécurisé"],
    howToUseSteps: ["Collez votre code YAML ou JSON dans l'éditeur d'entrée", "Sélectionnez le sens de conversion souhaité", "Vérifiez le résultat formaté dans le panneau de sortie", "Copiez le résultat ou téléchargez le fichier"]
  },
  "json-to-excel-converter": {
    name: "Convertisseur JSON en Excel et CSV",
    description: "Convertissez des tableaux et objets JSON en feuilles de calcul Microsoft Excel (.xlsx) et fichiers CSV structurés.",
    seoTitle: "Convertisseur JSON en Excel en Ligne - Convertir JSON en XLSX et CSV",
    metaDescription: "Transformez des données JSON complexes en classeurs Excel (.xlsx) et tables CSV téléchargeables gratuitement.",
    h1Heading: "Convertisseur JSON en Excel / CSV en Ligne",
    shortIntro: "Exportez vos réponses d'API et structures JSON imbriquées vers des feuilles de calcul prêtes pour l'analyse de données.",
    features: ["Aplatissement automatique des structures JSON imbriquées", "Export direct au format Microsoft Excel (.xlsx)", "Téléchargement alternatif au format CSV", "Aperçu tabulaire interactif avant l'export"],
    howToUseSteps: ["Collez votre tableau ou objet JSON dans l'éditeur", "Consultez l'aperçu sous forme de tableau généré", "Choisissez le format de sortie Excel (.xlsx) ou CSV", "Téléchargez instantanément votre fichier"]
  },
  "curl-to-fetch-converter": {
    name: "Convertisseur cURL en Fetch (JavaScript)",
    description: "Convertissez des commandes cURL de terminal en code JavaScript fetch() moderne et prêt pour vos applications web.",
    seoTitle: "Convertisseur cURL en Fetch en Ligne - Transformer cURL en JS Fetch",
    metaDescription: "Transformez vos commandes cURL en requêtes JavaScript fetch() natives ou fonctions async/await instantanément.",
    h1Heading: "Convertisseur de cURL en Fetch (JavaScript) en Ligne",
    shortIntro: "Collez vos commandes cURL depuis le terminal ou Postman pour obtenir l'équivalent en code JavaScript fetch propre et lisible.",
    features: ["Prise en charge de toutes les méthodes HTTP (GET, POST, PUT, DELETE)", "Mappage automatique des en-têtes et jetons d'autorisation", "Génération de code async/await moderne", "Compatible avec les corps JSON et formulaires"],
    howToUseSteps: ["Collez votre commande cURL dans le champ dédié", "Le code JavaScript fetch() est généré instantanément", "Sélectionnez le style de code (Promises ou async/await)", "Copiez le fragment de code dans votre projet"]
  },
  "diff-checker": {
    name: "Comparateur de Texte et Code (Diff Checker)",
    description: "Comparez deux textes ou fichiers de code ligne par ligne pour visualiser les ajouts, suppressions et modifications en couleur.",
    seoTitle: "Comparateur de Texte et Code en Ligne - Diff Checker",
    metaDescription: "Comparez deux textes ou fichiers de code côte à côte. Mise en évidence des lignes modifiées, supprimées et ajoutées par couleur.",
    h1Heading: "Comparateur de Texte et Code en Ligne (Diff Checker)",
    shortIntro: "Identifiez les différences exactes entre deux versions d'un texte ou d'un fichier source avec une vue comparative claire.",
    features: ["Comparaison détaillée ligne par ligne et mot à mot", "Affichage côte à côte (Split) ou combiné (Unified)", "Code couleur clair : vert (ajouté), rouge (supprimé)", "Statistiques précises des différences relevées"],
    howToUseSteps: ["Collez le texte d'origine dans le panneau de gauche", "Collez le texte modifié dans le panneau de droite", "Cliquez sur Comparer les textes", "Examinez les différences mises en valeur"]
  },
  "html-to-markdown": {
    name: "Convertisseur HTML en Markdown",
    description: "Convertissez du code HTML enrichi en syntaxe Markdown (.md) claire en préservant tableaux, listes, liens et titres.",
    seoTitle: "Convertisseur HTML en Markdown en Ligne - Transformer HTML en MD",
    metaDescription: "Transformez du code HTML en texte brut Markdown. Prise en charge des tableaux, citations, blocs de code et images.",
    h1Heading: "Convertisseur de HTML en Markdown en Ligne",
    shortIntro: "Convertissez rapidement vos pages web ou balises HTML en documents Markdown standardisés pour vos blogs et wikis.",
    features: ["Suppression automatique des balises HTML superflues", "Prise en charge de GitHub Flavored Markdown (GFM)", "Conservation des blocs de code avec indication du langage", "Copie rapide ou téléchargement du fichier .md"],
    howToUseSteps: ["Collez votre code HTML dans la zone d'entrée", "La conversion en Markdown s'effectue en temps réel", "Consultez l'aperçu du rendu", "Copiez le texte Markdown généré"]
  },
  "markdown-to-html": {
    name: "Convertisseur Markdown en HTML",
    description: "Convertissez vos textes Markdown (.md) en code HTML sémantique avec prévisualisation en direct du rendu visuel.",
    seoTitle: "Convertisseur Markdown en HTML en Ligne - Rendu MD vers HTML",
    metaDescription: "Convertissez vos fichiers Markdown en code HTML sémantique et propre. Idéal pour blogs, documentations et sites web.",
    h1Heading: "Convertisseur de Markdown en HTML en Ligne",
    shortIntro: "Rédigez ou collez du Markdown et obtenez instantanément le code HTML correspondant avec prévisualisation en direct.",
    features: ["Compatibilité intégrale avec GitHub Flavored Markdown (GFM)", "Production d'un code HTML5 sémantique et bien structuré", "Aperçu visuel en direct pendant la frappe", "Options d'export de code HTML formaté ou minifié"],
    howToUseSteps: ["Saisissez ou collez votre texte Markdown", "Visualisez le rendu direct et le code HTML produit", "Ajustez les options de formatage au besoin", "Copiez le code HTML généré"]
  },
  "css-clamp-calculator": {
    name: "Calculateur CSS Clamp (Typographie Fluide)",
    description: "Calculez les valeurs CSS clamp() pour créer des polices et marges fluides et réactives qui s'adaptent à toutes les tailles d'écran.",
    seoTitle: "Calculateur CSS Clamp en Ligne - Typographie et Espacement Fluide",
    metaDescription: "Générez des fonctions CSS clamp(min, val, max) pour des tailles de police et marges qui s'adaptent du mobile au grand écran.",
    h1Heading: "Calculateur de Typographie Fluide CSS Clamp",
    shortIntro: "Créez des designs responsifs modernes avec une typographie fluide continue sans multiplier les media queries statiques.",
    features: ["Calcul automatique de la pente (slope) et de l'ordonnée en rem/vw", "Graphique interactif illustrant la courbe de dimensionnement", "Paramétrage des largeurs d'écran minimale et maximale", "Code CSS prêt à être copié dans votre feuille de style"],
    howToUseSteps: ["Indiquez les tailles de police minimale et maximale en px ou rem", "Définissez les largeurs d'écran de départ et de fin", "Analysez la courbe de mise à l'échelle calculée", "Copiez la propriété CSS clamp() générée"]
  },
  "words-to-time-calculator": {
    name: "Calculateur de Mots en Temps de Lecture et Discours",
    description: "Calculez le temps estimé de lecture et d'élocution (discours) en fonction du nombre de mots ou du texte saisi.",
    seoTitle: "Calculateur Mots en Temps de Lecture et Parole - En Ligne",
    metaDescription: "Calculez combien de minutes prendra la lecture ou la présentation d'un texte. Mots par minute (WPM) ajustables pour discours et vidéos.",
    h1Heading: "Calculateur de Mots en Temps de Lecture et Parole",
    shortIntro: "Estimez précisément la durée de vos discours, conférences, articles et scripts vidéo à partir de votre texte.",
    features: ["Rythmes configurables : lecture silencieuse, débit lent, normal ou rapide", "Calcul en direct en minutes et secondes", "Compteur simultané de mots, caractères et paragraphes", "Idéal pour conférenciers, podcasteurs et créateurs de contenu"],
    howToUseSteps: ["Collez votre texte ou script dans la zone principale", "Sélectionnez le débit d'élocution ou de lecture souhaité (WPM)", "Consultez immédiatement la durée estimée", "Ajustez le rythme selon votre style de présentation"]
  }
};
