import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// 5. ITALIAN (it) - Batch 6.1
// ==========================================
export const MATH_TOOLS_6_1_IT: Record<string, Partial<LocalizedToolMeta>> = {
  "unit-converter": {
    name: "Convertitore di Unità Universale",
    description: "Converti all'istante unità di misura di lunghezza, peso, massa, temperatura, volume, area, velocità e memoria digitale.",
    seoTitle: "Convertitore di Unità Online Gratis - Lunghezza, Peso, Volume e Altro",
    metaDescription: "Convertitore di unità rapido e preciso per lunghezza, peso, temperatura, volume, area e velocità con formule di calcolo esatte.",
    h1Heading: "Convertitore di Unità Universale Online",
    shortIntro: "Converti agevolmente tra il sistema metrico e il sistema imperiale per qualsiasi grandezza fisica con la massima precisione.",
    features: [
      "Ampia gamma di categorie: Lunghezza, Massa/Peso, Temperatura, Volume, Area e Velocità",
      "Supporto per unità metriche (SI), imperiali e tradizionali",
      "Calcolo istantaneo in tempo reale con precisione decimale regolabile",
      "Formule di conversione chiare ed esaustive tabelle di equivalenza"
    ],
    howToUseSteps: [
      "Seleziona la categoria di grandezza fisica da convertire.",
      "Scegli l'unità di partenza e l'unità di arrivo.",
      "Inserisci il valore numerico per visualizzare il risultato convertito."
    ]
  },
  "currency-converter": {
    name: "Convertitore di Valuta e Tassi di Cambio",
    description: "Calcola i tassi di cambio in tempo reale e converti tra oltre 150 valute mondiali tra cui EUR, USD, GBP, CHF, JPY e molte altre.",
    seoTitle: "Convertitore di Valuta in Tempo Reale - Tassi di Cambio Euro, Dollaro",
    metaDescription: "Converti valute di tutto il mondo in tempo reale. Tassi di cambio aggiornati per Euro, Dollaro, Sterlina, Franco e oltre 150 valute globali.",
    h1Heading: "Convertitore di Valuta e Tassi di Cambio in Tempo Reale",
    shortIntro: "Calcola il valore esatto dei tuoi acquisti all'estero, spese di viaggio o investimenti con i tassi di cambio aggiornati di mercato.",
    features: [
      "Oltre 150 valute globali supportate (EUR, USD, GBP, CHF, ecc.)",
      "Tassi di cambio ufficiali aggiornati costantemente",
      "Conversione bidirezionale istantanea e tabella comparativa",
      "Ideale per la gestione del budget di viaggio e shopping internazionale"
    ],
    howToUseSteps: [
      "Seleziona la valuta di origine e inserisci l'importo desiderato.",
      "Scegli la valuta di destinazione.",
      "Visualizza all'istante l'importo convertito al cambio attuale."
    ]
  },
  "percentage-calculator": {
    name: "Calcolatore di Percentuale",
    description: "Calcola le percentuali in modo semplice e veloce: valore percentuale, proporzione tra due numeri, incremento e decremento percentuale.",
    seoTitle: "Calcolatore di Percentuale Online - Calcolo Percentuali e Variazioni",
    metaDescription: "Calcola facilmente percentuali, sconti, aumenti e variazioni relative. Spiegazione matematica delle formule passo dopo passo.",
    h1Heading: "Calcolatore di Percentuale e Variazioni",
    shortIntro: "Risolvi ogni calcolo percentuale della vita quotidiana: sconti commerciali, margini di guadagno, incrementi e quote percentuali.",
    features: [
      "Calcolo diretto della percentuale (Quanto è il X% di Y?)",
      "Calcolo della proporzione (Che percentuale rappresenta X rispetto a Y?)",
      "Calcolo di incremento e riduzione percentuale tra due valori",
      "Formula matematica trasparente ed esplicazione del procedimento"
    ],
    howToUseSteps: [
      "Seleziona il tipo di calcolo percentuale che desideri effettuare.",
      "Inserisci i valori numerici nei campi dedicati.",
      "Ottieni il risultato esatto e la formula matematica applicata."
    ]
  },
  "discount-calculator": {
    name: "Calcolatore di Sconto e Prezzo Finale",
    description: "Calcola il prezzo finale scontato, quanto risparmi in denaro e la percentuale di ribasso effettiva durante i saldi e le promozioni.",
    seoTitle: "Calcolatore di Sconto Online - Prezzo Finale e Risparmio Saldi",
    metaDescription: "Calcola il prezzo finale scontato e il totale del denaro risparmiato durante i saldi. Supporto per sconti doppi e calcolo tasse.",
    h1Heading: "Calcolatore di Sconto, Saldi e Risparmio",
    shortIntro: "Scopri all'istante l'importo effettivo da pagare e quanto risparmi durante saldi, offerte speciali e promozioni commerciali.",
    features: [
      "Calcolo del prezzo originale, percentuale di sconto e prezzo scontato",
      "Supporto per sconti doppi o successivi (es. 20% + ulteriore 10%)",
      "Riepilogo chiaro dell'importo totale risparmiato in denaro",
      "Possibilità di includere o escludere imposte applicabili"
    ],
    howToUseSteps: [
      "Inserisci il prezzo di listino originale dell'articolo.",
      "Indica la percentuale di sconto applicata.",
      "Visualizza il prezzo finale da pagare e l'importo risparmiato."
    ]
  },
  "sales-tax-calculator": {
    name: "Calcolatore Imposta sul Valore Aggiunto (IVA)",
    description: "Calcola l'importo dell'IVA, il prezzo lordo totale comprensivo di imposte o scorpora l'IVA per ottenere l'imponibile netto.",
    seoTitle: "Calcolatore IVA Online - Calcolo e Scorporo IVA Prezzo Netto e Lordo",
    metaDescription: "Calcola e scorpora l'IVA online. Aggiungi o estrai l'imposta dal prezzo con aliquote 22%, 10%, 4% o personalizzate per fatture e preventivi.",
    h1Heading: "Calcolatore IVA (Aggiungi e Scorpora IVA)",
    shortIntro: "Calcola l'IVA da applicare al prezzo netto imponibile oppure scorpora l'imposta da un importo lordo per fatture e preventivi.",
    features: [
      "Aggiungi IVA (dal prezzo netto imponibile al prezzo lordo)",
      "Scorpora IVA (dal prezzo lordo totale al prezzo netto)",
      "Aliquote preimpostate (22%, 10%, 4%) e supporto aliquote personalizzate",
      "Dettaglio chiaro tra imponibile netto, imposta IVA e totale lordo"
    ],
    howToUseSteps: [
      "Inserisci l'importo di partenza (netto o lordo).",
      "Indica l'aliquota percentuale dell'IVA.",
      "Seleziona l'opzione per aggiungere l'imposta o scorporarla dal totale."
    ]
  }
};

