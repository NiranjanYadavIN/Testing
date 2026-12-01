import { LocalizedToolMeta } from "./pilot-translations";

export const PDF_TOOLS_7_1_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "pdf-merge": {
    name: "Unir PDF Online",
    description: "Combina varios archivos PDF en un solo documento de forma rápida, segura y gratuita en tu navegador.",
    seoTitle: "Unir PDF Online Gratis - Combinar Archivos PDF",
    metaDescription: "Une y combina múltiples archivos PDF en un único documento ordenado. Seguro, gratuito, rápido y sin límites de tamaño ni registro.",
    h1Heading: "Unir Archivos PDF Online",
    shortIntro: "Combina múltiples documentos PDF en un solo archivo con orden personalizado de páginas directamente en tu navegador.",
    features: [
      "Arrastra y suelta para reordenar archivos fácilmente",
      "Procesamiento 100% en el navegador para máxima privacidad",
      "Sin límite de número de documentos combinados",
      "Descarga instantánea con un solo clic"
    ],
    howToUseSteps: [
      "Sube o arrastra los archivos PDF que deseas combinar.",
      "Reordena los documentos arrastrando las tarjetas a la posición deseada.",
      "Haz clic en 'Unir PDF' y descarga tu documento combinado inmediatamente."
    ],
    benefits: [
      "Tus archivos nunca se suben a servidores externos",
      "Conserva la calidad original y el formato del texto e imágenes",
      "Completamente gratuito y compatible con móviles y ordenadores"
    ],
    useCases: [
      "Combinar facturas o recibos mensuales en un solo informe",
      "Unir capítulos de libros, tareas escolares o presentaciones",
      "Consolidar contratos y anexos legales"
    ],
    faqs: [
      {
        question: "¿Es seguro unir mis documentos PDF aquí?",
        answer: "Sí, todos los archivos se procesan localmente en la memoria de tu navegador mediante JavaScript y nunca se envían a ningún servidor externo."
      },
      {
        question: "¿Hay límite en la cantidad de archivos que puedo unir?",
        answer: "No hay límites artificiales; puedes unir tantos archivos como la memoria de tu dispositivo lo permita."
      }
    ]
  },
  "pdf-split": {
    name: "Dividir PDF Online",
    description: "Extrae páginas individuales o rangos específicos de un archivo PDF y guárdalos como nuevos documentos.",
    seoTitle: "Dividir PDF Online Gratis - Separar Páginas de PDF",
    metaDescription: "Separa y divide páginas de archivos PDF fácilmente. Extrae rangos de páginas o páginas individuales gratis, seguro y sin registros.",
    h1Heading: "Dividir y Extraer Páginas de PDF",
    shortIntro: "Extrae páginas específicas o divide documentos PDF voluminosos en archivos independientes de forma privada.",
    features: [
      "Selección visual interactiva de páginas",
      "Extracción por rangos personalizados (ej. 1-5, 8, 11-14)",
      "Descarga de páginas individuales o archivo ZIP consolidado",
      "Privacidad total sin transferencias a servidores"
    ],
    howToUseSteps: [
      "Sube el archivo PDF que deseas dividir.",
      "Selecciona las páginas haciendo clic en las miniaturas o escribe los rangos deseados.",
      "Haz clic en 'Dividir PDF' y descarga los archivos resultantes."
    ],
    benefits: [
      "Extrae únicamente la información que necesitas compartir",
      "Reduce el peso de documentos extensos eliminando páginas innecesarias",
      "Rápido y sin marcas de agua añadidas"
    ],
    useCases: [
      "Extraer una sola página firmada de un contrato largo",
      "Separar capítulos o secciones de un manual o libro electrónico",
      "Eliminar páginas en blanco o portadas sobrantes"
    ],
    faqs: [
      {
        question: "¿Puedo extraer varias páginas no consecutivas?",
        answer: "Sí, puedes especificar páginas individuales y rangos separados por comas, como por ejemplo '1, 3, 5-9'."
      }
    ]
  },
  "pdf-compress": {
    name: "Comprimir PDF Online",
    description: "Reduce el tamaño de tus archivos PDF manteniendo la mejor calidad visual posible para compartir por correo o web.",
    seoTitle: "Comprimir PDF Online Gratis - Reducir Tamaño de PDF",
    metaDescription: "Comprime y optimiza tus documentos PDF para reducir su peso en MB. Rápido, privado, sin pérdida notable de calidad y 100% gratis.",
    h1Heading: "Comprimir y Optimizar Archivos PDF",
    shortIntro: "Reduce drásticamente el peso en megabytes de tus archivos PDF para enviarlos fácilmente por correo electrónico o subirlos a portales web.",
    features: [
      "Múltiples niveles de compresión ajustables (Baja, Media, Alta)",
      "Optimización de imágenes vectoriales y mapa de bits incrustadas",
      "Comparativa instantánea de tamaño original vs. comprimido",
      "Procesamiento local seguro y ultrarrápido"
    ],
    howToUseSteps: [
      "Selecciona o arrastra tu archivo PDF pesado.",
      "Elige el nivel de compresión deseado según tu necesidad de calidad.",
      "Presiona 'Comprimir' y descarga tu PDF optimizado al instante."
    ],
    benefits: [
      "Facilita el envío de documentos que superan límites de correo (25 MB)",
      "Ahorra espacio de almacenamiento en disco y en la nube",
      "Carga más rápida al visualizar documentos en sitios web"
    ],
    useCases: [
      "Enviar currículums, portfolios o solicitudes de empleo por email",
      "Subir documentos oficiales a trámites gubernamentales con límite de tamaño",
      "Optimizar catálogos y folletos PDF para clientes"
    ],
    faqs: [
      {
        question: "¿Se reduce la legibilidad del texto al comprimir?",
        answer: "No, el texto vectorial mantiene su nitidez perfecta; la optimización se enfoca en imágenes y flujos de datos redundantes."
      }
    ]
  },
  "pdf-to-jpg": {
    name: "Convertir PDF a JPG",
    description: "Convierte cada página de tu documento PDF en imágenes JPG de alta resolución con descarga instantánea.",
    seoTitle: "Convertir PDF a JPG Online Gratis - Extraer Imágenes",
    metaDescription: "Convierte páginas PDF a imágenes JPG de alta calidad en segundos. Exporta páginas sueltas o descarga todo en un archivo ZIP sin registros.",
    h1Heading: "Convertidor de PDF a Imágenes JPG",
    shortIntro: "Transforma páginas de documentos PDF en imágenes JPG nítidas y listas para compartir en redes sociales, presentaciones o webs.",
    features: [
      "Renderizado en alta resolución (DPI configurable)",
      "Descarga de imágenes individuales o paquete ZIP completo",
      "Conversión directa en el navegador sin intermediarios",
      "Soporte para documentos de múltiples páginas"
    ],
    howToUseSteps: [
      "Carga tu documento PDF en el conversor.",
      "Visualiza las páginas generadas en la cuadrícula interactiva.",
      "Descarga las páginas deseadas en formato JPG o el ZIP completo."
    ],
    benefits: [
      "Permite insertar páginas de PDF en presentaciones de PowerPoint o Canva",
      "Facilita la visualización de documentos en dispositivos sin visor de PDF",
      "Sin pérdida de fuentes ni desfase de maquetación"
    ],
    useCases: [
      "Convertir un certificado o diploma PDF en imagen para compartir en LinkedIn",
      "Extraer ilustraciones o infografías contenidas en informes PDF",
      "Crear miniaturas previas para publicaciones web"
    ],
    faqs: [
      {
        question: "¿Qué resolución tienen las imágenes JPG generadas?",
        answer: "Las páginas se renderizan con alta densidad de píxeles para garantizar que el texto fino y las ilustraciones permanezcan completamente nítidos."
      }
    ]
  },
  "jpg-to-pdf": {
    name: "Convertir JPG a PDF",
    description: "Convierte imágenes JPG, PNG o WebP en un documento PDF profesional ordenado y listo para imprimir o enviar.",
    seoTitle: "Convertir JPG a PDF Online Gratis - Imágenes a PDF",
    metaDescription: "Convierte fotos e imágenes JPG o PNG en un documento PDF de alta calidad. Ajusta orientación, márgenes y orden de páginas gratis.",
    h1Heading: "Convertidor de Fotos JPG a Documento PDF",
    shortIntro: "Une y transforma tus fotografías e imágenes en un documento PDF estructurado, con ajuste automático de página y márgenes limpios.",
    features: [
      "Soporte para múltiples formatos: JPG, JPEG, PNG, WebP",
      "Ajustes de orientación de página (Vertical u Horizontal)",
      "Configuración de márgenes personalizados (Sin margen, Estrecho, Normal)",
      "Reordenación interactiva de imágenes mediante arrastre"
    ],
    howToUseSteps: [
      "Sube las imágenes que deseas incluir en el PDF.",
      "Ordena las imágenes y selecciona orientación y márgenes.",
      "Haz clic en 'Generar PDF' y descarga tu documento listo."
    ],
    benefits: [
      "Convierte fotos tomadas con el móvil en un documento PDF formal",
      "Facilita el envío conjunto de múltiples imágenes sin adjuntos sueltos",
      "Optimización automática de peso para documentos ligeros"
    ],
    useCases: [
      "Crear un PDF con fotos de recibos o tickets para notas de gastos",
      "Unir fotos de apuntes, hojas de exámenes o bocetos",
      "Armar catálogos o portfolios visuales para clientes"
    ],
    faqs: [
      {
        question: "¿Puedo mezclar formatos JPG y PNG en el mismo PDF?",
        answer: "Sí, puedes subir simultáneamente imágenes JPG, PNG y WebP; todas se integrarán armónicamente en el archivo final."
      }
    ]
  },
  "pdf-watermark": {
    name: "Marca de Agua para PDF",
    description: "Añade marcas de agua de texto personalizadas o logotipos a tus documentos PDF para proteger tus derechos de autor.",
    seoTitle: "Añadir Marca de Agua a PDF Online Gratis",
    metaDescription: "Protege tus PDFs agregando marcas de agua de texto o logos. Personaliza opacidad, rotación, fuente y posición gratis y seguro.",
    h1Heading: "Insertar Marca de Agua en Documentos PDF",
    shortIntro: "Protege documentos confidenciales y asegura la autoría de tus publicaciones agregando marcas de agua visibles en todas las páginas.",
    features: [
      "Marcas de texto personalizadas ('CONFIDENCIAL', 'BORRADOR', 'COPIA')",
      "Control preciso de opacidad, tamaño de fuente y ángulo de rotación",
      "Posicionamiento en cuadrícula o diagonal centrada",
      "Vista previa en tiempo real antes de procesar"
    ],
    howToUseSteps: [
      "Carga tu archivo PDF en la herramienta.",
      "Escribe el texto de la marca de agua y ajusta color, opacidad y posición.",
      "Aplica la marca y descarga tu archivo PDF protegido."
    ],
    benefits: [
      "Disuade la copia no autorizada y el uso indebido de tus documentos",
      "Identifica claramente versiones preliminares o estados de revisión",
      "100% privado: el procesamiento se realiza en tu navegador"
    ],
    useCases: [
      "Marcar propuestas comerciales como 'BORRADOR' antes de aprobación",
      "Agregar sellos de 'CONFIDENCIAL' en contratos internos",
      "Añadir el nombre de tu empresa o marca a manuales descargables"
    ],
    faqs: [
      {
        question: "¿Se aplica la marca de agua a todas las páginas del PDF?",
        answer: "Sí, la marca de agua se estampa uniformemente en todas las páginas del documento con la misma configuración seleccionada."
      }
    ]
  },
  "pdf-page-rotator": {
    name: "Rotar Páginas de PDF",
    description: "Gira páginas de PDF en 90, 180 o 270 grados en sentido horario o antihorario y guarda los cambios permanentemente.",
    seoTitle: "Rotar PDF Online Gratis - Girar Páginas de PDF",
    metaDescription: "Gira y orienta páginas de PDF desalineadas o escaneadas al revés. Rotación permanente de 90°, 180° y 270° gratis y sin límites.",
    h1Heading: "Rotar y Enderezar Páginas de PDF",
    shortIntro: "Corrige la orientación de documentos escaneados al revés o en horizontal con rotación visual interactiva página por página o global.",
    features: [
      "Rotación individual de páginas o de todo el documento a la vez",
      "Giros de 90° horario, 90° antihorario y 180° completos",
      "Previsualización interactiva con miniaturas de alta calidad",
      "Guardado permanente de la orientación en los metadatos del PDF"
    ],
    howToUseSteps: [
      "Sube el archivo PDF con páginas desorientadas.",
      "Haz clic en los botones de rotación de cada miniatura o usa la rotación global.",
      "Haz clic en 'Guardar PDF Rotado' y descarga el documento corregido."
    ],
    benefits: [
      "Arregla documentos escaneados en orientación incorrecta",
      "Mejora la lectura y presentación en pantallas y al imprimir",
      "Proceso ultrarrápido y seguro sin subir archivos a la red"
    ],
    useCases: [
      "Enderezar páginas apaisadas en contratos verticales",
      "Girar planos arquitectónicos o tablas financieras anchas para lectura cómoda",
      "Corregir escaneos de libros o recibos subidos de cabeza"
    ],
    faqs: [
      {
        question: "¿La rotación queda guardada permanentemente?",
        answer: "Sí, al descargar el nuevo archivo PDF, la orientación queda fijada de manera estándar y será reconocida por cualquier visor de PDF."
      }
    ]
  }
};

