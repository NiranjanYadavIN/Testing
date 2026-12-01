import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// 1. SPANISH (es) - Batch 6.1: Calculators & Converters
// ==========================================
export const MATH_TOOLS_6_1_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "unit-converter": {
    name: "Conversor de Unidades Universal",
    description: "Convierte al instante unidades de longitud, peso, masa, temperatura, volumen, área, velocidad, tiempo y almacenamiento digital.",
    seoTitle: "Conversor de Unidades Online Gratis - Longitud, Peso, Temperatura y Más",
    metaDescription: "Conversor de unidades rápido y preciso para longitud, peso, volumen, temperatura, velocidad y más. Tablas de conversión y fórmulas exactas.",
    h1Heading: "Conversor de Unidades Universal Online",
    shortIntro: "Convierte fácilmente entre sistemas métricos e imperiales para cualquier magnitud física con precisión instantánea.",
    features: [
      "Conversión multivariable: Longitud, Masa/Peso, Temperatura, Volumen, Área y Velocidad",
      "Soporte para unidades métricas (SI), imperiales y tradicionales",
      "Cálculo en tiempo real con precisión decimal personalizable",
      "Fórmulas de conversión claras y factores de equivalencia detallados"
    ],
    howToUseSteps: [
      "Selecciona la categoría de magnitud física que deseas convertir.",
      "Elige la unidad de origen y la unidad de destino.",
      "Introduce el valor numérico para ver el resultado convertido al instante."
    ]
  },
  "currency-converter": {
    name: "Conversor de Divisas y Monedas",
    description: "Calcula el tipo de cambio actual y convierte entre más de 150 monedas del mundo como USD, EUR, GBP, JPY, MXN y más.",
    seoTitle: "Conversor de Divisas en Tiempo Real - Tipos de Cambio de Monedas",
    metaDescription: "Convierte divisas del mundo en tiempo real. Tipos de cambio actualizados para dólar, euro, libra, peso y más de 150 monedas globales.",
    h1Heading: "Conversor de Divisas y Monedas en Tiempo Real",
    shortIntro: "Calcula el valor exacto de tus compras, viajes o inversiones internacionales con tipos de cambio precisos y actualizados.",
    features: [
      "Más de 150 monedas mundiales admitidas (USD, EUR, GBP, JPY, MXN, etc.)",
      "Actualización de tipos de cambio de mercado internacional",
      "Conversión bidireccional instantánea y tabla de equivalencias",
      "Cálculo rápido para presupuestos de viajes y comercio electrónico"
    ],
    howToUseSteps: [
      "Elige tu moneda base e ingresa el importe a convertir.",
      "Selecciona la moneda de destino que deseas calcular.",
      "Consulta el monto convertido según el tipo de cambio oficial actual."
    ]
  },
  "percentage-calculator": {
    name: "Calculadora de Porcentajes",
    description: "Calcula porcentajes rápidamente: porcentaje de una cantidad, aumento o disminución porcentual y diferencias relativas.",
    seoTitle: "Calculadora de Porcentajes Online - Calcular Tanto por Ciento y Variaciones",
    metaDescription: "Calcula fácilmente porcentajes, aumentos, descuentos y variaciones relativas. Fórmulas matemáticas explicadas paso a paso.",
    h1Heading: "Calculadora de Porcentajes y Variaciones",
    shortIntro: "Resuelve cualquier cálculo de porcentaje: cuánto es el X% de Y, qué porcentaje representa A de B, o el cambio porcentual.",
    features: [
      "Cálculo de porcentaje directo (¿Cuánto es el X% de Y?)",
      "Cálculo de proporción (¿Qué porcentaje representa X respecto a Y?)",
      "Cálculo de incremento y reducción porcentual",
      "Explicación matemática clara y desglose de la fórmula utilizada"
    ],
    howToUseSteps: [
      "Selecciona el tipo de cálculo de porcentaje que necesitas.",
      "Ingresa los valores numéricos correspondientes.",
      "Obtén el resultado matemático exacto junto con la fórmula explicada."
    ]
  },
  "discount-calculator": {
    name: "Calculadora de Descuentos y Rebajas",
    description: "Calcula el precio final tras aplicar descuentos simples o dobles, ahorros monetarios y porcentajes de rebaja en tus compras.",
    seoTitle: "Calculadora de Descuentos Online - Precio Final y Ahorro en Rebajas",
    metaDescription: "Calcula el precio final rebajado y cuánto dinero ahorras con cualquier porcentaje de descuento. Soporta impuestos y descuentos dobles.",
    h1Heading: "Calculadora de Descuentos y Precio Final",
    shortIntro: "Averigua al instante cuánto pagarás y cuánto ahorrarás en tus compras durante ofertas, rebajas y promociones comerciales.",
    features: [
      "Cálculo de precio original, porcentaje de descuento y precio final",
      "Soporte para descuentos adicionales o sucesivos (ej. 20% + 10% extra)",
      "Desglose exacto del ahorro monetario obtenido",
      "Opción para incluir o excluir impuestos sobre las ventas (IVA)"
    ],
    howToUseSteps: [
      "Introduce el precio original del producto o servicio.",
      "Indica el porcentaje de descuento a aplicar.",
      "Visualiza el precio final a pagar y el importe exacto de tu ahorro."
    ]
  },
  "sales-tax-calculator": {
    name: "Calculadora de Impuestos sobre Ventas (IVA)",
    description: "Calcula el importe del impuesto sobre las ventas (IVA/Tax), el precio total con impuesto incluido y la base imponible sin impuestos.",
    seoTitle: "Calculadora de Impuestos de Ventas (IVA/Tax) - Añadir o Quitar Impuestos",
    metaDescription: "Calcula el impuesto sobre las ventas, IVA o Tax. Añade o desglosa impuestos de cualquier precio con facilidad y rapidez.",
    h1Heading: "Calculadora de Impuestos sobre Ventas e IVA",
    shortIntro: "Calcula fácilmente el total con impuestos o desglosa el precio neto sin impuestos para facturas, presupuestos y compras.",
    features: [
      "Cálculo directo (Añadir impuesto a la base neta)",
      "Cálculo inverso (Desglosar y extraer el impuesto del precio bruto)",
      "Compatibilidad con cualquier tasa o porcentaje impositivo (IVA, Sales Tax, GST)",
      "Desglose claro entre base imponible, cuota tributaria y total"
    ],
    howToUseSteps: [
      "Introduce el importe base o el precio total.",
      "Especifica la tasa de porcentaje de impuesto aplicable.",
      "Elige si deseas añadir el impuesto o extraerlo del precio final."
    ]
  }
};