// ==========================================
// 6. INDONESIAN (id) - Batch 6.1
// ==========================================
export const MATH_TOOLS_6_1_ID: Record<string, Partial<LocalizedToolMeta>> = {
  "unit-converter": {
    name: "Konverter Satuan Universal",
    description: "Konversi satuan panjang, berat, massa, suhu, volume, luas, kecepatan, waktu, dan penyimpanan data digital secara instan.",
    seoTitle: "Konverter Satuan Online Gratis - Panjang, Berat, Suhu & Lainnya",
    metaDescription: "Konverter satuan lengkap dan akurat untuk panjang, berat, suhu, luas, dan volume. Dilengkapi rumus konversi dan tabel nilai.",
    h1Heading: "Konverter Satuan Universal Online",
    shortIntro: "Ubah satuan pengukuran antara sistem metrik dan imperial untuk berbagai besaran fisika dengan akurasi tinggi.",
    features: [
      "Kategori lengkap: Panjang, Massa/Berat, Suhu, Volume, Luas, dan Kecepatan",
      "Mendukung sistem satuan metrik (SI), imperial, dan tradisional",
      "Kalkulasi waktu nyata dengan tingkat desimal yang dapat disesuaikan",
      "Penjelasan rumus konversi dan faktor pengali yang jelas"
    ],
    howToUseSteps: [
      "Pilih kategori besaran fisika yang ingin dikonversi.",
      "Tentukan satuan asal dan satuan tujuan konversi.",
      "Masukkan nilai angka untuk melihat hasil konversi secara langsung."
    ]
  },
  "currency-converter": {
    name: "Konverter Mata Uang & Kurs Valuta Asing",
    description: "Hitung nilai tukar kurs valas terkini dan konversi lebih dari 150 mata uang dunia seperti IDR, USD, EUR, GBP, JPY, SGD, dan lainnya.",
    seoTitle: "Konverter Mata Uang Real-Time - Kurs Dolar, Rupiah, Euro & Valas",
    metaDescription: "Konversi mata uang dunia secara real-time. Informasi kurs terkini untuk Rupiah, Dolar AS, Euro, Yen, dan 150+ mata uang asing.",
    h1Heading: "Konverter Mata Uang & Kurs Valas Real-Time",
    shortIntro: "Hitung nilai transaksi belanja luar negeri, liburan, atau investasi dengan kurs valuta asing pasar yang akurat dan terbarui.",
    features: [
      "Mendukung lebih dari 150 mata uang dunia (IDR, USD, EUR, SGD, JPY, dll.)",
      "Pembaruan nilai tukar kurs valas secara berkala",
      "Konversi dua arah instan disertai tabel perbandingan",
      "Sangat praktis untuk estimasi anggaran liburan dan belanja online"
    ],
    howToUseSteps: [
      "Pilih mata uang asal dan masukkan jumlah uang yang ingin dikonversi.",
      "Pilih mata uang tujuan.",
      "Lihat jumlah hasil konversi berdasarkan nilai tukar kurs saat ini."
    ]
  },
  "percentage-calculator": {
    name: "Kalkulator Persen (Persentase)",
    description: "Hitung persen dengan cepat: mencari nilai X% dari Y, menentukan persentase proporsi, serta kenaikan dan penurunan persentase.",
    seoTitle: "Kalkulator Persen Online - Hitung Persentase, Diskon & Kenaikan",
    metaDescription: "Kalkulator persentase online mudah dan cepat. Hitung nilai persen, diskon, margin keuntungan, dan persentase perubahan dengan rumus.",
    h1Heading: "Kalkulator Persen dan Perubahan Persentase",
    shortIntro: "Selesaikan semua kebutuhan hitung persentase harian Anda: diskon belanja, margin laba bisnis, kenaikan harga, dan perbandingan nilai.",
    features: [
      "Hitung nilai persentase langsung (Berapa X% dari Y?)",
      "Hitung proporsi persentase (Berapa persen nilai X dari total Y?)",
      "Hitung kenaikan dan penurunan persentase antara dua angka",
      "Dilengkapi penjelasan rumus matematika langkah demi langkah"
    ],
    howToUseSteps: [
      "Pilih model perhitungan persentase yang Anda butuhkan.",
      "Ketikkan angka pada kolom input yang tersedia.",
      "Dapatkan hasil perhitungan matematis yang tepat beserta rumusnya."
    ]
  },
  "discount-calculator": {
    name: "Kalkulator Diskon & Harga Bersih",
    description: "Hitung harga akhir setelah potongan diskon, jumlah uang yang Anda hemat, dan persentase potongan harga belanja Anda.",
    seoTitle: "Kalkulator Diskon Online - Hitung Harga Akhir dan Uang Hemat Belanja",
    metaDescription: "Hitung harga diskon dan total uang yang dihemat saat belanja promo. Mendukung diskon ganda bertingkat dan perhitungan pajak.",
    h1Heading: "Kalkulator Diskon Belanja dan Harga Akhir",
    shortIntro: "Ketahui secara instan berapa total harga yang harus dibayar dan berapa banyak uang yang berhasil dihemat saat promo diskon.",
    features: [
      "Kalkulasi harga awal, persentase diskon, dan harga akhir setelah diskon",
      "Mendukung diskon ganda bertingkat (contoh: diskon 20% + ekstra 10%)",
      "Rincian nominal uang yang berhasil dihemat secara transparan",
      "Opsi untuk menyertakan perhitungan pajak pertambahan nilai"
    ],
    howToUseSteps: [
      "Masukkan harga awal produk sebelum diskon.",
      "Ketikkan persentase diskon yang diberikan penjual.",
      "Lihat harga akhir yang harus dibayar serta nominal uang yang dihemat."
    ]
  },
  "sales-tax-calculator": {
    name: "Kalkulator Pajak Penjualan (PPN / Tax)",
    description: "Hitung nominal pajak pertambahan nilai (PPN), total harga setelah pajak, atau cari harga bersih sebelum dikenakan pajak.",
    seoTitle: "Kalkulator PPN Online - Tambah atau Pisahkan Pajak dari Harga",
    metaDescription: "Hitung tarif PPN dan pajak penjualan secara mudah. Tambahkan atau pisahkan nominal pajak dari total harga barang dan faktur.",
    h1Heading: "Kalkulator PPN (Pajak Pertambahan Nilai)",
    shortIntro: "Hitung besaran PPN yang harus ditambahkan ke harga pokok atau pisahkan pajak dari total harga kotor untuk invoice dan tagihan.",
    features: [
      "Hitung PPN Tambahan (Menambahkan pajak ke harga sebelum pajak)",
      "Hitung PPN Terpisah (Memisahkan nilai pajak dari total harga kotor)",
      "Mendukung tarif standar (seperti 11%) serta persentase kustom bebas",
      "Rincian lengkap antara harga dasar, nilai pajak PPN, dan harga total"
    ],
    howToUseSteps: [
      "Masukkan nilai uang (harga sebelum pajak atau harga total).",
      "Tentukan persentase tarif pajak yang berlaku (misal: 11%).",
      "Pilih apakah ingin menambahkan pajak atau memisahkan pajak dari total."
    ]
  }
};