export const PDF_TOOLS_7_1_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "pdf-merge": {
    name: "Juntar PDF Online",
    description: "Combine vários arquivos PDF em um único documento de forma rápida, segura e gratuita no seu navegador.",
    seoTitle: "Juntar PDF Online Grátis - Combinar Arquivos PDF",
    metaDescription: "Junte e combine múltiplos arquivos PDF em um só documento organizado. Seguro, grátis, rápido e sem limite de páginas.",
    h1Heading: "Juntar e Combinar Arquivos PDF Online",
    shortIntro: "Combine facilmente múltiplos documentos PDF em um único arquivo ordenado diretamente no seu navegador com privacidade total.",
    features: [
      "Arraste e solte para reordenar páginas e arquivos",
      "Processamento 100% local no navegador para máxima segurança",
      "Sem limites de quantidade de documentos",
      "Download imediato em um único clique"
    ],
    howToUseSteps: [
      "Faça upload ou arraste os arquivos PDF que deseja juntar.",
      "Reorganize a ordem dos documentos arrastando os cartões.",
      "Clique em 'Juntar PDF' e baixe seu arquivo final imediatamente."
    ],
    benefits: [
      "Seus arquivos nunca são enviados para servidores externos",
      "Mantém a nitidez original de textos e imagens",
      "Totalmente gratuito e compatível com celulares e computadores"
    ],
    useCases: [
      "Juntar comprovantes e faturas em um relatório único",
      "Unir capítulos de trabalhos acadêmicos ou apresentações",
      "Consolidar contratos com seus respectivos anexos"
    ],
    faqs: [
      {
        question: "É seguro juntar meus PDFs aqui?",
        answer: "Sim, todo o processamento ocorre na memória local do seu navegador e nenhum dado é transmitido pela internet."
      }
    ]
  },
  "pdf-split": {
    name: "Dividir PDF Online",
    description: "Extraia páginas individuais ou intervalos específicos de um arquivo PDF e salve-os como novos documentos.",
    seoTitle: "Dividir PDF Online Grátis - Separar Páginas de PDF",
    metaDescription: "Separe páginas de arquivos PDF com facilidade. Extraia intervalos de páginas ou páginas individuais grátis e sem cadastro.",
    h1Heading: "Dividir e Extrair Páginas de PDF",
    shortIntro: "Extraia páginas específicas ou divida arquivos PDF grandes em documentos menores de forma simples e segura.",
    features: [
      "Seleção visual interativa por miniaturas",
      "Extração por intervalos personalizados (ex: 1-4, 7, 10-12)",
      "Download de páginas individuais ou arquivo ZIP compilado",
      "Privacidade absoluta sem uploads para a nuvem"
    ],
    howToUseSteps: [
      "Envie o arquivo PDF que deseja dividir.",
      "Selecione as páginas clicando nas miniaturas ou digite os intervalos.",
      "Clique em 'Dividir PDF' e baixe os arquivos separados."
    ],
    benefits: [
      "Compartilhe apenas as informações necessárias de um documento",
      "Reduza o tamanho de PDFs excluindo páginas desnecessárias",
      "Rápido e sem marcas d'água adicionadas"
    ],
    useCases: [
      "Extrair a página de assinatura de um contrato longo",
      "Separar capítulos ou artigos específicos de um livro",
      "Remover páginas em branco ou folhas de rosto"
    ],
    faqs: [
      {
        question: "Posso extrair páginas intercaladas?",
        answer: "Sim, basta listar as páginas separadas por vírgula e hífen, como '1, 3, 5-8'."
      }
    ]
  },
  "pdf-compress": {
    name: "Comprimir PDF Online",
    description: "Reduza o tamanho de arquivos PDF preservando a melhor qualidade visual para envio por email ou web.",
    seoTitle: "Comprimir PDF Online Grátis - Reduzir Tamanho do PDF",
    metaDescription: "Comprima e otimize documentos PDF para diminuir o tamanho em MB. Rápido, privado, sem perda perceptível de qualidade e 100% grátis.",
    h1Heading: "Comprimir e Otimizar Arquivos PDF",
    shortIntro: "Reduza significativamente o peso em megabytes dos seus arquivos PDF para facilitar o envio por email e uploads em portais.",
    features: [
      "Níveis de compressão flexíveis (Baixa, Média, Alta)",
      "Otimização inteligente de imagens e elementos embutidos",
      "Comparativo instantâneo de tamanho original vs. reduzido",
      "Processamento local super rápido no navegador"
    ],
    howToUseSteps: [
      "Arraste ou selecione o arquivo PDF que deseja otimizar.",
      "Escolha o nível de compressão desejado.",
      "Clique em 'Comprimir' e faça o download do arquivo otimizado."
    ],
    benefits: [
      "Facilita o envio por email que possui limites de anexo (ex: 25MB)",
      "Economiza espaço em disco e armazenamento em nuvem",
      "Carregamento mais ágil em navegadores web"
    ],
    useCases: [
      "Enviar currículos e portfólios por email",
      "Submeter documentos em portais do governo com limite de tamanho",
      "Otimizar apresentações e relatórios corporativos"
    ],
    faqs: [
      {
        question: "O texto perde nitidez ao comprimir?",
        answer: "Não, fontes e textos vetoriais mantêm 100% de sua nitidez original; apenas imagens e dados redundantes são otimizados."
      }
    ]
  },
  "pdf-to-jpg": {
    name: "Converter PDF em JPG",
    description: "Converta cada página do seu documento PDF em imagens JPG de alta resolução com download instantâneo.",
    seoTitle: "Converter PDF em JPG Online Grátis - Extrair Imagens",
    metaDescription: "Converta páginas de PDF em imagens JPG de alta qualidade em segundos. Baixe páginas individuais ou arquivo ZIP completo grátis.",
    h1Heading: "Conversor de PDF para Imagens JPG",
    shortIntro: "Transforme páginas de documentos PDF em imagens JPG nítidas para uso em apresentações, redes sociais ou sites.",
    features: [
      "Renderização em alta resolução nítida",
      "Download de imagens avulsas ou pacote ZIP",
      "Conversão direta no navegador sem intermediários",
      "Suporte para documentos com muitas páginas"
    ],
    howToUseSteps: [
      "Carregue seu documento PDF na ferramenta.",
      "Visualize as páginas renderizadas na grade interativa.",
      "Baixe as imagens desejadas em JPG ou o arquivo ZIP consolidado."
    ],
    benefits: [
      "Insira páginas de PDFs em apresentações de slides ou designs do Canva",
      "Permite visualização fácil em qualquer aparelho sem leitor de PDF",
      "Sem distorção de fontes ou quebra de layout"
    ],
    useCases: [
      "Converter certificados e diplomas para postar no LinkedIn",
      "Extrair gráficos e tabelas de relatórios para apresentações",
      "Criar prévias visuais para páginas da web"
    ],
    faqs: [
      {
        question: "Qual é a resolução das imagens JPG geradas?",
        answer: "As páginas são convertidas em alta densidade de pixels para manter o texto nítido mesmo com zoom."
      }
    ]
  },
  "jpg-to-pdf": {
    name: "Converter JPG em PDF",
    description: "Converta fotos e imagens JPG, PNG ou WebP em um documento PDF organizado e pronto para impressão ou envio.",
    seoTitle: "Converter JPG em PDF Online Grátis - Fotos para PDF",
    metaDescription: "Converta fotos e imagens JPG ou PNG em um documento PDF de alta qualidade. Ajuste orientação, margens e ordem gratuitamente.",
    h1Heading: "Conversor de Fotos JPG para Documento PDF",
    shortIntro: "Junte e transforme fotos e imagens em um documento PDF profissional com ajuste automático de proporção e margens limpas.",
    features: [
      "Suporte a múltiplos formatos: JPG, JPEG, PNG, WebP",
      "Orientação flexível (Retrato ou Paisagem)",
      "Ajuste de margens (Sem margem, Estreita, Padrão)",
      "Reorganização fácil das imagens por arrasto"
    ],
    howToUseSteps: [
      "Faça upload das fotos que deseja incluir no PDF.",
      "Organize a ordem das imagens e configure margens e orientação.",
      "Clique em 'Gerar PDF' e baixe seu documento finalizado."
    ],
    benefits: [
      "Transforme fotos de documentos tiradas com celular em um PDF formal",
      "Facilite o envio conjunto de fotos sem precisar anexar dezenas de arquivos",
      "Gera documentos leves e bem formatados"
    ],
    useCases: [
      "Criar um PDF com fotos de comprovantes e recibos de viagem",
      "Juntar fotos de anotações, apostilas e trabalhos escolares",
      "Montar catálogos de produtos e mostruários fotográficos"
    ],
    faqs: [
      {
        question: "Posso misturar imagens PNG e JPG no mesmo arquivo?",
        answer: "Sim, você pode combinar imagens em diferentes formatos (JPG, PNG, WebP) no mesmo documento PDF."
      }
    ]
  },
  "pdf-watermark": {
    name: "Adicionar Marca d'Água ao PDF",
    description: "Insira marcas d'água personalizadas de texto em documentos PDF para proteger direitos autorais e confidencialidade.",
    seoTitle: "Adicionar Marca d'Água ao PDF Online Grátis",
    metaDescription: "Proteja seus documentos PDF inserindo marcas d'água de texto. Ajuste opacidade, rotação, fonte e posição grátis e seguro.",
    h1Heading: "Inserir Marca d'Água em Documentos PDF",
    shortIntro: "Proteja relatórios e documentos sigilosos aplicando marcas d'água visíveis em todas as páginas com facilidade.",
    features: [
      "Texto personalizado (ex: 'CONFIDENCIAL', 'RASCUNHO', 'CÓPIA')",
      "Controle de opacidade, tamanho de fonte e ângulo de inclinação",
      "Posicionamento centralizado na diagonal ou grade",
      "Visualização em tempo real antes da exportação"
    ],
    howToUseSteps: [
      "Carregue seu arquivo PDF na ferramenta.",
      "Digite o texto da marca d'água e personalize a transparência e cor.",
      "Aplique a marca d'água e baixe seu PDF protegido."
    ],
    benefits: [
      "Evita o uso indevido e cópias não autorizadas dos seus materiais",
      "Identifica claramente versões preliminares de contratos e relatórios",
      "100% privado: todo o processo roda diretamente no seu navegador"
    ],
    useCases: [
      "Marcar propostas comerciais como 'RASCUNHO' antes do fechamento",
      "Inserir avisos de 'CONFIDENCIAL' em relatórios de auditoria",
      "Adicionar o nome da sua empresa a e-books e manuais distribuídos"
    ],
    faqs: [
      {
        question: "A marca d'água é aplicada em todas as páginas?",
        answer: "Sim, o texto da marca d'água é aplicado de maneira uniforme em todas as páginas do arquivo PDF."
      }
    ]
  },
  "pdf-page-rotator": {
    name: "Girar Páginas de PDF",
    description: "Gire páginas de PDF em 90°, 180° ou 270° no sentido horário ou anti-horário e salve permanentemente.",
    seoTitle: "Girar PDF Online Grátis - Rotacionar Páginas de PDF",
    metaDescription: "Gire e endireite páginas de PDF digitalizadas invertidas ou de cabeça para baixo. Rotação permanente de 90° e 180° grátis.",
    h1Heading: "Girar e Endireitar Páginas de PDF",
    shortIntro: "Corrija a orientação de páginas escaneadas de forma errada com rotação visual interativa por página ou em lote.",
    features: [
      "Rotação individual de páginas ou em todas as páginas juntas",
      "Giros de 90° horário, 90° anti-horário e 180° completos",
      "Miniaturas nítidas para visualização prévia da orientação",
      "Salvamento permanente no arquivo PDF resultante"
    ],
    howToUseSteps: [
      "Envie o arquivo PDF com as páginas invertidas.",
      "Gire páginas específicas pelos botões das miniaturas ou gire tudo de uma vez.",
      "Clique em 'Salvar PDF Girado' e baixe o arquivo ajustado."
    ],
    benefits: [
      "Corrige a leitura de documentos digitalizados de lado ou invertidos",
      "Garante impressão e visualização perfeita em qualquer dispositivo",
      "Execução rápida sem uploads para a nuvem"
    ],
    useCases: [
      "Endireitar páginas de tabelas ou plantas arquitetônicas em formato paisagem",
      "Corrigir documentos e contratos digitalizados de cabeça para baixo",
      "Ajustar apostilas e livros escaneados"
    ],
    faqs: [
      {
        question: "A rotação fica salva permanentemente?",
        answer: "Sim, ao salvar e baixar o novo PDF, a nova orientação será reconhecida por qualquer aplicativo leitor de PDF."
      }
    ]
  }
};

