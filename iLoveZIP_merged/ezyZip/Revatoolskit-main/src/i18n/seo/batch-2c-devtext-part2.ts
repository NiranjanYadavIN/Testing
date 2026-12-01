import { LocalizedToolMeta } from "./pilot-translations";

// ============================================================================
// BATCH 2C - DEVELOPER & TEXT TOOLS (PART 2: IT, ID, RU, JA)
// ============================================================================

export const BATCH_2C_IT: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "Formattatore e Minificatore CSS",
    description: "Formatta, abbellisci o comprimi il tuo codice CSS con indentazione personalizzata, pulizia dei selettori e sintassi impeccabile.",
    seoTitle: "Formattatore CSS Online - Abbellisci e Minifica Codice CSS",
    metaDescription: "Formatta e organizza codice CSS gratis online. Regola l'indentazione, elimina spazi inutili e ottimizza i tuoi fogli di stile.",
    h1Heading: "Formattatore e Pulitore di Codice CSS",
    shortIntro: "Organizza i tuoi fogli di stile CSS con indentazione pulita o comprimi il file per la messa in produzione."
  },
  "epoch-converter": {
    name: "Convertitore Timestamp Unix / Epoch",
    description: "Converti timestamp Unix in date comprensibili e viceversa con supporto a fusi orari, millisecondi e standard ISO 8601.",
    seoTitle: "Convertitore Unix Timestamp Online - Data in Epoch Time",
    metaDescription: "Converti timestamp Unix Epoch in date leggibili in tempo reale. Supporto per secondi, millisecondi e fuso UTC.",
    h1Heading: "Convertitore Timestamp Unix e Data Epoch",
    shortIntro: "Trasforma i timestamp Unix in date e orari chiari e immediatamente comprensibili."
  },
  "find-replace": {
    name: "Trova e Sostituisci Testo",
    description: "Trova e sostituisci parole, frasi o pattern testuali in massa con supporto per espressioni regolari (RegEx).",
    seoTitle: "Trova e Sostituisci Testo Online - Sostituzione con RegEx",
    metaDescription: "Strumento online per trovare e sostituire testo in massa. Sostituisci parole o pattern RegEx con conteggio delle occorrenze in tempo reale.",
    h1Heading: "Trova e Sostituisci Testo in Massa",
    shortIntro: "Sostituisci termini o modelli complessi in documenti lunghi con massima precisione e rapidità."
  },
  "json-compare": {
    name: "Confronta JSON (Diff)",
    description: "Confronta due file o codici JSON affiancati ed evidenzia visivamente chiavi e valori aggiunti, modificati o cancellati.",
    seoTitle: "Confronto JSON Online - Trova Differenze tra File JSON (Diff)",
    metaDescription: "Confronta due documenti JSON online. Individua discrepanze semantiche, campi modificati e differenze strutturali.",
    h1Heading: "Confronto Visivo di Strutture JSON (Diff)",
    shortIntro: "Rileva anomalie e variazioni tra due documenti JSON grazie alla visualizzazione affiancata chiara e interattiva."
  },
  "jwt-generator": {
    name: "Generatore e Decodificatore JWT",
    description: "Genera, firma, decodifica e ispeziona token JSON Web (JWT) con algoritmi standard (HS256) e modifica personalizzata dei claim.",
    seoTitle: "Generatore JWT Online - Creare e Decodificare JSON Web Tokens",
    metaDescription: "Genera e firma JSON Web Tokens (JWT) online. Esamina intestazione, payload e firma per test di sicurezza e API.",
    h1Heading: "Generatore e Verificatore di JSON Web Tokens (JWT)",
    shortIntro: "Crea e collauda token JWT personalizzati per lo sviluppo e l'autenticazione delle tue API web."
  },
  "markdown-previewer": {
    name: "Editor Markdown con Anteprima in Tempo Reale",
    description: "Scrivi e visualizza codice Markdown (GFM) in tempo reale con rendering HTML, tabelle ed evidenziazione del codice.",
    seoTitle: "Editor Markdown Online in Tempo Reale - Anteprima HTML & GFM",
    metaDescription: "Editor Markdown gratuito online con rendering immediato. Supporta GitHub Flavored Markdown, tabelle ed esportazione in HTML.",
    h1Heading: "Editor e Visualizzatore Markdown in Tempo Reale",
    shortIntro: "Scrivi in Markdown con anteprima affiancata sincronizzata e pieno supporto alle tabelle e checklist."
  },
  "regex-tester": {
    name: "Tester per Espressioni Regolari (RegEx)",
    description: "Testa, analizza e convalida espressioni regolari in tempo reale con evidenziazione grafica delle corrispondenze e dei gruppi.",
    seoTitle: "Tester RegEx Online - Convalida Espressioni Regolari",
    metaDescription: "Testa espressioni regolari (RegEx) online. Evidenziazione visiva delle corrispondenze, gruppi di cattura e flag (g, i, m).",
    h1Heading: "Tester e Debugger di Espressioni Regolari (RegEx)",
    shortIntro: "Verifica i tuoi pattern RegEx direttamente nel browser con rilevamento visivo immediato di corrispondenze."
  },
  "reverse-text": {
    name: "Inverti Testo e Parole",
    description: "Inverti caratteri, parole, righe o l'intero testo con un clic per crittografia leggera, giochi di parole e social network.",
    seoTitle: "Invertire Testo Online - Scrivere al Contrario",
    metaDescription: "Inverti il testo online gratis. Scrivi parole e lettere al contrario o ribalta l'ordine delle frasi istantaneamente.",
    h1Heading: "Invertitore di Testo, Parole e Lettere",
    shortIntro: "Ribalta qualsiasi frase da destra a sinistra o inverti l'ordine delle parole in modo completamente automatico."
  },
  "text-line-counter": {
    name: "Contatore di Righe di Testo",
    description: "Conta righe totali, righe vuote, righe con testo, paragrafi e caratteri complessivi nel tuo testo o codice sorgente.",
    seoTitle: "Contatore Righe di Testo Online - Conteggio Righe e Paragrafi",
    metaDescription: "Conta le righe del tuo testo o codice online. Scopri subito righe piene, righe vuote, paragrafi e lunghezza totale.",
    h1Heading: "Contatore di Righe, Paragrafi e Caratteri",
    shortIntro: "Analizza la struttura del tuo testo o codice conteggiando con precisione righe attive e spaziature."
  },
  "text-to-binary": {
    name: "Convertitore da Testo a Binario",
    description: "Converti testo leggibile in sequenze binarie a 8 bit (0 e 1) o decodifica codice binario in caratteri alfanumerici ASCII / UTF-8.",
    seoTitle: "Convertitore da Testo a Binario Online - Traduttore Codice Binario",
    metaDescription: "Converti testo in codice binario e binario in testo online gratis. Traduzione esatta nello standard a 8 bit.",
    h1Heading: "Traduttore da Testo a Binario e da Binario a Testo",
    shortIntro: "Codifica e decodifica messaggi tra il normale alfabeto e stringhe binarie composte da zeri e uni."
  },
  "vcard-qr-generator": {
    name: "Generatore QR Code per Biglietti da Visita (vCard)",
    description: "Crea codici QR con i tuoi dati di contatto (vCard / MeCard): nome, telefono, email e indirizzo per il salvataggio immediato in rubrica.",
    seoTitle: "Generatore QR Code vCard Online - Biglietto da Visita Digitale",
    metaDescription: "Crea QR code per contatti vCard gratis. Consenti ai clienti di scansionare e salvare il tuo numero ed email sullo smartphone.",
    h1Heading: "Generatore di QR Code per Biglietti da Visita vCard",
    shortIntro: "Genera QR code di contatto professionali affinché i tuoi clienti possano salvare i recapiti nella rubrica con una sola scansione."
  },
  "xml-formatter": {
    name: "Formattatore e Validatore XML",
    description: "Formatta, indenta e valida documenti XML non formattati o compressi con controllo di chiusura dei tag.",
    seoTitle: "Formattatore XML Online - Abbellire e Validare Codice XML",
    metaDescription: "Formatta e organizza documenti XML online. Indentazione corretta, verifica dei tag e miglioramento visivo della struttura.",
    h1Heading: "Formattatore e Validatore di Codice XML",
    shortIntro: "Riorganizza file XML con indentazione ordinata e struttura visiva gerarchica per facilitarne la consultazione."
  },
  "yaml-formatter": {
    name: "Formattatore e Validatore YAML",
    description: "Formatta, correggi le indentazioni e valida la sintassi di file di configurazione YAML (Kubernetes, Docker Compose, CI/CD).",
    seoTitle: "Formattatore YAML Online - Valida e Indenta File YAML",
    metaDescription: "Formatta e convalida file YAML online. Correggi errori di indentazione nei tuoi file di configurazione cloud.",
    h1Heading: "Formattatore e Validatore di Sintassi YAML",
    shortIntro: "Assicura la corretta indentazione e la conformità sintattica dei tuoi manifest YAML per container e automazioni."
  },
  "zalgo-generator": {
    name: "Generatore di Testo Zalgo (Glitch)",
    description: "Crea testo corrotto con caratteri diacritici caotici e stile glitch (Zalgo Text) con intensità personalizzabile.",
    seoTitle: "Generatore di Testo Zalgo Online - Scrittura Glitch e Inquietante",
    metaDescription: "Genera testo Zalgo corrotto online. Aggiungi caratteri diacritici inquietanti ed effetti glitch per social network e giochi.",
    h1Heading: "Generatore di Testo Zalgo ed Effetto Glitch",
    shortIntro: "Trasforma testi normali in composizioni visivamente corrotte e disturbanti con caratteri Unicode sovrapposti."
  }
};

