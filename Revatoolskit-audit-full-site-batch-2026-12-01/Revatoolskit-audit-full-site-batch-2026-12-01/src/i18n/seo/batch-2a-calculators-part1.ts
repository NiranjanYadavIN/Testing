import { LocalizedToolMeta } from "./pilot-translations";

// ============================================================================
// BATCH 2A - CALCULATORS & FINANCIAL TOOLS (PART 1: ES, PT, DE, FR)
// ============================================================================

export const BATCH_2A_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "adsterra-cpm-calculator": {
    name: "Calculadora de CPM de Adsterra",
    description: "Calcula y proyecta tus ganancias publicitarias, eCPM e ingresos estimados en Adsterra para Popunders, Social Bar, Banners y enlaces directos.",
    seoTitle: "Calculadora de CPM de Adsterra Online - Estimar Ganancias eCPM",
    metaDescription: "Calcula tus ingresos en Adsterra con precisión. Proyecta eCPM, impresiones y ganancias diarias, mensuales y anuales para todos los formatos de anuncios.",
    h1Heading: "Calculadora de CPM y Ganancias de Adsterra",
    shortIntro: "Proyecta los ingresos publicitarios de tu tráfico web en Adsterra según impresiones, eCPM y formatos de monetización.",
    features: [
      "Soporte para Popunder, Social Bar, Banners nativos y Direct Links",
      "Proyección de ganancias diarias, semanales, mensuales y anuales",
      "Cálculo inverso de eCPM según ingresos reales obtenidos",
      "Simulador de niveles de tráfico geográfico (Tier 1, Tier 2, Tier 3)"
    ],
    howToUseSteps: [
      "Introduce el número de impresiones o visitas estimadas.",
      "Ingresa el valor de eCPM promedio para tu tráfico.",
      "Revisa la tabla de ingresos proyectados en tiempo real."
    ],
    benefits: [
      "Optimiza la distribución de espacios publicitarios en tu sitio web",
      "Compara el rendimiento de Adsterra frente a otras redes publicitarias",
      "Planifica presupuestos y metas de tráfico con datos claros"
    ],
    useCases: [
      "Editores web que planifican la monetización de un nuevo portal",
      "Afiliados y creadores de contenido que evalúan redes publicitarias alternativas",
      "Administradores de sitios que auditan discrepancias de eCPM"
    ],
    faqs: [
      {
        question: "¿Qué es el eCPM en Adsterra?",
        answer: "El eCPM (costo efectivo por cada mil impresiones) indica cuánto ganas por cada 1.000 impresiones servidas a tus visitantes."
      }
    ]
  },
  "arpdau-calculator": {
    name: "Calculadora de ARPDAU",
    description: "Calcula el ingreso promedio por usuario activo diario (ARPDAU) para juegos y aplicaciones móviles combinando publicidad y compras in-app.",
    seoTitle: "Calculadora de ARPDAU Online - Ingreso Promedio por Usuario Activo",
    metaDescription: "Calcula el ARPDAU de tu juego o app móvil. Mide la monetización diaria combinando ingresos de anuncios (IAA) y microtransacciones (IAP).",
    h1Heading: "Calculadora de ARPDAU para Apps y Juegos",
    shortIntro: "Mide con exactitud la eficiencia de monetización por usuario activo diario en tus aplicaciones y videojuegos.",
    features: [
      "Cálculo conjunto de ingresos por publicidad (IAA) y compras integradas (IAP)",
      "Métricas clave para analítica de videojuegos móviles y suscripciones",
      "Simulación de impacto ante aumentos de retención y DAU",
      "Desglose de ingresos por cohortes y segmentos de usuarios"
    ],
    howToUseSteps: [
      "Introduce el total de usuarios activos diarios (DAU).",
      "Ingresa los ingresos diarios por anuncios y por compras integradas.",
      "Obtén el ARPDAU exacto y proyecciones mensuales automáticas."
    ],
    benefits: [
      "Compara el desempeño con los estándares de la industria móvil",
      "Evalúa el retorno de inversión en adquisición de usuarios (UA)",
      "Detecta debilidades en la estrategia de monetización del producto"
    ],
    useCases: [
      "Desarrolladores de videojuegos móviles analizando la economía del juego",
      "Equipos de Growth y User Acquisition calculando LTV y ROAS",
      "Startups tecnológicas preparando métricas para inversores"
    ],
    faqs: [
      {
        question: "¿Cuál es un buen ARPDAU en juegos móviles?",
        answer: "Depende del género: juegos casuales suelen rondar entre $0.02 y $0.10, mientras que juegos de estrategia o RPG pueden superar los $0.50 o más."
      }
    ]
  },
  "date-difference-calculator": {
    name: "Calculadora de Diferencia de Fechas",
    description: "Calcula los días, semanas, meses y años transcurridos entre dos fechas del calendario con opción de incluir o excluir fines de semana.",
    seoTitle: "Calculadora de Diferencia entre Fechas - Días, Meses y Años",
    metaDescription: "Calcula con precisión el tiempo exacto entre dos fechas. Conoce los días totales, días hábiles, semanas y meses transcurridos al instante.",
    h1Heading: "Calculadora de Diferencia entre Fechas",
    shortIntro: "Calcula la cantidad exacta de días, meses y años entre cualquier par de fechas con soporte para días laborales.",
    features: [
      "Desglose exacto en años, meses, semanas, días y horas",
      "Filtro opcional para contar únicamente días hábiles laborales",
      "Cálculo directo con selección visual en calendario interactivo",
      "Soporte completo para años bisiestos y zonas horarias"
    ],
    howToUseSteps: [
      "Selecciona la fecha de inicio en el calendario.",
      "Elige la fecha de finalización o destino.",
      "Visualiza el intervalo exacto calculado al instante."
    ],
    benefits: [
      "Planifica plazos de proyectos y contratos con total exactitud",
      "Calcula tiempos de servicio, vacaciones o cuentas regresivas",
      "Herramienta rápida sin necesidad de hojas de cálculo complejas"
    ],
    useCases: [
      "Cálculo de antigüedad laboral y liquidaciones de nómina",
      "Control de plazos judiciales o administrativos con días hábiles",
      "Cuenta regresiva para eventos personales o bodas"
    ],
    faqs: [
      {
        question: "¿Tiene en cuenta los años bisiestos?",
        answer: "Sí, el algoritmo calcula los días basándose en el estándar UTC gregoriano, considerando con exactitud años bisiestos y días por mes."
      }
    ]
  },
  "emi-calculator": {
    name: "Calculadora de Cuotas EMI",
    description: "Calcula la cuota mensual fija (EMI), intereses totales y tabla de amortización para préstamos hipotecarios, automotrices y personales.",
    seoTitle: "Calculadora de EMI Online - Cuota Mensual y Amortización",
    metaDescription: "Calcula la cuota mensual de tu préstamo con la calculadora de EMI. Obtén el desglose detallado de capital, intereses totales y calendario de pagos.",
    h1Heading: "Calculadora de Cuotas de Préstamo (EMI)",
    shortIntro: "Planifica tus finanzas calculando la cuota mensual de tu préstamo hipotecario, vehicular o personal de forma rápida y transparente.",
    features: [
      "Cálculo instantáneo de la cuota mensual según tasa y plazo",
      "Tabla de amortización progresiva mes a mes",
      "Desglose gráfico entre capital amortizado e interés financiero",
      "Comparador de cuotas modificando plazos de amortización"
    ],
    howToUseSteps: [
      "Ingresa el monto total solicitado del préstamo.",
      "Indica la tasa de interés anual aplicada por la entidad.",
      "Selecciona el plazo en meses o años para ver tu cuota calculada."
    ],
    benefits: [
      "Evita sorpresas y evalúa tu capacidad de endeudamiento",
      "Compara ofertas bancarias antes de firmar cualquier crédito",
      "Visualiza claramente cuánto pagarás en intereses durante la vida del crédito"
    ],
    useCases: [
      "Compradores de vivienda evaluando hipotecas a 15, 20 o 30 años",
      "Adquisición de vehículos nuevos o de ocasión con financiamiento",
      "Consolidación de deudas mediante préstamos personales"
    ],
    faqs: [
      {
        question: "¿Qué es la fórmula de EMI?",
        answer: "La cuota EMI se calcula mediante la fórmula matemática: EMI = [P x R x (1+R)^N] / [(1+R)^N - 1], donde P es el capital, R la tasa periódica y N el número de cuotas."
      }
    ]
  },
  "etsy-fee-calculator": {
    name: "Calculadora de Tarifas y Beneficios de Etsy",
    description: "Calcula con precisión las tarifas de publicación, comisión por transacción, procesamiento de pagos y margen de beneficio neto en Etsy.",
    seoTitle: "Calculadora de Tarifas de Etsy Online - Beneficio Neto de Ventas",
    metaDescription: "Calcula las comisiones de Etsy y tu ganancia neta. Incluye tarifas de listado, transacción, procesamiento de pagos y publicidad externa.",
    h1Heading: "Calculadora de Comisiones y Beneficio Neto en Etsy",
    shortIntro: "Calcula exactamente cuánto ganarás por cada venta en Etsy después de deducir todas las comisiones de la plataforma y costos de envío.",
    features: [
      "Desglose de tarifa de publicación ($0.20), transacción (6.5%) y procesamiento",
      "Cálculo opcional de comisiones por anuncios externos (Offsite Ads)",
      "Cálculo del margen de beneficio neto y precio de equilibrio (break-even)",
      "Soporte para costos de envío, materiales e impuestos"
    ],
    howToUseSteps: [
      "Introduce el precio de venta del artículo y costo de envío cobrado al comprador.",
      "Ingresa tus costos de producción (materiales y envío real).",
      "Revisa las deducciones de Etsy y tu beneficio neto final por artículo."
    ],
    benefits: [
      "Fija precios rentables que garanticen ganancias reales en cada producto",
      "Descubre el impacto real de las tarifas publicitarias en tus márgenes",
      "Evita vender productos por debajo de su punto de rentabilidad"
    ],
    useCases: [
      "Artesanos y creadores que abren su primera tienda en Etsy",
      "Vendedores consolidados que revisan su catálogo de precios",
      "Tiendas de suministros de manualidades o productos digitales en Etsy"
    ],
    faqs: [
      {
        question: "¿Cuáles son las comisiones fijas de Etsy?",
        answer: "Etsy cobra $0.20 USD por publicar cada producto, 6.5% de comisión por transacción sobre el total de la venta y una comisión de procesamiento de pago dependiente del país."
      }
    ]
  },
  "firebase-pricing-calculator": {
    name: "Calculadora de Precios de Firebase",
    description: "Estima los costos mensuales de Google Firebase en el plan Blaze: lecturas y escrituras de Cloud Firestore, Storage, Auth y Cloud Functions.",
    seoTitle: "Calculadora de Costes de Firebase Online - Plan Blaze y Firestore",
    metaDescription: "Estima tu factura mensual de Firebase. Modela costos de Cloud Firestore, Cloud Functions, Authentication y Cloud Storage con los límites gratuitos aplicados.",
    h1Heading: "Calculadora de Precios y Factura de Firebase",
    shortIntro: "Proyecta los costos de infraestructura en Google Firebase para el plan Blaze teniendo en cuenta las cuotas gratuitas mensuales.",
    features: [
      "Simulación de operaciones de Cloud Firestore (lecturas, escrituras y borrados)",
      "Cálculo de ancho de banda y gigabytes de almacenamiento en Cloud Storage",
      "Costos de invocaciones y tiempo de CPU en Cloud Functions",
      "Deducción automática de los límites de la capa gratuita mensual"
    ],
    howToUseSteps: [
      "Introduce el volumen mensual estimado de lecturas y escrituras de Firestore.",
      "Añade los requisitos de almacenamiento y transferencia de datos.",
      "Consulta el desglose estimado de costes mensuales para el plan Blaze."
    ],
    benefits: [
      "Prevé sobrecostes inesperados antes de lanzar tu aplicación a producción",
      "Evalúa si el modelo de datos es económicamente sostenible a gran escala",
      "Compara Firebase con arquitecturas alternativas de bases de datos"
    ],
    useCases: [
      "Desarrolladores independientes presupuestando el lanzamiento de su SaaS o MVP",
      "Empresas escalando aplicaciones móviles con millones de lecturas diarias",
      "Arquitectos de software auditando el consumo de recursos en Google Cloud"
    ],
    faqs: [
      {
        question: "¿El plan Blaze incluye la capa gratuita de Firebase?",
        answer: "Sí, el plan Blaze de pago por uso sigue disfrutando de las cuotas gratuitas de Spark cada mes antes de empezar a facturar."
      }
    ]
  },
  "gst-calculator": {
    name: "Calculadora de GST / IVA",
    description: "Calcula el impuesto sobre bienes y servicios (GST / IVA) agregándolo al precio neto o extrayéndolo del precio total bruto al instante.",
    seoTitle: "Calculadora de GST Online - Calcular o Desglosar Impuesto",
    metaDescription: "Calcula el GST / IVA de cualquier importe. Agrega o resta porcentajes de impuestos (5%, 12%, 18%, 28%) con desglose inmediato de base e impuesto.",
    h1Heading: "Calculadora de GST e Impuestos sobre Ventas",
    shortIntro: "Añade o extrae el impuesto sobre el valor añadido o GST de cualquier importe con tasas estándar o porcentajes personalizados.",
    features: [
      "Modo doble: Añadir GST (precio neto a bruto) o Excluir GST (precio bruto a neto)",
      "Tasas impositivas preconfiguradas y porcentaje totalmente personalizable",
      "Desglose instantáneo de importe base, monto de impuesto y total final",
      "Cálculo bidireccional rápido y sin redondeos erróneos"
    ],
    howToUseSteps: [
      "Introduce la cantidad monetaria inicial.",
      "Selecciona la tasa de impuesto aplicable (ej. 18% o personalizada).",
      "Elige si deseas sumar el impuesto o desglosarlo del total."
    ],
    benefits: [
      "Agiliza la facturación y presupuestos para clientes y proveedores",
      "Conoce con exactitud el valor real del producto sin impuestos",
      "Evita discrepancias en declaraciones fiscales y registros contables"
    ],
    useCases: [
      "Comerciantes y autónomos confeccionando facturas de venta",
      "Consumidores verificando el desglose fiscal en recibos de compra",
      "Contables conciliando compras empresariales e impuestos deducibles"
    ],
    faqs: [
      {
        question: "¿Cómo se calcula el importe sin GST a partir del precio final?",
        answer: "Para extraer el GST, se divide el precio total entre (1 + porcentaje/100). Por ejemplo, a una tasa del 18%, se divide el total entre 1.18."
      }
    ]
  },
  "margin-markup-calculator": {
    name: "Calculadora de Margen y Margen de Beneficio (Markup)",
    description: "Calcula el margen de beneficio neto, porcentaje de markup, precio de venta óptimo y ganancia bruta a partir del costo del producto.",
    seoTitle: "Calculadora de Margen y Markup Online - Fijación de Precios",
    metaDescription: "Calcula fácilmente margen comercial y markup. Descubre la diferencia entre margen de beneficio y sobreprecio para fijar precios rentables.",
    h1Heading: "Calculadora de Margen Comercial y Markup",
    shortIntro: "Establece precios de venta óptimos y domina la relación matemática entre el costo, el margen porcentual y el markup.",
    features: [
      "Cálculo bidireccional: obtén margen a partir de markup o viceversa",
      "Determinación automática del precio de venta según el margen deseado",
      "Desglose de beneficio bruto en valor monetario y porcentual",
      "Fórmulas financieras explicadas para evitar confusiones de fijación de precios"
    ],
    howToUseSteps: [
      "Introduce el costo de adquisición o fabricación de tu producto.",
      "Ingresa el precio de venta actual o el porcentaje de margen que deseas ganar.",
      "Visualiza el precio final sugerido, el markup y la ganancia neta."
    ],
    benefits: [
      "Evita el error común de confundir un margen del 50% con un markup del 50%",
      "Garantiza que cada venta cubra los costos operativos y genere ganancias",
      "Facilita negociaciones comerciales y creación de catálogos mayoristas"
    ],
    useCases: [
      "Empresas minoristas y mayoristas fijando precios de catálogo",
      "Emprendedores de comercio electrónico ajustando listas de precios",
      "Analistas financieros auditando la rentabilidad por línea de producto"
    ],
    faqs: [
      {
        question: "¿Cuál es la diferencia exacta entre margen y markup?",
        answer: "El margen mide la ganancia en relación al precio de venta final (Beneficio / Venta), mientras que el markup mide el sobreprecio respecto al costo (Beneficio / Costo)."
      }
    ]
  },
  "monetag-cpm-calculator": {
    name: "Calculadora de CPM de Monetag",
    description: "Calcula y proyecta los ingresos publicitarios en Monetag para Popunders, Push Notifications, In-Page Push y Smartlinks.",
    seoTitle: "Calculadora de CPM de Monetag Online - Estimar Ingresos",
    metaDescription: "Estima tus ganancias en Monetag con exactitud. Calcula eCPM, volumen de tráfico e ingresos proyectados para tus sitios web.",
    h1Heading: "Calculadora de CPM y Ganancias de Monetag",
    shortIntro: "Proyecta los rendimientos de monetización en Monetag evaluando diferentes formatos y volúmenes de tráfico web.",
    features: [
      "Modelado de Popunders (OnClick), Notificaciones Push y Smartlinks",
      "Proyección de ingresos diarios, mensuales y anuales",
      "Soporte para múltiples fuentes de tráfico y distribución geográfica",
      "Cálculo de eCPM efectivo y ganancias por mil visitantes"
    ],
    howToUseSteps: [
      "Ingresa el número de visitas o impresiones diarias de tu sitio web.",
      "Introduce la tasa media de CPM esperada.",
      "Consulta los ingresos potenciales desglosados en tiempo real."
    ],
    benefits: [
      "Planifica estrategias de monetización complementarias para tu web",
      "Evalúa si el tráfico de tu nicho es rentable en Monetag",
      "Compara los resultados entre distintos formatos publicitarios"
    ],
    useCases: [
      "Webmasters optimizando blogs o portales de entretenimiento",
      "Compradores de medios (Media Buyers) calculando el margen de arbitraje",
      "Desarrolladores de extensiones o páginas web buscando alternativas a AdSense"
    ],
    faqs: [
      {
        question: "¿Qué formatos pagan mejor en Monetag?",
        answer: "Generalmente los Popunders (OnClick) y Smartlinks ofrecen los eCPMs más altos, especialmente con tráfico Tier 1 procedente de Estados Unidos o Europa."
      }
    ]
  },
  "monetization-calculator": {
    name: "Calculadora de Monetización y Negocios Online",
    description: "Simula y proyecta los ingresos totales de tu proyecto digital combinando publicidad web, suscripciones recurrentes (SaaS) y ventas e-commerce.",
    seoTitle: "Calculadora de Monetización Web y Negocios Digitales Online",
    metaDescription: "Modela la monetización completa de tu negocio digital. Proyecta ingresos por publicidad, suscripciones SaaS, comisiones y ventas directas en un solo lugar.",
    h1Heading: "Calculadora de Monetización y Negocios Digitales",
    shortIntro: "Analiza integralmente las múltiples vías de ingresos de tu proyecto web para construir un modelo de negocio sostenible.",
    features: [
      "Múltiples canales: ingresos por tráfico web (RPM/CPM), suscripciones y comercio electrónico",
      "Proyección de ingresos recurrentes mensuales (MRR) y anuales (ARR)",
      "Estimación de costos operativos, comisiones de pago y margen neto",
      "Simulador de crecimiento y conversión de usuarios a clientes"
    ],
    howToUseSteps: [
      "Define tu tráfico mensual y tasas de conversión esperadas.",
      "Ingresa los precios de tus productos, suscripciones o eCPM medio.",
      "Revisa la previsión financiera completa a 12 meses."
    ],
    benefits: [
      "Visualiza el potencial económico real de un proyecto antes de invertir",
      "Identifica cuál de tus canales genera mayor margen de rentabilidad",
      "Presenta pronósticos financieros sólidos para socios e inversores"
    ],
    useCases: [
      "Fundadores de startups planificando modelos freemium o de suscripción",
      "Creadores de contenido diversificando entre cursos, anuncios y patrocinios",
      "Consultores evaluando la viabilidad de nuevos portales comerciales"
    ],
    faqs: [
      {
        question: "¿Cómo proyectar los ingresos de un nuevo sitio web?",
        answer: "Combina una estimación conservadora de tráfico con un RPM publicitario promedio de tu sector ($2 - $10) y la tasa de conversión típica de tus productos (1% - 3%)."
      }
    ]
  },
  "profit-loss-calculator": {
    name: "Calculadora de Ganancias y Pérdidas",
    description: "Calcula el beneficio neto o pérdida neta de cualquier operación comercial, porcentaje de rentabilidad sobre inversión y precio de equilibrio.",
    seoTitle: "Calculadora de Ganancias y Pérdidas Online - Beneficio Neto y ROI",
    metaDescription: "Calcula con precisión las ganancias o pérdidas de tus ventas o inversiones. Obtén el beneficio neto, porcentaje de rentabilidad y margen operativo.",
    h1Heading: "Calculadora de Ganancias y Pérdidas Comerciales",
    shortIntro: "Determina al instante el resultado económico neto de tus operaciones comerciales y mide tu rentabilidad sobre la inversión.",
    features: [
      "Cálculo de ganancia o pérdida absoluta y en porcentaje (%)",
      "Inclusión de costos directos, indirectos, comisiones y fletes",
      "Indicador visual automático de rentabilidad positiva o negativa",
      "Cálculo de retorno sobre la inversión (ROI) comercial"
    ],
    howToUseSteps: [
      "Introduce el costo total o precio de compra de la mercancía.",
      "Ingresa el precio de venta obtenido o proyectado.",
      "Añade cualquier gasto accesorio y obtén el resultado financiero al instante."
    ],
    benefits: [
      "Evita operaciones a pérdida por no contemplar costos ocultos",
      "Evalúa rápidamente la viabilidad de operaciones de compraventa",
      "Herramienta ágil y directa para comerciantes y revendedores"
    ],
    useCases: [
      "Venta minorista y liquidaciones de inventario",
      "Inversores inmobiliarios calculando plusvalías en compraventa de inmuebles",
      "Traders y comerciantes evaluando el rendimiento de partidas de producto"
    ],
    faqs: [
      {
        question: "¿Cuál es la fórmula básica de ganancia y pérdida?",
        answer: "Ganancia/Pérdida = Ingresos por Ventas - (Costo de Adquisición + Gastos Operativos). Si el resultado es positivo, hay ganancia; si es negativo, pérdida."
      }
    ]
  },
  "scientific-calculator": {
    name: "Calculadora Científica Online Pro",
    description: "Calculadora científica completa en el navegador con funciones trigonométricas, logaritmos, potencias, raíces, factoriales y memoria.",
    seoTitle: "Calculadora Científica Online Gratis - Trigonometría y Álgebra",
    metaDescription: "Calculadora científica gratuita y avanzada. Realiza cálculos trigonométricos (sin, cos, tan), logaritmos, exponentes, raíces y álgebra directamente en tu navegador.",
    h1Heading: "Calculadora Científica Online Avanzada",
    shortIntro: "Ejecuta cálculos matemáticos complejos, funciones de ingeniería y operaciones científicas con precisión decimal instantánea.",
    features: [
      "Funciones trigonométricas (seno, coseno, tangente, inversas e hiperbólicas)",
      "Logaritmos naturales (ln) y decimales (log10), potencias y raíces n-ésimas",
      "Modos de ángulo intercambiables en Grados (Deg) y Radianes (Rad)",
      "Historial de operaciones, soporte de paréntesis y memoria clásica (M+, M-, MR)"
    ],
    howToUseSteps: [
      "Escribe o pulsa los números y operadores que deseas calcular.",
      "Aplica las funciones científicas deseadas sobre los operandos.",
      "Presiona el botón igual (=) para obtener el resultado de alta precisión."
    ],
    benefits: [
      "Disponible en cualquier dispositivo sin necesidad de instalar aplicaciones",
      "Ideal para estudiantes, ingenieros y profesionales de ciencias",
      "Manejo seguro sin pérdida de datos durante la sesión"
    ],
    useCases: [
      "Resolución de ejercicios de física, química y matemáticas universitarias",
      "Cálculos de ingeniería civil, eléctrica o mecánica",
      "Operaciones estadísticas y análisis de datos en el aula"
    ],
    faqs: [
      {
        question: "¿Admite el cambio entre grados y radianes?",
        answer: "Sí, puedes alternar entre DEG (grados sexagesimales) y RAD (radianes) con un solo clic según el problema trigonométrico a resolver."
      }
    ]
  },
  "sip-calculator": {
    name: "Calculadora de SIP (Inversión Sistemática)",
    description: "Calcula el crecimiento de tu patrimonio mediante un Plan de Inversión Sistemática (SIP) mensual con interés compuesto a largo plazo.",
    seoTitle: "Calculadora de SIP Online - Crecimiento de Fondos e Inversión",
    metaDescription: "Calcula el retorno futuro de tu inversión mensual SIP. Descubre cuánto crecerán tus ahorros con el poder del interés compuesto a lo largo de los años.",
    h1Heading: "Calculadora de Plan de Inversión Sistemática (SIP)",
    shortIntro: "Descubre el poder del interés compuesto planificando aportaciones periódicas para construir tu patrimonio a medio y largo plazo.",
    features: [
      "Cálculo del valor futuro del patrimonio según aportación mensual y rentabilidad estimada",
      "Desglose visual entre el total de capital invertido y los intereses generados",
      "Proyección para horizontes de 1 a 40 años",
      "Simulación de incremento periódico de aportaciones (Step-Up SIP)"
    ],
    howToUseSteps: [
      "Introduce la cantidad fija que deseas invertir cada mes.",
      "Indica la rentabilidad anual esperada en porcentaje (%).",
      "Elige el plazo de inversión en años para consultar tu capital proyectado."
    ],
    benefits: [
      "Comprueba visualmente la ventaja de comenzar a invertir lo antes posible",
      "Facilita la planificación del fondo de jubilación o metas de ahorro",
      "Motiva el hábito del ahorro sistemático y la disciplina financiera"
    ],
    useCases: [
      "Ahorradores planificando su jubilación mediante fondos indexados o ETFs",
      "Padres creando un fondo universitario para la educación de sus hijos",
      "Inversionistas principiantes aprendiendo el impacto del interés compuesto"
    ],
    faqs: [
      {
        question: "¿Qué es un SIP?",
        answer: "Un SIP (Plan de Inversión Sistemática) consiste en invertir una cantidad fija de dinero a intervalos regulares (usualmente mensuales) en un fondo de inversión o activo financiero."
      }
    ]
  },
  "time-calculator": {
    name: "Calculadora de Tiempo y Horas",
    description: "Suma, resta y calcula intervalos de tiempo, horas de trabajo acumuladas, minutos y segundos con total precisión.",
    seoTitle: "Calculadora de Horas y Tiempo Online - Sumar y Restar Horas",
    metaDescription: "Calcula horas y minutos fácilmente. Suma horas de trabajo, resta tiempos de reloj y calcula duraciones exactas entre marcas temporales al instante.",
    h1Heading: "Calculadora de Tiempo, Horas y Minutos",
    shortIntro: "Suma y resta duraciones de tiempo, calcula horas de trabajo semanales y convierte entre formatos horarios con total comodidad.",
    features: [
      "Suma y resta de horas, minutos y segundos acumulados",
      "Cálculo de tarjeta de horas trabajadas y horas extras para nóminas",
      "Conversión automática a formato decimal de horas (ej. 1h 30m = 1.5 horas)",
      "Cálculo de intervalos transcurridos entre dos marcas horarias de reloj"
    ],
    howToUseSteps: [
      "Introduce las horas, minutos y segundos en los campos correspondientes.",
      "Selecciona la operación deseada (sumar o restar duración).",
      "Visualiza el tiempo total en formato estándar (HH:MM:SS) y en decimal."
    ],
    benefits: [
      "Acelera el registro de partes de trabajo y control horario laboral",
      "Elimina errores habituales al sumar minutos manualmente en base 60",
      "Facilita la facturación de servicios profesionales por horas"
    ],
    useCases: [
      "Trabajadores autónomos y freelancers facturando horas a clientes",
      "Departamentos de recursos humanos calculando horas extras mensuales",
      "Músicos, editores de video y podcasters sumando duraciones de pistas de audio"
    ],
    faqs: [
      {
        question: "¿Cómo se convierte el tiempo en minutos a horas decimales?",
        answer: "Se divide la cantidad de minutos entre 60. Por ejemplo, 45 minutos equivalen a 45 / 60 = 0.75 horas."
      }
    ]
  },
  "unity-cpm-calculator": {
    name: "Calculadora de CPM de Unity Ads",
    description: "Calcula y proyecta las ganancias por publicidad en Unity Ads para videojuegos móviles: anuncios intersticiales, videos recompensados y banners.",
    seoTitle: "Calculadora de CPM de Unity Ads Online - Ingresos de Videojuegos",
    metaDescription: "Calcula los ingresos publicitarios de tu videojuego con Unity Ads. Estima eCPM, impresiones y ganancias diarias y mensuales según tu audiencia de jugadores.",
    h1Heading: "Calculadora de CPM y Ganancias de Unity Ads",
    shortIntro: "Proyecta los ingresos publicitarios de tus juegos móviles en Unity Ads según el volumen de jugadores y los formatos de anuncios integrados.",
    features: [
      "Modelado de videos con recompensa (Rewarded Videos) e intersticiales",
      "Proyección de ingresos diarios, mensuales y anuales por jugador activo",
      "Cálculo inverso de eCPM requerido para alcanzar metas de monetización",
      "Simulación por niveles geográficos de usuarios (Tier 1 vs Global)"
    ],
    howToUseSteps: [
      "Introduce los usuarios activos diarios (DAU) o impresiones servidas.",
      "Ingresa el eCPM medio que reporta tu panel de Unity Ads.",
      "Consulta la proyección de ingresos totales y beneficio por usuario."
    ],
    benefits: [
      "Ayuda a diseñar bucles de juego equilibrados con recompensas publicitarias",
      "Permite evaluar la viabilidad comercial de nuevos títulos de videojuegos",
      "Proporciona estimaciones claras para estudios indie y editores de juegos"
    ],
    useCases: [
      "Estudios independientes de desarrollo de juegos en Unity",
      "Product managers optimizando la frecuencia de anuncios en juegos casuales",
      "Editores de juegos móviles evaluando acuerdos de publicación"
    ],
    faqs: [
      {
        question: "¿Por qué los videos recompensados tienen mayor eCPM en Unity Ads?",
        answer: "Porque los usuarios deciden verlos voluntariamente para obtener una ventaja en el juego, lo que produce tasas de finalización muy superiores y mayor valor para los anunciantes."
      }
    ]
  }
};

