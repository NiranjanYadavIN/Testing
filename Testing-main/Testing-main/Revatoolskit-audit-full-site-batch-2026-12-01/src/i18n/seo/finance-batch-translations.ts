import { LocalizedToolMeta } from "./pilot-translations";
import { EXCHANGE_1031_SEO_MAP } from "./exchange-1031-seo";

// ==========================================
// 1. SPANISH (es) - Batch 6.2: Finance & Investment Calculators
// ==========================================
export const FINANCE_TOOLS_6_2_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.es,
  "loan-calculator": {
    name: "Calculadora de Préstamos e Hipotecas",
    description: "Calcula cuotas mensuales (EMI), intereses totales y el calendario de amortización detallado de tus préstamos o hipotecas.",
    seoTitle: "Calculadora de Préstamos e Hipotecas Online - Cuota Mensual y Amortización",
    metaDescription: "Calcula la cuota mensual de tu préstamo personal, hipoteca o crédito de auto. Tabla de amortización completa e intereses totales.",
    h1Heading: "Calculadora de Préstamos y Amortización Online",
    shortIntro: "Calcula con precisión el pago mensual de tu préstamo, el coste total en intereses y el desglose de amortización mes a mes.",
    features: [
      "Cálculo de cuota mensual fija (sistema de amortización francés/progresivo)",
      "Desglose detallado de amortización de capital e intereses acumulados",
      "Soporte para préstamos personales, hipotecarios y créditos vehiculares",
      "Gráfico y tabla comparativa del coste total del financiamiento"
    ],
    howToUseSteps: [
      "Introduce el importe total del préstamo solicitado.",
      "Especifica el tipo de interés anual (TIN / APR).",
      "Indica el plazo de amortización en años o meses para ver la cuota mensual calculada."
    ]
  },
  "compound-interest-calculator": {
    name: "Calculadora de Interés Compuesto",
    description: "Calcula el crecimiento exponencial de tus inversiones, ahorros y patrimonio a lo largo del tiempo con aportaciones periódicas.",
    seoTitle: "Calculadora de Interés Compuesto Online - Inversiones y Ahorro a Futuro",
    metaDescription: "Calcula el interés compuesto de tus ahorros e inversiones. Simula aportaciones mensuales, rentabilidad anual y crecimiento patrimonial.",
    h1Heading: "Calculadora de Interés Compuesto y Crecimiento Patrimonial",
    shortIntro: "Descubre el poder del interés compuesto en tus finanzas personales y visualiza cuánto crecerá tu dinero a largo plazo.",
    features: [
      "Simulación con capital inicial y aportaciones periódicas (mensuales o anuales)",
      "Opciones de frecuencia de capitalización (mensual, trimestral, anual)",
      "Proyección de rentabilidad y desglose entre capital aportado e intereses generados",
      "Gráficos visuales de evolución patrimonial a largo plazo"
    ],
    howToUseSteps: [
      "Introduce tu depósito inicial o capital de partida.",
      "Indica la aportación mensual o periódica y el tipo de interés anual esperado.",
      "Selecciona el horizonte temporal en años para ver la proyección completa."
    ]
  },
  "tip-calculator": {
    name: "Calculadora de Propinas y Cuenta Dividida",
    description: "Calcula fácilmente la propina adecuada en restaurantes y servicios, y divide el total de la cuenta entre amigos o comensales.",
    seoTitle: "Calculadora de Propinas Online - Dividir Cuenta de Restaurante entre Amigos",
    metaDescription: "Calcula la propina ideal y divide la cuenta del restaurante entre varias personas. Rápido, exacto y con soporte para redondeo.",
    h1Heading: "Calculadora de Propinas y División de Cuentas",
    shortIntro: "Calcula la propina perfecta para tu servicio y divide la factura equitativamente entre todos los acompañantes al instante.",
    features: [
      "Porcentajes de propina estándar rápidos (10%, 15%, 18%, 20%) y personalizados",
      "División automática del total por comensal o persona",
      "Opción de redondeo al alza para pagos en efectivo sencillos",
      "Cálculo claro de importe de propina, total acumulado y coste individual"
    ],
    howToUseSteps: [
      "Ingresa el total de la factura o cuenta del restaurante.",
      "Selecciona el porcentaje de propina que deseas dejar.",
      "Especifica el número de personas para calcular la cuota que paga cada una."
    ]
  },
  "salary-calculator": {
    name: "Calculadora de Salario Neto y Bruto",
    description: "Convierte tu salario bruto a salario neto estimado tras deducciones fiscales, seguridad social e impuestos sobre la renta.",
    seoTitle: "Calculadora de Salario Bruto a Neto Online - Sueldo Mensual y Anual",
    metaDescription: "Calcula tu sueldo neto a partir del salario bruto anual o mensual. Estima retenciones de IRPF, impuestos y cotizaciones a la seguridad social.",
    h1Heading: "Calculadora de Salario Neto y Nómina",
    shortIntro: "Conoce exactamente cuánto dinero recibirás en tu cuenta bancaria cada mes tras deducir impuestos y cotizaciones salariales.",
    features: [
      "Conversión bidireccional entre salario bruto anual, mensual, semanal y por hora",
      "Estimación de deducciones por impuestos sobre la renta (IRPF/Tax) y seguridad social",
      "Desglose detallado del salario neto real disponible",
      "Comparador de ofertas de empleo y subidas salariales"
    ],
    howToUseSteps: [
      "Introduce tu salario bruto anual o mensual pactado.",
      "Ajusta los parámetros de deducciones fiscales estimadas de tu país.",
      "Obtén el salario neto estimado a percibir mensualmente en tu nómina."
    ]
  },
  "roi-calculator": {
    name: "Calculadora de ROI (Retorno de Inversión)",
    description: "Calcula la rentabilidad porcentual del retorno de inversión (ROI), el beneficio neto y la tasa de rendimiento anualizada de tus proyectos.",
    seoTitle: "Calculadora de ROI Online - Calcular Retorno de Inversión y Rentabilidad",
    metaDescription: "Calcula el Retorno de Inversión (ROI) y beneficio neto de campañas de marketing, negocios e inversiones financieras con fórmulas claras.",
    h1Heading: "Calculadora de ROI (Retorno de Inversión) y Beneficio",
    shortIntro: "Mide el éxito financiero y la rentabilidad porcentual de cualquier negocio, campaña de marketing o inversión de capital.",
    features: [
      "Cálculo directo del porcentaje de ROI (Return on Investment)",
      "Cálculo de ganancia neta o beneficio total generado",
      "Soporte para tasa de rendimiento anualizada (CAGR / Annualized ROI)",
      "Fórmula financiera estándar y análisis del coste vs. ingresos"
    ],
    howToUseSteps: [
      "Introduce el coste inicial o inversión total realizada.",
      "Ingresa los ingresos generados o el valor final obtenido.",
      "Visualiza el porcentaje de ROI y el beneficio neto en dinero."
    ]
  }
};