export const PDF_TOOLS_7_1_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "pdf-merge": {
    name: "PDF Zusammenfügen Online",
    description: "Fügen Sie mehrere PDF-Dateien schnell, sicher und kostenlos direkt im Browser zu einem einzigen Dokument zusammen.",
    seoTitle: "PDF Zusammenfügen Online Kostenlos - PDF Verbinden",
    metaDescription: "Mehrere PDF-Dateien einfach und sicher zu einem Dokument verbinden. Schnell, kostenlos, ohne Größenlimit und ohne Registrierung.",
    h1Heading: "PDF-Dateien Online Zusammenfügen",
    shortIntro: "Kombinieren Sie mehrere PDF-Dokumente mit benutzerdefinierter Seitenreihenfolge direkt im Browser bei maximalem Datenschutz.",
    features: [
      "Drag-and-Drop zum einfachen Neuanordnen von Dateien",
      "100% lokale Verarbeitung im Browser für höchste Sicherheit",
      "Keine Begrenzung bei der Anzahl der Dokumente",
      "Sofortiger Download mit einem Klick"
    ],
    howToUseSteps: [
      "Laden Sie die gewünschten PDF-Dateien hoch oder ziehen Sie sie per Drag-and-Drop hinein.",
      "Ordnen Sie die Dokumente durch Verschieben der Kacheln in die gewünschte Reihenfolge.",
      "Klicken Sie auf 'PDF Zusammenfügen' und laden Sie die kombinierte Datei herunter."
    ],
    benefits: [
      "Ihre sensiblen Dokumente werden niemals auf externe Server übertragen",
      "Erhält die Originalqualität von Texten und Vektorgrafiken",
      "Vollständig kostenlos auf Smartphone, Tablet und Desktop nutzbar"
    ],
    useCases: [
      "Monatliche Rechnungen und Belege in einem Monatsbericht zusammenfassen",
      "Kapitel von Hausarbeiten, Skripten oder Präsentationen bündeln",
      "Verträge mit allen zugehörigen Anhängen vereinen"
    ],
    faqs: [
      {
        question: "Ist das Zusammenfügen meiner vertraulichen PDFs hier sicher?",
        answer: "Ja, alle Daten werden lokal im Arbeitsspeicher Ihres Browsers verarbeitet und verlassen Ihr Gerät nicht."
      }
    ]
  },
  "pdf-split": {
    name: "PDF Teilen & Seiten Trennen",
    description: "Trennen Sie bestimmte Seiten oder Seitenbereiche aus einer PDF-Datei und speichern Sie diese als neue Dokumente.",
    seoTitle: "PDF Teilen Online Kostenlos - PDF Seiten Extrahieren",
    metaDescription: "PDF-Seiten einfach online teilen und extrahieren. Einzelne Seiten oder Seitenbereiche kostenlos und ohne Anmeldung als neues PDF speichern.",
    h1Heading: "PDF-Dateien Teilen & Seiten Extrahieren",
    shortIntro: "Extrahieren Sie gezielt einzelne Seiten oder teilen Sie umfangreiche PDF-Dokumente in kompakte Einzeldateien auf.",
    features: [
      "Visuelle Seitenauswahl über Vorschau-Miniaturen",
      "Extrahieren nach Seitenbereichen (z. B. 1-4, 7, 9-12)",
      "Download einzelner PDFs oder als praktisches ZIP-Archiv",
      "Vollständige Privatsphäre ohne Cloud-Upload"
    ],
    howToUseSteps: [
      "Laden Sie das zu teilende PDF-Dokument hoch.",
      "Wählen Sie die gewünschten Seiten per Klick oder geben Sie Seitenbereiche ein.",
      "Klicken Sie auf 'PDF Teilen' und laden Sie die extrahierten Seiten herunter."
    ],
    benefits: [
      "Gezielt nur relevante Abschnitte mit Dritten teilen",
      "Dateigrößen durch Entfernen unbenötigter Seiten reduzieren",
      "Ohne Wasserzeichen und ohne Qualitätsverlust"
    ],
    useCases: [
      "Signaturseite aus einem umfangreichen Vertrag herauslösen",
      "Einzelne Buchkapitel oder Fachartikel aus Gesamtausgaben extrahieren",
      "Leere Seiten oder überflüssige Deckblätter entfernen"
    ],
    faqs: [
      {
        question: "Kann ich auch nicht aufeinanderfolgende Seiten auswählen?",
        answer: "Ja, Sie können beliebige Einzelseiten und Bereiche per Komma getrennt angeben, wie z. B. '1, 3, 5-8'."
      }
    ]
  },
  "pdf-compress": {
    name: "PDF Komprimieren Online",
    description: "Verkleinern Sie die Dateigröße Ihrer PDFs bei optimaler Lesbarkeit für schnellen E-Mail-Versand und Web-Uploads.",
    seoTitle: "PDF Komprimieren Online Kostenlos - PDF Verkleinern",
    metaDescription: "PDF-Dateien schnell und kostenlos verkleinern. Dateigröße in MB reduzieren ohne sichtbaren Qualitätsverlust.",
    h1Heading: "PDF-Dateien Online Komprimieren & Optimieren",
    shortIntro: "Reduzieren Sie die Dateigröße Ihrer PDF-Dokumente deutlich, um E-Mail-Größenlimits problemlos einzuhalten.",
    features: [
      "Flexible Komprimierungsstufen (Leicht, Mittel, Stark)",
      "Intelligente Optimierung eingebetteter Bilder und Metadaten",
      "Direkter Vorher-Nachher-Größenvergleich",
      "Ultraschnelle lokale Verarbeitung im Browser"
    ],
    howToUseSteps: [
      "Ziehen Sie Ihre große PDF-Datei in das Werkzeug.",
      "Wählen Sie die gewünschte Komprimierungsstärke.",
      "Klicken Sie auf 'Komprimieren' und laden Sie das optimierte PDF herunter."
    ],
    benefits: [
      "Ermöglicht den Versand über E-Mail-Postfächer mit 25-MB-Begrenzung",
      "Spart Speicherplatz auf Festplatten und im Cloud-Speicher",
      "Schnellere Ladezeiten bei der Darstellung im Webbrowser"
    ],
    useCases: [
      "Bewerbungsunterlagen und Lebensläufe per Mail versenden",
      "Dokumente auf behördlichen Portalen mit strengen Upload-Limits hochladen",
      "Broschüren und Produktkataloge für Kunden optimieren"
    ],
    faqs: [
      {
        question: "Bleibt der Text nach der Komprimierung scharf?",
        answer: "Ja, Vektortext bleibt gestochen scharf; die Reduktion betrifft vor allem redundante Bildauflösungen und Datenstrukturen."
      }
    ]
  },
  "pdf-to-jpg": {
    name: "PDF in JPG Umwandeln",
    description: "Konvertieren Sie jede Seite Ihres PDF-Dokuments in hochauflösende JPG-Bilder zum sofortigen Download.",
    seoTitle: "PDF in JPG Umwandeln Online Kostenlos - PDF zu Bild",
    metaDescription: "PDF-Seiten sekundenschnell in hochwertige JPG-Bilder konvertieren. Einzelseiten oder gesamtes Dokument als ZIP herunterladen.",
    h1Heading: "PDF zu JPG Bild-Konverter",
    shortIntro: "Wandeln Sie PDF-Dokumente in gestochen scharfe JPG-Bilder um, ideal für Präsentationen, Webseiten und Social Media.",
    features: [
      "Hochauflösende Rasterung mit scharfer Schriftwiedergabe",
      "Download von Einzelbildern oder praktischem ZIP-Paket",
      "Direkte Konvertierung im Browser ohne Zwischendateien",
      "Unterstützung für mehrseitige Dokumente"
    ],
    howToUseSteps: [
      "Laden Sie Ihre PDF-Datei hoch.",
      "Sehen Sie sich die gerenderten Seiten in der Vorschau an.",
      "Laden Sie die gewünschten JPG-Bilder einzeln oder gebündelt als ZIP herunter."
    ],
    benefits: [
      "PDF-Inhalte mühelos in PowerPoint, Word oder Canva einfügen",
      "Einfache Bildanzeige auf Geräten ohne installierten PDF-Betrachter",
      "Exakte Beibehaltung aller Schriftarten und Layouts"
    ],
    useCases: [
      "Zertifikate oder Urkunden als Bild für LinkedIn und Social Media exportieren",
      "Grafiken und Schaubilder aus PDF-Reports zur Weiterverarbeitung extrahieren",
      "Vorschaubilder für Webseiten-Downloads erstellen"
    ],
    faqs: [
      {
        question: "Welche Bildauflösung wird für die JPGs verwendet?",
        answer: "Die Seiten werden in hoher Punktdichte (DPI) gerendert, sodass auch kleine Schriften und Diagramme perfekt lesbar bleiben."
      }
    ]
  },
  "jpg-to-pdf": {
    name: "JPG in PDF Umwandeln",
    description: "Wandeln Sie Fotos und Bilder in JPG, PNG oder WebP in ein sauberes, druckfertiges PDF-Dokument um.",
    seoTitle: "JPG in PDF Umwandeln Online Kostenlos - Bilder zu PDF",
    metaDescription: "Fotos und JPG- oder PNG-Bilder online kostenlos in ein PDF-Dokument umwandeln. Seitenränder und Ausrichtung flexibel anpassen.",
    h1Heading: "JPG & Bilder zu PDF Dokument Konvertieren",
    shortIntro: "Fügen Sie mehrere Bilder und Fotos zu einem professionell formatierten PDF-Dokument mit anpassbaren Rändern zusammen.",
    features: [
      "Unterstützt JPG, JPEG, PNG und WebP Formate",
      "Flexible Ausrichtung (Hochformat oder Querformat)",
      "Einstellbare Seitenränder (Ohne Rand, Schmal, Standard)",
      "Einfaches Umsortieren der Bilder per Drag-and-Drop"
    ],
    howToUseSteps: [
      "Laden Sie die Fotos oder Bilder hoch, die in das PDF sollen.",
      "Passen Sie Reihenfolge, Ausrichtung und Seitenränder an.",
      "Klicken Sie auf 'PDF Erstellen' und laden Sie Ihr Dokument herunter."
    ],
    benefits: [
      "Smartphone-Fotos von Dokumenten in offizielle PDF-Dateien verwandeln",
      "Mehrere Belege in einer einzigen Datei statt unzähliger Einzelbilder versenden",
      "Erzeugt saubere, kompakte und sofort druckbare PDF-Dateien"
    ],
    useCases: [
      "Fotografierte Quittungen und Kassenbelege für Reisekostenabrechnungen bündeln",
      "Handschriftliche Notizen und Skizzen zu einem Skript zusammenführen",
      "Fotobücher, Portfolios und Produktübersichten erstellen"
    ],
    faqs: [
      {
        question: "Kann ich JPGs und PNGs gleichzeitig in ein PDF konvertieren?",
        answer: "Ja, Sie können problemlos unterschiedliche Bildformate mischen; alle Bilder werden nahtlos in das finale PDF integriert."
      }
    ]
  },
  "pdf-watermark": {
    name: "PDF Wasserzeichen Hinzufügen",
    description: "Fügen Sie individuelle Text-Wasserzeichen in Ihre PDF-Dokumente ein, um Urheberrechte und Vertraulichkeit zu sichern.",
    seoTitle: "PDF Wasserzeichen Einfügen Online Kostenlos",
    metaDescription: "PDFs vor unbefugter Nutzung schützen: Text-Wasserzeichen mit anpassbarer Deckkraft, Schriftgröße und Drehwinkel online einfügen.",
    h1Heading: "Wasserzeichen in PDF-Dokumente Einfügen",
    shortIntro: "Schützen Sie vertrauliche Berichte und kennzeichnen Sie Dokumente mit gut sichtbaren Wasserzeichen auf allen Seiten.",
    features: [
      "Individuelle Texte (z. B. 'VERTRAULICH', 'ENTWURF', 'KOPIE')",
      "Präzise Steuerung von Transparenz, Schriftgröße und Drehwinkel",
      "Diagonale zentrierte Platzierung oder Kachelmuster",
      "Echtzeit-Vorschau vor dem endgültigen Speichern"
    ],
    howToUseSteps: [
      "Laden Sie Ihre PDF-Datei hoch.",
      "Geben Sie den Wasserzeichentext ein und stellen Sie Farbe und Deckkraft ein.",
      "Klicken Sie auf 'Wasserzeichen anwenden' und laden Sie das geschützte PDF herunter."
    ],
    benefits: [
      "Verhindert unerlaubte Weitergabe und schützt geistiges Eigentum",
      "Kennzeichnet Vorabversionen von Verträgen und Angeboten eindeutig",
      "Vollkommen privat: kein Upload auf fremde Server notwendig"
    ],
    useCases: [
      "Angebotsentwürfe vor Freigabe mit 'ENTWURF' markieren",
      "Interne Finanzdaten mit 'STRENG VERTRAULICH' versehen",
      "Firmennamen auf frei verteilbare Leitfäden stempeln"
    ],
    faqs: [
      {
        question: "Wird das Wasserzeichen auf allen Seiten eingefügt?",
        answer: "Ja, das gewählte Wasserzeichen wird einheitlich auf sämtlichen Seiten des Dokuments platziert."
      }
    ]
  },
  "pdf-page-rotator": {
    name: "PDF Seiten Drehen",
    description: "Drehen Sie verdrehte PDF-Seiten um 90°, 180° oder 270° im oder gegen den Uhrzeigersinn dauerhaft richtig herum.",
    seoTitle: "PDF Drehen Online Kostenlos - PDF Seiten Ausrichten",
    metaDescription: "Falsch gescannte PDF-Seiten dauerhaft um 90 Grad oder 180 Grad drehen. Schnelle, kostenlose und sichere PDF-Ausrichtung im Browser.",
    h1Heading: "PDF-Seiten Drehen & Dauerhaft Ausrichten",
    shortIntro: "Bringen Sie auf dem Kopf stehende oder quer gescannte PDF-Dokumente mit visueller Einzel- oder Gesamtausrichtung in die richtige Leselage.",
    features: [
      "Einzelseiten gezielt drehen oder alle Seiten gemeinsam anpassen",
      "Drehung um 90° im Uhrzeigersinn, 90° gegen den Uhrzeigersinn und 180°",
      "Übersichtliche Kachel-Vorschau aller Dokumentseiten",
      "Dauerhafte Speicherung der Ausrichtung im resultierenden PDF"
    ],
    howToUseSteps: [
      "Laden Sie das verdrehte PDF-Dokument hoch.",
      "Klicken Sie auf die Drehsymbole der entsprechenden Seiten oder drehen Sie alle auf einmal.",
      "Klicken Sie auf 'Gedrehtes PDF Speichern' und laden Sie die Datei herunter."
    ],
    benefits: [
      "Behebt fehlerhafte Scans ohne aufwendiges Neueinlesen",
      "Erleichtert das Lesen am Bildschirm und verhindert Fehldrucke",
      "Direkte Verarbeitung im Browser ohne Datenübertragung ins Internet"
    ],
    useCases: [
      "Querformatige Tabellen oder Grundrisse in Hochformatdokumenten ausrichten",
      "Auf dem Kopf stehende Scans von Dokumenten und Urkunden korrigieren",
      "Eingescannte Bücher und Notizen richtig ausrichten"
    ],
    faqs: [
      {
        question: "Bleibt die Ausrichtung auch in anderen PDF-Viewern erhalten?",
        answer: "Ja, die Drehung wird dauerhaft in den Metadaten des PDFs gespeichert und von allen PDF-Programmen korrekt dargestellt."
      }
    ]
  }
};

