import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// SPANISH (ES) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "Convertidor de HTML a PDF",
    description: "Convierte código HTML y páginas web a documentos PDF limpios con soporte de estilos CSS, márgenes y formato A4.",
    seoTitle: "Convertidor de HTML a PDF Online Gratis - Exportar a PDF",
    metaDescription: "Convierte código HTML, CSS o páginas completas en archivos PDF listos para imprimir. Rápido, privado y con vista previa en tiempo real.",
    h1Heading: "Convertidor de HTML a PDF Online",
    shortIntro: "Renderiza y exporta tu código HTML y CSS a documentos PDF de alta fidelidad directamente en tu navegador.",
    features: [
      "Exportación en formatos A4, Carta y tamaños personalizados",
      "Soporte completo para estilos CSS y diseño adaptable",
      "Vista previa en tiempo real antes de descargar",
      "Procesamiento 100% en el navegador sin subir datos a servidores"
    ],
    howToUseSteps: [
      "Pega tu código HTML y CSS en el editor o escribe directamente.",
      "Ajusta los márgenes, orientación (vertical/horizontal) y tamaño de página.",
      "Previsualiza el diseño y haz clic en 'Descargar PDF'."
    ]
  },
  "json-formatter": {
    name: "Formateador y Embellecedor JSON",
    description: "Formatea, embellece, valida y minifica código JSON con resaltado de sintaxis y vista de árbol interactiva.",
    seoTitle: "Formateador JSON Online Gratis - Embellecer y Validar JSON",
    metaDescription: "Formatea, embellece y valida JSON desordenado al instante. Corrige errores de sintaxis, colapsa nodos y copia el código limpio.",
    h1Heading: "Formateador y Embellecedor de JSON Online",
    shortIntro: "Limpia y estructura datos JSON complejos con sangría personalizable, visor de árbol y validación de sintaxis en tiempo real.",
    features: [
      "Sangría configurable (2 espacios, 4 espacios o tabulaciones)",
      "Visor de árbol interactivo con plegado de nodos",
      "Modo de minificación de un solo clic para producción",
      "Detección y resaltado de errores de sintaxis en tiempo real"
    ],
    howToUseSteps: [
      "Pega tu cadena JSON sin procesar en el panel de entrada.",
      "Selecciona la sangría deseada y haz clic en 'Formatear'.",
      "Explora la estructura en el visor o copia el JSON formateado."
    ]
  },
  "json-validator": {
    name: "Validador de JSON y Linter",
    description: "Valida la sintaxis de archivos JSON según los estándares RFC 8259, detectando errores de comas, llaves y tipos de datos.",
    seoTitle: "Validador JSON Online - Comprobar Sintaxis y Errores",
    metaDescription: "Valida la sintaxis de tu JSON al instante. Detecta comas sobrantes, llaves faltantes y caracteres inválidos con mensajes de error precisos.",
    h1Heading: "Validador de JSON Online Gratis",
    shortIntro: "Comprueba y audita la validez de cualquier estructura JSON con detección milimétrica de errores de línea y columna.",
    features: [
      "Validación instantánea según el estándar RFC 8259",
      "Ubicación exacta de errores con número de línea y columna",
      "Soporte para JSON grandes con análisis optimizado",
      "Limpieza y reparación rápida de errores comunes"
    ],
    howToUseSteps: [
      "Pega tu JSON en el área de texto de validación.",
      "Observa el indicador de estado en tiempo real (Válido / Inválido).",
      "Si hay errores, consulta la línea señalada para corregirlos al instante."
    ]
  },
  "html-formatter": {
    name: "Formateador y Minificador HTML",
    description: "Embellece, formatea y minifica código HTML eliminando espacios redundantes y organizando la jerarquía de etiquetas.",
    seoTitle: "Formateador HTML Online - Embellecer y Minificar HTML",
    metaDescription: "Formatea y optimiza tu código HTML. Embellece la sangría o minifica el marcado para acelerar la carga web.",
    h1Heading: "Formateador y Minificador de HTML",
    shortIntro: "Organiza tu marcado HTML con una estructura jerárquica clara o comprímelo para un rendimiento web óptimo.",
    features: [
      "Embellecimiento automático de etiquetas anidadas",
      "Minificación de código para reducir el tamaño del archivo",
      "Preservación de etiquetas de script y estilo",
      "Copia rápida y descarga del código procesado"
    ],
    howToUseSteps: [
      "Ingresa tu código HTML en el editor.",
      "Elige 'Embellecer' para ordenar la sangría o 'Minificar' para comprimir.",
      "Copia el resultado limpio con un solo clic."
    ]
  },
  "js-minifier": {
    name: "Minificador de JavaScript",
    description: "Comprime y minifica código JavaScript eliminando comentarios, espacios en blanco y optimizando variables.",
    seoTitle: "Minificador JS Online Gratis - Comprimir Código JavaScript",
    metaDescription: "Minifica tu código JavaScript al instante. Reduce el peso de tus scripts eliminando comentarios y espacios innecesarios.",
    h1Heading: "Minificador de JavaScript Online",
    shortIntro: "Reduce el peso de tus archivos JavaScript para maximizar la velocidad de carga de tus páginas web y aplicaciones.",
    features: [
      "Eliminación de comentarios y espacios en blanco redundantes",
      "Cálculo de porcentaje de compresión y ahorro en bytes",
      "Modo de des-minificación y embellecimiento rápido",
      "Procesamiento seguro 100% en el cliente"
    ],
    howToUseSteps: [
      "Pega tu código JavaScript en el panel de entrada.",
      "Haz clic en 'Minificar' para procesar el código.",
      "Verifica el ahorro de tamaño y copia el script optimizado."
    ]
  },
  "base64-encoder": {
    name: "Codificador Base64 Online",
    description: "Codifica texto plano, cadenas UTF-8 y caracteres especiales en formato Base64 de forma rápida y segura.",
    seoTitle: "Codificador Base64 Online Gratis - Convertir Texto a Base64",
    metaDescription: "Convierte cualquier texto o cadena a formato Base64 al instante. Compatible con caracteres especiales UTF-8 y codificación segura.",
    h1Heading: "Codificador Base64 Online",
    shortIntro: "Transforma cadenas de texto y datos binarios a representación Base64 estándar o URL-safe directamente en tu navegador.",
    features: [
      "Codificación instantánea de texto a Base64",
      "Soporte completo para caracteres internacionales UTF-8",
      "Opción para formato Base64 estándar o URL-Safe",
      "Copia con un clic al portapapeles"
    ],
    howToUseSteps: [
      "Escribe o pega el texto que deseas codificar en la caja de entrada.",
      "La cadena Base64 se genera automáticamente en tiempo real.",
      "Haz clic en 'Copiar' para usar el resultado."
    ]
  },
  "base64-decoder": {
    name: "Decodificador Base64 Online",
    description: "Decodifica cadenas Base64 a texto legible y recupera el contenido original con soporte completo para UTF-8.",
    seoTitle: "Decodificador Base64 Online Gratis - Convertir Base64 a Texto",
    metaDescription: "Decodifica cadenas Base64 a texto plano legible al instante. Soporta codificación estándar y URL-safe con validación automática.",
    h1Heading: "Decodificador Base64 Online",
    shortIntro: "Convierte cadenas codificadas en Base64 de vuelta a su texto original en milisegundos con total seguridad y privacidad.",
    features: [
      "Decodificación instantánea en tiempo real",
      "Detección automática de errores en cadenas no válidas",
      "Soporte para cadenas URL-safe y Base64 tradicionales",
      "100% privado: ningún dato sale de tu navegador"
    ],
    howToUseSteps: [
      "Pega la cadena Base64 en el área de texto.",
      "El texto decodificado aparecerá inmediatamente en el panel de resultados.",
      "Copia el texto plano resultante con un solo clic."
    ]
  },
  "url-encoder-decoder": {
    name: "Codificador y Decodificador de URL",
    description: "Codifica y decodifica URLs y parámetros de consulta (query strings) con escape de caracteres especiales y formato RFC 3986.",
    seoTitle: "Codificador y Decodificador URL Online - Percent Encoding",
    metaDescription: "Codifica y decodifica componentes URL y query strings. Convierte caracteres especiales a formato %XX o decodifícalos a texto legible.",
    h1Heading: "Codificador y Decodificador de URL",
    shortIntro: "Manipula y sanitiza direcciones web y parámetros de consulta mediante codificación por porcentaje (Percent-encoding) estándar.",
    features: [
      "Modos de codificación completa de URL (encodeURI) y de componentes (encodeURIComponent)",
      "Decodificación bidireccional instantánea",
      "Manejo de caracteres internacionales y símbolos especiales",
      "Inspector de parámetros de consulta (query string breakdown)"
    ],
    howToUseSteps: [
      "Introduce la URL o texto en el campo superior.",
      "Selecciona la operación: 'Codificar' o 'Decodificar'.",
      "Copia el resultado procesado para usarlo en tus enlaces o APIs."
    ]
  },
  "md5-generator": {
    name: "Generador de Hash MD5",
    description: "Calcula hashes criptográficos MD5 de 128 bits a partir de cualquier texto o cadena con salida en mayúsculas o minúsculas.",
    seoTitle: "Generador de Hash MD5 Online Gratis - Crear Hash MD5",
    metaDescription: "Genera hashes MD5 seguros a partir de cadenas de texto al instante. Compara sumas de verificación y copia el hash de 32 caracteres.",
    h1Heading: "Generador de Hash MD5 Online",
    shortIntro: "Genera sumas de verificación y firmas MD5 de 32 caracteres hexadecimales de forma instantánea y privada en tu navegador.",
    features: [
      "Generación instantánea de hash MD5 de 32 caracteres",
      "Opciones de salida en minúsculas y mayúsculas",
      "Cálculo en tiempo real a medida que escribes",
      "Procesamiento local sin conexión a servidores externos"
    ],
    howToUseSteps: [
      "Ingresa el texto o secreto en el campo de entrada.",
      "El hash MD5 correspondiente se calculará automáticamente.",
      "Haz clic en el botón de copia para usar el hash generado."
    ]
  },
  "sha-generator": {
    name: "Generador de Hash SHA (SHA-1, SHA-256, SHA-512)",
    description: "Genera hashes criptográficos seguros SHA-1, SHA-256 y SHA-512 utilizando la Web Crypto API nativa.",
    seoTitle: "Generador de Hash SHA-256 y SHA-1 Online Gratis",
    metaDescription: "Calcula hashes criptográficos SHA-256, SHA-1 y SHA-512 al instante con la API criptográfica nativa del navegador.",
    h1Heading: "Generador de Hash SHA-256 / SHA-1",
    shortIntro: "Crea sumas de verificación criptográficas seguras y digests SHA con máxima precisión y rendimiento nativo.",
    features: [
      "Soporte para algoritmos SHA-1, SHA-256, SHA-384 y SHA-512",
      "Aceleración nativa con Web Crypto API del navegador",
      "Soporte de salida hexadecimal y Base64",
      "Totalmente seguro y sin transmisión de datos"
    ],
    howToUseSteps: [
      "Escribe o pega el texto en el campo de origen.",
      "Selecciona el algoritmo de hash deseado (por ejemplo, SHA-256).",
      "Copia el digest hexadecimal resultante."
    ]
  },
  "uuid-generator": {
    name: "Generador de UUID / GUID v4",
    description: "Genera identificadores únicos universales (UUID / GUID) v4 criptográficamente seguros en lote con opciones de formato.",
    seoTitle: "Generador de UUID v4 Online Gratis - Crear GUIDs en Lote",
    metaDescription: "Genera UUIDs y GUIDs versión 4 aleatorios y seguros. Genera identificadores únicos individuales o en lotes con mayúsculas y guiones.",
    h1Heading: "Generador de UUID / GUID Online",
    shortIntro: "Produce identificadores únicos universales (UUID v4) de alta entropía según el estándar RFC 4122 para bases de datos y APIs.",
    features: [
      "Generación masiva en lote (de 1 a 500 UUIDs a la vez)",
      "Opciones de formato con guiones, sin guiones, mayúsculas y minúsculas",
      "Generación con aleatoriedad criptográfica (crypto.getRandomValues)",
      "Descarga como archivo de texto o copia rápida al portapapeles"
    ],
    howToUseSteps: [
      "Elige la cantidad de UUIDs que necesitas generar.",
      "Configura las opciones de formato (guiones, mayúsculas, llaves).",
      "Haz clic en 'Generar UUIDs' y copia la lista completa."
    ]
  },
  "color-converter": {
    name: "Convertidor de Color (HEX, RGB, HSL, CMYK)",
    description: "Convierte códigos de color entre formatos HEX, RGB, HSL, HSV y CMYK con selector visual y cálculo de contraste.",
    seoTitle: "Convertidor de Color Online Gratis - HEX a RGB, HSL, CMYK",
    metaDescription: "Convierte valores de color entre HEX, RGB, HSL y CMYK al instante. Incluye selector interactivo, vista previa y paletas relacionadas.",
    h1Heading: "Convertidor de Color HEX, RGB y HSL",
    shortIntro: "Transforma y sincroniza valores de color entre todos los formatos de diseño web con selector interactivo y códigos CSS.",
    features: [
      "Conversión bidireccional instantánea entre HEX, RGB, HSL, HSV y CMYK",
      "Selector de color visual e interactivo",
      "Generación de códigos CSS listos para copiar",
      "Calculadora de contraste de texto y accesibilidad WCAG"
    ],
    howToUseSteps: [
      "Ingresa cualquier código de color (por ejemplo, #3B82F6 o rgb(59, 130, 246)).",
      "O utiliza el selector visual para elegir el tono deseado.",
      "Copia los valores convertidos en el formato que requiera tu proyecto."
    ]
  },
  "github-zip-uploader": {
    name: "Cargador de ZIP a GitHub",
    description: "Sube y confirma proyectos ZIP directamente en repositorios de GitHub sin Git CLI desde móvil o escritorio.",
    seoTitle: "Cargador de ZIP a GitHub Online Gratis - Subir Archivos ZIP a Repositorio",
    metaDescription: "Sube archivos ZIP a GitHub directamente desde tu navegador móvil o escritorio. Sin instalar Git CLI. Commit atómico rápido y 100% seguro.",
    h1Heading: "Cargador de ZIP a GitHub Online",
    shortIntro: "Extrae y confirma archivos ZIP directamente en cualquier repositorio y rama de GitHub desde tu móvil o PC.",
    features: [
      "100% en el navegador sin subir tus archivos ni tokens a servidores intermedios",
      "Compatible con móviles: sube proyectos completos desde el explorador de archivos de Android o iOS",
      "Commit atómico único a través de la API Git Data de GitHub",
      "Filtro inteligente para omitir .DS_Store, __MACOSX y archivos temporales"
    ],
    howToUseSteps: [
      "Introduce tu Personal Access Token (PAT) de GitHub con permiso de repositorio.",
      "Indica el repositorio objetivo y la rama de destino.",
      "Selecciona o arrastra tu archivo ZIP desde tu dispositivo.",
      "Haz clic en 'Confirmar y Subir a GitHub' para realizar el commit."
    ],
    benefits: [
      "Sin necesidad de Git CLI ni comandos de terminal",
      "Máxima privacidad y rapidez con llamadas directas a api.github.com",
      "Enlace directo al nuevo commit y a la rama del repositorio"
    ],
    useCases: [
      "Desarrolladores y estudiantes que programan desde teléfonos o tabletas",
      "Subida rápida de plantillas web, proyectos descargados o temas ZIP",
      "Subida de proyectos desde ordenadores restringidos o Chromebooks"
    ],
    faqs: [
      {
        question: "¿Es seguro subir mis archivos ZIP a GitHub con esta herramienta?",
        answer: "Sí, es 100% seguro. Todo se procesa en la memoria de tu navegador y se envía directamente a api.github.com sin intermediarios."
      },
      {
        question: "¿Qué permisos necesita el token de GitHub?",
        answer: "Para repositorios privados se requiere el permiso 'repo'. Para repositorios públicos basta con 'public_repo'."
      }
    ]
  }
};

