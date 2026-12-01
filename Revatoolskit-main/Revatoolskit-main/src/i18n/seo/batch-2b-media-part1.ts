import { LocalizedToolMeta } from "./pilot-translations";

// ============================================================================
// BATCH 2B - PDF & IMAGE TOOLS (PART 1: ES, PT, DE, FR)
// ============================================================================

export const BATCH_2B_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "base64-to-image": {
    name: "Convertidor de Base64 a Imagen",
    description: "Decodifica cadenas de texto en Base64 o URIs de datos a archivos de imagen reales (PNG, JPG, WebP, SVG) con vista previa instantánea y descarga gratuita.",
    seoTitle: "Convertidor de Base64 a Imagen Online - Decodificar Data URI",
    metaDescription: "Convierte cadenas Base64 en imágenes PNG, JPG, WebP o SVG. Decodifica Data URIs al instante con vista previa en vivo y descarga directa en tu navegador.",
    h1Heading: "Decodificador de Base64 a Imagen Online",
    shortIntro: "Pega cualquier cadena codificada en Base64 o Data URI para visualizar y descargar la imagen decodificada de forma segura y local.",
    features: [
      "Detección automática de encabezados MIME (PNG, JPEG, WebP, GIF, SVG)",
      "Procesamiento 100% en el navegador: tus imágenes jamás se suben a servidores",
      "Vista previa instantánea y descarga en un solo clic con resolución original",
      "Información de peso de archivo generado y dimensiones en píxeles"
    ],
    howToUseSteps: [
      "Pega tu cadena Base64 o Data URI en el área de texto.",
      "Comprueba la vista previa generada al instante en pantalla.",
      "Haz clic en Descargar Imagen para guardar el archivo decodificado."
    ],
    benefits: [
      "Recupera imágenes incrustadas en archivos JSON, XML o código fuente",
      "Garantía total de privacidad al procesarse íntegramente en local",
      "Sin límites de tamaño ni necesidad de instalar librerías"
    ],
    useCases: [
      "Desarrolladores depurando respuestas de API que devuelven imágenes en Base64",
      "Diseñadores extrayendo recursos incrustados en hojas de estilo CSS",
      "Auditorías de seguridad de payloads y transferencias de datos"
    ],
    faqs: [
      {
        question: "¿Es seguro decodificar imágenes Base64 aquí?",
        answer: "Absolutamente. Toda la decodificación se ejecuta directamente en el motor JavaScript de tu navegador; ningún dato se envía a un servidor externo."
      }
    ]
  },
  "blur-image": {
    name: "Difuminador de Imágenes Online",
    description: "Aplica desenfoque gaussiano suave o censura áreas sensibles en tus fotos e imágenes con control milimétrico de intensidad.",
    seoTitle: "Difuminar Imagen Online Gratis - Efecto Desenfoque y Blur",
    metaDescription: "Aplica desenfoque gaussiano o blur a tus imágenes y fotos online. Oculta rostros, datos confidenciales o crea fondos artísticos al instante.",
    h1Heading: "Editor para Difuminar y Desenfocar Imágenes",
    shortIntro: "Desenfoca fotos completas o censura detalles sensibles con un control deslizante de intensidad de desenfoque en tiempo real.",
    features: [
      "Desenfoque gaussiano ajustable mediante control deslizante fluido",
      "Ideal para censurar números de cuenta, rostros, matrículas o firmas",
      "Conservación de la resolución y calidad original del archivo",
      "Procesamiento rápido mediante aceleración por hardware Canvas"
    ],
    howToUseSteps: [
      "Sube tu archivo de imagen (PNG, JPG o WebP).",
      "Ajusta el nivel de desenfoque deseado con el control deslizante.",
      "Descarga tu imagen difuminada en alta calidad."
    ],
    benefits: [
      "Protege la privacidad de personas y datos personales en capturas de pantalla",
      "Crea atractivos fondos difuminados para banners y publicaciones sociales",
      "Fácil de usar, sin programas de edición pesados"
    ],
    useCases: [
      "Creación de capturas de pantalla para tutoriales censurando datos personales",
      "Diseño de fondos estéticos difuminados para páginas web",
      "Protección de identidad y anonimato en fotografías públicas"
    ],
    faqs: [
      {
        question: "¿Se reduce la calidad de la imagen original?",
        answer: "No, la resolución nativa de tu fotografía se preserva intacta al aplicar el desenfoque."
      }
    ]
  },
  "exif-remover": {
    name: "Eliminador de Metadatos EXIF",
    description: "Elimina metadatos EXIF, coordenadas GPS, fecha, modelo de cámara y datos privados de fotos JPG, PNG y WebP antes de compartirlas.",
    seoTitle: "Eliminar Metadatos EXIF Online - Borrar Datos GPS de Fotos",
    metaDescription: "Borra metadatos EXIF y ubicación GPS de tus fotografías online. Limpia información confidencial de la cámara para proteger tu privacidad.",
    h1Heading: "Limpiador de Metadatos EXIF y Privacidad de Fotos",
    shortIntro: "Limpia las etiquetas ocultas EXIF de tus fotos para proteger tu ubicación geográfica y privacidad antes de publicarlas en internet.",
    features: [
      "Eliminación de coordenadas GPS y geolocalización precisa",
      "Limpieza de modelo de cámara, objetivo, fecha y números de serie",
      "Procesamiento masivo por lotes 100% privado en tu navegador",
      "Cero compresión o pérdida de nitidez visual en la imagen resultante"
    ],
    howToUseSteps: [
      "Arrastra y suelta tus fotos en el área de carga.",
      "Revisa la lista de metadatos detectados en el archivo.",
      "Haz clic en Limpiar Metadatos y descarga tus fotos seguras."
    ],
    benefits: [
      "Evita que desconocidos descubran la ubicación exacta de tu hogar o trabajo",
      "Protege la privacidad de tus hijos y seres queridos en redes sociales",
      "Reduce sutilmente el peso del archivo al suprimir cabeceras innecesarias"
    ],
    useCases: [
      "Venta de productos en portales de segunda mano sin exponer la vivienda",
      "Periodistas y activistas protegiendo la identidad de sus fuentes",
      "Fotógrafos compartiendo muestras limpias en redes públicas"
    ],
    faqs: [
      {
        question: "¿Qué tipo de datos almacena una foto en los metadatos EXIF?",
        answer: "Las fotos suelen almacenar la ubicación GPS exacta, la marca del teléfono o cámara, la fecha y hora precisa, y la configuración de apertura y exposición."
      }
    ]
  },
  "image-converter": {
    name: "Convertidor de Formatos de Imagen",
    description: "Convierte imágenes entre JPG, PNG, WebP, GIF, BMP y AVIF con ajuste personalizado de compresión y máxima velocidad.",
    seoTitle: "Convertidor de Imágenes Online - Convertir JPG, PNG, WebP y AVIF",
    metaDescription: "Convierte formatos de imagen gratis online. Cambia entre PNG, JPG, WebP y AVIF conservando la máxima nitidez y optimizando el tamaño de archivo.",
    h1Heading: "Convertidor de Formatos de Imagen Universal",
    shortIntro: "Convierte cualquier imagen al formato que necesitas al instante con control de compresión y transparencia.",
    features: [
      "Conversión cruzada entre JPG, PNG, WebP, AVIF, BMP y GIF",
      "Soporte completo de canal alfa transparente para PNG y WebP",
      "Ajuste fino de compresión para reducir el peso en KB sin perder calidad",
      "Conversión rápida por lotes directamente en el navegador"
    ],
    howToUseSteps: [
      "Sube una o varias imágenes a convertir.",
      "Elige el formato de salida deseado (ej. WebP o PNG).",
      "Ajusta la calidad si lo deseas y descarga tus archivos convertidos."
    ],
    benefits: [
      "Moderniza imágenes a WebP para acelerar la carga de sitios web",
      "Adapta formatos para compatibilidad con plataformas que solo admiten JPG",
      "Ahorra ancho de banda con formatos de última generación"
    ],
    useCases: [
      "Desarrolladores web optimizando el rendimiento y Core Web Vitals",
      "Diseñadores convirtiendo capturas PNG a JPG liviano para envíos por email",
      "Creadores de contenido preparando gráficos para redes sociales"
    ],
    faqs: [
      {
        question: "¿Por qué debería convertir mis imágenes a WebP?",
        answer: "WebP ofrece una compresión hasta un 30% superior a JPEG y PNG con idéntica calidad visual, reduciendo drásticamente el tiempo de carga de las páginas web."
      }
    ]
  },
  "image-to-base64": {
    name: "Convertidor de Imagen a Base64",
    description: "Convierte fotos e imágenes (PNG, JPG, SVG, WebP) a cadenas de texto Base64 o etiquetas HTML/CSS Data URI listas para copiar.",
    seoTitle: "Convertidor de Imagen a Base64 Online - Generador Data URI",
    metaDescription: "Convierte imágenes a cadenas Base64 y Data URIs online. Copia el código Base64 para incrustar imágenes en HTML, CSS o JSON sin peticiones HTTP.",
    h1Heading: "Convertidor de Imagen a Base64 y Data URI",
    shortIntro: "Transforma cualquier archivo de imagen en una cadena de texto Base64 codificada lista para incrustar en tu código web.",
    features: [
      "Generación de cadenas en texto plano, Data URI, etiqueta <img> o CSS background",
      "Copia rápida al portapapeles con un solo clic",
      "Indicador de tamaño comparativo entre el archivo binario y la cadena Base64",
      "Compatible con PNG, JPEG, SVG, WebP, GIF e ICO"
    ],
    howToUseSteps: [
      "Carga tu imagen arrastrándola al convertidor.",
      "Selecciona el formato de salida (Data URI, código HTML o texto Base64 puro).",
      "Haz clic en Copiar al Portapapeles para pegarlo en tu proyecto."
    ],
    benefits: [
      "Incrusta iconos directamente en CSS para reducir peticiones HTTP del servidor",
      "Envía imágenes pequeñas en payloads de APIs REST o GraphQL fácilmente",
      "Proceso 100% local en tu navegador para total confidencialidad"
    ],
    useCases: [
      "Programadores frontend incrustando logotipos en correos electrónicos HTML",
      "Desarrolladores empaquetando recursos en aplicaciones web de una sola página",
      "Integración de activos gráficos en plantillas dinámicas"
    ],
    faqs: [
      {
        question: "¿Aumenta el tamaño de la imagen al convertirla a Base64?",
        answer: "Sí, la codificación Base64 incrementa el peso del archivo aproximadamente en un 33% respecto al archivo binario original."
      }
    ]
  },
  "image-watermark": {
    name: "Añadir Marca de Agua a Imágenes",
    description: "Protege tus fotos agregando marcas de agua con texto personalizado o logotipo transparente con control de posición y opacidad.",
    seoTitle: "Poner Marca de Agua en Fotos Online Gratis - Texto o Logo",
    metaDescription: "Añade marcas de agua a tus fotos online gratis. Protege tu autoría con textos personalizados o logotipos PNG con opacidad ajustable.",
    h1Heading: "Editor de Marcas de Agua para Fotografías",
    shortIntro: "Protege tus derechos de autor añadiendo sellos de agua elegantes con texto o tu logotipo corporativo en cuestión de segundos.",
    features: [
      "Marca de agua en texto con fuentes, colores, tamaños y opacidad ajustables",
      "Opción de subir logotipo PNG transparente como marca gráfica",
      "Posicionamiento en 9 cuadrantes o repetición en mosaico protector",
      "Descarga sin pérdida de resolución ni compresión indeseada"
    ],
    howToUseSteps: [
      "Sube la foto que deseas proteger.",
      "Elige entre marca de texto o subir tu archivo de logotipo.",
      "Ajusta la posición, ángulo y nivel de opacidad, y descarga tu foto protegida."
    ],
    benefits: [
      "Disuade la copia no autorizada y el plagio de tus obras fotográficas",
      "Refuerza tu marca personal o corporativa en redes sociales",
      "Aplicación rápida sin necesidad de programas de diseño complejos"
    ],
    useCases: [
      "Fotógrafos y artistas digitales compartiendo avances con clientes",
      "Inmobiliarias y tiendas online protegiendo fotos de productos",
      "Creadores de memes y contenido viral asegurando la atribución de autoría"
    ],
    faqs: [
      {
        question: "¿Se puede aplicar una marca de agua repetida en mosaico?",
        answer: "Sí, puedes activar el modo mosaico para cubrir toda la superficie de la imagen, impidiendo cualquier intento de recorte."
      }
    ]
  },
  "pdf-page-extractor": {
    name: "Extractor de Páginas PDF",
    description: "Extrae páginas específicas, rangos de páginas o números impares/pares de documentos PDF en un archivo nuevo de forma rápida y privada.",
    seoTitle: "Extraer Páginas de PDF Online Gratis - Guardar Páginas de PDF",
    metaDescription: "Extrae páginas de un archivo PDF online. Selecciona páginas individuales o rangos y crea un nuevo documento PDF al instante sin instalar nada.",
    h1Heading: "Extractor de Páginas de Documentos PDF",
    shortIntro: "Selecciona las páginas que necesitas de tu documento PDF y expórtalas en un nuevo archivo limpio en pocos clics.",
    features: [
      "Selección visual interactiva de miniaturas de página",
      "Entrada flexible por rangos (ej. 1-5, 8, 11-14)",
      "Mantenimiento de enlaces, fuentes vectoriales y calidad de lectura original",
      "Ejecución 100% en el navegador con total confidencialidad"
    ],
    howToUseSteps: [
      "Carga tu archivo PDF en la herramienta.",
      "Haz clic en las páginas deseadas o escribe los números de página.",
      "Pulsa en Extraer Páginas para descargar tu nuevo documento PDF."
    ],
    benefits: [
      "Aísla solo los capítulos o secciones relevantes de documentos extensos",
      "Reduce el peso de archivos antes de enviarlos por correo electrónico",
      "Máxima seguridad: tus documentos confidenciales nunca salen de tu dispositivo"
    ],
    useCases: [
      "Estudiantes extrayendo lecturas concretas de libros de texto voluminosos",
      "Abogados y asesores aislando cláusulas o contratos específicos",
      "Oficinas administrativas separando nóminas o certificados individuales"
    ],
    faqs: [
      {
        question: "¿Se altera la calidad del texto o gráficos al extraer páginas?",
        answer: "No, las páginas seleccionadas se extraen con sus fuentes, vectores e imágenes exactamente con la calidad original."
      }
    ]
  },
  "pdf-password-protector": {
    name: "Proteger PDF con Contraseña",
    description: "Bloquea y cifra tus documentos PDF con contraseña sólida mediante cifrado seguro estándar para evitar accesos no autorizados.",
    seoTitle: "Poner Contraseña a un PDF Online - Proteger PDF Gratis",
    metaDescription: "Protege documentos PDF con contraseña online. Añade cifrado seguro a tus archivos PDF para que solo personas autorizadas puedan abrirlos.",
    h1Heading: "Cifrado y Protección de Archivos PDF con Contraseña",
    shortIntro: "Asegura la confidencialidad de tus documentos protegiendo su apertura mediante contraseñas cifradas directamente en tu navegador.",
    features: [
      "Cifrado estándar de alta seguridad para visualización de documentos",
      "Medidor visual de fortaleza de contraseña en tiempo real",
      "Procesamiento local: tu archivo jamás viaja por la red",
      "Compatible con Adobe Acrobat y todos los visores PDF modernos"
    ],
    howToUseSteps: [
      "Selecciona o arrastra el archivo PDF que deseas proteger.",
      "Introduce y confirma la contraseña deseada.",
      "Haz clic en Proteger PDF y descarga tu documento cifrado."
    ],
    benefits: [
      "Evita filtraciones de contratos, estados financieros o historias clínicas",
      "Cumple normativas de protección de datos al enviar información sensible",
      "Sin suscripciones ni límites en el número de páginas"
    ],
    useCases: [
      "Envío de nóminas, presupuestos o auditorías por correo electrónico",
      "Protección de documentación legal y contratos privados",
      "Resguardo seguro de registros personales e identificaciones"
    ],
    faqs: [
      {
        question: "¿Qué ocurre si olvido la contraseña asignada?",
        answer: "Por motivos de seguridad, el cifrado no puede recuperarse sin la contraseña; asegúrate de guardarla en un lugar seguro."
      }
    ]
  },
  "pdf-unlock-tool": {
    name: "Desbloquear PDF y Quitar Contraseña",
    description: "Elimina la contraseña de apertura y restricciones de impresión o copia de documentos PDF de los cuales conoces la clave.",
    seoTitle: "Desbloquear PDF Online Gratis - Quitar Contraseña de PDF",
    metaDescription: "Quita la contraseña de tus archivos PDF online. Desbloquea documentos PDF protegidos para abrirlos, editarlos e imprimirlos libremente.",
    h1Heading: "Desbloqueador de Contraseñas y Restricciones PDF",
    shortIntro: "Elimina permanentemente la contraseña de tus archivos PDF autorizados para visualizarlos e imprimirlos sin restricciones.",
    features: [
      "Eliminación permanente de contraseñas de lectura conocidas",
      "Desbloqueo de restricciones de impresión, copia de texto y edición",
      "Operación en el navegador: tus datos no se comparten en la nube",
      "Generación inmediata de un nuevo PDF completamente libre"
    ],
    howToUseSteps: [
      "Sube el archivo PDF protegido por contraseña.",
      "Introduce la contraseña correcta del documento.",
      "Descarga tu PDF desbloqueado para acceder a él sin volver a escribir la clave."
    ],
    benefits: [
      "Evita tener que escribir la contraseña cada vez que abres el documento",
      "Permite archivar y compartir documentos de forma ágil",
      "Restaura la capacidad de imprimir y copiar extractos de texto"
    ],
    useCases: [
      "Facturas o extractos bancarios protegidos que necesitas archivar sin clave",
      "Documentos corporativos que requieren ser impresos o combinados",
      "Flujos de trabajo administrativos que integran múltiples archivos PDF"
    ],
    faqs: [
      {
        question: "¿Puedo desbloquear un PDF si no conozco la contraseña?",
        answer: "No, por razones éticas y de seguridad técnica, debes proporcionar la contraseña válida al menos una vez para desbloquearlo de forma permanente."
      }
    ]
  }
};