export const BATCH_2C_ID: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "Pemformat dan Minifier CSS",
    description: "Rapikan, format, atau kompres kode CSS dengan indentasi khusus, pembersihan selektor, dan sintaks yang bersih.",
    seoTitle: "Pemformat CSS Online - Merapikan dan Memperkecil Kode CSS",
    metaDescription: "Format dan rapikan kode CSS online gratis. Sesuaikan indentasi, hapus spasi berlebih, dan optimalkan stylesheet Anda.",
    h1Heading: "Pemformat dan Pembersih Kode CSS",
    shortIntro: "Rapikan susunan stylesheet CSS Anda dengan indentasi teratur atau kompres menjadi satu baris untuk produksi."
  },
  "epoch-converter": {
    name: "Konverter Timestamp Unix / Epoch",
    description: "Konversi stempel waktu Unix (detik, milidetik) ke tanggal yang mudah dibaca dan sebaliknya dengan dukungan zona waktu dan ISO 8601.",
    seoTitle: "Konverter Unix Timestamp Online - Ubah Epoch ke Tanggal",
    metaDescription: "Konversi timestamp Unix Epoch ke tanggal dan jam terbaca secara real-time. Mendukung detik, milidetik, dan waktu UTC.",
    h1Heading: "Konverter Waktu Epoch dan Unix Timestamp",
    shortIntro: "Ubah angka stempel waktu Unix menjadi format tanggal yang jelas dan mudah dipahami dalam sekejap."
  },
  "find-replace": {
    name: "Cari dan Ganti Teks",
    description: "Temukan dan ganti kata, frasa, atau pola teks secara massal dengan dukungan ekspresi reguler (RegEx).",
    seoTitle: "Cari dan Ganti Teks Online - Penggantian Massal dengan RegEx",
    metaDescription: "Alat online untuk mencari dan mengganti teks massal. Ganti kata atau pola RegEx dengan penghitung kemunculan langsung.",
    h1Heading: "Pencari dan Pengganti Teks Massal",
    shortIntro: "Ganti kata atau pola teks rumit pada dokumen panjang dengan cepat, akurat, dan menyeluruh."
  },
  "json-compare": {
    name: "Pembanding JSON (Diff)",
    description: "Bandingkan dua berkas atau objek JSON secara berdampingan dan sorot perbedaan kunci yang ditambah, diubah, atau dihapus.",
    seoTitle: "Pembanding JSON Online - Temukan Perbedaan Berkas JSON (Diff)",
    metaDescription: "Bandingkan dua kode JSON online. Temukan perbedaan struktur, nilai yang berubah, dan ketidaksesuaian data secara visual.",
    h1Heading: "Pembanding Visual Berkas JSON (JSON Diff)",
    shortIntro: "Identifikasi perubahan nilai dan struktur data antara dua dokumen JSON melalui tampilan perbandingan berdampingan."
  },
  "jwt-generator": {
    name: "Pembuat dan Pengurai JWT",
    description: "Buat, tandatangani, dekode, dan periksa token web JSON (JWT) dengan algoritma standar (HS256) dan edit klaim payload.",
    seoTitle: "Generator JWT Online - Buat dan Dekode JSON Web Token",
    metaDescription: "Buat dan tandatangani JSON Web Token (JWT) online. Periksa header, payload, dan tanda tangan untuk pengujian keamanan API.",
    h1Heading: "Pembuat dan Penguji JSON Web Token (JWT)",
    shortIntro: "Buat dan periksa token JWT dengan payload khusus untuk keperluan pengembangan dan otentikasi API."
  },
  "markdown-previewer": {
    name: "Editor Markdown dengan Pratinjau Langsung",
    description: "Tulis dan lihat pratinjau kode Markdown (GFM) secara real-time dengan render HTML, dukungan tabel, dan sorotan sintaks kode.",
    seoTitle: "Editor Markdown Online Real-Time - Pratinjau & Render HTML",
    metaDescription: "Editor Markdown gratis dengan pratinjau instan. Mendukung GitHub Flavored Markdown, tabel, dan ekspor ke HTML.",
    h1Heading: "Editor dan Penampil Markdown Waktu Nyata",
    shortIntro: "Tulis dokumen Markdown dengan layar pratinjau terbelah yang sinkron serta dukungan format tabel dan daftar periksa."
  },
  "regex-tester": {
    name: "Penguji Ekspresi Reguler (RegEx)",
    description: "Uji, periksa, dan validasi pola ekspresi reguler secara real-time dengan penyorotan kecocokan visual dan grup tangkapan.",
    seoTitle: "Penguji RegEx Online - Uji dan Validasi Ekspresi Reguler",
    metaDescription: "Uji ekspresi reguler (RegEx) online. Penyorotan visual hasil pencocokan, grup tangkapan, dan modifier (g, i, m).",
    h1Heading: "Penguji dan Pemeriksa Ekspresi Reguler (RegEx)",
    shortIntro: "Validasi pola RegEx Anda langsung di browser dengan penandaan visual instan pada teks yang cocok."
  },
  "reverse-text": {
    name: "Balik Teks dan Kata",
    description: "Balik urutan huruf, kata, atau seluruh baris teks dengan satu klik untuk teka-teki, pesan terbalik, dan media sosial.",
    seoTitle: "Balik Teks Online - Menulis Terbalik Huruf & Kata",
    metaDescription: "Balik teks online gratis. Balik huruf dari belakang ke depan atau balik urutan kata dalam kalimat secara instan.",
    h1Heading: "Pembalik Teks, Huruf, dan Kata",
    shortIntro: "Balikkan susunan kalimat dari kanan ke kiri atau ubah urutan kata secara otomatis."
  },
  "text-line-counter": {
    name: "Penghitung Baris Teks",
    description: "Hitung jumlah baris total, baris kosong, baris terisi, paragraf, dan karakter pada teks atau kode pemrograman.",
    seoTitle: "Penghitung Baris Teks Online - Hitung Baris & Paragraf",
    metaDescription: "Hitung baris teks atau kode online. Dapatkan rincian total baris, baris terisi, dan jumlah paragraf seketika.",
    h1Heading: "Penghitung Baris, Paragraf, dan Karakter Teks",
    shortIntro: "Analisis struktur teks atau kode pemrograman Anda dengan menghitung baris aktif dan pemisah paragraf secara akurat."
  },
  "text-to-binary": {
    name: "Konverter Teks ke Biner",
    description: "Ubah teks alfabet biasa menjadi kode biner 8-bit (0 dan 1) atau terjemahkan kembali kode biner menjadi karakter ASCII / UTF-8.",
    seoTitle: "Konverter Teks ke Biner Online - Penerjemah Kode Biner",
    metaDescription: "Ubah teks menjadi angka biner dan biner menjadi teks online gratis. Pengkodean standar 8-bit ASCII yang akurat.",
    h1Heading: "Penerjemah Teks ke Biner dan Biner ke Teks",
    shortIntro: "Enkripsi dan dekripsi pesan antara huruf alfabet biasa dan deretan angka biner nol dan satu."
  },
  "vcard-qr-generator": {
    name: "Pembuat QR Code Kontak (vCard)",
    description: "Buat kode QR dengan informasi kontak (vCard / MeCard): nama, telepon, email, dan alamat yang bisa disimpan dengan sekali pindai.",
    seoTitle: "Pembuat QR Code vCard Online - Kartu Nama Digital",
    metaDescription: "Buat kode QR kartu kontak vCard gratis. Memungkinkan klien memindai dan menyimpan nomor telepon serta email Anda ke kontak ponsel.",
    h1Heading: "Pembuat Kode QR untuk Kartu Kontak (vCard)",
    shortIntro: "Rancang kartu nama digital berformat QR Code agar calon klien dapat menyimpan kontak Anda dengan mudah."
  },
  "xml-formatter": {
    name: "Pemformat dan Validasi XML",
    description: "Format, rapikan indentasi, dan validasi dokumen XML yang berantakan atau terkompresi dengan pemeriksaan penutup tag.",
    seoTitle: "Pemformat XML Online - Merapikan dan Memvalidasi Kode XML",
    metaDescription: "Format dan rapikan berkas XML online. Indentasi teratur, validasi tag, dan peningkatan keterbacaan data secara instan.",
    h1Heading: "Pemformat dan Penguji Sintaks XML",
    shortIntro: "Tata ulang dokumen XML dengan indentasi yang jelas dan struktur hierarki rapi agar mudah dibaca."
  },
  "yaml-formatter": {
    name: "Pemformat dan Validasi YAML",
    description: "Format, rapikan spasi indentasi, dan periksa sintaks berkas konfigurasi YAML (Kubernetes, Docker Compose, CI/CD).",
    seoTitle: "Pemformat YAML Online - Rapikan dan Validasi Berkas YAML",
    metaDescription: "Format dan validasi berkas YAML online. Perbaiki kesalahan spasi indentasi pada berkas konfigurasi cloud Anda.",
    h1Heading: "Pemformat dan Pemeriksa Sintaks YAML",
    shortIntro: "Pastikan ketepatan spasi dan kepatuhan sintaks dokumen YAML Anda untuk konfigurasi kontainer dan deployment."
  },
  "zalgo-generator": {
    name: "Generator Teks Zalgo (Glitch)",
    description: "Buat teks rusak dengan tanda diakritik Unicode menyeramkan dan efek glitch (Teks Zalgo) dengan tingkat kekacauan yang dapat diatur.",
    seoTitle: "Generator Teks Zalgo Online - Teks Glitch & Menyeramkan",
    metaDescription: "Buat teks rusak berantakan Zalgo online. Tambahkan karakter diakritik unik dan efek glitch untuk media sosial dan game.",
    h1Heading: "Pembuat Teks Rusak Zalgo dan Efek Glitch",
    shortIntro: "Ubah tulisan biasa menjadi susunan teks rusak penuh interferensi Unicode bergaya seram dan misterius."
  }
};

