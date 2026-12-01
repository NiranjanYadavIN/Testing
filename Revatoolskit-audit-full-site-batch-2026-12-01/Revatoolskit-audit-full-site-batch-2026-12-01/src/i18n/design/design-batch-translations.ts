import { LocalizedToolMeta } from "../seo/pilot-translations";

// ==========================================
// SPANISH (ES) - BATCH 9.1: CSS & DESIGN GENERATORS
// ==========================================
export const DESIGN_TOOLS_9_1_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "box-shadow-generator": {
    name: "Generador de Sombras CSS (Box Shadow)",
    description: "Crea sombras CSS complejas, suaves y multicapa con vista previa interactiva en tiempo real y código listo para copiar.",
    seoTitle: "Generador de Sombras CSS Online Gratis - Box Shadow Generator",
    metaDescription: "Diseña sombras CSS profesionales (box-shadow) multicapa. Ajusta desplazamiento X/Y, desenfoque, propagación, color y sombras internas (inset).",
    h1Heading: "Generador de Sombras CSS Online (Box Shadow)",
    shortIntro: "Diseña sombras de caja modernas con múltiples capas, opacidad precisa y vista previa en vivo para tus componentes web.",
    features: ["Control de múltiples capas de sombra simultáneas", "Ajustes precisos de desplazamiento, desenfoque y radio de propagación", "Soporte para sombras externas e internas (inset)", "Generación de código CSS y Tailwind al instante"],
    howToUseSteps: ["Ajusta los controles deslizantes de desplazamiento X e Y", "Configura el desenfoque (blur) y la propagación (spread)", "Añade capas adicionales si deseas mayor profundidad", "Copia el código CSS generado con un clic"]
  },
  "gradient-generator": {
    name: "Generador de Gradientes CSS (Degradados)",
    description: "Diseña degradados lineales, radiales y cónicos con múltiples paradas de color, paletas predefinidas y exportación CSS.",
    seoTitle: "Generador de Gradientes CSS Online - Degradados Lineales y Radiales",
    metaDescription: "Crea fondos con degradados CSS atractivos. Controla ángulos, paradas de color y opacidad con vista previa en vivo.",
    h1Heading: "Generador de Gradientes y Degradados CSS Online",
    shortIntro: "Genera fondos degradados fluidos y vibrantes para tu diseño web con control total sobre paradas de color y dirección.",
    features: ["Tipos de degradados: Lineal, Radial y Cónico", "Adición ilimitada de paradas de color y ajuste de opacidad", "Biblioteca integrada de paletas y gradientes populares", "Exportación de código CSS estándar y clases de Tailwind"],
    howToUseSteps: ["Selecciona el tipo de degradado (lineal, radial o cónico)", "Ajusta el ángulo de dirección y los puntos de color", "Haz clic para añadir o eliminar paradas de color", "Copia el código CSS de fondo resultante"]
  },
  "border-radius-generator": {
    name: "Generador de Border Radius CSS (Bordes Redondeados)",
    description: "Genera formas orgánicas y bordes redondeados avanzados con el generador visual de border-radius de 8 valores de CSS.",
    seoTitle: "Generador de Border Radius CSS Online - Formas Orgánicas y Curvas",
    metaDescription: "Diseña formas orgánicas personalizadas y bordes redondeados con la propiedad CSS border-radius de 8 valores de forma visual.",
    h1Heading: "Generador de Border Radius y Formas CSS Online",
    shortIntro: "Crea esquinas redondeadas estándar o formas fluidas y orgánicas para avatares y tarjetas interactivas.",
    features: ["Control visual de las 4 esquinas y radios de curvatura elíptica (8 valores)", "Modo de formas orgánicas (blob generator)", "Previsualización interactiva con redimensionamiento", "Copia rápida de sintaxis CSS limpia"],
    howToUseSteps: ["Arrastra los controladores en las esquinas de la caja", "Alterna entre esquinas simétricas o formas orgánicas avanzadas", "Observa la forma resultante en tiempo real", "Copia la regla CSS border-radius generada"]
  },
  "flexbox-generator": {
    name: "Generador Interactivo CSS Flexbox",
    description: "Construye y visualiza diseños CSS Flexbox interactivos con controles para flex-direction, justify-content, align-items y gap.",
    seoTitle: "Generador CSS Flexbox Interactivo Online - Playground Visual",
    metaDescription: "Aprende y genera diseños Flexbox visualmente. Experimenta con justify-content, align-items, flex-wrap y genera código CSS limpio.",
    h1Heading: "Generador y Playground CSS Flexbox Interactivo",
    shortIntro: "Diseña estructuras de diseño web flexibles de manera intuitiva ajustando las propiedades de contenedor y elementos hijos.",
    features: ["Controles interactivos para justify-content, align-items, flex-direction", "Adición y eliminación de elementos hijos (flex items)", "Ajuste de flex-grow, flex-shrink y flex-basis individual", "Generación simultánea de código CSS y Tailwind"],
    howToUseSteps: ["Configura las propiedades del contenedor flex principal", "Añade o modifica los elementos hijos según tu diseño", "Prueba el comportamiento responsivo en el lienzo visual", "Copia el código CSS generado para tu hoja de estilos"]
  },
  "css-grid-generator": {
    name: "Generador de CSS Grid Layout",
    description: "Crea cuadrículas CSS Grid interactivas definiendo filas, columnas, espaciados (gap) y áreas de cuadrícula visualmente.",
    seoTitle: "Generador CSS Grid Layout Online - Editor Visual de Cuadrículas",
    metaDescription: "Diseña layouts modernos con CSS Grid de forma visual. Configura filas, columnas fr/px/%, gap y genera código HTML/CSS.",
    h1Heading: "Generador de Cuadrículas CSS Grid Layout Online",
    shortIntro: "Dibuja y estructura cuadrículas CSS Grid complejas fácilmente con una interfaz gráfica intuitiva.",
    features: ["Configuración de columnas y filas con unidades fr, px, % y auto", "Control visual de espaciado entre filas y columnas (gap)", "Arrastrar y seleccionar áreas de cuadrícula (grid areas)", "Exportación de código HTML y CSS estructurado"],
    howToUseSteps: ["Define el número de columnas y filas deseadas", "Ajusta las dimensiones de cada pista y el espacio gap", "Arrastra sobre la cuadrícula para fusionar celdas en áreas", "Copia el código HTML y CSS completo"]
  },
  "glassmorphism-generator": {
    name: "Generador de Efecto Glassmorphism CSS",
    description: "Crea tarjetas con efecto de vidrio esmerilado translúcido usando backdrop-filter, bordes sutiles y sombras difuminadas.",
    seoTitle: "Generador de Glassmorphism CSS Online - Efecto Vidrio Esmerilado",
    metaDescription: "Diseña elementos con efecto de vidrio translúcido (Glassmorphism). Ajusta desenfoque de fondo, transparencia, bordes y reflejos.",
    h1Heading: "Generador de Efecto Glassmorphism CSS Online",
    shortIntro: "Consigue el estilo visual de vidrio moderno para tus tarjetas y paneles con ajustes precisos de desenfoque y transparencia.",
    features: ["Ajuste en tiempo real de backdrop-filter blur y saturación", "Control de opacidad de fondo y brillo de bordes", "Selector de fondos de prueba (colores vivos, fotos y patrones)", "Compatibilidad comprobada para todos los navegadores modernos"],
    howToUseSteps: ["Selecciona un fondo para probar la transparencia del vidrio", "Ajusta el nivel de desenfoque (blur) y la opacidad del color", "Configura el grosor y brillo del borde translúcido", "Copia el código CSS con soporte para backdrop-filter"]
  },
  "neumorphism-generator": {
    name: "Generador de Efecto Neumorphism (Soft UI) CSS",
    description: "Diseña componentes con estilo neumórfico extruido o hundido con sombras suaves duales y colores coordinados.",
    seoTitle: "Generador Neumorphism CSS Online - Soft UI Shadow Generator",
    metaDescription: "Crea botones y tarjetas con estilo Neumorphism (Soft UI). Controla sombras claras y oscuras, curvatura y elevación con CSS.",
    h1Heading: "Generador de Efecto Neumorphism (Soft UI) CSS Online",
    shortIntro: "Diseña interfaces suaves y táctiles con luces y sombras duales perfectamente calculadas a partir de un color base.",
    features: ["Cálculo automático de sombras de luz y oscuridad a partir del color base", "Cuatro formas de relieve: Plano, Cóncavo, Convexo e Incrustado (Inset)", "Ajuste de distancia, desenfoque y radio de esquina", "Código CSS puro listo para usar en tu interfaz"],
    howToUseSteps: ["Elige el color base de tu fondo y componente", "Selecciona el tipo de superficie (plana, convexa, cóncava o hundida)", "Ajusta la elevación, tamaño y desenfoque de las sombras", "Copia el código CSS generado"]
  },
  "palette-generator": {
    name: "Generador de Paletas de Colores y Armonías",
    description: "Genera paletas de colores armónicas (análogas, complementarias, triádicas) con verificación de contraste y códigos HEX/RGB.",
    seoTitle: "Generador de Paletas de Colores Online - Armonías de Color y Contraste",
    metaDescription: "Crea combinaciones de colores profesionales. Genera paletas monocromáticas, complementarias y triádicas con exportación de códigos.",
    h1Heading: "Generador de Paletas de Colores y Armonías Online",
    shortIntro: "Encuentra la combinación de colores perfecta para tu proyecto con reglas de armonía cromática y exportación rápida.",
    features: ["Armonías cromáticas: Análogas, Complementarias, Triádicas, Monocromáticas", "Generación aleatoria instantánea con bloqueo de colores favoritos", "Verificación de contraste de texto accesible (WCAG)", "Exportación en formatos HEX, RGB, HSL y variables CSS"],
    howToUseSteps: ["Presiona la barra espaciadora para generar nuevas combinaciones", "Bloquea los colores que te gusten para mantenerlos fijos", "Elige una regla de armonía específica en el menú", "Exporta tu paleta en formato CSS o copia los valores HEX"]
  }
};