// ==========================================
// 2. PORTUGUESE (pt) - Batch 6.1
// ==========================================
export const MATH_TOOLS_6_1_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "unit-converter": {
    name: "Conversor de Unidades Universal",
    description: "Converta instantaneamente medidas de comprimento, peso, massa, temperatura, volume, área, velocidade e armazenamento digital.",
    seoTitle: "Conversor de Unidades Online Grátis - Medidas, Peso, Volume e Mais",
    metaDescription: "Conversor de unidades rápido e preciso para comprimento, peso, temperatura, área e velocidade. Fórmulas e tabelas de conversão exatas.",
    h1Heading: "Conversor de Unidades Universal Online",
    shortIntro: "Converta facilmente valores entre os sistemas métrico e imperial para qualquer grandeza física com máxima precisão.",
    features: [
      "Múltiplas categorias: Comprimento, Peso/Massa, Temperatura, Volume, Área e Velocidade",
      "Suporte a unidades métricas (SI), imperiais e convencionais",
      "Cálculo instantâneo em tempo real com precisão decimal personalizável",
      "Tabelas de equivalência e fórmulas explicadas passo a passo"
    ],
    howToUseSteps: [
      "Selecione a grandeza física que você deseja converter.",
      "Escolha a unidade de origem e a unidade de destino.",
      "Digite o valor numérico para ver o resultado da conversão instantaneamente."
    ]
  },
  "currency-converter": {
    name: "Conversor de Moedas e Câmbio",
    description: "Calcule cotações de moedas em tempo real e converta entre mais de 150 moedas internacionais como BRL, USD, EUR, GBP, JPY e mais.",
    seoTitle: "Conversor de Moedas em Tempo Real - Cotação de Dólar, Euro e Mais",
    metaDescription: "Converta moedas do mundo todo em tempo real. Cotações atualizadas para Real, Dólar, Euro, Libra e mais de 150 moedas globais.",
    h1Heading: "Conversor de Moedas e Câmbio em Tempo Real",
    shortIntro: "Calcule o valor exato de compras internacionais, viagens e investimentos com taxas de câmbio precisas e atualizadas.",
    features: [
      "Mais de 150 moedas globais disponíveis (BRL, USD, EUR, GBP, etc.)",
      "Taxas de câmbio de mercado financeiro atualizadas",
      "Conversão bidirecional instantânea e comparativo de valores",
      "Ferramenta ideal para planejamento de viagens e comércio exterior"
    ],
    howToUseSteps: [
      "Selecione a moeda base e insira a quantia que deseja converter.",
      "Escolha a moeda de destino.",
      "Confira o valor convertido de acordo com a taxa de câmbio atual."
    ]
  },
  "percentage-calculator": {
    name: "Calculadora de Porcentagem",
    description: "Calcule porcentagens rapidamente: quanto é X% de um valor, qual porcentagem um valor representa e aumento ou redução percentual.",
    seoTitle: "Calculadora de Porcentagem Online - Calcular Porcentagens e Variações",
    metaDescription: "Calcule porcentagens, aumentos, descontos e diferenças percentuais de forma simples e rápida com fórmulas explicadas.",
    h1Heading: "Calculadora de Porcentagem e Variações",
    shortIntro: "Resolva qualquer tipo de cálculo de porcentagem no dia a dia: descontos, margens de lucro, acréscimos e proporções.",
    features: [
      "Cálculo direto de porcentagem (Quanto é X% de Y?)",
      "Cálculo de proporção (Que porcentagem X representa de Y?)",
      "Cálculo de aumento e redução percentual entre dois números",
      "Fórmulas matemáticas claras e passo a passo explicativo"
    ],
    howToUseSteps: [
      "Escolha o tipo de cálculo de porcentagem desejado.",
      "Insira os números nos campos correspondentes.",
      "Veja o resultado exato e a fórmula matemática aplicada."
    ]
  },
  "discount-calculator": {
    name: "Calculadora de Desconto e Preço Final",
    description: "Calcule o preço final com desconto, quanto dinheiro você economiza e a porcentagem real de abatimento nas suas compras.",
    seoTitle: "Calculadora de Desconto Online - Economia e Preço Final na Promoção",
    metaDescription: "Calcule quanto você vai pagar e quanto vai economizar com descontos em promoções. Suporte para descontos progressivos e impostos.",
    h1Heading: "Calculadora de Desconto e Economia em Compras",
    shortIntro: "Descubra na hora o valor final a pagar e a economia real nas suas compras durante liquidações e promoções.",
    features: [
      "Cálculo do preço original, percentual de desconto e preço com desconto",
      "Suporte para descontos sucessivos ou cumulativos (ex: 20% + 10%)",
      "Demonstração clara do valor exato economizado em dinheiro",
      "Opção de inclusão de impostos sobre o valor final"
    ],
    howToUseSteps: [
      "Digite o preço original da mercadoria ou serviço.",
      "Informe a porcentagem de desconto oferecida.",
      "Veja o valor final a pagar e a economia obtida."
    ]
  },
  "sales-tax-calculator": {
    name: "Calculadora de Impostos sobre Vendas (ICMS/Tax)",
    description: "Calcule o valor dos impostos sobre vendas, o preço total com tributos incluídos e o valor líquido sem impostos de qualquer produto.",
    seoTitle: "Calculadora de Impostos sobre Vendas - Adicionar ou Retirar Imposto",
    metaDescription: "Calcule impostos sobre vendas, tributos e taxas. Adicione ou retire impostos de preços e orçamentos de maneira prática e precisa.",
    h1Heading: "Calculadora de Impostos sobre Vendas e Tributos",
    shortIntro: "Calcule com facilidade o valor total com impostos ou descubra o preço líquido sem tributos para orçamentos e notas fiscais.",
    features: [
      "Cálculo direto (Adicionar percentual de imposto ao preço líquido)",
      "Cálculo reverso (Descobrir e retirar o imposto embutido no preço total)",
      "Compatível com qualquer alíquota ou taxa tributária (ICMS, Sales Tax, IVA)",
      "Detalhamento claro entre base de cálculo, valor do imposto e preço total"
    ],
    howToUseSteps: [
      "Informe o valor base ou o preço total.",
      "Digite a porcentagem da alíquota do imposto.",
      "Selecione se deseja somar o imposto ou extraí-lo do valor total."
    ]
  }
};

