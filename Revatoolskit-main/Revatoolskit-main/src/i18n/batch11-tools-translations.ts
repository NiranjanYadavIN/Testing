import { LanguageCode } from "./config";

export interface ToolsLocalizationBatch11 {
  // ArpdauCalculator
  arpdauFormulaApplied: string;
  proTipForArpdau: string;
  combinedArpdauForecast: string;
  revenueMix: string;
  adsArpdau: string;
  iapArpdau: string;
  subArpdau: string;
  appCategories: string;
  targetArpdau: string;

  // EtsyFeeCalculator
  priceListedOnEtsy: string;
  etsyOffsiteAdsFee: string;
  sellerProfitOptimizationTips: string;
  standardEtsyFeeExplained: string;

  // FirebasePricingCalculator
  monthlyEstimation: string;
  totalBlazeCost: string;
  quickCostIndicator: string;
  firebaseSparkFreeTier: string;
  blazePayAsYouGo: string;
  firebaseService: string;
  blazePlanFreeQuota: string;
  blazePlanExcessPricing: string;
  optimizeReadsWrites: string;
  mitigateColdStarts: string;
  knowWhenToUseRtdb: string;

  // LoanCalculator
  prepaymentBoosterBenefits: string;
  costBalance: string;
  splitRatio: string;
  contributionChartLegend: string;
  principalRepayment: string;
  interestPaymentBurden: string;
  extraPrepay: string;

  // CompoundInterestCalculator
  assetCumulativeDistribution: string;
  initialPrincipal: string;
  depositedAdditions: string;
  totalYield: string;
  startingBalance: string;
  annualAdditions: string;
  compoundInterest: string;
  endingWealthBalance: string;
}

