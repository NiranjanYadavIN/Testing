import { LocalizedToolMeta } from "./pilot-translations";
import { EXCHANGE_1031_SEO_MAP } from "./exchange-1031-seo";

// ==========================================
// 5. ITALIAN (it) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_IT: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.it,
  "loan-calculator": {
    name: "Calcolatore di Mutui e Prestiti",
    description: "Calcola la rata mensile, gli interessi totali e visualizza il piano di ammortamento completo per prestiti personali e mutui immobiliari.",
    seoTitle: "Calcolatore Mutui e Prestiti Online - Calcolo Rata e Piano Ammortamento",
    metaDescription: "Calcola online la rata del mutuo o prestito. Scopri il piano di ammortamento, quota capitale, quota interessi e costo totale del credito.",
    h1Heading: "Calcolatore di Prestiti, Mutui e Ammortamento Online",
    shortIntro: "Calcola con precisione la rata mensile del tuo finanziamento, il totale degli interessi passivi e l'andamento del debito residuo.",
    features: [
      "Calcolo rata costante a tasso fisso (ammortamento alla francese)",
      "Piano di ammortamento dettagliato con suddivisione tra capitale e interessi",
      "Ideale per mutui casa, prestiti personali e finanziamenti auto",
      "Analisi del costo complessivo e del montante restituito"
    ],
    howToUseSteps: [
      "Inserisci l'importo totale del prestito o mutuo richiesto.",
      "Specifica il tasso di interesse annuo (TAN / TAEG).",
      "Seleziona la durata del rimborso in anni o mesi per calcolare la rata."
    ]
  },
  "compound-interest-calculator": {
    name: "Calcolatore di Interesse Composto",
    description: "Calcola la crescita del tuo capitale e dei tuoi investimenti nel tempo grazie all'effetto moltiplicatore dell'interesse composto.",
    seoTitle: "Calcolatore Interesse Composto Online - Rendimento Investimenti e Risparmio",
    metaDescription: "Calcola l'interesse composto sui tuoi risparmi e investimenti. Simula versamenti periodici mensili, tasso di interesse e capitale finale.",
    h1Heading: "Calcolatore di Interesse Composto e Crescita del Capitale",
    shortIntro: "Sfrutta la forza dell'interesse composto per pianificare i tuoi investimenti a lungo termine e visualizzare il capitale accumulato.",
    features: [
      "Simulazione con capitale iniziale e versamenti periodici ricorrenti",
      "Frequenza di capitalizzazione degli interessi personalizzabile",
      "Distinzione chiara tra capitale effettivamente versato e interessi maturati",
      "Grafici intuitivi sull'evoluzione del patrimonio negli anni"
    ],
    howToUseSteps: [
      "Inserisci l'importo del capitale iniziale versato.",
      "Indica l'importo del risparmio mensile e il tasso di rendimento annuo stimato.",
      "Imposta la durata dell'investimento in anni per visualizzare il risultato."
    ]
  },
  "tip-calculator": {
    name: "Calcolatore di Mancia e Divisione Conto",
    description: "Calcola l'importo della mancia adeguata e dividi il conto del ristorante o locale in parti eque tra tutti i commensali.",
    seoTitle: "Calcolatore Mancia Online - Dividere il Conto del Ristorante tra Amici",
    metaDescription: "Calcola la mancia ideale e dividi il totale del conto del ristorante a persona con facilità, precisione e supporto per l'arrotondamento.",
    h1Heading: "Calcolatore di Mancia e Divisione del Conto",
    shortIntro: "Determina la mancia per il servizio e dividi istantaneamente il totale del conto in parti uguali tra tutti i partecipanti.",
    features: [
      "Percentuali di mancia rapide (10%, 15%, 20%) o valore a scelta",
      "Divisione automatica dell'importo per numero di commensali",
      "Funzione di arrotondamento all'euro per facilitare i pagamenti",
      "Riepilogo trasparente: importo mancia, conto complessivo e quota a testa"
    ],
    howToUseSteps: [
      "Digita l'importo totale della ricevuta o del conto.",
      "Seleziona la percentuale di mancia che intendi lasciare.",
      "Indica il numero di persone per calcolare la quota a testa."
    ]
  },
  "salary-calculator": {
    name: "Calcolatore Stipendio Netto e Lordo",
    description: "Converti lo stipendio annuo lordo (RAL) in stipendio netto mensile stimato al netto di contributi previdenziali e imposte IRPEF.",
    seoTitle: "Calcolo Stipendio Netto da Lordo (RAL) Online - Busta Paga Stimata",
    metaDescription: "Calcola il tuo stipendio netto partendo dalla RAL lorda annua o mensile. Stima le detrazioni fiscali, contributi INPS e importo in busta paga.",
    h1Heading: "Calcolatore Stipendio Netto da Lordo (RAL)",
    shortIntro: "Scopri con chiarezza quanto percepirai effettivamente sul tuo conto corrente ogni mese dopo le trattenute fiscali e contributive.",
    features: [
      "Conversione veloce tra retribuzione annua lorda (RAL), mensile e oraria",
      "Stima delle trattenute previdenziali e dell'imposta sul reddito",
      "Riepilogo trasparente del netto in busta paga",
      "Strumento indispensabile per valutare offerte di lavoro e aumenti retributivi"
    ],
    howToUseSteps: [
      "Inserisci la tua retribuzione lorda annua (RAL) o mensile.",
      "Imposta i parametri contributivi e le detrazioni di riferimento.",
      "Visualizza lo stipendio netto mensile stimato."
    ]
  },
  "roi-calculator": {
    name: "Calcolatore ROI (Ritorno sull'Investimento)",
    description: "Calcola la percentuale di rendimento dell'investimento (ROI), il guadagno netto monetario e l'efficacia finanziaria dei tuoi progetti.",
    seoTitle: "Calcolatore ROI Online - Calcolo Ritorno sull'Investimento e Redditività",
    metaDescription: "Calcola il ROI (Return on Investment) e l'utile netto di investimenti aziendali, immobiliari o campagne marketing con formule chiare.",
    h1Heading: "Calcolatore di ROI (Return on Investment) e Guadagno",
    shortIntro: "Misura la redditività economica e la percentuale di profitto generata da qualsiasi investimento finanziario o attività d'impresa.",
    features: [
      "Calcolo immediato della percentuale di ritorno sull'investimento (ROI)",
      "Determinazione del profitto netto complessivo dell'operazione",
      "Confronto matematico rigoroso tra costi sostenuti e ricavi generati",
      "Formula finanziaria standard applicabile a molteplici settori di business"
    ],
    howToUseSteps: [
      "Inserisci il costo totale sostenuto per l'investimento.",
      "Digita i ricavi lordi incassati o il valore finale dell'operazione.",
      "Scopri la percentuale di ROI e l'utile netto generato."
    ]
  }
};