export const PDF_TOOLS_7_1_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "pdf-merge": {
    name: "Fusionner PDF en Ligne",
    description: "Combinez plusieurs fichiers PDF en un seul document complet de manière rapide, sécurisée et gratuite.",
    seoTitle: "Fusionner PDF en Ligne Gratuit - Assembler des Fichiers PDF",
    metaDescription: "Assemblez et fusionnez vos fichiers PDF en un seul document ordonné. Rapide, gratuit, sécurisé, sans limite de taille ni inscription.",
    h1Heading: "Fusionner des Fichiers PDF en Ligne",
    shortIntro: "Rassemblez facilement plusieurs documents PDF en un seul fichier dans l'ordre de votre choix directement depuis votre navigateur.",
    features: [
      "Glisser-déposer intuitif pour réorganiser l'ordre des documents",
      "Traitement 100% local dans le navigateur pour une confidentialité totale",
      "Aucune limite sur le nombre de documents fusionnés",
      "Téléchargement instantané en un seul clic"
    ],
    howToUseSteps: [
      "Importez ou déposez les fichiers PDF que vous souhaitez réunir.",
      "Réorganisez l'ordre des fichiers en déplaçant les vignettes.",
      "Cliquez sur 'Fusionner PDF' et téléchargez immédiatement votre document assemblé."
    ],
    benefits: [
      "Vos documents confidentiels ne quittent jamais votre ordinateur",
      "Préserve la qualité originale des polices, images et mises en page",
      "Totalement gratuit et accessible sur mobile, tablette et PC"
    ],
    useCases: [
      "Regrouper factures et justificatifs mensuels dans un rapport unique",
      "Assembler les chapitres d'un mémoire ou d'une thèse universitaire",
      "Consolider un contrat avec l'ensemble de ses annexes"
    ],
    faqs: [
      {
        question: "Est-ce sécurisé de fusionner mes fichiers ici ?",
        answer: "Oui, tous les calculs sont effectués localement dans la mémoire de votre navigateur sans aucun envoi vers des serveurs distants."
      }
    ]
  },
  "pdf-split": {
    name: "Diviser PDF en Ligne",
    description: "Extrayez des pages individuelles ou des plages spécifiques d'un fichier PDF pour créer de nouveaux documents.",
    seoTitle: "Diviser PDF en Ligne Gratuit - Extraire des Pages de PDF",
    metaDescription: "Séparez et extrayez des pages de vos fichiers PDF facilement. Découpez des plages de pages gratuitement et sans enregistrement.",
    h1Heading: "Diviser et Extraire des Pages de PDF",
    shortIntro: "Isolez les pages importantes ou découpez des fichiers PDF volumineux en documents légers et ciblés.",
    features: [
      "Sélection visuelle interactive par vignettes de page",
      "Extraction par plages de pages personnalisées (ex : 1-3, 5, 8-10)",
      "Téléchargement de fichiers séparés ou d'une archive ZIP globale",
      "Confidentialité absolue sans transfert vers le cloud"
    ],
    howToUseSteps: [
      "Importez le document PDF que vous souhaitez diviser.",
      "Sélectionnez les pages désirées en cliquant sur les vignettes ou saisissez les plages.",
      "Cliquez sur 'Diviser PDF' et téléchargez vos nouveaux documents."
    ],
    benefits: [
      "Partagez uniquement les pages pertinentes avec vos interlocuteurs",
      "Allégez les fichiers en supprimant les pages inutiles",
      "Aucun filigrane ajouté et qualité d'origine préservée"
    ],
    useCases: [
      "Extraire la page de signature d'un contrat volumineux",
      "Isoler un article ou un chapitre précis d'un livre numérique",
      "Supprimer les pages blanches ou les intercalaires d'un scan"
    ],
    faqs: [
      {
        question: "Puis-je extraire des pages non consécutives ?",
        answer: "Oui, vous pouvez renseigner des pages individuelles et des intervalles séparés par des virgules, comme '1, 4, 7-10'."
      }
    ]
  },
  "pdf-compress": {
    name: "Compresser PDF en Ligne",
    description: "Réduisez la taille de vos fichiers PDF tout en conservant une excellente lisibilité pour les envois par email ou web.",
    seoTitle: "Compresser PDF en Ligne Gratuit - Réduire la Taille de PDF",
    metaDescription: "Compressez vos fichiers PDF pour diminuer leur poids en Mo. Rapide, privé, sans perte visible de qualité et 100% gratuit.",
    h1Heading: "Compresser et Optimiser des Fichiers PDF",
    shortIntro: "Allégez significativement le poids en mégaoctets de vos documents PDF pour respecter facilement les limites d'envoi d'emails.",
    features: [
      "Niveaux de compression ajustables (Légère, Moyenne, Forte)",
      "Optimisation intelligente des images et métadonnées intégrées",
      "Comparaison immédiate taille d'origine vs taille réduite",
      "Traitement local ultra-rapide dans le navigateur"
    ],
    howToUseSteps: [
      "Déposez votre fichier PDF volumineux dans l'outil.",
      "Choisissez le niveau de compression adapté à vos besoins.",
      "Cliquez sur 'Compresser' et téléchargez votre PDF optimisé."
    ],
    benefits: [
      "Facilite l'envoi par messagerie avec limite de 25 Mo (Gmail, Outlook)",
      "Économise de l'espace de stockage sur disque et cloud",
      "Chargement plus rapide lors de l'affichage sur des sites internet"
    ],
    useCases: [
      "Envoyer des CV et dossiers de candidature par courrier électronique",
      "Téléverser des pièces justificatives sur des plateformes administratives",
      "Optimiser des catalogues et présentations commerciales"
    ],
    faqs: [
      {
        question: "Le texte reste-t-il net après compression ?",
        answer: "Oui, le texte vectoriel reste parfaitement net ; la réduction cible principalement les résolutions d'images excessives."
      }
    ]
  },
  "pdf-to-jpg": {
    name: "Convertir PDF en JPG",
    description: "Transformez chaque page de votre document PDF en images JPG haute définition avec téléchargement direct.",
    seoTitle: "Convertir PDF en JPG en Ligne Gratuit - PDF vers Images",
    metaDescription: "Convertissez vos pages PDF en images JPG de haute qualité en quelques secondes. Téléchargement individuel ou en archive ZIP gratuit.",
    h1Heading: "Convertisseur PDF vers Images JPG",
    shortIntro: "Transformez vos pages PDF en images JPG prêtes à être intégrées dans des présentations, réseaux sociaux ou documents Word.",
    features: [
      "Rendu haute résolution avec polices parfaitement nettes",
      "Téléchargement d'images individuelles ou de l'archive ZIP complète",
      "Conversion directe dans le navigateur sans intermédiaire",
      "Prise en charge des documents multipages"
    ],
    howToUseSteps: [
      "Importez votre document PDF dans le convertisseur.",
      "Visualisez les pages générées sur la grille interactive.",
      "Téléchargez les pages souhaitées en JPG ou l'archive ZIP entière."
    ],
    benefits: [
      "Insérez facilement des pages de PDF dans PowerPoint, Word ou Canva",
      "Permet la consultation immédiate sur des appareils sans lecteur PDF",
      "Aucune altération des polices ni décalage de mise en page"
    ],
    useCases: [
      "Convertir un diplôme ou certificat pour le partager sur LinkedIn",
      "Extraire des infographies ou graphiques d'un rapport PDF",
      "Créer des vignettes d'aperçu pour des pages web"
    ],
    faqs: [
      {
        question: "Quelle est la qualité des images JPG obtenues ?",
        answer: "Les pages sont converties à haute densité de pixels afin que les petits textes et détails restent parfaitement lisibles."
      }
    ]
  },
  "jpg-to-pdf": {
    name: "Convertir JPG en PDF",
    description: "Assemblez vos photos et images JPG, PNG ou WebP en un document PDF professionnel prêt à imprimer ou à partager.",
    seoTitle: "Convertir JPG en PDF en Ligne Gratuit - Photos vers PDF",
    metaDescription: "Transformez des photos JPG ou PNG en document PDF de haute qualité. Ajustez orientation, marges et ordre des pages gratuitement.",
    h1Heading: "Convertisseur Photos JPG vers Document PDF",
    shortIntro: "Réunissez vos photographies et captures en un document PDF élégant avec adaptation automatique du format et marges propres.",
    features: [
      "Prend en charge les formats JPG, JPEG, PNG et WebP",
      "Orientation au choix (Portrait ou Paysage)",
      "Configuration des marges (Sans marge, Étroite, Normale)",
      "Réorganisation intuitive des images par glisser-déposer"
    ],
    howToUseSteps: [
      "Importez les images que vous souhaitez intégrer au PDF.",
      "Ordonnez les images et choisissez l'orientation et les marges.",
      "Cliquez sur 'Créer le PDF' et téléchargez votre fichier final."
    ],
    benefits: [
      "Transformez des photos de documents prises au smartphone en PDF officiel",
      "Évitez d'envoyer des dizaines de fichiers images séparés par email",
      "Crée un document léger, propre et immédiatement imprimable"
    ],
    useCases: [
      "Créer un PDF unique avec des photos de tickets de caisse pour notes de frais",
      "Rassembler des photos de cours ou de notes manuscrites",
      "Concevoir un book photo ou un catalogue de produits"
    ],
    faqs: [
      {
        question: "Puis-je mélanger des images JPG et PNG dans le même PDF ?",
        answer: "Oui, vous pouvez combiner sans restriction des fichiers JPG, PNG et WebP dans le même document PDF."
      }
    ]
  },
  "pdf-watermark": {
    name: "Ajouter un Filigrane au PDF",
    description: "Insérez un filigrane de texte personnalisé sur vos documents PDF pour protéger vos droits d'auteur et la confidentialité.",
    seoTitle: "Ajouter un Filigrane à un PDF en Ligne Gratuit",
    metaDescription: "Protégez vos documents PDF en ajoutant un filigrane textuel. Personnalisez opacité, rotation, police et position gratuitement.",
    h1Heading: "Insérer un Filigrane dans un Document PDF",
    shortIntro: "Protégez vos documents sensibles et identifiez vos brouillons en appliquant un filigrane visible sur toutes les pages.",
    features: [
      "Texte personnalisé (ex : 'CONFIDENTIEL', 'BROUILLON', 'COPIE')",
      "Contrôle précis de la transparence, de la taille et de l'angle d'inclinaison",
      "Positionnement centré en diagonale ou en grille",
      "Aperçu en direct avant enregistrement"
    ],
    howToUseSteps: [
      "Importez votre fichier PDF dans l'outil.",
      "Saisissez le texte du filigrane et ajustez l'opacité et la couleur.",
      "Appliquez le filigrane et téléchargez votre PDF protégé."
    ],
    benefits: [
      "Empêche la diffusion non autorisée et protège votre propriété intellectuelle",
      "Distingue clairement les versions provisoires de contrats ou rapports",
      "100% privé : aucun fichier n'est téléversé sur un serveur distant"
    ],
    useCases: [
      "Marquer des propositions commerciales comme 'BROUILLON' avant signature",
      "Apposer la mention 'CONFIDENTIEL' sur des rapports financiers internes",
      "Ajouter le nom de votre marque sur des guides distribués au public"
    ],
    faqs: [
      {
        question: "Le filigrane apparaît-il sur toutes les pages du PDF ?",
        answer: "Oui, le filigrane sélectionné est imprimé de manière identique sur l'ensemble des pages du document."
      }
    ]
  },
  "pdf-page-rotator": {
    name: "Faire Pivoter des Pages PDF",
    description: "Faites pivoter des pages PDF de 90°, 180° ou 270° dans le sens horaire ou antihoraire et enregistrez l'orientation.",
    seoTitle: "Faire Pivoter un PDF en Ligne Gratuit - Tourner Pages PDF",
    metaDescription: "Tournez et redressez des pages PDF mal scannées ou à l'envers. Rotation permanente à 90 et 180 degrés gratuite et sans limite.",
    h1Heading: "Pivoter et Redresser des Pages de PDF",
    shortIntro: "Corrigez l'orientation de documents numérisés à l'envers ou au format paysage avec rotation interactive page par page ou globale.",
    features: [
      "Rotation individuelle de pages ou de l'ensemble du document",
      "Rotations de 90° horaire, 90° antihoraire et 180° complètes",
      "Vignettes d'aperçu pour vérifier visuellement le sens de lecture",
      "Enregistrement permanent de la nouvelle orientation dans le PDF"
    ],
    howToUseSteps: [
      "Importez le document PDF avec les pages désorientées.",
      "Cliquez sur les boutons de rotation des vignettes ou pivotez tout d'un coup.",
      "Cliquez sur 'Enregistrer le PDF' et téléchargez votre fichier redressé."
    ],
    benefits: [
      "Rend lisibles les documents scannés de travers sans devoir re-scanner",
      "Facilite la lecture sur écran et évite les erreurs d'impression",
      "Traitement instantané et sécurisé sans transmission réseau"
    ],
    useCases: [
      "Redresser des tableaux larges ou plans d'architecte scannés en paysage",
      "Remettre à l'endroit des contrats ou factures scannés tête en bas",
      "Ajuster des scans de manuels et notes de cours"
    ],
    faqs: [
      {
        question: "L'orientation modifiée est-elle conservée à l'ouverture du fichier ?",
        answer: "Oui, la nouvelle orientation est inscrite dans les métadonnées du fichier PDF et sera respectée par tous les lecteurs PDF."
      }
    ]
  }
};
