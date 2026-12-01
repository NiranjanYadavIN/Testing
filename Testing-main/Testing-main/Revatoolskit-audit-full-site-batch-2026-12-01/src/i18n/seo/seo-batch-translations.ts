import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// SPANISH (ES) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "Generador de Sitemap XML",
    description: "Genera sitemaps XML conformes con los estándares de Google, Bing y otros motores de búsqueda con prioridades y frecuencias.",
    seoTitle: "Generador de Sitemap XML Online - Optimización SEO para Motores de Búsqueda",
    metaDescription: "Crea sitemaps XML válidos para tu sitio web en segundos. Configura fechas de modificación, frecuencia de cambio y prioridades para mejorar la indexación.",
    h1Heading: "Generador de Sitemap XML Online",
    shortIntro: "Construye un archivo sitemap.xml profesional para ayudar a los rastreadores de Google y Bing a indexar todas las páginas de tu sitio web.",
    features: ["Cumplimiento estricto con el protocolo sitemaps.org", "Configuración de changefreq, priority y lastmod", "Generación por lotes de múltiples URLs", "Descarga de archivo .xml con un solo clic"],
    howToUseSteps: ["Ingresa o pega las URLs de tu sitio web", "Establece la frecuencia de actualización y prioridad de rastreo", "Revisa la estructura XML generada en tiempo real", "Copia el XML o descarga el archivo sitemap.xml"]
  },
  "robots-txt": {
    name: "Generador de Robots.txt",
    description: "Crea directivas robots.txt optimizadas para controlar el rastreo de Googlebot, Bingbot y otros bots de búsqueda.",
    seoTitle: "Generador de Robots.txt Online - Control de Rastreo e Indexación SEO",
    metaDescription: "Genera un archivo robots.txt personalizado para guiar a los motores de búsqueda, bloquear bots maliciosos y proteger directorios privados.",
    h1Heading: "Generador de Robots.txt Online",
    shortIntro: "Genera reglas claras de Allow, Disallow y enlaces de Sitemap para guiar a los motores de búsqueda de manera segura y eficiente.",
    features: ["Soporte para User-agent personalizados (Googlebot, Bingbot, etc.)", "Directivas Allow, Disallow y Crawl-delay", "Integración automática de ruta Sitemap", "Validación de sintaxis de rastreo"],
    howToUseSteps: ["Selecciona los bots o agentes de usuario objetivo", "Añade las rutas que deseas permitir o bloquear", "Incluye la URL de tu sitemap.xml", "Descarga o copia tu archivo robots.txt generado"]
  },
  "meta-tag": {
    name: "Generador de Meta Etiquetas",
    description: "Diseña metaetiquetas HTML completas, etiquetas Open Graph y Twitter Cards para maximizar el CTR y la visibilidad social.",
    seoTitle: "Generador de Meta Tags SEO Online - Open Graph y Twitter Cards",
    metaDescription: "Crea metaetiquetas optimizadas para motores de búsqueda y redes sociales. Vista previa en tiempo real de títulos, descripciones y snippets de Google.",
    h1Heading: "Generador de Meta Tags SEO y Open Graph",
    shortIntro: "Configura títulos atractivos, meta descripciones y etiquetas sociales para mejorar tu posicionamiento en Google y compartición en redes.",
    features: ["Generación de meta description, title y keywords", "Etiquetas completas de Open Graph (og:title, og:image)", "Twitter Cards (summary, summary_large_image)", "Contador de caracteres y vista previa SERP"],
    howToUseSteps: ["Ingresa el título, descripción y URL de tu página", "Sube o vincula la imagen para redes sociales", "Comprueba la longitud recomendada de caracteres", "Copia las etiquetas HTML en el <head> de tu web"]
  },
  "meta-analyzer": {
    name: "Analizador de Meta Etiquetas",
    description: "Audita y analiza el encabezado HTML y las metaetiquetas de tu sitio para detectar problemas de SEO y límites de longitud.",
    seoTitle: "Analizador de Meta Tags Online - Auditoría de SEO On-Page",
    metaDescription: "Pega el código HTML de cualquier página para verificar títulos faltantes, descripciones duplicadas, etiquetas Open Graph y directivas de indexación.",
    h1Heading: "Analizador de Meta Etiquetas SEO",
    shortIntro: "Inspecciona el código de tu cabecera HTML para identificar advertencias de longitud de título, falta de etiquetas canónicas y problemas de rastreo.",
    features: ["Detección de etiquetas Title, Meta Description y Canonical", "Análisis de límites de caracteres recomendados", "Verificación de etiquetas Open Graph y robots", "Informe instantáneo de mejoras recomendadas"],
    howToUseSteps: ["Pega el código HTML o el bloque <head> de tu página", "Haz clic en Analizar Meta Tags", "Revisa las métricas y advertencias de longitud", "Aplica las sugerencias para optimizar tu SEO"]
  },
  "keyword-density": {
    name: "Verificador de Densidad de Palabras Clave",
    description: "Analiza la frecuencia y porcentaje de palabras clave en tu contenido para evitar el sobre-posicionamiento (keyword stuffing).",
    seoTitle: "Verificador de Densidad de Palabras Clave Online - Análisis de Texto SEO",
    metaDescription: "Calcula el porcentaje de frecuencia de palabras y frases clave (1, 2 y 3 palabras) en tus artículos para optimizar tu redacción SEO.",
    h1Heading: "Verificador de Densidad de Palabras Clave",
    shortIntro: "Pega el borrador de tu artículo para evaluar la distribución de términos clave y asegurar una redacción equilibrada y natural.",
    features: ["Análisis de palabras individuales y frases compuestas (N-gramas)", "Filtro automático de palabras vacías (stop words)", "Cálculo exacto de porcentaje de densidad", "Detección de saturación excesiva de palabras"],
    howToUseSteps: ["Pega el texto de tu artículo o contenido web", "Configura la longitud mínima de palabra a analizar", "Revisa la tabla de frecuencias y porcentajes", "Ajusta tu redacción para mantener una densidad ideal (1-2.5%)"]
  },
  "canonical-generator": {
    name: "Generador de URLs Canónicas",
    description: "Crea etiquetas rel='canonical' precisas para consolidar la autoridad de páginas duplicadas y prevenir penalizaciones de Google.",
    seoTitle: "Generador de Etiquetas Canónicas rel='canonical' Online",
    metaDescription: "Genera etiquetas de enlace canónico para indicar a los motores de búsqueda la URL preferida de tus páginas y evitar contenido duplicado.",
    h1Heading: "Generador de Etiquetas Canónicas rel='canonical'",
    shortIntro: "Genera el código HTML canónico exacto para proteger el posicionamiento de tu dominio frente a parámetros UTM y variaciones de URL.",
    features: ["Formateo estándar rel='canonical'", "Manejo de protocolos HTTP/HTTPS y barras finales", "Compatibilidad con URLs dinámicas y parámetros", "Copia instantánea de etiqueta HTML"],
    howToUseSteps: ["Introduce la URL definitiva o principal de tu página", "Verifica la estructura y protocolo de la dirección", "Revisa el fragmento HTML generado", "Pega la etiqueta dentro de la sección <head> de tu web"]
  },
  "hreflang-generator": {
    name: "Generador de Etiquetas Hreflang",
    description: "Construye etiquetas hreflang multidireccionales para sitios web multilingües y segmentación geográfica internacional.",
    seoTitle: "Generador de Etiquetas Hreflang Online - SEO Multilingüe e Internacional",
    metaDescription: "Crea etiquetas rel='alternate' hreflang válidas con códigos de idioma ISO 639-1 y de país ISO 3166-1. Ideal para sitios web multi-idioma.",
    h1Heading: "Generador de Etiquetas Hreflang Multilingüe",
    shortIntro: "Asegura que Google muestre la versión correcta de tu sitio según el país y lengua de cada usuario con etiquetas hreflang precisas.",
    features: ["Soporte para códigos ISO de idiomas y regiones", "Inclusión de directiva x-default para enlaces globales", "Generación bidireccional de etiquetas alternativas", "Exportación directa a HTML o XML Sitemap"],
    howToUseSteps: ["Añade las URLs para cada idioma y país que soportas", "Selecciona el código de idioma y país correspondiente", "Define la URL predeterminada x-default", "Copia las etiquetas HTML en el <head> de cada versión"]
  },
  "text-to-slug-generator": {
    name: "Generador de Slugs SEO",
    description: "Convierte títulos, titulares y textos en slugs de URL limpios, legibles y perfectamente optimizados para motores de búsqueda.",
    seoTitle: "Generador de Slugs de URL Online - Texto Limpio para SEO",
    metaDescription: "Transforma cadenas de texto en slugs amigables para URLs. Elimina acentos, caracteres especiales y palabras vacías al instante.",
    h1Heading: "Generador de Slugs de URL para SEO",
    shortIntro: "Crea URLs limpias y legibles a partir de tus títulos de blog o productos para mejorar la experiencia de usuario y el posicionamiento.",
    features: ["Normalización de acentos y caracteres especiales", "Separadores personalizables (guiones, guiones bajos)", "Opción para eliminar palabras vacías (stop words)", "Conversión automática a minúsculas"],
    howToUseSteps: ["Escribe o pega el título de tu artículo o página", "Elige las opciones de formato y separador preferido", "Observa el slug limpio generado al instante", "Copia la URL optimizada para tu CMS o proyecto"]
  }
};