// ==========================================
// PORTUGUESE (PT) - BATCH 9.1: CSS & DESIGN GENERATORS
// ==========================================
export const DESIGN_TOOLS_9_1_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "box-shadow-generator": {
    name: "Gerador de Sombras CSS (Box Shadow)",
    description: "Crie sombras CSS suaves, multicamadas e profissionais com pré-visualização interativa e código pronto para uso.",
    seoTitle: "Gerador de Sombras CSS Online Grátis - Box Shadow Generator",
    metaDescription: "Crie sombras CSS elegantes em camadas. Ajuste deslocamento horizontal/vertical, desfoque, propagação e sombras internas (inset).",
    h1Heading: "Gerador de Sombras CSS Online (Box Shadow)",
    shortIntro: "Projete sombras modernas com múltiplas camadas, profundidade precisa e visualização em tempo real para seus elementos web.",
    features: ["Controle de múltiplas camadas de sombra simultâneas", "Ajustes de deslocamento X/Y, desfoque (blur) e dispersão (spread)", "Suporte a sombras externas e internas (inset)", "Exportação de código CSS e classes utilitárias do Tailwind"],
    howToUseSteps: ["Ajuste os controles deslizantes de posição X e Y", "Configure o desfoque e o raio de propagação da sombra", "Adicione novas camadas para criar efeito de elevação suave", "Copie o código CSS gerado com um clique"]
  },
  "gradient-generator": {
    name: "Gerador de Gradientes CSS (Degradês)",
    description: "Crie gradientes lineares, radiais e cônicos com múltiplos pontos de cor, paletas populares e exportação de código.",
    seoTitle: "Gerador de Gradientes CSS Online - Degradês Lineares e Radiais",
    metaDescription: "Crie planos de fundo com degradês CSS vibrantes. Controle ângulos, pontos de cor e opacidade com pré-visualização ao vivo.",
    h1Heading: "Gerador de Gradientes e Degradês CSS Online",
    shortIntro: "Gere fundos em degradê fluidos e atraentes para seu site com total controle sobre direção e pontos de transição.",
    features: ["Tipos de degradê: Linear, Radial e Cônico", "Pontos de cor ilimitados com controle individual de transparência", "Galeria integrada de combinações de cores populares", "Exportação em CSS puro e classes Tailwind"],
    howToUseSteps: ["Selecione o tipo de gradiente desejado", "Defina o ângulo de direção e as posições das cores", "Clique na barra para adicionar novas paradas de cor", "Copie a regra CSS de background gerada"]
  },
  "border-radius-generator": {
    name: "Gerador de Border Radius CSS (Bordas Arredondadas)",
    description: "Gere formas orgânicas e cantos arredondados avançados com o gerador visual de border-radius de 8 valores do CSS.",
    seoTitle: "Gerador de Border Radius CSS Online - Formas Orgânicas e Curvas",
    metaDescription: "Crie formas orgânicas personalizadas e cantos arredondados complexos usando a propriedade CSS border-radius de 8 valores.",
    h1Heading: "Gerador de Border Radius e Formas CSS Online",
    shortIntro: "Crie cantos arredondados padrão ou formas fluidas e orgânicas para avatares e cartões interativos.",
    features: ["Controle visual dos 4 cantos e eixos elípticos (8 valores)", "Modo gerador de formas orgânicas (blob maker)", "Pré-visualização interativa redimensionável", "Geração de sintaxe CSS limpa e compatível"],
    howToUseSteps: ["Arraste as alças nos cantos do elemento visual", "Alterne entre cantos simétricos e formas orgânicas", "Veja o resultado da forma mudar em tempo real", "Copie a propriedade CSS border-radius calculada"]
  },
  "flexbox-generator": {
    name: "Gerador Interativo CSS Flexbox",
    description: "Construa e visualize layouts CSS Flexbox interativamente com controles de flex-direction, justify-content e align-items.",
    seoTitle: "Gerador CSS Flexbox Interativo Online - Playground Visual",
    metaDescription: "Aprenda e monte layouts Flexbox visualmente. Experimente justify-content, align-items, flex-wrap e gere código CSS limpo.",
    h1Heading: "Gerador e Playground CSS Flexbox Interativo",
    shortIntro: "Estruture layouts responsivos e flexíveis com facilidade ajustando as propriedades do contêiner e dos itens filhos.",
    features: ["Controles visuais para justify-content, align-items, flex-direction e gap", "Adição e remoção dinâmica de itens filhos", "Configuração de flex-grow, flex-shrink e flex-basis por item", "Exportação simultânea de código CSS e Tailwind"],
    howToUseSteps: ["Configure as propriedades do contêiner flex principal", "Adicione ou edite os elementos filhos na prévia", "Teste o comportamento responsivo no painel interativo", "Copie o código CSS pronto para seu arquivo de estilos"]
  },
  "css-grid-generator": {
    name: "Gerador de CSS Grid Layout",
    description: "Crie grades CSS Grid interativas definindo linhas, colunas, espaçamentos (gap) e áreas de grade visualmente.",
    seoTitle: "Gerador CSS Grid Layout Online - Editor Visual de Grades",
    metaDescription: "Projete layouts modernos com CSS Grid de forma visual. Configure colunas, linhas fr/px/%, gap e gere código HTML/CSS.",
    h1Heading: "Gerador de Grades CSS Grid Layout Online",
    shortIntro: "Desenhe estruturas de grade complexas com extrema facilidade por meio de uma interface visual amigável.",
    features: ["Definição de colunas e linhas com unidades fr, px, % e auto", "Ajuste visual de espaçamento entre células (gap)", "Seleção por arrasto para criar áreas de grade (grid areas)", "Exportação completa de código HTML e CSS"],
    howToUseSteps: ["Defina a quantidade de colunas e linhas da grade", "Ajuste os tamanhos de cada faixa e o espaçamento gap", "Arraste sobre as células para agrupar áreas nomeadas", "Copie o código HTML e CSS estruturado"]
  },
  "glassmorphism-generator": {
    name: "Gerador de Efeito Glassmorphism CSS",
    description: "Crie cartões com efeito de vidro fosco translúcido usando backdrop-filter, bordas sutis e sombras difusas.",
    seoTitle: "Gerador de Glassmorphism CSS Online - Efeito Vidro Fosco",
    metaDescription: "Crie elementos visuais com efeito de vidro translúcido (Glassmorphism). Ajuste desfoque de fundo, opacidade e bordas.",
    h1Heading: "Gerador de Efeito Glassmorphism CSS Online",
    shortIntro: "Adote a estética moderna de vidro fosco em seus componentes com ajustes de transparência e desfoque em tempo real.",
    features: ["Controle de backdrop-filter blur e saturação em tempo real", "Ajuste de opacidade de fundo e realce de bordas", "Planos de fundo de teste variados (gradientes, imagens, padrões)", "Código compatível com todos os navegadores modernos"],
    howToUseSteps: ["Escolha uma imagem ou cor de fundo para o teste", "Ajuste o nível de desfoque (blur) e a transparência da cor", "Configure a espessura e a luminosidade da borda", "Copie o código CSS com a regra backdrop-filter"]
  },
  "neumorphism-generator": {
    name: "Gerador de Efeito Neumorphism (Soft UI) CSS",
    description: "Projete componentes no estilo neumórfico suave com relevo ou rebaixo através de sombras duplas calculadas.",
    seoTitle: "Gerador Neumorphism CSS Online - Soft UI Shadow Generator",
    metaDescription: "Crie botões e cartões no estilo Neumorphism (Soft UI). Controle sombras claras e escuras, relevo e curvas com CSS.",
    h1Heading: "Gerador de Efeito Neumorphism (Soft UI) CSS Online",
    shortIntro: "Crie interfaces suaves com efeito de relevo táctil a partir de um cálculo automático de sombras e luzes sobre a cor base.",
    features: ["Cálculo automático de tons de sombra claro e escuro a partir da cor base", "Quatro tipos de superfície: Plano, Côncavo, Convexo e Embutido (Inset)", "Ajuste fino de elevação, desfoque e raio de arredondamento", "Código CSS puro pronto para aplicação em sua UI"],
    howToUseSteps: ["Defina a cor base do componente e do fundo", "Selecione o formato da superfície (plana, convexa, côncava ou rebaixada)", "Ajuste a intensidade, distância e desfoque das sombras", "Copie as regras CSS geradas"]
  },
  "palette-generator": {
    name: "Gerador de Paletas de Cores e Harmonias",
    description: "Gere paletas de cores harmônicas (análogas, complementares, triádicas) com verificação de contraste e códigos HEX/RGB.",
    seoTitle: "Gerador de Paletas de Cores Online - Harmonias de Cor e Contraste",
    metaDescription: "Crie esquemas de cores profissionais para seu design. Gere paletas complementares, análogas e triádicas com facilidade.",
    h1Heading: "Gerador de Paletas de Cores e Harmonias Online",
    shortIntro: "Encontre combinações cromáticas perfeitas para o seu site ou aplicativo com suporte a regras de harmonia de cores.",
    features: ["Regras de harmonia: Análoga, Complementar, Triádica e Monocromática", "Geração aleatória instantânea com bloqueio de cores favoritas", "Verificação de contraste para acessibilidade textual (WCAG)", "Exportação em formatos HEX, RGB, HSL e variáveis CSS"],
    howToUseSteps: ["Pressione a barra de espaço para gerar novas combinações", "Trave as cores desejadas para mantê-las na próxima geração", "Escolha uma regra harmônica específica no menu", "Exporte a paleta como variáveis CSS ou copie os códigos HEX"]
  }
};