// ==========================================
// 7. RUSSIAN (ru) - Batch 6.1
// ==========================================
export const MATH_TOOLS_6_1_RU: Record<string, Partial<LocalizedToolMeta>> = {
  "unit-converter": {
    name: "Универсальный Конвертер Единиц",
    description: "Мгновенный перевод величин длины, массы, веса, температуры, объема, площади, скорости и цифровой памяти.",
    seoTitle: "Конвертер Единиц Онлайн Бесплатно - Длина, Вес, Температура и Объем",
    metaDescription: "Универсальный конвертер физических величин: длина, вес, температура, площадь, объем и скорость. Точные таблицы и формулы.",
    h1Heading: "Универсальный Конвертер Единиц Измерения",
    shortIntro: "Легко переводите значения между метрической и британской/американской системами мер с максимальной математической точностью.",
    features: [
      "Широкий выбор категорий: Длина, Масса/Вес, Температура, Объем, Площадь и Скорость",
      "Поддержка метрических (СИ), имперских и традиционных единиц измерения",
      "Мгновенный расчет в реальном времени с выбором точности знаков после запятой",
      "Наглядные формулы перевода и подробные коэффициенты пересчета"
    ],
    howToUseSteps: [
      "Выберите категорию физической величины для перевода.",
      "Укажите исходную и целевую единицы измерения.",
      "Введите числовое значение для мгновенного получения результата."
    ]
  },
  "currency-converter": {
    name: "Конвертер Валют и Курсы Обмена",
    description: "Рассчитывайте актуальные курсы валют и переводите средства между более чем 150 мировыми валютами (RUB, USD, EUR, KZT, BYN, CNY).",
    seoTitle: "Конвертер Валют Онлайн в Реальном Времени - Курс Доллара, Евро, Рубля",
    metaDescription: "Удобный конвертер валют с актуальными курсами обмена. Перевод рублей, долларов, евро, юаней и более 150 мировых валют.",
    h1Heading: "Конвертер Валют и Курсы Обмена в Реальном Времени",
    shortIntro: "Рассчитывайте точную стоимость зарубежных покупок, расходов в путешествиях или инвестиций по текущим рыночным курсам.",
    features: [
      "Поддержка более 150 мировых валют (RUB, USD, EUR, KZT, CNY и др.)",
      "Регулярное обновление официальных рыночных котировок",
      "Мгновенный двусторонний пересчет и наглядная таблица сравнения",
      "Идеальный инструмент для планирования бюджета поездок и интернет-покупок"
    ],
    howToUseSteps: [
      "Выберите исходную валюту и введите сумму для перевода.",
      "Укажите целевую валюту, в которую хотите перевести средства.",
      "Ознакомьтесь с пересчитанной суммой по актуальному курсу."
    ]
  },
  "percentage-calculator": {
    name: "Калькулятор Процентов",
    description: "Быстрый расчет процентов: процент от числа, какую долю составляет число, а также процентное увеличение и уменьшение.",
    seoTitle: "Калькулятор Процентов Онлайн - Расчет Процента от Числа и Изменений",
    metaDescription: "Простой онлайн калькулятор процентов. Вычисление процента от суммы, скидок, наценок, процентной разницы с подробными формулами.",
    h1Heading: "Калькулятор Процентов и Процентных Изменений",
    shortIntro: "Решайте любые повседневные математические задачи с процентами: торговые скидки, наценки, процентный прирост и пропорции.",
    features: [
      "Прямой расчет процента (Сколько будет X% от числа Y?)",
      "Расчет пропорциональной доли (Какой процент составляет X от Y?)",
      "Расчет процентного увеличения и уменьшения между двумя числами",
      "Понятное математическое объяснение используемой формулы"
    ],
    howToUseSteps: [
      "Выберите тип процентного вычисления из предложенных вариантов.",
      "Введите исходные числовые значения в поля ввода.",
      "Получите точный результат и наглядную формулу расчета."
    ]
  },
  "discount-calculator": {
    name: "Калькулятор Скидок и Итоговой Цены",
    description: "Рассчитайте итоговую цену со скидкой, точную сумму сэкономленных денег и реальный процент выгоды при покупках на распродажах.",
    seoTitle: "Калькулятор Скидок Онлайн - Расчет Цены со Скидкой и Экономии",
    metaDescription: "Рассчитайте итоговую цену покупки со скидкой и сумму чистой экономии на распродаже. Поддержка двойных скидок и учета налогов.",
    h1Heading: "Калькулятор Скидок и Цены на Распродаже",
    shortIntro: "Узнайте точную сумму к оплате и размер вашей выгоды при покупках во время акций, распродаж и специальных предложений.",
    features: [
      "Расчет начальной стоимости, процента скидки и финальной цены",
      "Поддержка последовательных и двойных скидок (например, 20% + доп. 10%)",
      "Наглядное отображение сэкономленной денежной суммы",
      "Возможность включения в расчет налоговых сборов"
    ],
    howToUseSteps: [
      "Введите первоначальную цену товара без скидки.",
      "Укажите размер предоставляемой скидки в процентах.",
      "Посмотрите итоговую сумму к оплате и размер денежной экономии."
    ]
  },
  "sales-tax-calculator": {
    name: "Калькулятор НДС и Налога с Продаж",
    description: "Рассчитайте сумму налога на добавленную стоимость (НДС), итоговую стоимость с налогом или выделите НДС из общей суммы.",
    seoTitle: "Калькулятор НДС Онлайн - Начислить или Выделить НДС из Суммы",
    metaDescription: "Онлайн калькулятор НДС. Быстро начислить или выделить налог из суммы по ставке 20%, 10% или произвольному проценту для счетов.",
    h1Heading: "Калькулятор НДС (Начисление и Выделение Налога)",
    shortIntro: "Быстро рассчитайте сумму налога для начисления на чистую стоимость или выделите НДС из общей суммы чека или счета-фактуры.",
    features: [
      "Начисление НДС (переход от суммы без налога к сумме с налогом)",
      "Выделение НДС (извлечение налога из общей валовой суммы)",
      "Поддержка стандартных ставок (20%, 10%) и возможность ввода своей ставки",
      "Четкая детализация: сумма без налога, размер НДС и общая сумма"
    ],
    howToUseSteps: [
      "Введите исходную сумму (без налога или полную с налогом).",
      "Укажите процентную ставку налога (например, 20%).",
      "Выберите операцию: начислить налог или выделить его из суммы."
    ]
  }
};

