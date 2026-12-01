import type { LocalizedToolMeta } from "../seo/pilot-translations";

// ==========================================
// ITALIAN (IT) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_IT: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "Convertitore YAML in JSON e JSON in YAML",
    description: "Converti file e strutture YAML in JSON e viceversa all'istante con convalida precisa della sintassi.",
    seoTitle: "Convertitore YAML in JSON Online Gratis - Trasforma JSON in YAML",
    metaDescription: "Converti strutture YAML in JSON e viceversa online. Validazione indentazione, download file ed elaborazione sicura nel browser.",
    h1Heading: "Convertitore YAML in JSON / JSON in YAML Online",
    shortIntro: "Trasforma i tuoi file di configurazione tra YAML e JSON con rilevamento automatico della sintassi e formattazione pulita.",
    features: ["Conversione bidirezionale istantanea (YAML <-> JSON)", "Convalida rigorosa della sintassi in tempo reale", "Preserva i tipi di dati nativi (array, booleani, numeri)", "Elaborazione 100% lato client con totale privacy"],
    howToUseSteps: ["Incolla il codice YAML o JSON nell'area di input", "Seleziona la direzione di conversione desiderata", "Controlla la struttura convertita nel riquadro di output", "Copia il risultato o scarica il file"]
  },
  "json-to-excel-converter": {
    name: "Convertitore JSON in Excel e CSV",
    description: "Converti array e oggetti JSON in fogli di calcolo Excel (.xlsx) e file tabulari CSV in pochi secondi.",
    seoTitle: "Convertitore JSON in Excel Online - Convertire JSON in XLSX e CSV",
    metaDescription: "Trasforma dati JSON complessi in file Excel XLSX scaricabili e tabelle CSV strutturate gratuitamente.",
    h1Heading: "Convertitore JSON in Excel / CSV Online",
    shortIntro: "Esporta risposte di API e oggetti JSON nidificati in comodi fogli di calcolo Excel pronti per l'analisi dati.",
    features: ["Appiattimento automatico delle strutture JSON nidificate", "Esportazione diretta in formato Microsoft Excel (.xlsx)", "Download alternativo in formato CSV", "Anteprima tabellare interattiva prima del download"],
    howToUseSteps: ["Incolla il tuo array JSON nell'editor", "Visualizza l'anteprima tabellare generata", "Scegli se esportare in Excel (.xlsx) o CSV", "Scarica subito il tuo foglio di calcolo"]
  },
  "curl-to-fetch-converter": {
    name: "Convertitore cURL in Fetch (JavaScript)",
    description: "Converti comandi da terminale cURL in codice JavaScript fetch() moderno e pronto per le tue applicazioni web.",
    seoTitle: "Convertitore cURL in Fetch Online - Trasforma cURL in JS Fetch",
    metaDescription: "Trasforma comandi cURL in codice JavaScript fetch() nativo o funzioni async/await istantaneamente.",
    h1Heading: "Convertitore da cURL a Fetch (JavaScript) Online",
    shortIntro: "Incolla comandi cURL complessi da terminale o Postman per ottenere il codice JavaScript fetch corrispondente con intestazioni e parametri.",
    features: ["Supporto per tutti i metodi HTTP (GET, POST, PUT, DELETE)", "Mappatura automatica di intestazioni e token di autorizzazione", "Generazione di codice async/await pulito", "Compatibile con payload JSON e dati modulo"],
    howToUseSteps: ["Incolla il comando cURL copiato", "Il codice JavaScript fetch() verrà generato all'istante", "Scegli lo stile di codice preferito (Promises o async/await)", "Copia lo snippet nel tuo progetto"]
  },
  "diff-checker": {
    name: "Confronto Testo e Codice (Diff Checker)",
    description: "Confronta due testi o file di codice riga per riga per evidenziare aggiunte, rimozioni e modifiche a colori.",
    seoTitle: "Diff Checker Testo e Codice Online - Confronta Differenze",
    metaDescription: "Confronta due testi o frammenti di codice affiancati. Evidenziazione a colori per righe modificate, eliminate e aggiunte.",
    h1Heading: "Confronto Testo e Codice Online (Diff Checker)",
    shortIntro: "Individua le differenze esatte tra due versioni di un testo o file sorgente con una visualizzazione comparativa chiara.",
    features: ["Confronto accurato riga per riga e parola per parola", "Visualizzazione affiancata (Split) o unificata (Unified)", "Codifica colore intuitiva: verde (aggiunto), rosso (eliminato)", "Statistiche dettagliate sul numero di modifiche trovate"],
    howToUseSteps: ["Incolla il testo originale a sinistra", "Incolla il testo modificato a destra", "Fai clic su Confronta Testi", "Esamina le differenze evidenziate a schermo"]
  },
  "html-to-markdown": {
    name: "Convertitore HTML in Markdown",
    description: "Converti codice HTML formattato in sintassi Markdown pulita (.md) preservando tabelle, liste, link e intestazioni.",
    seoTitle: "Convertitore HTML in Markdown Online - Trasforma HTML in MD",
    metaDescription: "Trasforma frammenti HTML in testo Markdown pulito. Supporto per tabelle, elenchi, citazioni, blocchi di codice e immagini.",
    h1Heading: "Convertitore da HTML a Markdown Online",
    shortIntro: "Converti rapidamente contenuti di pagine web o tag HTML in documenti Markdown standardizzati per blog e documentazioni.",
    features: ["Rimozione automatica di tag HTML superflui", "Supporto per tabelle e sintassi GitHub Flavored Markdown (GFM)", "Preserva i blocchi di codice con etichetta del linguaggio", "Copia rapida o download del file .md"],
    howToUseSteps: ["Incolla il codice HTML nell'area di input", "La conversione in Markdown avviene in tempo reale", "Controlla l'anteprima renderizzata", "Copia il testo Markdown generato"]
  },
  "markdown-to-html": {
    name: "Convertitore Markdown in HTML",
    description: "Converti testo Markdown (.md) in codice HTML semantico con anteprima visuale in tempo reale del risultato.",
    seoTitle: "Convertitore Markdown in HTML Online - Renderizza MD in HTML",
    metaDescription: "Converti file Markdown in codice HTML semantico e pulito. Ideale per blog, documentazioni e siti web statici.",
    h1Heading: "Convertitore da Markdown a HTML Online",
    shortIntro: "Scrivi o incolla testo in Markdown e ottieni immediatamente il codice HTML corrispondente con anteprima dal vivo.",
    features: ["Compatibilità totale con GitHub Flavored Markdown (GFM)", "Generazione di codice HTML5 pulito e semantico", "Anteprima grafica in tempo reale", "Opzioni per copiare HTML formattato o minificato"],
    howToUseSteps: ["Digita o incolla il testo Markdown nell'editor", "Visualizza l'anteprima dal vivo e il codice generato", "Personalizza le impostazioni di rendering se necessario", "Copia il codice HTML generato"]
  },
  "css-clamp-calculator": {
    name: "Calcolatore CSS Clamp (Tipografia Fluida)",
    description: "Calcola le funzioni CSS clamp() per creare font e spaziature fluide e responsive tra diverse dimensioni di schermo.",
    seoTitle: "Calcolatore CSS Clamp Online - Tipografia e Spaziature Fluide",
    metaDescription: "Genera valori CSS clamp(min, val, max) per font e margini che scalano uniformemente dallo smartphone al desktop.",
    h1Heading: "Calcolatore Tipografia Fluida CSS Clamp",
    shortIntro: "Crea layout responsive moderni e tipografia fluida continua senza dover scrivere innumerevoli media query statiche.",
    features: ["Calcolo automatico di pendenza (slope) e intercetta in rem/vw", "Grafico interattivo della curva di ridimensionamento", "Impostazione di larghezze minime e massime di viewport", "Codice CSS pronto all'uso da copiare"],
    howToUseSteps: ["Inserisci le dimensioni minime e massime del font in px o rem", "Imposta le larghezze di viewport iniziale e finale", "Analizza la curva di ridimensionamento generata", "Copia la proprietà CSS clamp() generata"]
  },
  "words-to-time-calculator": {
    name: "Calcolatore da Parole a Tempo di Lettura e Parlato",
    description: "Calcola il tempo stimato di lettura e parlato (discorso) in base al conteggio delle parole o al testo inserito.",
    seoTitle: "Calcolatore Parole in Tempo di Lettura e Discorso Online",
    metaDescription: "Calcola quanti minuti occorrono per leggere o recitare un testo. Regola le parole per minuto (WPM) per podcast e video.",
    h1Heading: "Calcolatore da Parole a Tempo di Lettura e Voce",
    shortIntro: "Stima con precisione la durata di discorsi, presentazioni, articoli di blog e copioni video a partire dal testo.",
    features: ["Ritmi regolabili: lettura silenziosa, parlato lento, normale o rapido", "Calcolo in tempo reale in minuti e secondi", "Conteggio simultaneo di parole, caratteri e paragrafi", "Indispensabile per oratori, podcaster e content creator"],
    howToUseSteps: ["Incolla il tuo testo o copione nell'area principale", "Seleziona la velocità di lettura o parlato desiderata (WPM)", "Visualizza all'istante la durata stimata del testo", "Adatta il ritmo al tuo stile di presentazione"]
  }
};