// ==========================================
// 3. GERMAN (de) - Batch 6.1
// ==========================================
export const MATH_TOOLS_6_1_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "unit-converter": {
    name: "Universeller Einheitenumrechner",
    description: "Rechnen Sie Maßeinheiten für Länge, Gewicht, Masse, Temperatur, Volumen, Fläche, Geschwindigkeit und Speicherplatz sofort um.",
    seoTitle: "Einheitenumrechner Kostenlos Online - Länge, Gewicht, Temperatur & Mehr",
    metaDescription: "Präziser und schneller Einheitenumrechner für Länge, Gewicht, Volumen, Fläche, Temperatur und Geschwindigkeit mit Formeln.",
    h1Heading: "Universeller Einheitenumrechner Online",
    shortIntro: "Konvertieren Sie Maßeinheiten zwischen metrischen und angloamerikanischen Systemen für jede physikalische Größe.",
    features: [
      "Umfassende Kategorien: Länge, Gewicht/Masse, Temperatur, Volumen, Fläche und Geschwindigkeit",
      "Unterstützung für metrische (SI) und imperiale Maßeinheiten",
      "Echtzeitberechnung mit anpassbarer Dezimalgenauigkeit",
      "Klare Umrechnungsformeln und detaillierte Faktoren"
    ],
    howToUseSteps: [
      "Wählen Sie die gewünschte physikalische Größenkategorie aus.",
      "Bestimmen Sie die Ausgangseinheit und die Zieleinheit.",
      "Geben Sie den Zahlenwert ein, um das genaue Ergebnis zu sehen."
    ]
  },
  "currency-converter": {
    name: "Währungsrechner & Wechselkurse",
    description: "Berechnen Sie aktuelle Wechselkurse und konvertieren Sie zwischen über 150 Währungen weltweit wie EUR, USD, CHF, GBP, JPY und mehr.",
    seoTitle: "Währungsrechner in Echtzeit - Aktuelle Wechselkurse Euro, Dollar & Mehr",
    metaDescription: "Kostenloser Währungsrechner mit aktuellen Wechselkursen. Rechnen Sie Euro, US-Dollar, Schweizer Franken und über 150 Währungen um.",
    h1Heading: "Währungsrechner in Echtzeit mit Wechselkursen",
    shortIntro: "Ermitteln Sie den genauen Wert von Reisekosten, internationalen Einkäufen oder Finanzen mit aktuellen Devisenkursen.",
    features: [
      "Über 150 Währungen weltweit unterstützt (EUR, USD, CHF, GBP usw.)",
      "Tagesaktuelle Marktwechselkurse",
      "Sofortige bidirektionale Umrechnung und Vergleichstabelle",
      "Praktisches Tool für Reisebudgets und Online-Shopping"
    ],
    howToUseSteps: [
      "Wählen Sie Ihre Ausgangswährung und geben Sie den Betrag ein.",
      "Wählen Sie die gewünschte Zielwährung aus.",
      "Sehen Sie den tagesaktuellen umgerechneten Betrag sofort ein."
    ]
  },
  "percentage-calculator": {
    name: "Prozentrechner",
    description: "Berechnen Sie Prozentsätze schnell und einfach: Prozentwert, prozentualer Anteil sowie prozentuale Steigerung und Abnahme.",
    seoTitle: "Prozentrechner Online - Prozentwert, Prozentsatz & Steigerung Berechnen",
    metaDescription: "Kostenloser Prozentrechner für alle Berechnungen: Wie viel ist X% von Y, prozentuale Zunahme/Abnahme mit Schritt-für-Schritt-Formeln.",
    h1Heading: "Prozentrechner und Prozentrechnung Online",
    shortIntro: "Lösen Sie jede Prozentaufgabe im Handumdrehen: Rabatte, Zuwachsraten, Margen und Anteile mit genauen Formeln.",
    features: [
      "Direkte Prozentberechnung (Wie viel ist X% von Y?)",
      "Anteilsberechnung (Wie viel Prozent sind X von Y?)",
      "Prozentuale Steigerung und Senkung zwischen zwei Werten",
      "Verständliche mathematische Formelerklärungen"
    ],
    howToUseSteps: [
      "Wählen Sie die gewünschte Rechenart für den Prozentsatz.",
      "Tragen Sie die entsprechenden Zahlen in die Eingabefelder ein.",
      "Erhalten Sie das mathematisch exakte Ergebnis samt Formelweg."
    ]
  },
  "discount-calculator": {
    name: "Rabattrechner & Endpreisrechner",
    description: "Berechnen Sie den reduzierten Endpreis, Ihre tatsächliche Ersparnis und den Rabattbetrag bei Sonderangeboten und Schlussverkäufen.",
    seoTitle: "Rabattrechner Online - Endpreis und Ersparnis beim Einkaufen Berechnen",
    metaDescription: "Berechnen Sie Rabatte, Endpreise und Ihre Geldersparnis bei Sales und Sonderaktionen. Unterstützt Mehrfachrabatte und Steuern.",
    h1Heading: "Rabattrechner für Angebote und Endpreise",
    shortIntro: "Ermitteln Sie sofort den reduzierten Kaufpreis und Ihre tatsächliche Geldersparnis bei Rabattaktionen und Sonderangeboten.",
    features: [
      "Berechnung von Originalpreis, Rabattprozentsatz und Endpreis",
      "Unterstützung für gestaffelte oder doppelte Rabatte (z. B. 20% + 10% extra)",
      "Exakte Aufschlüsselung des gesparten Geldbetrags",
      "Optionale Berücksichtigung von Mehrwertsteuersätzen"
    ],
    howToUseSteps: [
      "Geben Sie den ursprünglichen Produktpreis ein.",
      "Geben Sie den Rabattsatz in Prozent an.",
      "Sehen Sie den zu zahlenden Endpreis und die Ersparnis."
    ]
  },
  "sales-tax-calculator": {
    name: "Mehrwertsteuerrechner (MwSt / USt)",
    description: "Berechnen Sie die Mehrwertsteuer (Umsatzsteuer), den Brutto-Endpreis inklusive Steuer oder den steuerfreien Nettobetrag.",
    seoTitle: "Mehrwertsteuerrechner Online - MwSt / Umsatzsteuer Berechnen & Herausrechnen",
    metaDescription: "Mehrwertsteuer (MwSt) und Umsatzsteuer online berechnen. Netto- und Bruttobeträge mit 19%, 7% oder individuellem Steuersatz ermitteln.",
    h1Heading: "Mehrwertsteuerrechner (Netto & Brutto)",
    shortIntro: "Berechnen Sie mühelos den Bruttobetrag mit Mehrwertsteuer oder rechnen Sie die Steuer aus einem Gesamtbetrag heraus.",
    features: [
      "Mehrwertsteuer aufschlagen (vom Netto- zum Bruttobetrag)",
      "Mehrwertsteuer herausrechnen (vom Brutto- zum Nettobetrag)",
      "Standardsteuersätze (z. B. 19% und 7%) sowie freie Steuersatzeingabe",
      "Transparente Aufschlüsselung von Nettobetrag, Steueranteil und Gesamtsumme"
    ],
    howToUseSteps: [
      "Geben Sie den Ausgangsbetrag (Netto oder Brutto) ein.",
      "Wählen Sie den Steuersatz (z. B. 19% oder 7%).",
      "Wählen Sie, ob Sie die Steuer hinzufügen oder herausrechnen möchten."
    ]
  }
};