// ==========================================
// 8. JAPANESE (ja) - Batch 6.1
// ==========================================
export const MATH_TOOLS_6_1_JA: Record<string, Partial<LocalizedToolMeta>> = {
  "unit-converter": {
    name: "単位換算・単位変換ツール",
    description: "長さ、重さ、質量、温度、体積、面積、速度、デジタル容量など、あらゆる物理単位を瞬時に相互変換します。",
    seoTitle: "単位換算ツール 無料オンライン - 長さ・重さ・温度・面積の変換",
    metaDescription: "長さ、重さ、温度、体積、面積、速度などを高精度に変換できる単位換算ツール。メートル法とヤード・ポンド法の変換に対応。",
    h1Heading: "単位換算・単位変換ツール（無料オンライン）",
    shortIntro: "メートル法とヤード・ポンド法（インチ、ポンド、華氏など）の単位を瞬時に正確に計算・相互変換できます。",
    features: [
      "多彩なカテゴリ対応：長さ、質量/重さ、温度、体積、面積、速度",
      "国際単位系（SI単位）、ヤード・ポンド法、日本の伝統単位に対応",
      "小数点以下の桁数指定が可能なリアルタイム変換計算",
      "変換の根拠となる計算式と換算レートを分かりやすく表示"
    ],
    howToUseSteps: [
      "変換したい物理量のカテゴリを選択します。",
      "変換元の単位と変換先の単位を指定します。",
      "数値を入力すると、変換結果がリアルタイムに表示されます。"
    ]
  },
  "currency-converter": {
    name: "為替レート・通貨換算ツール",
    description: "最新の市場為替レートをもとに、日本円（JPY）、米ドル（USD）、ユーロ（EUR）、英ポンドなど150以上の通貨を換算します。",
    seoTitle: "リアルタイム為替計算・通貨換算ツール - 円・ドル・ユーロ相場",
    metaDescription: "リアルタイムの為替レートで世界の通貨を瞬時に計算。円高・円安の確認や海外旅行、越境ECショッピングの予算計算に便利。",
    h1Heading: "為替レート計算＆世界通貨換算ツール",
    shortIntro: "海外旅行、海外通販、外国為替取引に必要な通貨換算を最新レートで素早くシミュレーションできます。",
    features: [
      "世界150以上の通貨に対応（JPY、USD、EUR、GBP、CNYなど）",
      "最新の市場為替レートデータを反映",
      "双方向のリアルタイム相互換算とレート比較表",
      "旅行費用の試算やネットショッピングに最適な便利機能"
    ],
    howToUseSteps: [
      "基準となる通貨を選択し、換算したい金額を入力します。",
      "換算先の通貨を選択します。",
      "現在の為替レートに基づいた換算金額を確認します。"
    ]
  },
  "percentage-calculator": {
    name: "パーセント計算・割合計算ツール",
    description: "何パーセントかの計算、割合の算出、値上げ・値下げによる増減率（前年比・変化率）を素早く計算します。",
    seoTitle: "パーセント計算ツール - 割合・増減率・割引計算オンライン",
    metaDescription: "パーセントの計算が簡単にできる無料オンラインツール。XのY%はいくらか、比率、増加率・減少率の計算式と答えを即座に表示。",
    h1Heading: "パーセント計算・割合＆増減率計算ツール",
    shortIntro: "日常の買い物での割引率、ビジネスでの利益率や前年比の増減など、あらゆる割合計算をミスなく簡単に解決します。",
    features: [
      "基本的なパーセント計算（YのX%はいくら？）",
      "構成比・割合の計算（XはYの何パーセント？）",
      "2つの数値間の増減率（増加率・減少率）の計算",
      "計算の仕組みがひと目でわかるステップごとの数式解説付き"
    ],
    howToUseSteps: [
      "行いたいパーセント計算のパターンを選択します。",
      "入力欄に対応する数値を入力します。",
      "正確な計算結果と適用された計算式を確認します。"
    ]
  },
  "discount-calculator": {
    name: "割引計算・セール価格計算ツール",
    description: "セールやバーゲンでの値引き後の最終支払額、いくら安くなったかのお得額、複数段階の重ね割引を瞬時に計算します。",
    seoTitle: "割引計算機 - セール価格・値引き額・割引率の計算ツール",
    metaDescription: "バーゲンセールやクーポンの割引計算機。値引き後の支払金額とお得になった節約額がすぐ分かります。重ね割引・消費税対応。",
    h1Heading: "割引計算・セール値引き額計算ツール",
    shortIntro: "お買い物中のセール品やタイムセールで、値引き後の最終価格と実際に得する金額を瞬時に把握できます。",
    features: [
      "元値・割引率・値引き後価格の相互計算",
      "重複割引や追加クーポンの計算に対応（例：20%OFFからさらに10%引き）",
      "実際に節約できた値引き金額を分かりやすく明示",
      "消費税を含めた最終支払額の算出にも対応"
    ],
    howToUseSteps: [
      "商品の定価・通常価格を入力します。",
      "割引率（%OFFや割引き）を入力します。",
      "値引き後の支払金額と節約できた割引額を確認します。"
    ]
  },
  "sales-tax-calculator": {
    name: "消費税計算ツール（税込・税抜計算）",
    description: "税抜価格から税込価格を計算する「税込計算」や、税込総額から消費税額を割り出す「税抜計算（税抜き戻し）」を素早く行えます。",
    seoTitle: "消費税計算機 - 税込・税抜価格と消費税額の計算（10%・軽減税率8%対応）",
    metaDescription: "消費税10%および軽減税率8%に対応した消費税計算ツール。税抜から税込への変換、税込からの税抜価格算出が簡単に行えます。",
    h1Heading: "消費税計算ツール（税込・税抜・税額算出）",
    shortIntro: "標準税率10%や軽減税率8%での税込価格の算出や、請求書・領収書に必要な税抜本体価格と消費税額の内訳を簡単に計算します。",
    features: [
      "税抜価格から税込価格の計算（消費税を加算）",
      "税込価格から税抜本体価格の計算（消費税を内税控除）",
      "日本の現行税率（標準10%、軽減税率8%）および自由な税率設定",
      "税抜本体額、消費税額、税込総額のわかりやすい内訳表示"
    ],
    howToUseSteps: [
      "金額（税抜価格または税込価格）を入力します。",
      "適用する消費税率（10%や8%など）を選択します。",
      "「税込にする」または「税抜にする」を選んで内訳を確認します。"
    ]
  }
};
