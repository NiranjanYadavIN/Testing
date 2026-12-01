import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// ITALIAN (IT) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_IT: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "Convertitore da CSV a JSON",
    description: "Converti file e tabelle CSV in formato JSON strutturato e pulito in modo istantaneo.",
    seoTitle: "Convertitore da CSV a JSON Online - Veloce, Sicuro e Gratuito",
    metaDescription: "Trasforma i dati CSV separati da virgole o tabulazioni in JSON strutturato e pronto all'uso nel tuo codice. Elaborazione 100% nel browser.",
    h1Heading: "Convertitore da CSV a JSON Online",
    shortIntro: "Incolla il testo CSV o carica un file per generare all'istante array od oggetti JSON formattati.",
    features: ["Rilevamento automatico di intestazioni e delimitatori", "Output come array di oggetti o matrice 2D", "Elaborazione 100% locale nel browser", "Copia o download del file JSON con un clic"],
    howToUseSteps: ["Incolla i dati CSV o carica un file .csv", "Configura le opzioni di analisi (delimitatore, tipi di dati)", "Visualizza il risultato JSON formattato", "Copia il codice o scarica il file .json"]
  },
  "json-to-csv": {
    name: "Convertitore da JSON a CSV",
    description: "Converti array e oggetti JSON in tabelle CSV compatibili con Excel e fogli di calcolo.",
    seoTitle: "Convertitore da JSON a CSV Online - Esporta in Excel e Fogli di Calcolo",
    metaDescription: "Converti facilmente strutture dati JSON in comode tabelle CSV da aprire in Microsoft Excel o Google Fogli. Veloce e riservato.",
    h1Heading: "Convertitore da JSON a CSV Online",
    shortIntro: "Trasforma collezioni JSON complesse in file CSV standard pronti per l'analisi dati e l'elaborazione aziendale.",
    features: ["Appiattimento automatico di oggetti nidificati", "Delimitatori personalizzabili (virgola, punto e virgola, tab)", "Supporto per grandi moli di dati", "Download diretto del file CSV"],
    howToUseSteps: ["Incolla il tuo codice JSON nell'editor", "Imposta le opzioni di colonna e separatore", "Controlla l'anteprima tabellare in tempo reale", "Scarica il file CSV pronto per Excel"]
  },
  "csv-column-extractor": {
    name: "Estrattore di Colonne CSV",
    description: "Filtra, estrai e riordina colonne specifiche da file CSV con estrema semplicità.",
    seoTitle: "Estrattore di Colonne CSV Online - Filtra e Riorganizza Tabelle",
    metaDescription: "Isola ed estrai solo le colonne necessarie dai tuoi file CSV di grandi dimensioni senza installare software pesanti.",
    h1Heading: "Estrattore di Colonne CSV",
    shortIntro: "Isola e scarica esclusivamente le colonne di dati che ti servono da qualsiasi tabella CSV con pochi clic.",
    features: ["Selezione visiva delle colonne tramite caselle di controllo", "Riordinamento intuitivo delle colonne", "Anteprima immediata delle righe risultanti", "Esportazione rapida in un nuovo CSV pulito"],
    howToUseSteps: ["Carica o incolla i dati CSV completi", "Spunta le colonne che desideri mantenere", "Riordina le colonne se necessario", "Scarica il nuovo file CSV filtrato"]
  },
  "json-to-excel-converter": {
    name: "Convertitore da JSON a Excel",
    description: "Converti dati JSON in fogli di calcolo Excel (.xlsx o .csv) con formattazione ordinata.",
    seoTitle: "Convertitore da JSON a Excel Online - Genera Fogli XLSX",
    metaDescription: "Trasforma oggetti e risposte API JSON in fogli di lavoro Excel formattati in pochi istanti. Sicuro e senza invio a server.",
    h1Heading: "Convertitore da JSON a Excel Online",
    shortIntro: "Esporta risposte di API o elenchi JSON direttamente in tabelle pronte per relazioni aziendali e calcoli.",
    features: ["Generazione automatica delle intestazioni di colonna", "Piena compatibilità con Excel e LibreOffice", "Elaborazione sicura sul dispositivo", "Supporto per strutture gerarchiche"],
    howToUseSteps: ["Incolla l'array di dati JSON", "Verifica l'anteprima tabellare", "Clicca su Converti in Excel", "Salva la cartella di lavoro generata"]
  },
  "curl-to-fetch-converter": {
    name: "Convertitore da cURL a Fetch",
    description: "Converti comandi cURL da terminale in codice JavaScript Fetch pulito e moderno.",
    seoTitle: "Convertitore da cURL a Fetch (JavaScript) Online - Generatore di Codice",
    metaDescription: "Trasforma istantaneamente i comandi cURL in codice JavaScript fetch(), async/await o Axios. Ideale per sviluppatori web.",
    h1Heading: "Convertitore da cURL a JavaScript Fetch",
    shortIntro: "Incolla qualsiasi comando cURL ed ottieni subito lo snippet JavaScript fetch pronto per il tuo progetto.",
    features: ["Supporto per header, cookie, metodi POST/PUT e payload JSON", "Sintassi moderna basata su async/await", "Opzione per generare codice Axios", "Copia istantanea negli appunti"],
    howToUseSteps: ["Copia il comando cURL dal terminale o dai DevTools", "Incollalo nell'editor", "Esamina il codice Fetch generato", "Copia il frammento direttamente nel tuo codice sorgente"]
  },
  "color-contrast-checker": {
    name: "Verificatore Contrasto Colori",
    description: "Valuta il rapporto di contrasto tra testo e sfondo secondo le linee guida di accessibilità WCAG 2.1 (AA / AAA).",
    seoTitle: "Verificatore Contrasto Colori WCAG Online - Accessibilità Web",
    metaDescription: "Calcola il rapporto di contrasto dei colori e verifica la conformità con gli standard WCAG AA e AAA per un design web accessibile.",
    h1Heading: "Verificatore Contrasto Colori (WCAG)",
    shortIntro: "Assicurati che la tua interfaccia sia leggibile e inclusiva per tutti gli utenti testando il contrasto cromatico secondo gli standard WCAG.",
    features: ["Calcolo del contrasto in tempo reale (es. 4.5:1, 7:1)", "Indicatori chiari di superamento standard AA e AAA", "Selettore con supporto a codici HEX, RGB e HSL", "Anteprime con testo standard e di grandi dimensioni"],
    howToUseSteps: ["Seleziona il colore del testo", "Seleziona il colore dello sfondo", "Controlla il punteggio di contrasto e i verdetti di accessibilità", "Modifica le tinte fino a raggiungere il livello di conformità desiderato"]
  },
  "color-palette-generator": {
    name: "Generatore di Tavolozze di Colori",
    description: "Crea combinazioni di colori armoniose (complementari, analoghe, triadiche) con codici HEX e RGB.",
    seoTitle: "Generatore di Tavolozze di Colori Online - Schemi Cromatici Armoniosi",
    metaDescription: "Genera palette cromatiche professionali ed equilibrate per siti web, grafiche e brand identity. Esporta in HEX, RGB e CSS.",
    h1Heading: "Generatore di Tavolozze di Colori",
    shortIntro: "Esplora e progetta abbinamenti di colori accattivanti basati sulle regole universali dell'armonia cromatica.",
    features: ["Schemi armonici: complementare, analogo, triadico e monocromatico", "Regolazione accurata di luminosità e saturazione", "Esportazione in variabili CSS e codici HEX", "Blocco dei colori preferiti"],
    howToUseSteps: ["Scegli un colore iniziale o genera una palette casuale", "Seleziona il tipo di armonia cromatica", "Perfeziona le sfumature in base al tuo stile grafico", "Copia i valori HEX o il codice CSS"]
  },
  "opengraph-preview": {
    name: "Anteprima Open Graph",
    description: "Verifica e visualizza come appaiono i tuoi link su Facebook, Twitter / X, LinkedIn e WhatsApp.",
    seoTitle: "Anteprima Open Graph e Debugger Social Card Online - Tool SEO",
    metaDescription: "Controlla l'aspetto delle tue pagine quando vengono condivise sui social media. Ottimizza og:title, og:image e og:description in tempo reale.",
    h1Heading: "Anteprima e Debugger Open Graph",
    shortIntro: "Massimizza i clic sui social media visualizzando e perfezionando l'anteprima delle schede di condivisione prima del lancio.",
    features: ["Anteprime realistiche per Facebook, X/Twitter e LinkedIn", "Verifica delle dimensioni e proporzioni dell'immagine og:image", "Rilevamento di meta tag mancanti", "Generatore di tag HTML pronto all'uso"],
    howToUseSteps: ["Inserisci l'URL della pagina o inserisci i dati manualmente", "Controlla la resa visiva su ciascun social network", "Correggi testi troppo lunghi o immagini tagliate", "Copia i meta tag ottimizzati nel tuo sito"]
  }
};