// ==========================================
// INDONESIAN (ID) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_ID: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "Konverter YAML ke JSON & JSON ke YAML",
    description: "Konversi file dan struktur data YAML ke JSON dan sebaliknya secara instan dengan validasi sintaks akurat.",
    seoTitle: "Konverter YAML ke JSON Online Gratis - Ubah JSON ke YAML",
    metaDescription: "Konversi YAML ke JSON dan sebaliknya secara online. Validasi indentasi, unduh berkas, dan pemrosesan peramban yang aman.",
    h1Heading: "Konverter YAML ke JSON / JSON ke YAML Online",
    shortIntro: "Ubah berkas konfigurasi antara format YAML dan JSON dengan deteksi sintaks otomatis dan format rapi.",
    features: ["Konversi dua arah instan (YAML <-> JSON)", "Validasi sintaks ketat secara real-time", "Mempertahankan tipe data asli (larik, boolean, angka)", "Pemrosesan 100% di sisi klien tanpa simpan data"],
    howToUseSteps: ["Tempel kode YAML atau JSON Anda di kotak input", "Pilih arah konversi yang diinginkan", "Periksa struktur hasil konversi di panel output", "Salin hasil atau unduh filenya"]
  },
  "json-to-excel-converter": {
    name: "Konverter JSON ke Excel dan CSV",
    description: "Ubah larik dan objek JSON menjadi spreadsheet Microsoft Excel (.xlsx) dan tabel CSV dalam hitungan detik.",
    seoTitle: "Konverter JSON ke Excel Online - Ubah JSON ke XLSX dan CSV",
    metaDescription: "Transformasi data JSON kompleks menjadi berkas Excel (.xlsx) dan tabel CSV terstruktur secara gratis.",
    h1Heading: "Konverter JSON ke Excel / CSV Online",
    shortIntro: "Ekspor respon API dan objek JSON bersarang ke lembar kerja Excel yang siap untuk analisis data.",
    features: ["Perataan otomatis struktur JSON bersarang", "Ekspor langsung ke format Microsoft Excel (.xlsx)", "Opsi unduhan alternatif dalam format CSV", "Pratinjau tabel interaktif sebelum diunduh"],
    howToUseSteps: ["Tempel data atau larik JSON Anda di editor", "Lihat pratinjau tabel yang dihasilkan otomatis", "Pilih format ekspor Excel (.xlsx) atau CSV", "Unduh berkas spreadsheet Anda seketika"]
  },
  "curl-to-fetch-converter": {
    name: "Konverter cURL ke Fetch (JavaScript)",
    description: "Ubah perintah terminal cURL menjadi kode JavaScript fetch() modern yang siap pakai dalam aplikasi web Anda.",
    seoTitle: "Konverter cURL ke Fetch Online - Ubah cURL ke JS Fetch",
    metaDescription: "Konversikan perintah cURL menjadi kode JavaScript fetch() bawaan atau async/await secara instan.",
    h1Heading: "Konverter cURL ke Fetch (JavaScript) Online",
    shortIntro: "Tempel perintah cURL dari terminal atau Postman untuk mendapatkan kode JavaScript fetch lengkap dengan header dan parameter.",
    features: ["Mendukung semua metode HTTP (GET, POST, PUT, DELETE, PATCH)", "Pemetaan otomatis header dan token otorisasi", "Penulisan kode async/await yang bersih", "Mendukung payload JSON dan form-data"],
    howToUseSteps: ["Tempel perintah cURL yang disalin", "Kode JavaScript fetch() akan dibuat secara otomatis", "Pilih gaya kode (Promises atau async/await)", "Salin potongan kode ke proyek Anda"]
  },
  "diff-checker": {
    name: "Pemeriksa Perbedaan Teks & Kode (Diff Checker)",
    description: "Bandingkan dua teks atau kode baris demi baris untuk menemukan perubahan, penambahan, dan penghapusan dengan sorotan warna.",
    seoTitle: "Pemeriksa Perbedaan Teks Online - Diff Checker Kode & Teks",
    metaDescription: "Bandingkan dua teks atau berkas kode berdampingan. Penyorotan warna untuk baris yang diubah, dihapus, dan ditambahkan.",
    h1Heading: "Pemeriksa Perbedaan Teks dan Kode Online (Diff Checker)",
    shortIntro: "Temukan perbedaan presisi antara dua versi dokumen atau kode sumber dengan tampilan visual yang jelas.",
    features: ["Perbandingan mendalam baris demi baris dan kata demi kata", "Tampilan berdampingan (Split) atau bersatu (Unified)", "Sorotan warna intuitif: hijau (tambah), merah (hapus)", "Statistik lengkap jumlah perbedaan yang ditemukan"],
    howToUseSteps: ["Tempel teks asli di panel sebelah kiri", "Tempel teks yang diubah di panel sebelah kanan", "Klik tombol Bandingkan Teks", "Periksa perbedaan yang disorot pada layar"]
  },
  "html-to-markdown": {
    name: "Konverter HTML ke Markdown",
    description: "Ubah kode HTML kaya menjadi sintaks Markdown (.md) bersih dengan mempertahankan tabel, tautan, dan tajuk.",
    seoTitle: "Konverter HTML ke Markdown Online - Ubah HTML ke MD",
    metaDescription: "Konversikan kode HTML menjadi teks polos berformat Markdown. Mendukung tabel, kutipan, blok kode, dan gambar.",
    h1Heading: "Konverter HTML ke Markdown Online",
    shortIntro: "Ubah konten halaman web atau potongan tag HTML menjadi dokumen Markdown standar untuk dokumentasi dan blog.",
    features: ["Pembersihan tag HTML berlebih secara otomatis", "Dukungan penuh sintaks GitHub Flavored Markdown (GFM)", "Mempertahankan blok kode beserta label bahasa", "Salin cepat atau unduh sebagai berkas .md"],
    howToUseSteps: ["Tempel kode HTML di kotak input", "Konversi ke Markdown berlangsung secara real-time", "Tinjau pratinjau hasil render", "Salin teks Markdown yang dihasilkan"]
  },
  "markdown-to-html": {
    name: "Konverter Markdown ke HTML",
    description: "Konversikan teks Markdown (.md) menjadi kode HTML semantik dengan pratinjau tampilan langsung secara real-time.",
    seoTitle: "Konverter Markdown ke HTML Online - Render MD ke HTML",
    metaDescription: "Konversikan berkas Markdown menjadi kode HTML semantik. Struktur rapi untuk blog, dokumentasi, dan situs web.",
    h1Heading: "Konverter Markdown ke HTML Online",
    shortIntro: "Tulis atau tempel teks Markdown dan dapatkan kode HTML yang sesuai secara instan dengan pratinjau visual.",
    features: ["Kompatibilitas penuh dengan GitHub Flavored Markdown (GFM)", "Menghasilkan kode HTML5 semantik yang terorganisir", "Pratinjau visual interaktif langsung", "Pilihan untuk menyalin HTML terformat atau terminifikasi"],
    howToUseSteps: ["Ketik atau tempel teks Markdown di editor", "Lihat pratinjau langsung dan kode HTML yang dibuat", "Sesuaikan opsi pemformatan jika diperlukan", "Salin kode HTML yang dihasilkan"]
  },
  "css-clamp-calculator": {
    name: "Kalkulator CSS Clamp (Tipografi Cair/Fluid)",
    description: "Hitung fungsi CSS clamp() untuk ukuran font dan spasi responsif yang menyesuaikan secara mulus di berbagai ukuran layar.",
    seoTitle: "Kalkulator CSS Clamp Online - Tipografi & Spasi Cair",
    metaDescription: "Hasilkan fungsi CSS clamp(min, val, max) untuk ukuran font dan margin yang menyesuaikan secara halus dari ponsel hingga desktop.",
    h1Heading: "Kalkulator Tipografi Cair CSS Clamp",
    shortIntro: "Buat tata letak responsif modern dengan tipografi cair tanpa perlu menulis puluhan media query statis.",
    features: ["Perhitungan otomatis kemiringan (slope) dan titik potong dalam rem/vw", "Grafik interaktif kurva penskalaan secara real-time", "Pengaturan lebar layar minimal dan maksimal yang fleksibel", "Kode CSS siap pakai yang dapat langsung disalin"],
    howToUseSteps: ["Masukkan ukuran font minimal dan maksimal dalam px atau rem", "Tentukan lebar layar awal dan akhir (viewport)", "Periksa kurva penskalaan yang dihitung", "Salin fungsi CSS clamp() yang dihasilkan"]
  },
  "words-to-time-calculator": {
    name: "Kalkulator Jumlah Kata ke Waktu Baca & Bicara",
    description: "Hitung estimasi waktu membaca dan durasi berbicara (pidato) berdasarkan jumlah kata atau teks yang dimasukkan.",
    seoTitle: "Kalkulator Kata ke Waktu Membaca & Berbicara Online",
    metaDescription: "Kalkulasi berapa menit waktu yang dibutuhkan untuk membaca atau berbicara suatu naskah. Kecepatan WPM dapat disesuaikan untuk podcast & video.",
    h1Heading: "Kalkulator Jumlah Kata ke Waktu Baca dan Suara",
    shortIntro: "Perkirakan durasi pidato, presentasi, artikel blog, dan naskah video secara akurat berdasarkan total kata.",
    features: ["Pilihan kecepatan: membaca dalam hati, bicara lambat, normal, dan cepat", "Perhitungan langsung dalam satuan menit dan detik", "Penghitung simultan untuk kata, karakter, dan paragraf", "Sangat berguna untuk pembicara, podcaster, dan pembuat konten"],
    howToUseSteps: ["Tempel teks atau naskah Anda di area input", "Pilih kecepatan membaca atau berbicara (WPM)", "Lihat estimasi durasi waktu secara instan", "Sesuaikan kecepatan dengan gaya penyampaian Anda"]
  }
};

