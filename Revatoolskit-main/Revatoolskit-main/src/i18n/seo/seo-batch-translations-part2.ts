import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// ITALIAN (IT) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_IT: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "Generatore di Sitemap XML",
    description: "Crea sitemap XML conformi agli standard di Google, Bing e altri motori di ricerca con priorità e frequenze.",
    seoTitle: "Generatore di Sitemap XML Online - Ottimizzazione SEO",
    metaDescription: "Crea file sitemap.xml validi per il tuo sito web in pochi secondi. Imposta date di modifica, priorità e frequenze di aggiornamento.",
    h1Heading: "Generatore di Sitemap XML Online",
    shortIntro: "Genera una sitemap XML professionale per aiutare i crawler di ricerca a scansionare e indicizzare tutte le pagine del tuo sito.",
    features: ["Conforme al protocollo sitemaps.org", "Configurazione di changefreq, priority e lastmod", "Generazione massiva di URL", "Download diretto del file sitemap.xml"],
    howToUseSteps: ["Inserisci o incolla gli URL del tuo sito", "Imposta frequenza di aggiornamento e priorità", "Verifica la struttura XML in anteprima", "Copia il codice o scarica il file XML"]
  },
  "robots-txt": {
    name: "Generatore di Robots.txt",
    description: "Crea direttive robots.txt ottimizzate per guidare Googlebot, Bingbot e altri web crawler nella scansione del sito.",
    seoTitle: "Generatore di Robots.txt Online - Controllo Scansione e Indicizzazione",
    metaDescription: "Genera un file robots.txt personalizzato per gestire l'indicizzazione dei motori di ricerca, bloccare bot indesiderati e proteggere cartelle private.",
    h1Heading: "Generatore di File Robots.txt",
    shortIntro: "Crea istruzioni chiare di Allow, Disallow e percorsi Sitemap per regolare l'accesso dei crawler alle risorse del tuo sito.",
    features: ["Supporto per User-agent specifici", "Direttive Allow, Disallow e Crawl-delay", "Inclusione automatica del percorso Sitemap", "Validazione sintattica immediata"],
    howToUseSteps: ["Seleziona i bot o crawler di destinazione", "Aggiungi i percorsi da autorizzare o escludere", "Specifica l'URL del tuo file sitemap.xml", "Scarica il file robots.txt generato"]
  },
  "meta-tag": {
    name: "Generatore di Meta Tag",
    description: "Crea meta tag HTML completi, tag Open Graph e Twitter Cards per incrementare il CTR e la visibilità social.",
    seoTitle: "Generatore di Meta Tag SEO Online - Open Graph & Twitter Cards",
    metaDescription: "Genera meta tag ottimizzati per motori di ricerca e social network. Anteprima live degli snippet nei risultati di ricerca Google.",
    h1Heading: "Generatore di Meta Tag SEO e Open Graph",
    shortIntro: "Crea titoli accattivanti, meta descrizioni e tag per social network per migliorare il posizionamento e le condivisioni online.",
    features: ["Creazione di Title, Description e Keywords", "Tag Open Graph completi per Facebook e social media", "Twitter Cards (summary, summary_large_image)", "Conteggio caratteri con limiti consigliati"],
    howToUseSteps: ["Inserisci titolo, descrizione e URL della pagina", "Aggiungi l'URL dell'immagine di anteprima social", "Controlla il rispetto dei limiti di caratteri", "Copia i tag HTML nella sezione <head> del tuo sito"]
  },
  "meta-analyzer": {
    name: "Analizzatore di Meta Tag",
    description: "Analizza e verifica i meta tag e l'intestazione HTML della pagina per rilevare errori SEO e lunghezze non ottimali.",
    seoTitle: "Analizzatore di Meta Tag Online - Audit SEO On-Page",
    metaDescription: "Incolla il codice HTML della pagina per verificare titoli mancanti, descrizioni duplicate e anomalie di indicizzazione.",
    h1Heading: "Analizzatore di Meta Tag SEO",
    shortIntro: "Ispeziona l'intestazione <head> della pagina per individuare problemi di lunghezza dei titoli, assenza di tag canonici ed errori di crawl.",
    features: ["Rilevamento di Title, Description e Canonical", "Controllo dei limiti di caratteri raccomandati", "Verifica di tag Open Graph e robots", "Report immediato con suggerimenti di correzione"],
    howToUseSteps: ["Incolla il codice HTML della sezione <head>", "Clicca su Analizza Meta Tag", "Esamina gli avvisi e i punteggi rilevati", "Applica le modifiche suggerite al tuo sito"]
  },
  "keyword-density": {
    name: "Verificatore Densità Parole Chiave",
    description: "Analizza la frequenza e la percentuale di ripetizione dei termini nel testo per prevenire il keyword stuffing.",
    seoTitle: "Verificatore Densità Parole Chiave Online - Analisi Testo SEO",
    metaDescription: "Calcola la percentuale di frequenza di singole parole e frasi chiave nel tuo contenuto per garantire un testo naturale e ben posizionato.",
    h1Heading: "Verificatore Densità Parole Chiave",
    shortIntro: "Incolla il testo del tuo articolo per verificare la distribuzione dei termini chiave e mantenere una densità equilibrata.",
    features: ["Analisi di singole parole e frasi di 2-3 parole", "Filtro automatico delle stop words", "Calcolo percentuale esatto della densità", "Avviso visivo di sovra-ottimizzazione"],
    howToUseSteps: ["Incolla il testo dell'articolo o della pagina", "Imposta la lunghezza minima delle parole da conteggiare", "Esamina la tabella delle frequenze", "Rielabora il testo per mantenere una densità ideale (1-2.5%)"]
  },
  "canonical-generator": {
    name: "Generatore di URL Canonici",
    description: "Crea tag rel='canonical' precisi per consolidare l'autorevolezza delle pagine ed evitare penalizzazioni da contenuti duplicati.",
    seoTitle: "Generatore di Tag Canonici rel='canonical' Online",
    metaDescription: "Genera tag rel='canonical' corretti per indicare ai motori di ricerca la versione principale di ciascuna pagina del tuo sito.",
    h1Heading: "Generatore di Tag Canonico rel='canonical'",
    shortIntro: "Ottieni il codice HTML canonico esatto per proteggere il posizionamento del tuo dominio in presenza di parametri di tracciamento.",
    features: ["Formattazione rel='canonical' standard", "Supporto per protocolli HTTP/HTTPS e barre finali", "Generazione istantanea nel browser", "Copia immediata del tag HTML"],
    howToUseSteps: ["Inserisci l'URL canonico principale della pagina", "Verifica protocollo e correttezza dell'indirizzo", "Controlla lo snippet HTML generato", "Incolla il tag nella sezione <head> della pagina"]
  },
  "hreflang-generator": {
    name: "Generatore di Tag Hreflang",
    description: "Genera tag hreflang bidirezionali per siti multilingua e targeting geografico internazionale.",
    seoTitle: "Generatore di Tag Hreflang Online - SEO Internazionale",
    metaDescription: "Crea tag rel='alternate' hreflang validi con codici di lingua ISO 639-1 e paese ISO 3166-1 per siti web multilingue.",
    h1Heading: "Generatore di Tag Hreflang per Siti Multilingua",
    shortIntro: "Aiuta Google a mostrare la versione linguistica corretta a ogni visitatore in base alla provenienza geografica.",
    features: ["Supporto per codici ISO di lingua e paese", "Inclusione della direttiva x-default per pagine predefinite", "Generazione reciproca dei collegamenti", "Esportazione per HTML o Sitemap XML"],
    howToUseSteps: ["Aggiungi gli URL delle diverse versioni linguistiche", "Seleziona i codici lingua e paese corrispondenti", "Imposta la pagina predefinita x-default", "Incolla i tag generati nel <head> di ogni versione"]
  },
  "text-to-slug-generator": {
    name: "Generatore di Slug per URL",
    description: "Trasforma titoli e testi in slug di URL puliti, leggibili e ottimizzati per i motori di ricerca.",
    seoTitle: "Generatore di Slug URL Online - URL Puliti per SEO",
    metaDescription: "Converti titoli e frasi in slug amichevoli per le URL. Rimuove accenti, caratteri speciali e parole di riempimento.",
    h1Heading: "Generatore di Slug URL per SEO",
    shortIntro: "Crea indirizzi web puliti e leggibili dai titoli dei tuoi articoli per migliorare l'usabilità e il posizionamento nei motori.",
    features: ["Rimozione automatica di accenti e caratteri speciali", "Separatori personalizzabili (trattini, underscore)", "Opzione di rimozione delle stop words", "Conversione automatica in minuscolo"],
    howToUseSteps: ["Digita o incolla il titolo della pagina", "Scegli il tipo di separatore desiderato", "Visualizza lo slug pulito in tempo reale", "Copia l'URL generato nel tuo CMS"]
  }
};