// ==========================================
// 2. PORTUGUESE (pt) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.pt,
  "loan-calculator": {
    name: "Calculadora de Financiamento e Empréstimos",
    description: "Calcule parcelas mensais, juros totais e a tabela de amortização completa para empréstimos pessoais, imobiliários ou de veículos.",
    seoTitle: "Calculadora de Empréstimos e Financiamento Online - Parcelas e Juros",
    metaDescription: "Simule financiamentos imobiliários, empréstimos pessoais e de veículos. Calcule o valor da parcela mensal e o custo total em juros.",
    h1Heading: "Calculadora de Financiamento e Empréstimos Online",
    shortIntro: "Simule qualquer modalidade de crédito e saiba na hora o valor das parcelas mensais, juros totais e evolução do saldo devedor.",
    features: [
      "Cálculo da parcela mensal fixa (Tabela Price / Amortização)",
      "Detalhamento claro entre amortização do principal e juros pagos",
      "Suporte a crédito pessoal, imobiliário e financiamento automotivo",
      "Gráfico do custo total e saldo devedor ao longo do tempo"
    ],
    howToUseSteps: [
      "Digite o valor total do empréstimo ou financiamento pretendido.",
      "Informe a taxa de juros anual ou mensal aplicada.",
      "Indique o prazo de pagamento em meses ou anos para calcular as parcelas."
    ]
  },
  "compound-interest-calculator": {
    name: "Calculadora de Juros Compostos",
    description: "Calcule a evolução patrimonial dos seus investimentos e poupança ao longo do tempo com aportes mensais e juros compostos.",
    seoTitle: "Calculadora de Juros Compostos Online - Simulação de Investimentos e Aportes",
    metaDescription: "Simule o rendimento dos seus investimentos com juros compostos. Calcule o valor futuro com aportes mensais e taxa de rentabilidade.",
    h1Heading: "Calculadora de Juros Compostos e Rendimentos",
    shortIntro: "Descubra o potencial multiplicador dos juros compostos para planejar sua independência financeira e metas de longo prazo.",
    features: [
      "Simulação com aporte inicial e contribuições mensais regulares",
      "Diferentes frequências de capitalização dos juros",
      "Separação transparente entre o valor investido do próprio bolso e os juros acumulados",
      "Projeção gráfica do crescimento patrimonial ano a ano"
    ],
    howToUseSteps: [
      "Informe o valor inicial investido.",
      "Digite o valor do aporte mensal e a taxa de juros anual esperada.",
      "Selecione o prazo em anos para visualizar a evolução do patrimônio."
    ]
  },
  "tip-calculator": {
    name: "Calculadora de Gorjeta e Divisão de Conta",
    description: "Calcule o valor da gorjeta (10% do garçom) e divida a conta do restaurante ou bar de forma justa e igualitária entre amigos.",
    seoTitle: "Calculadora de Gorjeta Online - Dividir Conta de Restaurante",
    metaDescription: "Calcule a gorjeta do garçom e divida a conta do bar ou restaurante por pessoa com rapidez, precisão e opções de arredondamento.",
    h1Heading: "Calculadora de Gorjeta e Divisão de Conta de Restaurante",
    shortIntro: "Calcule a taxa de serviço ideal e descubra instantaneamente quanto cada amigo deve pagar na divisão da conta.",
    features: [
      "Porcentagens de serviço rápidas (10%, 12%, 15%) ou personalizadas",
      "Divisão automática e igualitária do valor total por número de pessoas",
      "Opção de arredondamento de valores para facilitar pagamentos em dinheiro ou Pix",
      "Resumo claro: valor da gorjeta, total geral e custo por pessoa"
    ],
    howToUseSteps: [
      "Insira o valor total da conta do estabelecimento.",
      "Selecione a porcentagem de gorjeta ou taxa de serviço desejada.",
      "Informe a quantidade de pessoas para ver o valor individual a pagar."
    ]
  },
  "salary-calculator": {
    name: "Calculadora de Salário Líquido (CLT e PJ)",
    description: "Converta seu salário bruto em salário líquido estimado após descontos de INSS, Imposto de Renda Retido na Fonte (IRRF) e benefícios.",
    seoTitle: "Calculadora de Salário Líquido Online - Descontos de INSS e IRRF",
    metaDescription: "Calcule seu salário líquido a partir do salário bruto. Veja a estimativa de descontos do INSS, IRRF e quanto sobra no seu bolso todo mês.",
    h1Heading: "Calculadora de Salário Líquido e Holerite",
    shortIntro: "Descubra quanto dinheiro vai cair de verdade na sua conta bancária após os descontos obrigatórios na folha de pagamento.",
    features: [
      "Conversão prática entre salário bruto e valor líquido a receber",
      "Estimativa de faixas de desconto para previdência social e imposto de renda",
      "Detalhamento de proventos e descontos mensais",
      "Ferramenta perfeita para comparar propostas de emprego e reajustes"
    ],
    howToUseSteps: [
      "Digite o valor do seu salário bruto mensal ou anual.",
      "Informe as deduções ou número de dependentes se aplicável.",
      "Visualize o salário líquido final estimado no seu holerite."
    ]
  },
  "roi-calculator": {
    name: "Calculadora de ROI (Retorno sobre Investimento)",
    description: "Calcule a porcentagem de retorno sobre investimento (ROI), lucro líquido e taxa de eficiência financeira de projetos e campanhas.",
    seoTitle: "Calculadora de ROI Online - Retorno sobre Investimento e Lucratividade",
    metaDescription: "Calcule o ROI e a taxa de rentabilidade de projetos, campanhas de marketing e negócios com fórmulas financeiras simples e precisas.",
    h1Heading: "Calculadora de Retorno sobre Investimento (ROI)",
    shortIntro: "Avalie a rentabilidade e o lucro gerado por qualquer investimento financeiro, negócio ou ação de marketing digital.",
    features: [
      "Cálculo direto da porcentagem de Retorno sobre Investimento (ROI)",
      "Cálculo do lucro líquido monetário gerado pelo projeto",
      "Compatível com análises financeiras de curto e longo prazo",
      "Fórmula transparente comparando custos totais e receita gerada"
    ],
    howToUseSteps: [
      "Insira o custo total do investimento realizado.",
      "Digite a receita total obtida ou ganho financeiro bruto.",
      "Veja instantaneamente o percentual de ROI e o lucro líquido obtido."
    ]
  }
};