export const TOOLS_LOCALIZATION_BATCH11: Record<LanguageCode, ToolsLocalizationBatch11> = {
  // 1. English (en)
  en: {
    arpdauFormulaApplied: "Formula Applied",
    proTipForArpdau: "Pro Tip for ARPDAU",
    combinedArpdauForecast: "Combined ARPDAU Forecast",
    revenueMix: "Revenue Mix",
    adsArpdau: "Ads ARPDAU",
    iapArpdau: "IAP ARPDAU",
    subArpdau: "Sub ARPDAU",
    appCategories: "App Categories",
    targetArpdau: "Target ARPDAU",

    priceListedOnEtsy: "Price listed on Etsy and additional buyer payments",
    etsyOffsiteAdsFee: "Etsy Offsite Ads Fee",
    sellerProfitOptimizationTips: "Seller Profit Optimization Tips",
    standardEtsyFeeExplained: "Standard Etsy Fee Structure Explained",

    monthlyEstimation: "Monthly Estimation",
    totalBlazeCost: "Total Blaze Cost",
    quickCostIndicator: "Quick Cost Indicator",
    firebaseSparkFreeTier: "Firebase Spark Free Tier",
    blazePayAsYouGo: "Blaze Pay-As-You-Go Plan",
    firebaseService: "Firebase Service",
    blazePlanFreeQuota: "Blaze Plan Free Quota",
    blazePlanExcessPricing: "Blaze Plan Excess Pricing",
    optimizeReadsWrites: "Optimize Reads and Writes",
    mitigateColdStarts: "Mitigate Cold Starts and Timeouts",
    knowWhenToUseRtdb: "Know when to use RTDB",

    prepaymentBoosterBenefits: "Prepayment Booster Benefits",
    costBalance: "Cost Balance",
    splitRatio: "Split Ratio",
    contributionChartLegend: "Contribution Chart Legend",
    principalRepayment: "Principal Repayment",
    interestPaymentBurden: "Interest Payment Burden",
    extraPrepay: "Extra Prepay",

    assetCumulativeDistribution: "Asset Cumulative Distribution",
    initialPrincipal: "Initial Principal",
    depositedAdditions: "Deposited Additions",
    totalYield: "Total Yield",
    startingBalance: "Starting Balance",
    annualAdditions: "Annual Additions",
    compoundInterest: "Compound Interest",
    endingWealthBalance: "Ending Wealth Balance",
  },

  // 2. Spanish (es)
  es: {
    arpdauFormulaApplied: "Fórmula Aplicada",
    proTipForArpdau: "Consejo Pro para ARPDAU",
    combinedArpdauForecast: "Pronóstico ARPDAU Combinado",
    revenueMix: "Mix de Ingresos",
    adsArpdau: "ARPDAU de Anuncios",
    iapArpdau: "ARPDAU de IAP",
    subArpdau: "ARPDAU de Suscripciones",
    appCategories: "Categorías de Aplicaciones",
    targetArpdau: "ARPDAU Objetivo",

    priceListedOnEtsy: "Precio publicado en Etsy y pagos adicionales del comprador",
    etsyOffsiteAdsFee: "Tarifa de Anuncios Externos de Etsy",
    sellerProfitOptimizationTips: "Consejos de Optimización de Ganancias para Vendedores",
    standardEtsyFeeExplained: "Estructura Estándar de Tarifas de Etsy Explicada",

    monthlyEstimation: "Estimación Mensual",
    totalBlazeCost: "Costo Total de Blaze",
    quickCostIndicator: "Indicador Rápido de Costos",
    firebaseSparkFreeTier: "Nivel Gratuito Firebase Spark",
    blazePayAsYouGo: "Plan Blaze de Pago por Uso",
    firebaseService: "Servicio de Firebase",
    blazePlanFreeQuota: "Cuota Gratuita del Plan Blaze",
    blazePlanExcessPricing: "Tarifa por Exceso del Plan Blaze",
    optimizeReadsWrites: "Optimizar Lecturas y Escrituras",
    mitigateColdStarts: "Mitigar Inicios en Frío y Tiempos de Espera",
    knowWhenToUseRtdb: "Cuándo Usar RTDB",

    prepaymentBoosterBenefits: "Beneficios de Amortización Anticipada",
    costBalance: "Balance de Costos",
    splitRatio: "Ratio de Distribución",
    contributionChartLegend: "Leyenda del Gráfico de Contribución",
    principalRepayment: "Amortización de Capital",
    interestPaymentBurden: "Carga de Pago de Intereses",
    extraPrepay: "Pago Extra Anticipado",

    assetCumulativeDistribution: "Distribución Acumulada del Activo",
    initialPrincipal: "Capital Inicial",
    depositedAdditions: "Aportaciones Depositadas",
    totalYield: "Rendimiento Total",
    startingBalance: "Saldo Inicial",
    annualAdditions: "Aportaciones Anuales",
    compoundInterest: "Interés Compuesto",
    endingWealthBalance: "Patrimonio Final Acumulado",
  },

  // 3. French (fr)
  fr: {
    arpdauFormulaApplied: "Formule Appliquée",
    proTipForArpdau: "Conseil Pro pour l'ARPDAU",
    combinedArpdauForecast: "Prévision ARPDAU Combinée",
    revenueMix: "Mix de Revenus",
    adsArpdau: "ARPDAU Publicités",
    iapArpdau: "ARPDAU Achats In-App",
    subArpdau: "ARPDAU Abonnements",
    appCategories: "Catégories d'Applications",
    targetArpdau: "ARPDAU Cible",

    priceListedOnEtsy: "Prix affiché sur Etsy et paiements acheteurs additionnels",
    etsyOffsiteAdsFee: "Frais de Publicité Externe Etsy",
    sellerProfitOptimizationTips: "Conseils d'Optimisation des Bénéfices Vendeur",
    standardEtsyFeeExplained: "Structure Tarifaire Standard Etsy Expliquée",

    monthlyEstimation: "Estimation Mensuelle",
    totalBlazeCost: "Coût Total Blaze",
    quickCostIndicator: "Indicateur Rapide de Coût",
    firebaseSparkFreeTier: "Niveau Gratuit Firebase Spark",
    blazePayAsYouGo: "Forfait Blaze Pay-as-you-go",
    firebaseService: "Service Firebase",
    blazePlanFreeQuota: "Quota Gratuit Forfait Blaze",
    blazePlanExcessPricing: "Tarification Dépassement Forfait Blaze",
    optimizeReadsWrites: "Optimiser les Lectures et Écritures",
    mitigateColdStarts: "Réduire les Démarrages à Froid et Délais",
    knowWhenToUseRtdb: "Quand Utiliser RTDB",

    prepaymentBoosterBenefits: "Avantages des Remboursements Anticipés",
    costBalance: "Équilibre des Coûts",
    splitRatio: "Ratio de Répartition",
    contributionChartLegend: "Légende du Graphique de Répartition",
    principalRepayment: "Remboursement du Capital",
    interestPaymentBurden: "Charge d'Intérêts",
    extraPrepay: "Remboursement Extra",

    assetCumulativeDistribution: "Répartition Cumulative des Actifs",
    initialPrincipal: "Capital Initial",
    depositedAdditions: "Versements Complémentaires",
    totalYield: "Rendement Global",
    startingBalance: "Solde Initial",
    annualAdditions: "Versements Annuels",
    compoundInterest: "Intérêts Composés",
    endingWealthBalance: "Capital Patrimonial Final",
  },

  // 4. German (de)
  de: {
    arpdauFormulaApplied: "Angewendete Formel",
    proTipForArpdau: "Profi-Tipp für ARPDAU",
    combinedArpdauForecast: "Kombinierte ARPDAU-Prognose",
    revenueMix: "Umsatz-Mix",
    adsArpdau: "Werbe-ARPDAU",
    iapArpdau: "IAP-ARPDAU",
    subArpdau: "Abo-ARPDAU",
    appCategories: "App-Kategorien",
    targetArpdau: "Ziel-ARPDAU",

    priceListedOnEtsy: "Angebotspreis auf Etsy und zusätzliche Käuferzahlungen",
    etsyOffsiteAdsFee: "Etsy Offsite-Werbegebühr",
    sellerProfitOptimizationTips: "Tipps zur Verkäufer-Gewinnoptimierung",
    standardEtsyFeeExplained: "Standard-Gebührenstruktur von Etsy erklärt",

    monthlyEstimation: "Monatliche Schätzung",
    totalBlazeCost: "Gesamte Blaze-Kosten",
    quickCostIndicator: "Schnell-Kostenindikator",
    firebaseSparkFreeTier: "Kostenloses Firebase Spark-Kontingent",
    blazePayAsYouGo: "Blaze Pay-As-You-Go Tarif",
    firebaseService: "Firebase-Dienst",
    blazePlanFreeQuota: "Kostenloses Kontingent im Blaze-Tarif",
    blazePlanExcessPricing: "Zusatzpreise im Blaze-Tarif",
    optimizeReadsWrites: "Lese- und Schreibzugriffe optimieren",
    mitigateColdStarts: "Kaltstarts und Timeouts verringern",
    knowWhenToUseRtdb: "Wann RTDB genutzt werden sollte",

    prepaymentBoosterBenefits: "Vorteile von Sondertilgungen",
    costBalance: "Kostensaldo",
    splitRatio: "Aufteilungsverhältnis",
    contributionChartLegend: "Legende des Beitragsdiagramms",
    principalRepayment: "Tilgung des Kapitals",
    interestPaymentBurden: "Zinsbelastung",
    extraPrepay: "Zusätzliche Sondertilgung",

    assetCumulativeDistribution: "Kumulative Vermögensverteilung",
    initialPrincipal: "Anfangskapital",
    depositedAdditions: "Einbezahlte Sparraten",
    totalYield: "Gesamtertrag",
    startingBalance: "Startguthaben",
    annualAdditions: "Jährliche Einzahlungen",
    compoundInterest: "Zinseszins",
    endingWealthBalance: "Endvermögen",
  },

  // 5. Italian (it)
  it: {
    arpdauFormulaApplied: "Formula Applicata",
    proTipForArpdau: "Suggerimento Pro per ARPDAU",
    combinedArpdauForecast: "Previsione ARPDAU Combinata",
    revenueMix: "Mix di Ricavi",
    adsArpdau: "ARPDAU Annunci",
    iapArpdau: "ARPDAU Acquisti In-App",
    subArpdau: "ARPDAU Abbonamenti",
    appCategories: "Categorie di App",
    targetArpdau: "ARPDAU Obiettivo",

    priceListedOnEtsy: "Prezzo su Etsy e pagamenti aggiuntivi dell'acquirente",
    etsyOffsiteAdsFee: "Tariffa Pubblicità Esterna Etsy",
    sellerProfitOptimizationTips: "Consigli di Ottimizzazione Guadagni per Venditori",
    standardEtsyFeeExplained: "Struttura Standard delle Tariffe Etsy Spiegata",

    monthlyEstimation: "Stima Mensile",
    totalBlazeCost: "Costo Totale Blaze",
    quickCostIndicator: "Indicatore Rapido di Costo",
    firebaseSparkFreeTier: "Livello Gratuito Firebase Spark",
    blazePayAsYouGo: "Piano Blaze a Consumo",
    firebaseService: "Servizio Firebase",
    blazePlanFreeQuota: "Quota Gratuita Piano Blaze",
    blazePlanExcessPricing: "Prezzi Eccedenza Piano Blaze",
    optimizeReadsWrites: "Ottimizza Letture e Scritture",
    mitigateColdStarts: "Riduci Avvii a Freddo e Timeout",
    knowWhenToUseRtdb: "Quando Usare RTDB",

    prepaymentBoosterBenefits: "Vantaggi dei Rimborsi Anticipati",
    costBalance: "Bilancio dei Costi",
    splitRatio: "Rapporto di Ripartizione",
    contributionChartLegend: "Legenda Grafico di Contribuzione",
    principalRepayment: "Rimborso del Capitale",
    interestPaymentBurden: "Onere degli Interessi",
    extraPrepay: "Pagamento Anticipato Extra",

    assetCumulativeDistribution: "Distribuzione Cumulativa del Patrimonio",
    initialPrincipal: "Capitale Iniziale",
    depositedAdditions: "Versamenti Aggiuntivi",
    totalYield: "Rendimento Totale",
    startingBalance: "Saldo Iniziale",
    annualAdditions: "Versamenti Annuali",
    compoundInterest: "Interesse Composto",
    endingWealthBalance: "Saldo Patrimoniale Finale",
  },

  // 6. Portuguese (pt)
  pt: {
    arpdauFormulaApplied: "Fórmula Aplicada",
    proTipForArpdau: "Dica Pro para ARPDAU",
    combinedArpdauForecast: "Previsão de ARPDAU Combinada",
    revenueMix: "Mix de Receitas",
    adsArpdau: "ARPDAU de Anúncios",
    iapArpdau: "ARPDAU de Compras no App",
    subArpdau: "ARPDAU de Assinaturas",
    appCategories: "Categorias de Aplicativos",
    targetArpdau: "ARPDAU Meta",

    priceListedOnEtsy: "Preço anunciado no Etsy e pagamentos adicionais do comprador",
    etsyOffsiteAdsFee: "Taxa de Anúncios Externos do Etsy",
    sellerProfitOptimizationTips: "Dicas de Otimização de Lucro para Vendedores",
    standardEtsyFeeExplained: "Estrutura Padrão de Taxas do Etsy Explicada",

    monthlyEstimation: "Estimativa Mensal",
    totalBlazeCost: "Custo Total do Blaze",
    quickCostIndicator: "Indicador Rápido de Custo",
    firebaseSparkFreeTier: "Plano Gratuito Firebase Spark",
    blazePayAsYouGo: "Plano Blaze Pay-As-You-Go",
    firebaseService: "Serviço Firebase",
    blazePlanFreeQuota: "Cota Gratuita do Plano Blaze",
    blazePlanExcessPricing: "Preço de Excedente do Plano Blaze",
    optimizeReadsWrites: "Otimizar Leituras e Gravações",
    mitigateColdStarts: "Mitigar Inícios a Frio e Timeouts",
    knowWhenToUseRtdb: "Quando Usar RTDB",

    prepaymentBoosterBenefits: "Benefícios de Amortização Antecipada",
    costBalance: "Balanço de Custos",
    splitRatio: "Proporção de Divisão",
    contributionChartLegend: "Legenda do Gráfico de Contribuição",
    principalRepayment: "Amortização de Principal",
    interestPaymentBurden: "Carga de Juros",
    extraPrepay: "Pagamento Extra",

    assetCumulativeDistribution: "Distribuição Cumulativa de Ativos",
    initialPrincipal: "Principal Inicial",
    depositedAdditions: "Aportes Realizados",
    totalYield: "Rendimento Total",
    startingBalance: "Saldo Inicial",
    annualAdditions: "Aportes Anuais",
    compoundInterest: "Juros Compostos",
    endingWealthBalance: "Patrimônio Final Acumulado",
  },

  // 7. Dutch (nl)
  nl: {
    arpdauFormulaApplied: "Toegepaste Formule",
    proTipForArpdau: "Pro Tip voor ARPDAU",
    combinedArpdauForecast: "Gecombineerde ARPDAU Prognose",
    revenueMix: "Omzetmix",
    adsArpdau: "Advertentie-ARPDAU",
    iapArpdau: "In-App Aankoop ARPDAU",
    subArpdau: "Abonnement ARPDAU",
    appCategories: "App-categorieën",
    targetArpdau: "Doel-ARPDAU",

    priceListedOnEtsy: "Aanbiedingsprijs op Etsy en extra kopersbetalingen",
    etsyOffsiteAdsFee: "Etsy Externe Advertentiekosten",
    sellerProfitOptimizationTips: "Winstoptimalisatietips voor Verkopers",
    standardEtsyFeeExplained: "Standaard Etsy Tariefstructuur Uitgelegd",

    monthlyEstimation: "Maandelijkse Schatting",
    totalBlazeCost: "Totale Blaze Kosten",
    quickCostIndicator: "Snelle Kostenindicator",
    firebaseSparkFreeTier: "Gratis Firebase Spark Laag",
    blazePayAsYouGo: "Blaze Pay-As-You-Go Plan",
    firebaseService: "Firebase Dienst",
    blazePlanFreeQuota: "Gratis Quota in Blaze Plan",
    blazePlanExcessPricing: "Prijzen Boven Quota in Blaze Plan",
    optimizeReadsWrites: "Optimaliseer Lees- en Schrijfbewerkingen",
    mitigateColdStarts: "Verminder Koude Starts en Time-outs",
    knowWhenToUseRtdb: "Wanneer RTDB te gebruiken",

    prepaymentBoosterBenefits: "Voordelen van Extra Aflossingen",
    costBalance: "Kostensaldo",
    splitRatio: "Verdelingsratio",
    contributionChartLegend: "Legenda van Bijdragediagram",
    principalRepayment: "Aflossing Hoofdsom",
    interestPaymentBurden: "Rentelast",
    extraPrepay: "Extra Vervroegde Aflossing",

    assetCumulativeDistribution: "Cumulatieve Vermogensopbouw",
    initialPrincipal: "Oorspronkelijke Inleg",
    depositedAdditions: "Gestorte Bijdragen",
    totalYield: "Totale Opbrengst",
    startingBalance: "Beginsaldo",
    annualAdditions: "Jaarlijkse Inleg",
    compoundInterest: "Rente-op-rente",
    endingWealthBalance: "Eindsaldo Vermogen",
  },

  // 8. Polish (pl)
  pl: {
    arpdauFormulaApplied: "Zastosowana Formuła",
    proTipForArpdau: "Wskazówka Pro dla ARPDAU",
    combinedArpdauForecast: "Łączna Prognoza ARPDAU",
    revenueMix: "Struktura Przychodów",
    adsArpdau: "ARPDAU z Reklam",
    iapArpdau: "ARPDAU z Zakupów w Aplikacji",
    subArpdau: "ARPDAU z Subskrypcji",
    appCategories: "Kategorie Aplikacji",
    targetArpdau: "Docelowe ARPDAU",

    priceListedOnEtsy: "Cena wystawiona na Etsy i dodatkowe opłaty kupującego",
    etsyOffsiteAdsFee: "Opłata za Reklamy Zewnętrzne Etsy",
    sellerProfitOptimizationTips: "Wskazówki Dotyczące Optymalizacji Zysku Sprzedawcy",
    standardEtsyFeeExplained: "Standardowa Struktura Opłat Etsy",

    monthlyEstimation: "Szacunek Miesięczny",
    totalBlazeCost: "Całkowity Koszt Blaze",
    quickCostIndicator: "Szybki Wskaźnik Kosztów",
    firebaseSparkFreeTier: "Darmowy Pakiet Firebase Spark",
    blazePayAsYouGo: "Plan Blaze Pay-As-You-Go",
    firebaseService: "Usługa Firebase",
    blazePlanFreeQuota: "Darmowy Limit w Planie Blaze",
    blazePlanExcessPricing: "Opłata za Nadmiar w Planie Blaze",
    optimizeReadsWrites: "Optymalizuj Odczyty i Zapisy",
    mitigateColdStarts: "Ogranicz Zimne Starty i Przekroczenia Czasu",
    knowWhenToUseRtdb: "Kiedy Używać RTDB",

    prepaymentBoosterBenefits: "Korzyści z Nadpłaty Kredytu",
    costBalance: "Bilans Kosztów",
    splitRatio: "Proporcja Podziału",
    contributionChartLegend: "Legenda Wykresu Udziału",
    principalRepayment: "Spłata Kapitału",
    interestPaymentBurden: "Obciążenie Odsetkami",
    extraPrepay: "Dodatkowa Nadpłata",

    assetCumulativeDistribution: "Skumulowany Rozkład Aktywów",
    initialPrincipal: "Kapitał Początkowy",
    depositedAdditions: "Wpłacone Dopłaty",
    totalYield: "Całkowity Zysk",
    startingBalance: "Saldo Początkowe",
    annualAdditions: "Roczne Dopłaty",
    compoundInterest: "Procent Składany",
    endingWealthBalance: "Końcowy Stan Majątku",
  },

  // 9. Russian (ru)
  ru: {
    arpdauFormulaApplied: "Примененная формула",
    proTipForArpdau: "Совет эксперта по ARPDAU",
    combinedArpdauForecast: "Комбинированный прогноз ARPDAU",
    revenueMix: "Структура выручки",
    adsArpdau: "ARPDAU от рекламы",
    iapArpdau: "ARPDAU от покупок",
    subArpdau: "ARPDAU от подписок",
    appCategories: "Категории приложений",
    targetArpdau: "Целевой ARPDAU",

    priceListedOnEtsy: "Цена на Etsy и дополнительные платежи покупателя",
    etsyOffsiteAdsFee: "Комиссия за внешнюю рекламу Etsy",
    sellerProfitOptimizationTips: "Советы по оптимизации прибыли продавца",
    standardEtsyFeeExplained: "Объяснение стандартных комиссий Etsy",

    monthlyEstimation: "Месячная оценка",
    totalBlazeCost: "Общая стоимость Blaze",
    quickCostIndicator: "Быстрый индикатор расходов",
    firebaseSparkFreeTier: "Бесплатный тариф Firebase Spark",
    blazePayAsYouGo: "Тариф Blaze Pay-As-You-Go",
    firebaseService: "Сервис Firebase",
    blazePlanFreeQuota: "Бесплатная квота тарифа Blaze",
    blazePlanExcessPricing: "Цена за превышение в Blaze",
    optimizeReadsWrites: "Оптимизация операций чтения и записи",
    mitigateColdStarts: "Снижение задержек холодного старта",
    knowWhenToUseRtdb: "Когда использовать RTDB",

    prepaymentBoosterBenefits: "Преимущества досрочного погашения",
    costBalance: "Баланс затрат",
    splitRatio: "Соотношение долей",
    contributionChartLegend: "Легенда диаграммы долей",
    principalRepayment: "Погашение основного долга",
    interestPaymentBurden: "Процентная нагрузка",
    extraPrepay: "Досрочный платеж",

    assetCumulativeDistribution: "Кумулятивное распределение активов",
    initialPrincipal: "Начальный капитал",
    depositedAdditions: "Внесенные пополнения",
    totalYield: "Общий доход",
    startingBalance: "Начальный баланс",
    annualAdditions: "Ежегодные пополнения",
    compoundInterest: "Сложные проценты",
    endingWealthBalance: "Итоговый капитал",
  },

  // 10. Japanese (ja)
  ja: {
    arpdauFormulaApplied: "適用された計算式",
    proTipForArpdau: "ARPDAUの最適化ヒント",
    combinedArpdauForecast: "総合ARPDAU予測",
    revenueMix: "収益構成",
    adsArpdau: "広告ARPDAU",
    iapArpdau: "アプリ内課金ARPDAU",
    subArpdau: "サブスクARPDAU",
    appCategories: "アプリカテゴリ",
    targetArpdau: "目標ARPDAU",

    priceListedOnEtsy: "Etsy出品価格と購入者の追加支払額",
    etsyOffsiteAdsFee: "Etsyオフサイト広告手数料",
    sellerProfitOptimizationTips: "出品者の利益最大化ヒント",
    standardEtsyFeeExplained: "Etsy基本手数料体系の解説",

    monthlyEstimation: "月次見積もり",
    totalBlazeCost: "Blazeプラン合計費用",
    quickCostIndicator: "コスト簡易インジケーター",
    firebaseSparkFreeTier: "Firebase Spark無料枠",
    blazePayAsYouGo: "Blaze従量課金プラン",
    firebaseService: "Firebaseサービス",
    blazePlanFreeQuota: "Blaze無料枠",
    blazePlanExcessPricing: "Blaze超過課金レート",
    optimizeReadsWrites: "読み取り・書き込みの最適化",
    mitigateColdStarts: "コールドスタートとタイムアウトの抑制",
    knowWhenToUseRtdb: "RTDBの適切な使い分け",

    prepaymentBoosterBenefits: "繰上返済による節約効果",
    costBalance: "コストバランス",
    splitRatio: "内訳比率",
    contributionChartLegend: "構成比チャート凡例",
    principalRepayment: "元金返済",
    interestPaymentBurden: "利息負担",
    extraPrepay: "追加繰上返済",

    assetCumulativeDistribution: "資産累積構成比",
    initialPrincipal: "当初元本",
    depositedAdditions: "追加積立金",
    totalYield: "総利息収益",
    startingBalance: "期首残高",
    annualAdditions: "年間追加積立",
    compoundInterest: "複利収益",
    endingWealthBalance: "最終資産残高",
  },

  // 11. Indonesian (id)
  id: {
    arpdauFormulaApplied: "Formula Diterapkan",
    proTipForArpdau: "Tips Pro untuk ARPDAU",
    combinedArpdauForecast: "Prakiraan ARPDAU Gabungan",
    revenueMix: "Bauran Pendapatan",
    adsArpdau: "ARPDAU Iklan",
    iapArpdau: "ARPDAU IAP",
    subArpdau: "ARPDAU Langganan",
    appCategories: "Kategori Aplikasi",
    targetArpdau: "Target ARPDAU",

    priceListedOnEtsy: "Harga terdaftar di Etsy dan pembayaran tambahan pembeli",
    etsyOffsiteAdsFee: "Biaya Iklan Luar Situs Etsy",
    sellerProfitOptimizationTips: "Tips Optimalisasi Keuntungan Penjual",
    standardEtsyFeeExplained: "Struktur Biaya Standar Etsy Dijelaskan",

    monthlyEstimation: "Estimasi Bulanan",
    totalBlazeCost: "Total Biaya Blaze",
    quickCostIndicator: "Indikator Biaya Cepat",
    firebaseSparkFreeTier: "Tingkat Gratis Firebase Spark",
    blazePayAsYouGo: "Paket Bayar Sesuai Penggunaan Blaze",
    firebaseService: "Layanan Firebase",
    blazePlanFreeQuota: "Kuota Gratis Paket Blaze",
    blazePlanExcessPricing: "Tarif Kelebihan Paket Blaze",
    optimizeReadsWrites: "Optimalkan Operasi Baca dan Tulis",
    mitigateColdStarts: "Kurangi Cold Start dan Waktu Habis",
    knowWhenToUseRtdb: "Kapan Menggunakan RTDB",

    prepaymentBoosterBenefits: "Manfaat Pelunasan Lebih Awal",
    costBalance: "Keseimbangan Biaya",
    splitRatio: "Rasio Pembagian",
    contributionChartLegend: "Legenda Diagram Kontribusi",
    principalRepayment: "Pelunasan Pokok",
    interestPaymentBurden: "Beban Pembayaran Bunga",
    extraPrepay: "Pembayaran Ekstra",

    assetCumulativeDistribution: "Distribusi Kumulatif Aset",
    initialPrincipal: "Pokok Awal",
    depositedAdditions: "Tambahan Disetor",
    totalYield: "Total Hasil Bunga",
    startingBalance: "Saldo Awal",
    annualAdditions: "Tambahan Tahunan",
    compoundInterest: "Bunga Majemuk",
    endingWealthBalance: "Saldo Kekayaan Akhir",
  },

  // 12. Vietnamese (vi)
  vi: {
    arpdauFormulaApplied: "Công Thức Đã Áp Dụng",
    proTipForArpdau: "Mẹo Chuyên Nghiệp Cho ARPDAU",
    combinedArpdauForecast: "Dự Báo ARPDAU Kết Hợp",
    revenueMix: "Cơ Cấu Doanh Thu",
    adsArpdau: "ARPDAU Quảng Cáo",
    iapArpdau: "ARPDAU Mua Trong Ứng Dụng",
    subArpdau: "ARPDAU Gói Đăng Ký",
    appCategories: "Danh Mục Ứng Dụng",
    targetArpdau: "ARPDAU Mục Tiêu",

    priceListedOnEtsy: "Giá niêm yết trên Etsy và các khoản phụ thu của người mua",
    etsyOffsiteAdsFee: "Phí Quảng Cáo Ngoài Trang Etsy",
    sellerProfitOptimizationTips: "Mẹo Tối Ưu Lợi Nhuận Người Bán",
    standardEtsyFeeExplained: "Giải Thích Biểu Phí Tiêu Chuẩn Của Etsy",

    monthlyEstimation: "Ước Tính Hàng Tháng",
    totalBlazeCost: "Tổng Chi Phí Blaze",
    quickCostIndicator: "Chỉ Số Chi Phí Nhanh",
    firebaseSparkFreeTier: "Gói Miễn Phí Firebase Spark",
    blazePayAsYouGo: "Gói Trả Theo Dung Lượng Blaze",
    firebaseService: "Dịch Vụ Firebase",
    blazePlanFreeQuota: "Hạn Mức Miễn Phí Gói Blaze",
    blazePlanExcessPricing: "Đơn Giá Vượt Hạn Mức Blaze",
    optimizeReadsWrites: "Tối Ưu Thao Tác Đọc và Ghi",
    mitigateColdStarts: "Giảm Thiểu Khởi Động Nguội và Quá Giờ",
    knowWhenToUseRtdb: "Khi Nào Nên Dùng RTDB",

    prepaymentBoosterBenefits: "Lợi Ích Của Việc Trả Nợ Trước Hạn",
    costBalance: "Cân Đối Chi Phí",
    splitRatio: "Tỷ Lệ Phân Chia",
    contributionChartLegend: "Chú Giải Biểu Đồ Đóng Góp",
    principalRepayment: "Trả Nợ Gốc",
    interestPaymentBurden: "Gánh Nặng Tiền Lãi",
    extraPrepay: "Trả Thêm Trước Hạn",

    assetCumulativeDistribution: "Phân Phối Tài Sản Tích Lũy",
    initialPrincipal: "Vốn Gốc Ban Đầu",
    depositedAdditions: "Tiền Nạp Thêm",
    totalYield: "Tổng Lợi Nhuận Lãi",
    startingBalance: "Số Dư Đầu Kỳ",
    annualAdditions: "Nạp Thêm Hàng Năm",
    compoundInterest: "Lãi Kép",
    endingWealthBalance: "Số Dư Tài Sản Cuối Kỳ",
  },

  // 13. Arabic (ar)
  ar: {
    arpdauFormulaApplied: "المعادلة المطبقة",
    proTipForArpdau: "نصيحة احترافية لـ ARPDAU",
    combinedArpdauForecast: "توقعات ARPDAU المجمعة",
    revenueMix: "مزيج الإيرادات",
    adsArpdau: "ARPDAU الإعلانات",
    iapArpdau: "ARPDAU المشتريات داخل التطبيق",
    subArpdau: "ARPDAU الاشتراكات",
    appCategories: "فئات التطبيقات",
    targetArpdau: "ARPDAU المستهدف",

    priceListedOnEtsy: "السعر المدرج على Etsy ومدفوعات المشتري الإضافية",
    etsyOffsiteAdsFee: "رسوم إعلانات Etsy الخارجية",
    sellerProfitOptimizationTips: "نصائح تحسين أرباح البائع",
    standardEtsyFeeExplained: "شرح هيكل رسوم Etsy القياسي",

    monthlyEstimation: "التقدير الشهري",
    totalBlazeCost: "إجمالي تكلفة Blaze",
    quickCostIndicator: "مؤشر التكلفة السريع",
    firebaseSparkFreeTier: "مستوى Firebase Spark المجاني",
    blazePayAsYouGo: "خطة Blaze للدفع حسب الاستخدام",
    firebaseService: "خدمة Firebase",
    blazePlanFreeQuota: "الحصة المجانية في خطة Blaze",
    blazePlanExcessPricing: "تسعير الفائض في خطة Blaze",
    optimizeReadsWrites: "تحسين عمليات القراءة والكتابة",
    mitigateColdStarts: "تقليل البدايات الباردة والمهلات",
    knowWhenToUseRtdb: "متى تستخدم RTDB",

    prepaymentBoosterBenefits: "مزايا السداد المبكر",
    costBalance: "توازن التكلفة",
    splitRatio: "نسبة التقسيم",
    contributionChartLegend: "دليل مخطط المساهمة",
    principalRepayment: "سداد أصل المبلغ",
    interestPaymentBurden: "عبء دفع الفوائد",
    extraPrepay: "سداد إضافي مبكر",

    assetCumulativeDistribution: "التوزيع التراكمي للأصول",
    initialPrincipal: "رأس المال الأولي",
    depositedAdditions: "الإيداعات الإضافية",
    totalYield: "إجمالي العائد",
    startingBalance: "الرصيد الافتتاحي",
    annualAdditions: "الإيداعات السنوية",
    compoundInterest: "الفائدة المركبة",
    endingWealthBalance: "رصيد الثروة النهائي",
  },

  // 14. Korean (ko)
  ko: {
    arpdauFormulaApplied: "적용된 공식",
    proTipForArpdau: "ARPDAU 최적화 팁",
    combinedArpdauForecast: "통합 ARPDAU 예측",
    revenueMix: "수익 구성",
    adsArpdau: "광고 ARPDAU",
    iapArpdau: "인앱결제 ARPDAU",
    subArpdau: "구독 ARPDAU",
    appCategories: "앱 카테고리",
    targetArpdau: "목표 ARPDAU",

    priceListedOnEtsy: "Etsy 등록 가격 및 구매자 추가 결제액",
    etsyOffsiteAdsFee: "Etsy 외부 광고 수수료",
    sellerProfitOptimizationTips: "판매자 수익 최적화 팁",
    standardEtsyFeeExplained: "Etsy 표준 수수료 체계 안내",

    monthlyEstimation: "월별 예상치",
    totalBlazeCost: "Blaze 총 비용",
    quickCostIndicator: "비용 요약 지표",
    firebaseSparkFreeTier: "Firebase Spark 무료 요금제",
    blazePayAsYouGo: "Blaze 종량제 요금제",
    firebaseService: "Firebase 서비스",
    blazePlanFreeQuota: "Blaze 요금제 무료 할당량",
    blazePlanExcessPricing: "Blaze 초과 사용 요금",
    optimizeReadsWrites: "읽기 및 쓰기 최적화",
    mitigateColdStarts: "콜드 스타트 및 타임아웃 감소",
    knowWhenToUseRtdb: "RTDB 활용 시점",

    prepaymentBoosterBenefits: "중도상환 절감 혜택",
    costBalance: "비용 밸런스",
    splitRatio: "비율 구성",
    contributionChartLegend: "기여도 차트 범례",
    principalRepayment: "원금 상환",
    interestPaymentBurden: "이자 부담",
    extraPrepay: "추가 중도상환",

    assetCumulativeDistribution: "자산 누적 분포",
    initialPrincipal: "초기 원금",
    depositedAdditions: "추가 납입액",
    totalYield: "총 복리 수익",
    startingBalance: "기초 잔액",
    annualAdditions: "연간 추가 납입",
    compoundInterest: "복리 이자",
    endingWealthBalance: "최종 자산 잔액",
  },

  // 15. Turkish (tr)
  tr: {
    arpdauFormulaApplied: "Uygulanan Formül",
    proTipForArpdau: "ARPDAU için İpucu",
    combinedArpdauForecast: "Birleşik ARPDAU Tahmini",
    revenueMix: "Gelir Dağılımı",
    adsArpdau: "Reklam ARPDAU",
    iapArpdau: "Uygulama İçi Satın Alma ARPDAU",
    subArpdau: "Abonelik ARPDAU",
    appCategories: "Uygulama Kategorileri",
    targetArpdau: "Hedef ARPDAU",

    priceListedOnEtsy: "Etsy'de listelenen fiyat ve ek alıcı ödemeleri",
    etsyOffsiteAdsFee: "Etsy Site Dışı Reklam Ücreti",
    sellerProfitOptimizationTips: "Satıcı Kârı Optimizasyon İpuçları",
    standardEtsyFeeExplained: "Standart Etsy Ücret Yapısı Açıklaması",

    monthlyEstimation: "Aylık Tahmin",
    totalBlazeCost: "Toplam Blaze Maliyeti",
    quickCostIndicator: "Hızlı Maliyet Göstergesi",
    firebaseSparkFreeTier: "Ücretsiz Firebase Spark Paketi",
    blazePayAsYouGo: "Kullandıkça Öde Blaze Planı",
    firebaseService: "Firebase Hizmeti",
    blazePlanFreeQuota: "Blaze Planı Ücretsiz Kotası",
    blazePlanExcessPricing: "Blaze Planı Kota Aşım Ücreti",
    optimizeReadsWrites: "Okuma ve Yazmaları Optimize Edin",
    mitigateColdStarts: "Soğuk Başlatma ve Zaman Aşımlarını Azaltın",
    knowWhenToUseRtdb: "RTDB Ne Zaman Kullanılmalı",

    prepaymentBoosterBenefits: "Erken Ödeme Tasarruf Avantajları",
    costBalance: "Maliyet Dengesi",
    splitRatio: "Bölünme Oranı",
    contributionChartLegend: "Katkı Grafiği Açıklaması",
    principalRepayment: "Anapara Geri Ödemesi",
    interestPaymentBurden: "Faiz Ödeme Yükü",
    extraPrepay: "Ekstra Erken Ödeme",

    assetCumulativeDistribution: "Kümülatif Varlık Dağılımı",
    initialPrincipal: "Başlangıç Anaparası",
    depositedAdditions: "Yatırılan Ek Tutarlar",
    totalYield: "Toplam Getiri",
    startingBalance: "Başlangıç Bakiyesi",
    annualAdditions: "Yıllık Eklemeler",
    compoundInterest: "Bileşik Faiz",
    endingWealthBalance: "Nihai Varlık Bakiyesi",
  },
};