// ==========================================
// PORTUGUESE (PT) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "Gerador de Sitemap XML",
    description: "Gere sitemaps XML em conformidade com os padrões do Google, Bing e outros motores de busca com prioridades e frequências.",
    seoTitle: "Gerador de Sitemap XML Online - Otimização SEO para Mecanismos de Busca",
    metaDescription: "Crie sitemaps XML válidos para o seu site em segundos. Configure datas de modificação, frequências de alteração e prioridades.",
    h1Heading: "Gerador de Sitemap XML Online",
    shortIntro: "Crie um arquivo sitemap.xml profissional para orientar os rastreadores de busca a indexar todas as páginas do seu site com eficiência.",
    features: ["Conformidade com o protocolo sitemaps.org", "Configurações de changefreq, priority e lastmod", "Geração em lote para múltiplas URLs", "Download do arquivo XML com um clique"],
    howToUseSteps: ["Insira ou cole as URLs do seu site", "Defina a frequência de atualização e a prioridade de rastreamento", "Verifique o código XML gerado", "Copie o código ou baixe o arquivo sitemap.xml"]
  },
  "robots-txt": {
    name: "Gerador de Robots.txt",
    description: "Crie diretivas robots.txt otimizadas para controlar o rastreamento do Googlebot, Bingbot e outros robôs da web.",
    seoTitle: "Gerador de Robots.txt Online - Controle de Rastreamento e Indexação SEO",
    metaDescription: "Gere um arquivo robots.txt personalizado para orientar mecanismos de busca, bloquear bots indesejados e proteger diretórios privados.",
    h1Heading: "Gerador de Robots.txt Online",
    shortIntro: "Crie regras claras de Allow, Disallow e rotas de Sitemap para gerenciar a indexação do seu site de forma segura.",
    features: ["Suporte a User-agents personalizados", "Diretivas Allow, Disallow e Crawl-delay", "Inclusão automática da URL do Sitemap", "Validação de sintaxe em tempo real"],
    howToUseSteps: ["Selecione os bots ou agentes de usuário", "Adicione os caminhos que deseja permitir ou bloquear", "Insira a URL do seu sitemap.xml", "Baixe ou copie o arquivo robots.txt gerado"]
  },
  "meta-tag": {
    name: "Gerador de Meta Tags",
    description: "Crie meta tags HTML completas, tags Open Graph e Twitter Cards para aumentar sua taxa de cliques e visibilidade social.",
    seoTitle: "Gerador de Meta Tags SEO Online - Open Graph e Twitter Cards",
    metaDescription: "Gere meta tags otimizadas para mecanismos de busca e redes sociais. Pré-visualização instantânea de snippets do Google.",
    h1Heading: "Gerador de Meta Tags SEO e Open Graph",
    shortIntro: "Defina títulos atraentes, meta descrições e tags sociais para impulsionar seu ranking no Google e compartilhamentos sociais.",
    features: ["Geração de Title, Meta Description e Keywords", "Tags Open Graph completas para Facebook e LinkedIn", "Twitter Cards (summary, summary_large_image)", "Contador de caracteres com alertas de limite"],
    howToUseSteps: ["Insira o título, descrição e URL da sua página", "Adicione o link da imagem para redes sociais", "Verifique os limites ideais de caracteres", "Copie o código HTML para o <head> do seu site"]
  },
  "meta-analyzer": {
    name: "Analisador de Meta Tags",
    description: "Audite o cabeçalho HTML e as meta tags do seu site para detectar problemas de SEO e violações de limites.",
    seoTitle: "Analisador de Meta Tags Online - Auditoria SEO On-Page",
    metaDescription: "Cole o código HTML da sua página para inspecionar títulos ausentes, meta descrições duplicadas e problemas de indexação.",
    h1Heading: "Analisador de Meta Tags SEO",
    shortIntro: "Inspecione a seção <head> do seu site para identificar avisos de tamanho de título, ausência de tags canônicas e erros de rastreamento.",
    features: ["Detecção de Title, Meta Description e Canonical", "Análise de limites de caracteres recomendados", "Verificação de tags Open Graph e diretivas robots", "Relatório imediato com recomendações de correção"],
    howToUseSteps: ["Cole o código HTML da seção <head> da sua página", "Clique em Analisar Meta Tags", "Examine as métricas e avisos de SEO", "Aplique as melhorias sugeridas"]
  },
  "keyword-density": {
    name: "Verificador de Densidade de Palavras-Chave",
    description: "Analise a frequência e porcentagem de termos no seu texto para evitar penalizações por excesso de palavras-chave.",
    seoTitle: "Verificador de Densidade de Palavras-Chave Online - Análise SEO de Texto",
    metaDescription: "Calcule a porcentagem de repetição de palavras e frases no seu conteúdo para equilibrar a escrita e melhorar o SEO.",
    h1Heading: "Verificador de Densidade de Palavras-Chave",
    shortIntro: "Cole o texto do seu artigo para avaliar a distribuição dos termos-chave e manter uma densidade natural e otimizada.",
    features: ["Análise de palavras individuais e frases compostas", "Filtro automático de stop words", "Cálculo percentual preciso de densidade", "Alerta visual para sobre-otimização"],
    howToUseSteps: ["Cole o conteúdo do seu artigo no campo de texto", "Ajuste o tamanho mínimo das palavras a filtrar", "Revise a lista de frequência e porcentagens", "Otimize o texto para manter uma densidade ideal (1-2.5%)"]
  },
  "canonical-generator": {
    name: "Gerador de URLs Canônicas",
    description: "Crie tags rel='canonical' precisas para consolidar a autoridade de páginas duplicadas e evitar penalizações no Google.",
    seoTitle: "Gerador de Tags Canônicas rel='canonical' Online",
    metaDescription: "Gere tags de link canônico para indicar aos motores de busca a URL preferencial de suas páginas e evitar conteúdo duplicado.",
    h1Heading: "Gerador de Tags Canônicas rel='canonical'",
    shortIntro: "Gere o código HTML canônico exato para proteger a pontuação de autoridade do seu domínio contra variações de URL e UTMs.",
    features: ["Formatação padrão rel='canonical'", "Suporte a URLs com parâmetros e barras finais", "Processamento rápido e direto no navegador", "Cópia instantânea da tag HTML"],
    howToUseSteps: ["Insira a URL principal e definitiva da sua página", "Verifique o protocolo correto (https://)", "Confira o código HTML canônico gerado", "Cole a tag na seção <head> da página"]
  },
  "hreflang-generator": {
    name: "Gerador de Tags Hreflang",
    description: "Construa tags hreflang multidirecionais para sites multilíngues e segmentação internacional precisa.",
    seoTitle: "Gerador de Tags Hreflang Online - SEO Internacional e Multilíngue",
    metaDescription: "Crie tags rel='alternate' hreflang com códigos de idioma ISO 639-1 e país ISO 3166-1. Perfeito para sites globais.",
    h1Heading: "Gerador de Tags Hreflang Multilíngue",
    shortIntro: "Garanta que o Google exiba a versão correta do seu site com base no país e idioma de cada visitante com tags hreflang.",
    features: ["Suporte a códigos padrão ISO de idiomas e países", "Diretiva x-default para rotas globais padrão", "Geração de marcação recíproca", "Exportação para HTML ou Sitemap XML"],
    howToUseSteps: ["Adicione as URLs de cada idioma e região suportados", "Selecione os códigos de idioma e país correspondentes", "Defina a versão global x-default", "Copie as tags geradas para a seção <head>"]
  },
  "text-to-slug-generator": {
    name: "Gerador de Slugs para URLs",
    description: "Converta títulos e textos em slugs de URL limpos, legíveis e totalmente otimizados para motores de busca.",
    seoTitle: "Gerador de Slugs de URL Online - URLs Amigáveis para SEO",
    metaDescription: "Transforme títulos e frases em slugs amigáveis. Remova acentos, caracteres especiais e palavras desnecessárias instantaneamente.",
    h1Heading: "Gerador de Slugs de URL para SEO",
    shortIntro: "Crie URLs limpas e fáceis de ler a partir dos títulos das suas postagens para melhorar a indexação e a experiência do usuário.",
    features: ["Remoção automática de acentos e caracteres especiais", "Separadores configuráveis (hífens, underlines)", "Opção para remoção de stop words", "Conversão automática para minúsculas"],
    howToUseSteps: ["Digite ou cole o título do seu post ou página", "Selecione as opções de separador e formatação", "Visualize o slug limpo em tempo real", "Copie o slug pronto para o seu CMS ou projeto"]
  }
};