// ==========================================
// 4. FRENCH (fr) - Batch 6.1
// ==========================================
export const MATH_TOOLS_6_1_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "unit-converter": {
    name: "Convertisseur d'Unités Universel",
    description: "Convertissez instantanément les unités de longueur, poids, masse, température, volume, surface, vitesse et stockage informatique.",
    seoTitle: "Convertisseur d'Unités Gratuit en Ligne - Longueur, Poids, Volume",
    metaDescription: "Convertisseur d'unités rapide et précis pour la longueur, la masse, la température, la surface et la vitesse. Formules et tables exactes.",
    h1Heading: "Convertisseur d'Unités Universel en Ligne",
    shortIntro: "Convertissez facilement toutes vos grandeurs physiques entre le système métrique international et le système impérial.",
    features: [
      "Grandes catégories : Longueur, Poids/Masse, Température, Volume, Superficie et Vitesse",
      "Prise en charge des unités métriques (SI) et impériales anglo-saxonnes",
      "Calcul instantané en temps réel avec précision décimale réglable",
      "Formules de conversion claires et facteurs d'équivalence"
    ],
    howToUseSteps: [
      "Sélectionnez la catégorie de mesure à convertir.",
      "Choisissez l'unité de départ et l'unité d'arrivée.",
      "Entrez la valeur numérique pour afficher immédiatement la conversion."
    ]
  },
  "currency-converter": {
    name: "Convertisseur de Devises et Taux de Change",
    description: "Calculez les taux de change en direct et convertissez plus de 150 devises internationales telles que EUR, USD, CAD, GBP, CHF et JPY.",
    seoTitle: "Convertisseur de Devises en Temps Réel - Taux de Change Euro, Dollar & Plus",
    metaDescription: "Convertissez vos devises en direct avec les taux de change actualisés. Calculateur fiable pour Euro, Dollar, Livre, Franc suisse et 150+ devises.",
    h1Heading: "Convertisseur de Devises et Taux de Change en Direct",
    shortIntro: "Estimez avec précision le coût de vos voyages, transactions internationales ou achats en ligne grâce aux taux de change du marché.",
    features: [
      "Plus de 150 devises mondiales prises en charge (EUR, USD, CAD, GBP, etc.)",
      "Taux de change officiels et actualisés",
      "Conversion bidirectionnelle instantanée et tableau comparatif",
      "Outil idéal pour le budget de voyage et le commerce en ligne"
    ],
    howToUseSteps: [
      "Sélectionnez la devise d'origine et saisissez le montant.",
      "Choisissez la devise de destination.",
      "Consultez instantanément la somme convertie au cours actuel."
    ]
  },
  "percentage-calculator": {
    name: "Calculateur de Pourcentage",
    description: "Calculez facilement tous vos pourcentages : calculer X% d'un montant, proportion d'une valeur, augmentation et réduction en pourcentage.",
    seoTitle: "Calculateur de Pourcentage en Ligne - Calculer Pourcentage et Variation",
    metaDescription: "Calculez facilement des pourcentages, augmentations, remises et proportions relatives. Formules mathématiques claires étape par étape.",
    h1Heading: "Calculateur de Pourcentage et Variations",
    shortIntro: "Résolvez toutes vos équations de pourcentages du quotidien : réductions commerciales, taux de croissance, marges et proportions.",
    features: [
      "Calcul direct de pourcentage (Combien vaut X% de Y ?)",
      "Calcul de proportion (Quel pourcentage représente X par rapport à Y ?)",
      "Calcul d'augmentation et de diminution relative en pourcentage",
      "Explication mathématique détaillée de la formule appliquée"
    ],
    howToUseSteps: [
      "Sélectionnez le type de calcul de pourcentage souhaité.",
      "Saisissez les valeurs numériques dans les champs correspondants.",
      "Obtenez le résultat exact ainsi que la méthode de calcul."
    ]
  },
  "discount-calculator": {
    name: "Calculateur de Solde et Remise Commerciale",
    description: "Calculez le prix final après réduction, le montant exact de votre économie et le pourcentage de rabais lors de vos achats en soldes.",
    seoTitle: "Calculateur de Solde et Remise - Calculer Prix Final et Économie",
    metaDescription: "Calculez le prix final soldé et l'argent économisé lors des promotions. Prise en charge des remises cumulées et des taxes.",
    h1Heading: "Calculateur de Remise, Solde et Prix Réduit",
    shortIntro: "Déterminez immédiatement le prix réel à payer et le montant économisé lors des soldes, promotions et ventes privées.",
    features: [
      "Calcul du prix initial, du pourcentage de rabais et du prix final",
      "Gestion des remises cumulées ou successives (ex : -20% puis -10% supplémentaires)",
      "Affichage précis du montant total économisé en argent",
      "Possibilité d'ajouter ou déduire les taxes applicables"
    ],
    howToUseSteps: [
      "Entrez le prix d'origine de l'article.",
      "Indiquez le pourcentage de réduction offert.",
      "Découvrez le prix final soldé et le total de votre économie."
    ]
  },
  "sales-tax-calculator": {
    name: "Calculateur de Taxe sur la Valeur Ajoutée (TVA)",
    description: "Calculez le montant de la TVA, le prix total TTC (toutes taxes comprises) ou le prix net HT (hors taxes) de tout produit ou service.",
    seoTitle: "Calculateur de TVA en Ligne - Calculer Prix HT et TTC Facilement",
    metaDescription: "Calculez la TVA en ligne : passez du prix HT au prix TTC ou inversement. Taux de TVA personnalisables pour factures et devis.",
    h1Heading: "Calculateur de TVA (Montants HT et TTC)",
    shortIntro: "Calculez rapidement la TVA à ajouter sur un montant hors taxe ou extrayez la taxe d'un montant TTC pour vos factures et devis.",
    features: [
      "Calcul direct (Ajouter la TVA au montant Hors Taxes HT)",
      "Calcul inverse (Extraire la TVA d'un montant Toutes Taxes Comprises TTC)",
      "Taux prédéfinis (ex : 20%, 10%, 5.5%) et taux personnalisés",
      "Ventilation détaillée : Montant HT, Montant de la TVA et Total TTC"
    ],
    howToUseSteps: [
      "Saisissez le montant de départ (HT ou TTC).",
      "Indiquez le taux de TVA applicable.",
      "Choisissez d'ajouter la TVA ou de calculer le montant hors taxe."
    ]
  }
};