export const BATCH_2C_RU: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "Форматирование и минификация CSS",
    description: "Форматируйте, выравнивайте отступы или сжимайте CSS-код с настраиваемой табуляцией, очисткой селекторов и чистым синтаксисом.",
    seoTitle: "Форматирование CSS онлайн - Форматировать и сжать код CSS",
    metaDescription: "Форматируйте и очищайте CSS-код онлайн бесплатно. Настройте аккуратные отступы, удалите пробелы и оптимизируйте стили сайта.",
    h1Heading: "Форматирование и оптимизация кода CSS",
    shortIntro: "Приведите каскадные таблицы стилей в читаемый вид с красивыми отступами или сожмите файл для ускорения загрузки."
  },
  "epoch-converter": {
    name: "Конвертер времени Epoch / Unix Timestamp",
    description: "Конвертируйте временные метки Unix в понятные даты и обратно с поддержкой часовых поясов, миллисекунд и формата ISO 8601.",
    seoTitle: "Конвертер Unix Timestamp онлайн - Перевести Epoch в дату",
    metaDescription: "Перевод Unix Timestamp в понятные дату и время онлайн. Поддержка секунд, миллисекунд и часовых поясов в реальном времени.",
    h1Heading: "Конвертер меток времени Unix и Epoch",
    shortIntro: "Мгновенно преобразуйте числовые метки времени Unix в привычный формат даты и времени."
  },
  "find-replace": {
    name: "Поиск и замена текста",
    description: "Находите и заменяйте слова, фразы или текстовые шаблоны в больших объемах с поддержкой регулярных выражений (RegEx).",
    seoTitle: "Поиск и замена текста онлайн - Массовая замена с RegEx",
    metaDescription: "Онлайн-инструмент массового поиска и замены текста. Заменяйте слова и шаблоны регулярных выражений со счетчиком совпадений.",
    h1Heading: "Массовый поиск и замена текста",
    shortIntro: "Быстро и безошибочно заменяйте повторяющиеся слова или сложные шаблоны в больших текстовых документах."
  },
  "json-compare": {
    name: "Сравнение JSON файлов (Diff)",
    description: "Сравните два объекта или файла JSON на одном экране и визуально найдите добавленные, удаленные или измененные ключи.",
    seoTitle: "Сравнение JSON онлайн - Найти различия между файлами JSON (Diff)",
    metaDescription: "Сравните два файла JSON онлайн. Наглядное выделение изменений в структуре, измененных значений и несоответствий данных.",
    h1Heading: "Визуальное сравнение файлов JSON (Diff)",
    shortIntro: "Выявляйте семантические различия и измененные параметры между двумя документами JSON с разделением экрана."
  },
  "jwt-generator": {
    name: "Генератор и декодер JWT",
    description: "Создавайте, подписывайте, декодируйте и проверяйте веб-токены JSON (JWT) со стандартными алгоритмами (HS256) и правкой клеймов.",
    seoTitle: "Генератор JWT токенов онлайн - Создать и декодировать JSON Web Token",
    metaDescription: "Создавайте и подписывайте токены JWT онлайн. Просматривайте заголовок, полезную нагрузку и подпись для тестирования API.",
    h1Heading: "Генератор и отладчик веб-токенов JSON (JWT)",
    shortIntro: "Создавайте и декодируйте токены JWT с настраиваемыми заголовками и данными для проверки безопасности API."
  },
  "markdown-previewer": {
    name: "Онлайн редактор Markdown с предпросмотром",
    description: "Пишите и просматривайте разметку Markdown (GFM) в реальном времени с отображением HTML, поддержкой таблиц и блоков кода.",
    seoTitle: "Редактор Markdown онлайн с предпросмотром - Рендеринг HTML и GFM",
    metaDescription: "Бесплатный онлайн редактор Markdown с живым предпросмотром. Поддержка таблиц, списков задач и экспорта в чистый HTML.",
    h1Heading: "Редактор и предпросмотр Markdown в реальном времени",
    shortIntro: "Создавайте тексты в формате Markdown с синхронизированным окном предпросмотра и поддержкой стандарта GitHub."
  },
  "regex-tester": {
    name: "Тестирование регулярных выражений (RegEx)",
    description: "Проверяйте, отлаживайте и тестируйте регулярные выражения в реальном времени с подсветкой совпадений и групп захвата.",
    seoTitle: "Тестирование RegEx онлайн - Проверка регулярных выражений",
    metaDescription: "Онлайн проверка регулярных выражений RegEx. Подсветка совпадений, разбор групп захвата и поддержка флагов (g, i, m).",
    h1Heading: "Тестер и отладчик регулярных выражений (RegEx)",
    shortIntro: "Проверяйте работу регулярных выражений прямо в браузере с мгновенным выделением всех совпадений в тексте."
  },
  "reverse-text": {
    name: "Перевернуть текст задом наперед",
    description: "Инвертируйте текст, буквы, порядок слов или целые строки в один клик для загадок, шифров и публикации в соцсетях.",
    seoTitle: "Перевернуть текст задом наперед онлайн - Зеркальный текст",
    metaDescription: "Переверните текст задом наперед бесплатно онлайн. Инвертируйте буквы, слова или строки текста мгновенно.",
    h1Heading: "Инвертор текста, слов и букв задом наперед",
    shortIntro: "Разворачивайте любые фразы справа налево или меняйте порядок слов в автоматическом режиме."
  },
  "text-line-counter": {
    name: "Счетчик строк текста",
    description: "Подсчитайте общее число строк, пустые строки, заполненные строки, абзацы и общее количество символов в тексте или коде.",
    seoTitle: "Счетчик строк текста онлайн - Посчитать строки и абзацы",
    metaDescription: "Подсчет строк в тексте или коде онлайн. Мгновенно узнайте количество строк, непустых строк, абзацев и символов.",
    h1Heading: "Счетчик строк, абзацев и символов текста",
    shortIntro: "Анализируйте структуру вашего текстового документа или фрагмента кода с подсчетом строк и переносов."
  },
  "text-to-binary": {
    name: "Конвертер текста в двоичный код",
    description: "Преобразуйте обычный текст в 8-битный двоичный код (нули и единицы) или переведите двоичный код обратно в символы.",
    seoTitle: "Конвертер текста в двоичный код онлайн - Переводчик в бинарный код",
    metaDescription: "Перевод текста в двоичный код (нули и единицы) и обратно онлайн. Точная кодировка в 8-битном стандарте ASCII.",
    h1Heading: "Переводчик текста в двоичный код и обратно",
    shortIntro: "Кодируйте и декодируйте сообщения между привычными буквами и бинарными цепочками из нулей и единиц."
  },
  "vcard-qr-generator": {
    name: "Генератор QR-кода визитки (vCard)",
    description: "Создайте QR-код со своими контактными данными (vCard / MeCard): имя, телефон, email и адрес для сохранения контактов в один скан.",
    seoTitle: "Генератор QR-кода визитки vCard онлайн - Электронная визитка",
    metaDescription: "Создайте QR-код для контакта vCard бесплатно. Позвольте клиентам отсканировать и мгновенно сохранить ваши контакты в телефон.",
    h1Heading: "Генератор QR-кода электронных визиток (vCard)",
    shortIntro: "Создавайте профессиональные визитные QR-коды, чтобы клиенты могли сохранить ваши данные в записную книжку телефона."
  },
  "xml-formatter": {
    name: "Форматирование и валидатор XML",
    description: "Форматируйте, выравнивайте и валидируйте неструктурированный или сжатый код XML с проверкой корректности тегов.",
    seoTitle: "Форматирование XML онлайн - Форматировать и проверить код XML",
    metaDescription: "Форматируйте и выравнивайте XML-документы онлайн. Аккуратные отступы, проверка закрытия тегов и наглядная структура.",
    h1Heading: "Форматирование и проверка структуры XML",
    shortIntro: "Приведите документы XML в структурированный вид с понятной иерархией для удобного чтения данных."
  },
  "yaml-formatter": {
    name: "Форматирование и валидатор YAML",
    description: "Форматируйте, выравнивайте пробелы отступов и проверяйте синтаксис файлов конфигурации YAML (Kubernetes, Docker Compose).",
    seoTitle: "Форматирование YAML онлайн - Проверить и форматировать YAML",
    metaDescription: "Форматируйте и проверяйте синтаксис файлов YAML онлайн. Исправьте ошибки с отступами в конфигурационных файлах.",
    h1Heading: "Форматирование и проверка синтаксиса YAML",
    shortIntro: "Обеспечьте строгую точность отступов и синтаксическую корректность ваших манифестов YAML для серверов."
  },
  "zalgo-generator": {
    name: "Генератор Залго текста (Glitch)",
    description: "Создавайте пугающий текст с искаженными диакритическими символами и эффектом глитча (Zalgo Text) с настройкой безумия.",
    seoTitle: "Генератор Залго текста онлайн - Глитч и криповый шрифт",
    metaDescription: "Создание искаженного текста Залго онлайн. Добавьте хаотичные диакритические знаки и глитч-эффект для соцсетей и игр.",
    h1Heading: "Генератор текста Залго и глитч-эффектов",
    shortIntro: "Превращайте обычные слова в хаотичные, искаженные Unicode-символы с настраиваемой степенью искажения."
  }
};