export const BATCH_2B_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "base64-to-image": {
    name: "Conversor de Base64 para Imagem",
    description: "Decodifique strings Base64 ou Data URIs em arquivos de imagem reais (PNG, JPG, WebP, SVG) com pré-visualização e download gratuito.",
    seoTitle: "Conversor de Base64 para Imagem Online - Decodificar Data URI",
    metaDescription: "Converta texto Base64 em imagens PNG, JPG, WebP ou SVG. Decodifique Data URIs instantaneamente no seu navegador com total privacidade.",
    h1Heading: "Decodificador de Base64 para Imagem Online",
    shortIntro: "Cole qualquer sequência codificada em Base64 para visualizar e baixar a imagem decodificada com total segurança."
  },
  "blur-image": {
    name: "Desfocar Imagem Online",
    description: "Aplique efeito de desfoque gaussiano suave ou censure partes sensíveis em fotos com controle ajustável de intensidade.",
    seoTitle: "Desfocar Imagem Online Grátis - Efeito Blur em Fotos",
    metaDescription: "Aplique desfoque e blur em fotos online. Oculte rostos, dados confidenciais ou crie fundos artísticos instantaneamente no navegador.",
    h1Heading: "Editor para Desfocar e Censurar Imagens",
    shortIntro: "Aplique desfoque em fotos completas ou censure detalhes confidenciais com controle de intensidade em tempo real."
  },
  "exif-remover": {
    name: "Remover Metadados EXIF",
    description: "Remova metadados EXIF, coordenadas GPS, data e dados da câmera de fotos JPG, PNG e WebP antes de compartilhá-las.",
    seoTitle: "Remover Metadados EXIF Online - Apagar GPS de Fotos",
    metaDescription: "Apague dados EXIF e localização GPS de fotos online. Limpe informações confidenciais para proteger sua privacidade na internet.",
    h1Heading: "Limpador de Metadados EXIF e Privacidade de Fotos",
    shortIntro: "Remova informações de geolocalização e histórico de disparo de fotos para proteger sua privacidade."
  },
  "image-converter": {
    name: "Conversor de Formatos de Imagem",
    description: "Converta imagens entre JPG, PNG, WebP, GIF, BMP e AVIF com controle de compressão e alta velocidade.",
    seoTitle: "Conversor de Imagens Online - Converter JPG, PNG, WebP e AVIF",
    metaDescription: "Converta formatos de imagem grátis online. Alterne entre PNG, JPG, WebP e AVIF mantendo máxima nitidez e otimizando o tamanho.",
    h1Heading: "Conversor de Formatos de Imagem Universal",
    shortIntro: "Converta qualquer foto ou ilustração para o formato que você precisa com ajuste de qualidade e transparência."
  },
  "image-to-base64": {
    name: "Conversor de Imagem para Base64",
    description: "Converta imagens (PNG, JPG, SVG, WebP) em strings de texto Base64 ou Data URIs prontas para incorporar em HTML e CSS.",
    seoTitle: "Converter Imagem em Base64 Online - Gerador Data URI",
    metaDescription: "Converta imagens em strings Base64 online. Copie o código Base64 para embutir gráficos em HTML, CSS ou JSON sem requisições HTTP.",
    h1Heading: "Conversor de Imagens para Base64 e Data URI",
    shortIntro: "Transforme qualquer imagem em texto Base64 pronto para uso direto em código web."
  },
  "image-watermark": {
    name: "Adicionar Marca d'Água em Fotos",
    description: "Proteja fotos adicionando marcas d'água com texto personalizado ou logotipo PNG com controle de posição e opacidade.",
    seoTitle: "Colocar Marca d'Água em Fotos Online Grátis - Texto ou Logo",
    metaDescription: "Adicione marca d'água em fotos online. Proteja seus direitos autorais com textos ou logotipos transparentes com opacidade regulável.",
    h1Heading: "Criador de Marca d'Água para Fotografias",
    shortIntro: "Proteja sua autoria adicionando carimbos de água elegantes com texto ou logotipo corporativo em poucos cliques."
  },
  "pdf-page-extractor": {
    name: "Extrator de Páginas de PDF",
    description: "Extraia páginas específicas ou intervalos de documentos PDF gerando um novo arquivo de forma rápida e segura.",
    seoTitle: "Extrair Páginas de PDF Online Grátis - Salvar Páginas Específicas",
    metaDescription: "Extraia páginas de PDF online. Selecione páginas avulsas ou intervalos e crie um novo documento PDF sem instalar programas.",
    h1Heading: "Extrator de Páginas de Documentos PDF",
    shortIntro: "Isole exatamente as páginas que você precisa do seu PDF e salve em um novo arquivo leve e organizado."
  },
  "pdf-password-protector": {
    name: "Proteger PDF com Senha",
    description: "Bloqueie e criptografe documentos PDF com senha forte para impedir a visualização por terceiros não autorizados.",
    seoTitle: "Colocar Senha em PDF Online - Proteger Arquivo PDF Grátis",
    metaDescription: "Proteja documentos PDF com senha online. Criptografe seus arquivos PDF com segurança para garantir total confidencialidade.",
    h1Heading: "Proteção e Criptografia de PDF com Senha",
    shortIntro: "Garanta a segurança dos seus documentos protegendo a abertura do arquivo com senha diretamente no navegador."
  },
  "pdf-unlock-tool": {
    name: "Desbloquear PDF e Remover Senha",
    description: "Remova a senha de abertura e restrições de impressão ou cópia de arquivos PDF dos quais você possui a chave.",
    seoTitle: "Desbloquear PDF Online Grátis - Remover Senha de PDF",
    metaDescription: "Remova a senha do seu arquivo PDF online. Desbloqueie documentos PDF para visualizar, imprimir e editar sem restrições.",
    h1Heading: "Desbloqueador de Senhas e Restrições de PDF",
    shortIntro: "Retire a proteção por senha de arquivos PDF autorizados para abri-los e imprimi-los com total facilidade."
  }
};