// ==========================================
// INDONESIAN (ID) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_ID: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "Pembuat Sitemap XML",
    description: "Buat sitemap XML yang sesuai dengan standar Google, Bing, dan mesin pencari lainnya lengkap dengan prioritas dan frekuensi.",
    seoTitle: "Pembuat Sitemap XML Online Gratis - Optimasi SEO Website",
    metaDescription: "Buat file sitemap.xml yang valid untuk situs web Anda dalam hitungan detik. Atur tanggal modifikasi, frekuensi, dan prioritas perayapan.",
    h1Heading: "Pembuat Sitemap XML Online",
    shortIntro: "Susun file sitemap.xml profesional untuk membantu bot perayap mesin pencari mengindeks seluruh halaman website Anda secara menyeluruh.",
    features: ["Kepatuhan penuh pada protokol sitemaps.org", "Pengaturan changefreq, priority, dan lastmod", "Dukungan pembuatan URL dalam jumlah banyak", "Unduh file XML dengan satu klik"],
    howToUseSteps: ["Masukkan atau tempel daftar URL website Anda", "Tentukan frekuensi pembaruan dan prioritas perayapan", "Periksa struktur XML yang dihasilkan secara langsung", "Salin kode XML atau unduh file sitemap.xml"]
  },
  "robots-txt": {
    name: "Pembuat Robots.txt",
    description: "Buat instruksi robots.txt yang dioptimalkan untuk mengontrol perayapan oleh Googlebot, Bingbot, dan bot mesin pencari lainnya.",
    seoTitle: "Pembuat Robots.txt Online - Kontrol Pengindeksan & Perayapan SEO",
    metaDescription: "Hasilkan file robots.txt kustom untuk memandu mesin pencari, memblokir bot berbahaya, dan melindungi folder privat website Anda.",
    h1Heading: "Pembuat File Robots.txt Online",
    shortIntro: "Tentukan aturan Allow, Disallow, dan tautan Sitemap yang jelas untuk mengatur akses perayap mesin pencari ke situs web Anda.",
    features: ["Dukungan User-agent khusus (Googlebot, Bingbot, dll.)", "Arahan Allow, Disallow, dan Crawl-delay", "Penyertaan otomatis URL Sitemap", "Validasi sintaksis secara instan"],
    howToUseSteps: ["Pilih bot atau perayap yang ditargetkan", "Tambahkan jalur folder yang ingin diizinkan atau diblokir", "Masukkan URL sitemap.xml Anda", "Unduh atau salin file robots.txt yang sudah jadi"]
  },
  "meta-tag": {
    name: "Pembuat Meta Tag",
    description: "Rancang meta tag HTML lengkap, tag Open Graph, dan Twitter Cards untuk meningkatkan rasio klik (CTR) dan visibilitas sosial.",
    seoTitle: "Pembuat Meta Tag SEO Online - Open Graph & Twitter Cards",
    metaDescription: "Hasilkan meta tag yang dioptimalkan untuk mesin pencari dan media sosial. Pratinjau cuplikan hasil pencarian Google secara instan.",
    h1Heading: "Pembuat Meta Tag SEO & Open Graph",
    shortIntro: "Buat judul menarik, meta deskripsi, dan tag pratinjau media sosial untuk meningkatkan peringkat website di Google dan pembagian sosial.",
    features: ["Pembuatan Title, Meta Description, dan Keywords", "Tag Open Graph lengkap untuk Facebook & LinkedIn", "Twitter Cards (ringkasan dan gambar besar)", "Penghitung karakter dengan panduan batas ideal"],
    howToUseSteps: ["Masukkan judul, deskripsi, dan URL halaman", "Tambahkan tautan gambar untuk pratinjau media sosial", "Periksa kesesuaian batas panjang karakter", "Salin kode HTML ke bagian <head> website Anda"]
  },
  "meta-analyzer": {
    name: "Penganalisis Meta Tag",
    description: "Audit dan analisis meta tag serta bagian header HTML halaman Anda untuk mendeteksi masalah SEO dan batasan karakter.",
    seoTitle: "Penganalisis Meta Tag Online - Audit SEO On-Page",
    metaDescription: "Tempel kode HTML halaman web Anda untuk memeriksa judul yang hilang, deskripsi ganda, dan peringatan perayapan SEO.",
    h1Heading: "Penganalisis Meta Tag SEO",
    shortIntro: "Periksa bagian <head> halaman web Anda untuk mendeteksi peringatan panjang judul, ketiadaan tag kanonikal, dan error indeks.",
    features: ["Deteksi tag Title, Meta Description, dan Canonical", "Analisis kepatuhan batas karakter yang disarankan", "Pemeriksaan tag Open Graph dan direktif robots", "Laporan ringkas dengan saran perbaikan"],
    howToUseSteps: ["Tempel kode HTML bagian <head> halaman Anda", "Klik Analisis Meta Tag", "Tinjau skor dan peringatan yang ditampilkan", "Terapkan perbaikan yang disarankan pada website Anda"]
  },
  "keyword-density": {
    name: "Pemeriksa Kepadatan Kata Kunci",
    description: "Analisis frekuensi dan persentase kata kunci dalam teks artikel Anda untuk mencegah penumpukan kata kunci (keyword stuffing).",
    seoTitle: "Pemeriksa Kepadatan Kata Kunci Online - Analisis Teks SEO",
    metaDescription: "Hitung persentase frekuensi kata dan frasa kunci dalam artikel Anda untuk memastikan penulisan konten yang natural dan ramah SEO.",
    h1Heading: "Pemeriksa Kepadatan Kata Kunci",
    shortIntro: "Tempel draf artikel Anda untuk mengevaluasi persebaran kata kunci dan menjaga kepadatan kata pada tingkat yang ideal.",
    features: ["Analisis kata tunggal dan frasa 2-3 kata", "Penyaringan kata umum (stop words) otomatis", "Penghitungan persentase kepadatan yang akurat", "Peringatan visual jika terjadi optimasi berlebih"],
    howToUseSteps: ["Tempel teks artikel atau konten Anda", "Atur panjang kata minimum yang ingin dianalisis", "Periksa tabel frekuensi kata dan persentasenya", "Sesuaikan artikel untuk menjaga kepadatan ideal (1-2.5%)"]
  },
  "canonical-generator": {
    name: "Pembuat URL Kanonikal",
    description: "Buat tag rel='canonical' yang akurat untuk menggabungkan otoritas halaman dan mencegah duplikasi konten di Google.",
    seoTitle: "Pembuat Tag Kanonikal rel='canonical' Online",
    metaDescription: "Hasilkan tag rel='canonical' untuk memberi tahu mesin pencari URL utama halaman Anda dan menghindari masalah konten duplikat.",
    h1Heading: "Pembuat Tag Kanonikal rel='canonical'",
    shortIntro: "Dapatkan cuplikan kode HTML kanonikal yang tepat untuk melindungi otoritas peringkat domain Anda dari variasi URL dan parameter.",
    features: ["Format standar rel='canonical'", "Dukungan protokol HTTP/HTTPS dan trailing slash", "Pemrosesan cepat langsung di peramban", "Salin tag HTML dengan satu klik"],
    howToUseSteps: ["Masukkan URL utama atau asli dari halaman web Anda", "Pastikan protokol dan format penulisan sudah benar", "Periksa kode HTML yang dihasilkan", "Tempel tag di bagian <head> halaman Anda"]
  },
  "hreflang-generator": {
    name: "Pembuat Tag Hreflang",
    description: "Buat tag hreflang multi-arah untuk situs web multibahasa dan penargetan wilayah geografis internasional.",
    seoTitle: "Pembuat Tag Hreflang Online - SEO Multibahasa & Internasional",
    metaDescription: "Hasilkan tag rel='alternate' hreflang yang valid dengan kode bahasa ISO 639-1 dan negara ISO 3166-1 untuk situs web global.",
    h1Heading: "Pembuat Tag Hreflang Multibahasa",
    shortIntro: "Bantu Google menampilkan versi bahasa dan wilayah yang tepat kepada setiap pengunjung sesuai lokasi dan bahasa mereka.",
    features: ["Dukungan kode ISO bahasa dan negara", "Arahan x-default untuk halaman default global", "Pembuatan tautan alternatif timbal balik", "Ekspor untuk HTML atau Sitemap XML"],
    howToUseSteps: ["Tambahkan URL untuk setiap versi bahasa dan negara", "Pilih kode bahasa dan negara yang sesuai", "Tentukan URL default (x-default)", "Salin tag yang dihasilkan ke bagian <head> setiap versi"]
  },
  "text-to-slug-generator": {
    name: "Pembuat Slug URL",
    description: "Ubah judul artikel dan teks biasa menjadi slug URL yang bersih, mudah dibaca, dan ramah mesin pencari.",
    seoTitle: "Pembuat Slug URL Online - URL Bersih & Ramah SEO",
    metaDescription: "Ubah teks menjadi slug URL yang bersih. Menghilangkan karakter khusus, spasi berlebih, dan kata sambung dalam sekejap.",
    h1Heading: "Pembuat Slug URL untuk SEO",
    shortIntro: "Buat alamat URL yang rapi dan mudah dibaca dari judul artikel blog atau nama produk Anda untuk meningkatkan SEO.",
    features: ["Pembersihan karakter khusus dan simbol otomatis", "Pilihan pemisah yang dapat diatur (tanda hubung, garis bawah)", "Opsi pembuangan kata sambung (stop words)", "Konversi otomatis ke huruf kecil"],
    howToUseSteps: ["Ketik atau tempel judul artikel Anda", "Pilih karakter pemisah yang diinginkan", "Lihat hasil slug bersih secara real-time", "Salin URL yang sudah dioptimalkan ke CMS Anda"]
  }
};