export const BATCH_2C_JA: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "CSS 整形＆圧縮（Minifier）ツール",
    description: "乱雑なCSSコードを適切なインデントで美しく整形（Beautify）するか、ファイルサイズ削減のために1行に圧縮（Minify）します。",
    seoTitle: "CSS 整形ツールオンライン - CSSの整形・圧縮・インデント調整",
    metaDescription: "CSSコードをオンラインで自動整形。インデント幅の調整、セレクタの整理、不要なスペースの圧縮をブラウザ上で実行できます。",
    h1Heading: "CSS コード整形・圧縮ツール",
    shortIntro: "CSSスタイルシートを読みやすいインデント構造に整えるか、本番配信用に最小サイズに圧縮します。"
  },
  "epoch-converter": {
    name: "Unix Epoch タイムスタンプ変換ツール",
    description: "Unixタイムスタンプ（秒・ミリ秒）を人間が読める日時に変換し、カレンダー日付からタイムスタンプへの逆変換も行えます。",
    seoTitle: "Unix タイムスタンプ変換オンライン - Epoch 時間を日時に変換",
    metaDescription: "Unix Epochタイムスタンプと日時を相互変換。リアルタイム時計、ミリ秒対応、JSTやUTCタイムゾーンの変換に対応しています。",
    h1Heading: "Unix タイムスタンプ・Epoch 時間相互変換ツール",
    shortIntro: "数字のUnixタイムスタンプを即座にわかりやすい日付・時刻形式へ相互に変換します。"
  },
  "find-replace": {
    name: "テキスト一括検索・置換ツール",
    description: "大量の文章から指定した文字列や正規表現パターンを検索し、一括で別のテキストへ高速かつ正確に置換します。",
    seoTitle: "テキスト一括置換ツールオンライン - 正規表現対応の一括置換",
    metaDescription: "テキストの一括検索と置換をオンラインで実行。正規表現（RegEx）の活用やリアルタイムでのヒット件数確認が可能です。",
    h1Heading: "テキスト・文字列一括検索＆置換ツール",
    shortIntro: "長文ドキュメント内の特定文字列や複雑なパターンを一瞬で正確に検索・置換します。"
  },
  "json-compare": {
    name: "JSON 比較（Diff）ツール",
    description: "2つのJSONデータやファイルを左右に並べて比較し、追加・削除・変更されたキーや値の差分を色分けして可視化します。",
    seoTitle: "JSON 比較ツールオンライン - JSON ファイルの差分比較（Diff）",
    metaDescription: "2つのJSONコードの差分をオンラインで比較。変更箇所や構造の違いを色分け表示して素早く発見できます。",
    h1Heading: "JSON 構造・差分ビジュアル比較ツール（Diff）",
    shortIntro: "左右に並べた画面で2つのJSONデータの構造差分や値の変更箇所を瞬時に識別します。"
  },
  "jwt-generator": {
    name: "JWT 生成＆デコードツール",
    description: "標準アルゴリズム（HS256）でJSON Web Token（JWT）を生成・署名し、ヘッダーやペイロードのデコード・検証を行います。",
    seoTitle: "JWT 生成・デコードツールオンライン - JSON Web Token 検証",
    metaDescription: "JSON Web Token（JWT）をオンラインで生成・デコード。ヘッダー、ペイロード、署名の検証やAPI認証テストを支援します。",
    h1Heading: "JSON Web Token（JWT）生成・デバッグツール",
    shortIntro: "API開発や認証テストに必要なJWTトークンの作成、署名、内容確認をブラウザ上で手軽に行えます。"
  },
  "markdown-previewer": {
    name: "Markdown リアルタイムプレビュー＆エディタ",
    description: "GitHub準拠のMarkdown（GFM）を記述しながら、リアルタイムにHTMLレンダリング画面で確認・エクスポートできます。",
    seoTitle: "Markdown プレビューオンライン - リアルタイム編集＆HTML変換",
    metaDescription: "無料のオンラインMarkdownエディタ。リアルタイムプレビュー、表（テーブル）、コードハイライト、HTML変換に対応。",
    h1Heading: "Markdown リアルタイムエディタ＆プレビューワー",
    shortIntro: "左右分割画面で記述内容を即座に確認しながら、快適にMarkdown文書を作成・確認できます。"
  },
  "regex-tester": {
    name: "正規表現（RegEx）テスター",
    description: "正規表現パターンをリアルタイムにテストし、マッチ箇所のハイライトやキャプチャグループの抽出結果を視覚的に検証します。",
    seoTitle: "正規表現テスターオンライン - RegEx の検証とリアルタイムテスト",
    metaDescription: "ブラウザで正規表現をリアルタイム検証。マッチ箇所のハイライト表示、キャプチャグループの確認、フラグ設定に対応しています。",
    h1Heading: "正規表現（RegEx）テスト＆デバッグツール",
    shortIntro: "入力した正規表現パターンが意図通りに動作しているかを即座に視覚的ハイライトで確認できます。"
  },
  "reverse-text": {
    name: "テキスト逆順・文字反転ツール",
    description: "文章や文字列、単語の順番、行全体の並びを1クリックで反対（逆順）に反転させ、暗号遊びやSNS投稿に活用します。",
    seoTitle: "テキスト逆順変換オンライン - 文字や単語を逆さまにするツール",
    metaDescription: "文字列を逆順に反転する無料オンラインツール。文字単位、単語単位、行単位でテキストを瞬時に逆から並べ替えます。",
    h1Heading: "文字列・テキスト逆順並べ替えツール",
    shortIntro: "文字の並びを後ろから前へと反転させたり、単語の順序を一瞬で逆順に並べ替えます。"
  },
  "text-line-counter": {
    name: "テキスト行数・段落カウンター",
    description: "テキストやプログラムコードの総行数、空行数、実行数、段落数、文字数をリアルタイムに高精度で集計します。",
    seoTitle: "テキスト行数カウントオンライン - 行数・段落・文字数カウンター",
    metaDescription: "テキストやソースコードの行数をオンラインでカウント。総行数、空白行、実テキスト行数を瞬時に集計します。",
    h1Heading: "テキスト行数・段落・文字数カウントツール",
    shortIntro: "文章やコードを貼り付けるだけで、行数や段落数などの構造データを瞬時に分析します。"
  },
  "text-to-binary": {
    name: "テキスト ⇔ 2進数 相互変換ツール",
    description: "通常の文字列を8ビットの2進数（0と1の並び）に変換し、2進数コードを元のアルファベット文字列へ正確に復元します。",
    seoTitle: "テキスト 2進数変換オンライン - 文字列とバイナリコード相互変換",
    metaDescription: "テキストを2進数コード（0と1）に変換し、2進数をテキストに戻す無料オンラインツール。8ビットASCII規格準拠。",
    h1Heading: "テキストから2進数・バイナリコード相互変換ツール",
    shortIntro: "普段の文章とコンピューターの基本言語である0と1の2進数表記を相互に翻訳します。"
  },
  "vcard-qr-generator": {
    name: "vCard 連絡先 QRコード作成ツール",
    description: "氏名、電話番号、メールアドレス、会社名などの連絡先情報（vCard / MeCard）を1回のスキャンで登録できるQRコードを生成します。",
    seoTitle: "vCard QRコード作成オンライン - デジタル名刺・連絡先QR生成",
    metaDescription: "連絡先を登録できるvCard QRコードを無料作成。スマホで読み取るだけでアドレス帳に直接登録できるQRコードを発行します。",
    h1Heading: "vCard 連絡先・デジタル名刺 QRコード生成ツール",
    shortIntro: "相手がスマートフォンでスキャンするだけで連絡帳に登録できる便利なQRコードを作成します。"
  },
  "xml-formatter": {
    name: "XML 整形＆構文バリデータ",
    description: "改行のないXMLコードや難読化されたファイルを適切なインデントで美しく整形し、タグの閉じ忘れなどの構文エラーを検証します。",
    seoTitle: "XML 整形ツールオンライン - XML コードの整形と構文チェック",
    metaDescription: "XMLコードをオンラインで自動整形。階層構造のインデント調整やタグ構文の妥当性チェックをブラウザ上で実行できます。",
    h1Heading: "XML コード整形・インデント・バリデータ",
    shortIntro: "見づらいXMLデータを整った階層レイアウトに変換し、データの可読性とデバッグ効率を高めます。"
  },
  "yaml-formatter": {
    name: "YAML 整形＆構文チェックツール",
    description: "KubernetesやDocker ComposeなどのYAML設定ファイルのインデントスペースを整え、構文エラーをブラウザ上で検知します。",
    seoTitle: "YAML 整形ツールオンライン - YAML の構文チェックとインデント整形",
    metaDescription: "YAMLファイルをオンラインで整形・検証。インデントのズレや構文ミスを自動検知してエラーのない設定ファイルを作成します。",
    h1Heading: "YAML 設定ファイル整形・構文検証ツール",
    shortIntro: "インデントが重要なYAMLファイルのスペースの乱れを修正し、デプロイ前の構文エラーを防止します。"
  },
  "zalgo-generator": {
    name: "Zalgo（ザルゴ）文字・カオス文字ジェネレーター",
    description: "通常の文字列に無数の結合用ダイアクリティカルマークを付加し、不気味に崩れたグリッチ風テキスト（Zalgo文字）を生成します。",
    seoTitle: "Zalgo 文字ジェネレーターオンライン - カオス文字・グリッチフォント作成",
    metaDescription: "崩れた文字や不気味なテキストをオンラインで生成。狂気の度合いをスライダーで調節してSNSやゲーム用のカオス文字を作成できます。",
    h1Heading: "Zalgo 崩壊テキスト・グリッチ文字生成ツール",
    shortIntro: "文字の上下に無数の記号を重ねて、奇怪で不気味なグリッチ文字を手軽に生み出します。"
  }
};