export const BATCH_2A_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "adsterra-cpm-calculator": {
    name: "Calculadora de CPM da Adsterra",
    description: "Calcule e projete seus ganhos com anúncios, eCPM e receita estimada na Adsterra para Popunders, Social Bar, Banners e links diretos.",
    seoTitle: "Calculadora de CPM da Adsterra Online - Estimar Ganhos e eCPM",
    metaDescription: "Estime seus rendimentos na Adsterra com precisão. Projete eCPM, impressões e receitas diárias, mensais e anuais para todos os formatos.",
    h1Heading: "Calculadora de CPM e Ganhos da Adsterra",
    shortIntro: "Projete a receita de anúncios do tráfego do seu site na Adsterra com base em impressões, eCPM e formatos de monetização.",
    features: [
      "Suporte para Popunder, Social Bar, Banners nativos e Direct Links",
      "Projeção de rendimentos diários, semanais, mensais e anuais",
      "Cálculo inverso de eCPM com base em receitas reais obtidas",
      "Simulador de níveis de tráfego geográfico (Tier 1, Tier 2, Tier 3)"
    ],
    howToUseSteps: [
      "Insira o número de impressões ou visitas estimadas.",
      "Informe o valor do eCPM médio para seu tráfego.",
      "Veja a tabela de receitas projetadas em tempo real."
    ]
  },
  "arpdau-calculator": {
    name: "Calculadora de ARPDAU",
    description: "Calcule a receita média por usuário ativo diário (ARPDAU) para jogos e aplicativos móveis combinando anúncios e compras no aplicativo.",
    seoTitle: "Calculadora de ARPDAU Online - Receita Média por Usuário Diário",
    metaDescription: "Calcule o ARPDAU do seu jogo ou app. Meça a monetização diária combinando receita de anúncios (IAA) e microtransações (IAP).",
    h1Heading: "Calculadora de ARPDAU para Apps e Jogos",
    shortIntro: "Meça com exatidão a eficiência de monetização por usuário ativo diário em seus aplicativos e jogos móveis.",
    features: [
      "Cálculo conjunto de receitas de anúncios (IAA) e compras no app (IAP)",
      "Métricas essenciais para análise de games móveis e assinaturas",
      "Simulação de impacto com aumentos de retenção e DAU",
      "Detalhamento de receita por coortes e segmentos"
    ],
    howToUseSteps: [
      "Informe o total de usuários ativos diários (DAU).",
      "Insira as receitas diárias com anúncios e compras no aplicativo.",
      "Obtenha o ARPDAU exato e projeções mensais automáticas."
    ]
  },
  "date-difference-calculator": {
    name: "Calculadora de Diferença entre Datas",
    description: "Calcule dias, semanas, meses e anos entre duas datas do calendário com opção de incluir ou excluir finais de semana.",
    seoTitle: "Calculadora de Diferença entre Datas - Dias, Meses e Anos",
    metaDescription: "Calcule com precisão o tempo exato entre duas datas. Descubra o total de dias, dias úteis, semanas e meses decorridos instantaneamente.",
    h1Heading: "Calculadora de Intervalo e Diferença entre Datas",
    shortIntro: "Calcule a quantidade exata de dias, meses e anos entre quaisquer datas com suporte a dias úteis.",
    features: [
      "Detalhamento exato em anos, meses, semanas, dias e horas",
      "Filtro opcional para contabilizar somente dias úteis de trabalho",
      "Seleção visual prática em calendário interativo",
      "Suporte integral a anos bissextos e fusos horários"
    ],
    howToUseSteps: [
      "Selecione a data inicial no calendário.",
      "Escolha a data final de destino.",
      "Veja o intervalo exato calculado instantaneamente."
    ]
  },
  "emi-calculator": {
    name: "Calculadora de Parcelas EMI",
    description: "Calcule o valor da parcela mensal fixa (EMI), juros totais e cronograma de amortização para empréstimos e financiamentos.",
    seoTitle: "Calculadora de Financiamento EMI Online - Parcela Mensal e Juros",
    metaDescription: "Calcule a parcela do seu financiamento com a calculadora de EMI. Obtenha o detalhamento de amortização de capital e juros totais.",
    h1Heading: "Calculadora de Parcelas de Empréstimo e Financiamento",
    shortIntro: "Planeje suas finanças calculando a parcela mensal do seu financiamento imobiliário, veicular ou pessoal de forma clara e transparente.",
    features: [
      "Cálculo instantâneo da parcela mensal com base na taxa e no prazo",
      "Tabela progressiva de amortização mês a mês",
      "Divisão gráfica entre capital amortizado e custo com juros",
      "Simulador comparativo ajustando prazos de pagamento"
    ],
    howToUseSteps: [
      "Insira o valor total financiado ou solicitado.",
      "Informe a taxa de juros anual cobrada pela instituição.",
      "Selecione o prazo em meses ou anos para ver sua parcela calculada."
    ]
  },
  "etsy-fee-calculator": {
    name: "Calculadora de Taxas e Lucro do Etsy",
    description: "Calcule com precisão taxas de anúncio, comissão por transação, processamento de pagamento e margem de lucro líquido no Etsy.",
    seoTitle: "Calculadora de Taxas do Etsy Online - Lucro Líquido de Vendas",
    metaDescription: "Calcule as comissões do Etsy e seu lucro líquido. Inclui taxas de listagem, transação, tarifas de pagamento e anúncios externos.",
    h1Heading: "Calculadora de Comissões e Lucro Líquido no Etsy",
    shortIntro: "Descubra exatamente quanto você receberá por cada venda no Etsy após descontar todas as taxas da plataforma e custos de envio.",
    features: [
      "Detalhamento de taxa de anúncio ($0.20), transação (6.5%) e processamento",
      "Cálculo opcional de comissões por anúncios externos (Offsite Ads)",
      "Determinação da margem de lucro líquido e ponto de equilíbrio",
      "Suporte a custos de matéria-prima, embalagem e frete"
    ],
    howToUseSteps: [
      "Insira o preço de venda do item e o valor do frete cobrado do cliente.",
      "Informe seus custos de produção e frete real.",
      "Veja as deduções do Etsy e o lucro líquido final por item."
    ]
  },
  "firebase-pricing-calculator": {
    name: "Calculadora de Preços do Firebase",
    description: "Estime custos mensais do Google Firebase no plano Blaze: leituras e gravações do Firestore, Storage, Auth e Cloud Functions.",
    seoTitle: "Calculadora de Preços do Firebase Online - Plano Blaze e Firestore",
    metaDescription: "Estime sua fatura mensal do Firebase. Modele custos de Cloud Firestore, Cloud Functions, Authentication e Storage com cotas gratuitas inclusas.",
    h1Heading: "Calculadora de Custos e Fatura do Firebase",
    shortIntro: "Projete seus gastos de infraestrutura no Google Firebase para o plano Blaze considerando a cota gratuita mensal.",
    features: [
      "Simulação de operações do Cloud Firestore (leituras, gravações e exclusões)",
      "Cálculo de largura de banda e espaço no Cloud Storage",
      "Custos de invocações e tempo de CPU no Cloud Functions",
      "Dedução automática das cotas da camada gratuita mensal"
    ],
    howToUseSteps: [
      "Insira o volume mensal estimado de leituras e gravações do Firestore.",
      "Adicione as necessidades de armazenamento e transferência de dados.",
      "Consulte a previsão detalhada de custos mensais no plano Blaze."
    ]
  },
  "gst-calculator": {
    name: "Calculadora de GST / Imposto sobre Vendas",
    description: "Calcule o imposto sobre bens e serviços (GST / IVA) adicionando ao preço líquido ou extraindo do preço total bruto instantaneamente.",
    seoTitle: "Calculadora de GST Online - Adicionar ou Destacar Imposto",
    metaDescription: "Calcule o GST de qualquer valor. Adicione ou subtraia alíquotas de imposto com divisão imediata entre base de cálculo e imposto.",
    h1Heading: "Calculadora de GST e Imposto sobre Circulação",
    shortIntro: "Adicione ou extraia alíquotas de impostos sobre vendas com facilidade e precisão matemática.",
    features: [
      "Modo duplo: Adicionar imposto ao valor líquido ou Extrair imposto do valor bruto",
      "Alíquotas padrão predefinidas e porcentagem personalizada",
      "Detalhamento imediato de valor base, imposto e total final",
      "Cálculo bidirecional rápido e sem arredondamentos incorretos"
    ],
    howToUseSteps: [
      "Informe o valor monetário inicial.",
      "Selecione a alíquota de imposto desejada.",
      "Escolha se deseja somar o imposto ou destacá-lo do montante total."
    ]
  },
  "margin-markup-calculator": {
    name: "Calculadora de Margem e Markup",
    description: "Calcule margem de lucro líquido, percentual de markup, preço de venda ideal e lucro bruto a partir do custo da mercadoria.",
    seoTitle: "Calculadora de Margem e Markup Online - Formação de Preço",
    metaDescription: "Calcule margem comercial e markup facilmente. Entenda a diferença entre margem de lucro e sobrepreço para precificar com segurança.",
    h1Heading: "Calculadora de Margem de Lucro e Markup",
    shortIntro: "Defina preços de venda lucrativos e entenda a relação matemática exata entre custo, margem percentual e markup.",
    features: [
      "Cálculo bidirecional: encontre margem a partir de markup ou vice-versa",
      "Determinação automática do preço de venda com base na margem almejada",
      "Detalhamento do lucro bruto em valor monetário e porcentagem",
      "Fórmulas financeiras explicadas para evitar erros de precificação"
    ],
    howToUseSteps: [
      "Insira o custo de compra ou fabricação do seu produto.",
      "Informe o preço de venda atual ou a margem que deseja obter.",
      "Veja o preço sugerido, markup e o lucro líquido resultante."
    ]
  },
  "monetag-cpm-calculator": {
    name: "Calculadora de CPM da Monetag",
    description: "Calcule e projete seus rendimentos publicitários na Monetag para Popunders, Push Notifications, In-Page Push e Smartlinks.",
    seoTitle: "Calculadora de CPM da Monetag Online - Estimar Rendimentos",
    metaDescription: "Estime seus ganhos na Monetag com exatidão. Calcule eCPM, volume de tráfego e receita projetada para seus sites.",
    h1Heading: "Calculadora de CPM e Receita da Monetag",
    shortIntro: "Projete os resultados de monetização na Monetag avaliando diferentes formatos e volumes de visitantes.",
    features: [
      "Simulação de Popunders (OnClick), Notificações Push e Smartlinks",
      "Projeção de receitas diárias, mensais e anuais",
      "Suporte a múltiplas origens de tráfego e distribuição geográfica",
      "Cálculo de eCPM real e receita a cada mil visualizações"
    ],
    howToUseSteps: [
      "Insira as visitas ou impressões diárias do seu portal.",
      "Informe a taxa média de CPM esperada.",
      "Confira a receita potencial detalhada em tempo real."
    ]
  },
  "monetization-calculator": {
    name: "Calculadora de Monetização de Negócios Digitais",
    description: "Simule e projete a receita total do seu projeto digital combinando anúncios web, assinaturas SaaS e vendas de comércio eletrônico.",
    seoTitle: "Calculadora de Monetização Web e Negócios Online",
    metaDescription: "Modele a monetização do seu negócio digital. Projete faturamento com anúncios, assinaturas recorrentes, comissões e vendas diretas.",
    h1Heading: "Calculadora de Monetização para Negócios Digitais",
    shortIntro: "Analise de forma integrada todas as fontes de receita do seu site para criar um modelo de negócios sustentável.",
    features: [
      "Canais variados: tráfego web (RPM/CPM), assinaturas e e-commerce",
      "Projeção de receita recorrente mensal (MRR) e anual (ARR)",
      "Estimativa de despesas operacionais, taxas de pagamento e margem líquida",
      "Simulador de crescimento e conversão de visitantes em clientes"
    ],
    howToUseSteps: [
      "Defina o tráfego mensal e a taxa de conversão esperada.",
      "Informe os preços dos planos, produtos ou o eCPM médio.",
      "Analise a projeção financeira consolidada para 12 meses."
    ]
  },
  "profit-loss-calculator": {
    name: "Calculadora de Lucro e Prejuízo",
    description: "Calcule o lucro líquido ou prejuízo de operações comerciais, porcentagem de retorno sobre investimento (ROI) e ponto de equilíbrio.",
    seoTitle: "Calculadora de Lucro e Prejuízo Online - Lucro Líquido e ROI",
    metaDescription: "Calcule lucros ou prejuízos de suas vendas ou investimentos. Obtenha lucro líquido, percentual de retorno e margem operacional com precisão.",
    h1Heading: "Calculadora de Lucro e Prejuízo Comercial",
    shortIntro: "Descubra instantaneamente o resultado financeiro líquido de suas vendas e meça seu retorno sobre o investimento.",
    features: [
      "Cálculo de lucro ou prejuízo em valor absoluto e porcentagem (%)",
      "Inclusão de custos diretos, indiretos, comissões e frete",
      "Indicador visual dinâmico de rentabilidade positiva ou negativa",
      "Cálculo de retorno sobre o investimento (ROI)"
    ],
    howToUseSteps: [
      "Informe o custo total ou valor de compra do item.",
      "Insira o preço de venda praticado ou planejado.",
      "Adicione despesas extras para ver o resultado financeiro na hora."
    ]
  },
  "scientific-calculator": {
    name: "Calculadora Científica Online Pro",
    description: "Calculadora científica completa no navegador com trigonometria, logaritmos, potências, raízes, fatoriais e memória.",
    seoTitle: "Calculadora Científica Online Grátis - Funções e Álgebra",
    metaDescription: "Calculadora científica online grátis. Execute funções trigonométricas (sen, cos, tan), logaritmos, expoentes e equações no seu navegador.",
    h1Heading: "Calculadora Científica Online Avançada",
    shortIntro: "Execute cálculos matemáticos avançados, fórmulas de engenharia e operações científicas com precisão instantânea.",
    features: [
      "Funções trigonométricas (seno, cosseno, tangente, inversas e hiperbólicas)",
      "Logaritmos naturais (ln) e de base 10 (log), potenciação e radiciação",
      "Seleção prática entre Graus (Deg) e Radianos (Rad)",
      "Histórico de operações, suporte a parênteses e comandos de memória (M+, MR)"
    ],
    howToUseSteps: [
      "Digite ou clique nos números e operadores matemáticos.",
      "Aplique as funções científicas desejadas sobre os valores.",
      "Pressione igual (=) para obter o resultado de alta precisão."
    ]
  },
  "sip-calculator": {
    name: "Calculadora de Investimento SIP",
    description: "Calcule a evolução do seu patrimônio com aportes mensais sistemáticos e juros compostos no longo prazo.",
    seoTitle: "Calculadora de SIP Online - Simular Investimentos Mensais",
    metaDescription: "Calcule o retorno de investimentos mensais periódicos. Descubra o poder dos juros compostos multiplicando seu patrimônio ao longo do tempo.",
    h1Heading: "Calculadora de Aportes Sistemáticos (SIP)",
    shortIntro: "Comprove o potencial dos juros compostos planejando aportes mensais para construir sua independência financeira.",
    features: [
      "Cálculo do valor futuro com base em aporte mensal e taxa estimada",
      "Divisão visual entre capital aportado e juros auferidos",
      "Projeções para prazos de 1 a 40 anos",
      "Simulação de aumentos anuais de aporte mensal"
    ],
    howToUseSteps: [
      "Informe a quantia que pretende investir todo mês.",
      "Indique a rentabilidade anual estimada em percentual (%).",
      "Defina o prazo em anos para visualizar a evolução do patrimônio."
    ]
  },
  "time-calculator": {
    name: "Calculadora de Horas e Tempo",
    description: "Some, subtraia e calcule durações de tempo, horas de trabalho acumuladas, minutos e segundos com precisão.",
    seoTitle: "Calculadora de Horas e Tempo Online - Somar e Subtrair Horas",
    metaDescription: "Calcule horas e minutos facilmente. Some horas trabalhadas, subtraia tempos de relógio e converta durações para formato decimal.",
    h1Heading: "Calculadora de Tempo, Horas e Minutos",
    shortIntro: "Some e subtraia intervalos de tempo, calcule horas trabalhadas no mês e converta entre padrões horários sem complicação.",
    features: [
      "Soma e subtração de horas, minutos e segundos",
      "Cálculo de cartões de ponto e horas extras para folha de pagamento",
      "Conversão direta para horas decimais (ex: 1h 30m = 1,5h)",
      "Diferença exata entre dois horários de entrada e saída"
    ],
    howToUseSteps: [
      "Preencha as horas, minutos e segundos nos campos indicados.",
      "Escolha a operação que deseja realizar (somar ou subtrair).",
      "Veja o total consolidado em horas padrão e em formato decimal."
    ]
  },
  "unity-cpm-calculator": {
    name: "Calculadora de CPM do Unity Ads",
    description: "Calcule e projete receitas com anúncios do Unity Ads para jogos móveis: anúncios em vídeo recompensado, intersticiais e banners.",
    seoTitle: "Calculadora de CPM do Unity Ads Online - Receita de Games",
    metaDescription: "Calcule os ganhos com anúncios do seu jogo no Unity Ads. Estime eCPM, impressões e receitas diárias e mensais com base na sua base de jogadores.",
    h1Heading: "Calculadora de CPM e Ganhos do Unity Ads",
    shortIntro: "Projete os rendimentos publicitários dos seus jogos no Unity Ads combinando volume de jogadores e formatos de anúncios integrados.",
    features: [
      "Simulação de vídeos com recompensa (Rewarded Ads) e anúncios intersticiais",
      "Projeção de receitas diárias, mensais e anuais por jogador ativo",
      "Cálculo inverso de eCPM necessário para atingir metas de receita",
      "Simulação por regiões geográficas (Tier 1 vs Global)"
    ],
    howToUseSteps: [
      "Informe o total de usuários ativos diários (DAU) ou impressões.",
      "Insira o eCPM médio reportado no painel da Unity.",
      "Veja as projeções de faturamento total e receita média por jogador."
    ]
  }
};