// ==========================================
// RUSSIAN (RU) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_RU: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "Конвертер YAML в JSON и JSON в YAML",
    description: "Мгновенно конвертируйте структуры и файлы YAML в JSON и обратно с точной валидацией синтаксиса.",
    seoTitle: "Конвертер YAML в JSON Онлайн Бесплатно - Преобразовать JSON в YAML",
    metaDescription: "Конвертируйте YAML в JSON и JSON в YAML онлайн. Проверка отступов, скачивание файлов и безопасная обработка в браузере.",
    h1Heading: "Онлайн Конвертер YAML в JSON / JSON в YAML",
    shortIntro: "Преобразуйте файлы конфигураций между форматами YAML и JSON с автоматическим распознаванием синтаксиса.",
    features: ["Двусторонняя мгновенная конвертация (YAML <-> JSON)", "Строгая проверка синтаксиса в реальном времени", "Сохранение типов данных (числа, массивы, булевы значения)", "100% клиентская обработка без отправки данных на сервер"],
    howToUseSteps: ["Вставьте код YAML или JSON в поле ввода", "Выберите нужное направление конвертации", "Проверьте полученную структуру в окне вывода", "Скопируйте результат или скачайте файл"]
  },
  "json-to-excel-converter": {
    name: "Конвертер JSON в Excel и CSV",
    description: "Преобразуйте массивы и объекты JSON в таблицы Microsoft Excel (.xlsx) и структурированные файлы CSV за секунды.",
    seoTitle: "Конвертер JSON в Excel Онлайн - Преобразовать JSON в XLSX и CSV",
    metaDescription: "Превращайте сложные данные JSON в файлы Excel (.xlsx) и таблицы CSV бесплатно и без ограничений.",
    h1Heading: "Онлайн Конвертер JSON в Excel / CSV",
    shortIntro: "Экспортируйте ответы API и вложенные структуры JSON в готовые таблицы Excel для отчетов и анализа данных.",
    features: ["Автоматическое разворачивание вложенных объектов JSON", "Прямой экспорт в формат Microsoft Excel (.xlsx)", "Возможность выгрузки в формате CSV", "Интерактивный предпросмотр таблицы перед скачиванием"],
    howToUseSteps: ["Вставьте JSON массив или объект в редактор", "Ознакомьтесь с автоматически созданной таблицей", "Выберите формат экспорта Excel (.xlsx) или CSV", "Скачайте готовый файл таблицы на устройство"]
  },
  "curl-to-fetch-converter": {
    name: "Конвертер cURL в Fetch (JavaScript)",
    description: "Преобразуйте консольные команды cURL в современный код JavaScript fetch(), готовый к использованию в веб-приложениях.",
    seoTitle: "Конвертер cURL в Fetch Онлайн - Преобразовать cURL в JS Fetch",
    metaDescription: "Конвертируйте команды cURL в нативный JavaScript fetch() или async/await функции мгновенно.",
    h1Heading: "Конвертер cURL в JavaScript Fetch Онлайн",
    shortIntro: "Вставьте команду cURL из терминала или Postman и получите чистый JavaScript fetch-код с заголовками и телом запроса.",
    features: ["Поддержка всех методов HTTP (GET, POST, PUT, DELETE, PATCH)", "Автоматическое сопоставление заголовков и токенов авторизации", "Генерация современного async/await кода", "Поддержка JSON-тел и form-data"],
    howToUseSteps: ["Вставьте скопированную команду cURL в поле", "JavaScript fetch() код сгенерируется мгновенно", "Выберите стиль кода (Promises или async/await)", "Скопируйте фрагмент кода в свой проект"]
  },
  "diff-checker": {
    name: "Сравнение Текста и Кода (Diff Checker)",
    description: "Сравнивайте два текста или фрагмента кода построчно, чтобы выделить добавления, удаления и изменения цветом.",
    seoTitle: "Сравнение Текста и Кода Онлайн - Diff Checker Различий",
    metaDescription: "Сравните два текста или файла кода рядом друг с другом. Цветовая подсветка измененных, удаленных и добавленных строк.",
    h1Heading: "Онлайн Сравнение Текста и Кода (Diff Checker)",
    shortIntro: "Находите точные различия между двумя версиями документа или исходного кода с понятным визуальным разделением.",
    features: ["Точное построчное и пословное сравнение", "Раздельный (Split) и объединенный (Unified) режимы просмотра", "Понятная подсветка: зеленый (добавлено), красный (удалено)", "Подробная статистика найденных различий"],
    howToUseSteps: ["Вставьте исходный текст в левое поле", "Вставьте измененный текст в правое поле", "Нажмите кнопку Сравнить тексты", "Просмотрите выделенные цветом изменения"]
  },
  "html-to-markdown": {
    name: "Конвертер HTML в Markdown",
    description: "Преобразуйте форматированный HTML-код в чистый Markdown (.md) с сохранением таблиц, списков, ссылок и заголовков.",
    seoTitle: "Конвертер HTML в Markdown Онлайн - Преобразовать HTML в MD",
    metaDescription: "Конвертируйте HTML в чистый Markdown текст. Поддержка таблиц, цитат, блоков кода, ссылок и изображений.",
    h1Heading: "Онлайн Конвертер HTML в Markdown",
    shortIntro: "Быстро конвертируйте контент веб-страниц или HTML-разметку в стандартные Markdown документы для блогов и wiki.",
    features: ["Автоматическое удаление лишних HTML тегов", "Полная поддержка синтаксиса GitHub Flavored Markdown (GFM)", "Сохранение блоков кода с указанием языка", "Быстрое копирование или скачивание .md файла"],
    howToUseSteps: ["Вставьте HTML-код в поле ввода", "Преобразование в Markdown выполняется мгновенно", "Проверьте отрендеренный предпросмотр", "Скопируйте полученный текст Markdown"]
  },
  "markdown-to-html": {
    name: "Конвертер Markdown в HTML",
    description: "Преобразуйте текст Markdown (.md) в семантический HTML-код с живым предпросмотром результата в реальном времени.",
    seoTitle: "Конвертер Markdown в HTML Онлайн - Рендеринг MD в HTML",
    metaDescription: "Конвертируйте файлы Markdown в чистый семантический HTML. Готовая разметка для блогов, сайтов и документации.",
    h1Heading: "Онлайн Конвертер Markdown в HTML",
    shortIntro: "Пишите или вставляйте Markdown текст и мгновенно получайте структурированный HTML-код с наглядным предпросмотром.",
    features: ["Полная совместимость с GitHub Flavored Markdown (GFM)", "Генерация чистого и семантического кода HTML5", "Живой визуальный предпросмотр при вводе", "Опции копирования форматированного или сжатого HTML"],
    howToUseSteps: ["Напишите или вставьте текст Markdown в редактор", "Просмотрите визуальное отображение и созданный HTML", "Настройте параметры вывода при необходимости", "Скопируйте сгенерированный HTML-код"]
  },
  "css-clamp-calculator": {
    name: "Калькулятор CSS Clamp (Плавная Типографика)",
    description: "Рассчитайте функции CSS clamp() для создания плавно масштабируемых шрифтов и отступов между размерами экранов.",
    seoTitle: "Калькулятор CSS Clamp Онлайн - Плавная Типографика и Отступы",
    metaDescription: "Генерируйте CSS clamp(min, val, max) для адаптивных шрифтов и отступов, плавно меняющихся от мобильных до ПК экранов.",
    h1Heading: "Калькулятор Плавной Типографики CSS Clamp",
    shortIntro: "Создавайте современный адаптивный дизайн с плавной типографикой без написания множества статичных media queries.",
    features: ["Автоматический расчет наклона (slope) и смещения в rem/vw", "Интерактивный график кривой масштабирования", "Настройка минимальной и максимальной ширины экрана", "Готовый для копирования CSS-код функции"],
    howToUseSteps: ["Укажите минимальный и максимальный размер шрифта в px или rem", "Задайте границы ширины экрана (viewport)", "Ознакомьтесь с графиком масштабирования", "Скопируйте сгенерированную CSS функцию clamp()"]
  },
  "words-to-time-calculator": {
    name: "Калькулятор Количества Слов во Время Чтения и Речи",
    description: "Рассчитайте примерное время чтения и продолжительность устной речи по количеству слов или введенному тексту.",
    seoTitle: "Калькулятор Слов во Время Чтения и Речи Онлайн",
    metaDescription: "Узнайте, сколько минут займет чтение или озвучивание текста. Настройка скорости (слов в минуту) для подкастов и видео.",
    h1Heading: "Калькулятор Слов во Время Чтения и Выступления",
    shortIntro: "Точно оценивайте хронометраж докладов, выступлений, статей блога и видеосценариев по объему текста.",
    features: ["Регулируемые режимы: чтение про себя, медленная, средняя и быстрая речь", "Расчет в минутах и секундах в реальном времени", "Одновременный подсчет слов, символов и абзацев", "Незаменим для спикеров, ведущих подкастов и авторов"],
    howToUseSteps: ["Вставьте ваш текст или сценарий в рабочее поле", "Выберите желаемую скорость чтения или речи (WPM)", "Мгновенно увидите расчетную продолжительность", "Скорректируйте скорость под ваш индивидуальный темп"]
  }
};