// ==========================================
// INDONESIAN (ID) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_ID: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "Konverter CSV ke JSON",
    description: "Konversi file dan tabel data CSV menjadi format JSON yang rapi dan terstruktur secara instan.",
    seoTitle: "Konverter CSV ke JSON Online - Cepat, Aman & Gratis",
    metaDescription: "Ubah data CSV yang dipisahkan koma atau tab menjadi format JSON terstruktur untuk kebutuhan aplikasi web dan API. 100% di browser.",
    h1Heading: "Konverter CSV ke JSON Online",
    shortIntro: "Tempelkan data CSV atau unggah file untuk mengubahnya menjadi objek atau array JSON yang siap digunakan dalam hitungan detik.",
    features: ["Deteksi otomatis baris header dan pemisah kolom", "Output berupa array of objects atau matriks 2D", "Pemrosesan 100% lokal di browser Anda", "Salin atau unduh file JSON dengan satu klik"],
    howToUseSteps: ["Tempel teks CSV atau unggah file .csv", "Sesuaikan opsi parsing (delimitator, tipe data)", "Lihat hasil JSON terformat secara langsung", "Salin hasil atau unduh file .json"]
  },
  "json-to-csv": {
    name: "Konverter JSON ke CSV",
    description: "Ubah array dan objek JSON menjadi tabel CSV yang kompatibel dengan Microsoft Excel dan Google Spreadsheet.",
    seoTitle: "Konverter JSON ke CSV Online - Ekspor ke Excel & Spreadsheet",
    metaDescription: "Konversikan struktur data JSON menjadi file CSV dengan mudah dan cepat. Siap dibuka di Microsoft Excel atau Google Sheets.",
    h1Heading: "Konverter JSON ke CSV Online",
    shortIntro: "Ubah struktur data JSON kompleks menjadi file tabel CSV standar untuk analisis data dan pelaporan bisnis.",
    features: ["Flattening otomatis untuk objek bersarang", "Kustomisasi tanda pemisah (koma, titik koma, tab)", "Mendukung kumpulan data besar", "Unduh langsung sebagai file CSV"],
    howToUseSteps: ["Tempel kode JSON ke dalam editor", "Pilih opsi pemisah dan kolom", "Tinjau tabel yang dihasilkan secara real-time", "Unduh file CSV siap pakai untuk Excel"]
  },
  "csv-column-extractor": {
    name: "Pengekstrak Kolom CSV",
    description: "Filter, ekstrak, dan atur ulang urutan kolom tertentu dari file CSV dengan sangat mudah.",
    seoTitle: "Ekstraktor Kolom CSV Online - Filter & Tata Ulang Kolom Tabel",
    metaDescription: "Pilih dan ambil hanya kolom yang Anda perlukan dari file CSV berukuran besar tanpa aplikasi rumit. Cepat dan aman.",
    h1Heading: "Ekstraktor Kolom CSV",
    shortIntro: "Ambil dan unduh hanya kolom data yang Anda inginkan dari file CSV apa pun dengan beberapa klik saja.",
    features: ["Pemilihan kolom visual menggunakan kotak centang", "Pengaturan urutan kolom secara mudah", "Pratinjau baris instan", "Ekspor cepat ke file CSV baru yang bersih"],
    howToUseSteps: ["Unggah atau tempel data CSV lengkap", "Centang kolom yang ingin Anda simpan", "Atur ulang urutan kolom jika diperlukan", "Unduh file CSV yang sudah difilter"]
  },
  "json-to-excel-converter": {
    name: "Konverter JSON ke Excel",
    description: "Konversikan data JSON menjadi file spreadsheet Excel (.xlsx atau .csv) yang rapi.",
    seoTitle: "Konverter JSON ke Excel Online - Buat Spreadsheet XLSX",
    metaDescription: "Ubah respons API dan data JSON menjadi dokumen Excel siap cetak dan analisis bisnis secara instan dan aman di browser.",
    h1Heading: "Konverter JSON ke Excel Online",
    shortIntro: "Ekspor kumpulan data JSON langsung ke spreadsheet terformat untuk memudahkan pelaporan dan analisis angka.",
    features: ["Pembuatan header kolom otomatis", "Kompatibel penuh dengan Excel dan Google Sheets", "Pemrosesan lokal aman tanpa server luar", "Mendukung struktur hierarki data"],
    howToUseSteps: ["Tempelkan array data JSON Anda", "Periksa pratinjau tabel", "Klik 'Konversi ke Excel'", "Simpan file spreadsheet ke perangkat Anda"]
  },
  "curl-to-fetch-converter": {
    name: "Konverter cURL ke Fetch",
    description: "Ubah perintah terminal cURL menjadi kode JavaScript Fetch yang modern dan rapi.",
    seoTitle: "Konverter cURL ke JavaScript Fetch Online - Generator Kode API",
    metaDescription: "Konversi sintaks cURL menjadi kode JavaScript fetch(), async/await, atau Axios secara instan. Sangat berguna bagi web developer.",
    h1Heading: "Konverter cURL ke JavaScript Fetch",
    shortIntro: "Tempel perintah cURL apa pun dan dapatkan potongan kode JavaScript fetch siap pakai untuk aplikasi Anda.",
    features: ["Mendukung header, cookie, metode POST/PUT, dan payload JSON", "Sintaks modern dengan async/await", "Pilihan untuk menghasilkan kode Axios", "Salin cepat ke clipboard"],
    howToUseSteps: ["Salin perintah cURL dari terminal atau DevTools", "Tempelkan di kotak input", "Lihat kode Fetch yang langsung dihasilkan", "Salin kode ke proyek web Anda"]
  },
  "color-contrast-checker": {
    name: "Pemeriksa Kontras Warna",
    description: "Evaluasi rasio kontras warna teks dan latar belakang sesuai standar aksesibilitas WCAG 2.1 (AA / AAA).",
    seoTitle: "Pemeriksa Kontras Warna WCAG Online - Aksesibilitas Desain Web",
    metaDescription: "Periksa rasio kontras warna untuk memastikan desain antarmuka Anda memenuhi standar aksesibilitas web WCAG AA dan AAA.",
    h1Heading: "Pemeriksa Kontras Warna (WCAG)",
    shortIntro: "Pastikan teks dan elemen antarmuka Anda mudah dibaca oleh semua orang dengan menguji rasio kontras warna sesuai pedoman resmi WCAG.",
    features: ["Perhitungan rasio kontras waktu nyata (cth: 4.5:1, 7:1)", "Indikator kelulusan standar WCAG AA dan AAA", "Color picker dengan dukungan HEX, RGB, dan HSL", "Pratinjau tampilan teks ukuran normal dan besar"],
    howToUseSteps: ["Pilih atau masukkan kode warna teks", "Pilih atau masukkan kode warna latar belakang", "Lihat skor rasio kontras dan status kelulusan", "Sesuaikan warna hingga mencapai tingkat aksesibilitas yang diinginkan"]
  },
  "color-palette-generator": {
    name: "Pembuat Palet Warna",
    description: "Buat kombinasi warna yang harmonis (komplementer, analog, triadik) lengkap dengan kode HEX dan RGB.",
    seoTitle: "Generator Palet Warna Online - Buat Skema Warna Harmonis",
    metaDescription: "Hasilkan kombinasi palet warna yang seimbang dan profesional untuk desain UI, website, dan merek. Ekspor kode HEX, RGB, dan CSS.",
    h1Heading: "Generator Palet Warna",
    shortIntro: "Temukan dan ciptakan perpaduan warna yang menarik untuk proyek digital Anda berdasarkan aturan teori harmoni warna.",
    features: ["Model harmoni: komplementer, analog, triadik, dan monokromatik", "Pengaturan tingkat saturasi dan kecerahan", "Ekspor langsung ke variabel CSS dan kode HEX", "Fitur kunci warna favorit"],
    howToUseSteps: ["Pilih warna dasar atau buat secara acak", "Pilih pola harmoni warna yang diinginkan", "Sesuaikan nuansa warna sesuai kebutuhan desain Anda", "Salin kode HEX atau CSS yang dihasilkan"]
  },
  "opengraph-preview": {
    name: "Pratinjau Open Graph",
    description: "Uji dan lihat bagaimana tautan Anda akan ditampilkan di Facebook, Twitter / X, LinkedIn, dan WhatsApp.",
    seoTitle: "Pratinjau Open Graph & Debugger Kartu Sosial Online - Tool SEO",
    metaDescription: "Lihat tampilan share link situs web Anda di berbagai platform media sosial. Optimalkan og:title, og:image, dan og:description.",
    h1Heading: "Pratinjau & Debugger Open Graph",
    shortIntro: "Tingkatkan daya tarik dan rasio klik tautan Anda di media sosial dengan melihat pratinjau kartu media sosial sebelum membagikannya.",
    features: ["Pratinjau akurat untuk Facebook, X/Twitter, dan LinkedIn", "Pemeriksaan ukuran dan proporsi gambar og:image", "Deteksi meta tag yang hilang", "Generator kode meta tag HTML siap pakai"],
    howToUseSteps: ["Masukkan URL halaman web atau isi data secara manual", "Periksa tampilan pratinjau di setiap platform", "Perbaiki judul yang terlalu panjang atau gambar yang terpotong", "Salin meta tag yang sudah dioptimalkan ke website Anda"]
  }
};