// ==========================================
// GERMAN (DE) - BATCH 9.1: CSS & DESIGN GENERATORS
// ==========================================
export const DESIGN_TOOLS_9_1_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "box-shadow-generator": {
    name: "CSS Box-Shadow Generator (Schatten-Generator)",
    description: "Erstellen Sie weiche, mehrschichtige und professionelle CSS-Schatten mit interaktiver Echtzeit-Vorschau und fertigem Code.",
    seoTitle: "CSS Box-Shadow Generator Online Kostenlos - Schatten erstellen",
    metaDescription: "Erstellen Sie moderne mehrschichtige CSS-Schatten (box-shadow). Passen Sie X/Y-Versatz, Weichzeichner, Ausbreitung und Inset an.",
    h1Heading: "Online CSS Box-Shadow Generator (Schatten-Editor)",
    shortIntro: "Gestalten Sie plastische und weiche Schatteneffekte mit mehreren Ebenen für moderne Web-Komponenten.",
    features: ["Unterstützung für mehrere überlagerte Schattenebenen", "Präzise Regler für X/Y-Versatz, Unschärfe (Blur) und Spreizung (Spread)", "Unterstützung für äußere und innere Schatten (Inset)", "Sofortiger Export von CSS- und Tailwind-Code"],
    howToUseSteps: ["Passen Sie die Schieberegler für X- und Y-Position an", "Stellen Sie Weichzeichnung und Ausbreitung ein", "Fügen Sie weitere Schichten für sanfte Tiefenwirkung hinzu", "Kopieren Sie den fertigen CSS-Code mit einem Klick"]
  },
  "gradient-generator": {
    name: "CSS Farbverlauf-Generator (Gradients)",
    description: "Erstellen Sie lineare, radiale und konische CSS-Farbverläufe mit mehreren Farbstopps, Vorlagen und CSS-Export.",
    seoTitle: "CSS Gradient Generator Online - Lineare und Radiale Farbverläufe",
    metaDescription: "Erzeugen Sie lebendige CSS-Farbverläufe für Hintergründe. Steuern Sie Winkel, Farbstopps und Transparenzen visuell.",
    h1Heading: "CSS Farbverlauf- und Gradient-Generator Online",
    shortIntro: "Generieren Sie fließende und ausdrucksstarke Verläufe für Ihre Website mit voller Kontrolle über Richtung und Farbübergänge.",
    features: ["Gradienten-Typen: Linear, Radial und Konisch", "Unbegrenzte Farbstopps mit individueller Deckkraft-Einstellung", "Integrierte Galerie mit beliebten Trend-Farbverläufen", "Export als Standard-CSS und Tailwind-Klassen"],
    howToUseSteps: ["Wählen Sie den Verlaufstyp (linear, radial oder konisch)", "Legen Sie den Winkel und die Farbpositionen fest", "Klicken Sie auf den Verlauf, um neue Stopps hinzuzufügen", "Kopieren Sie die fertige CSS-Hintergrundregel"]
  },
  "border-radius-generator": {
    name: "CSS Border-Radius Generator (Abgerundete Ecken & Formen)",
    description: "Erzeugen Sie organische Formen und komplexe Kurven mit dem visuellen 8-Werte CSS Border-Radius Generator.",
    seoTitle: "CSS Border-Radius Generator Online - Organische Formen & Blobs",
    metaDescription: "Erstellen Sie organische Formen und abgerundete Ecken mit der erweiterten 8-Werte CSS border-radius Eigenschaft.",
    h1Heading: "CSS Border-Radius & Organischer Formen Generator Online",
    shortIntro: "Erstellen Sie Standard-Rundungen oder organische organisch fließende Formen für Avatare und interaktive Karten.",
    features: ["Visuelle Steuerung aller 4 Ecken und elliptischen Achsen (8 Werte)", "Organischer Formen-Modus (Blob Generator)", "Interaktive Vorschau mit Größenanpassung", "Erzeugt sauberen und browserübergreifenden CSS-Code"],
    howToUseSteps: ["Ziehen Sie die Griffe an den Ecken der Box", "Wechseln Sie zwischen symmetrischen Ecken und organischen Blobs", "Sehen Sie die Formänderung in Echtzeit", "Kopieren Sie die berechnete border-radius CSS-Eigenschaft"]
  },
  "flexbox-generator": {
    name: "Interaktiver CSS Flexbox Generator & Playground",
    description: "Bauen und visualisieren Sie CSS Flexbox-Layouts mit Steuerelementen für flex-direction, justify-content, align-items und gap.",
    seoTitle: "Interaktiver CSS Flexbox Generator Online - Visueller Playground",
    metaDescription: "Flexbox-Layouts visuell erstellen und verstehen. Steuern Sie justify-content, align-items, flex-wrap und generieren Sie sauberen Code.",
    h1Heading: "Interaktiver CSS Flexbox Generator & Playground",
    shortIntro: "Entwerfen Sie flexible und responsive Web-Layouts mühelos durch direkte visuelle Anpassung aller Flexbox-Eigenschaften.",
    features: ["Visuelle Regler für justify-content, align-items, flex-direction und gap", "Flexibles Hinzufügen und Entfernen von Kind-Elementen", "Individuelle Konfiguration von flex-grow, flex-shrink und flex-basis", "Gleichzeitige Generierung von CSS- und Tailwind-Code"],
    howToUseSteps: ["Konfigurieren Sie die Eigenschaften des übergeordneten Flex-Containers", "Fügen Sie Kind-Elemente hinzu oder passen Sie diese an", "Testen Sie das responsive Verhalten auf der Arbeitsfläche", "Kopieren Sie das fertige CSS für Ihr Stylesheet"]
  },
  "css-grid-generator": {
    name: "CSS Grid Layout Generator",
    description: "Erstellen Sie interaktive CSS Grid-Raster durch visuelle Definition von Zeilen, Spalten, Abständen (gap) und Grid-Areas.",
    seoTitle: "CSS Grid Layout Generator Online - Visueller Raster-Editor",
    metaDescription: "Moderne Layouts mit CSS Grid visuell entwerfen. Spalten, Zeilen in fr/px/%, Abstände einstellen und HTML/CSS generieren.",
    h1Heading: "Online CSS Grid Layout Generator (Raster-Editor)",
    shortIntro: "Erstellen Sie komplexe Raster-Layouts unkompliziert und schnell über eine übersichtliche grafische Oberfläche.",
    features: ["Definition von Spalten und Zeilen mit fr, px, % und auto Einheiten", "Visuelle Steuerung von horizontalen und vertikalen Abständen (gap)", "Bereichsauswahl per Drag & Drop für benannte Grid-Areas", "Kompletter Export von sauberem HTML- und CSS-Code"],
    howToUseSteps: ["Legen Sie die gewünschte Anzahl an Spalten und Zeilen fest", "Passen Sie die Größen der einzelnen Tracks und Abstände an", "Ziehen Sie über Zellen, um benannte Bereiche zu verbinden", "Kopieren Sie den erzeugten HTML- und CSS-Code"]
  },
  "glassmorphism-generator": {
    name: "CSS Glassmorphism Generator (Milchglas-Effekt)",
    description: "Gestalten Sie transparente Milchglas-Karten mit backdrop-filter, dezenten Rändern und weichen Unschärfe-Schatten.",
    seoTitle: "CSS Glassmorphism Generator Online - Milchglas-Effekt erstellen",
    metaDescription: "Erstellen Sie moderne Glaseffekte (Glassmorphism). Hintergrund-Unschärfe (Blur), Transparenz, Ränder und Reflexionen anpassen.",
    h1Heading: "Online CSS Glassmorphism Generator (Frosted Glass)",
    shortIntro: "Verleihen Sie Ihren Benutzeroberflächen den modernen Frosted-Glass-Look mit präzisen Weichzeichnungs- und Transparenzreglern.",
    features: ["Echtzeit-Anpassung von backdrop-filter Blur und Sättigung", "Feinsteuerung von Hintergrund-Deckkraft und Rand-Glanz", "Verschiedene Test-Hintergründe (Farbverläufe, Fotos, Muster)", "Kompatibler CSS-Code für alle modernen Browser"],
    howToUseSteps: ["Wählen Sie einen Hintergrund zur Prüfung der Transparenz", "Stellen Sie Weichzeichnung (Blur) und Farbdeckkraft ein", "Passen Sie Rahmenbreite und Glanzlicht an", "Kopieren Sie den CSS-Code inklusive backdrop-filter"]
  },
  "neumorphism-generator": {
    name: "CSS Neumorphism Generator (Soft UI Schatten)",
    description: "Entwerfen Sie weiche Neumorphism-Komponenten mit erhabenem oder vertieftem Effekt durch doppelte Licht- und Schattensetzung.",
    seoTitle: "CSS Neumorphism Generator Online - Soft UI Schatten-Editor",
    metaDescription: "Gestalten Sie Buttons und Cards im Neumorphism (Soft UI) Look. Helle und dunkle Schatten, Rundungen und Wölbungen mit CSS erzeugen.",
    h1Heading: "Online CSS Neumorphism (Soft UI) Generator",
    shortIntro: "Gestalten Sie haptisch wirkende Benutzeroberflächen mit exakt aus der Basisfarbe berechneten Licht- und Schattenkanten.",
    features: ["Automatische Berechnung von Licht- und Schattenfarben aus der Basisfarbe", "Vier Oberflächen-Formen: Flach, Konvex, Konkav und Eingeprägt (Inset)", "Präzise Einstellung von Abstand, Unschärfe und Eckenradius", "Reiner CSS-Code direkt einsatzbereit"],
    howToUseSteps: ["Wählen Sie die Basisfarbe für Hintergrund und Element", "Bestimmen Sie die Oberflächenform (flach, konvex, konkav, vertieft)", "Passen Sie Schattenabstand, Unschärfe und Eckenabrundung an", "Kopieren Sie die generierten CSS-Stile"]
  },
  "palette-generator": {
    name: "Farbpaletten- und Farbharmonien-Generator",
    description: "Generieren Sie harmonische Farbpaletten (analog, komplementär, triadisch) mit Kontrastprüfung und HEX/RGB-Werten.",
    seoTitle: "Farbpaletten Generator Online - Farbharmonien & Kontrastprüfung",
    metaDescription: "Erstellen Sie professionelle Farbkombinationen. Generieren Sie komplementäre, analoge und triadische Paletten mit Farbcodes.",
    h1Heading: "Online Farbpaletten & Farbharmonien Generator",
    shortIntro: "Finden Sie die perfekte Farbbalance für Ihr Webprojekt anhand klassischer Farbharmonie-Regeln mit schnellem Farbcode-Export.",
    features: ["Farbharmonien: Analog, Komplementär, Triadisch, Monochrom", "Sofortige Zufallsgenerierung mit Sperrfunktion für Lieblingsfarben", "Eingebaute Kontrastprüfung für barrierefreie Texte (WCAG)", "Export in HEX, RGB, HSL und CSS-Custom-Properties"],
    howToUseSteps: ["Drücken Sie die Leertaste für neue Farbkombinationen", "Sperren Sie gewünschte Farben per Klick auf das Schloss-Symbol", "Wählen Sie eine bestimmte Harmonieregel aus dem Menü", "Exportieren Sie die Palette als CSS-Variablen oder HEX-Werte"]
  }
};

