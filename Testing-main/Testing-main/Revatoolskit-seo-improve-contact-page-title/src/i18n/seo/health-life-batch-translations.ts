import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// 1. SPANISH (es) - Batch 6.3: Health, Fitness & Everyday Life Calculators
// ==========================================
export const HEALTH_LIFE_TOOLS_6_3_ES: Record<string, Partial<LocalizedToolMeta>> = {
  "calorie-calculator": {
    name: "Calculadora de Calorías Diarias (TDEE y BMR)",
    description: "Calcula tus necesidades calóricas diarias, tasa metabólica basal (BMR) y gasto energético diario total (TDEE) para perder grasa o ganar músculo.",
    seoTitle: "Calculadora de Calorías Diarias Online - TDEE, BMR y Déficit Calórico",
    metaDescription: "Calcula cuántas calorías necesitas al día para perder peso, mantenerte o ganar masa muscular con fórmulas científicas precisas (Mifflin-St Jeor).",
    h1Heading: "Calculadora de Calorías Diarias, TDEE y BMR",
    shortIntro: "Calcula tus calorías de mantenimiento y objetivos nutricionales exactos según tu edad, peso, estatura y nivel de actividad física.",
    features: [
      "Cálculo científico de la Tasa Metabólica Basal (BMR) y Gasto Total Diario (TDEE)",
      "Objetivos calóricos personalizados: pérdida de grasa, mantenimiento o volumen muscular",
      "Distribución de macronutrientes recomendada (proteínas, carbohidratos y grasas)",
      "Soporte para fórmulas científicas estándar (Mifflin-St Jeor y Harris-Benedict)"
    ],
    howToUseSteps: [
      "Introduce tu edad, género, peso actual y estatura.",
      "Selecciona tu nivel habitual de actividad física semanal.",
      "Elige tu objetivo (perder peso, mantener o ganar masa muscular) para obtener tu ingesta calórica ideal."
    ]
  },
  "sleep-calculator": {
    name: "Calculadora de Sueño y Ciclos Circadianos",
    description: "Calcula la hora perfecta para acostarte o levantarte según los ciclos naturales de sueño de 90 minutos para despertar con energía.",
    seoTitle: "Calculadora de Sueño Online - Horas de Sueño y Ciclos de 90 Minutos",
    metaDescription: "Calcula a qué hora dormir o despertar para no interrumpir tus fases de sueño profundo. Despierta descansado aprovechando los ciclos de sueño.",
    h1Heading: "Calculadora de Ciclos de Sueño y Descanso Óptimo",
    shortIntro: "Optimiza tus horas de descanso sincronizando tus horarios con los ciclos biológicos de 90 minutos para evitar la fatiga matutina.",
    features: [
      "Cálculo de horas óptimas para despertar si te acuestas ahora mismo",
      "Cálculo de la hora ideal para ir a la cama si tienes que levantarte a una hora fija",
      "Basado en ciclos circadianos naturales de 90 minutos (sueño ligero, profundo y REM)",
      "Considera el tiempo promedio de conciliación del sueño (15 minutos)"
    ],
    howToUseSteps: [
      "Selecciona si deseas calcular tu hora de despertar o la hora recomendada para dormirte.",
      "Indica la hora límite o haz clic en 'Dormir ahora'.",
      "Elige entre los horarios recomendados para completar 5 o 6 ciclos de sueño reparador."
    ]
  },
  "fuel-cost-calculator": {
    name: "Calculadora de Coste de Combustible y Viajes",
    description: "Calcula el consumo de gasolina o diésel, el coste total del combustible y el gasto individual por pasajero para cualquier viaje en carretera.",
    seoTitle: "Calculadora de Combustible y Gasolina - Coste de Viajes en Coche",
    metaDescription: "Calcula cuánto te costará la gasolina o diésel de tu viaje. Estima el consumo por km, coste total del trayecto y división entre pasajeros.",
    h1Heading: "Calculadora de Coste de Combustible y Viajes en Coche",
    shortIntro: "Calcula con total exactitud el dinero que gastarás en combustible para tus trayectos y divide los gastos de viaje de forma justa entre amigos.",
    features: [
      "Cálculo preciso del consumo de combustible según la distancia recorrida (km o millas)",
      "Cálculo del coste total en combustible según el precio por litro o galón",
      "División automática del importe entre el número de pasajeros o acompañantes",
      "Estimación de consumo medio del vehículo (L/100km o MPG)"
    ],
    howToUseSteps: [
      "Introduce la distancia total del viaje en kilómetros.",
      "Indica el consumo medio de tu vehículo (L/100 km) y el precio actual del litro de combustible.",
      "Especifica el número de pasajeros para ver el coste individual por persona."
    ]
  },
  "gpa-calculator": {
    name: "Calculadora de GPA y Promedio Académico",
    description: "Calcula tu promedio de calificaciones universitarias (GPA en escala 4.0 o 5.0) y promedio ponderado por créditos de asignaturas.",
    seoTitle: "Calculadora de GPA Online - Promedio de Calificaciones y Notas Ponderadas",
    metaDescription: "Calcula tu GPA universitario y escolar fácilmente. Compatible con escalas 4.0 y ponderación por créditos de asignaturas.",
    h1Heading: "Calculadora de GPA y Promedio de Notas Universitario",
    shortIntro: "Calcula tu rendimiento académico acumulado con precisión agregando tus asignaturas, créditos y calificaciones.",
    features: [
      "Soporte para sistema estándar de calificaciones (letras A+, A, B, C, D, F y numérico)",
      "Ponderación exacta por número de créditos de cada materia",
      "Cálculo de GPA semestral y GPA acumulado histórico",
      "Posibilidad de añadir y eliminar asignaturas de forma dinámica e ilimitada"
    ],
    howToUseSteps: [
      "Introduce el nombre de la asignatura y el número de créditos que otorga.",
      "Selecciona la calificación obtenida (letra o valor numérico).",
      "Añade todas tus materias para obtener tu GPA final ponderado al instante."
    ]
  },
  "random-picker": {
    name: "Selector Aleatorio y Sorteos (Ruleta de Decisiones)",
    description: "Elige nombres, opciones, ganadores de sorteos o toma decisiones rápidas de manera 100% aleatoria, imparcial y divertida.",
    seoTitle: "Selector Aleatorio Online - Sorteos de Nombres y Ruleta de Decisiones",
    metaDescription: "Herramienta gratuita para elegir al azar entre múltiples opciones o nombres. Generador de sorteos imparciales y ruleta aleatoria.",
    h1Heading: "Selector Aleatorio de Nombres y Opciones Online",
    shortIntro: "Toma decisiones sin dudar o elige ganadores de sorteos y dinámicas con nuestro algoritmo de selección aleatoria justo e imparcial.",
    features: [
      "Generación aleatoria pura e imparcial con algoritmos criptográficamente seguros",
      "Soporte para listas de nombres, números, opciones de texto y sorteos múltiples",
      "Opción de selección única o extracción múltiple sin repetición",
      "Animación dinámica de selección visual y mezcla instantánea"
    ],
    howToUseSteps: [
      "Pega o escribe tu lista de opciones o nombres (uno por línea).",
      "Selecciona la cantidad de ganadores u opciones que deseas elegir.",
      "Pulsa en 'Elegir Aleatoriamente' para ver los resultados de inmediato."
    ]
  }
};