// ==========================================
// 6. INDONESIAN (id) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_ID: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.id,
  "loan-calculator": {
    name: "Kalkulator Pinjaman & Angsuran Kredit (KPR)",
    description: "Hitung cicilan bulanan (angsuran), total bunga, dan tabel simulasi amortisasi pinjaman KPR, kredit mobil, atau pinjaman pribadi.",
    seoTitle: "Kalkulator Pinjaman Online - Hitung Cicilan Bulanan & Bunga Kredit KPR",
    metaDescription: "Simulasi pinjaman dan kredit online. Hitung angsuran bulanan, total bunga pinjaman, dan jadwal amortisasi KPR serta kredit kendaraan.",
    h1Heading: "Kalkulator Simulasi Pinjaman & Angsuran Kredit",
    shortIntro: "Hitung besaran cicilan pinjaman bulanan Anda, estimasi total bunga, dan rincian pelunasan pokok secara transparan dan akurat.",
    features: [
      "Kalkulasi angsuran bulanan tetap (sistem anuitas / bunga efektif)",
      "Rincian tabel amortisasi pokok pinjaman dan porsi bunga bulanan",
      "Mendukung simulasi KPR rumah, kredit kendaraan bermotor, dan KTA",
      "Grafik visual perbandingan total biaya pokok dan akumulasi bunga"
    ],
    howToUseSteps: [
      "Masukkan total plafon pinjaman yang ingin diajukan.",
      "Tentukan suku bunga tahunan (% per tahun).",
      "Pilih jangka waktu (tenor) dalam tahun atau bulan untuk melihat besaran cicilan."
    ]
  },
  "compound-interest-calculator": {
    name: "Kalkulator Bunga Majemuk (Compound Interest)",
    description: "Hitung pertumbuhan investasi dan tabungan Anda dari waktu ke waktu dengan kekuatan bunga majemuk dan setoran berkala.",
    seoTitle: "Kalkulator Bunga Majemuk Online - Simulasi Pertumbuhan Investasi",
    metaDescription: "Simulasikan bunga majemuk untuk tabungan dan investasi Anda. Hitung nilai masa depan dengan setoran bulanan dan return tahunan.",
    h1Heading: "Kalkulator Bunga Majemuk & Akumulasi Investasi",
    shortIntro: "Manfaatkan kekuatan bunga berbunga (compound interest) untuk merencanakan kebebasan finansial dan pertumbuhan aset jangka panjang.",
    features: [
      "Simulasi dengan modal awal dan setoran rutin bulanan",
      "Pilihan frekuensi pemajemukan bunga (bulanan, kuartalan, tahunan)",
      "Pemisahan jelas antara total uang yang disetor dengan total bunga keuntungan",
      "Grafik pertumbuhan proyeksi akumulasi aset dari tahun ke tahun"
    ],
    howToUseSteps: [
      "Masukkan nominal modal awal investasi Anda.",
      "Ketikkan nominal setoran bulanan rutin serta perkiraan return tahunan.",
      "Tentukan jangka waktu investasi dalam tahun untuk melihat hasil akhirnya."
    ]
  },
  "tip-calculator": {
    name: "Kalkulator Tip & Bagi Tagihan (Split Bill)",
    description: "Hitung besaran uang tip pelayan dan bagi total tagihan makan di restoran atau kafe secara adil dan merata per orang.",
    seoTitle: "Kalkulator Tip & Split Bill Online - Bagi Tagihan Restoran per Orang",
    metaDescription: "Hitung tip dan bagi rata total bon tagihan restoran per orang secara praktis, cepat, dan dilengkapi fitur pembulatan angka.",
    h1Heading: "Kalkulator Tip dan Pembagian Tagihan (Split Bill)",
    shortIntro: "Hitung uang tip pelayanan yang sesuai dan bagi rata tagihan makan bersama teman tanpa ribet menghitung manual.",
    features: [
      "Pilihan persentase tip instan (10%, 15%, 20%) atau angka bebas",
      "Pembagian tagihan otomatis berdasarkan jumlah orang/teman",
      "Fitur pembulatan nominal untuk kemudahan pembayaran tunai atau transfer",
      "Rincian lengkap: jumlah tip, total bayar, dan nominal per orang"
    ],
    howToUseSteps: [
      "Masukkan nominal total tagihan dari struk pembayaran.",
      "Pilih persentase tip yang ingin diberikan.",
      "Masukkan jumlah orang untuk mengetahui nominal yang harus dibayar masing-masing."
    ]
  },
  "salary-calculator": {
    name: "Kalkulator Gaji Bersih (Take Home Pay)",
    description: "Konversi gaji kotor (bruto) menjadi estimasi gaji bersih (take home pay) setelah dipotong BPJS, pajak penghasilan (PPh 21), dan potongan lainnya.",
    seoTitle: "Kalkulator Gaji Bersih Online - Hitung Take Home Pay & Pajak PPh 21",
    metaDescription: "Hitung gaji bersih (take home pay) dari gaji kotor bulanan atau tahunan. Estimasi potongan BPJS Ketenagakerjaan, Kesehatan, dan PPh 21.",
    h1Heading: "Kalkulator Gaji Bersih dan Take Home Pay",
    shortIntro: "Ketahui secara pasti berapa jumlah uang yang akan Anda terima di rekening setiap bulan setelah potongan resmi perusahaan dan pajak.",
    features: [
      "Konversi praktis antara gaji tahunan, bulanan, mingguan, dan upah per jam",
      "Estimasi potongan jaminan sosial tenaga kerja dan pajak penghasilan",
      "Rincian transparan pendapatan kotor versus pendapatan bersih",
      "Sangat bermanfaat untuk negosiasi gaji pada wawancara kerja"
    ],
    howToUseSteps: [
      "Masukkan nominal gaji bruto yang disepakati.",
      "Sesuaikan perkiraan persentase potongan pajak atau iuran jika diperlukan.",
      "Dapatkan nominal estimasi gaji bersih yang akan diterima di slip gaji."
    ]
  },
  "roi-calculator": {
    name: "Kalkulator ROI (Return on Investment)",
    description: "Hitung persentase laba atas investasi (ROI), keuntungan bersih tunai, dan tingkat pengembalian modal bisnis atau kampanye promosi.",
    seoTitle: "Kalkulator ROI Online - Hitung Return on Investment & Keuntungan Bisnis",
    metaDescription: "Hitung persentase ROI dan laba bersih dari proyek bisnis, investasi modal, atau kampanye pemasaran digital secara instan dan akurat.",
    h1Heading: "Kalkulator ROI (Return on Investment) & Profitabilitas",
    shortIntro: "Ukur efektivitas finansial dan rasio keuntungan yang dihasilkan dari setiap penanaman modal, bisnis, atau pengeluaran investasi.",
    features: [
      "Kalkulasi langsung persentase ROI (Return on Investment)",
      "Penghitungan laba bersih (keuntungan uang tunai) yang diperoleh",
      "Analisis perbandingan biaya modal yang dikeluarkan dengan pendapatan yang diterima",
      "Formula keuangan standar industri yang mudah dipahami"
    ],
    howToUseSteps: [
      "Masukkan total biaya modal investasi yang dikeluarkan.",
      "Ketikkan total pendapatan atau nilai akhir yang didapatkan.",
      "Lihat persentase ROI dan total laba bersih yang berhasil diraih."
    ]
  }
};