// ==========================================
// PORTUGUESE (PT) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "Conversor de HTML para PDF",
    description: "Converta código HTML e páginas web em documentos PDF de alta qualidade com suporte a CSS, margens e formato A4.",
    seoTitle: "Conversor de HTML para PDF Online Grátis - Exportar PDF",
    metaDescription: "Converta HTML e CSS em arquivos PDF prontos para impressão. Rápido, privado e com pré-visualização em tempo real.",
    h1Heading: "Conversor de HTML para PDF Online",
    shortIntro: "Renderize e exporte seus documentos HTML e CSS para PDF com máxima fidelidade visual diretamente no navegador.",
    features: [
      "Formatos A4, Carta e dimensões personalizadas",
      "Suporte completo a estilos CSS e tipografia",
      "Pré-visualização ao vivo antes do download",
      "Processamento 100% no navegador sem envio a servidores"
    ],
    howToUseSteps: [
      "Cole seu código HTML e CSS no editor.",
      "Ajuste as margens, orientação e tamanho da página.",
      "Visualize o resultado e clique em 'Baixar PDF'."
    ]
  },
  "json-formatter": {
    name: "Formatador e Embelezador de JSON",
    description: "Formate, embeleze, valide e minifique código JSON com destaque de sintaxe e visualizador em árvore interativo.",
    seoTitle: "Formatador JSON Online Grátis - Embelezar e Validar JSON",
    metaDescription: "Formate e valide JSON desorganizado instantaneamente. Corrija erros de sintaxe, recolha nós e copie o código limpo.",
    h1Heading: "Formatador e Embelezador de JSON Online",
    shortIntro: "Organize estruturas JSON complexas com indentação configurável, visualizador em árvore e validação em tempo real.",
    features: [
      "Indentação personalizável (2 espaços, 4 espaços ou tabulações)",
      "Visualizador em árvore com nós expansíveis",
      "Minificação em um clique para produção",
      "Destaque de erros de sintaxe em tempo real"
    ],
    howToUseSteps: [
      "Cole o código JSON bruto no painel de entrada.",
      "Escolha o nível de indentação e clique em 'Formatar'.",
      "Explore a árvore de dados ou copie o JSON formatado."
    ]
  },
  "json-validator": {
    name: "Validador de JSON e Linter",
    description: "Valide a conformidade da sintaxe JSON com o padrão RFC 8259, detectando vírgulas extras, chaves ausentes e erros.",
    seoTitle: "Validador JSON Online - Verificar Sintaxe e Erros",
    metaDescription: "Valide seu JSON instantaneamente. Encontre erros de sintaxe com indicação exata de linha e coluna.",
    h1Heading: "Validador de JSON Online Grátis",
    shortIntro: "Verifique a conformidade de qualquer estrutura JSON com localização milimétrica de erros no navegador.",
    features: [
      "Validação em tempo real conforme RFC 8259",
      "Indicação exata do número da linha e coluna do erro",
      "Suporte a arquivos JSON volumosos",
      "Privacidade total sem envio de dados"
    ],
    howToUseSteps: [
      "Cole o JSON na caixa de validação.",
      "Verifique o status imediato (Válido / Inválido).",
      "Corrija os erros apontados na linha indicada."
    ]
  },
  "html-formatter": {
    name: "Formatador e Minificador de HTML",
    description: "Embeleze e minifique código HTML, organizando a hierarquia de tags ou reduzindo o tamanho do arquivo.",
    seoTitle: "Formatador HTML Online - Embelezar e Minificar HTML",
    metaDescription: "Formate e otimize seu código HTML. Embeleze a indentação ou minifique o código para carregamento ultrarrápido.",
    h1Heading: "Formatador e Minificador de HTML",
    shortIntro: "Organize seu código HTML com estrutura hierárquica clara ou comprima-o para melhor desempenho web.",
    features: [
      "Indentação automática de tags aninhadas",
      "Minificação para redução de tamanho de arquivo",
      "Preservação de tags de script e estilo",
      "Cópia rápida com um clique"
    ],
    howToUseSteps: [
      "Insira o código HTML no editor.",
      "Clique em 'Embelezar' para formatar ou 'Minificar' para comprimir.",
      "Copie o resultado limpo imediatamente."
    ]
  },
  "js-minifier": {
    name: "Minificador de JavaScript",
    description: "Comprima e minifique código JavaScript removendo comentários e espaços desnecessários para carregamento rápido.",
    seoTitle: "Minificador JS Online Grátis - Comprimir JavaScript",
    metaDescription: "Minifique seu código JavaScript instantaneamente. Reduza o peso dos scripts para máxima velocidade de carregamento.",
    h1Heading: "Minificador de JavaScript Online",
    shortIntro: "Otimize seus arquivos JavaScript reduzindo o peso do código diretamente no navegador com total segurança.",
    features: [
      "Remoção de comentários e espaços redundantes",
      "Cálculo de taxa de compressão e bytes economizados",
      "Modo de embelezamento para leitura",
      "Processamento seguro 100% no cliente"
    ],
    howToUseSteps: [
      "Cole seu código JavaScript no painel.",
      "Clique em 'Minificar' para processar.",
      "Copie o script otimizado para o seu projeto."
    ]
  },
  "base64-encoder": {
    name: "Codificador Base64 Online",
    description: "Converta texto simples e strings UTF-8 para o formato Base64 com suporte a caracteres especiais.",
    seoTitle: "Codificador Base64 Online Grátis - Texto para Base64",
    metaDescription: "Converta qualquer texto para Base64 instantaneamente. Compatível com UTF-8, símbolos especiais e formato URL-safe.",
    h1Heading: "Codificador Base64 Online",
    shortIntro: "Transforme strings de texto em representação Base64 padrão ou URL-safe diretamente no navegador.",
    features: [
      "Conversão instantânea de texto para Base64",
      "Suporte completo a caracteres internacionais UTF-8",
      "Opção de formato padrão ou URL-Safe",
      "Cópia rápida para a área de transferência"
    ],
    howToUseSteps: [
      "Digite ou cole o texto na caixa de entrada.",
      "O resultado em Base64 é gerado em tempo real.",
      "Clique em 'Copiar' para utilizar a string codificada."
    ]
  },
  "base64-decoder": {
    name: "Decodificador Base64 Online",
    description: "Decodifique strings Base64 para texto original legível com suporte a UTF-8 e validação de formato.",
    seoTitle: "Decodificador Base64 Online Grátis - Base64 para Texto",
    metaDescription: "Converta strings Base64 de volta para texto simples instantaneamente com suporte a UTF-8 e total privacidade.",
    h1Heading: "Decodificador Base64 Online",
    shortIntro: "Restaure dados codificados em Base64 para seu formato original em milissegundos com segurança garantida.",
    features: [
      "Decodificação instantânea em tempo real",
      "Detecção automática de strings inválidas",
      "Suporte a formatos tradicionais e URL-Safe",
      "100% privado no navegador"
    ],
    howToUseSteps: [
      "Cole a string Base64 na caixa de texto.",
      "O texto decodificado aparecerá imediatamente no resultado.",
      "Copie o texto restaurado com um clique."
    ]
  },
  "url-encoder-decoder": {
    name: "Codificador e Decodificador de URL",
    description: "Codifique e decodifique parâmetros de URLs com percent-encoding conforme o padrão RFC 3986.",
    seoTitle: "Codificador e Decodificador de URL Online - Percent Encoding",
    metaDescription: "Codifique e decodifique URLs e query strings. Converta caracteres especiais para formato %XX ou restaure para texto legível.",
    h1Heading: "Codificador e Decodificador de URL",
    shortIntro: "Sanitize e formate URLs e parâmetros de consulta com facilidade e precisão técnica.",
    features: [
      "Suporte para encodeURI e encodeURIComponent",
      "Decodificação bidirecional instantânea",
      "Tratamento de caracteres especiais e acentuação",
      "Análise estruturada de parâmetros de URL"
    ],
    howToUseSteps: [
      "Insira a URL ou texto no campo superior.",
      "Selecione 'Codificar' ou 'Decodificar'.",
      "Copie o resultado para suas requisições ou links."
    ]
  },
  "md5-generator": {
    name: "Gerador de Hash MD5",
    description: "Gere hashes criptográficos MD5 de 128 bits a partir de qualquer string com opções de maiúsculas e minúsculas.",
    seoTitle: "Gerador de Hash MD5 Online Grátis - Criar Hash MD5",
    metaDescription: "Gere hashes MD5 de 32 caracteres instantaneamente. Calcule somas de verificação para autenticação e integridade.",
    h1Heading: "Gerador de Hash MD5 Online",
    shortIntro: "Calcule hashes MD5 precisos de forma imediata e totalmente privada no seu navegador.",
    features: [
      "Geração instantânea de hash MD5 de 32 caracteres",
      "Saída configurável em maiúsculas ou minúsculas",
      "Cálculo dinâmico enquanto você digita",
      "Processamento 100% local e seguro"
    ],
    howToUseSteps: [
      "Insira o texto no campo de entrada.",
      "O hash MD5 é gerado automaticamente.",
      "Copie o hash com um clique."
    ]
  },
  "sha-generator": {
    name: "Gerador de Hash SHA (SHA-1, SHA-256, SHA-512)",
    description: "Gere hashes criptográficos seguros SHA-1, SHA-256 e SHA-512 utilizando a Web Crypto API nativa.",
    seoTitle: "Gerador de Hash SHA-256 e SHA-1 Online Grátis",
    metaDescription: "Calcule hashes SHA-256, SHA-1 e SHA-512 instantaneamente com aceleração criptográfica nativa do navegador.",
    h1Heading: "Gerador de Hash SHA-256 / SHA-1",
    shortIntro: "Crie assinaturas criptográficas e digests SHA de alta segurança para validação de dados.",
    features: [
      "Suporte aos padrões SHA-1, SHA-256, SHA-384 e SHA-512",
      "Aceleração nativa com Web Crypto API",
      "Formatos de saída hexadecimal e Base64",
      "Nenhum dado é enviado a servidores externos"
    ],
    howToUseSteps: [
      "Digite ou cole o texto a ser assinado.",
      "Escolha o algoritmo desejado (ex: SHA-256).",
      "Copie o digest hexadecimal resultante."
    ]
  },
  "uuid-generator": {
    name: "Gerador de UUID / GUID v4",
    description: "Gere identificadores únicos universais (UUID / GUID) v4 criptograficamente seguros em lote.",
    seoTitle: "Gerador de UUID v4 Online Grátis - Criar GUIDs em Lote",
    metaDescription: "Gere UUIDs e GUIDs v4 aleatórios e seguros. Crie múltiplos identificadores com opções de traços e maiúsculas.",
    h1Heading: "Gerador de UUID / GUID Online",
    shortIntro: "Gere UUIDs versão 4 com alta entropia para chaves primárias de bancos de dados e APIs conforme RFC 4122.",
    features: [
      "Geração em lote (de 1 a 500 UUIDs simultaneamente)",
      "Opções com ou sem traços e suporte a maiúsculas",
      "Entropia criptográfica segura (crypto.getRandomValues)",
      "Exportação em texto ou cópia rápida"
    ],
    howToUseSteps: [
      "Escolha a quantidade de UUIDs a serem gerados.",
      "Selecione as opções de formatação desejadas.",
      "Clique em 'Gerar UUIDs' e copie a lista."
    ]
  },
  "color-converter": {
    name: "Conversor de Cores (HEX, RGB, HSL, CMYK)",
    description: "Converta códigos de cor entre HEX, RGB, HSL, HSV e CMYK com seletor visual e cálculo de contraste.",
    seoTitle: "Conversor de Cores Online Grátis - HEX para RGB, HSL, CMYK",
    metaDescription: "Converta cores entre HEX, RGB, HSL e CMYK instantaneamente. Inclui seletor interativo e código CSS pronto para uso.",
    h1Heading: "Conversor de Cores HEX, RGB e HSL",
    shortIntro: "Sincronize e transforme formatos de cores com facilidade para seus projetos de web design e desenvolvimento.",
    features: [
      "Conversão instantânea entre HEX, RGB, HSL, HSV e CMYK",
      "Seletor visual de cores interativo",
      "Exportação de código CSS para estilização rápida",
      "Verificação de contraste e acessibilidade WCAG"
    ],
    howToUseSteps: [
      "Insira qualquer código de cor ou use o seletor visual.",
      "Visualize os valores convertidos em todos os formatos.",
      "Copie a sintaxe desejada com um clique."
    ]
  },
  "github-zip-uploader": {
    name: "Uploader de ZIP para GitHub",
    description: "Envie e confirme projetos ZIP diretamente em repositórios do GitHub sem Git CLI pelo celular ou PC.",
    seoTitle: "Uploader de ZIP para GitHub Online Grátis - Enviar ZIP para Repositório",
    metaDescription: "Envie arquivos ZIP diretamente para o GitHub pelo navegador do celular ou computador. Sem Git CLI, commit atômico e 100% seguro.",
    h1Heading: "Uploader de ZIP para GitHub Online",
    shortIntro: "Descompacte e confirme arquivos ZIP diretamente em qualquer repositório e branch do GitHub pelo celular ou navegador.",
    features: [
      "Processamento 100% no navegador sem passar por servidores de terceiros",
      "Amigável para dispositivos móveis: envie projetos inteiros do Android ou iOS",
      "Commit atômico único através da API oficial Git Data do GitHub",
      "Filtro automático para ignorar arquivos desnecessários como .DS_Store e __MACOSX"
    ],
    howToUseSteps: [
      "Insira seu Token de Acesso Pessoal (PAT) do GitHub.",
      "Especifique o repositório de destino e o nome da branch.",
      "Selecione o arquivo ZIP do seu projeto.",
      "Clique em 'Confirmar e Enviar para o GitHub' para concluir o push."
    ],
    benefits: [
      "Dispensa o uso de Git no terminal",
      "Segurança total com conexão direta à API do GitHub",
      "Links imediatos para o commit e repositório atualizado"
    ],
    useCases: [
      "Desenvolvedores que usam celular ou tablet para gerenciar projetos",
      "Envio ágil de templates e pacotes baixados em formato ZIP",
      "Uso em computadores escolares ou corporativos sem acesso ao terminal Git"
    ],
    faqs: [
      {
        question: "O envio de arquivos ZIP para o GitHub é seguro?",
        answer: "Sim, 100% seguro. Seus arquivos e token nunca são salvos em nenhum servidor externo."
      },
      {
        question: "Quais permissões de token são necessárias?",
        answer: "O escopo 'repo' para repositórios privados ou 'public_repo' para públicos."
      }
    ]
  }
};