export const BATCH_2B_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "base64-to-image": {
    name: "Base64 zu Bild Konverter",
    description: "Dekodieren Sie Base64-Strings und Data-URIs in echte Bilddateien (PNG, JPG, WebP, SVG) mit Live-Vorschau und Direkt-Download.",
    seoTitle: "Base64 zu Bild Konverter Online - Data URI Dekodieren",
    metaDescription: "Wandeln Sie Base64-Strings in PNG-, JPG-, WebP- oder SVG-Bilder um. Dekodieren Sie Data-URIs sofort im Browser ohne Server-Upload.",
    h1Heading: "Base64 zu Bild Online-Dekodierer",
    shortIntro: "Fügen Sie Base64-kodierten Text ein, um das dekodierte Bild sofort anzuzeigen und sicher herunterzuladen."
  },
  "blur-image": {
    name: "Bild Weichzeichner Online",
    description: "Wenden Sie weichen Gaußschen Weichzeichner an oder zensieren Sie sensible Bereiche in Fotos mit stufenloser Intensitätsregelung.",
    seoTitle: "Bild Weichzeichnen Online Kostenlos - Blur-Effekt für Fotos",
    metaDescription: "Bilder und Fotos online weichzeichnen. Gesichter unkenntlich machen, sensible Daten unlesbar machen oder Unschärfe-Hintergründe erzeugen.",
    h1Heading: "Bild-Weichzeichner und Zensur-Werkzeug",
    shortIntro: "Zeichnen Sie ganze Fotos weich oder zensieren Sie private Details mit einem intuitiven Schieberegler in Echtzeit."
  },
  "exif-remover": {
    name: "EXIF-Metadaten Entferner",
    description: "Entfernen Sie EXIF-Daten, GPS-Standortkoordinaten, Kameraeinstellungen und Datum aus JPG-, PNG- und WebP-Fotos vor dem Teilen.",
    seoTitle: "EXIF Daten Entfernen Online - GPS Standort aus Fotos Löschen",
    metaDescription: "Löschen Sie EXIF-Metadaten und GPS-Ortung aus Fotos online. Bereinigen Sie vertrauliche Kameradaten zum Schutz Ihrer Privatsphäre.",
    h1Heading: "EXIF-Metadaten Bereiniger für Fotos",
    shortIntro: "Löschen Sie versteckte EXIF-Standortdaten und Aufnahmedetails aus Fotos, um Ihre Privatsphäre im Netz zu schützen."
  },
  "image-converter": {
    name: "Bildformate Konverter",
    description: "Konvertieren Sie Bilder zwischen JPG, PNG, WebP, GIF, BMP und AVIF mit benutzerdefinierter Komprimierung und maximaler Geschwindigkeit.",
    seoTitle: "Bilder Konvertieren Online - JPG, PNG, WebP & AVIF Umwandeln",
    metaDescription: "Kostenloser Bildkonverter online. Wechseln Sie zwischen PNG, JPG, WebP und AVIF bei bester Bildschärfe und optimierter Dateigröße.",
    h1Heading: "Universeller Bildformat-Konverter",
    shortIntro: "Wandeln Sie jedes Bild sofort in das gewünschte Format um – inklusive Qualitätskontrolle und Transparenzunterstützung."
  },
  "image-to-base64": {
    name: "Bild zu Base64 Konverter",
    description: "Konvertieren Sie Fotos (PNG, JPG, SVG, WebP) in Base64-Textzeichenfolgen oder Data-URIs zum Einbetten in HTML und CSS.",
    seoTitle: "Bild in Base64 Umwandeln Online - Data URI Generator",
    metaDescription: "Wandeln Sie Bilder in Base64-Strings online um. Kopieren Sie den Code zur Einbindung in HTML, CSS oder JSON ohne zusätzliche HTTP-Anfragen.",
    h1Heading: "Bild zu Base64 und Data-URI Konverter",
    shortIntro: "Transformieren Sie Bilddateien in Base64-kodierten Text zur direkten Verwendung im Web-Quellcode."
  },
  "image-watermark": {
    name: "Wasserzeichen auf Fotos Einfügen",
    description: "Schützen Sie Ihre Fotos mit Wasserzeichen aus benutzerdefiniertem Text oder transparenten PNG-Logos mit Positions- und Deckkraftkontrolle.",
    seoTitle: "Wasserzeichen in Bilder Einfügen Online Kostenlos - Text oder Logo",
    metaDescription: "Fügen Sie Ihren Bildern online kostenlos Wasserzeichen hinzu. Schützen Sie Urheberrechte mit Textstempeln oder transparenten Logos.",
    h1Heading: "Wasserzeichen-Editor für Fotografien",
    shortIntro: "Schützen Sie Ihr geistiges Eigentum mit eleganten Wasserzeichen aus Text oder Firmenlogos mit wenigen Klicks."
  },
  "pdf-page-extractor": {
    name: "PDF-Seiten Extrahieren",
    description: "Extrahieren Sie ausgewählte Seiten oder Seitenbereiche aus PDF-Dokumenten und speichern Sie diese als neue Datei ab.",
    seoTitle: "PDF Seiten Extrahieren Online Kostenlos - Einzelne Seiten Speichern",
    metaDescription: "Trennen Sie bestimmte Seiten aus einer PDF-Datei online heraus. Wählen Sie Einzelseiten oder Bereiche ohne Installation von Software.",
    h1Heading: "PDF-Seiten Extraktor Werkzeug",
    shortIntro: "Wählen Sie genau die benötigten Seiten aus Ihrem PDF-Dokument aus und exportieren Sie diese als eigenständige Datei."
  },
  "pdf-password-protector": {
    name: "PDF mit Passwort Schützen",
    description: "Verschlüsseln und sperren Sie PDF-Dokumente mit sicheren Passwörtern, um unbefugten Zugriff zuverlässig zu verhindern.",
    seoTitle: "PDF Passwortschutz Online - PDF Sicher Verschlüsseln",
    metaDescription: "Schützen Sie PDF-Dateien online mit einem Passwort. Verschlüsseln Sie vertrauliche Dokumente direkt im Browser.",
    h1Heading: "PDF-Verschlüsselung und Passwortschutz",
    shortIntro: "Sichern Sie vertrauliche Dokumente, indem Sie das Öffnen per Passwortschutz direkt im Browser absichern."
  },
  "pdf-unlock-tool": {
    name: "PDF Entsperren & Passwort Entfernen",
    description: "Entfernen Sie das Öffnungspasswort und Einschränkungen für Druck oder Textkopieren bei PDFs, für die Sie das Passwort besitzen.",
    seoTitle: "PDF Entsperren Online Kostenlos - PDF Passwort Entfernen",
    metaDescription: "Entfernen Sie das Passwort aus Ihrer PDF-Datei online. Entsperren Sie geschützte PDFs zum dauerhaften Betrachten und Drucken.",
    h1Heading: "PDF Passwort- und Beschränkungs-Entferner",
    shortIntro: "Entfernen Sie den Passwortschutz autorisierter PDF-Dateien dauerhaft für bequemes Öffnen und Drucken."
  }
};