// ==========================================
// 7. RUSSIAN (ru) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_RU: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.ru,
  "loan-calculator": {
    name: "Кредитный Калькулятор и График Платежей",
    description: "Рассчитайте ежемесячный платеж (аннуитетный), сумму переплаты по процентам и подробный график погашения кредита или ипотеки.",
    seoTitle: "Кредитный Калькулятор Онлайн - Расчет Ежемесячного Платежа и Ипотеки",
    metaDescription: "Удобный онлайн кредитный калькулятор. Расчет ежемесячного платежа, переплаты по процентам и график платежей для потребительских кредитов и ипотеки.",
    h1Heading: "Кредитный Калькулятор и График Погашения",
    shortIntro: "Быстро и точно рассчитайте размер ежемесячного аннуитетного платежа, сумму переплаты и график выплат по кредиту.",
    features: [
      "Расчет фиксированного ежемесячного аннуитетного платежа",
      "Подробный график погашения с разделением на основной долг и проценты",
      "Подходит для потребительских кредитов, автокредитов и ипотеки",
      "Наглядное отображение общей переплаты и структуры долга"
    ],
    howToUseSteps: [
      "Укажите сумму кредита, которую планируете взять.",
      "Введите годовую процентную ставку банка.",
      "Выберите срок кредитования в годах или месяцах для расчета платежа."
    ]
  },
  "compound-interest-calculator": {
    name: "Калькулятор Сложных Процентов (Капитализация)",
    description: "Рассчитайте сложный процент с капитализацией, рост инвестиций и накоплений с учетом регулярных ежемесячных пополнений.",
    seoTitle: "Калькулятор Сложных Процентов Онлайн - Расчет Вкладов и Инвестиций",
    metaDescription: "Онлайн калькулятор сложного процента с капитализацией. Рассчитайте доходность вклада или инвестиций с регулярным пополнением.",
    h1Heading: "Калькулятор Сложных Процентов и Капитализации Вклада",
    shortIntro: "Оцените силу сложного процента при долгосрочном инвестировании и узнайте, как вырастет ваш капитал за счет капитализации дохода.",
    features: [
      "Расчет с учетом начального депозита и регулярных ежемесячных довложений",
      "Настройка периодичности капитализации (ежемесячно, ежегодно)",
      "Наглядное разделение суммы собственных пополнений и начисленных процентов",
      "График прироста капитала по годам"
    ],
    howToUseSteps: [
      "Введите сумму первоначального взноса.",
      "Укажите размер ежемесячного пополнения и ожидаемую процентную ставку.",
      "Выберите срок инвестирования в годах для просмотра итогового капитала."
    ]
  },
  "tip-calculator": {
    name: "Калькулятор Чаевых и Разделения Счета",
    description: "Рассчитайте подходящую сумму чаевых в ресторане и разделите общий счет поровну между друзьями или коллегами.",
    seoTitle: "Калькулятор Чаевых Онлайн - Разделить Счет в Кафе и Ресторане",
    metaDescription: "Быстрый расчет чаевых и разделение счета в ресторане на компанию. Точный расчет с удобным округлением итоговой суммы.",
    h1Heading: "Калькулятор Чаевых и Разделения Чека",
    shortIntro: "Легко рассчитайте размер чаевых за обслуживание и разделите итоговый счет поровну на каждого гостя за столом.",
    features: [
      "Быстрый выбор стандартного процента чаевых (5%, 10%, 15%) или свой вариант",
      "Автоматический расчет суммы оплаты на одного человека",
      "Округление итоговой суммы для удобства расчета наличными или картой",
      "Прозрачная сводка: сумма по чеку, чаевые, общий итог и доля каждого"
    ],
    howToUseSteps: [
      "Введите общую сумму счета по чеку.",
      "Выберите желаемый процент чаевых.",
      "Укажите количество персон для расчета платежа на каждого человека."
    ]
  },
  "salary-calculator": {
    name: "Калькулятор Зарплаты (Gross / Net и НДФЛ)",
    description: "Рассчитайте зарплату «на руки» (Net) из суммы до вычета налогов (Gross) с учетом подоходного налога (НДФЛ 13%) и страховых взносов.",
    seoTitle: "Калькулятор Зарплаты Онлайн - Расчет Выплат на Руки и НДФЛ",
    metaDescription: "Рассчитайте чистую зарплату на руки из суммы до вычета налогов. Расчет НДФЛ, вычетов и оценка реального дохода в месяц и за год.",
    h1Heading: "Калькулятор Зарплаты (Gross в Net и Налоги)",
    shortIntro: "Узнайте точную сумму, которая поступит на вашу банковскую карту после удержания всех налоговых сборов из оклада.",
    features: [
      "Быстрый перевод зарплаты за год, месяц, неделю или час работы",
      "Учет ставки подоходного налога (НДФЛ) и социальных отчислений",
      "Детализированное сопоставление суммы до налогообложения и суммы на руки",
      "Удобно при собеседованиях и анализе предложений о работе"
    ],
    howToUseSteps: [
      "Введите размер оклада до вычета налогов (Gross).",
      "Укажите ставку налога или параметры налоговых вычетов.",
      "Посмотрите сумму чистой зарплаты на руки (Net), которую вы получите."
    ]
  },
  "roi-calculator": {
    name: "Калькулятор ROI (Окупаемость Инвестиций)",
    description: "Рассчитайте коэффициент окупаемости инвестиций (ROI), чистую прибыль и процентную доходность вложений в бизнес или рекламу.",
    seoTitle: "Калькулятор ROI Онлайн - Расчет Окупаемости Инвестиций и Доходности",
    metaDescription: "Калькулятор ROI (Return on Investment). Рассчитайте окупаемость вложений, чистую прибыль и рентабельность рекламных кампаний и проектов.",
    h1Heading: "Калькулятор ROI (Коэффициент Окупаемости Инвестиций)",
    shortIntro: "Оцените финансовую эффективность и прибыльность любого бизнес-проекта, вложений в маркетинг или инвестиционного портфеля.",
    features: [
      "Прямой расчет процентного показателя ROI (Return on Investment)",
      "Определение абсолютного размера полученной чистой прибыли",
      "Сравнение понесенных затрат и полученных доходов",
      "Стандартная финансовая формула для принятия обоснованных решений"
    ],
    howToUseSteps: [
      "Введите сумму первоначальных затрат на инвестиции.",
      "Укажите полученный совокупный доход от реализации проекта.",
      "Узнайте показатель ROI в процентах и сумму чистой выгоды."
    ]
  }
};