// ==========================================
// GERMAN (DE) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "HTML zu PDF Konverter",
    description: "Konvertieren Sie HTML-Code und Webseiten in saubere PDF-Dokumente mit Unterstützung für CSS, Ränder und A4-Format.",
    seoTitle: "HTML zu PDF Konverter Online Kostenlos - PDF Exportieren",
    metaDescription: "Konvertieren Sie HTML und CSS direkt in druckfertige PDF-Dateien. Schnell, privat und mit Live-Vorschau im Browser.",
    h1Heading: "HTML zu PDF Konverter Online",
    shortIntro: "Rendern und exportieren Sie HTML- und CSS-Dokumente mit hoher Wiedergabetreue direkt in Ihrem Browser.",
    features: [
      "Unterstützung für A4, Letter und benutzerdefinierte Formate",
      "Vollständige CSS- und Typografie-Unterstützung",
      "Echtzeit-Vorschau vor dem Herunterladen",
      "100 % clientseitige Verarbeitung ohne Server-Upload"
    ],
    howToUseSteps: [
      "Fügen Sie Ihren HTML- und CSS-Code in den Editor ein.",
      "Passen Sie Seitenränder, Ausrichtung und Papiergröße an.",
      "Prüfen Sie die Vorschau und klicken Sie auf 'PDF herunterladen'."
    ]
  },
  "json-formatter": {
    name: "JSON Formatierer & Beautifier",
    description: "Formatieren, verschönern, validieren und minifizieren Sie JSON-Code mit Syntax-Highlighting und Baumansicht.",
    seoTitle: "JSON Formatierer Online Kostenlos - JSON Formatieren & Validieren",
    metaDescription: "Formatieren und validieren Sie unübersichtliches JSON sofort. Syntaxfehler beheben, Knoten einklappen und sauberen Code kopieren.",
    h1Heading: "JSON Formatierer & Beautifier Online",
    shortIntro: "Strukturieren Sie komplexe JSON-Daten mit anpassbarer Einrückung, interaktiver Baumansicht und Echtzeit-Validierung.",
    features: [
      "Wählbare Einrückung (2 Leerzeichen, 4 Leerzeichen oder Tabs)",
      "Interaktive Baumansicht mit einklappbaren Knoten",
      "Ein-Klick-Minifizierung für Produktionsumgebungen",
      "Echtzeit-Erkennung von Syntaxfehlern"
    ],
    howToUseSteps: [
      "Fügen Sie Ihre Roh-JSON-Daten in das Eingabefeld ein.",
      "Wählen Sie den Einrückungsstil und klicken Sie auf 'Formatieren'.",
      "Überprüfen Sie die Struktur und kopieren Sie das formatierte JSON."
    ]
  },
  "json-validator": {
    name: "JSON Validator & Linter",
    description: "Prüfen Sie JSON-Dateien nach RFC 8259 auf Syntaxfehler wie überflüssige Kommas, fehlende Klammern und ungültige Typen.",
    seoTitle: "JSON Validator Online - JSON Syntax & Fehler Prüfen",
    metaDescription: "Prüfen Sie Ihre JSON-Syntax sofort online. Erkennen Sie Syntaxfehler mit präziser Zeilen- und Spaltenangabe.",
    h1Heading: "Kostenloser JSON Validator Online",
    shortIntro: "Überprüfen Sie die Konformität beliebiger JSON-Strukturen mit millimetergenauer Fehlerlokalisierung im Browser.",
    features: [
      "Sofortige Validierung nach RFC 8259 Standard",
      "Genaue Fehlerpositionsanzeige nach Zeile und Spalte",
      "Unterstützung für große JSON-Dateien",
      "Volle Privatsphäre ohne Datentransfer"
    ],
    howToUseSteps: [
      "Fügen Sie Ihr JSON in das Validierungsfeld ein.",
      "Sehen Sie den Validierungsstatus sofort in Echtzeit.",
      "Korrigieren Sie erkannte Fehler an der angegebenen Zeile."
    ]
  },
  "html-formatter": {
    name: "HTML Formatierer & Minifier",
    description: "Verschönern und komprimieren Sie HTML-Code, indem Sie Einrückungen optimieren oder Dateigrößen reduzieren.",
    seoTitle: "HTML Formatierer Online - HTML Verschönern & Minifizieren",
    metaDescription: "Formatieren und optimieren Sie Ihren HTML-Code. Verschönern Sie Einrückungen oder minifizieren Sie Code für schnellere Ladezeiten.",
    h1Heading: "HTML Formatierer & Minifier",
    shortIntro: "Strukturieren Sie Ihr HTML-Markup übersichtlich oder komprimieren Sie es für maximale Web-Performance.",
    features: [
      "Automatische Einrückung verschachtelter Tags",
      "Minifizierung zur Reduzierung der Dateigröße",
      "Erhalt von Script- und Style-Blöcken",
      "Schnelles Kopieren mit einem Klick"
    ],
    howToUseSteps: [
      "Geben Sie Ihren HTML-Code in den Editor ein.",
      "Wählen Sie 'Formatieren' oder 'Minifizieren'.",
      "Kopieren Sie das optimierte Ergebnis sofort."
    ]
  },
  "js-minifier": {
    name: "JavaScript Minifier",
    description: "Komprimieren und minifizieren Sie JavaScript-Code durch Entfernen von Kommentaren und Leerzeichen für schnellere Ladezeiten.",
    seoTitle: "JavaScript Minifier Online Kostenlos - JS Komprimieren",
    metaDescription: "Minifizieren Sie JavaScript-Code blitzschnell. Reduzieren Sie die Dateigröße Ihrer Skripte für maximale Ladegeschwindigkeit.",
    h1Heading: "JavaScript Minifier Online",
    shortIntro: "Verringern Sie die Größe Ihrer JS-Dateien direkt im Browser, um die Ladezeiten Ihrer Webanwendungen zu optimieren.",
    features: [
      "Entfernung redundanter Kommentare und Leerzeichen",
      "Berechnung von Ersparnis in Prozent und Bytes",
      "Formatierungsmodus zur Lesbarkeit",
      "Sichere 100 % clientseitige Ausführung"
    ],
    howToUseSteps: [
      "Fügen Sie Ihren JavaScript-Code in das Eingabefeld ein.",
      "Klicken Sie auf 'Minifizieren'.",
      "Kopieren Sie das komprimierte Skript."
    ]
  },
  "base64-encoder": {
    name: "Base64 Encoder Online",
    description: "Kodieren Sie Klartext und UTF-8-Zeichenketten schnell und sicher in das Base64-Format.",
    seoTitle: "Base64 Encoder Online Kostenlos - Text in Base64 Umwandeln",
    metaDescription: "Wandeln Sie Text und Zeichenketten sofort in Base64 um. Unterstützt UTF-8 Sonderzeichen und URL-safe Formatierung.",
    h1Heading: "Base64 Encoder Online",
    shortIntro: "Konvertieren Sie beliebige Zeichenketten in standardkonformes oder URL-sicheres Base64 direkt im Browser.",
    features: [
      "Echtzeit-Kodierung von Text zu Base64",
      "Volle Unterstützung für internationale UTF-8-Zeichen",
      "Standard- und URL-Safe-Formatoptionen",
      "Ein-Klick-Kopieren in die Zwischenablage"
    ],
    howToUseSteps: [
      "Geben Sie Ihren Text in das Eingabefeld ein.",
      "Das Base64-Ergebnis wird sofort generiert.",
      "Klicken Sie auf 'Kopieren', um den Code zu verwenden."
    ]
  },
  "base64-decoder": {
    name: "Base64 Decoder Online",
    description: "Dekodieren Sie Base64-Zeichenketten zurück in lesbaren Klartext mit vollständiger UTF-8-Unterstützung.",
    seoTitle: "Base64 Decoder Online Kostenlos - Base64 in Text Umwandeln",
    metaDescription: "Dekodieren Sie Base64-Strings sofort in lesbaren Klartext. Unterstützt Standard- und URL-safe Kodierungen.",
    h1Heading: "Base64 Decoder Online",
    shortIntro: "Stellen Sie Base64-kodierte Daten in Millisekunden sicher und privat im Originalformat wieder her.",
    features: [
      "Sofortige Dekodierung in Echtzeit",
      "Automatische Fehlererkennung bei ungültigen Zeichen",
      "Unterstützung für Standard- und URL-Safe-Strings",
      "100 % privat in Ihrem Browser"
    ],
    howToUseSteps: [
      "Fügen Sie den Base64-String in das Textfeld ein.",
      "Der dekodierte Text erscheint sofort im Ausgabefenster.",
      "Kopieren Sie das Klartext-Ergebnis mit einem Klick."
    ]
  },
  "url-encoder-decoder": {
    name: "URL Encoder & Decoder",
    description: "Kodieren und dekodieren Sie URLs und Abfrageparameter (Query Strings) nach dem RFC 3986 Standard.",
    seoTitle: "URL Encoder & Decoder Online - Percent Encoding Werkzeug",
    metaDescription: "Kodieren und dekodieren Sie Web-URLs und Abfrageparameter. Sonderzeichen in %XX umwandeln oder in Klartext übersetzen.",
    h1Heading: "URL Encoder & Decoder Online",
    shortIntro: "Bereinigen und formatieren Sie URLs und Parameter mittels Prozent-Kodierung (Percent-Encoding) präzise und normgerecht.",
    features: [
      "Unterstützung für encodeURI und encodeURIComponent",
      "Bidirektionale Echtzeit-Umwandlung",
      "Umgang mit Sonderzeichen und Umlauten",
      "Strukturierte Parameter-Aufschlüsselung"
    ],
    howToUseSteps: [
      "Geben Sie die URL oder den Text oben ein.",
      "Wählen Sie 'Kodieren' oder 'Dekodieren'.",
      "Kopieren Sie das umgewandelte Ergebnis für Ihre APIs oder Links."
    ]
  },
  "md5-generator": {
    name: "MD5 Hash Generator",
    description: "Erzeugen Sie kryptografische 128-Bit-MD5-Hashes aus beliebigen Texten mit wählbarer Groß-/Kleinschreibung.",
    seoTitle: "MD5 Hash Generator Online Kostenlos - MD5 Prüfsumme Erstellen",
    metaDescription: "Generieren Sie 32-stellige MD5-Hashes sofort online. Berechnen Sie kryptografische Prüfsummen sicher im Browser.",
    h1Heading: "MD5 Hash Generator Online",
    shortIntro: "Berechnen Sie MD5-Prüfsummen in Millisekunden privat und ohne Übertragung an externe Server.",
    features: [
      "Sofortige Erstellung von 32-Zeichen-MD5-Hashes",
      "Ausgabe in Groß- oder Kleinbuchstaben wählbar",
      "Echtzeit-Berechnung während der Eingabe",
      "100 % lokale und sichere Ausführung"
    ],
    howToUseSteps: [
      "Geben Sie den Text in das Eingabefeld ein.",
      "Der MD5-Hash wird automatisch generiert.",
      "Kopieren Sie den Hashwert mit einem Klick."
    ]
  },
  "sha-generator": {
    name: "SHA Hash Generator (SHA-1, SHA-256, SHA-512)",
    description: "Generieren Sie sichere kryptografische Hashes mit SHA-1, SHA-256 und SHA-512 über die native Web Crypto API.",
    seoTitle: "SHA-256 & SHA-1 Hash Generator Online Kostenlos",
    metaDescription: "Berechnen Sie SHA-256, SHA-1 und SHA-512 Hashes sofort mit nativer Browser-Kryptografie. Schnell und sicher.",
    h1Heading: "SHA-256 / SHA-1 Hash Generator",
    shortIntro: "Erstellen Sie hochsichere kryptografische Signaturen und Hashes für Datenvalidierung und Integritätsprüfungen.",
    features: [
      "Unterstützung für SHA-1, SHA-256, SHA-384 und SHA-512",
      "Native Beschleunigung via Web Crypto API",
      "Ausgabeformate in Hexadezimal und Base64",
      "Keine Datenübertragung an Server"
    ],
    howToUseSteps: [
      "Geben Sie den zu hashenden Text ein.",
      "Wählen Sie den gewünschten SHA-Algorithmus.",
      "Kopieren Sie den berechneten Hex-Digest."
    ]
  },
  "uuid-generator": {
    name: "UUID / GUID v4 Generator",
    description: "Generieren Sie kryptografisch sichere Version-4 UUIDs und GUIDs einzeln oder in großen Mengen.",
    seoTitle: "UUID v4 Generator Online Kostenlos - GUIDs in Serie Erstellen",
    metaDescription: "Erstellen Sie zufällige, sichere UUIDs und GUIDs v4 online. Massengenerierung mit Optionen für Bindestriche und Großschreibung.",
    h1Heading: "UUID / GUID v4 Generator Online",
    shortIntro: "Erzeugen Sie universell eindeutige Identifikatoren (UUID v4) mit hoher Entropie nach RFC 4122 für Datenbanken und APIs.",
    features: [
      "Massen-Generierung von bis zu 500 UUIDs gleichzeitig",
      "Optionen für Bindestriche, Großbuchstaben und Klammern",
      "Kryptografisch sichere Zufallswerte (crypto.getRandomValues)",
      "Download als Textdatei oder schnelles Kopieren"
    ],
    howToUseSteps: [
      "Wählen Sie die gewünschte Anzahl an UUIDs aus.",
      "Legen Sie Formatierungsoptionen (Groß-/Kleinschreibung, Bindestriche) fest.",
      "Klicken Sie auf 'UUIDs generieren' und kopieren Sie die Liste."
    ]
  },
  "color-converter": {
    name: "Farbkonverter (HEX, RGB, HSL, CMYK)",
    description: "Konvertieren Sie Farbcodes zwischen HEX, RGB, HSL, HSV und CMYK mit Farbwähler und Kontrastberechnung.",
    seoTitle: "Farbkonverter Online Kostenlos - HEX in RGB, HSL, CMYK",
    metaDescription: "Konvertieren Sie Farbwerte zwischen HEX, RGB, HSL und CMYK sofort. Inklusive visuellem Farbwähler und CSS-Codes.",
    h1Heading: "Farbkonverter HEX, RGB und HSL",
    shortIntro: "Transformieren und synchronisieren Sie Farbwerte zwischen allen Webdesign-Formaten mit visueller Vorschau.",
    features: [
      "Echtzeit-Konvertierung zwischen HEX, RGB, HSL, HSV und CMYK",
      "Interaktiver visueller Farbwähler",
      "Direkt kopierbarer CSS-Farbcode",
      "WCAG-Kontrast- und Lesbarkeitsprüfung"
    ],
    howToUseSteps: [
      "Geben Sie einen Farbcode ein oder wählen Sie eine Farbe im Farbrad.",
      "Sehen Sie die umgerechneten Werte in allen Farbräumen.",
      "Kopieren Sie das gewünschte Format mit einem Klick."
    ]
  },
  "github-zip-uploader": {
    name: "GitHub ZIP Uploader",
    description: "Laden Sie ZIP-Archive direkt in GitHub-Repositories und Branches hoch – ohne Git-CLI vom Smartphone oder PC.",
    seoTitle: "GitHub ZIP Uploader Kostenlos Online - ZIP-Dateien auf GitHub committen",
    metaDescription: "Laden Sie ZIP-Archive direkt vom Smartphone oder Desktop-Browser auf GitHub hoch. Ohne Git-CLI, atomarer Commit und 100% datenschutzfreundlich.",
    h1Heading: "GitHub ZIP Uploader Online",
    shortIntro: "Entpacken und committen Sie ZIP-Archive direkt in jedes GitHub-Repository und jeden Branch über Ihren Browser.",
    features: [
      "100% browserbasiert ohne Zwischenspeicherung auf fremden Servern",
      "Smartphone-optimiert: Ganze Projektordner direkt aus mobilen Dateimanagern pushen",
      "Ein einziger atomarer Git-Commit über die offizielle GitHub Git Data API",
      "Automatisches Ausfiltern von Systemdateien wie .DS_Store und __MACOSX"
    ],
    howToUseSteps: [
      "Geben Sie Ihren persönlichen GitHub-Zugriffstoken (PAT) ein.",
      "Geben Sie das Ziel-Repository und den Branch an.",
      "Wählen Sie Ihre ZIP-Datei auf Ihrem Gerät aus.",
      "Klicken Sie auf 'Committen & auf GitHub pushen'."
    ],
    benefits: [
      "Keine Git-Installation oder Terminal-Befehle erforderlich",
      "Direkte Kommunikation mit api.github.com",
      "Sofortiger Link zum erstellten Commit und Branch"
    ],
    useCases: [
      "Entwickler und Studenten, die vom Smartphone oder Tablet aus arbeiten",
      "Schnelles Veröffentlichen von heruntergeladenen Projekt-ZIPs oder Templates",
      "Arbeiten auf gesperrten Systemen oder Chromebooks ohne Git-CLI"
    ],
    faqs: [
      {
        question: "Ist das Hochladen von ZIP-Dateien sicher?",
        answer: "Ja, absolut. Der Token und alle Dateien bleiben im Browser und werden direkt an GitHub übertragen."
      },
      {
        question: "Welche Berechtigung benötigt der Token?",
        answer: "Die Berechtigung 'repo' für private Repositories oder 'public_repo' für öffentliche Repositories."
      }
    ]
  }
};