// ==========================================
// 3. GERMAN (de) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.de,
  "loan-calculator": {
    name: "Kreditrechner & Tilgungsrechner",
    description: "Berechnen Sie monatliche Raten, Gesamtzinsen und den vollständigen Tilgungsplan für Ratenkredite, Baufinanzierungen oder Autokredite.",
    seoTitle: "Kreditrechner Kostenlos Online - Monatsrate, Zinsen & Tilgungsplan",
    metaDescription: "Online Kreditrechner: Berechnen Sie Monatsraten, Gesamtkosten und Zinsen für Ratenkredite und Immobilienfinanzierungen mit Tilgungsplan.",
    h1Heading: "Kreditrechner & Tilgungsrechner Online",
    shortIntro: "Berechnen Sie transparent Ihre monatliche Kreditrate, die Zinskosten und den detaillierten Verlauf der Restschuld.",
    features: [
      "Berechnung von Annuitäten und monatlichen festen Raten",
      "Detaillierter Tilgungsplan mit Aufteilung in Zins- und Tilgungsanteil",
      "Geeignet für Konsumentenkredite, Autokredite und Baufinanzierungen",
      "Übersichtliche Gesamtkosten- und Zinsanalyse über die gesamte Laufzeit"
    ],
    howToUseSteps: [
      "Geben Sie den gewünschten Kreditbetrag (Nettodarlehensbetrag) ein.",
      "Tragen Sie den jährlichen Sollzins (effektiven Jahreszins) ein.",
      "Wählen Sie die Laufzeit in Jahren oder Monaten aus, um die Monatsrate zu ermitteln."
    ]
  },
  "compound-interest-calculator": {
    name: "Zinseszinsrechner",
    description: "Berechnen Sie das exponentielle Vermögenswachstum durch den Zinseszinseffekt bei Geldanlagen und Sparplänen mit regelmäßigen Einzahlungen.",
    seoTitle: "Zinseszinsrechner Online - Vermögensaufbau & Zinseszins Berechnen",
    metaDescription: "Berechnen Sie den Zinseszinseffekt für Ihre Geldanlage. Ermitteln Sie das Endkapital mit monatlichen Sparraten und Zinssatz.",
    h1Heading: "Zinseszinsrechner & Vermögenswachstums-Planer",
    shortIntro: "Nutzen Sie die Kraft des Zinseszinses für Ihre finanzielle Zukunft und sehen Sie, wie Ihr Kapital über die Jahre exponentiell wächst.",
    features: [
      "Berechnung mit Anfangskapital und monatlichen Sparraten",
      "Flexible Zinsperioden (jährlich, monatlich, quartalsweise)",
      "Transparente Aufteilung zwischen Eigenleistung (Einzahlungen) und Zinserträgen",
      "Grafische Darstellung des langfristigen Vermögensverlaufs"
    ],
    howToUseSteps: [
      "Geben Sie Ihr Startkapital (Einmalanlage) ein.",
      "Geben Sie die monatliche Sparrate und den erwarteten Jahreszinssatz an.",
      "Wählen Sie die Anlagedauer in Jahren, um die Kapitalentwicklung zu sehen."
    ]
  },
  "tip-calculator": {
    name: "Trinkgeldrechner & Rechnungs-Teiler",
    description: "Berechnen Sie das passende Trinkgeld im Restaurant und teilen Sie die Gesamtrechnung fair und unkompliziert unter Freunden auf.",
    seoTitle: "Trinkgeldrechner Online - Trinkgeld Berechnen & Rechnung Teilen",
    metaDescription: "Berechnen Sie das Trinkgeld für Restaurants und teilen Sie die Rechnung pro Person auf. Schnell, präzise und mit Aufrundungsfunktion.",
    h1Heading: "Trinkgeldrechner & Rechnungs-Aufteiler",
    shortIntro: "Ermitteln Sie im Handumdrehen den angemessenen Trinkgeldbetrag und teilen Sie Restaurantrechnungen gerecht auf alle Gäste auf.",
    features: [
      "Schnellauswahl gängiger Trinkgeldsätze (5%, 10%, 15%) sowie individuelle Eingabe",
      "Automatische Berechnung des Betrags pro Person",
      "Praktische Aufrundungsfunktion für einfache Bar- oder Kartenzahlungen",
      "Klare Aufschlüsselung von Rechnungsbetrag, Trinkgeld und Gesamtsumme"
    ],
    howToUseSteps: [
      "Geben Sie den Rechnungsbetrag der Gastronomie ein.",
      "Wählen Sie den gewünschten Trinkgeld-Prozentsatz.",
      "Geben Sie die Anzahl der Personen an, um den Pro-Kopf-Betrag zu erhalten."
    ]
  },
  "salary-calculator": {
    name: "Brutto-Netto-Gehaltsrechner",
    description: "Rechnen Sie Ihr Bruttogehalt in das geschätzte Nettogehalt nach Abzug von Lohnsteuer, Solidaritätszuschlag und Sozialabgaben um.",
    seoTitle: "Brutto Netto Rechner Online - Gehalt, Lohnsteuer & Abzüge Berechnen",
    metaDescription: "Kostenloser Brutto-Netto-Rechner: Ermitteln Sie Ihr monatliches und jährliches Nettogehalt nach Steuern und Sozialabgaben.",
    h1Heading: "Brutto-Netto-Gehaltsrechner Online",
    shortIntro: "Erfahren Sie genau, wie viel Geld von Ihrem Bruttolohn nach Abzug von Steuern und Sozialabgaben auf Ihrem Bankkonto landet.",
    features: [
      "Schnelle Umrechnung zwischen Jahres-, Monats-, Wochen- und Stundenlohn",
      "Berücksichtigung von Steuer- und Sozialversicherungsabzügen",
      "Detaillierte Übersicht über das tatsächliche Nettoeinkommen",
      "Ideal für Gehaltsverhandlungen und Jobangebots-Vergleiche"
    ],
    howToUseSteps: [
      "Tragen Sie Ihr vereinbartes Bruttogehalt (monatlich oder jährlich) ein.",
      "Wählen Sie Ihre relevanten steuerlichen Rahmenbedingungen.",
      "Erhalten Sie die übersichtliche Aufstellung Ihres geschätzten Nettogehalts."
    ]
  },
  "roi-calculator": {
    name: "ROI Rechner (Return on Investment)",
    description: "Berechnen Sie die prozentuale Kapitalrendite (ROI), den Nettogewinn und die wirtschaftliche Rentabilität Ihrer Investitionen.",
    seoTitle: "ROI Rechner Online - Return on Investment & Kapitalrendite Berechnen",
    metaDescription: "Berechnen Sie den Return on Investment (ROI) und Nettogewinn für Marketingkampagnen, Unternehmen und Investitionen mit exakten Formeln.",
    h1Heading: "ROI Rechner (Return on Investment) & Rentabilität",
    shortIntro: "Messung des finanziellen Erfolgs und der Rendite für unternehmerische Investitionen, Immobilien oder Marketingaktivitäten.",
    features: [
      "Direkte Berechnung des prozentualen ROI (Return on Investment)",
      "Ermittlung des absoluten Nettogewinns der Investition",
      "Transparente Gegenüberstellung von Investitionskosten und erzieltem Ertrag",
      "Standardisierte finanzmathematische Formeln für verlässliche Entscheidungen"
    ],
    howToUseSteps: [
      "Geben Sie die ursprünglichen Kosten der Investition ein.",
      "Geben Sie den erzielten Gesamtumsatz oder den Endwert der Anlage ein.",
      "Lesen Sie den ROI-Prozentsatz sowie den erzielten Reingewinn sofort ab."
    ]
  }
};