// ==========================================
// 8. JAPANESE (ja) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_JA: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.ja,
  "loan-calculator": {
    name: "ローン計算機・返済シミュレーション",
    description: "住宅ローン、自動車ローン、カードローンの毎月の返済額、利息総額、元利均等返済の償還表を即座に計算します。",
    seoTitle: "ローン計算機 無料オンライン - 住宅ローン・金利・毎月返済額シミュレーション",
    metaDescription: "住宅ローンや各種ローンの毎月返済額と利息総額をシミュレーション。元利均等返済、金利、借入期間に応じた詳細な返済計画表を作成。",
    h1Heading: "ローン返済額＆利息計算シミュレーター",
    shortIntro: "借入金額、金利、返済年数を入力するだけで、毎月の返済負担額や利息総額、残高推移を正確に試算できます。",
    features: [
      "元利均等返済方式による毎月の固定返済額計算",
      "元金と利息の内訳がひと目でわかる詳細な返済計画表",
      "住宅ローン、マイカーローン、各種分割払いに対応",
      "総返済額および借入コストの視覚的な比較表示"
    ],
    howToUseSteps: [
      "借入希望金額（融資金）を入力します。",
      "適用される年利（金利 %）を入力します。",
      "返済期間（年数または月数）を指定して、毎月の返済額を算出します。"
    ]
  },
  "compound-interest-calculator": {
    name: "複利計算機・資産運用シミュレーション",
    description: "毎月の積立投資や貯蓄における複利効果を計算し、将来の資産形成と利息・リターンの推移をシミュレーションします。",
    seoTitle: "複利計算シミュレーター - つみたて投資・資産運用・将来資産計算",
    metaDescription: "複利計算で将来の資産推移をシミュレーション。初期投資額、毎月の積立額、年利（想定利回り）から将来の資産総額を計算します。",
    h1Heading: "複利計算・積立投資シミュレーター",
    shortIntro: "アインシュタインが「人類最大の発見」と呼んだ複利の力を活用し、長期投資における資産の増加ペースを試算します。",
    features: [
      "初期元本と毎月の定期積立によるシミュレーション",
      "年利・月複利などの柔軟な複利計算設定",
      "元本（積立総額）と運用益（複利リターン）の明確な色分け表示",
      "年ごとの資産成長を視覚的に追える推移グラフ"
    ],
    howToUseSteps: [
      "初期の投資元本（スタート時の金額）を入力します。",
      "毎月の積立額と想定される年間利回り（%）を入力します。",
      "運用期間（年数）を選択して、将来の資産総額を確認します。"
    ]
  },
  "tip-calculator": {
    name: "チップ計算＆割り勘計算ツール",
    description: "海外旅行でのレストランのチップ金額の計算や、飲み会・お食事会での合計お会計を人数分で公平に割り勘計算します。",
    seoTitle: "チップ＆割り勘計算機 - 海外レストランのチップ・お会計割り勘ツール",
    metaDescription: "海外でのチップ計算や飲み会の割り勘計算が簡単にできるオンラインツール。端数の切り上げ・切り捨てにも対応。",
    h1Heading: "チップ計算＆スマート割り勘計算ツール",
    shortIntro: "サービスに応じたスマートなチップ額の算出や、大人数での食事代の割り勘計算を誰でもミスなく一瞬で行えます。",
    features: [
      "標準的なチップ割合（10%、15%、18%、20%）または自由な割合指定",
      "参加人数に応じた1人あたりの支払額自動計算",
      "支払いをスムーズにする金額の端数丸め（ラウンド）機能",
      "総額、チップ額、1人あたりの負担額を分かりやすく表示"
    ],
    howToUseSteps: [
      "レシートのお会計総額を入力します。",
      "渡したいチップの割合（%）を選択します。",
      "参加人数を入力して、1人あたりの支払額を確認します。"
    ]
  },
  "salary-calculator": {
    name: "給与計算・手取り額計算ツール（額面から手取り）",
    description: "年収や月給の額面給与から、社会保険料（健康保険・厚生年金・雇用保険）や所得税・住民税を引いた手取り金額を試算します。",
    seoTitle: "手取り計算機 - 年収・月給の額面から手取り額・税金を試算",
    metaDescription: "給与の額面金額から実際の手取り額を計算するツール。社会保険料、所得税、住民税の概算控除と手取り月収・年収を算出。",
    h1Heading: "手取り額計算シミュレーター（額面・手取り比較）",
    shortIntro: "求人票の額面給与や昇給後の年収から、実際に自分の銀行口座に振り込まれる「手取り額」を素早く把握できます。",
    features: [
      "年収・月給・時給の手取り換算と相互シミュレーション",
      "社会保険料および各種税金（所得税・住民税）の控除試算",
      "額面金額と実際の手取り金額の明快な比較内訳",
      "転職時の給与条件の検討やライフプランニングに最適"
    ],
    howToUseSteps: [
      "契約上の額面給与（年収または月給）を入力します。",
      "控除に関する条件（扶養家族など）を設定します。",
      "実際に受け取れる推定手取り金額の内訳を確認します。"
    ]
  },
  "roi-calculator": {
    name: "ROI計算機（投資利益率・投資回収率）",
    description: "投資利益率（ROI）、純利益額、投下資本に対するリターン比率を算出し、事業やマーケティング施策の採算性を評価します。",
    seoTitle: "ROI計算機 - 投資利益率（Return on Investment）と純利益の計算",
    metaDescription: "投資利益率（ROI）をオンラインで即座に計算。広告キャンペーン、設備投資、新規事業の費用対効果と純利益を評価できます。",
    h1Heading: "ROI（投資利益率）＆費用対効果計算機",
    shortIntro: "投じた資金に対してどれだけの利益が得られたかをパーセンテージで定量化し、投資対効果の良し悪しを客観的に判断します。",
    features: [
      "ROI（Return on Investment）のパーセント値の直接算出",
      "投資によって創出された純利益額（利益 - コスト）の計算",
      "投下コストと獲得リターンの精密な財務比較",
      "広告運用、新規プロジェクト、不動産投資など幅広い用途に対応"
    ],
    howToUseSteps: [
      "投資にかかった総費用（投資額）を入力します。",
      "投資によって得られた総売上・総収益を入力します。",
      "ROIのパーセンテージと手元に残る純利益額を確認します。"
    ]
  }
};
