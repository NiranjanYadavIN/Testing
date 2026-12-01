import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// SPANISH (ES) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Contador de Palabras y Caracteres",
    description: "Cuenta palabras, caracteres, oraciones, párrafos, tiempo de lectura y tiempo de habla en tiempo real.",
    seoTitle: "Contador de Palabras Online Gratis - Caracteres, Oraciones y Lectura",
    metaDescription: "Analiza tu texto al instante: conteo exacto de palabras, caracteres (con/sin espacios), oraciones, párrafos y tiempo estimado de lectura.",
    h1Heading: "Contador de Palabras y Caracteres Online",
    shortIntro: "Herramienta precisa de análisis de texto en tiempo real para redactores, estudiantes y profesionales SEO.",
    features: [
      "Conteo de palabras, caracteres con y sin espacios",
      "Cálculo de oraciones, párrafos y densidad de palabras clave",
      "Estimación de tiempo de lectura y habla",
      "Análisis en vivo sin recargar la página ni almacenar datos"
    ],
    howToUseSteps: [
      "Escribe o pega tu texto en el área de trabajo.",
      "Observa los contadores actualizarse en tiempo real.",
      "Consulta estadísticas avanzadas como densidad léxica y tiempos de locución."
    ]
  },
  "case-converter": {
    name: "Convertidor de Mayúsculas y Minúsculas",
    description: "Transforma texto entre MAYÚSCULAS, minúsculas, Tipo Título, camelCase, snake_case, kebab-case y más.",
    seoTitle: "Convertidor de Texto Online - Mayúsculas, Minúsculas y Formatos",
    metaDescription: "Convierte texto rápidamente entre mayúsculas, minúsculas, formato título, alternado, camelCase, snake_case y kebab-case.",
    h1Heading: "Convertidor de Mayúsculas y Minúsculas de Texto",
    shortIntro: "Formatea cualquier texto o identificador de código a múltiples estilos de capitalización al instante.",
    features: [
      "Soporta UPPERCASE, lowercase, Title Case y Sentence case",
      "Formatos de programación: camelCase, PascalCase, snake_case, kebab-case",
      "Conversiones especiales como aLtErNaTiNg y Texto Invertido",
      "Copia de un clic al portapapeles y descarga de texto"
    ],
    howToUseSteps: [
      "Pega tu texto en el campo de entrada.",
      "Haz clic en el botón del estilo de capitalización que deseas aplicar.",
      "Copia el resultado transformado directamente a tu portapapeles."
    ]
  },
  "diff-checker": {
    name: "Comparador de Textos (Diff Checker)",
    description: "Compara dos textos o archivos de código y resalta las diferencias, adiciones y eliminaciones línea por línea.",
    seoTitle: "Comparador de Textos Online Gratis - Diff Checker de Texto y Código",
    metaDescription: "Encuentra diferencias entre dos fragmentos de texto o código al instante con resaltado visual claro de inserciones y eliminaciones.",
    h1Heading: "Comparador de Textos y Código Online",
    shortIntro: "Herramienta visual de diff para inspeccionar discrepancias entre dos versiones de un documento o código fuente.",
    features: [
      "Comparación lado a lado (Split View) o unificada (Inline)",
      "Resaltado a nivel de línea y carácter",
      "Modo de ignorar espacios en blanco y diferencias de mayúsculas",
      "Procesamiento rápido y seguro en el navegador"
    ],
    howToUseSteps: [
      "Ingresa el texto original a la izquierda y la nueva versión a la derecha.",
      "Elige la vista dividida o combinada para ver las diferencias resaltadas.",
      "Revisa las adiciones (verde) y eliminaciones (rojo) al detalle."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Generador de Lorem Ipsum",
    description: "Genera texto de relleno ficticio personalizado por párrafos, oraciones, palabras o elementos de lista.",
    seoTitle: "Generador de Lorem Ipsum Online - Texto Dummy para Diseñadores",
    metaDescription: "Genera texto simulado Lorem Ipsum personalizable para maquetación, diseño web, prototipos y pruebas tipográficas.",
    h1Heading: "Generador de Texto Dummy Lorem Ipsum",
    shortIntro: "Crea texto falso clásico o enriquecido con etiquetas HTML para tus maquetas y diseños editoriales.",
    features: [
      "Generación flexible por párrafos, oraciones, palabras o listas",
      "Opción de comenzar siempre con 'Lorem ipsum dolor sit amet...'",
      "Salida opcional con etiquetas HTML (<p>, <ul>, <li>)",
      "Botón de copia rápida al portapapeles con un clic"
    ],
    howToUseSteps: [
      "Selecciona la cantidad y la unidad (párrafos, palabras, etc.).",
      "Activa o desactiva la inclusión de etiquetas HTML según tu necesidad.",
      "Haz clic en 'Generar' y copia el texto resultante a tu proyecto."
    ]
  },
  "markdown-editor": {
    name: "Editor y Previsualizador de Markdown",
    description: "Editor de Markdown en tiempo real con previsualización en vivo, soporte de sintaxis GitHub Flavour y exportación a HTML.",
    seoTitle: "Editor Markdown Online Gratis - Vista Previa en Vivo y Exportador",
    metaDescription: "Escribe y formatea Markdown con vista previa en vivo dividida. Soporta tablas, listas de tareas, bloques de código y exportación HTML.",
    h1Heading: "Editor de Markdown con Vista Previa en Vivo",
    shortIntro: "Escribe documentación técnica, artículos y notas con renderizado en tiempo real y herramientas de formato rápido.",
    features: [
      "Vista previa en tiempo real con desplazamiento sincronizado",
      "Soporte completo para GitHub Flavored Markdown (GFM)",
      "Resaltado de sintaxis en bloques de código",
      "Exportación a archivo .md, HTML limpio o copia directa"
    ],
    howToUseSteps: [
      "Escribe tu contenido en sintaxis Markdown en el panel izquierdo.",
      "Observa el resultado renderizado de inmediato en el panel derecho.",
      "Usa la barra de herramientas para aplicar negritas, enlaces, tablas o exportar."
    ]
  },
  "slug-generator": {
    name: "Generador de Slug para URL",
    description: "Convierte títulos, nombres y frases en slugs de URL limpios, amigables para SEO y libres de caracteres especiales.",
    seoTitle: "Generador de URL Slug Online Gratis - Slugs SEO Amigables",
    metaDescription: "Crea URLs limpias y legibles para tus artículos, productos y páginas web eliminando tildes, símbolos y espacios.",
    h1Heading: "Generador de Slugs de URL para SEO",
    shortIntro: "Transforma texto en identificadores legibles por motores de búsqueda con soporte completo para normalización de caracteres.",
    features: [
      "Eliminación automática de acentos y caracteres especiales",
      "Separadores configurables (guiones, guiones bajos o personalizados)",
      "Conversión a minúsculas y eliminación de palabras vacías (stop words)",
      "Copiar al portapapeles en un solo clic"
    ],
    howToUseSteps: [
      "Pega el título o texto del artículo en la entrada.",
      "Elige el delimitador deseado (habitualmente guion '-').",
      "Copia el slug generado para usarlo en tu CMS o estructura de rutas."
    ]
  },
  "remove-duplicate-lines": {
    name: "Eliminador de Líneas Duplicadas",
    description: "Limpia y deduplica listas de texto eliminando filas repetidas, con opciones de ordenamiento y filtrado de espacios.",
    seoTitle: "Eliminar Líneas Duplicadas Online - Depurar Listas de Texto",
    metaDescription: "Elimina líneas repetidas de tus listas, archivos de datos o correos al instante. Opciones para ordenar alfabéticamente y recortar espacios.",
    h1Heading: "Eliminador de Líneas Duplicadas de Texto",
    shortIntro: "Depura listas masivas de texto, URLs o identificadores eliminando duplicados de forma rápida y precisa.",
    features: [
      "Detección sensible o insensible a mayúsculas y minúsculas",
      "Ordenamiento alfabético automático (A-Z / Z-A) o preservación de orden original",
      "Eliminación de líneas en blanco y recorte de espacios circundantes",
      "Estadísticas de líneas eliminadas y líneas únicas resultantes"
    ],
    howToUseSteps: [
      "Pega tu lista de elementos o datos con duplicados.",
      "Configura las opciones de sensibilidad a mayúsculas y ordenamiento.",
      "Obtén la lista única limpia y lista para exportar."
    ]
  },
  "character-frequency-counter": {
    name: "Analizador de Frecuencia de Caracteres",
    description: "Analiza la distribución y frecuencia de cada letra, número, símbolo y espacio en tu texto con gráficos y tablas.",
    seoTitle: "Contador de Frecuencia de Caracteres Online - Análisis de Letras",
    metaDescription: "Descubre la frecuencia de aparición de cada carácter y palabra en tu texto. Visualiza estadísticas y porcentajes detallados.",
    h1Heading: "Analizador de Frecuencia de Caracteres y Letras",
    shortIntro: "Herramienta analítica de texto para lingüistas, criptografía básica y optimización de contenido.",
    features: [
      "Tabla detallada de recuento y porcentaje por carácter",
      "Gráfico visual de distribución de frecuencias",
      "Opciones para ignorar mayúsculas, espacios y puntuación",
      "Exportación de resultados a formato CSV o tabla"
    ],
    howToUseSteps: [
      "Ingresa el texto a analizar en el editor.",
      "Ajusta los filtros de mayúsculas y caracteres especiales.",
      "Explora la tabla de distribución y los porcentajes calculados."
    ]
  },
  "binary-to-text": {
    name: "Convertidor de Binario a Texto",
    description: "Convierte código binario (0 y 1) a texto ASCII/UTF-8 legible y viceversa con separación personalizable.",
    seoTitle: "Convertidor de Binario a Texto y Texto a Binario Online",
    metaDescription: "Convierte fácilmente código binario a texto legible o traduce texto ordinario a su representación binaria de 8 bits.",
    h1Heading: "Convertidor de Binario a Texto y Texto a Binario",
    shortIntro: "Traduce rápidamente secuencias binarias de bytes a caracteres legibles y viceversa para propósitos educativos y de desarrollo.",
    features: [
      "Conversión bidireccional instantánea (Binario ⇄ Texto)",
      "Soporte para formato de 8 bits por byte con o sin espacios",
      "Detección y validación de entradas binarias incorrectas",
      "Codificación completa en UTF-8 para caracteres internacionales"
    ],
    howToUseSteps: [
      "Pega tu secuencia binaria o escribe texto normal en el panel correspondiente.",
      "Elige el modo de traducción y el delimitador de bytes.",
      "Copia el resultado convertido al instante."
    ]
  },
  "hex-to-text": {
    name: "Convertidor de Hexadecimal a Texto",
    description: "Convierte cadenas en formato Hexadecimal a texto legible y viceversa con opciones de codificación UTF-8.",
    seoTitle: "Convertidor de Hex a Texto y Texto a Hexadecimal Online",
    metaDescription: "Decodifica valores hexadecimales a texto legible o codifica cadenas de texto en formato hexadecimal limpio.",
    h1Heading: "Convertidor de Hexadecimal a Texto Online",
    shortIntro: "Herramienta para desarrolladores que permite traducir valores hex a cadenas de caracteres y viceversa al instante.",
    features: [
      "Conversión bidireccional (Hexadecimal ⇄ Texto)",
      "Soporte de prefijos opcionales (0x, \\x o separados por espacios)",
      "Compatibilidad total con caracteres especiales y emojis UTF-8",
      "Validación de cadenas hexadecimales válidas en tiempo real"
    ],
    howToUseSteps: [
      "Introduce el código hexadecimal o el texto que deseas convertir.",
      "Selecciona el formato de salida y el separador de bytes.",
      "Copia los datos convertidos con un solo clic."
    ]
  },
  "morse-code-translator": {
    name: "Traductor de Código Morse",
    description: "Traduce texto a código Morse y reproduce el audio correspondiente o decodifica señales Morse a texto legible.",
    seoTitle: "Traductor de Código Morse Online - Audio, Texto y Señales",
    metaDescription: "Traduce texto a código Morse con reproductor de audio integrado y decodifica puntos y rayas a texto al instante.",
    h1Heading: "Traductor de Código Morse con Reproductor de Audio",
    shortIntro: "Codifica y decodifica código Morse internacional con reproducción de sonido de tonos y visualización clara de puntos y rayas.",
    features: [
      "Traducción bidireccional Texto ⇄ Código Morse",
      "Reproducción de audio con velocidad (WPM) y frecuencia ajustables",
      "Tabla de referencia rápida del alfabeto y números en Morse",
      "Soporte para caracteres internacionales y signos de puntuación"
    ],
    howToUseSteps: [
      "Escribe tu mensaje en texto o introduce puntos (.) y rayas (-).",
      "Presiona 'Reproducir' para escuchar la señal acústica de Morse.",
      "Copia la traducción generada al portapapeles."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Cifrador y Descifrador César",
    description: "Codifica y descodifica mensajes utilizando el clásico cifrado César con desplazamiento personalizable de 1 a 25 y fuerza bruta.",
    seoTitle: "Cifrado César Online - Codificador, Decodificador y Fuerza Bruta",
    metaDescription: "Cifra y descifra mensajes con el método de sustitución César. Ajusta el desplazamiento o explora todas las 25 combinaciones posibles.",
    h1Heading: "Cifrador y Descifrador de Código César",
    shortIntro: "Herramienta criptográfica clásica para cifrar, descifrar y quebrar textos con desplazamiento alfabético.",
    features: [
      "Desplazamiento ajustable de 1 a 25 posiciones (incluido ROT13)",
      "Modo de ataque por fuerza bruta que muestra los 25 desplazamientos a la vez",
      "Preservación opcional de mayúsculas, minúsculas y caracteres especiales",
      "Explicación didáctica del algoritmo de sustitución"
    ],
    howToUseSteps: [
      "Ingresa el texto que deseas cifrar o descifrar.",
      "Elige el número de posiciones de desplazamiento (Shift).",
      "Copia el mensaje codificado o revisa la tabla de fuerza bruta para descifrar."
    ]
  }
,
  "text-to-file": {
    name: "Creador de Archivos de Texto (.TXT)",
    description: "Crea, edita y descarga archivos de texto plano (.txt) directamente en tu navegador con estadísticas en tiempo real y autoguardado.",
    seoTitle: "Creador de Archivos de Texto TXT Online Gratis | RevaTools Kit",
    metaDescription: "Crea, edita y descarga archivos .txt al instante en tu navegador. Rápido, privado, sin registro, con contador de palabras y autoguardado.",
    h1Heading: "Creador de Archivos de Texto y Generador .TXT",
    shortIntro: "Crea, edita y descarga archivos de texto plano (.txt) al instante directamente desde tu navegador sin instalar ningún software.",
    features: [
      "Descarga directa en formato .TXT con codificación UTF-8 universal.",
      "Estadísticas en tiempo real: palabras, caracteres, líneas y tamaño de archivo.",
      "Autoguardado local automático para no perder borradores.",
      "100% privado y seguro: el texto nunca sale de tu navegador."
    ],
    howToUseSteps: [
      "Escribe o pega el texto en el editor en línea.",
      "Personaliza el nombre del archivo si lo deseas en el campo superior.",
      "Revisa el conteo de palabras y tamaño en tiempo real.",
      "Haz clic en 'Guardar como .TXT' para descargar el archivo a tu dispositivo."
    ],
    benefits: [
      "Sin instalaciones: funciona al instante en móviles, tabletas y ordenadores.",
      "Máxima privacidad: procesamiento local sin subir datos a servidores.",
      "Compatible con todos los sistemas operativos (Windows, Mac, Linux, Android, iOS)."
    ],
    useCases: [
      "Tomar notas rápidas y exportarlas como texto limpio sin formato.",
      "Crear archivos de configuración o notas de código para desarrolladores.",
      "Guardar listas de tareas y borradores sin formato enriquecido innecesario."
    ],
    faqs: [
      {
        question: "¿Esta herramienta para crear archivos de texto es gratuita?",
        answer: "Sí, es 100% gratuita, ilimitada y no requiere registro ni descargas adicionales."
      },
      {
        question: "¿Mis datos están seguros?",
        answer: "Completamente seguros. El procesamiento se ejecuta de manera local en tu navegador y ningún texto se envía a servidores."
      }
    ]
  }
};

// ==========================================
// PORTUGUESE (PT) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Contador de Palavras e Caracteres",
    description: "Conte palavras, caracteres, frases, parágrafos, tempo de leitura e tempo de fala em tempo real.",
    seoTitle: "Contador de Palavras Online Grátis - Caracteres e Tempo de Leitura",
    metaDescription: "Analise seu texto instantaneamente: contagem precisa de palavras, caracteres (com/sem espaços), frases, parágrafos e estimativa de leitura.",
    h1Heading: "Contador de Palavras e Caracteres Online",
    shortIntro: "Ferramenta rápida e precisa de análise textual para redatores, estudantes e profissionais de SEO.",
    features: [
      "Contagem de palavras e caracteres com e sem espaços",
      "Cálculo de frases, parágrafos e densidade de palavras-chave",
      "Estimativa de tempo de leitura e locução",
      "Processamento em tempo real seguro e direto no navegador"
    ],
    howToUseSteps: [
      "Digite ou cole seu texto na área de edição.",
      "Acompanhe a atualização das métricas instantaneamente.",
      "Verifique as estatísticas de tempo de leitura e densidade de termos."
    ]
  },
  "case-converter": {
    name: "Conversor de Maiúsculas e Minúsculas",
    description: "Converta texto entre MAIÚSCULAS, minúsculas, Primeira Letra Maiúscula, camelCase, snake_case e kebab-case.",
    seoTitle: "Conversor de Letras Maiúsculas e Minúsculas Online",
    metaDescription: "Altere facilmente o formato do texto para maiúsculas, minúsculas, formato título, alternado, camelCase e snake_case.",
    h1Heading: "Conversor de Maiúsculas e Minúsculas de Texto",
    shortIntro: "Formate qualquer texto ou variável de programação para múltiplos padrões de capitalização instantaneamente.",
    features: [
      "Formatos comuns: MAIÚSCULAS, minúsculas, Formato de Título e Frase",
      "Formatos para desenvolvedores: camelCase, PascalCase, snake_case, kebab-case",
      "Efeitos especiais: aLtErNaDo e Texto Invertido",
      "Cópia rápida com um clique para a área de transferência"
    ],
    howToUseSteps: [
      "Cole seu texto no campo de entrada.",
      "Clique no estilo de capitalização desejado.",
      "Copie o texto convertido diretamente."
    ]
  },
  "diff-checker": {
    name: "Comparador de Textos (Diff Checker)",
    description: "Compare dois textos ou códigos e destaque diferenças, adições e exclusões linha por linha.",
    seoTitle: "Comparador de Textos Online Grátis - Diff Checker de Código",
    metaDescription: "Compare duas versões de um texto ou código e visualize alterações, exclusões e inserções com destaque colorido instantâneo.",
    h1Heading: "Comparador de Textos e Códigos Online",
    shortIntro: "Ferramenta visual de diff para inspecionar alterações e divergências entre documentos e códigos.",
    features: [
      "Visualização lado a lado (Split) ou unificada (Inline)",
      "Destaque em nível de linha e de caractere individual",
      "Opções para ignorar espaços em branco e maiúsculas/minúsculas",
      "Processamento 100% no navegador garantindo total privacidade"
    ],
    howToUseSteps: [
      "Insira o texto original à esquerda e a nova versão à direita.",
      "Selecione o modo de visualização lado a lado ou unificado.",
      "Analise as alterações inseridas (verde) e removidas (vermelho)."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Gerador de Lorem Ipsum",
    description: "Gere textos de preenchimento fictício personalizados por parágrafos, frases, palavras ou listas.",
    seoTitle: "Gerador de Lorem Ipsum Online - Texto Dummy para Designers",
    metaDescription: "Crie textos simulados Lorem Ipsum com facilidade para layouts, protótipos, design gráfico e testes de tipografia.",
    h1Heading: "Gerador de Texto Dummy Lorem Ipsum",
    shortIntro: "Crie texto fictício clássico ou formatado com tags HTML para suas maquetes e projetos visuais.",
    features: [
      "Geração flexível por parágrafos, frases, palavras ou listas",
      "Opção de iniciar com o padrão 'Lorem ipsum dolor sit amet...'",
      "Formatação opcional com tags HTML (<p>, <ul>, <li>)",
      "Botão de cópia rápida para agilizar seu fluxo de trabalho"
    ],
    howToUseSteps: [
      "Defina a quantidade e o tipo de unidade (parágrafos, palavras, etc.).",
      "Habilite ou desabilite a inclusão de tags HTML conforme necessário.",
      "Clique em 'Gerar' e copie o texto fictício para o seu projeto."
    ]
  },
  "markdown-editor": {
    name: "Editor e Visualizador de Markdown",
    description: "Editor de Markdown em tempo real com pré-visualização ao vivo, suporte a GitHub Flavour e exportação para HTML.",
    seoTitle: "Editor Markdown Online Grátis - Pré-visualização e Exportador",
    metaDescription: "Escreva e formate documentos Markdown com visualização ao vivo dividida. Suporte a tabelas, listas de tarefas e exportação HTML.",
    h1Heading: "Editor de Markdown com Pré-visualização ao Vivo",
    shortIntro: "Produza documentação, notas e artigos em Markdown com visualização instantânea e ferramentas de formatação rápida.",
    features: [
      "Pré-visualização em tempo real com rolagem sincronizada",
      "Suporte completo ao GitHub Flavored Markdown (GFM)",
      "Destaque de sintaxe para blocos de código",
      "Exportação direta para arquivos .md, HTML ou cópia limpa"
    ],
    howToUseSteps: [
      "Digite seu conteúdo em Markdown no editor à esquerda.",
      "Veja a renderização formatada no painel à direita em tempo real.",
      "Use as ferramentas da barra para formatar ou exportar para HTML."
    ]
  },
  "slug-generator": {
    name: "Gerador de Slug para URL",
    description: "Converta títulos, nomes e frases em slugs de URL limpos, otimizados para SEO e livres de caracteres especiais.",
    seoTitle: "Gerador de URL Slug Online Grátis - Slugs Amigáveis para SEO",
    metaDescription: "Gere links amigáveis e limpos para seus posts, páginas e produtos removendo acentos, símbolos e espaços.",
    h1Heading: "Gerador de Slugs de URL Otimizados para SEO",
    shortIntro: "Transforme qualquer título em uma URL limpa e legível por motores de busca com suporte à normalização de caracteres.",
    features: [
      "Remoção automática de acentos gráficos e caracteres especiais",
      "Separadores configuráveis (hífen, underline ou personalizado)",
      "Conversão para minúsculas e remoção opcional de stop words",
      "Cópia rápida para a área de transferência"
    ],
    howToUseSteps: [
      "Cole o título ou frase no campo de entrada.",
      "Escolha o separador desejado (padrão: hífen '-').",
      "Copie a URL amigável gerada para usar no seu CMS ou rotas."
    ]
  },
  "remove-duplicate-lines": {
    name: "Removedor de Linhas Duplicadas",
    description: "Limpe e desduplique listas de texto removendo linhas repetidas, com opções de ordenação e limpeza de espaços.",
    seoTitle: "Remover Linhas Duplicadas Online - Limpar Listas de Texto",
    metaDescription: "Elimine linhas duplicadas em listas de emails, dados ou códigos instantaneamente. Ordene em ordem alfabética e remova vazios.",
    h1Heading: "Removedor de Linhas Duplicadas de Texto",
    shortIntro: "Higienize grandes listas de dados, URLs ou palavras removendo itens repetidos de forma prática e rápida.",
    features: [
      "Comparação sensível ou insensível a maiúsculas/minúsculas",
      "Ordenação alfabética automática (A-Z / Z-A) ou preservação da ordem original",
      "Remoção de linhas em branco e espaços sobressalentes",
      "Contadores de linhas originais, duplicatas removidas e linhas únicas"
    ],
    howToUseSteps: [
      "Cole sua lista contendo itens repetidos na caixa de texto.",
      "Ajuste as preferências de sensibilidade a maiúsculas e ordenação.",
      "Obtenha a lista desduplicada e copie com um clique."
    ]
  },
  "character-frequency-counter": {
    name: "Analisador de Frequência de Caracteres",
    description: "Analise a distribuição e contagem de cada letra, número, símbolo e espaço no seu texto com gráficos e tabelas.",
    seoTitle: "Contador de Frequência de Caracteres Online - Estatísticas de Letras",
    metaDescription: "Descubra a frequência de ocorrência de cada caractere em seu texto. Visualize tabelas de porcentagem e gráficos de distribuição.",
    h1Heading: "Analisador de Frequência de Caracteres e Letras",
    shortIntro: "Ferramenta de análise textual para linguística, estudos estatísticos e análise de densidade de caracteres.",
    features: [
      "Tabela completa com contagem absoluta e porcentagem de cada caractere",
      "Gráfico visual de barras da distribuição de frequência",
      "Filtros para ignorar maiúsculas, espaços ou pontuações",
      "Exportação dos dados para formato de tabela ou CSV"
    ],
    howToUseSteps: [
      "Digite ou cole o texto que deseja analisar.",
      "Configure os filtros de letras maiúsculas e símbolos.",
      "Analise a tabela de frequências e a distribuição percentual."
    ]
  },
  "binary-to-text": {
    name: "Conversor de Binário para Texto",
    description: "Converta código binário (0s e 1s) para texto legível em UTF-8/ASCII e vice-versa com delimitadores configuráveis.",
    seoTitle: "Conversor de Binário para Texto e Texto para Binário Online",
    metaDescription: "Traduza código binário de 8 bits para texto legível ou converta frases e palavras em sequências binárias instantaneamente.",
    h1Heading: "Conversor de Binário para Texto e Texto para Binário",
    shortIntro: "Traduza facilmente bytes binários em caracteres alfanuméricos e vice-versa para aprendizagem e desenvolvimento.",
    features: [
      "Conversão bidirecional em tempo real (Binário ⇄ Texto)",
      "Suporte a formatos de 8 bits com ou sem separação por espaços",
      "Validação de entrada binária com detecção de erros",
      "Compatibilidade completa com caracteres internacionais UTF-8"
    ],
    howToUseSteps: [
      "Insira a sequência binária ou o texto no campo respectivo.",
      "Selecione o sentido da conversão e o separador desejado.",
      "Copie o resultado convertido instantaneamente."
    ]
  },
  "hex-to-text": {
    name: "Conversor de Hexadecimal para Texto",
    description: "Converta sequências em formato Hexadecimal para texto legível e codifique textos em valores hexadecimais.",
    seoTitle: "Conversor de Hexadecimal para Texto Online - Codificar e Decodificar",
    metaDescription: "Decodifique valores hexadecimais para texto UTF-8 ou converta qualquer texto em valores hexadecimais formatados.",
    h1Heading: "Conversor de Hexadecimal para Texto Online",
    shortIntro: "Ferramenta de conversão rápida entre cadeias hexadecimais e texto legível com suporte a múltiplos delimitadores.",
    features: [
      "Conversão bidirecional (Hexadecimal ⇄ Texto)",
      "Opções de prefixo (0x, \\x ou separado por espaços)",
      "Compatibilidade integral com acentuação e emojis UTF-8",
      "Validação de caracteres hexadecimais em tempo real"
    ],
    howToUseSteps: [
      "Cole os valores hexadecimais ou o texto comum a ser convertido.",
      "Selecione o formato de saída e os delimitadores preferidos.",
      "Copie os dados convertidos diretamente para a área de transferência."
    ]
  },
  "morse-code-translator": {
    name: "Tradutor de Código Morse",
    description: "Traduza texto para código Morse com reprodução de áudio ou decodifique sinais de pontos e traços para texto.",
    seoTitle: "Tradutor de Código Morse Online com Áudio - Codificar e Decodificar",
    metaDescription: "Traduza texto para código Morse internacional e ouça o áudio da transmissão. Decodifique pontos e traços para texto facilmente.",
    h1Heading: "Tradutor de Código Morse com Áudio Integrado",
    shortIntro: "Codifique e decodifique código Morse internacional com reprodução de bips sonoros e visualização clara de sinais.",
    features: [
      "Tradução bidirecional Texto ⇄ Código Morse",
      "Reprodutor sonoro com controle de velocidade (WPM) e frequência de tom",
      "Tabela de consulta com todo o alfabeto e numerais em Morse",
      "Suporte a pontuações e caracteres especiais"
    ],
    howToUseSteps: [
      "Digite seu texto ou insira sinais em Morse (. e -).",
      "Clique em 'Tocar' para escutar o áudio acústico do código.",
      "Copie a tradução gerada para usar onde precisar."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Cifrador e Decifrador de César",
    description: "Cifre e decifre mensagens com a clássica Cifra de César com deslocamento ajustável de 1 a 25 e ataque de força bruta.",
    seoTitle: "Cifra de César Online - Codificador, Decodificador e Força Bruta",
    metaDescription: "Criptografe e descriptografe mensagens usando a cifra de César. Ajuste o deslocamento alfabético ou quebre códigos por força bruta.",
    h1Heading: "Cifrador e Decifrador de Cifra de César",
    shortIntro: "Ferramenta clássica de criptografia para codificar, decodificar e quebrar cifras de deslocamento alfabético.",
    features: [
      "Deslocamento ajustável de 1 a 25 posições (incluindo ROT13)",
      "Modo de força bruta exibindo todas as 25 permutações simultaneamente",
      "Preservação opcional de maiúsculas, minúsculas e pontuação",
      "Explicação educativa sobre a mecânica da cifra histórica"
    ],
    howToUseSteps: [
      "Insira a mensagem que deseja codificar ou decodificar.",
      "Ajuste o número de posições de deslocamento (Shift).",
      "Copie o resultado ou use a tabela de força bruta para descobrir a chave."
    ]
  }
,
  "text-to-file": {
    name: "Criador de Arquivos de Texto (.TXT)",
    description: "Crie, edite e baixe arquivos de texto puro (.txt) diretamente no seu navegador com métricas em tempo real e salvamento automático de rascunhos.",
    seoTitle: "Criador de Arquivos de Texto TXT Online Grátis | RevaTools Kit",
    metaDescription: "Crie, edite e baixe arquivos .txt instantaneamente no seu navegador. Rápido, seguro, gratuito, com contagem de palavras e salvamento automático.",
    h1Heading: "Criador de Arquivos de Texto e Gerador .TXT",
    shortIntro: "Crie, edite e baixe arquivos de texto (.txt) instantaneamente no seu navegador sem precisar instalar nada.",
    features: [
      "Download direto em formato .TXT com codificação universal UTF-8.",
      "Estatísticas em tempo real: palavras, caracteres, linhas e tamanho em bytes.",
      "Salvamento automático local para nunca perder o progresso do texto.",
      "100% privado: seu texto permanece exclusivamente no seu dispositivo."
    ],
    howToUseSteps: [
      "Digite ou cole seu texto na área de edição.",
      "Ajuste o nome do arquivo se desejar no campo correspondente.",
      "Confira a contagem de palavras e caracteres atualizada na barra inferior.",
      "Clique em 'Salvar como .TXT' para baixar o arquivo instantaneamente."
    ],
    benefits: [
      "Sem necessidade de instalação: acesse pelo celular, tablet ou computador.",
      "Privacidade completa: processamento 100% no navegador sem envio a servidores.",
      "Compatibilidade universal com todos os editores de texto."
    ],
    useCases: [
      "Anotações rápidas sem formatação para envio por e-mail ou código.",
      "Geração de arquivos de configuração, scripts e logs para desenvolvedores.",
      "Rascunhos de artigos e postagens sem distrações visuais."
    ],
    faqs: [
      {
        question: "O criador de arquivos .txt é gratuito?",
        answer: "Sim, a ferramenta é totalmente gratuita, sem limites de uso e sem cadastro."
      },
      {
        question: "Os textos digitados ficam salvos em algum servidor?",
        answer: "Não. Todo o processamento ocorre no seu próprio navegador e nada é enviado para a nuvem."
      }
    ]
  }
};

// ==========================================
// GERMAN (DE) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Wort- und Zeichenzähler",
    description: "Zählt Wörter, Zeichen, Sätze, Absätze, Lesezeit und Sprechzeit in Echtzeit.",
    seoTitle: "Kostenloser Online-Wortzähler - Zeichen, Sätze und Lesezeit",
    metaDescription: "Analysieren Sie Texte sofort: genaue Anzahl von Wörtern, Zeichen (mit/ohne Leerzeichen), Sätzen, Absätzen und Lesezeit.",
    h1Heading: "Online Wort- und Zeichenzähler",
    shortIntro: "Präzises Echtzeit-Textanalyse-Tool für Autoren, Redakteure, Studenten und SEO-Experten.",
    features: [
      "Zählung von Wörtern und Zeichen mit und ohne Leerzeichen",
      "Erkennung von Sätzen, Absätzen und Keyword-Dichte",
      "Berechnung von geschätzter Lese- und Sprechzeit",
      "Vollständige Verarbeitung im Browser für maximalen Datenschutz"
    ],
    howToUseSteps: [
      "Geben Sie Ihren Text ein oder fügen Sie ihn in das Textfeld ein.",
      "Beobachten Sie die Zählerstände in Echtzeit während des Tippens.",
      "Sehen Sie sich erweiterte Werte wie Lesezeit und Textkomplexität an."
    ]
  },
  "case-converter": {
    name: "Groß-/Kleinschreibung Konverter",
    description: "Konvertiert Text zwischen GROSSBUCHSTABEN, kleinbuchstaben, Titelschrift, camelCase, snake_case und kebab-case.",
    seoTitle: "Text Groß-/Kleinschreibung Konverter Online - Textformate",
    metaDescription: "Ändern Sie die Groß- und Kleinschreibung von Texten blitzschnell: Großbuchstaben, Kleinbuchstaben, Titelschreibweise, camelCase und snake_case.",
    h1Heading: "Groß- und Kleinschreibung Textkonverter",
    shortIntro: "Formatieren Sie beliebige Texte oder Code-Bezeichner sofort in verschiedene typografische Stile.",
    features: [
      "Standardstile: GROSSBUCHSTABEN, kleinbuchstaben, Titelschrift, Satzanfang groß",
      "Programmierformate: camelCase, PascalCase, snake_case, kebab-case",
      "Spezialformate: aLtErNiErEnD und umgekehrter Text",
      "Mit einem Klick in die Zwischenablage kopieren"
    ],
    howToUseSteps: [
      "Fügen Sie Ihren Text in das Eingabefeld ein.",
      "Klicken Sie auf die Schaltfläche des gewünschten Groß-/Kleinschreibstils.",
      "Kopieren Sie den transformierten Text direkt heraus."
    ]
  },
  "diff-checker": {
    name: "Textvergleich (Diff Checker)",
    description: "Vergleicht zwei Texte oder Code-Dateien und hebt Unterschiede, Hinzufügungen und Löschungen übersichtlich hervor.",
    seoTitle: "Kostenloser Online Textvergleich - Diff Checker für Text & Code",
    metaDescription: "Finden Sie Unterschiede zwischen zwei Text- oder Code-Versionen sofort mit farblicher Hervorhebung von Änderungen.",
    h1Heading: "Online Text- und Code-Vergleichstool",
    shortIntro: "Visuelles Diff-Werkzeug zur präzisen Inspektion von Abweichungen zwischen Dokumentversionen und Quellcode.",
    features: [
      "Nebeneinander-Ansicht (Split) oder zusammenhängende Ansicht (Inline)",
      "Hervorhebung auf Zeilen- und Zeichenebene",
      "Optionen zum Ignorieren von Leerzeichen und Groß-/Kleinschreibung",
      "100 % clientseitige Verarbeitung für absolute Datensicherheit"
    ],
    howToUseSteps: [
      "Fügen Sie den Originaltext links und die geänderte Version rechts ein.",
      "Wählen Sie die geteilte oder einspaltige Vergleichsansicht.",
      "Prüfen Sie hinzugefügte (grün) und gelöschte (rot) Abschnitte."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Lorem Ipsum Generator",
    description: "Erstellt individuellen Blindtext nach Absätzen, Sätzen, Wörtern oder Listen für Layouts und Prototypen.",
    seoTitle: "Lorem Ipsum Generator Online - Blindtext für Designer & Entwickler",
    metaDescription: "Generieren Sie anpassbaren Lorem-Ipsum-Blindtext für Webdesign, Drucklayouts, Mockups und Typografie-Tests.",
    h1Heading: "Lorem Ipsum Blindtext Generator",
    shortIntro: "Erstellen Sie klassischen oder HTML-formatierten Blindtext für Designentwürfe und Prototypen.",
    features: [
      "Flexible Generierung nach Absätzen, Sätzen, Wörtern oder Listen",
      "Option, immer mit 'Lorem ipsum dolor sit amet...' zu beginnen",
      "Optionale Ausgabe mit HTML-Tags (<p>, <ul>, <li>)",
      "Schneller Kopier-Button für effizienten Workflow"
    ],
    howToUseSteps: [
      "Wählen Sie die gewünschte Anzahl und Einheit (Absätze, Wörter etc.).",
      "Aktivieren oder deaktivieren Sie HTML-Formatierungen nach Bedarf.",
      "Klicken Sie auf 'Generieren' und kopieren Sie den Blindtext."
    ]
  },
  "markdown-editor": {
    name: "Markdown Editor & Live-Vorschau",
    description: "Echtzeit-Markdown-Editor mit synchronisierter Live-Vorschau, GitHub-Flavored-Unterstützung und HTML-Export.",
    seoTitle: "Kostenloser Online Markdown Editor - Live-Vorschau & Export",
    metaDescription: "Schreiben und formatieren Sie Markdown mit synchronisierter Live-Vorschau. Unterstützt Tabellen, Aufgabenlisten und HTML-Export.",
    h1Heading: "Markdown Editor mit Live-Vorschau",
    shortIntro: "Erstellen Sie technische Dokumentationen, Notizen und Artikel mit sofortiger visueller Vorschau.",
    features: [
      "Echtzeit-Vorschau mit synchronem Scrollen",
      "Vollständige Unterstützung für GitHub Flavored Markdown (GFM)",
      "Syntax-Hervorhebung in Code-Blöcken",
      "Export als .md-Datei, sauberer HTML-Code oder direktes Kopieren"
    ],
    howToUseSteps: [
      "Schreiben Sie Ihren Markdown-Text im linken Editor-Bereich.",
      "Sehen Sie die gerenderte Vorschau im rechten Fenster in Echtzeit.",
      "Nutzen Sie die Werkzeugleiste für Formatierungen oder den HTML-Export."
    ]
  },
  "slug-generator": {
    name: "URL Slug Generator",
    description: "Konvertiert Titel und Phrasen in saubere, SEO-freundliche URL-Slugs ohne Sonderzeichen und Umlaute.",
    seoTitle: "URL Slug Generator Online - SEO-freundliche URLs erstellen",
    metaDescription: "Erstellen Sie saubere, suchmaschinenfreundliche URLs für Ihre Artikel und Seiten. Wandelt Umlaute, Akzente und Leerzeichen um.",
    h1Heading: "SEO URL Slug Generator",
    shortIntro: "Wandeln Sie Text in suchmaschinenoptimierte Web-Adressen mit automatischer Umlaut- und Sonderzeichenbereinigung um.",
    features: [
      "Automatische Umwandlung deutscher Umlaute (ä->ae, ö->oe, ü->ue, ß->ss)",
      "Konfigurierbare Trennzeichen (Bindestrich, Unterstrich oder benutzerdefiniert)",
      "Automatische Kleinschreibung und optionale Filterung von Füllwörtern",
      "Mit einem Klick in die Zwischenablage kopieren"
    ],
    howToUseSteps: [
      "Fügen Sie die Überschrift oder den Titel in das Textfeld ein.",
      "Wählen Sie das gewünschte Trennzeichen (Standard: Bindestrich '-').",
      "Kopieren Sie den bereinigten Slug für Ihr CMS oder Webprojekt."
    ]
  },
  "remove-duplicate-lines": {
    name: "Doppelte Zeilen Entfernen",
    description: "Bereinigt Textlisten durch das Entfernen doppelter Zeilen mit Optionen zur Sortierung und Leerzeilen-Bereinigung.",
    seoTitle: "Doppelte Zeilen Entfernen Online - Textlisten Bereinigen",
    metaDescription: "Entfernen Sie doppelte Zeilen aus Textlisten, E-Mail-Listen oder Datensätzen sofort. Mit alphabetischer Sortierung und Leerzeichenbereinigung.",
    h1Heading: "Doppelte Zeilen aus Text Entfernen",
    shortIntro: "Bereinigen Sie umfangreiche Datensätze, URL-Listen und Tabellendaten durch schnelles Entfernen von Duplikaten.",
    features: [
      "Unterscheidung von Groß-/Kleinschreibung aktivierbar/deaktivierbar",
      "Automatische alphabetische Sortierung (A-Z / Z-A) oder Beibehaltung der Reihenfolge",
      "Entfernen von Leerzeilen und überflüssigen Leerzeichen",
      "Statistiken über ursprüngliche Zeilen, entfernte Duplikate und verbleibende Zeilen"
    ],
    howToUseSteps: [
      "Fügen Sie Ihre Liste mit doppelten Zeilen in das Textfeld ein.",
      "Stellen Sie Sortierung und Groß-/Kleinschreib-Optionen ein.",
      "Kopieren Sie die bereinigte Liste mit eindeutigen Zeilen."
    ]
  },
  "character-frequency-counter": {
    name: "Zeichenhäufigkeits-Analysator",
    description: "Analysiert die Verteilung und Häufigkeit aller Buchstaben, Zahlen, Symbole und Leerzeichen in Ihrem Text mit Diagrammen.",
    seoTitle: "Zeichenhäufigkeit Zähler Online - Buchstaben-Statistik & Analyse",
    metaDescription: "Ermitteln Sie die exakte Häufigkeit jedes Zeichens in Ihrem Text. Mit prozentualer Verteilungstabelle und visueller Auswertung.",
    h1Heading: "Zeichen- und Buchstabenhäufigkeits-Analysator",
    shortIntro: "Analysetool für Linguistik, Kryptografie und Textoptimierung zur Bestimmung der Buchstabenverteilung.",
    features: [
      "Detaillierte Tabelle mit absoluter Anzahl und prozentualem Anteil",
      "Visuelles Balkendiagramm der Zeichenverteilung",
      "Filter zum Ignorieren von Groß-/Kleinschreibung, Leerzeichen oder Satzzeichen",
      "Export der Analyseergebnisse als Tabelle oder CSV"
    ],
    howToUseSteps: [
      "Geben Sie den zu analysierenden Text in das Textfeld ein.",
      "Passen Sie die Filter für Großschreibung und Sonderzeichen an.",
      "Betrachten Sie die Verteilungstabelle und das Häufigkeitsdiagramm."
    ]
  },
  "binary-to-text": {
    name: "Binär zu Text Konverter",
    description: "Konvertiert Binärcode (0 und 1) in lesbaren Text (ASCII/UTF-8) und übersetzt normalen Text in Binärcode.",
    seoTitle: "Binär zu Text & Text zu Binär Konverter Online",
    metaDescription: "Übersetzen Sie 8-Bit-Binärcode schnell in lesbaren Text oder wandeln Sie Wörter und Sätze in Binärcode um.",
    h1Heading: "Binär zu Text und Text zu Binär Konverter",
    shortIntro: "Übersetzen Sie Binärsequenzen in verständliche Schriftzeichen und umgekehrt für Unterricht, IT und Analyse.",
    features: [
      "Echtzeit-Konvertierung in beide Richtungen (Binär ⇄ Text)",
      "Unterstützung von 8-Bit-Blöcken mit und ohne Leerzeichen-Trennzeichen",
      "Eingabevalidierung mit Fehleranzeige bei ungültigen Binärzeichen",
      "Vollständige UTF-8-Unterstützung für internationale Zeichen und Umlaute"
    ],
    howToUseSteps: [
      "Fügen Sie Binärcode oder normalen Text in das entsprechende Feld ein.",
      "Wählen Sie die Übersetzungsrichtung und das Byte-Trennzeichen.",
      "Kopieren Sie das umgewandelte Ergebnis sofort."
    ]
  },
  "hex-to-text": {
    name: "Hexadezimal zu Text Konverter",
    description: "Konvertiert Hexadezimal-Werte in lesbaren Text und kodiert beliebige Texte in hexadezimale Zeichenketten.",
    seoTitle: "Hex zu Text & Text zu Hex Konverter Online",
    metaDescription: "Dekodieren Sie Hexadezimal-Werte in UTF-8-Text oder wandeln Sie Textketten in saubere Hex-Zahlenfolgen um.",
    h1Heading: "Hexadezimal zu Text Konverter Online",
    shortIntro: "Entwickler-Werkzeug zur schnellen Übersetzung zwischen Hex-Codes und lesbarem Text.",
    features: [
      "Bidirektionale Konvertierung (Hexadezimal ⇄ Text)",
      "Präfix-Optionen (0x, \\x oder mit Leerzeichen getrennt)",
      "Vollständige Unterstützung für Sonderzeichen, Umlaute und Emojis",
      "Echtzeit-Validierung korrekter Hexadezimalwerte"
    ],
    howToUseSteps: [
      "Geben Sie den Hex-Code oder Text in das Eingabefeld ein.",
      "Wählen Sie das Ausgabeformat und die Trennzeichen.",
      "Kopieren Sie das konvertierte Resultat mit einem Klick."
    ]
  },
  "morse-code-translator": {
    name: "Morsecode Übersetzer",
    description: "Übersetzt Text in Morsecode mit Audio-Wiedergabe oder dekodiert Morse-Punkte und -Striche in lesbaren Text.",
    seoTitle: "Morsecode Übersetzer Online mit Audio - Text & Signale",
    metaDescription: "Übersetzen Sie Text in internationalen Morsecode mit Tonausgabe. Dekodieren Sie Punkte und Striche sofort in Text.",
    h1Heading: "Morsecode Übersetzer mit Audio-Wiedergabe",
    shortIntro: "Kodieren und dekodieren Sie Morsecode mit einstellbarem Audio-Signalton und übersichtlicher Morse-Alphabet-Tabelle.",
    features: [
      "Bidirektionale Übersetzung (Text ⇄ Morsecode)",
      "Audio-Wiedergabe mit anpassbarer Geschwindigkeit (WPM) und Tonfrequenz",
      "Integrierte Referenztabelle für das gesamte Morse-Alphabet und Ziffern",
      "Unterstützung gängiger Sonderzeichen und Satzzeichen"
    ],
    howToUseSteps: [
      "Geben Sie Ihren Text ein oder tippen Sie Morsecode (. und -).",
      "Klicken Sie auf 'Abspielen', um das akustische Morse-Signal zu hören.",
      "Kopieren Sie die Übersetzung in die Zwischenablage."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Cäsar-Chiffre Verschlüssler & Entschlüssler",
    description: "Verschlüsselt und entschlüsselt Texte mit der Cäsar-Verschiebung (1 bis 25) und bietet eine Brute-Force-Übersicht.",
    seoTitle: "Cäsar-Verschlüsselung Online - Chiffrieren, Dechiffrieren & Brute-Force",
    metaDescription: "Verschlüsseln und entschlüsseln Sie Nachrichten mit der klassischen Cäsar-Chiffre. Mit einstellbarem Shift und 25-Stufen Brute-Force-Analyse.",
    h1Heading: "Cäsar-Chiffre Verschlüsselung & Entschlüsselung",
    shortIntro: "Klassisches kryptografisches Werkzeug zum Ver- und Entschlüsseln von Texten mit alphabetischer Verschiebung.",
    features: [
      "Einstellbare Verschiebung von 1 bis 25 Positionen (inklusive ROT13)",
      "Brute-Force-Modus, der alle 25 möglichen Verschiebungen gleichzeitig anzeigt",
      "Erhalt von Groß-/Kleinschreibung und Sonderzeichen",
      "Erklärung der Funktionsweise des historischen Cäsar-Algorithmus"
    ],
    howToUseSteps: [
      "Geben Sie den zu ver- oder entschlüsselnden Text ein.",
      "Wählen Sie die Anzahl der Verschiebungspositionen (Shift).",
      "Kopieren Sie das Ergebnis oder nutzen Sie die Brute-Force-Tabelle zur Entschlüsselung."
    ]
  }
,
  "text-to-file": {
    name: "Textdatei-Ersteller (.TXT)",
    description: "Erstellen, bearbeiten und laden Sie reine Textdateien (.txt) direkt in Ihrem Browser herunter – mit Echtzeit-Statistiken und automatischer Entwurfsspeicherung.",
    seoTitle: "Textdatei Erstellen Online Kostenlos (.TXT) | RevaTools Kit",
    metaDescription: "Erstellen, bearbeiten und laden Sie .txt-Dateien sofort in Ihrem Browser herunter. Schnell, sicher, privat mit Live-Wortzähler und automatischem Speichern.",
    h1Heading: "Textdateien & .TXT Online Erstellen",
    shortIntro: "Erstellen, bearbeiten und laden Sie reine Textdateien (.txt) sofort in Ihrem Browser herunter – ohne Softwareinstallation.",
    features: [
      "Direkter .TXT-Download mit universeller UTF-8-Codierung.",
      "Echtzeit-Statistiken: Wörter, Zeichen, Zeilen und Dateigröße.",
      "Automatische lokale Entwurfsspeicherung im Browser.",
      "100% privat: Ihre Texte verlassen Ihren Browser zu keinem Zeitpunkt."
    ],
    howToUseSteps: [
      "Geben Sie Ihren Text in das Online-Textfeld ein oder fügen Sie ihn ein.",
      "Legen Sie bei Bedarf einen individuellen Dateinamen fest.",
      "Überprüfen Sie die Wort- und Zeichenstatistiken in der Fußzeile.",
      "Klicken Sie auf 'Als .TXT speichern', um die Datei sofort herunterzuladen."
    ],
    benefits: [
      "Keine Installation: Funktioniert direkt auf PC, Tablet und Smartphone.",
      "Vollständige Datensicherheit: Reine clientseitige Verarbeitung ohne Server-Uploads.",
      "Universell kompatibel mit Windows, Mac, Linux, Android und iOS."
    ],
    useCases: [
      "Schnelle Notizen machen und als sauberen Klartext speichern.",
      "Konfigurationsdateien und Code-Snippets für Entwickler erstellen.",
      "To-Do-Listen und Textentwürfe ohne störende Formatierungen festhalten."
    ],
    faqs: [
      {
        question: "Ist dieser Textdatei-Ersteller kostenlos?",
        answer: "Ja, das Tool ist zu 100 % kostenlos, unbegrenzt nutzbar und erfordert keine Registrierung."
      },
      {
        question: "Werden meine Texte auf einem Server gespeichert?",
        answer: "Nein, sämtliche Eingaben werden ausschließlich lokal in Ihrem Browser verarbeitet."
      }
    ]
  }
};

// ==========================================
// FRENCH (FR) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Compteur de Mots et Caractères",
    description: "Compte les mots, caractères, phrases, paragraphes, temps de lecture et temps de parole en temps réel.",
    seoTitle: "Compteur de Mots en Ligne Gratuit - Caractères et Temps de Lecture",
    metaDescription: "Analysez votre texte instantanément : nombre exact de mots, caractères (avec/sans espaces), phrases, paragraphes et temps de lecture.",
    h1Heading: "Compteur de Mots et Caractères en Ligne",
    shortIntro: "Outil précis d'analyse textuelle en temps réel pour rédacteurs, étudiants et spécialistes du référencement.",
    features: [
      "Comptage des mots et caractères avec et sans espaces",
      "Détection des phrases, paragraphes et densité de mots-clés",
      "Estimation du temps de lecture et de prise de parole",
      "Traitement direct et sécurisé dans le navigateur"
    ],
    howToUseSteps: [
      "Tapez ou collez votre texte dans la zone d'édition.",
      "Observez les indicateurs se mettre à jour en temps réel.",
      "Consultez les statistiques de temps de lecture et d'occurrences de mots."
    ]
  },
  "case-converter": {
    name: "Convertisseur de Majuscules et Minuscules",
    description: "Transformez votre texte en MAJUSCULES, minuscules, Casse Titre, camelCase, snake_case et kebab-case.",
    seoTitle: "Convertisseur Majuscules Minuscules en Ligne - Casse de Texte",
    metaDescription: "Modifiez facilement la casse de votre texte : majuscules, minuscules, format titre, casse alternée, camelCase et snake_case.",
    h1Heading: "Convertisseur de Casse de Texte en Ligne",
    shortIntro: "Formatez n'importe quel texte ou identifiant de code selon différents styles typographiques instantanément.",
    features: [
      "Styles standards : MAJUSCULES, minuscules, Casse de Titre et Casse de phrase",
      "Formats pour développeurs : camelCase, PascalCase, snake_case, kebab-case",
      "Styles spéciaux : aLtErNé et Texte Inversé",
      "Copie rapide en un clic dans le presse-papiers"
    ],
    howToUseSteps: [
      "Collez votre texte dans la zone de saisie.",
      "Cliquez sur le bouton du style de casse souhaité.",
      "Copiez directement le texte transformé."
    ]
  },
  "diff-checker": {
    name: "Comparateur de Texte (Diff Checker)",
    description: "Compare deux textes ou fichiers de code et met en évidence les différences, ajouts et suppressions ligne par ligne.",
    seoTitle: "Comparateur de Textes en Ligne Gratuit - Diff Checker Code & Texte",
    metaDescription: "Détectez instantanément les différences entre deux versions d'un texte ou de code avec un surlignage couleur clair.",
    h1Heading: "Comparateur de Textes et de Code en Ligne",
    shortIntro: "Outil visuel de diff pour inspecter précisément les modifications entre deux documents ou fichiers sources.",
    features: [
      "Affichage côte à côte (Split) ou unifié (Inline)",
      "Surlignage au niveau de la ligne et du caractère individuel",
      "Options pour ignorer les espaces et la casse",
      "Traitement 100 % local dans le navigateur pour une confidentialité totale"
    ],
    howToUseSteps: [
      "Insérez le texte original à gauche et la nouvelle version à droite.",
      "Sélectionnez le mode d'affichage côte à côte ou combiné.",
      "Examinez les ajouts (en vert) et les suppressions (en rouge)."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Générateur de Lorem Ipsum",
    description: "Générez du faux texte personnalisé par paragraphes, phrases, mots ou listes pour vos maquettes et designs.",
    seoTitle: "Générateur de Lorem Ipsum en Ligne - Faux Texte pour Designers",
    metaDescription: "Créez du faux texte Lorem Ipsum personnalisable pour vos maquettes de sites, mises en page et tests typographiques.",
    h1Heading: "Générateur de Faux Texte Lorem Ipsum",
    shortIntro: "Créez du faux texte classique ou balisé en HTML pour habiller vos maquettes et prototypes visuels.",
    features: [
      "Génération flexible par paragraphes, phrases, mots ou listes",
      "Option pour débuter avec le traditionnel 'Lorem ipsum dolor sit amet...'",
      "Formatage optionnel avec balises HTML (<p>, <ul>, <li>)",
      "Bouton de copie rapide pour un gain de temps maximal"
    ],
    howToUseSteps: [
      "Choisissez la quantité et le type d'unité (paragraphes, mots, etc.).",
      "Activez ou désactivez les balises HTML selon vos besoins.",
      "Cliquez sur 'Générer' et copiez le texte fictif dans votre projet."
    ]
  },
  "markdown-editor": {
    name: "Éditeur Markdown et Aperçu en Direct",
    description: "Éditeur Markdown en temps réel avec aperçu synchronisé, prise en charge de GitHub Flavour et export HTML.",
    seoTitle: "Éditeur Markdown en Ligne Gratuit - Aperçu en Direct et Export",
    metaDescription: "Rédigez et mettez en forme vos documents Markdown avec aperçu en temps réel. Supporte tableaux, listes de tâches et export HTML.",
    h1Heading: "Éditeur Markdown avec Aperçu en Temps Réel",
    shortIntro: "Créez de la documentation technique, des articles et des notes en Markdown avec un rendu visuel immédiat.",
    features: [
      "Aperçu instantané avec défilement synchronisé",
      "Prise en charge complète de GitHub Flavored Markdown (GFM)",
      "Coloration syntaxique pour les blocs de code",
      "Exportation en fichier .md, code HTML propre ou copie directe"
    ],
    howToUseSteps: [
      "Rédigez votre texte au format Markdown dans le volet gauche.",
      "Consultez le résultat mis en page dans le volet droit en temps réel.",
      "Utilisez la barre d'outils pour formater rapidement ou exporter en HTML."
    ]
  },
  "slug-generator": {
    name: "Générateur de Slug d'URL",
    description: "Convertit les titres et phrases en slugs d'URL propres, optimisés pour le référencement (SEO) et sans caractères spéciaux.",
    seoTitle: "Générateur de Slug d'URL en Ligne - Liens Amicaux SEO",
    metaDescription: "Créez des adresses URL propres et lisibles pour vos articles et pages en nettoyant accents, symboles et espaces.",
    h1Heading: "Générateur de Slugs d'URL pour le SEO",
    shortIntro: "Transformez vos titres en identifiants d'URL optimisés pour les moteurs de recherche avec gestion automatique des accents.",
    features: [
      "Suppression automatique des accents et des caractères spéciaux",
      "Séparateurs personnalisables (tirets, traits d'union bas ou personnalisés)",
      "Conversion automatique en minuscules et filtrage des mots de liaison",
      "Copie instantanée dans le presse-papiers"
    ],
    howToUseSteps: [
      "Collez votre titre ou phrase dans le champ de saisie.",
      "Sélectionnez le séparateur souhaité (tirets '-' par défaut).",
      "Copiez le slug généré pour l'utiliser dans votre CMS ou vos routes."
    ]
  },
  "remove-duplicate-lines": {
    name: "Suppresseur de Lignes Doublons",
    description: "Nettoie et déduplique vos listes de texte en supprimant les lignes répétées, avec options de tri et de suppression des espaces.",
    seoTitle: "Supprimer les Lignes en Double en Ligne - Nettoyer Listes de Texte",
    metaDescription: "Supprimez instantanément les lignes répétées dans vos listes de texte, emails ou données. Tri alphabétique et nettoyage des blancs.",
    h1Heading: "Suppresseur de Lignes en Double dans le Texte",
    shortIntro: "Nettoyez facilement de volumineuses listes de données, d'URLs ou de mots en éliminant les entrées en double.",
    features: [
      "Comparaison sensible ou insensible à la casse (majuscules/minuscules)",
      "Tri alphabétique automatique (A-Z / Z-A) ou conservation de l'ordre initial",
      "Suppression des lignes vides et des espaces superflus",
      "Statistiques détaillées : lignes d'origine, doublons supprimés et lignes uniques"
    ],
    howToUseSteps: [
      "Collez votre liste comportant des doublons dans la boîte de texte.",
      "Définissez les critères de casse et d'ordonnancement.",
      "Obtenez la liste dédupliquée et copiez-la en un clic."
    ]
  },
  "character-frequency-counter": {
    name: "Analyseur de Fréquence des Caractères",
    description: "Analyse la répartition et le nombre d'occurrences de chaque lettre, chiffre, symbole et espace dans votre texte.",
    seoTitle: "Compteur de Fréquence des Caractères en Ligne - Analyse de Lettres",
    metaDescription: "Découvrez la fréquence d'apparition de chaque caractère dans votre texte avec tableau de pourcentages et graphique visuel.",
    h1Heading: "Analyseur de Fréquence des Caractères et Lettres",
    shortIntro: "Outil d'analyse textuelle pour la linguistique, la cryptographie et l'optimisation éditoriale.",
    features: [
      "Tableau détaillé indiquant l'occurrence absolue et le pourcentage de chaque caractère",
      "Graphique visuel à barres de la distribution des fréquences",
      "Filtres pour ignorer la casse, les espaces ou la ponctuation",
      "Exportation des résultats au format tableau ou CSV"
    ],
    howToUseSteps: [
      "Saisissez ou collez le texte à analyser dans l'éditeur.",
      "Ajustez les filtres de majuscules et de caractères spéciaux.",
      "Consultez le tableau de répartition et le graphique des fréquences."
    ]
  },
  "binary-to-text": {
    name: "Convertisseur Binaire en Texte",
    description: "Convertit le code binaire (0 et 1) en texte lisible (ASCII/UTF-8) et traduit du texte ordinaire en binaire.",
    seoTitle: "Convertisseur Binaire en Texte & Texte en Binaire en Ligne",
    metaDescription: "Traduisez du code binaire de 8 bits en texte lisible ou convertissez instantanément vos phrases en séquences binaires.",
    h1Heading: "Convertisseur Binaire en Texte et Texte en Binaire",
    shortIntro: "Traduisez facilement des octets binaires en caractères alphabétiques et inversement à des fins pédagogiques ou de développement.",
    features: [
      "Conversion bidirectionnelle en temps réel (Binaire ⇄ Texte)",
      "Prise en charge des blocs de 8 bits avec ou sans séparateur d'espace",
      "Validation de saisie avec détection des erreurs de code binaire",
      "Compatibilité totale avec les caractères accentués UTF-8"
    ],
    howToUseSteps: [
      "Collez votre séquence binaire ou votre texte dans le champ approprié.",
      "Sélectionnez le sens de conversion et le séparateur d'octets.",
      "Copiez instantanément le résultat converti."
    ]
  },
  "hex-to-text": {
    name: "Convertisseur Hexadécimal en Texte",
    description: "Convertit les valeurs hexadécimales en texte lisible et encode vos textes en chaînes hexadécimales.",
    seoTitle: "Convertisseur Hexadécimal en Texte en Ligne - Décoder et Encoder",
    metaDescription: "Décodez des valeurs hexadécimales en texte clair UTF-8 ou transformez n'importe quel texte en chaîne hexadécimale propre.",
    h1Heading: "Convertisseur Hexadécimal en Texte en Ligne",
    shortIntro: "Outil pour développeurs permettant de convertir rapidement des codes hexadécimaux en texte lisible et inversement.",
    features: [
      "Conversion bidirectionnelle (Hexadécimal ⇄ Texte)",
      "Options de préfixes (0x, \\x ou séparé par des espaces)",
      "Prise en charge intégrale des caractères accentués et emojis UTF-8",
      "Validation en temps réel des chaînes hexadécimales valides"
    ],
    howToUseSteps: [
      "Saisissez le code hexadécimal ou le texte à convertir.",
      "Choisissez le format de sortie et les délimiteurs.",
      "Copiez les données transformées en un clic."
    ]
  },
  "morse-code-translator": {
    name: "Traducteur de Code Morse",
    description: "Traduit du texte en code Morse avec lecture audio ou décode les signaux de points et traits en texte lisible.",
    seoTitle: "Traducteur de Code Morse en Ligne avec Audio - Texte & Signaux",
    metaDescription: "Traduisez votre texte en code Morse international avec écoute sonore. Décodez facilement les points et traits en texte clair.",
    h1Heading: "Traducteur de Code Morse avec Synthèse Audio",
    shortIntro: "Encodez et décodez le code Morse international avec signal sonore réglable et table de référence de l'alphabet Morse.",
    features: [
      "Traduction bidirectionnelle Texte ⇄ Code Morse",
      "Lecteur audio avec réglage de la vitesse (WPM) et de la fréquence du bip",
      "Table de référence complète pour l'alphabet et les chiffres en Morse",
      "Prise en charge des signes de ponctuation courants"
    ],
    howToUseSteps: [
      "Tapez votre texte ou saisissez du code Morse (. et -).",
      "Cliquez sur 'Écouter' pour entendre le signal sonore du Morse.",
      "Copiez la traduction générée dans votre presse-papiers."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Chiffreur et Déchiffreur César",
    description: "Chiffrez et déchiffrez des messages avec le chiffre de César classique (décalage de 1 à 25) et analyse par force brute.",
    seoTitle: "Chiffre de César en Ligne - Chiffrer, Déchiffrer & Force Brute",
    metaDescription: "Chiffrez et déchiffrez des messages à l'aide du chiffre de César. Décalage réglable et déchiffrement par force brute sur 25 positions.",
    h1Heading: "Chiffreur et Déchiffreur de Code César",
    shortIntro: "Outil de cryptographie classique pour chiffrer, déchiffrer et casser des messages par décalage alphabétique.",
    features: [
      "Décalage réglable de 1 à 25 positions (dont ROT13)",
      "Mode force brute affichant simultanément les 25 décalages possibles",
      "Conservation facultative de la casse et des caractères spéciaux",
      "Explication didactique du fonctionnement de la substitution historique"
    ],
    howToUseSteps: [
      "Entrez le texte que vous souhaitez chiffrer ou déchiffrer.",
      "Sélectionnez le nombre de positions de décalage (Shift).",
      "Copiez le message codé ou consultez la table brute pour déchiffrer."
    ]
  }
,
  "text-to-file": {
    name: "Créateur de Fichier Texte (.TXT)",
    description: "Créez, modifiez et téléchargez des fichiers texte brut (.txt) directement dans votre navigateur avec statistiques en temps réel et sauvegarde automatique.",
    seoTitle: "Créateur de Fichier Texte TXT Gratuit en Ligne | RevaTools Kit",
    metaDescription: "Créez, éditez et téléchargez des fichiers .txt instantanément dans votre navigateur. Rapide, privé, gratuit avec compteur de mots en temps réel.",
    h1Heading: "Créateur de Fichiers Texte et Générateur .TXT",
    shortIntro: "Créez, éditez et téléchargez des fichiers texte brut (.txt) instantanément directement depuis votre navigateur sans installation.",
    features: [
      "Téléchargement direct en .TXT avec encodage universel UTF-8.",
      "Statistiques en temps réel : mots, caractères, lignes et taille du fichier.",
      "Sauvegarde automatique locale pour ne jamais perdre vos brouillons.",
      "100% confidentiel : vos textes ne quittent jamais votre navigateur."
    ],
    howToUseSteps: [
      "Saisissez ou collez votre texte dans la zone d'édition.",
      "Modifiez le nom du fichier si vous le souhaitez dans le champ prévu.",
      "Consultez les statistiques détaillées sous l'éditeur en direct.",
      "Cliquez sur 'Enregistrer en .TXT' pour télécharger votre fichier instantanément."
    ],
    benefits: [
      "Sans aucune installation : fonctionne sur ordinateur, tablette et smartphone.",
      "Confidentialité totale : tout est exécuté localement sans envoi sur un serveur.",
      "Parfaite compatibilité avec tous les systèmes d'exploitation."
    ],
    useCases: [
      "Prise de notes rapides sans mise en forme gênante.",
      "Création de fichiers de configuration ou de logs pour les développeurs.",
      "Enregistrement de listes de tâches et de brouillons d'articles propres."
    ],
    faqs: [
      {
        question: "Ce générateur de fichier texte est-il gratuit ?",
        answer: "Oui, cet outil est 100 % gratuit, sans inscription ni limite d'utilisation."
      },
      {
        question: "Mes données sont-elles protégées ?",
        answer: "Absolument. Aucune donnée n'est transmise sur un serveur distant : tout reste sur votre appareil."
      }
    ]
  }
};