// ==========================================
// 2. PORTUGUESE (pt) - Batch 6.3
// ==========================================
export const HEALTH_LIFE_TOOLS_6_3_PT: Record<string, Partial<LocalizedToolMeta>> = {
  "calorie-calculator": {
    name: "Calculadora de Calorias Diárias (TDEE e TMB)",
    description: "Calcule seu gasto calórico diário, taxa metabólica basal (TMB) e necessidades energéticas para emagrecimento, manutenção ou ganho de massa muscular.",
    seoTitle: "Calculadora de Calorias Diárias Online - TMB, Gasto Calórico e Dieta",
    metaDescription: "Descubra quantas calorias você deve consumir por dia para perder peso, manter ou ganhar massa muscular com fórmulas nutricionais precisas.",
    h1Heading: "Calculadora de Calorias Diárias, TMB e Gasto Energético",
    shortIntro: "Calcule com exatidão sua taxa metabólica basal e calorias ideais para atingir seus objetivos de saúde e boa forma.",
    features: [
      "Cálculo preciso da Taxa Metabólica Basal (TMB) e Gasto Energético Diário Total (TDEE)",
      "Metas calóricas customizadas: déficit calórico, manutenção ou superávit",
      "Distribuição sugerida de macronutrientes (proteínas, carboidratos e gorduras)",
      "Baseado nas consagradadas fórmulas de Mifflin-St Jeor e Harris-Benedict"
    ],
    howToUseSteps: [
      "Informe sua idade, gênero, peso atual e altura.",
      "Selecione seu nível de atividade física semanal habitual.",
      "Defina seu objetivo (emagrecer, manter ou hipertrofia) para ver as calorias diárias recomendadas."
    ]
  },
  "sleep-calculator": {
    name: "Calculadora de Sono e Ciclos Circadianos",
    description: "Calcule a hora perfeita para dormir ou acordar com base nos ciclos naturais de sono de 90 minutos para despertar descansado e disposto.",
    seoTitle: "Calculadora de Sono Online - Horários Ideais e Ciclos de 90 Minutos",
    metaDescription: "Calcule os melhores horários para dormir e acordar sem interromper o sono profundo. Acorde revigorado usando a regra dos ciclos de sono.",
    h1Heading: "Calculadora de Sono e Ciclos Biológicos de Descanso",
    shortIntro: "Programe suas noites de sono sincronizando seus horários aos ciclos de 90 minutos e acorde sem cansaço ou preguiça matinal.",
    features: [
      "Indicação dos melhores horários para despertar se você for dormir agora",
      "Cálculo do horário exato para ir para a cama para acordar na hora desejada",
      "Sincronização com ciclos de 90 minutos (sono leve, sono profundo e sono REM)",
      "Considera os 15 minutos médios necessários para adormecer"
    ],
    howToUseSteps: [
      "Escolha se deseja calcular o horário de despertar ou o horário ideal para se deitar.",
      "Defina o horário limite ou selecione 'Dormir agora'.",
      "Escolha uma das opções com 5 ou 6 ciclos completos para uma noite revitalizante."
    ]
  },
  "fuel-cost-calculator": {
    name: "Calculadora de Combustível e Custo de Viagem",
    description: "Calcule o consumo de gasolina, etanol ou diesel, o custo total do combustível e a divisão de despesas por passageiro para qualquer viagem.",
    seoTitle: "Calculadora de Combustível Online - Gastos de Viagem e Consumo por Km",
    metaDescription: "Simule quanto vai gastar de combustível na sua viagem de carro. Calcule litros gastos, custo total e valor por passageiro facilmente.",
    h1Heading: "Calculadora de Combustível e Gastos de Viagem",
    shortIntro: "Saiba exatamente quanto vai custar abastecer o carro para o seu trajeto e divida as despesas da viagem de forma justa com os amigos.",
    features: [
      "Cálculo preciso de litros consumidos pela distância total (km)",
      "Custo total do combustível com base no preço do litro",
      "Divisão automática das despesas pelo número de passageiros no carro",
      "Compatível com veículos a gasolina, etanol, diesel ou GNV"
    ],
    howToUseSteps: [
      "Informe a distância total da viagem em quilômetros.",
      "Digite a média de consumo do seu carro (km/l) e o preço atual do combustível.",
      "Indique o número de passageiros para calcular o valor que cada um deve pagar."
    ]
  },
  "gpa-calculator": {
    name: "Calculadora de GPA e Média Acadêmica",
    description: "Calcule o seu GPA universitário (escala de 4.0 ou 5.0) e a média ponderada por créditos de disciplinas para intercâmbio e faculdade.",
    seoTitle: "Calculadora de GPA Online - Média Ponderada Universitária e Escolar",
    metaDescription: "Calcule seu GPA acadêmico facilmente. Conversão de notas em conceitos (A, B, C), cálculo ponderado por créditos de matérias e intercâmbio.",
    h1Heading: "Calculadora de GPA e Média Acadêmica Universitária",
    shortIntro: "Acompanhe seu desempenho acadêmico sem complicação somando suas notas, matérias e créditos curriculares.",
    features: [
      "Compatível com sistemas de notas por letras (A+, A, B, C, D, F) e notas numéricas de 0 a 10",
      "Ponderação exata pela quantidade de créditos de cada disciplina",
      "Cálculo de GPA do semestre atual e GPA acumulado do curso todo",
      "Adição e remoção ilimitada de disciplinas e matérias"
    ],
    howToUseSteps: [
      "Insira o nome da disciplina e o número de créditos atribuídos.",
      "Selecione a nota obtida na matéria.",
      "Adicione todas as matérias para obter instantaneamente o seu GPA ponderado."
    ]
  },
  "random-picker": {
    name: "Sorteador Aleatório e Roleta de Nomes",
    description: "Sorteie nomes, números ou opções para tomar decisões rápidas e justas com um gerador aleatório imparcial e seguro.",
    seoTitle: "Sorteador de Nomes Online - Escolha Aleatória e Sorteios Rápidos",
    metaDescription: "Ferramenta gratuita para sortear nomes, opções ou vencedores de concursos. Sorteador confiável, imparcial e fácil de usar.",
    h1Heading: "Sorteador de Nomes e Opções Aleatórias Online",
    shortIntro: "Tome decisões sem indecisão ou realize sorteios justos e transparentes com o nosso algoritmo de seleção randômica.",
    features: [
      "Algoritmo de aleatoriedade pura e imparcial",
      "Suporte a listas personalizadas de nomes, números ou textos livres",
      "Opção de sorteio único ou múltiplos vencedores sem repetição",
      "Visual dinâmico com animação de sorteio instantâneo"
    ],
    howToUseSteps: [
      "Cole ou digite sua lista de opções ou participantes (um por linha).",
      "Escolha a quantidade de itens ou nomes que deseja sortear.",
      "Clique em 'Sortear Agora' para visualizar os resultados."
    ]
  }
};