export const BATCH_2A_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "adsterra-cpm-calculator": {
    name: "Adsterra CPM Rechner",
    description: "Berechnen und prognostizieren Sie Ihre Werbeeinnahmen, eCPM und geschätzten Erträge bei Adsterra für Popunders, Social Bar, Banner und Direktlinks.",
    seoTitle: "Adsterra CPM Rechner Online - Werbeeinnahmen & eCPM Berechnen",
    metaDescription: "Berechnen Sie Ihre Adsterra Einnahmen präzise. Prognostizieren Sie eCPM, Impressionen und tägliche, monatliche und jährliche Erträge für alle Anzeigenformate.",
    h1Heading: "Adsterra CPM und Einnahmen-Rechner",
    shortIntro: "Prognostizieren Sie die Werbeerträge Ihres Website-Traffics bei Adsterra basierend auf Impressionen, eCPM und Monetarisierungsformaten."
  },
  "arpdau-calculator": {
    name: "ARPDAU Rechner",
    description: "Berechnen Sie den durchschnittlichen Umsatz pro täglich aktivem Nutzer (ARPDAU) für mobile Apps und Games aus Werbeeinnahmen und In-App-Käufen.",
    seoTitle: "ARPDAU Rechner Online - Durchschnittlicher Umsatz pro aktivem Nutzer",
    metaDescription: "Berechnen Sie den ARPDAU für Ihr Game oder Ihre App. Messen Sie die tägliche Monetarisierungseffizienz aus Werbeanzeigen (IAA) und In-App-Käufen (IAP).",
    h1Heading: "ARPDAU Rechner für Apps und Mobile Games",
    shortIntro: "Messen Sie die Monetarisierungseffizienz pro täglich aktivem Nutzer für Ihre mobilen Anwendungen und Games mit mathematischer Genauigkeit."
  },
  "date-difference-calculator": {
    name: "Datumsdifferenz Rechner",
    description: "Berechnen Sie die genaue Anzahl an Tagen, Wochen, Monaten und Jahren zwischen zwei Kalenderdaten mit optionalem Ausschluss von Wochenenden.",
    seoTitle: "Datumsdifferenz Rechner - Tage, Monate & Jahre zwischen Daten Berechnen",
    metaDescription: "Ermitteln Sie die exakte Zeitspanne zwischen zwei Kalenderdaten. Zeigt Gesamttage, Werktage, Wochen und Monate sofort und zuverlässig an.",
    h1Heading: "Datumsdifferenz und Zeitspannen-Rechner",
    shortIntro: "Ermitteln Sie die präzise Differenz in Tagen, Monaten und Jahren zwischen zwei Kalenderdaten inklusive Arbeitstagen."
  },
  "emi-calculator": {
    name: "Kreditraten Rechner (EMI)",
    description: "Berechnen Sie die monatliche Kreditrate, Gesamtzinsen und den vollständigen Tilgungsplan für Baufinanzierungen, Autokredite und Ratenkredite.",
    seoTitle: "Kreditraten Rechner Online - Monatliche Rate & Tilgungsplan",
    metaDescription: "Berechnen Sie Ihre monatliche Rate und Zinskosten mit dem EMI Kreditrechner. Detaillierte Tilgungstabelle und Aufteilung von Zins und Tilgung.",
    h1Heading: "Kreditraten- und Tilgungsrechner (EMI)",
    shortIntro: "Planen Sie Ihre Finanzen zuverlässig durch transparente Berechnung der Monatsrate und Zinslast für Darlehen und Kredite."
  },
  "etsy-fee-calculator": {
    name: "Etsy Gebühren- und Gewinnrechner",
    description: "Berechnen Sie exakt Einstellgebühren, Transaktionsgebühren, Zahlungsabwicklungskosten und Ihren Reingewinn für Verkäufe auf Etsy.",
    seoTitle: "Etsy Gebührenrechner Online - Reingewinn und Margen Berechnen",
    metaDescription: "Berechnen Sie alle Etsy Gebühren und Ihren Nettogewinn. Beinhaltet Angebotsgebühren, Transaktionskosten, Zahlungsgebühren und Offsite Ads.",
    h1Heading: "Etsy Gebühren- und Nettogewinnrechner",
    shortIntro: "Ermitteln Sie genau, wie viel Gewinn Ihnen nach Abzug aller Etsy-Verkaufsgebühren und Versandkosten pro Artikel verbleibt."
  },
  "firebase-pricing-calculator": {
    name: "Firebase Kostenrechner",
    description: "Kalkulieren Sie monatliche Kosten für Google Firebase im Blaze-Tarif: Cloud Firestore Lese-/Schreibvorgänge, Storage, Auth und Cloud Functions.",
    seoTitle: "Firebase Kostenrechner Online - Blaze-Plan & Firestore Schätzung",
    metaDescription: "Schätzen Sie Ihre monatliche Firebase Rechnung. Modellieren Sie Firestore Operationen, Functions, Storage und Auth unter Berücksichtigung der Freikontingente.",
    h1Heading: "Firebase Kosten- und Rechnungsrechner",
    shortIntro: "Prognostizieren Sie Ihre Infrastrukturkosten für Google Firebase im Pay-as-you-go Blaze-Plan mit automatischer Verrechnung der Freimengen."
  },
  "gst-calculator": {
    name: "Mehrwertsteuer / GST Rechner",
    description: "Berechnen Sie Mehrwertsteuer (MwSt. / GST), indem Sie den Steuerbetrag zum Nettopreis addieren oder aus dem Bruttogesamtbetrag herausrechnen.",
    seoTitle: "MwSt. & GST Rechner Online - Mehrwertsteuer Hinzufügen oder Herausrechnen",
    metaDescription: "Berechnen Sie Mehrwertsteuer und Umsatzsteuerbeträge blitzschnell. Netto zu Brutto und Brutto zu Netto mit übersichtlicher Aufschlüsselung.",
    h1Heading: "Mehrwertsteuer- und GST-Rechner",
    shortIntro: "Berechnen oder extrahieren Sie Steuerbeträge aus Preisen mit Standard- oder frei wählbaren Steuersätzen."
  },
  "margin-markup-calculator": {
    name: "Handelsspanne & Markup Rechner",
    description: "Berechnen Sie Gewinnmarge, Aufschlagsprozentsatz (Markup), optimalen Verkaufspreis und Bruttogewinn auf Basis der Selbstkosten.",
    seoTitle: "Marge & Markup Rechner Online - Verkaufspreis & Gewinnspanne",
    metaDescription: "Berechnen Sie Handelsmarge und Aufschlagssatz mühelos. Verstehen Sie den mathematischen Unterschied zwischen Marge und Markup für profitable Preise.",
    h1Heading: "Gewinnmargen- und Markup-Rechner",
    shortIntro: "Kalkulieren Sie rentable Verkaufspreise und beherrschen Sie die Beziehung zwischen Einkaufskosten, Handelsspanne und Markup."
  },
  "monetag-cpm-calculator": {
    name: "Monetag CPM Rechner",
    description: "Berechnen und prognostizieren Sie Ihre Werbeeinnahmen bei Monetag für Popunders, Push-Benachrichtigungen, In-Page Push und Smartlinks.",
    seoTitle: "Monetag CPM Rechner Online - Werbeeinnahmen Schätzen",
    metaDescription: "Schätzen Sie Ihre Erträge bei Monetag präzise ab. Berechnen Sie eCPM, Besuchervolumen und prognostizierte Einnahmen für Ihre Websites.",
    h1Heading: "Monetag CPM und Einnahmen-Rechner",
    shortIntro: "Prognostizieren Sie Monetarisierungsergebnisse auf Monetag für verschiedene Werbeformate und Traffic-Mengen."
  },
  "monetization-calculator": {
    name: "Online-Monetarisierungsrechner",
    description: "Modellieren Sie die Gesamteinnahmen Ihres digitalen Projekts aus Website-Werbung, SaaS-Abonnements und E-Commerce-Verkäufen.",
    seoTitle: "Digitaler Monetarisierungsrechner - Web-Umsatz & Geschäftsmodell",
    metaDescription: "Modellieren Sie die Monetarisierung Ihres Online-Business. Planen Sie Werbeerträge, wiederkehrende SaaS-Umsätze (MRR) und Shop-Umsätze an einem Ort.",
    h1Heading: "Monetarisierungsrechner für digitale Geschäftsmodelle",
    shortIntro: "Analysieren Sie ganzheitlich alle Umsatzquellen Ihres Webprojekts für ein nachhaltiges und profitables Online-Geschäftsmodell."
  },
  "profit-loss-calculator": {
    name: "Gewinn- und Verlustrechner",
    description: "Ermitteln Sie Reingewinn oder Verlust von Handelsgeschäften, prozentuale Rentabilität (ROI) und Gewinnschwelle (Break-Even).",
    seoTitle: "Gewinn- und Verlustrechner Online - Reingewinn & ROI Berechnen",
    metaDescription: "Berechnen Sie Gewinne oder Verluste aus Verkäufen und Investitionen. Zeigt Reingewinn, Renditeprozentsatz und operative Marge zuverlässig an.",
    h1Heading: "Handels-Gewinn- und Verlustrechner",
    shortIntro: "Ermitteln Sie sofort das wirtschaftliche Nettoergebnis Ihrer Handelsgeschäfte und messen Sie Ihre Kapitalrendite."
  },
  "scientific-calculator": {
    name: "Wissenschaftlicher Taschenrechner Pro",
    description: "Vollwertiger wissenschaftlicher Online-Rechner mit Trigonometrie, Logarithmen, Potenzen, Wurzeln, Fakultäten und Speicherfunktionen.",
    seoTitle: "Wissenschaftlicher Rechner Online Kostenlos - Trigonometrie & Algebra",
    metaDescription: "Kostenloser wissenschaftlicher Rechner im Browser. Berechnen Sie trigonometrische Funktionen (sin, cos, tan), Logarithmen, Potenzen und Formeln.",
    h1Heading: "Wissenschaftlicher Online-Taschenrechner",
    shortIntro: "Führen Sie komplexe mathematische Berechnungen, Ingenieurformeln und wissenschaftliche Gleichungen mit sofortiger Präzision durch."
  },
  "sip-calculator": {
    name: "Sparplan- und Zinseszinsrechner (SIP)",
    description: "Berechnen Sie den langfristigen Vermögensaufbau mit regelmäßigen monatlichen Sparraten und der Kraft des Zinseszins-Effekts.",
    seoTitle: "Sparplan Rechner Online - Regelmäßiges Sparen & Zinseszins",
    metaDescription: "Berechnen Sie den zukünftigen Ertrag regelmäßiger monatlicher Sparbeiträge. Entdecken Sie, wie Zinseszinsen Ihr Vermögen langfristig vermehren.",
    h1Heading: "Sparplan- und Zinseszins-Rechner (SIP)",
    shortIntro: "Erleben Sie die Wirkung des Zinseszinses bei regelmäßigen Sparraten zum planvollen Vermögensaufbau für die Zukunft."
  },
  "time-calculator": {
    name: "Zeitrechner für Stunden und Minuten",
    description: "Addieren und subtrahieren Sie Zeitspannen, Arbeitsstunden, Minuten und Sekunden mit genauer Dezimalumrechnung.",
    seoTitle: "Zeitrechner Online - Stunden Addieren und Subtrahieren",
    metaDescription: "Stunden und Minuten einfach berechnen. Arbeitszeiten summieren, Stempeluhrzeiten subtrahieren und Dauern in Dezimalstunden umrechnen.",
    h1Heading: "Zeitrechner für Stunden, Minuten und Sekunden",
    shortIntro: "Addieren und subtrahieren Sie Zeitintervalle, berechnen Sie Wochenarbeitszeiten und konvertieren Sie mühelos zwischen Zeitformaten."
  },
  "unity-cpm-calculator": {
    name: "Unity Ads CPM Rechner",
    description: "Berechnen und prognostizieren Sie Werbeeinnahmen mit Unity Ads für mobile Games: Rewarded Video Ads, Interstitials und Bannerwerbung.",
    seoTitle: "Unity Ads CPM Rechner Online - Mobile Game Werbeerträge",
    metaDescription: "Kalkulieren Sie Werbeeinnahmen für Ihr Mobile Game mit Unity Ads. Schätzen Sie eCPM, Impressionen und Tageseinnahmen anhand Ihrer Spielerzahlen.",
    h1Heading: "Unity Ads CPM und Umsatz-Rechner",
    shortIntro: "Prognostizieren Sie die Werbeeinnahmen Ihrer Spiele in Unity Ads basierend auf Spielerzahlen und integrierten Videoanzeigenformaten."
  }
};