// ==========================================
// 4. FRENCH (fr) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.fr,
  "loan-calculator": {
    name: "Calculateur de Prêt et Crédit Immobilier",
    description: "Calculez vos mensualités de remboursement, le coût total des intérêts et le tableau d'amortissement de votre prêt personnel ou immobilier.",
    seoTitle: "Simulateur de Prêt et Crédit Online - Calcul Mensualités & Amortissement",
    metaDescription: "Simulez vos emprunts et crédits en ligne. Calculez les mensualités, le montant total des intérêts et découvrez le tableau d'amortissement.",
    h1Heading: "Simulateur de Prêt et Tableau d'Amortissement",
    shortIntro: "Estimez précisément vos mensualités de remboursement, le coût global du crédit et l'évolution du capital restant dû.",
    features: [
      "Calcul des mensualités constantes de crédit (prêt amortissable)",
      "Tableau d'amortissement détaillé séparant capital remboursé et intérêts",
      "Adapté aux prêts personnels, crédits auto et emprunts immobiliers",
      "Bilan financier complet du coût total de votre financement"
    ],
    howToUseSteps: [
      "Indiquez le montant total du capital emprunté.",
      "Renseignez le taux d'intérêt annuel (TAEG ou taux nominal).",
      "Précisez la durée de remboursement en années ou en mois pour voir la mensualité."
    ]
  },
  "compound-interest-calculator": {
    name: "Calculateur d'Intérêts Composés",
    description: "Calculez la croissance exponentielle de votre épargne et de vos investissements financiers grâce à l'effet des intérêts composés.",
    seoTitle: "Calculateur d'Intérêts Composés en Ligne - Épargne et Rendement",
    metaDescription: "Calculez les intérêts composés de vos placements financiers. Simulez vos versements mensuels, taux de rendement et valorisation finale.",
    h1Heading: "Calculateur d'Intérêts Composés et Valorisation du Capital",
    shortIntro: "Visualisez l'impact des intérêts composés sur vos placements à long terme et planifiez votre indépendance financière.",
    features: [
      "Simulation combinant capital initial et versements périodiques réguliers",
      "Choix de la fréquence de capitalisation des gains (mensuelle, annuelle)",
      "Distinction claire entre les montants investis par vos soins et les intérêts générés",
      "Projection graphique claire de l'évolution de votre patrimoine"
    ],
    howToUseSteps: [
      "Entrez votre montant de départ (dépôt initial).",
      "Indiquez votre versement mensuel et le taux d'intérêt annuel espéré.",
      "Sélectionnez la durée de placement en années pour afficher la progression."
    ]
  },
  "tip-calculator": {
    name: "Calculateur de Pourboire et Partage d'Addition",
    description: "Calculez le pourboire adapté au restaurant et partagez facilement et équitablement l'addition entre convives ou amis.",
    seoTitle: "Calculateur de Pourboire Online - Partager l'Addition de Restaurant",
    metaDescription: "Calculez le montant du pourboire et divisez la note de restaurant par personne facilement. Outil rapide avec option d'arrondi.",
    h1Heading: "Calculateur de Pourboire et Partage de la Note",
    shortIntro: "Déterminez le pourboire adéquat et divisez instantanément la facture du restaurant équitablement entre tous les invités.",
    features: [
      "Pourcentages prédéfinis rapides (10%, 15%, 20%) et saisie libre",
      "Partage automatique de la note totale par personne",
      "Option d'arrondi à l'euro supérieur pour faciliter les paiements",
      "Récapitulatif transparent : montant du pourboire, total TTC et part individuelle"
    ],
    howToUseSteps: [
      "Saisissez le montant total de l'addition du restaurant.",
      "Choisissez le pourcentage de pourboire que vous souhaitez laisser.",
      "Indiquez le nombre de personnes pour calculer le montant dû par chacun."
    ]
  },
  "salary-calculator": {
    name: "Calculateur Salaire Brut en Net",
    description: "Convertissez votre salaire brut en salaire net perçu après déduction des cotisations sociales salariales et prélèvement d'impôts.",
    seoTitle: "Calculateur Salaire Brut en Net Online - Fiche de Paie & Estimation",
    metaDescription: "Estimez votre salaire net mensuel et annuel à partir du montant brut. Calculez les cotisations sociales et votre rémunération réelle.",
    h1Heading: "Calculateur Salaire Brut / Net et Estimation de Rémunération",
    shortIntro: "Découvrez précisément la somme qui sera réellement versée sur votre compte bancaire chaque mois après retenues salariales.",
    features: [
      "Conversion instantanée salaire annuel, mensuel, hebdomadaire et horaire",
      "Estimation des cotisations sociales et prélèvements obligatoires",
      "Ventilation claire des montants bruts et nets",
      "Idéal pour préparer un entretien d'embauche ou une négociation salariale"
    ],
    howToUseSteps: [
      "Entrez votre salaire brut annuel ou mensuel contractuel.",
      "Ajustez les options de statut professionnel si nécessaire.",
      "Consultez immédiatement votre salaire net estimé à recevoir."
    ]
  },
  "roi-calculator": {
    name: "Calculateur de ROI (Retour sur Investissement)",
    description: "Calculez le pourcentage de retour sur investissement (ROI), le gain financier net et la rentabilité globale de vos projets et campagnes.",
    seoTitle: "Calculateur de ROI Online - Calculer le Retour sur Investissement",
    metaDescription: "Calculez le ROI et la rentabilité financière de vos investissements, projets et campagnes marketing grâce à des formules fiables.",
    h1Heading: "Calculateur de ROI (Retour sur Investissement) & Rentabilité",
    shortIntro: "Mesurez la rentabilité financière et les bénéfices nets générés par tout investissement, acquisition ou projet commercial.",
    features: [
      "Calcul direct du taux de Retour sur Investissement en pourcentage (ROI)",
      "Calcul du bénéfice financier net dégagé par l'opération",
      "Analyse comparative rigoureuse des dépenses engagées et des revenus perçus",
      "Formule financière standardisée pour piloter vos investissements"
    ],
    howToUseSteps: [
      "Indiquez le montant total des coûts de l'investissement.",
      "Saisissez le chiffre d'affaires ou la valeur finale obtenue.",
      "Visualisez immédiatement le pourcentage de ROI et le gain net réalisé."
    ]
  }
};