// ==========================================
// 3. GERMAN (de) - Batch 6.3
// ==========================================
export const HEALTH_LIFE_TOOLS_6_3_DE: Record<string, Partial<LocalizedToolMeta>> = {
  "calorie-calculator": {
    name: "Kalorienbedarfsrechner (TDEE & Grundumsatz)",
    description: "Berechnen Sie Ihren täglichen Kalorienbedarf, Grundumsatz (BMR) und Gesamtenergieumsatz (TDEE) zum Abnehmen, Halten oder Muskelaufbau.",
    seoTitle: "Kalorienrechner Online - Täglicher Kalorienbedarf, BMR & TDEE Berechnen",
    metaDescription: "Kostenloser Kalorienbedarfsrechner: Ermitteln Sie Ihren Grundumsatz und Gesamtenergiebedarf zum Abnehmen oder Muskelaufbau nach Mifflin-St Jeor.",
    h1Heading: "Kalorienbedarfsrechner, BMR & Gesamtumsatz",
    shortIntro: "Ermitteln Sie präzise Ihren täglichen Kalorienverbrauch basierend auf Alter, Körpergewicht, Größe und Ihrem wöchentlichen Aktivitätsgrad.",
    features: [
      "Wissenschaftliche Berechnung von Grundumsatz (BMR) und Gesamtumsatz (TDEE)",
      "Individuelle Kalorienziele: Fettabbau (Defizit), Gewicht halten oder Muskelaufbau (Überschuss)",
      "Empfohlene Makronährstoff-Verteilung (Proteine, Kohlenhydrate und Fette)",
      "Basierend auf validierten Formeln (Mifflin-St Jeor und Harris-Benedict)"
    ],
    howToUseSteps: [
      "Geben Sie Alter, Geschlecht, aktuelles Gewicht und Körpergröße ein.",
      "Wählen Sie Ihr durchschnittliches wöchentliches Aktivitätslevel aus.",
      "Wählen Sie Ihr persönliches Ziel, um die empfohlene tägliche Kalorienmenge zu berechnen."
    ]
  },
  "sleep-calculator": {
    name: "Schlafrechner & Schlafzyklus-Planer",
    description: "Berechnen Sie die ideale Schlafenszeit und Aufstehzeit basierend auf natürlichen 90-Minuten-Schlafzyklen für maximal erholtes Aufwachen.",
    seoTitle: "Schlafrechner Online - Schlafzyklen von 90 Minuten & Optimale Schlafenszeit",
    metaDescription: "Berechnen Sie die perfekte Aufsteh- oder Schlafenszeit. Nutzen Sie natürliche 90-Minuten-Schlafphasen, um morgens fit und ausgeschlafen zu sein.",
    h1Heading: "Schlafrechner & 90-Minuten-Schlafzyklus-Planer",
    shortIntro: "Vermeiden Sie morgendliche Müdigkeit, indem Sie Ihren Wecker perfekt auf das Ende eines natürlichen 90-Minuten-Schlafzyklus abstimmen.",
    features: [
      "Berechnung optimaler Aufstehzeiten, wenn Sie jetzt sofort ins Bett gehen",
      "Berechnung der optimalen Einschlafzeit für eine feste Aufstehzeit",
      "Basiert auf natürlichen 90-Minuten-Zyklen (Leichtschlaf, Tiefschlaf und REM-Phase)",
      "Berücksichtigt die durchschnittliche Einschlafdauer von 15 Minuten"
    ],
    howToUseSteps: [
      "Wählen Sie, ob Sie die Aufstehzeit oder die Einschlafzeit berechnen möchten.",
      "Geben Sie die gewünschte Uhrzeit ein oder klicken Sie auf 'Jetzt schlafen'.",
      "Wählen Sie eine Zeitoption mit 5 bis 6 Schlafzyklen für optimale Erholung."
    ]
  },
  "fuel-cost-calculator": {
    name: "Spritkostenrechner & Fahrtkosten-Teiler",
    description: "Berechnen Sie Benzin- oder Dieselverbrauch, gesamte Treibstoffkosten und faire Fahrtkostenanteile pro Mitfahrer für jede Autofahrt.",
    seoTitle: "Spritkostenrechner Online - Fahrtkosten & Benzinverbrauch Berechnen",
    metaDescription: "Berechnen Sie die Benzinkosten für Ihre nächste Fahrt. Spritverbrauch pro 100 km, Gesamtkosten und Kostenaufteilung pro Person online ermitteln.",
    h1Heading: "Spritkostenrechner & Fahrtkosten-Berechnung",
    shortIntro: "Ermitteln Sie exakt die Treibstoffkosten für jede Strecke und teilen Sie die Ausgaben für Sprit fair und transparent unter Mitfahrern auf.",
    features: [
      "Genaue Berechnung des Spritverbrauchs anhand der Fahrstrecke in Kilometern",
      "Berechnung der Gesamtkosten anhand des aktuellen Kraftstoffpreises pro Liter",
      "Automatische Aufteilung des Fahrtkostenbetrags auf alle Insassen",
      "Unterstützt Fahrzeuge mit Benzin, Diesel, Elektro oder Autogas"
    ],
    howToUseSteps: [
      "Geben Sie die Fahrtstrecke in Kilometern ein.",
      "Tragen Sie den Durchschnittsverbrauch (l/100 km) und den aktuellen Literpreis ein.",
      "Geben Sie die Anzahl der Personen an, um den Kostenanteil pro Person zu sehen."
    ]
  },
  "gpa-calculator": {
    name: "GPA Rechner & Notendurchschnitts-Rechner",
    description: "Berechnen Sie Ihren universitären GPA (4.0- oder 5.0-Skala) sowie den nach ECTS-Punkten gewichteten Notendurchschnitt für Studium und Auslandssemester.",
    seoTitle: "GPA Rechner Online - Notendurchschnitt & Gewichtung nach ECTS-Punkten",
    metaDescription: "Berechnen Sie Ihren Grade Point Average (GPA) für Studium und Ausland. Unterstützt 4.0-Skala, Notenbuchstaben und ECTS-Gewichtung.",
    h1Heading: "GPA Rechner & Akademischer Notendurchschnitt",
    shortIntro: "Behalten Sie Ihre Studienleistungen im Blick und ermitteln Sie Ihren gewichteten Notenschnitt schnell und übersichtlich.",
    features: [
      "Unterstützung gängiger Notensysteme (Buchstaben A-F sowie deutsches Notensystem 1,0 bis 5,0)",
      "Exakte Gewichtung nach ECTS-Credit-Points der einzelnen Fächer",
      "Berechnung des Semester-GPA und des kumulierten Gesamt-GPA",
      "Beliebiges Hinzufügen und Entfernen von Modulen und Prüfungen"
    ],
    howToUseSteps: [
      "Geben Sie den Namen des Moduls und die zugehörigen ECTS-Credits ein.",
      "Wählen Sie die erzielte Note aus.",
      "Fügen Sie alle Kurse hinzu, um Ihren gewichteten GPA-Notenschnitt zu berechnen."
    ]
  },
  "random-picker": {
    name: "Zufallsgenerator & Entscheidungsrad (Namen Auslosen)",
    description: "Losen Sie Gewinner, Namen oder Optionen 100 % zufällig und fair aus – perfekt für Gewinnspiele, Auslosungen und schnelle Entscheidungen.",
    seoTitle: "Zufallsgenerator Online - Namen Ziehen, Auslosung & Zufallsauswahl",
    metaDescription: "Kostenloser Zufallsgenerator für Namen, Listen und Gewinnspiele. Faire, unvoreingenommene Ziehung mit Sofortergebnis.",
    h1Heading: "Zufallsgenerator für Namen & Entscheidungen",
    shortIntro: "Treffen Sie mühelos unparteiische Entscheidungen oder ermitteln Sie Gewinner für Gewinnspiele mit unserem sicheren Zufallsalgorithmus.",
    features: [
      "Echte, mathematisch unparteiische Zufallsauswahl",
      "Unterstützung beliebiger Listen von Namen, Zahlen oder Textoptionen",
      "Wahlweise Einzelziehung oder Mehrfachauslosung ohne Wiederholung",
      "Spannende visuelle Animation und sofortige Ergebnisübersicht"
    ],
    howToUseSteps: [
      "Fügen Sie Ihre Liste mit Namen oder Auswahlmöglichkeiten ein (eine pro Zeile).",
      "Wählen Sie die gewünschte Anzahl an Gewinnern oder Optionen aus.",
      "Klicken Sie auf 'Zufällig auswählen', um das Ergebnis zu sehen."
    ]
  }
};