// ==========================================
// GERMAN (DE) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "XML-Sitemap-Generator",
    description: "Erstellen Sie standardkonforme XML-Sitemaps für Google, Bing und andere Suchmaschinen mit Prioritäten und Aktualisierungsintervallen.",
    seoTitle: "Kostenloser XML-Sitemap-Generator Online - SEO-Optimierung",
    metaDescription: "Erstellen Sie im Handumdrehen gültige XML-Sitemaps für Ihre Website. Legen Sie Änderungsdaten, Frequenzen und Prioritäten fest.",
    h1Heading: "XML-Sitemap-Generator Online",
    shortIntro: "Erstellen Sie eine professionelle sitemap.xml-Datei, damit Crawler von Suchmaschinen alle Seiten Ihres Webauftritts schnell erfassen.",
    features: ["Konform mit dem sitemaps.org-Standard", "Optionen für changefreq, priority und lastmod", "Stapelverarbeitung für mehrere Webadressen", "1-Klick-Download der XML-Datei"],
    howToUseSteps: ["Geben Sie die URLs Ihrer Website ein", "Legen Sie Aktualisierungshäufigkeit und Priorität fest", "Überprüfen Sie die XML-Struktur in der Vorschau", "Kopieren Sie den Code oder laden Sie die sitemap.xml herunter"]
  },
  "robots-txt": {
    name: "Robots.txt-Generator",
    description: "Erstellen Sie optimierte robots.txt-Anweisungen zur präzisen Steuerung von Googlebot, Bingbot und Web-Crawlern.",
    seoTitle: "Robots.txt-Generator Online - Crawling- & Indexierungssteuerung",
    metaDescription: "Generieren Sie eine individuelle robots.txt-Datei zur Steuerung von Suchmaschinen, zum Ausschluss von Bots und zum Schutz privater Pfade.",
    h1Heading: "Robots.txt-Generator Online",
    shortIntro: "Definieren Sie saubere Allow-, Disallow- und Sitemap-Direktiven zur gezielten Steuerung von Suchmaschinen-Crawlern.",
    features: ["Unterstützung für spezifische User-Agents", "Allow-, Disallow- und Crawl-Delay-Anweisungen", "Automatische Einbindung von Sitemap-Links", "Syntax-Prüfung in Echtzeit"],
    howToUseSteps: ["Wählen Sie die relevanten Crawler und Bots aus", "Fügen Sie zu erlaubende oder sperrende Pfade hinzu", "Geben Sie die URL Ihrer sitemap.xml an", "Laden Sie die fertige robots.txt-Datei herunter"]
  },
  "meta-tag": {
    name: "Meta-Tag-Generator",
    description: "Erstellen Sie vollständige HTML-Meta-Tags, Open-Graph-Tags und Twitter Cards für maximale Klickraten und Social-Sharing.",
    seoTitle: "Meta-Tag-Generator Online - Open Graph & Twitter Cards für SEO",
    metaDescription: "Generieren Sie optimierte Meta-Tags für Suchmaschinen und soziale Netzwerke. Live-Vorschau von Google-Suchergebnissen.",
    h1Heading: "Meta-Tag- & Open-Graph-Generator",
    shortIntro: "Erstellen Sie überzeugende Titel, Beschreibungen und Social-Media-Tags für ein besseres Google-Ranking und mehr Klicks.",
    features: ["Erstellung von Title, Description und Keywords", "Vollständige Open-Graph-Tags für Facebook & LinkedIn", "Twitter Cards (summary, large image)", "Zeichenzähler mit Längenempfehlungen"],
    howToUseSteps: ["Geben Sie Titel, Beschreibung und URL der Seite ein", "Hinterlegen Sie ein Vorschaubild für soziale Medien", "Prüfen Sie die empfohlenen Zeichenbegrenzungen", "Fügen Sie den generierten HTML-Code in den <head> ein"]
  },
  "meta-analyzer": {
    name: "Meta-Tag-Analyzer",
    description: "Prüfen und analysieren Sie die HTML-Meta-Tags Ihrer Website auf SEO-Probleme und Längenüberschreitungen.",
    seoTitle: "Meta-Tag-Analyzer Online - On-Page-SEO-Audit",
    metaDescription: "Fügen Sie den HTML-Code Ihrer Seite ein, um fehlende Titel, doppelte Beschreibungen und Indexierungsprobleme zu analysieren.",
    h1Heading: "SEO Meta-Tag-Analyzer",
    shortIntro: "Überprüfen Sie Ihren <head>-Bereich auf fehlerhafte Titel-Längen, fehlende Canonical-Tags und Crawler-Blockaden.",
    features: ["Erkennung von Title, Description und Canonical", "Längenanalyse basierend auf Best Practices", "Überprüfung von Open-Graph- und Robots-Tags", "Direkter Optimierungsbericht"],
    howToUseSteps: ["Fügen Sie den HTML-Code des <head>-Bereichs ein", "Klicken Sie auf Meta-Tags analysieren", "Überprüfen Sie Warnungen und Kennzahlen", "Setzen Sie die vorgeschlagenen Optimierungen um"]
  },
  "keyword-density": {
    name: "Keyword-Dichte-Prüfer",
    description: "Analysieren Sie Begriffshäufigkeiten in Ihren Texten, um Überoptimierung (Keyword-Stuffing) effektiv zu vermeiden.",
    seoTitle: "Keyword-Dichte-Rechner Online - Textanalyse für SEO",
    metaDescription: "Berechnen Sie die prozentuale Häufigkeit von Wörtern und Phrasen in Ihren Artikeln für eine ausgewogene SEO-Optimierung.",
    h1Heading: "Keyword-Dichte-Prüfer & Analyse",
    shortIntro: "Fügen Sie Ihren Textentwurf ein, um die Verteilung wichtiger Suchbegriffe zu prüfen und ein natürliches Schriftbild zu sichern.",
    features: ["Analyse einzelner Wörter und Wortkombinationen", "Automatischer Stoppwort-Filter", "Exakte prozentuale Dichteberechnung", "Warnung vor Keyword-Überoptimierung"],
    howToUseSteps: ["Fügen Sie den Text Ihres Artikels ein", "Passen Sie die minimale Wortlänge an", "Prüfen Sie die Tabelle der häufigsten Begriffe", "Optimieren Sie den Text auf eine Dichte von 1-2.5%"]
  },
  "canonical-generator": {
    name: "Canonical-Tag-Generator",
    description: "Erstellen Sie präzise rel='canonical'-Tags zur Vermeidung von Duplicate Content und zur Stärkung Ihrer Seitenautorität.",
    seoTitle: "Canonical-Tag-Generator rel='canonical' Online",
    metaDescription: "Generieren Sie Canonical-Link-Tags, um Suchmaschinen die bevorzugte Originalversion einer URL mitzuteilen.",
    h1Heading: "Canonical-Tag-Generator rel='canonical'",
    shortIntro: "Erstellen Sie den passenden HTML-Code, um das Google-Ranking Ihrer Hauptseiten bei URL-Parametern und Varianten zu schützen.",
    features: ["Standardkonforme rel='canonical'-Formatierung", "Berücksichtigung von HTTP/HTTPS und Trailing Slashes", "Schnelle clientseitige Verarbeitung", "Einfaches Kopieren des HTML-Snippets"],
    howToUseSteps: ["Geben Sie die kanonische Haupt-URL der Seite ein", "Überprüfen Sie Protokoll und Schreibweise", "Prüfen Sie den generierten HTML-Tag", "Fügen Sie den Tag in den <head>-Bereich Ihrer Website ein"]
  },
  "hreflang-generator": {
    name: "Hreflang-Tag-Generator",
    description: "Erstellen Sie wechselseitige hreflang-Tags für mehrsprachige und international ausgerichtete Websites.",
    seoTitle: "Hreflang-Tag-Generator Online - Internationales SEO",
    metaDescription: "Erstellen Sie korrekte rel='alternate' hreflang-Tags mit ISO-Sprach- und Ländercodes für globale Webauftritte.",
    h1Heading: "Hreflang-Tag-Generator für Mehrsprachigkeit",
    shortIntro: "Sorgen Sie dafür, dass Google Nutzern stets die regional und sprachlich passende Version Ihrer Website anzeigt.",
    features: ["Unterstützung von ISO 639-1 Sprach- und ISO 3166-1 Ländercodes", "Integrierte x-default-Direktive für Standardseiten", "Gegenseitige Tag-Verlinkung", "Export für HTML oder XML-Sitemaps"],
    howToUseSteps: ["Fügen Sie URLs für alle Sprachversionen hinzu", "Wählen Sie die zutreffenden Sprach- und Ländercodes", "Legen Sie die Standardseite (x-default) fest", "Kopieren Sie die Tags in den <head> aller Sprachvarianten"]
  },
  "text-to-slug-generator": {
    name: "URL-Slug-Generator",
    description: "Verwandeln Sie Überschriften und Fließtexte in suchmaschinenfreundliche, saubere und lesbare URL-Slugs.",
    seoTitle: "URL-Slug-Generator Online - SEO-freundliche URLs erstellen",
    metaDescription: "Wandeln Sie Text in saubere URL-Slugs um. Entfernt Umlaute, Sonderzeichen und Stoppwörter automatisch.",
    h1Heading: "SEO-URL-Slug-Generator",
    shortIntro: "Erstellen Sie aus Blog-Titeln und Produktnamen saubere Web-Adressen für bessere Nutzerfreundlichkeit und Indexierung.",
    features: ["Automatische Umwandlung von Umlauten (ä -> ae usw.)", "Wählbare Trennzeichen (Bindestrich, Unterstrich)", "Entfernung von Füllwörtern (Stop Words)", "Automatische Kleinschreibung"],
    howToUseSteps: ["Geben Sie den Titel oder Text ein", "Wählen Sie das gewünschte Trennzeichen", "Sehen Sie das bereinigte Ergebnis sofort in Echtzeit", "Kopieren Sie den Slug für Ihr CMS oder Projekt"]
  }
};