// ==========================================
// JAPANESE (JA) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_JA: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "YAML JSON 相互変換ツール",
    description: "YAMLとJSONのファイルやデータ構造を正確な構文検証とともに双方向へ瞬時に変換します。",
    seoTitle: "YAML JSON 変換ツール オンライン無料 - YAMLとJSONの相互変換",
    metaDescription: "YAMLとJSONをブラウザ上で素早く相互変換。インデントチェック、ファイルダウンロード、完全なクライアントサイド処理。",
    h1Heading: "YAML JSON 相互変換ツール（オンライン無料）",
    shortIntro: "設定ファイルをYAMLとJSON間でクリーンなフォーマットを保ちながら瞬時に変換します。",
    features: ["YAMLとJSONの双方向リアルタイム変換", "厳格な構文エラー検出と自動フォーマット", "配列・真偽値・数値などのデータ型を完全保持", "データ送信なしの安全なブラウザ内完結処理"],
    howToUseSteps: ["入力欄にYAMLまたはJSONコードを貼り付けます", "変換したい方向を選択します", "出力欄に整形された構造を確認します", "結果をコピーまたはファイルとしてダウンロードします"]
  },
  "json-to-excel-converter": {
    name: "JSON Excel/CSV 変換ツール",
    description: "JSON配列やオブジェクトをMicrosoft Excel（.xlsx）やCSVテーブルへ一瞬で変換します。",
    seoTitle: "JSON Excel 変換 オンライン - JSONをXLSXおよびCSVに変換",
    metaDescription: "複雑なJSONデータをダウンロード可能なExcelファイル（.xlsx）やCSVスプレッドシートに無料変換します。",
    h1Heading: "JSONからExcel / CSVへの変換ツール",
    shortIntro: "APIレスポンスやネストされたJSONデータを分析しやすいExcelワークシートへ出力します。",
    features: ["ネストされたJSON階層の自動フラット化", "Microsoft Excel（.xlsx）形式への直接エクスポート", "表形式CSVファイルの出力対応", "ダウンロード前のインタラクティブなテーブルプレビュー"],
    howToUseSteps: ["エディタにJSONデータを貼り付けます", "自動生成されたテーブルプレビューを確認します", "Excel（.xlsx）またはCSV形式を選択します", "スプレッドシートファイルを即座にダウンロードします"]
  },
  "curl-to-fetch-converter": {
    name: "cURL Fetch (JavaScript) 変換ツール",
    description: "ターミナルのcURLコマンドを最新のJavaScript fetch()コードに変換し、Webアプリですぐに使えるようにします。",
    seoTitle: "cURL Fetch 変換 オンライン - cURLをJavaScript Fetchに変換",
    metaDescription: "cURLコマンドを標準のJavaScript fetch()やasync/await構文へ瞬時に変換する開発者向けツール。",
    h1Heading: "cURLからJavaScript Fetchへの変換ツール",
    shortIntro: "PostmanやコンソールからコピーしたcURLコマンドをヘッダーや本文付きのクリーンなJS fetchコードに変換します。",
    features: ["主要なHTTPメソッド（GET, POST, PUT, DELETE等）に対応", "ヘッダーや認証トークンの自動マッピング", "モダンなasync/awaitコードの生成", "JSONペイロードやFormDataをサポート"],
    howToUseSteps: ["コピーしたcURLコマンドを貼り付けます", "JavaScript fetch()コードが即時に生成されます", "Promisesまたはasync/await形式を選択します", "コードスニペットをプロジェクトにコピーします"]
  },
  "diff-checker": {
    name: "テキスト・コード差分比較ツール (Diff Checker)",
    description: "2つのテキストやソースコードを行単位で比較し、変更・追加・削除された部分をカラー表示で明確に確認できます。",
    seoTitle: "テキスト・コード差分比較ツール オンライン - Diff Checker",
    metaDescription: "2つのテキストやコードファイルを並べて比較。追加・削除・変更箇所を色分けして視覚的にわかりやすく表示。",
    h1Heading: "オンライン テキスト・コード差分比較 (Diff Checker)",
    shortIntro: "ドキュメントやプログラムの2つのバージョン間の差分を一目で把握できる明快な比較ツールです。",
    features: ["精密な行単位・単語単位の差分比較", "左右並列（Split）と単一（Unified）表示モード", "直感的なカラーハイライト：緑（追加）、赤（削除）", "検出された変更箇所の統計表示"],
    howToUseSteps: ["左側に元のテキストを貼り付けます", "右側に変更後のテキストを貼り付けます", "「差分を比較」ボタンをクリックします", "ハイライトされた変更点を確認します"]
  },
  "html-to-markdown": {
    name: "HTML Markdown 変換ツール",
    description: "装飾されたHTMLコードを表、リスト、リンク、見出しを保持したまま綺麗なMarkdown（.md）記法へ変換します。",
    seoTitle: "HTML Markdown 変換 オンライン - HTMLをMDに変換",
    metaDescription: "HTMLコードをクリーンなMarkdownテキストへ変換。テーブル、引用、コードブロック、画像に対応。",
    h1Heading: "HTMLからMarkdownへのオンライン変換ツール",
    shortIntro: "Webページの本文やHTMLタグをブログやドキュメント向けの標準Markdownテキストへ素早く変換します。",
    features: ["不要なHTMLタグの自動除去", "GitHub Flavored Markdown（GFM）完全対応", "言語指定付きコードブロックの保持", "ワンクリックコピーおよび.mdファイルのダウンロード"],
    howToUseSteps: ["入力エリアにHTMLコードを貼り付けます", "リアルタイムでMarkdownに変換されます", "レンダリングされたプレビューを確認します", "生成されたMarkdownテキストをコピーします"]
  },
  "markdown-to-html": {
    name: "Markdown HTML 変換ツール",
    description: "Markdown（.md）テキストをセマンティックなHTMLコードへ変換し、レンダリング結果をライブプレビューできます。",
    seoTitle: "Markdown HTML 変換 オンライン - MDをHTMLにレンダリング",
    metaDescription: "MarkdownファイルをセマンティックなHTMLコードに変換。ブログやWebサイト用の綺麗なマークアップを生成。",
    h1Heading: "MarkdownからHTMLへのオンライン変換ツール",
    shortIntro: "Markdownを入力すると、視覚的なプレビューとともに整形されたHTMLコードを即時に取得できます。",
    features: ["GitHub Flavored Markdown（GFM）との完全互換性", "クリーンで意味論的なHTML5コードの生成", "リアルタイムの視覚的ライブプレビュー", "整形済みまたは圧縮HTMLのコピーオプション"],
    howToUseSteps: ["エディタにMarkdownテキストを入力または貼り付けます", "プレビューと生成されたHTMLコードを確認します", "必要に応じて出力形式を調整します", "生成されたHTMLコードをコピーします"]
  },
  "css-clamp-calculator": {
    name: "CSS Clamp 計算ツール（フルードタイポグラフィ）",
    description: "画面幅に応じて滑らかに伸縮するフォントサイズや余白を実現するCSS clamp()の値を自動計算します。",
    seoTitle: "CSS Clamp 計算ツール - フルードタイポグラフィと余白の自動計算",
    metaDescription: "スマートフォンから大画面PCまで滑らかに拡大縮小するCSS clamp(min, val, max)の数値を生成します。",
    h1Heading: "フルードタイポグラフィ CSS Clamp 計算ツール",
    shortIntro: "無数のメディアクエリを書くことなく、美しく連続的に変化するレスポンシブタイポグラフィを構築できます。",
    features: ["傾き（slope）と切片の自動計算（rem/vw単位）", "リアルタイムのスケーリンググラフ表示", "最小・最大画面幅の自由なカスタマイズ", "そのまま使えるCSSプロパティコードの出力"],
    howToUseSteps: ["最小・最大のフォントサイズをpxまたはremで入力します", "基準となる開始・終了画面幅（viewport）を設定します", "計算されたスケーリング曲線を確認します", "生成されたCSS clamp()プロパティをコピーします"]
  },
  "words-to-time-calculator": {
    name: "文字数・単語数 読了・スピーチ時間計算ツール",
    description: "単語数や文字数から、文章を読むのにかかる時間やスピーチ（朗読）の目安時間を分・秒単位で算出します。",
    seoTitle: "文字数・単語数から読了時間とスピーチ時間を計算 - オンラインツール",
    metaDescription: "テキストの朗読や黙読にかかる時間を計算。スピーチ、動画原稿、ポッドキャスト向けにWPM速度を調整可能。",
    h1Heading: "文字数・単語数の読了＆スピーチ所要時間計算ツール",
    shortIntro: "原稿やテキストの分量から、プレゼンテーション、講演、ブログ記事の所要時間を正確に見積もります。",
    features: ["黙読、ゆっくり・標準・早口のスピーチ速度プリセット", "分・秒単位でのリアルタイム所要時間算出", "単語数・文字数・段落数の同時カウント", "スピーカーや動画制作者、ライターに最適"],
    howToUseSteps: ["原稿またはテキストを入力欄に貼り付けます", "希望する朗読・スピーチのペースを選択します", "算出された目安時間を即座に確認します", "発表スタイルに合わせて速度を微調整します"]
  }
};