// ==========================================
// 4. FRENCH (fr) - Batch 6.3
// ==========================================
export const HEALTH_LIFE_TOOLS_6_3_FR: Record<string, Partial<LocalizedToolMeta>> = {
  "calorie-calculator": {
    name: "Calculateur de Calories Quotidiennes (TDEE & MB)",
    description: "Calculez vos besoins caloriques journaliers, votre métabolisme de base (MB) et votre dépense énergétique totale (TDEE) pour perdre du poids ou prendre du muscle.",
    seoTitle: "Calculateur de Calories en Ligne - Métabolisme de Base (MB) & TDEE",
    metaDescription: "Calculez précisément vos besoins en calories par jour pour maigrir, stabiliser votre poids ou développer votre masse musculaire (Mifflin-St Jeor).",
    h1Heading: "Calculateur de Calories Journalières, TDEE et Métabolisme de Base",
    shortIntro: "Évaluez avec exactitude vos dépenses caloriques quotidiennes et ajustez vos apports en fonction de votre activité physique et de vos objectifs.",
    features: [
      "Calcul scientifique du Métabolisme de Base (MB) et de la Dépense Énergétique Quotidienne (TDEE)",
      "Objectifs caloriques adaptés : déficit (perte de gras), maintien ou surplus (prise de masse)",
      "Répartition recommandée des macronutriments (protéines, glucides et lipides)",
      "Formules nutritionnelles reconnues (Mifflin-St Jeor et Harris-Benedict)"
    ],
    howToUseSteps: [
      "Indiquez votre âge, sexe, poids actuel et taille.",
      "Sélectionnez votre niveau d'activité physique hebdomadaire habituel.",
      "Choisissez votre objectif pour obtenir l'apport calorique journalier recommandé."
    ]
  },
  "sleep-calculator": {
    name: "Calculateur de Sommeil et Cycles Circadiens",
    description: "Calculez l'heure idéale pour vous coucher ou vous lever en vous basant sur les cycles naturels de sommeil de 90 minutes pour un réveil en pleine forme.",
    seoTitle: "Calculateur de Sommeil en Ligne - Cycles de 90 Min & Heure de Coucher",
    metaDescription: "Calculez vos heures de coucher et de réveil idéales. Évitez la fatigue matinale en respectant vos cycles naturels de sommeil de 90 minutes.",
    h1Heading: "Calculateur de Sommeil et Cycles Biologiques de 90 Minutes",
    shortIntro: "Évitez la sensation de fatigue au réveil en programmant votre alarme en fin de cycle de sommeil pour vous réveiller frais et dispos.",
    features: [
      "Calcul des meilleures heures de réveil si vous vous couchez immédiatement",
      "Calcul de l'heure optimale de coucher pour un réveil à heure fixe",
      "Fondé sur les cycles circadiens de 90 minutes (sommeil léger, profond et paradoxal)",
      "Prise en compte du temps moyen d'endormissement (15 minutes)"
    ],
    howToUseSteps: [
      "Choisissez si vous souhaitez calculer votre heure de réveil ou de coucher.",
      "Indiquez l'horaire souhaité ou cliquez sur 'Dormir maintenant'.",
      "Optez pour un créneau correspondant à 5 ou 6 cycles complets pour un repos parfait."
    ]
  },
  "fuel-cost-calculator": {
    name: "Calculateur de Frais de Carburant et Trajet",
    description: "Calculez la consommation d'essence ou diesel, le coût total du carburant et le partage des frais par passager pour tous vos trajets en voiture.",
    seoTitle: "Calculateur Carburant & Essence en Ligne - Coût du Trajet et Covoiturage",
    metaDescription: "Calculez le coût en carburant de votre voyage en voiture. Estimez la consommation aux 100 km, le prix total et le partage par passager.",
    h1Heading: "Calculateur de Frais d'Essence et Coût de Trajet",
    shortIntro: "Calculez précisément le budget carburant nécessaire pour vos trajets routiers et partagez équitablement les frais de route entre passagers.",
    features: [
      "Calcul précis des litres de carburant nécessaires selon la distance parcourue (km)",
      "Coût total du trajet calculé selon le prix actuel du carburant à la pompe",
      "Division automatique du montant total par le nombre de passagers (covoiturage)",
      "Compatible avec les motorisations essence, diesel, hybride ou GPL"
    ],
    howToUseSteps: [
      "Entrez la distance totale du trajet en kilomètres.",
      "Indiquez la consommation moyenne de votre véhicule (L/100 km) et le prix du litre de carburant.",
      "Renseignez le nombre de passagers pour obtenir le coût par personne."
    ]
  },
  "gpa-calculator": {
    name: "Calculateur de GPA et Moyenne Académique",
    description: "Calculez votre GPA universitaire (sur échelle 4.0 ou 5.0) et votre moyenne générale pondérée par crédits ECTS pour les études à l'étranger.",
    seoTitle: "Calculateur de GPA en Ligne - Moyenne Pondérée et Crédits ECTS",
    metaDescription: "Calculez votre GPA américain et universitaire facilement. Conversion des notes en lettres (A, B, C), coefficients et crédits de cours.",
    h1Heading: "Calculateur de GPA et Moyenne Universitaire Pondérée",
    shortIntro: "Suivez votre réussite académique avec rigueur en combinant vos notes, matières et crédits de cours en un GPA précis.",
    features: [
      "Prise en charge des échelles de notation par lettres (A+, A, B, C, D, F) et système sur 20",
      "Pondération mathématique exacte par le nombre de crédits de chaque cours",
      "Calcul du GPA semestriel et du GPA cumulé de l'ensemble du cursus",
      "Ajout et suppression illimités de modules et d'examens"
    ],
    howToUseSteps: [
      "Renseignez l'intitulé de la matière et le nombre de crédits associés.",
      "Sélectionnez la note obtenue à l'examen.",
      "Ajoutez toutes vos matières pour calculer instantanément votre GPA pondéré."
    ]
  },
  "random-picker": {
    name: "Tirage au Sort Aléatoire & Sélecteur de Noms",
    description: "Tirez au sort des noms, des numéros ou des options pour prendre des décisions rapides et impartiales grâce à un sélecteur 100 % équitable.",
    seoTitle: "Tirage au Sort en Ligne - Sélecteur Aléatoire de Noms et Gagnants",
    metaDescription: "Outil gratuit de tirage au sort aléatoire. Choisissez un gagnant ou prenez une décision en toute impartialité parmi une liste de noms.",
    h1Heading: "Sélecteur Aléatoire et Tirage au Sort de Noms en Ligne",
    shortIntro: "Prenez des décisions sans hésiter ou désignez des gagnants de concours avec notre algorithme de sélection aléatoire juste et certifié.",
    features: [
      "Tirage aléatoire pur, sécurisé et totalement impartial",
      "Prise en charge de listes de noms, de chiffres ou d'options personnalisées",
      "Option de tirage unique ou de gagnants multiples sans doublon",
      "Animation visuelle dynamique et affichage immédiat des résultats"
    ],
    howToUseSteps: [
      "Collez ou tapez votre liste de participants ou d'options (un élément par ligne).",
      "Indiquez le nombre de gagnants ou d'éléments à sélectionner.",
      "Cliquez sur 'Tirer au sort' pour afficher les résultats instantanément."
    ]
  }
};