export const BATCH_2A_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "adsterra-cpm-calculator": {
    name: "Calculateur de CPM Adsterra",
    description: "Calculez et prévoyez vos revenus publicitaires, eCPM et gains estimés sur Adsterra pour les Popunders, Social Bar, Bannières et liens directs.",
    seoTitle: "Calculateur de CPM Adsterra en Ligne - Estimer Gains et eCPM",
    metaDescription: "Estimez vos revenus sur Adsterra avec précision. Projetez l'eCPM, les impressions et les gains quotidiens, mensuels et annuels pour tous formats.",
    h1Heading: "Calculateur de CPM et Revenus Adsterra",
    shortIntro: "Projetez les revenus publicitaires générés par votre trafic web sur Adsterra selon vos impressions et formats de monétisation."
  },
  "arpdau-calculator": {
    name: "Calculateur d'ARPDAU",
    description: "Calculez le revenu moyen par utilisateur actif quotidien (ARPDAU) pour les applications mobiles et jeux vidéo combinant publicités et achats intégrés.",
    seoTitle: "Calculateur d'ARPDAU en Ligne - Revenu Moyen par Utilisateur Quotidien",
    metaDescription: "Calculez l'ARPDAU de votre jeu ou application. Mesurez l'efficacité quotidienne de la monétisation publicitaire (IAA) et des achats in-app (IAP).",
    h1Heading: "Calculateur d'ARPDAU pour Jeux et Applications",
    shortIntro: "Mesurez avec précision le revenu moyen généré chaque jour par utilisateur actif au sein de vos applications mobiles et jeux."
  },
  "date-difference-calculator": {
    name: "Calculateur de Différence entre Deux Dates",
    description: "Calculez les jours, semaines, mois et années écoulés entre deux dates calendaires avec prise en compte optionnelle des jours ouvrés.",
    seoTitle: "Calculateur d'Intervalle entre Dates - Jours, Mois et Années",
    metaDescription: "Calculez précisément le temps écoulé entre deux dates. Affiche instantanément les jours totaux, jours ouvrés, semaines et mois.",
    h1Heading: "Calculateur de Différence et Durée entre Dates",
    shortIntro: "Calculez la durée exacte en jours, mois et années entre deux dates avec prise en charge des jours de travail ouvrés."
  },
  "emi-calculator": {
    name: "Calculateur d'Échéance de Prêt (EMI)",
    description: "Calculez la mensualité constante, le coût total des intérêts et le tableau d'amortissement de vos crédits immobiliers ou prêts personnels.",
    seoTitle: "Calculateur de Mensualité de Prêt en Ligne - Tableau d'Amortissement",
    metaDescription: "Calculez la mensualité de votre crédit avec notre simulateur d'échéance. Tableau complet d'amortissement du capital et ventilation des intérêts.",
    h1Heading: "Simulateur de Mensualités et d'Amortissement de Crédit",
    shortIntro: "Estimez facilement le montant de votre mensualité de prêt et le coût total du crédit pour planifier sereinement vos investissements."
  },
  "etsy-fee-calculator": {
    name: "Calculateur de Frais et Bénéfices Etsy",
    description: "Calculez exactement les frais de mise en vente, commission de transaction, traitement de paiement et votre bénéfice net sur Etsy.",
    seoTitle: "Calculateur de Frais Etsy en Ligne - Bénéfice Net et Marge Vendeur",
    metaDescription: "Calculez toutes les commissions Etsy et votre bénéfice net. Prenez en compte les frais d'insertion, de transaction et la publicité externe.",
    h1Heading: "Calculateur de Frais et Marge Nette pour Vendeurs Etsy",
    shortIntro: "Découvrez précisément ce que vous gagnez sur chaque vente Etsy après déduction de l'ensemble des frais de plateforme et de livraison."
  },
  "firebase-pricing-calculator": {
    name: "Calculateur de Coûts Firebase",
    description: "Estimez vos dépenses mensuelles Google Firebase sur le forfait Blaze : lectures/écritures Firestore, stockage Cloud Storage, Auth et Functions.",
    seoTitle: "Calculateur de Tarifs Firebase en Ligne - Estimation Forfait Blaze",
    metaDescription: "Estimez votre facture mensuelle Firebase. Modélisez les coûts Firestore, Cloud Functions, Authentication et Storage avec quotas gratuits déduits.",
    h1Heading: "Calculateur de Coûts et Facturation Firebase",
    shortIntro: "Projetez vos frais d'infrastructure sur Google Firebase pour l'offre Blaze en appliquant automatiquement les quotas mensuels gratuits."
  },
  "gst-calculator": {
    name: "Calculateur de TVA / Taxe sur les Ventes",
    description: "Calculez la TVA ou la taxe sur les biens et services : ajoutez la taxe au montant hors taxe (HT) ou déduisez-la du total toutes taxes comprises (TTC).",
    seoTitle: "Calculateur de TVA en Ligne - Ajouter ou Extraire la Taxe HT / TTC",
    metaDescription: "Calculez instantanément la TVA et taxes sur les ventes. Passez du montant HT au TTC et inversement avec ventilation immédiate de la taxe.",
    h1Heading: "Calculateur de Taxe sur la Valeur Ajoutée (TVA)",
    shortIntro: "Ajoutez ou extrayez facilement le montant de la taxe sur la valeur ajoutée avec des taux prédéfinis ou personnalisés."
  },
  "margin-markup-calculator": {
    name: "Calculateur de Marge et Taux de Marque (Markup)",
    description: "Calculez la marge commerciale, le taux de marge, le prix de vente optimal et le bénéfice brut à partir du coût de revient.",
    seoTitle: "Calculateur de Marge Commerciale et Markup en Ligne",
    metaDescription: "Calculez facilement votre marge et votre taux de marque. Maîtrisez la différence entre marge bénéficiaire et coefficient multiplicateur.",
    h1Heading: "Calculateur de Marge Commerciale et Prix de Vente",
    shortIntro: "Fixez des tarifs de vente rentables et maîtrisez parfaitement le lien mathématique entre coût d'achat, marge et taux de marque."
  },
  "monetag-cpm-calculator": {
    name: "Calculateur de CPM Monetag",
    description: "Calculez et projetez vos gains publicitaires sur Monetag pour les formats Popunder, Notifications Push, In-Page Push et Smartlinks.",
    seoTitle: "Calculateur de CPM Monetag en Ligne - Estimer Vos Revenus",
    metaDescription: "Estimez vos revenus d'éditeur sur Monetag. Calculez l'eCPM, le volume de trafic et les gains projetés pour l'ensemble de vos sites web.",
    h1Heading: "Calculateur de CPM et Revenus Publicitaires Monetag",
    shortIntro: "Projetez vos résultats financiers sur Monetag en simulant différents formats publicitaires et volumes d'audience."
  },
  "monetization-calculator": {
    name: "Calculateur de Monétisation de Projets Numériques",
    description: "Modélisez les revenus globaux de votre projet web en combinant publicité, abonnements SaaS récurrents et ventes e-commerce.",
    seoTitle: "Calculateur de Monétisation Web et Modèles d'Affaires en Ligne",
    metaDescription: "Modélisez la monétisation complète de votre activité digitale. Projetez les revenus publicitaires, abonnements SaaS (MRR) et ventes directes.",
    h1Heading: "Calculateur de Monétisation et Modèles Économiques Web",
    shortIntro: "Analysez de manière transversale toutes les sources de revenus de votre projet pour bâtir un modèle économique pérenne."
  },
  "profit-loss-calculator": {
    name: "Calculateur de Bénéfices et Pertes",
    description: "Calculez le bénéfice net ou la perte d'une opération commerciale, le retour sur investissement (ROI) et le seuil de rentabilité.",
    seoTitle: "Calculateur de Bénéfice et Perte en Ligne - Rentabilité et ROI",
    metaDescription: "Calculez vos gains ou pertes sur ventes et investissements. Obtenez immédiatement le résultat net, le pourcentage de marge et le retour financier.",
    h1Heading: "Calculateur de Résultat Commercial : Gains et Pertes",
    shortIntro: "Déterminez sans délai le résultat financier net de vos opérations de vente et mesurez la rentabilité de votre investissement."
  },
  "scientific-calculator": {
    name: "Calculatrice Scientifique en Ligne Pro",
    description: "Calculatrice scientifique complète dans le navigateur : fonctions trigonométriques, logarithmes, exposants, racines et mémoires.",
    seoTitle: "Calculatrice Scientifique en Ligne Gratuite - Trigonométrie & Algèbre",
    metaDescription: "Calculatrice scientifique avancée et gratuite. Effectuez des calculs trigonométriques (sin, cos, tan), logarithmes, puissances et formules en direct.",
    h1Heading: "Calculatrice Scientifique Complète en Ligne",
    shortIntro: "Réalisez des calculs mathématiques complexes, formules d'ingénierie et équations scientifiques avec une précision instantanée."
  },
  "sip-calculator": {
    name: "Calculateur d'Épargne Programmée et Intérêts Composés (SIP)",
    description: "Calculez la croissance de votre capital grâce à des versements réguliers mensuels bénéficiant de la puissance des intérêts composés.",
    seoTitle: "Calculateur d'Épargne Mensuelle et Intérêts Composés en Ligne",
    metaDescription: "Calculez le rendement d'une épargne mensuelle programmée. Découvrez comment les intérêts composés démultiplient votre capital sur la durée.",
    h1Heading: "Simulateur d'Épargne Régulière et Intérêts Composés",
    shortIntro: "Appréciez concrètement la force des intérêts composés appliqués à des versements mensuels réguliers pour constituer votre patrimoine."
  },
  "time-calculator": {
    name: "Calculateur de Temps, Heures et Minutes",
    description: "Additionnez, soustrayez et convertissez des durées, heures de travail cumulées, minutes et secondes en format décimal.",
    seoTitle: "Calculateur d'Heures et de Temps en Ligne - Additionner et Soustraire",
    metaDescription: "Calculez les heures et minutes facilement. Cumulez vos heures de travail, calculez les écarts horaires et convertissez en heures décimales.",
    h1Heading: "Calculateur de Temps, Heures, Minutes et Secondes",
    shortIntro: "Additionnez et soustrayez des intervalles horaires, calculez vos heures de travail et convertissez instantanément en format décimal."
  },
  "unity-cpm-calculator": {
    name: "Calculateur de CPM Unity Ads",
    description: "Calculez et prévoyez vos revenus publicitaires avec Unity Ads pour les jeux mobiles : vidéos avec récompense, interstitiels et bannières.",
    seoTitle: "Calculateur de CPM Unity Ads en Ligne - Revenus de Jeux Mobiles",
    metaDescription: "Estimez les gains publicitaires de votre jeu vidéo avec Unity Ads. Calculez l'eCPM, les impressions et les revenus quotidiens selon vos joueurs.",
    h1Heading: "Calculateur de CPM et Revenus Unity Ads",
    shortIntro: "Projetez les recettes publicitaires de vos jeux sur Unity Ads en fonction de votre base de joueurs et des formats vidéo intégrés."
  }
};