export const BATCH_2B_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "base64-to-image": {
    name: "Convertisseur Base64 en Image",
    description: "Décodez les chaînes Base64 et Data URI en fichiers image réels (PNG, JPG, WebP, SVG) avec aperçu immédiat et téléchargement gratuit.",
    seoTitle: "Convertisseur Base64 en Image en Ligne - Décoder Data URI",
    metaDescription: "Convertissez du texte Base64 en images PNG, JPG, WebP ou SVG. Décodez instantanément vos Data URIs dans votre navigateur en toute confidentialité.",
    h1Heading: "Décodeur Base64 en Image en Ligne",
    shortIntro: "Collez une chaîne Base64 pour prévisualiser et télécharger l'image décodée en toute sécurité dans votre navigateur."
  },
  "blur-image": {
    name: "Flouter une Image en Ligne",
    description: "Appliquez un flou gaussien doux ou masquez des zones sensibles sur vos photos avec réglage précis de l'intensité.",
    seoTitle: "Flouter une Photo en Ligne Gratuit - Effet de Flou Blur",
    metaDescription: "Floutez vos photos et images en ligne. Masquez des visages, des coordonnées confidentielles ou créez des arrière-plans artistiques.",
    h1Heading: "Outil pour Flouter et Masquer les Images",
    shortIntro: "Floutez une photo complète ou censurez des détails confidentiels à l'aide d'un curseur d'intensité en temps réel."
  },
  "exif-remover": {
    name: "Suppresseur de Métadonnées EXIF",
    description: "Supprimez les données EXIF, la géolocalisation GPS, la date et les paramètres de l'appareil photo de vos photos JPG, PNG et WebP.",
    seoTitle: "Supprimer les Données EXIF en Ligne - Effacer le GPS des Photos",
    metaDescription: "Supprimez les métadonnées EXIF et coordonnées GPS de vos photos. Nettoyez les données confidentielles pour protéger votre vie privée.",
    h1Heading: "Nettoyeur de Métadonnées EXIF pour Photos",
    shortIntro: "Supprimez les données de localisation et les informations d'appareil photo cachées dans vos photos avant de les partager."
  },
  "image-converter": {
    name: "Convertisseur de Formats d'Image",
    description: "Convertissez vos images entre JPG, PNG, WebP, GIF, BMP et AVIF avec contrôle personnalisé du taux de compression.",
    seoTitle: "Convertisseur d'Images en Ligne - Convertir JPG, PNG, WebP & AVIF",
    metaDescription: "Convertissez vos images gratuitement en ligne. Passez de PNG à JPG, WebP ou AVIF en préservant la netteté et en allégeant le fichier.",
    h1Heading: "Convertisseur Universel de Formats d'Image",
    shortIntro: "Transformez vos fichiers d'images dans le format de votre choix avec gestion de la compression et de la transparence."
  },
  "image-to-base64": {
    name: "Convertisseur d'Image en Base64",
    description: "Convertissez des images (PNG, JPG, SVG, WebP) en chaînes de texte Base64 ou Data URI prêtes à être intégrées en HTML et CSS.",
    seoTitle: "Convertir Image en Base64 en Ligne - Générateur Data URI",
    metaDescription: "Convertissez des images en Base64 en ligne. Copiez le code pour intégrer des graphismes en HTML ou CSS sans requêtes HTTP supplémentaires.",
    h1Heading: "Convertisseur Image vers Base64 et Data URI",
    shortIntro: "Convertissez vos fichiers image en code Base64 prêt à être inséré directement dans votre code source web."
  },
  "image-watermark": {
    name: "Ajouter un Filigrane sur une Image",
    description: "Protégez vos photos avec des filigranes textuels personnalisés ou un logo transparent en réglant position et opacité.",
    seoTitle: "Ajouter un Filigrane Photo en Ligne Gratuit - Texte ou Logo",
    metaDescription: "Ajoutez un filigrane sur vos images en ligne. Protégez vos droits d'auteur avec des textes personnalisés ou des logos transparents.",
    h1Heading: "Éditeur de Filigrane pour Photographies",
    shortIntro: "Protégez vos créations visuelles en ajoutant des filigranes discrets ou des logos d'entreprise en quelques clics."
  },
  "pdf-page-extractor": {
    name: "Extracteur de Pages PDF",
    description: "Extrayez des pages spécifiques ou des plages de pages d'un document PDF pour créer un nouveau document rapidement.",
    seoTitle: "Extraire des Pages d'un PDF en Ligne Gratuit - Enregistrer Pages PDF",
    metaDescription: "Isolez et extrayez des pages de PDF en ligne. Choisissez des pages spécifiques ou des intervalles sans installer de logiciel.",
    h1Heading: "Outil d'Extraction de Pages PDF",
    shortIntro: "Sélectionnez précisément les pages dont vous avez besoin dans votre PDF pour générer un fichier séparé et allégé."
  },
  "pdf-password-protector": {
    name: "Protéger un PDF par Mot de Passe",
    description: "Verrouillez et chiffrez vos documents PDF avec un mot de passe robuste afin d'empêcher les consultations non autorisées.",
    seoTitle: "Mettre un Mot de Passe sur un PDF en Ligne - Sécuriser PDF Gratuit",
    metaDescription: "Protégez vos PDF par mot de passe en ligne. Chiffrez vos documents confidentiels directement dans votre navigateur.",
    h1Heading: "Chiffrement et Protection de PDF par Mot de Passe",
    shortIntro: "Sécurisez vos fichiers sensibles en bloquant leur ouverture par mot de passe directement dans votre navigateur."
  },
  "pdf-unlock-tool": {
    name: "Déverrouiller un PDF et Retirer le Mot de Passe",
    description: "Supprimez le mot de passe d'ouverture et les restrictions d'impression ou de copie des PDF dont vous possédez le mot de passe.",
    seoTitle: "Déverrouiller un PDF en Ligne Gratuit - Supprimer Mot de Passe PDF",
    metaDescription: "Supprimez le mot de passe de vos fichiers PDF en ligne. Déverrouillez les documents pour les consulter et les imprimer sans restriction.",
    h1Heading: "Suppresseur de Mot de Passe et Restrictions PDF",
    shortIntro: "Supprimez définitivement le mot de passe de vos fichiers PDF autorisés pour les consulter et les imprimer facilement."
  }
};