// ==========================================
// FRENCH (FR) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "Générateur de Sitemap XML",
    description: "Générez des sitemaps XML conformes aux standards de Google, Bing et autres moteurs de recherche avec priorités et fréquences.",
    seoTitle: "Générateur de Sitemap XML Gratuit en Ligne - Optimisation SEO",
    metaDescription: "Créez des fichiers sitemap.xml valides pour votre site en quelques secondes. Définissez les dates de modification et priorités.",
    h1Heading: "Générateur de Sitemap XML en Ligne",
    shortIntro: "Créez un fichier sitemap.xml structuré pour aider les robots d'indexation à découvrir et indexer toutes les pages de votre site.",
    features: ["Conforme aux spécifications sitemaps.org", "Gestion de changefreq, priority et lastmod", "Génération par lot de multiples URL", "Téléchargement immédiat du fichier XML"],
    howToUseSteps: ["Entrez ou collez les URL de votre site", "Définissez la fréquence de mise à jour et la priorité", "Vérifiez la structure XML générée", "Téléchargez ou copiez votre fichier sitemap.xml"]
  },
  "robots-txt": {
    name: "Générateur de Robots.txt",
    description: "Créez des directives robots.txt sur mesure pour contrôler l'exploration par Googlebot, Bingbot et les robots web.",
    seoTitle: "Générateur de Robots.txt en Ligne - Contrôle de l'Indexation SEO",
    metaDescription: "Générez un fichier robots.txt clair pour guider les moteurs de recherche, bloquer les robots indésirables et sécuriser vos répertoires.",
    h1Heading: "Générateur de Fichier Robots.txt",
    shortIntro: "Définissez des règles Allow, Disallow et l'emplacement de votre sitemap pour contrôler l'exploration de votre site.",
    features: ["Support pour User-agents spécifiques (Googlebot, Bingbot, etc.)", "Directives Allow, Disallow et Crawl-delay", "Liaison automatique de l'URL du Sitemap", "Validation instantanée de la syntaxe"],
    howToUseSteps: ["Sélectionnez les robots d'indexation concernés", "Ajoutez les chemins à autoriser ou interdire", "Indiquez l'URL de votre sitemap.xml", "Téléchargez votre fichier robots.txt"]
  },
  "meta-tag": {
    name: "Générateur de Balises Meta",
    description: "Créez des balises meta HTML complètes, Open Graph et Twitter Cards pour maximiser le taux de clics et le partage social.",
    seoTitle: "Générateur de Meta Tags SEO en Ligne - Open Graph & Twitter Cards",
    metaDescription: "Générez des balises meta optimisées pour les moteurs de recherche et les réseaux sociaux. Aperçu en temps réel des résultats Google.",
    h1Heading: "Générateur de Balises Meta & Open Graph",
    shortIntro: "Rédigez des titres percutants, des meta descriptions et des balises sociales pour améliorer votre visibilité sur Google.",
    features: ["Génération de Title, Description et Keywords", "Balises Open Graph complètes pour Facebook et LinkedIn", "Twitter Cards (summary, large image)", "Compteur de caractères avec seuils conseillés"],
    howToUseSteps: ["Renseignez le titre, la description et l'URL de la page", "Ajoutez le lien de l'image de partage", "Contrôlez les limites de caractères recommandées", "Copiez le code HTML dans l'en-tête <head>"]
  },
  "meta-analyzer": {
    name: "Analyseur de Balises Meta",
    description: "Auditez et analysez le code d'en-tête HTML de votre page pour détecter les erreurs SEO et les longueurs excessives.",
    seoTitle: "Analyseur de Meta Tags en Ligne - Audit SEO On-Page",
    metaDescription: "Collez le code HTML de votre page pour identifier les titres manquants, descriptions en double et problèmes d'indexation.",
    h1Heading: "Analyseur de Balises Meta SEO",
    shortIntro: "Inspectez la section <head> de vos pages pour repérer les anomalies de longueur de titre et l'absence de balises canoniques.",
    features: ["Détection des balises Title, Description et Canonical", "Analyse de conformité des longueurs de texte", "Vérification des balises Open Graph et robots", "Rapport instantané de recommandations"],
    howToUseSteps: ["Collez le code HTML de la section <head> de votre page", "Cliquez sur Analyser les Meta Tags", "Examinez les avertissements et indicateurs", "Appliquez les corrections recommandées"]
  },
  "keyword-density": {
    name: "Vérificateur de Densité de Mots-Clés",
    description: "Analysez la répétition et le pourcentage de mots dans vos textes pour éviter les pénalités de sur-optimisation SEO.",
    seoTitle: "Vérificateur de Densité de Mots-Clés en Ligne - Analyse de Texte SEO",
    metaDescription: "Calculez la fréquence des mots et expressions clés dans vos articles pour préserver un équilibre éditorial optimal.",
    h1Heading: "Vérificateur de Densité de Mots-Clés",
    shortIntro: "Collez votre texte pour mesurer la fréquence d'apparition de vos expressions cibles et garantir une rédaction naturelle.",
    features: ["Analyse des mots simples et expressions de 2-3 mots", "Filtrage automatique des mots vides (stop words)", "Calcul exact des pourcentages de densité", "Alerte en cas de sur-optimisation"],
    howToUseSteps: ["Collez le contenu de votre article dans l'éditeur", "Ajustez la longueur minimale des mots à analyser", "Consultez le tableau des fréquences et pourcentages", "Ajustez le texte pour une densité idéale (1-2.5%)"]
  },
  "canonical-generator": {
    name: "Générateur d'URL Canonique",
    description: "Créez des balises rel='canonical' précises pour consolider l'autorité de vos pages et éviter le duplicate content.",
    seoTitle: "Générateur de Balise Canonique rel='canonical' en Ligne",
    metaDescription: "Générez des balises canoniques pour indiquer aux moteurs de recherche l'URL officielle de chaque page de votre site.",
    h1Heading: "Générateur de Balise rel='canonical'",
    shortIntro: "Générez le code HTML canonique exact pour protéger le positionnement de votre domaine face aux paramètres d'URL.",
    features: ["Formatage conforme rel='canonical'", "Prise en compte des protocoles HTTP/HTTPS et slashes", "Traitement rapide et direct dans le navigateur", "Copie instantanée du snippet HTML"],
    howToUseSteps: ["Indiquez l'URL principale et officielle de la page", "Vérifiez la structure et le protocole", "Consultez le code HTML généré", "Insérez la balise dans la balise <head> de la page"]
  },
  "hreflang-generator": {
    name: "Générateur de Balises Hreflang",
    description: "Construisez des balises hreflang croisées pour les sites multilingues et le ciblage géographique international.",
    seoTitle: "Générateur de Balises Hreflang en Ligne - SEO International",
    metaDescription: "Créez des balises rel='alternate' hreflang conformes avec codes ISO de langue et de pays pour sites multilingues.",
    h1Heading: "Générateur de Balises Hreflang Multilingue",
    shortIntro: "Assurez-vous que Google propose la version linguistique et régionale appropriée à chaque visiteur avec des balises hreflang.",
    features: ["Support des codes ISO de langue et de pays", "Directive x-default pour les versions universelles", "Liaison bidirectionnelle des variantes", "Exportation pour code HTML ou Sitemap XML"],
    howToUseSteps: ["Ajoutez les URL correspondant à chaque langue et pays", "Sélectionnez les codes ISO associés", "Définissez la version par défaut x-default", "Copiez les balises dans l'en-tête de chaque page"]
  },
  "text-to-slug-generator": {
    name: "Générateur de Slugs pour URL",
    description: "Transformez vos titres et textes en slugs d'URL propres, lisibles et optimisés pour le référencement naturel.",
    seoTitle: "Générateur de Slugs d'URL en Ligne - URLs Optimisées pour le SEO",
    metaDescription: "Convertissez du texte en slugs d'URL clairs. Supprime les accents, caractères spéciaux et mots inutiles en un clic.",
    h1Heading: "Générateur de Slugs d'URL pour le SEO",
    shortIntro: "Créez des adresses web épurées et lisibles à partir de vos titres d'articles pour améliorer votre référencement.",
    features: ["Suppression automatique des accents et caractères spéciaux", "Séparateurs configurables (tirets, underscores)", "Option de suppression des mots vides", "Conversion automatique en minuscules"],
    howToUseSteps: ["Saisissez ou collez le titre de votre page", "Choisissez le séparateur et les options de formatage", "Visualisez le slug optimisé en temps réel", "Copiez l'URL pour votre CMS ou site web"]
  }
};