// ==========================================
// FRENCH (FR) - BATCH 9.1: CSS & DESIGN GENERATORS
// ==========================================
export const DESIGN_TOOLS_9_1_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "box-shadow-generator": {
    name: "Générateur d'Ombres CSS (Box Shadow)",
    description: "Créez des ombres CSS douces, multicouches et professionnelles avec prévisualisation interactive et code prêt à l'emploi.",
    seoTitle: "Générateur d'Ombres CSS en Ligne Gratuit - Box Shadow Generator",
    metaDescription: "Concevez des ombres CSS esthétiques multicouches. Ajustez décalage X/Y, flou, étalement, couleur et ombres internes (inset).",
    h1Heading: "Générateur d'Ombres CSS en Ligne (Box Shadow)",
    shortIntro: "Concevez des ombres modernes à plusieurs niveaux de profondeur avec prévisualisation en temps réel pour vos composants web.",
    features: ["Contrôle de plusieurs couches d'ombres superposées", "Ajustement précis du décalage X/Y, du flou (blur) et de la diffusion", "Support des ombres portées et des ombres intérieures (inset)", "Export direct en code CSS standard et classes Tailwind"],
    howToUseSteps: ["Ajustez les curseurs de position X et Y", "Configurez le flou et le rayon d'étalement de l'ombre", "Ajoutez des couches pour un effet de profondeur subtil", "Copiez le code CSS généré en un clic"]
  },
  "gradient-generator": {
    name: "Générateur de Dégradés CSS (Gradients)",
    description: "Créez des dégradés linéaires, radiaux et coniques avec plusieurs points de couleur, palettes tendance et export CSS.",
    seoTitle: "Générateur de Dégradés CSS en Ligne - Dégradés Linéaires et Radiaux",
    metaDescription: "Créez de superbes arrière-plans en dégradé CSS. Ajustez les angles, les couleurs et la transparence avec prévisualisation directe.",
    h1Heading: "Générateur de Dégradés et Gradients CSS en Ligne",
    shortIntro: "Générez des arrière-plans en dégradé fluides et percutants avec un contrôle total sur l'angle et les points de transition.",
    features: ["Types de dégradés : Linéaire, Radial et Conique", "Nombre illimité de points d'arrêt de couleur avec gestion de l'opacité", "Bibliothèque intégrée de palettes de couleurs tendances", "Exportation en code CSS propre et classes Tailwind"],
    howToUseSteps: ["Sélectionnez le type de dégradé désiré", "Définissez l'angle de direction et la position des couleurs", "Cliquez sur la barre pour ajouter de nouveaux points de couleur", "Copiez la règle CSS d'arrière-plan générée"]
  },
  "border-radius-generator": {
    name: "Générateur de Border Radius CSS (Bords Arrondis & Formes)",
    description: "Générez des formes organiques et des arrondis complexes grâce au générateur visuel de border-radius à 8 valeurs CSS.",
    seoTitle: "Générateur de Border Radius CSS en Ligne - Formes Organiques & Blobs",
    metaDescription: "Créez des formes fluides et des coins arrondis sophistiqués avec la propriété CSS border-radius à 8 valeurs.",
    h1Heading: "Générateur de Border Radius et Formes Organiques CSS",
    shortIntro: "Concevez des arrondis classiques ou des formes organiques fluides pour dynamiser vos cartes et photos de profil.",
    features: ["Contrôle visuel des 4 coins et des axes elliptiques (8 valeurs)", "Mode générateur de formes organiques (blob maker)", "Prévisualisation interactive redimensionnable", "Génération de code CSS optimisé et compatible"],
    howToUseSteps: ["Faites glisser les poignées aux coins de l'élément", "Basculez entre coins réguliers et formes organiques complexes", "Observez la transformation de la forme en direct", "Copiez la propriété CSS border-radius calculée"]
  },
  "flexbox-generator": {
    name: "Générateur Interactif CSS Flexbox",
    description: "Construisez et visualisez des mises en page CSS Flexbox avec des contrôles pour flex-direction, justify-content et align-items.",
    seoTitle: "Générateur CSS Flexbox Interactif en Ligne - Playground Visuel",
    metaDescription: "Apprenez et concevez des mises en page Flexbox visuellement. Contrôlez justify-content, align-items, flex-wrap et exportez en CSS.",
    h1Heading: "Générateur et Playground CSS Flexbox Interactif",
    shortIntro: "Structurez des mises en page réactives et flexibles en ajustant visuellement les propriétés du conteneur et des éléments enfants.",
    features: ["Contrôles visuels pour justify-content, align-items, flex-direction et gap", "Ajout et suppression dynamiques d'éléments enfants", "Configuration personnalisée de flex-grow, flex-shrink et flex-basis", "Génération simultanée de code CSS et Tailwind"],
    howToUseSteps: ["Configurez les propriétés du conteneur flex parent", "Ajoutez ou modifiez les éléments enfants dans la grille", "Testez la réactivité dans la zone de prévisualisation", "Copiez le code CSS pour votre feuille de style"]
  },
  "css-grid-generator": {
    name: "Générateur de CSS Grid Layout",
    description: "Créez des grilles CSS Grid interactives en définissant visuellement les colonnes, lignes, espacements (gap) et zones.",
    seoTitle: "Générateur CSS Grid Layout en Ligne - Éditeur Visuel de Grilles",
    metaDescription: "Concevez des grilles CSS Grid modernes de manière visuelle. Ajustez colonnes fr/px/%, lignes, gap et exportez HTML/CSS.",
    h1Heading: "Générateur de Grilles CSS Grid Layout en Ligne",
    shortIntro: "Dessinez et configurez des grilles CSS complexes en toute simplicité grâce à une interface graphique intuitive.",
    features: ["Configuration des colonnes et lignes en unités fr, px, % et auto", "Ajustement visuel de l'espacement inter-cellules (gap)", "Sélection par glisser-déposer pour créer des zones de grille (grid areas)", "Export complet du code HTML et CSS associé"],
    howToUseSteps: ["Définissez le nombre de colonnes et de rangées souhaité", "Ajustez les dimensions de chaque piste et l'espacement gap", "Sélectionnez plusieurs cellules pour créer des zones fusionnées", "Copiez le code HTML et CSS généré"]
  },
  "glassmorphism-generator": {
    name: "Générateur d'Effet Glassmorphism CSS (Verre Dépoli)",
    description: "Créez des cartes translucides avec effet de verre dépoli à l'aide de backdrop-filter, bordures fines et reflets doux.",
    seoTitle: "Générateur de Glassmorphism CSS en Ligne - Effet Verre Dépoli",
    metaDescription: "Créez des composants avec effet de verre dépoli (Glassmorphism). Ajustez flou d'arrière-plan, transparence, bordures et reflets.",
    h1Heading: "Générateur d'Effet Glassmorphism CSS en Ligne",
    shortIntro: "Adoptez le style moderne de verre dépoli pour vos interfaces avec un réglage fin du flou et de la transparence.",
    features: ["Ajustement en temps réel du flou backdrop-filter et de la saturation", "Contrôle de l'opacité du fond et de la brillance des bordures", "Arrière-plans de test variés (dégradés vifs, photos, motifs)", "Code CSS compatible avec l'ensemble des navigateurs modernes"],
    howToUseSteps: ["Choisissez une image ou couleur de fond pour tester la transparence", "Ajustez le niveau de flou (blur) et l'opacité de la couleur", "Configurez l'épaisseur et la luminosité de la bordure", "Copiez le code CSS contenant la règle backdrop-filter"]
  },
  "neumorphism-generator": {
    name: "Générateur d'Effet Neumorphism (Soft UI) CSS",
    description: "Concevez des composants au style neumorphique avec effet bombé ou creusé grâce à un calcul d'ombres douces doubles.",
    seoTitle: "Générateur Neumorphism CSS en Ligne - Soft UI Shadow Generator",
    metaDescription: "Créez des boutons et cartes au style Neumorphism (Soft UI). Ajustez ombres claires et sombres, relief et courbes en CSS.",
    h1Heading: "Générateur d'Effet Neumorphism (Soft UI) CSS en Ligne",
    shortIntro: "Créez des interfaces tactiles et douces avec des jeux d'ombres et de lumières parfaitement harmonisés sur votre couleur de base.",
    features: ["Calcul automatique des teintes d'ombre claire et sombre d'après la couleur", "Quatre types de relief : Plat, Convexe, Concave et Encastré (Inset)", "Réglage précis de la distance, du flou et du rayon des coins", "Code CSS pur prêt à être injecté dans votre projet"],
    howToUseSteps: ["Choisissez la couleur de base de votre fond et du composant", "Sélectionnez le type de surface (plate, convexe, concave ou creusée)", "Ajustez la distance, la diffusion et l'arrondi des ombres", "Copiez les styles CSS générés"]
  },
  "palette-generator": {
    name: "Générateur de Palettes de Couleurs et Harmonies",
    description: "Générez des palettes de couleurs harmonieuses (analogues, complémentaires, triadiques) avec test de contraste et codes HEX/RGB.",
    seoTitle: "Générateur de Palettes de Couleurs en Ligne - Harmonies & Contraste",
    metaDescription: "Créez des combinaisons de couleurs professionnelles. Générez des palettes complémentaires, analogues et triadiques facilement.",
    h1Heading: "Générateur de Palettes de Couleurs et Harmonies en Ligne",
    shortIntro: "Trouvez l'association de couleurs idéale pour vos projets web selon les règles d'harmonie chromatique avec export rapide.",
    features: ["Harmonies chromatiques : Analogue, Complémentaire, Triadique, Monochrome", "Génération aléatoire instantanée avec verrouillage de vos couleurs favorites", "Vérification du contraste pour l'accessibilité textuelle (WCAG)", "Export en formats HEX, RGB, HSL et variables personnalisées CSS"],
    howToUseSteps: ["Appuyez sur la barre d'espace pour générer de nouvelles combinaisons", "Verrouillez les couleurs qui vous plaisent pour les conserver", "Sélectionnez une règle d'harmonie spécifique dans le menu", "Exportez la palette sous forme de variables CSS ou de valeurs HEX"]
  }
};