// ==========================================
// RUSSIAN (RU) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_RU: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "Конвертер CSV в JSON",
    description: "Мгновенно преобразуйте файлы и таблицы CSV в чистый структурированный формат JSON.",
    seoTitle: "Конвертер CSV в JSON онлайн — быстро, безопасно и бесплатно",
    metaDescription: "Преобразуйте данные CSV с разделителями-запятыми или табуляцией в структурированный JSON прямо в браузере. Без отправки данных на сервер.",
    h1Heading: "Конвертер CSV в JSON онлайн",
    shortIntro: "Вставьте данные CSV или загрузите файл, чтобы мгновенно получить форматированный массив или объекты JSON.",
    features: ["Автоопределение заголовков и разделителей", "Вывод в виде массива объектов или 2D-матрицы", "100% локальная обработка в браузере", "Копирование и скачивание JSON в один клик"],
    howToUseSteps: ["Вставьте текст CSV или загрузите файл .csv", "Настройте параметры парсинга (разделитель, типы данных)", "Просмотрите полученный JSON-код", "Скопируйте результат или скачайте файл .json"]
  },
  "json-to-csv": {
    name: "Конвертер JSON в CSV",
    description: "Преобразуйте массивы и объекты JSON в табличные файлы CSV для Excel и электронных таблиц.",
    seoTitle: "Конвертер JSON в CSV онлайн — экспорт в Excel и таблицы",
    metaDescription: "Легко конвертируйте структуры данных JSON в таблицы CSV для Microsoft Excel и Google Таблиц. Быстро и конфиденциально.",
    h1Heading: "Конвертер JSON в CSV онлайн",
    shortIntro: "Преобразуйте сложные данные JSON в стандартные таблицы CSV для удобного анализа и отчетности.",
    features: ["Разворачивание вложенных объектов", "Настраиваемые разделители (запятая, точка с запятой, таб)", "Поддержка больших объемов данных", "Прямое скачивание файла CSV"],
    howToUseSteps: ["Вставьте код JSON в редактор", "Задайте разделитель и параметры колонок", "Оцените сгенерированную таблицу в реальном времени", "Скачайте готовый CSV-файл для Excel"]
  },
  "csv-column-extractor": {
    name: "Экстрактор колонок CSV",
    description: "Фильтруйте, извлекайте и меняйте порядок нужных колонок из файлов CSV с легкостью.",
    seoTitle: "Экстрактор колонок CSV онлайн — фильтрация и выбор колонок",
    metaDescription: "Выбирайте и сохраняйте только нужные столбцы из больших CSV-таблиц без установки тяжелых программ.",
    h1Heading: "Экстрактор колонок CSV",
    shortIntro: "Изолируйте и скачивайте только необходимые колонки данных из любого CSV-файла в несколько кликов.",
    features: ["Удобный визуальный выбор колонок флажками", "Изменение порядка столбцов", "Мгновенный предпросмотр строк", "Быстрый экспорт в новый чистый CSV"],
    howToUseSteps: ["Загрузите или вставьте исходные данные CSV", "Отметьте колонки, которые необходимо сохранить", "Измените порядок колонок при необходимости", "Скачайте отфильтрованный файл CSV"]
  },
  "json-to-excel-converter": {
    name: "Конвертер JSON в Excel",
    description: "Преобразуйте данные JSON в отформатированные таблицы Excel (.xlsx или .csv).",
    seoTitle: "Конвертер JSON в Excel онлайн — создание файлов XLSX",
    metaDescription: "Превращайте ответы API и массивы JSON в готовые таблицы Excel прямо в браузере. Безопасно и без задержек.",
    h1Heading: "Конвертер JSON в Excel онлайн",
    shortIntro: "Экспортируйте наборы данных JSON напрямую в аккуратно оформленные таблицы Excel для деловой аналитики.",
    features: ["Автоматическое создание заголовков колонок", "Полная совместимость с Excel и Google Таблицами", "Безопасная обработка на стороне клиента", "Поддержка вложенных структур"],
    howToUseSteps: ["Вставьте массив данных JSON", "Проверьте табличный предпросмотр", "Нажмите кнопку «Конвертировать в Excel»", "Сохраните созданную книгу на компьютер"]
  },
  "curl-to-fetch-converter": {
    name: "Конвертер cURL в Fetch",
    description: "Преобразуйте консольные команды cURL в чистый и современный JavaScript-код Fetch.",
    seoTitle: "Конвертер cURL в JavaScript Fetch онлайн — генератор кода",
    metaDescription: "Мгновенно преобразуйте команды cURL в JavaScript fetch(), async/await или Axios. Удобный инструмент для веб-разработчиков.",
    h1Heading: "Конвертер cURL в JavaScript Fetch",
    shortIntro: "Вставьте любую сложную команду cURL и сразу получите готовый к использованию код JavaScript fetch.",
    features: ["Поддержка заголовков, cookie, методов POST/PUT и JSON-тел", "Современный синтаксис с async/await", "Возможность генерации кода для Axios", "Быстрое копирование в буфер обмена"],
    howToUseSteps: ["Скопируйте команду cURL из терминала или DevTools", "Вставьте её в поле ввода", "Проверьте сгенерированный код JavaScript Fetch", "Скопируйте фрагмент кода в свой проект"]
  },
  "color-contrast-checker": {
    name: "Проверка контрастности цветов",
    description: "Оцените коэффициент контрастности текста и фона по стандартам доступности WCAG 2.1 (AA / AAA).",
    seoTitle: "Проверка контрастности цветов WCAG онлайн — веб-доступность",
    metaDescription: "Проверяйте коэффициент цветового контраста на соответствие стандартам WCAG AA и AAA для создания удобного и доступного веб-дизайна.",
    h1Heading: "Проверка контрастности цветов (WCAG)",
    shortIntro: "Убедитесь, что текст и элементы интерфейса легко читаются всеми пользователями в соответствии с критериями WCAG.",
    features: ["Расчет коэффициента контрастности в реальном времени (например, 4.5:1, 7:1)", "Наглядные индикаторы соответствия уровням AA и AAA", "Палитра с поддержкой форматов HEX, RGB и HSL", "Предпросмотр обычного и крупного текста"],
    howToUseSteps: ["Выберите цвет текста или введите HEX-код", "Выберите цвет фона", "Ознакомьтесь с коэффициентом контраста и вердиктом WCAG", "Скорректируйте оттенки до достижения нужного уровня"]
  },
  "color-palette-generator": {
    name: "Генератор цветовой палитры",
    description: "Создавайте гармоничные цветовые схемы (комплементарные, аналоговые, триады) с кодами HEX и RGB.",
    seoTitle: "Генератор цветовой палитры онлайн — гармоничные цветовые схемы",
    metaDescription: "Генерируйте профессиональные палитры цветов для сайтов, приложений и брендинга. Экспорт в HEX, RGB и CSS-переменные.",
    h1Heading: "Генератор цветовых палитр",
    shortIntro: "Создавайте и исследуйте гармоничные цветовые сочетания для ваших дизайн-проектов на основе законов теории цвета.",
    features: ["Гармонии: комплементарная, аналоговая, триада и монохромная", "Тонкая настройка яркости и насыщенности", "Экспорт в CSS-переменные и HEX-коды", "Закрепление понравившихся цветов"],
    howToUseSteps: ["Выберите базовый цвет или создайте случайную палитру", "Выберите желаемый тип цветовой гармонии", "Отрегулируйте оттенки под концепцию вашего проекта", "Скопируйте коды HEX или готовые переменные CSS"]
  },
  "opengraph-preview": {
    name: "Предпросмотр Open Graph",
    description: "Проверьте, как ваши ссылки будут отображаться в Facebook, Twitter / X, LinkedIn и WhatsApp.",
    seoTitle: "Предпросмотр Open Graph и отладчик соцсетей онлайн — SEO инструмент",
    metaDescription: "Проверьте отображение карточек ссылок в соцсетях. Оптимизируйте теги og:title, og:image и og:description в реальном времени.",
    h1Heading: "Предпросмотр и отладка Open Graph",
    shortIntro: "Сделайте ваши публикации в социальных сетях привлекательными, тестируя карточки предпросмотра до публикации страницы.",
    features: ["Точный предпросмотр для Facebook, X/Twitter и LinkedIn", "Проверка размеров и пропорций изображения og:image", "Обнаружение недостающих мета-тегов", "Генератор готовых HTML-тегов для вставки"],
    howToUseSteps: ["Введите URL страницы или заполните поля вручную", "Проверьте внешний вид карточки в разных соцсетях", "Исправьте длинные заголовки или некорректные изображения", "Скопируйте оптимизированные мета-теги на свой сайт"]
  }
};