// ==========================================
// RUSSIAN (RU) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_RU: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "Генератор XML-карты сайта",
    description: "Создавайте файлы sitemap.xml по стандартам Google, Яндекс и Bing с настройкой приоритетов и частоты обновления.",
    seoTitle: "Генератор XML Sitemap Онлайн Бесплатно - SEO-оптимизация",
    metaDescription: "Создайте корректный XML-файл карты сайта за считанные секунды. Укажите приоритеты страниц, даты изменений и периодичность обхода.",
    h1Heading: "Генератор XML-карты сайта онлайн",
    shortIntro: "Создайте профессиональный файл sitemap.xml, чтобы поисковые роботы Яндекса и Google быстрее находили и индексировали все страницы сайта.",
    features: ["Полное соответствие протоколу sitemaps.org", "Настройка changefreq, priority и lastmod", "Пакетная обработка списка URL-адресов", "Скачивание готового XML-файла в 1 клик"],
    howToUseSteps: ["Введите или вставьте список URL вашего сайта", "Укажите частоту обновления и приоритет индексации", "Проверьте сгенерированную XML-структуру", "Скопируйте код или скачайте sitemap.xml"]
  },
  "robots-txt": {
    name: "Генератор Robots.txt",
    description: "Создавайте оптимизированные директивы robots.txt для управления индексацией поисковыми роботами Яндекс, Google и Bing.",
    seoTitle: "Генератор Robots.txt Онлайн - Управление Индексацией Сайта",
    metaDescription: "Сгенерируйте файл robots.txt для корректного обхода сайта поисковыми системами, блокировки спам-ботов и защиты закрытых разделов.",
    h1Heading: "Генератор файла Robots.txt онлайн",
    shortIntro: "Настройте правила Allow, Disallow и путь к Sitemap для правильного и безопасного обхода страниц поисковыми системами.",
    features: ["Поддержка роботов YandexBot, Googlebot и других", "Директивы Allow, Disallow и Crawl-delay", "Автоматическое указание пути к sitemap.xml", "Проверка синтаксиса в реальном времени"],
    howToUseSteps: ["Выберите нужных поисковых роботов", "Укажите разрешенные и запрещенные разделы", "Вставьте ссылку на ваш sitemap.xml", "Скачайте готовый файл robots.txt"]
  },
  "meta-tag": {
    name: "Генератор мета-тегов",
    description: "Создавайте мета-теги HTML, разметку Open Graph и карточки Twitter для роста CTR и красивых превью в соцсетях.",
    seoTitle: "Генератор Мета-тегов SEO Онлайн - Open Graph и Twitter Cards",
    metaDescription: "Генерируйте мета-теги для поисковых систем и соцсетей. Онлайн-предпросмотр сниппетов в поисковой выдаче Google и Яндекс.",
    h1Heading: "Генератор Мета-тегов SEO и Open Graph",
    shortIntro: "Создавайте привлекательные заголовки, описания и теги превью для улучшения позиций в поиске и вирусного охвата в соцсетях.",
    features: ["Создание Title, Description и Keywords", "Полная Open Graph разметка для ВКонтакте и Telegram", "Twitter Cards (summary, large image)", "Счетчик символов с оптимальными границами"],
    howToUseSteps: ["Укажите заголовок, описание и адрес страницы", "Добавьте ссылку на изображение для превью", "Проверьте длину текста по рекомендациям", "Вставьте HTML-теги в секцию <head> вашего сайта"]
  },
  "meta-analyzer": {
    name: "Анализатор мета-тегов",
    description: "Анализируйте заголовок и мета-теги веб-страницы для поиска ошибок SEO-оптимизации и превышения лимитов длины.",
    seoTitle: "Анализатор Мета-тегов Онлайн - On-Page SEO Аудит",
    metaDescription: "Вставьте HTML-код страницы для проверки наличия тегов Title, Description, канонических ссылок и директив для роботов.",
    h1Heading: "Анализатор мета-тегов SEO",
    shortIntro: "Проверьте секцию <head> сайта на ошибки длины заголовков, отсутствие canonical-тегов и блокировки индексации.",
    features: ["Определение тегов Title, Description и Canonical", "Анализ оптимальной длины текста", "Проверка Open Graph и robots-директив", "Понятный отчет с рекомендациями по улучшению"],
    howToUseSteps: ["Вставьте HTML-код секции <head> страницы", "Нажмите кнопку Анализировать мета-теги", "Ознакомьтесь с найденными предупреждениями", "Внесите рекомендуемые исправления на сайт"]
  },
  "keyword-density": {
    name: "Проверка тошноты и плотности ключевых слов",
    description: "Анализируйте частотность и процент вхождения ключевых слов в тексте для защиты от переоптимизации и фильтров.",
    seoTitle: "Проверка Плотности Ключевых Слов Онлайн - Анализ Текста",
    metaDescription: "Рассчитайте процентную плотность слов и ключевых фраз в статье для создания естественного и оптимизированного контента.",
    h1Heading: "Анализ плотности ключевых слов и тошноты текста",
    shortIntro: "Вставьте текст статьи, чтобы проверить распределение ключевых фраз и поддерживать плотность в оптимальном диапазоне.",
    features: ["Анализ отдельных слов и фраз из 2-3 слов", "Автоматическая фильтрация стоп-слов", "Точный расчет процентной плотности", "Предупреждение о переспаме"],
    howToUseSteps: ["Вставьте текст статьи или публикации", "Настройте минимальную длину учитываемых слов", "Изучите таблицу частоты слов и процентов", "Отредактируйте текст до идеальной плотности (1-2.5%)"]
  },
  "canonical-generator": {
    name: "Генератор канонических URL",
    description: "Создавайте теги rel='canonical' для объединения ссылочного веса страниц и предотвращения дублирования контента.",
    seoTitle: "Генератор Канонических Тегов rel='canonical' Онлайн",
    metaDescription: "Создайте тег rel='canonical', чтобы указать поисковым системам первоисточник страницы и избежать санкций за дублированный контент.",
    h1Heading: "Генератор тега rel='canonical'",
    shortIntro: "Сгенерируйте точный HTML-код канонического тега для защиты позиций основного URL от дублей с UTM-метками.",
    features: ["Стандартный синтаксис rel='canonical'", "Учет протоколов HTTP/HTTPS и закрывающего слеша", "Мгновенная генерация прямо в браузере", "Быстрое копирование HTML-фрагмента"],
    howToUseSteps: ["Введите основной канонический адрес страницы", "Убедитесь в корректности протокола и пути", "Проверьте сгенерированный HTML-код", "Вставьте тег в секцию <head> страницы"]
  },
  "hreflang-generator": {
    name: "Генератор тегов Hreflang",
    description: "Создавайте перекрестные теги hreflang для мультиязычных сайтов и точного геотаргетинга в поисковых системах.",
    seoTitle: "Генератор Тегов Hreflang Онлайн - Международное SEO",
    metaDescription: "Создайте валидные теги rel='alternate' hreflang с кодами языков ISO 639-1 и стран ISO 3166-1 для мультиязычных проектов.",
    h1Heading: "Генератор тегов Hreflang для мультиязычных сайтов",
    shortIntro: "Помогите поисковым системам показывать правильную языковую версию сайта пользователям из разных регионов.",
    features: ["Поддержка кодов языков и регионов ISO", "Директива x-default для страниц по умолчанию", "Генерация взаимных перекрестных ссылок", "Экспорт в HTML-код или в XML-карту сайта"],
    howToUseSteps: ["Добавьте адреса для всех языковых версий", "Выберите соответствующие коды языка и страны", "Укажите адрес по умолчанию (x-default)", "Вставьте сгенерированные теги в <head> каждой версии"]
  },
  "text-to-slug-generator": {
    name: "Генератор ЧПУ и URL-слагов",
    description: "Преобразуйте заголовки и названия статей в читаемые и оптимизированные для поисковых систем URL-адреса.",
    seoTitle: "Генератор ЧПУ Онлайн - Транслитерация и Создание Slug для SEO",
    metaDescription: "Транслитерируйте текст и создавайте красивые URL-слаги (ЧПУ). Автоматическая замена спецсимволов и пробелов дефисами.",
    h1Heading: "Генератор ЧПУ и URL-слагов для SEO",
    shortIntro: "Создавайте понятные и легко читаемые адреса страниц из названий статей для улучшения юзабилити и ранжирования.",
    features: ["Корректная транслитерация кириллицы в латиницу", "Настройка разделителя (дефис, подчеркивание)", "Удаление стоп-слов и спецсимволов", "Автоматический перевод в нижний регистр"],
    howToUseSteps: ["Введите или вставьте название статьи или товара", "Выберите желаемый разделитель слов", "Получите готовый ЧПУ-слаг в реальном времени", "Скопируйте URL для вставки в вашу CMS"]
  }
};