// ==========================================
// FRENCH (FR) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "Convertisseur HTML en PDF",
    description: "Convertissez du code HTML et des pages web en documents PDF impeccables avec support du CSS, des marges et du format A4.",
    seoTitle: "Convertisseur HTML en PDF Gratuit en Ligne - Exporter en PDF",
    metaDescription: "Convertissez votre code HTML et CSS en fichiers PDF prêts à imprimer. Rapide, privé et avec prévisualisation en temps réel.",
    h1Heading: "Convertisseur HTML en PDF en Ligne",
    shortIntro: "Rendez et exportez vos fichiers HTML et CSS en documents PDF haute fidélité directement dans votre navigateur.",
    features: [
      "Support des formats A4, Lettre et dimensions personnalisées",
      "Prise en charge complète des styles CSS et de la mise en page",
      "Prévisualisation en direct avant le téléchargement",
      "Traitement 100% dans le navigateur sans transfert sur serveur"
    ],
    howToUseSteps: [
      "Collez votre code HTML et CSS dans l'éditeur.",
      "Ajustez les marges, l'orientation et la taille de la page.",
      "Visualisez le rendu et cliquez sur 'Télécharger le PDF'."
    ]
  },
  "json-formatter": {
    name: "Formateur et Embellisseur JSON",
    description: "Formatez, embellissez, validez et minifiez du code JSON avec coloration syntaxique et vue en arborescence interactive.",
    seoTitle: "Formateur JSON en Ligne Gratuit - Embellir et Valider JSON",
    metaDescription: "Formatez et validez votre code JSON instantanément. Corrigez les erreurs de syntaxe, réduisez les nœuds et copiez le résultat propre.",
    h1Heading: "Formateur et Embellisseur de JSON en Ligne",
    shortIntro: "Structurez vos données JSON complexes avec indentation personnalisable, visualiseur d'arborescence et validation en temps réel.",
    features: [
      "Indentation au choix (2 espaces, 4 espaces ou tabulations)",
      "Visualiseur en arborescence avec nœuds repliables",
      "Minification en un clic pour la production",
      "Détection et mise en évidence des erreurs de syntaxe"
    ],
    howToUseSteps: [
      "Collez votre JSON brut dans la zone de texte.",
      "Choisissez le style d'indentation et cliquez sur 'Formater'.",
      "Explorez la structure arborescente ou copiez le JSON mis en forme."
    ]
  },
  "json-validator": {
    name: "Validateur de JSON et Linter",
    description: "Validez la conformité de vos fichiers JSON selon la norme RFC 8259 et détectez les virgules superflues et accolades manquantes.",
    seoTitle: "Validateur JSON en Ligne - Vérifier la Syntaxe et les Erreurs",
    metaDescription: "Validez la syntaxe de votre JSON en ligne. Détectez les erreurs avec localisation exacte de la ligne et de la colonne.",
    h1Heading: "Validateur de JSON Gratuit en Ligne",
    shortIntro: "Vérifiez la validité de n'importe quel fichier JSON avec un diagnostic d'erreur ultra-précis dans votre navigateur.",
    features: [
      "Validation instantanée conforme au standard RFC 8259",
      "Indication précise de la ligne et de la colonne en cas d'erreur",
      "Prise en charge des fichiers volumineux",
      "Confidentialité totale sans aucun envoi de données"
    ],
    howToUseSteps: [
      "Collez votre JSON dans la zone de validation.",
      "Consultez immédiatement l'état de conformité (Valide / Invalide).",
      "Corrigez les erreurs indiquées à la ligne correspondante."
    ]
  },
  "html-formatter": {
    name: "Formateur et Minificateur HTML",
    description: "Embellissez et minifiez votre code HTML en organisant l'indentation des balises ou en réduisant le poids des pages.",
    seoTitle: "Formateur HTML en Ligne - Embellir et Minifier HTML",
    metaDescription: "Formatez et optimisez votre code HTML. Embellissez l'indentation ou minifiez pour des temps de chargement records.",
    h1Heading: "Formateur et Minificateur HTML",
    shortIntro: "Structurez votre balisage HTML de façon lisible ou compressez-le pour des performances web optimales.",
    features: [
      "Indentation automatique des balises imbriquées",
      "Minification efficace pour réduire le poids des fichiers",
      "Préservation des balises de script et de style",
      "Copie rapide en un clic"
    ],
    howToUseSteps: [
      "Collez votre code HTML dans l'éditeur.",
      "Sélectionnez 'Embellir' pour indenter ou 'Minifier' pour compresser.",
      "Copiez le code nettoyé en un clic."
    ]
  },
  "js-minifier": {
    name: "Minificateur JavaScript",
    description: "Compressez et minifiez votre code JavaScript en supprimant commentaires et espaces pour accélérer son exécution.",
    seoTitle: "Minificateur JS en Ligne Gratuit - Compresser JavaScript",
    metaDescription: "Minifiez votre code JavaScript instantanément. Réduisez le poids de vos scripts pour une vitesse de chargement maximale.",
    h1Heading: "Minificateur JavaScript en Ligne",
    shortIntro: "Allégez vos fichiers JavaScript directement dans votre navigateur pour booster la rapidité de vos applications web.",
    features: [
      "Suppression des commentaires et des espaces inutiles",
      "Calcul du taux de compression et des octets économisés",
      "Mode d'embellissement pour faciliter la lecture",
      "Exécution 100% locale et sécurisée"
    ],
    howToUseSteps: [
      "Collez votre code JavaScript dans le volet d'entrée.",
      "Cliquez sur 'Minifier' pour lancer l'optimisation.",
      "Copiez le script compressé pour votre projet."
    ]
  },
  "base64-encoder": {
    name: "Encodeur Base64 en Ligne",
    description: "Encodez du texte brut et des chaînes UTF-8 au format Base64 rapidement et en toute sécurité.",
    seoTitle: "Encodeur Base64 en Ligne Gratuit - Convertir Texte en Base64",
    metaDescription: "Convertissez du texte en Base64 instantanément. Compatible UTF-8, caractères spéciaux et encodage sécurisé pour URL.",
    h1Heading: "Encodeur Base64 en Ligne",
    shortIntro: "Transformez vos chaînes de texte en format Base64 standard ou URL-safe directement dans votre navigateur.",
    features: [
      "Encodage instantané de texte vers Base64",
      "Support complet des caractères internationaux UTF-8",
      "Options de format standard et URL-Safe",
      "Copie rapide dans le presse-papiers"
    ],
    howToUseSteps: [
      "Saisissez ou collez votre texte dans la zone d'entrée.",
      "Le résultat en Base64 est généré en direct.",
      "Cliquez sur 'Copier' pour utiliser le texte encodé."
    ]
  },
  "base64-decoder": {
    name: "Décodeur Base64 en Ligne",
    description: "Décodez des chaînes Base64 en texte clair lisible avec prise en charge complète de l'UTF-8.",
    seoTitle: "Décodeur Base64 en Ligne Gratuit - Convertir Base64 en Texte",
    metaDescription: "Décodez vos chaînes Base64 en texte brut instantanément avec support complet de l'UTF-8 et confidentialité totale.",
    h1Heading: "Décodeur Base64 en Ligne",
    shortIntro: "Restaurez vos données encodées en Base64 dans leur texte d'origine en quelques millisecondes et en toute sécurité.",
    features: [
      "Décodage instantané en temps réel",
      "Détection automatique des erreurs de chaîne",
      "Support des chaînes standards et URL-Safe",
      "100% privé dans votre navigateur"
    ],
    howToUseSteps: [
      "Collez la chaîne Base64 dans la zone de texte.",
      "Le texte décodé s'affiche immédiatement dans la sortie.",
      "Copiez le texte clair en un clic."
    ]
  },
  "url-encoder-decoder": {
    name: "Encodeur et Décodeur d'URL",
    description: "Encodez et décodez des adresses URL et paramètres de requête avec le standard RFC 3986 (Percent-Encoding).",
    seoTitle: "Encodeur et Décodeur d'URL en Ligne - Outil Percent Encoding",
    metaDescription: "Encodez et décodez des URL et query strings. Convertissez les caractères spéciaux en %XX ou restaurez-les en texte lisible.",
    h1Heading: "Encodeur et Décodeur d'URL",
    shortIntro: "Manipulez et nettoyez vos URL et paramètres web grâce à un encodage par pourcentage fiable et conforme aux normes.",
    features: [
      "Support des méthodes encodeURI et encodeURIComponent",
      "Conversion bidirectionnelle instantanée",
      "Gestion des caractères accentués et symboles spéciaux",
      "Décomposition structurée des paramètres d'URL"
    ],
    howToUseSteps: [
      "Entrez l'URL ou le texte dans le champ supérieur.",
      "Choisissez 'Encoder' ou 'Décoder'.",
      "Copiez le résultat formaté pour vos liens ou requêtes API."
    ]
  },
  "md5-generator": {
    name: "Générateur de Hash MD5",
    description: "Calculez des empreintes cryptographiques MD5 de 128 bits à partir de n'importe quel texte avec options majuscules/minuscules.",
    seoTitle: "Générateur de Hash MD5 en Ligne Gratuit - Calculer Somme MD5",
    metaDescription: "Générez des empreintes MD5 de 32 caractères instantanément. Calculez des sommes de contrôle sécurisées dans votre navigateur.",
    h1Heading: "Générateur de Hash MD5 en Ligne",
    shortIntro: "Générez des sommes de contrôle MD5 de 32 caractères hexadécimaux instantanément et sans envoyer vos données sur internet.",
    features: [
      "Génération immédiate d'un hash MD5 de 32 caractères",
      "Format de sortie en majuscules ou minuscules",
      "Calcul en temps réel lors de la saisie",
      "Traitement 100% local et confidentiel"
    ],
    howToUseSteps: [
      "Saisissez votre texte dans le champ d'entrée.",
      "Le hash MD5 correspondant est calculé automatiquement.",
      "Cliquez sur copier pour récupérer l'empreinte."
    ]
  },
  "sha-generator": {
    name: "Générateur de Hash SHA (SHA-1, SHA-256, SHA-512)",
    description: "Générez des empreintes cryptographiques sécurisées SHA-1, SHA-256 et SHA-512 via l'API Web Crypto native.",
    seoTitle: "Générateur de Hash SHA-256 et SHA-1 en Ligne Gratuit",
    metaDescription: "Calculez des hashes SHA-256, SHA-1 et SHA-512 instantanément avec l'accélération cryptographique native du navigateur.",
    h1Heading: "Générateur de Hash SHA-256 / SHA-1",
    shortIntro: "Créez des signatures cryptographiques et des digests SHA hautement sécurisés pour la vérification de données.",
    features: [
      "Prise en charge de SHA-1, SHA-256, SHA-384 et SHA-512",
      "Accélération native avec l'API Web Crypto du navigateur",
      "Formats de sortie hexadécimal et Base64",
      "Aucune transmission de données vers l'extérieur"
    ],
    howToUseSteps: [
      "Saisissez ou collez le texte source.",
      "Sélectionnez l'algorithme SHA souhaité (ex: SHA-256).",
      "Copiez l'empreinte hexadécimale générée."
    ]
  },
  "uuid-generator": {
    name: "Générateur de UUID / GUID v4",
    description: "Générez des identifiants uniques universels (UUID / GUID) v4 cryptographiquement sûrs individuellement ou par lot.",
    seoTitle: "Générateur de UUID v4 en Ligne Gratuit - Créer des GUIDs en Masse",
    metaDescription: "Créez des UUID et GUID version 4 aléatoires et hautement sécurisés. Génération par lot avec options de tirets et majuscules.",
    h1Heading: "Générateur de UUID / GUID v4 en Ligne",
    shortIntro: "Générez des identifiants uniques universels (UUID v4) à haute entropie selon la norme RFC 4122 pour vos bases de données et API.",
    features: [
      "Génération en masse de 1 à 500 UUIDs simultanément",
      "Options avec ou sans tirets, majuscules et accolades",
      "Aléatoire cryptographique certifié (crypto.getRandomValues)",
      "Téléchargement sous forme de fichier texte ou copie rapide"
    ],
    howToUseSteps: [
      "Définissez le nombre d'identifiants UUID à générer.",
      "Choisissez vos préférences de formatage.",
      "Cliquez sur 'Générer UUIDs' et copiez la liste."
    ]
  },
  "color-converter": {
    name: "Convertisseur de Couleur (HEX, RGB, HSL, CMYK)",
    description: "Convertissez des codes couleur entre HEX, RGB, HSL, HSV et CMYK avec sélecteur interactif et calcul de contraste.",
    seoTitle: "Convertisseur de Couleur en Ligne Gratuit - HEX en RGB, HSL, CMYK",
    metaDescription: "Convertissez des valeurs de couleur entre HEX, RGB, HSL et CMYK instantanément. Avec sélecteur visuel et code CSS prêt à l'emploi.",
    h1Heading: "Convertisseur de Couleur HEX, RGB et HSL",
    shortIntro: "Harmonisez et convertissez vos couleurs entre tous les formats du design web avec prévisualisation interactive.",
    features: [
      "Conversion instantanée entre HEX, RGB, HSL, HSV et CMYK",
      "Sélecteur visuel de couleur interactif",
      "Code CSS prêt à copier pour vos feuilles de style",
      "Contrôle de contraste et accessibilité WCAG"
    ],
    howToUseSteps: [
      "Saisissez un code couleur ou utilisez la palette interactive.",
      "Visualisez les correspondances dans tous les espaces colorimétriques.",
      "Copiez le format voulu en un clic."
    ]
  },
  "github-zip-uploader": {
    name: "Uploader ZIP vers GitHub",
    description: "Téléversez et validez des archives ZIP directement sur GitHub sans Git CLI depuis mobile ou ordinateur.",
    seoTitle: "Uploader ZIP vers GitHub Gratuit en Ligne - Commiter des fichiers ZIP sur GitHub",
    metaDescription: "Envoyez des archives ZIP directement sur GitHub depuis votre smartphone ou PC. Sans terminal Git, commit atomique et 100% sécurisé.",
    h1Heading: "Uploader ZIP vers GitHub en Ligne",
    shortIntro: "Décompressez et validez des projets ZIP entiers directement dans vos dépôts GitHub depuis votre navigateur.",
    features: [
      "100% dans le navigateur sans transit par des serveurs tiers",
      "Adapté aux mobiles : téléversez vos projets directement depuis Android ou iOS",
      "Commit atomique unique via l'API officielle Git Data de GitHub",
      "Filtrage intelligent des fichiers inutiles comme .DS_Store et __MACOSX"
    ],
    howToUseSteps: [
      "Saisissez votre jeton d'accès personnel GitHub (PAT).",
      "Indiquez le dépôt cible et la branche souhaitée.",
      "Sélectionnez votre archive ZIP depuis votre appareil.",
      "Cliquez sur 'Valider et Pusher sur GitHub'."
    ],
    benefits: [
      "Aucune commande Git ni installation requise",
      "Confidentialité absolue avec appels directs à api.github.com",
      "Accès immédiat au commit et au dépôt mis à jour"
    ],
    useCases: [
      "Développeurs et étudiants travaillant sur tablette ou smartphone",
      "Importation rapide de kits de démarrage et templates ZIP sur GitHub",
      "Travail sur Chromebooks ou environnements restreints sans Git"
    ],
    faqs: [
      {
        question: "Est-ce sécurisé pour mon code et mon jeton ?",
        answer: "Oui, totalement. Les données restent dans la mémoire de votre navigateur et vont directement sur GitHub."
      },
      {
        question: "Quelle permission est requise pour le jeton ?",
        answer: "La portée 'repo' pour les dépôts privés ou 'public_repo' pour les dépôts publics."
      }
    ]
  }
};