// ==========================================
// JAPANESE (JA) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_JA: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "CSV JSON 変換",
    description: "CSVファイルやテーブルデータを、整形された綺麗なJSON形式に瞬時に変換します。",
    seoTitle: "CSV JSON 変換オンライン - 高速・安全・無料ツール",
    metaDescription: "カンマ区切りやタブ区切りのCSVデータを、プログラムで使いやすい構造化JSONへ一括変換。ブラウザ内で100%安全に処理されます。",
    h1Heading: "CSV JSON 変換オンライン",
    shortIntro: "CSVテキストを貼り付けるかファイルをアップロードするだけで、構造化されたJSONオブジェクトや配列を即座に生成します。",
    features: ["ヘッダー行と区切り文字の自動検出", "オブジェクト配列または2D配列での出力", "ブラウザ内での完全ローカル処理", "ワンクリックでのJSONコピー＆ダウンロード"],
    howToUseSteps: ["CSVテキストを貼り付けるか .csv ファイルをアップロード", "区切り文字やデータ型の設定を調整", "リアルタイムに変換結果のJSONを確認", "結果をコピーするか .json ファイルとして保存"]
  },
  "json-to-csv": {
    name: "JSON CSV 変換",
    description: "JSON配列やオブジェクトを、Excelやスプレッドシートで開けるCSVファイルに変換します。",
    seoTitle: "JSON CSV 変換オンライン - Excel・スプレッドシートへの書き出し",
    metaDescription: "JSONデータ構造をExcelやGoogleスプレッドシート対応の表形式CSVに簡単変換。プライバシー安心のブラウザ処理。",
    h1Heading: "JSON CSV 変換オンライン",
    shortIntro: "複雑なJSONデータを行と列の標準CSVファイルに変換し、データ分析や帳票作成をスムーズにします。",
    features: ["ネストされたオブジェクトの自動フラット化", "区切り文字のカスタム設定（カンマ、セミコロン、タブ）", "大規模データセットにも対応", "CSVファイルとしての直接保存"],
    howToUseSteps: ["エディタにJSONコードを貼り付け", "列と区切り文字のオプションを設定", "生成された表形式データをリアルタイム確認", "Excel用CSVファイルをダウンロード"]
  },
  "csv-column-extractor": {
    name: "CSV 列抽出ツール",
    description: "CSVファイルから必要な列だけを選択・抽出し、並び順を簡単に整理します。",
    seoTitle: "CSV 列抽出・フィルターツール - テーブル列の並び替え＆抽出",
    metaDescription: "巨大なCSVファイルから必要な列だけをチェックボックスで選んで抽出。専用ソフト不要で素早く処理。",
    h1Heading: "CSV 列抽出ツール",
    shortIntro: "どんなCSVファイルからでも、必要なデータの列だけを指定して簡単に絞り込みダウンロードできます。",
    features: ["チェックボックスによる直感的な列選択", "列の順序をドラッグ＆ドロップで自在に並び替え", "抽出結果の即座プレビュー", "整理された新規CSVファイルへの高速出力"],
    howToUseSteps: ["CSVデータを読み込むか貼り付け", "残したい列にチェックを入れる", "必要に応じて列の順番を変更", "フィルター後のCSVファイルを保存"]
  },
  "json-to-excel-converter": {
    name: "JSON Excel 変換",
    description: "JSONデータをプロ仕様の見やすいExcelスプレッドシート（.xlsx / .csv）に変換します。",
    seoTitle: "JSON Excel 変換オンライン - XLSXスプレッドシート作成",
    metaDescription: "APIレスポンスやJSON配列を即座にExcelワークブックに変換。サーバー送信なしで安全に処理されます。",
    h1Heading: "JSON Excel 変換オンライン",
    shortIntro: "JSONデータをワンクリックで整形されたExcelファイルへエクスポートし、業務レポートや分析に活用できます。",
    features: ["列ヘッダーの自動生成", "Microsoft ExcelおよびGoogleスプレッドシートと完全互換", "端末内での安全なクライアント処理", "階層構造データのサポート"],
    howToUseSteps: ["JSONデータ配列を貼り付け", "テーブルプレビューで内容を確認", "「Excelに変換」をクリック", "生成されたExcelブックをダウンロード"]
  },
  "curl-to-fetch-converter": {
    name: "cURL Fetch 変換",
    description: "ターミナルのcURLコマンドを、最新で洗練されたJavaScript Fetchコードに変換します。",
    seoTitle: "cURL Fetch 変換 (JavaScript) オンライン - APIコードジェネレーター",
    metaDescription: "cURLコマンドをJavaScriptのfetch()、async/await、またはAxiosコードへ即時変換。フロントエンド開発に最適。",
    h1Heading: "cURL to JavaScript Fetch 変換ツール",
    shortIntro: "複雑なcURLコマンドを貼り付けるだけで、Webアプリにそのまま組み込めるJavaScript fetchコードを出力します。",
    features: ["ヘッダー、Cookie、POST/PUTメソッド、JSONボディの完全対応", "async/awaitを用いた最新構文", "Axiosコード生成への切り替え機能", "ワンクリックでクリップボードにコピー"],
    howToUseSteps: ["ターミナルやDevToolsからcURLコマンドをコピー", "入力ボックスに貼り付け", "生成されたJavaScript Fetchコードを確認", "コードスニペットをプロジェクトにコピー"]
  },
  "color-contrast-checker": {
    name: "カラーコントラストチェッカー",
    description: "文字色と背景色のコントラスト比を測定し、WCAG 2.1（AA / AAA）のアクセシビリティ適合度を判定します。",
    seoTitle: "カラーコントラストチェッカー WCAG準拠 - Webアクセシビリティ検証",
    metaDescription: "テキストと背景色のコントラスト比を計算し、Webアクセシビリティ基準WCAG AAおよびAAAの合否を判定するデザイナー必携ツール。",
    h1Heading: "カラーコントラストチェッカー (WCAG)",
    shortIntro: "すべてのユーザーにとって見やすく快適なUIを提供するために、公式WCAGガイドラインに基づいて配色のコントラスト比を測定します。",
    features: ["リアルタイムでのコントラスト比計算（例: 4.5:1、7:1）", "AAおよびAAA基準の明確な合否判定", "HEX、RGB、HSL対応のカラーピッカー", "通常テキストおよび大サイズテキストのプレビュー表示"],
    howToUseSteps: ["文字色を選択またはカラーコードを入力", "背景色を選択", "コントラスト比とWCAG判定結果を確認", "基準を満たすように色味を微調整"]
  },
  "color-palette-generator": {
    name: "カラーパレットジェネレーター",
    description: "色彩理論に基づいた調和のとれた配色スキーム（補色、類似色、トライアド）を自動生成します。",
    seoTitle: "カラーパレットジェネレーター オンライン - 配色パターン自動作成",
    metaDescription: "WebサイトやUIデザイン、ブランディングに最適なバランスの良いカラーパレットを生成。HEX、RGB、CSS変数で出力可能。",
    h1Heading: "カラーパレットジェネレーター",
    shortIntro: "色彩調和の法則に基づき、WebデザインやUIに最適なプロフェッショナルな配色パターンを瞬時に作成できます。",
    features: ["配色モード：補色、類似色、トライアド、モノクローム", "明度と彩度の細かな調整機能", "CSS変数やHEXコードへのワンクリック出力", "お気に入りカラーのロック機能"],
    howToUseSteps: ["ベースカラーを選択またはランダム生成", "適用したい調和ルールを選択", "デザインの雰囲気に合わせて微調整", "HEXコードまたはCSS変数をコピー"]
  },
  "opengraph-preview": {
    name: "Open Graph プレビュー",
    description: "SNSでリンクがシェアされた時の表示（Facebook、X / Twitter、LinkedIn、WhatsApp）をシミュレーションします。",
    seoTitle: "Open Graph プレビュー＆ソーシャルカードデバッガー - SEOツール",
    metaDescription: "WebページがSNSで共有された際のカード表示をリアルタイムで確認・検証。og:title、og:image、og:descriptionを最適化。",
    h1Heading: "Open Graph プレビュー＆デバッガー",
    shortIntro: "SNSからの流入とクリック率を最大化するために、シェアカードの見え方を公開前に正確にプレビュー・テストできます。",
    features: ["Facebook、X/Twitter、LinkedIn向けの正確なプレビュー", "og:image画像のサイズ・縦横比チェック", "不足しているOGPメタタグの自動検出", "そのまま貼れるHTMLメタタグの生成"],
    howToUseSteps: ["ページのURLを入力するか各項目を手動入力", "各SNSプラットフォームでの見え方を確認", "見切れてしまうタイトルや画像サイズを調整", "最適化されたメタタグをコピーしてWebサイトに配置"]
  }
};