// ==========================================
// JAPANESE (JA) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_JA: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "XMLサイトマップジェネレーター",
    description: "Google、Bing等の検索エンジン仕様に準拠したXMLサイトマップを作成し、優先度や更新頻度を設定します。",
    seoTitle: "無料XMLサイトマップ作成ツール - SEO最適化オンラインジェネレーター",
    metaDescription: "サイト用の正規XMLサイトマップを数秒で作成。最終更新日、更新頻度、優先度を設定して検索エンジンのインデックスを促進します。",
    h1Heading: "XMLサイトマップ作成ジェネレーター",
    shortIntro: "検索エンジンのクローラーがWebサイト内のすべてのページを漏れなく巡回・登録できるようにsitemap.xmlファイルを自動生成します。",
    features: ["sitemaps.org標準規格に完全準拠", "changefreq、priority、lastmodの詳細設定", "複数URLの一括生成対応", "1クリックでXMLファイルをダウンロード"],
    howToUseSteps: ["サイトのURL一覧を入力または貼り付けます", "更新頻度とクロール優先度を設定します", "生成されたXMLコードをプレビューで確認します", "コードをコピーするかsitemap.xmlを保存します"]
  },
  "robots-txt": {
    name: "Robots.txtジェネレーター",
    description: "Googlebotや各種検索エンジンのクローラー巡回を正確に制御するためのrobots.txtファイルを生成します。",
    seoTitle: "Robots.txt作成ジェネレーター - クロール＆インデックス制御ツール",
    metaDescription: "検索エンジンのクロール制御、不要なボットの遮断、非公開ディレクトリの保護を行うカスタムrobots.txtを作成します。",
    h1Heading: "Robots.txtファイル作成ツール",
    shortIntro: "Allow、Disallow、Sitemapの各ディレクティブを整理し、検索エンジンのクローラーが効率よく巡回できるように設定します。",
    features: ["各検索エンジンボット（Googlebot等）の個別設定", "Allow・Disallow・Crawl-delayディレクティブ対応", "Sitemap URLの自動連携", "リアルタイム構文チェック機能"],
    howToUseSteps: ["対象となるクローラーやボットを選択します", "巡回を許可または拒否するパスを追加します", "sitemap.xmlのURLを入力します", "完成したrobots.txtをダウンロードします"]
  },
  "meta-tag": {
    name: "メタタグジェネレーター",
    description: "HTMLメタタグ、Open Graph（OGP）タグ、Twitterカードを一括生成し、クリック率とSNS拡散力を向上させます。",
    seoTitle: "SEOメタタグ＆OGPタグ作成ジェネレーター - オンラインツール",
    metaDescription: "検索エンジンとSNSに最適化されたメタタグを作成。Google検索結果スニペットのリアルタイムプレビューに対応。",
    h1Heading: "SEOメタタグ＆OGPタグジェネレーター",
    shortIntro: "魅力的なタイトル、メタディスクリプション、SNS用OGPタグを設定して、検索順位向上とソーシャル流入を拡大します。",
    features: ["Title、Description、Keywordsタグの生成", "Facebookや各種SNS向けの完全なOGP対応", "Twitterカード（summary / large_image）生成", "推奨文字数カウンターと警告表示"],
    howToUseSteps: ["ページのタイトル、説明文、URLを入力します", "SNSシェア用のアイキャッチ画像URLを設定します", "文字数が推奨範囲内か確認します", "生成されたHTMLコードを<head>内に貼り付けます"]
  },
  "meta-analyzer": {
    name: "メタタグアナライザー",
    description: "WebページのHTMLヘッダーとメタタグを解析し、文字数オーバーやSEO上の問題を瞬時に診断します。",
    seoTitle: "メタタグ解析・診断ツール - 内部SEOチェックオンライン",
    metaDescription: "HTMLコードを貼り付けて、TitleやDescriptionの欠落、重複、正規化タグ（canonical）の設定状況を素早く診断します。",
    h1Heading: "SEOメタタグアナライザー",
    shortIntro: "ページの<head>セクションを診断し、タイトルの文字数制限超過やカノニカルタグの未設定などの問題を検出します。",
    features: ["Title、Description、Canonicalタグの検出", "推奨文字数との比較・適合度チェック", "OGPタグおよびrobotsタグの検証", "改善アドバイスの即時レポート表示"],
    howToUseSteps: ["ページの<head>部分のHTMLコードを貼り付けます", "「メタタグを解析」をクリックします", "表示された警告や文字数スコアを確認します", "提案された改善点をサイトに反映します"]
  },
  "keyword-density": {
    name: "キーワード出現率・密度チェッカー",
    description: "記事内のキーワード出現頻度と割合を分析し、キーワードの詰め込みすぎ（過剰最適化）を防止します。",
    seoTitle: "キーワード出現率チェッカー - SEOテキスト密度分析ツール",
    metaDescription: "記事内の単語および複合キーワードの出現率（％）を計算し、自然で検索エンジンに評価されやすい文章作成を支援します。",
    h1Heading: "キーワード出現頻度＆密度チェッカー",
    shortIntro: "記事の原稿を貼り付けるだけで、重要キーワードの分布状況を可視化し、適切な密度バランスを保ちます。",
    features: ["単一語および2〜3語の複合フレーズ分析", "不要な助詞や接続詞（ストップワード）の除外", "正確な出現割合（％）の自動計算", "過剰な詰め込みを検知するアラート機能"],
    howToUseSteps: ["分析したい記事のテキストを貼り付けます", "対象とする単語の最小文字数を指定します", "キーワードの出現頻度ランキング表を確認します", "理想的な密度（1〜2.5%程度）になるよう調整します"]
  },
  "canonical-generator": {
    name: "カノニカルURLジェネレーター",
    description: "重複コンテンツによるペナルティを回避し、ページの評価を正規URLに統合するrel='canonical'タグを生成します。",
    seoTitle: "カノニカルURLタグ（rel='canonical'）生成ツール",
    metaDescription: "パラメータ付きURLや重複ページによる評価分散を防ぎ、検索エンジンに正しい代表URLを伝えるタグを生成します。",
    h1Heading: "rel='canonical'正規化タグジェネレーター",
    shortIntro: "パラメータ付きURLによる評価の分散を防ぎ、メインページのドメインオーソリティを保護するHTMLタグを作成します。",
    features: ["標準規格に準拠したrel='canonical'形式", "HTTP/HTTPSや末尾スラッシュの整合性維持", "ブラウザ上での瞬時生成", "ワンクリックでのHTMLコピー"],
    howToUseSteps: ["ページの代表となる正規URLを入力します", "プロトコル（https）やURL構造を確認します", "生成されたカノニカルタグを確認します", "Webページの<head>内にコードを貼り付けます"]
  },
  "hreflang-generator": {
    name: "Hreflangタグジェネレーター",
    description: "多言語サイトや地域別ターゲティング向けに、相互リンク構造を持つ正規hreflangタグを生成します。",
    seoTitle: "Hreflangタグ生成ツール - 多言語・国際SEO最適化",
    metaDescription: "ISO 639-1言語コードおよびISO 3166-1国コードに対応したrel='alternate' hreflangタグを簡単に作成します。",
    h1Heading: "多言語サイト用Hreflangタグジェネレーター",
    shortIntro: "各国のユーザーに対して、地域や言語に適合した適切なページがGoogle検索で表示されるように設定します。",
    features: ["ISO言語コードおよび国コードの完全サポート", "標準ページ用のx-defaultディレクティブ対応", "双方向の代替URLタグ自動生成", "HTML貼り付け用およびXMLサイトマップ用に出力"],
    howToUseSteps: ["言語・地域ごとの各ページURLを追加します", "対応する言語コードと国コードを選択します", "デフォルトページ（x-default）を設定します", "生成されたタグを各ページの<head>内に配置します"]
  },
  "text-to-slug-generator": {
    name: "URLスラッグジェネレーター",
    description: "記事タイトルや日本語テキストを、英数字で構成されたSEOに強いURLスラッグに変換・生成します。",
    seoTitle: "URLスラッグ生成ツール - 検索エンジンに強いURL作成",
    metaDescription: "タイトル文字列から記号や無駄な単語を取り除き、読みやすく最適化されたURLスラッグ（パーマリンク）を生成します。",
    h1Heading: "SEOフレンドリーURLスラッグジェネレーター",
    shortIntro: "ブログ記事のタイトルや商品名から、クローラーやユーザーにとってわかりやすいクリーンなURLを瞬時に作成します。",
    features: ["特殊記号やスペースの自動クリーンアップ", "区切り文字の選択（ハイフン、アンダースコア）", "不要な単語（ストップワード）の削除オプション", "小文字への自動正規化"],
    howToUseSteps: ["記事のタイトルやテキストを入力します", "区切り文字やフォーマットのオプションを選択します", "リアルタイムに生成されるスラッグを確認します", "完成したスラッグをCMSやURL設定にコピーします"]
  }
};
