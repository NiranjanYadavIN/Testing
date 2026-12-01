import type { LocalizedToolMeta } from "../seo/pilot-translations";

// ==========================================
// ITALIAN (IT) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_IT: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Verificatore di Sicurezza Password",
    description: "Analizza la robustezza, l'entropia e i punti deboli delle tue password in tempo reale con totale riservatezza.",
    seoTitle: "Verificatore Sicurezza Password Online - Test Robustezza Password",
    metaDescription: "Testa la sicurezza delle tue password direttamente nel browser senza inviare dati al server. Calcolo entropia e tempo di violazione.",
    h1Heading: "Verificatore di Sicurezza Password Online",
    shortIntro: "Valuta quanto è sicura la tua password contro attacchi a forza bruta in modo rapido e sicuro.",
    features: ["Calcolo dell'entropia in bit e punteggio di sicurezza", "Stima del tempo necessario alla decifrazione", "Rilevamento di pattern comuni e sequenze", "Elaborazione 100% nel browser"],
    howToUseSteps: ["Digita la password nella casella di testo", "Controlla il livello di robustezza e i suggerimenti", "Migliora la password aggiungendo complessità"]
  },
  "hash-generator": {
    name: "Generatore di Hash Crittografici (MD5, SHA-256)",
    description: "Genera hash crittografici sicuri MD5, SHA-1, SHA-256 e SHA-512 istantaneamente.",
    seoTitle: "Generatore di Hash Online - Calcolo MD5, SHA-1, SHA-256",
    metaDescription: "Calcola somme di controllo e hash crittografici online per testi con supporto a MD5, SHA-256, SHA-512.",
    h1Heading: "Generatore di Hash Crittografici Online",
    shortIntro: "Crea impronte digitali crittografiche per verificare l'integrità di file e stringhe di testo.",
    features: ["Algoritmi MD5, SHA-1, SHA-256, SHA-512", "Calcolo istantaneo durante la digitazione", "Copia veloce negli appunti", "Nessun invio di dati al server"],
    howToUseSteps: ["Inserisci il testo da codificare", "Seleziona l'algoritmo desiderato", "Copia l'hash generato"]
  },
  "jwt-decoder": {
    name: "Decodificatore di Token JWT (JSON Web Token)",
    description: "Decodifica e ispeziona header e payload dei JSON Web Token con verifica della data di scadenza.",
    seoTitle: "Decodificatore JWT Online Gratis - Ispezione Token JWT",
    metaDescription: "Ispeziona token JWT in sicurezza nel browser. Visualizza claims, payload e scadenze senza condividere chiavi segrete.",
    h1Heading: "Decodificatore di Token JWT Online",
    shortIntro: "Visualizza e verifica la struttura dei tuoi JSON Web Token in pochi istanti.",
    features: ["Decodifica separata di Header, Payload e Firma", "Conversione timestamp UNIX in formato leggibile", "Avviso per token scaduti", "Massima privacy e sicurezza"],
    howToUseSteps: ["Incolla il token JWT nell'editor", "Esamina il contenuto JSON decodificato", "Controlla le date di emissione e scadenza"]
  },
  "base64-converter": {
    name: "Codificatore e Decodificatore Base64",
    description: "Codifica e decodifica testo e file binari in formato Base64 con supporto completo a UTF-8.",
    seoTitle: "Codificatore e Decodificatore Base64 Online - Testo e Stringhe",
    metaDescription: "Strumento gratuito online per convertire testo in Base64 e decodificare stringhe Base64 in testo leggibile.",
    h1Heading: "Codificatore e Decodificatore Base64 Online",
    shortIntro: "Converti stringhe in formato Base64 o recupera il testo sorgente in modo immediato.",
    features: ["Codifica e decodifica in tempo reale", "Supporto per caratteri speciali UTF-8", "Riconoscimento automatico del formato", "Copia con un clic"],
    howToUseSteps: ["Inserisci il testo o la stringa Base64", "Seleziona Codifica o Decodifica", "Copia il risultato ottenuto"]
  },
  "uuid-generator": {
    name: "Generatore di UUID / GUID (v4 e v1)",
    description: "Genera identificatori univoci universali (UUID v4) singoli o multipli con opzioni di formattazione.",
    seoTitle: "Generatore UUID v4 Online Gratis - Creazione Codici GUID",
    metaDescription: "Genera codici UUID v4 conformi allo standard RFC 4122. Generazione singola o massiva con opzioni per maiuscole e trattini.",
    h1Heading: "Generatore di UUID / GUID Online",
    shortIntro: "Crea identificatori univoci per database, chiavi primarie e applicazioni software.",
    features: ["Generazione in blocco fino a 1000 codici", "Opzioni maiuscole/minuscole e con/senza trattini", "Valori crittograficamente sicuri", "Esportazione semplice"],
    howToUseSteps: ["Imposta la quantità di UUID desiderata", "Configura le preferenze di formato", "Copia gli UUID generati"]
  },
  "rsa-key-generator": {
    name: "Generatore di Chiavi RSA (Pubblica e Privata)",
    description: "Genera coppie di chiavi crittografiche RSA (2048 e 4096 bit) in formato PEM in locale sul tuo browser.",
    seoTitle: "Generatore Chiavi RSA Online - Coppie di Chiavi PEM",
    metaDescription: "Genera chiavi RSA sicure a 2048 o 4096 bit in formato PEM con Web Crypto API direttamente nel tuo browser.",
    h1Heading: "Generatore di Chiavi RSA Online",
    shortIntro: "Crea coppie di chiavi asimmetriche per autenticazione SSH, certificati e crittografia dati.",
    features: ["Dimensioni chiave: 1024, 2048 e 4096 bit", "Formato standard PEM (PKCS#1 e PKCS#8)", "Generazione locale sicura", "Download diretto dei file di chiave"],
    howToUseSteps: ["Seleziona la lunghezza della chiave", "Clicca su Genera coppia di chiavi", "Scarica o copia la chiave pubblica e privata"]
  },
  "sql-formatter": {
    name: "Formattatore ed Evidenziatore SQL",
    description: "Formatta e indenta query SQL complesse per MySQL, PostgreSQL, SQLite, Oracle e SQL Server.",
    seoTitle: "Formattatore SQL Online Gratis - Abbellire Query SQL",
    metaDescription: "Formatta query SQL disordinate rendendole chiare e leggibili. Indentazione automatica e maiuscole per le parole chiave.",
    h1Heading: "Formattatore e Ottimizzatore di Query SQL",
    shortIntro: "Riorganizza le tue query SQL in codice pulito, formattato e standardizzato.",
    features: ["Supporto per i principali dialetti SQL", "Parole chiave in maiuscolo automatico", "Indentazione personalizzabile", "Evidenziazione sintassi in tempo reale"],
    howToUseSteps: ["Incolla la query SQL non formattata", "Scegli il dialetto del database", "Clicca su Formatta e copia la query"]
  },
  "cron-expression-generator": {
    name: "Generatore e Validatore di Espressioni Cron",
    description: "Crea e valida espressioni Cron visualmente con traduzione in linguaggio naturale e calcolo prossime esecuzioni.",
    seoTitle: "Generatore Espressioni Cron Online - Pianificazione Crontab",
    metaDescription: "Costruisci espressioni Cron con interfaccia visiva per pianificare job crontab. Visualizza gli orari di esecuzione futuri.",
    h1Heading: "Generatore di Espressioni Cron Online",
    shortIntro: "Crea pianificazioni automatiche per server senza rischiare errori di sintassi.",
    features: ["Composizione visiva per minuti, ore e giorni", "Traduzione in italiano in tempo reale", "Calcolo delle prossime 5 date di esecuzione", "Sintassi standard compatibile Linux"],
    howToUseSteps: ["Seleziona la frequenza di esecuzione desiderata", "Imposta orari e giorni", "Copia la stringa Cron generata"]
  }
};

// ==========================================
// INDONESIAN (ID) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_ID: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Pemeriksa Kekuatan Kata Sandi",
    description: "Analisis kekuatan, entropi, dan tingkat keamanan kata sandi Anda secara real-time dengan privasi penuh.",
    seoTitle: "Cek Kekuatan Password Online - Tes Keamanan Kata Sandi",
    metaDescription: "Uji seberapa kuat kata sandi Anda langsung di browser tanpa kirim data ke server. Analisis entropi dan waktu retas.",
    h1Heading: "Pemeriksa Kekuatan Kata Sandi Online",
    shortIntro: "Ketahui seberapa aman password Anda dari serangan brute-force secara cepat dan privat.",
    features: ["Perhitungan bit entropi dan skor keamanan", "Estimasi waktu bobol brute-force", "Deteksi pola umum dan karakter berulang", "100% diproses di browser"],
    howToUseSteps: ["Ketik kata sandi pada kolom yang tersedia", "Lihat indikator kekuatan dan saran keamanan", "Perbaiki kata sandi agar lebih kuat"]
  },
  "hash-generator": {
    name: "Generator Hash Kriptografi (MD5, SHA-256)",
    description: "Buat hash kriptografi aman MD5, SHA-1, SHA-256, dan SHA-512 secara instan.",
    seoTitle: "Generator Hash Online - Buat MD5, SHA-1, SHA-256, SHA-512",
    metaDescription: "Hitung checksum dan hash teks secara online dengan algoritma MD5, SHA-256, dan SHA-512.",
    h1Heading: "Generator Hash Kriptografi Online",
    shortIntro: "Hasilkan sidik jari digital untuk teks guna memastikan integritas data dan keamanan.",
    features: ["Mendukung MD5, SHA-1, SHA-256, SHA-512", "Perhitungan langsung saat mengetik", "Salin cepat dalam satu klik", "Aman tanpa upload data"],
    howToUseSteps: ["Masukkan teks yang ingin di-hash", "Pilih algoritma hash yang diinginkan", "Salin hasil hash"]
  },
  "jwt-decoder": {
    name: "Dekoder Token JWT (JSON Web Token)",
    description: "Dekode dan periksa bagian header dan payload token JWT lengkap dengan verifikasi tanggal kedaluwarsa.",
    seoTitle: "JWT Decoder Online Gratis - Cek & Dekode JSON Web Token",
    metaDescription: "Dekode token JWT secara aman di browser Anda. Periksa claims, payload, dan masa berlaku token tanpa risiko keamanan.",
    h1Heading: "Dekoder Token JWT Online",
    shortIntro: "Periksa isi dan struktur token JWT secara transparan dan aman.",
    features: ["Dekode Header, Payload, dan Signature terpisah", "Konversi timestamp UNIX ke format tanggal jelas", "Peringatan visual jika token sudah kedaluwarsa", "Tanpa pengiriman data ke server"],
    howToUseSteps: ["Tempelkan token JWT pada area teks", "Lihat data JSON hasil dekode", "Periksa masa berlaku token"]
  },
  "base64-converter": {
    name: "Konverter Base64 (Enkoder & Dekoder)",
    description: "Enkode dan dekode teks maupun data biner ke format Base64 dengan dukungan penuh UTF-8.",
    seoTitle: "Enkoder & Dekoder Base64 Online - Konversi Teks Base64",
    metaDescription: "Konversi teks menjadi Base64 atau dekode Base64 kembali ke teks asli dengan cepat dan akurat.",
    h1Heading: "Konverter Base64 Online",
    shortIntro: "Alat praktis untuk mengonversi data ke format Base64 dua arah secara aman.",
    features: ["Konversi dua arah instan", "Dukungan penuh karakter UTF-8", "Deteksi format otomatis", "Salin hasil dengan mudah"],
    howToUseSteps: ["Ketik teks atau kode Base64", "Pilih Enkode atau Dekode", "Salin teks hasilnya"]
  },
  "uuid-generator": {
    name: "Generator UUID / GUID (v4 & v1)",
    description: "Hasilkan pengenal unik universal (UUID v4) satuan atau massal dengan opsi format.",
    seoTitle: "Generator UUID v4 Online Gratis - Buat GUID Unik",
    metaDescription: "Buat UUID v4 acak standar RFC 4122 secara massal atau satuan dengan pilihan huruf kapital dan tanda hubung.",
    h1Heading: "Generator UUID / GUID Online",
    shortIntro: "Buat kode unik acak untuk database, sistem autentikasi, dan kunci primer API.",
    features: ["Buat hingga 1000 UUID sekaligus", "Opsi huruf besar/kecil dan tanda hubung", "Nilai acak kriptografis aman", "Ekspor mudah"],
    howToUseSteps: ["Pilih jumlah UUID yang diinginkan", "Atur opsi format", "Salin kode UUID yang dibuat"]
  },
  "rsa-key-generator": {
    name: "Generator Kunci RSA (Publik & Privat)",
    description: "Buat pasangan kunci kriptografi RSA (2048 & 4096 bit) format PEM secara lokal di browser.",
    seoTitle: "Generator Kunci RSA Online - Pasangan Kunci Publik & Privat PEM",
    metaDescription: "Hasilkan pasangan kunci RSA aman 2048 atau 4096 bit format PEM dengan Web Crypto API secara privat.",
    h1Heading: "Generator Kunci RSA Online",
    shortIntro: "Buat pasangan kunci publik dan privat untuk autentikasi SSH, SSL/TLS, dan enkripsi data.",
    features: ["Pilihan ukuran kunci 1024, 2048, dan 4096 bit", "Format standar PEM (PKCS#1 & PKCS#8)", "Proses lokal aman di browser", "Unduh file kunci langsung"],
    howToUseSteps: ["Pilih ukuran bit kunci", "Klik Buat Pasangan Kunci", "Unduh atau salin kunci publik dan privat"]
  },
  "sql-formatter": {
    name: "Pemformat & Perapih Kueri SQL",
    description: "Format dan rapikan kueri SQL kompleks untuk MySQL, PostgreSQL, SQLite, dan Oracle.",
    seoTitle: "Pemformat SQL Online Gratis - Merapikan Kode Query SQL",
    metaDescription: "Rapikan kueri SQL yang berantakan menjadi terstruktur dan mudah dibaca dengan indentasi otomatis.",
    h1Heading: "Pemformat Kueri SQL Online",
    shortIntro: "Ubah kueri SQL yang panjang dan berantakan menjadi rapi dan mudah dipahami dalam satu klik.",
    features: ["Dukungan berbagai dialek SQL populer", "Kapitalisasi kata kunci SQL otomatis", "Indentasi yang dapat disesuaikan", "Penyorotan sintaks langsung"],
    howToUseSteps: ["Tempelkan kueri SQL mentah", "Pilih dialek database Anda", "Klik Format dan salin hasilnya"]
  },
  "cron-expression-generator": {
    name: "Generator & Validator Ekspresi Cron",
    description: "Buat dan validasi ekspresi Cron secara visual dengan terjemahan bahasa alami dan jadwal eksekusi.",
    seoTitle: "Generator Cron Expression Online - Penjadwal Tugas Crontab",
    metaDescription: "Buat ekspresi Cron untuk jadwal otomatis server Linux crontab secara visual dan lihat jadwal waktu eksekusi mendatang.",
    h1Heading: "Generator Ekspresi Cron Online",
    shortIntro: "Rancang jadwal tugas otomatis crontab tanpa khawatir salah penulisan sintaks.",
    features: ["Editor visual untuk menit, jam, dan hari", "Terjemahan bahasa alami secara langsung", "Perkiraan 5 jadwal eksekusi berikutnya", "Sintaks standar kompatibel Linux"],
    howToUseSteps: ["Pilih interval pengulangan yang diinginkan", "Sesuaikan jam dan hari eksekusi", "Salin kode Cron yang dihasilkan"]
  }
};

// ==========================================
// RUSSIAN (RU) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_RU: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Проверка Надежности Пароля",
    description: "Анализируйте сложность, энтропию и уязвимости ваших паролей в реальном времени с полной конфиденциальностью.",
    seoTitle: "Проверка Сложности Пароля Онлайн - Тест Надежности",
    metaDescription: "Проверьте надежность пароля прямо в браузере без отправки на сервер. Расчет энтропии и времени взлома.",
    h1Heading: "Онлайн Проверка Надежности Паролей",
    shortIntro: "Оцените устойчивость пароля к взлому методом перебора быстро и безопасно.",
    features: ["Расчет энтропии в битах и оценка безопасности", "Оценка времени на брутфорс-взлом", "Обнаружение шаблонных комбинаций", "100% клиентская обработка"],
    howToUseSteps: ["Введите пароль в поле ввода", "Ознакомьтесь с оценкой надежности", "Улучшите пароль следуя рекомендациям"]
  },
  "hash-generator": {
    name: "Генератор Криптографических Хешей (MD5, SHA-256)",
    description: "Генерируйте криптографические хеши MD5, SHA-1, SHA-256 и SHA-512 мгновенно.",
    seoTitle: "Генератор Хешей Онлайн - Расчет MD5, SHA-1, SHA-256, SHA-512",
    metaDescription: "Быстрый онлайн-расчет контрольных сумм и хешей MD5, SHA-256 и SHA-512 для любых текстовых строк.",
    h1Heading: "Онлайн Генератор Криптографических Хешей",
    shortIntro: "Создавайте криптографические контрольные суммы для проверки целостности данных.",
    features: ["Поддержка MD5, SHA-1, SHA-256, SHA-512", "Расчет в реальном времени при вводе", "Копирование в буфер в один клик", "Полная конфиденциальность"],
    howToUseSteps: ["Введите исходный текст", "Выберите нужный алгоритм хеширования", "Скопируйте полученный хеш"]
  },
  "jwt-decoder": {
    name: "Декодер Токенов JWT (JSON Web Token)",
    description: "Декодируйте и анализируйте заголовки и полезную нагрузку (payload) токенов JWT с проверкой срока действия.",
    seoTitle: "Декодер JWT Токенов Онлайн Бесплатно - Просмотр JSON Web Token",
    metaDescription: "Безопасный просмотр содержимого JWT-токенов в браузере. Анализ claims, срока действия и сигнатуры.",
    h1Heading: "Онлайн Декодер JWT Токенов",
    shortIntro: "Просматривайте и валидируйте содержимое JSON Web Token быстро и безопасно.",
    features: ["Раздельное декодирование Header, Payload и Signature", "Преобразование UNIX timestamp в читаемые даты", "Визуальное предупреждение об истечении срока", "Без отправки токена на сервер"],
    howToUseSteps: ["Вставьте JWT токен в текстовое поле", "Изучите декодированную JSON структуру", "Проверьте дату окончания действия"]
  },
  "base64-converter": {
    name: "Кодировщик и Декодировщик Base64",
    description: "Кодируйте и декодируйте текст и бинарные данные в формат Base64 с полной поддержкой UTF-8.",
    seoTitle: "Кодировщик Base64 Онлайн - Кодировать и Декодировать Текст",
    metaDescription: "Бесплатный инструмент для быстрого перевода текста в Base64 и обратного декодирования в читаемый вид.",
    h1Heading: "Онлайн Кодировщик и Декодировщик Base64",
    shortIntro: "Конвертируйте строки в формат Base64 и восстанавливайте исходный текст мгновенно.",
    features: ["Двустороннее кодирование и декодирование", "Полная поддержка русских символов и UTF-8", "Автоматическое определение формата", "Быстрое копирование"],
    howToUseSteps: ["Введите текст или Base64 строку", "Нажмите Кодировать или Декодировать", "Скопируйте полученный результат"]
  },
  "uuid-generator": {
    name: "Генератор UUID / GUID (v4 и v1)",
    description: "Генерируйте уникальные идентификаторы (UUID v4) поштучно или пакетом с настройкой формата.",
    seoTitle: "Генератор UUID v4 Онлайн Бесплатно - Создание Кодов GUID",
    metaDescription: "Генерация уникальных идентификаторов UUID v4 по стандарту RFC 4122. Пакетная генерация до 1000 штук.",
    h1Heading: "Онлайн Генератор UUID / GUID",
    shortIntro: "Создавайте случайные уникальные идентификаторы для баз данных, API и микросервисов.",
    features: ["Генерация до 1000 UUID за один клик", "Настройка заглавных букв и дефисов", "Криптографически стойкие случайные значения", "Удобный экспорт"],
    howToUseSteps: ["Укажите количество UUID для генерации", "Настройте параметры форматирования", "Скопируйте готовые идентификаторы"]
  },
  "rsa-key-generator": {
    name: "Генератор RSA Ключей (Публичный и Приватный)",
    description: "Генерируйте пары криптографических ключей RSA (2048 и 4096 бит) в формате PEM локально в браузере.",
    seoTitle: "Генератор RSA Ключей Онлайн - Открытый и Закрытый Ключ PEM",
    metaDescription: "Генерация безопасных пар ключей RSA 2048 или 4096 бит в формате PEM с помощью Web Crypto API.",
    h1Heading: "Онлайн Генератор RSA Ключей",
    shortIntro: "Создавайте пары открытых и закрытых ключей для SSH, SSL-сертификатов и асимметричного шифрования.",
    features: ["Длина ключа 1024, 2048 и 4096 бит", "Стандартный формат PEM (PKCS#1 и PKCS#8)", "Безопасная локальная генерация в браузере", "Скачивание файлов ключей в один клик"],
    howToUseSteps: ["Выберите размер ключа в битах", "Нажмите Сгенерировать ключи", "Скачайте или скопируйте открытый и закрытый ключи"]
  },
  "sql-formatter": {
    name: "Форматирование и Очистка SQL Запросов",
    description: "Форматируйте и выравнивайте сложные SQL запросы для MySQL, PostgreSQL, SQLite и Oracle.",
    seoTitle: "SQL Форматтер Онлайн Бесплатно - Выравнивание и Красота SQL Кода",
    metaDescription: "Приведите нечитаемые SQL запросы в аккуратный структурированный вид с авто-отступами и заглавными ключевыми словами.",
    h1Heading: "Онлайн Форматтер SQL Запросов",
    shortIntro: "Превращайте длинные неформатированные SQL запросы в чистый, читаемый код.",
    features: ["Поддержка популярных диалектов SQL", "Автоматические заглавные буквы для операторов", "Настраиваемые отступы", "Подсветка синтаксиса"],
    howToUseSteps: ["Вставьте исходный SQL запрос", "Выберите диалект вашей базы данных", "Нажмите Форматировать и скопируйте результат"]
  },
  "cron-expression-generator": {
    name: "Генератор и Валидатор Cron Выражений",
    description: "Создавайте и проверяйте выражения Cron с понятным текстовым описанием и расчетом будущих запусков.",
    seoTitle: "Генератор Cron Выражений Онлайн - Настройка Crontab Задач",
    metaDescription: "Визуальный конструктор Cron выражений для расписания задач в Linux crontab. Просмотр дат будущих выполнений.",
    h1Heading: "Онлайн Генератор Cron Выражений",
    shortIntro: "Настраивайте расписания периодических задач crontab без риска допустить синтаксическую ошибку.",
    features: ["Визуальный выбор минут, часов и дней", "Мгновенное текстовое пояснение на русском языке", "Прогноз 5 ближайших запусков задачи", "Стандартный синтаксис Linux"],
    howToUseSteps: ["Выберите нужную периодичность выполнения", "Настройте время и дни", "Скопируйте готовое выражение Cron"]
  }
};

// ==========================================
// JAPANESE (JA) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_JA: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "パスワード強度チェッカー（安全性診断）",
    description: "パスワードの安全性、エントロピー、および解読耐性をブラウザ内で完全非公開かつリアルタイムに診断します。",
    seoTitle: "パスワード強度チェッカー オンライン無料 - 安全性・解読時間テスト",
    metaDescription: "パスワードの強度をブラウザ内で安全に診断。サーバー送信なしでエントロピー計算と総当たり攻撃の推定解読時間を算出。",
    h1Heading: "オンライン パスワード強度チェッカー",
    shortIntro: "パスワードがハッキングや総当たり攻撃に対してどれだけ強力かを安全に測定します。",
    features: ["ビット単位のエントロピー計算と強度スコア", "総当たり攻撃（ブルートフォース）の推定解読時間", "一般的なパターンや連続文字の検出", "100%クライアント側での安全処理"],
    howToUseSteps: ["入力欄にパスワードを入力します", "強度スコアと改善アドバイスを確認します", "より安全なパスワードを作成します"]
  },
  "hash-generator": {
    name: "ハッシュ生成ツール（MD5・SHA-256・SHA-512）",
    description: "MD5、SHA-1、SHA-256、SHA-512などの暗号化ハッシュ値をリアルタイムで生成します。",
    seoTitle: "ハッシュ生成ツール オンライン無料 - MD5・SHA-256計算",
    metaDescription: "テキストの暗号化ハッシュ値を瞬時に計算。MD5、SHA-1、SHA-256、SHA-512に対応した安全なオンラインツール。",
    h1Heading: "オンライン 暗号化ハッシュ生成ツール",
    shortIntro: "テキストデータから改ざん検知や検証用の暗号ハッシュ値を生成します。",
    features: ["MD5、SHA-1、SHA-256、SHA-512対応", "文字入力と連動したリアルタイム計算", "ワンクリックでのクリップボードコピー", "サーバー送信なしの完全プライベート"],
    howToUseSteps: ["ハッシュ化したいテキストを入力します", "生成したいハッシュアルゴリズムを選択します", "算出されたハッシュ値をコピーします"]
  },
  "jwt-decoder": {
    name: "JWTデコーダー（JSON Web Token解析）",
    description: "JSON Web Tokenのヘッダーとペイロードをデコードし、有効期限やクレーム内容をブラウザ上で安全に検証します。",
    seoTitle: "JWTデコーダー オンライン無料 - JSON Web Token解析・検証ツール",
    metaDescription: "JWTトークンをブラウザ内で安全にデコード。クレーム情報、有効期限（exp）、署名構造をプライバシー重視で確認。",
    h1Heading: "オンライン JWTトークン デコーダー",
    shortIntro: "JSON Web Tokenの内容と有効期限を瞬時に可視化・検証します。",
    features: ["Header、Payload、Signatureの個別デコード", "UNIXタイムスタンプの日時自動変換", "有効期限切れトークンの視覚的警告", "外部サーバーへのトークン非送信"],
    howToUseSteps: ["JWTトークンを入力欄に貼り付けます", "デコードされたJSONデータを閲覧します", "有効期限や権限情報を確認します"]
  },
  "base64-converter": {
    name: "Base64エンコーダー・デコーダー",
    description: "テキストやデータをBase64形式へ双方向にエンコード・デコード（UTF-8完全対応）します。",
    seoTitle: "Base64変換ツール オンライン無料 - エンコード＆デコード",
    metaDescription: "文字列をBase64にエンコード、またはBase64文字列を元のテキストにデコードする無料オンラインツール。",
    h1Heading: "オンライン Base64エンコーダー＆デコーダー",
    shortIntro: "テキストとBase64文字列の相互変換を安全かつ高速に行います。",
    features: ["双方向のリアルタイム変換", "日本語UTF-8文字の完全サポート", "入力フォーマットの自動判定", "ワンクリックコピー機能"],
    howToUseSteps: ["テキストまたはBase64文字列を入力します", "「エンコード」または「デコード」を選択します", "変換結果をコピーします"]
  },
  "uuid-generator": {
    name: "UUID / GUID生成ツール（v4・v1）",
    description: "一意の識別子（UUID v4）を単一または一括で、大文字・ハイフン設定付きで瞬時に生成します。",
    seoTitle: "UUID v4生成ツール オンライン無料 - GUID一括生成",
    metaDescription: "RFC 4122規格準拠のUUID v4（GUID）を一括生成。大文字/小文字やハイフン有無を自由にカスタマイズ可能。",
    h1Heading: "オンライン UUID / GUID 生成ツール",
    shortIntro: "データベースやAPIの主キーに使える重複のない一意な識別子を生成します。",
    features: ["最大1000個までの一括生成", "大文字/小文字およびハイフン有無の切り替え", "暗号学的に安全な乱数生成", "簡単なエクスポート"],
    howToUseSteps: ["生成したいUUIDの個数を指定します", "フォーマットのオプションを設定します", "生成されたUUIDをコピーします"]
  },
  "rsa-key-generator": {
    name: "RSA鍵ペア生成ツール（公開鍵・秘密鍵 PEM）",
    description: "2048ビットおよび4096ビットのRSA暗号鍵ペア（公開鍵・秘密鍵）をブラウザ内で完全ローカル生成します。",
    seoTitle: "RSA鍵生成ツール オンライン無料 - 公開鍵・秘密鍵ペア（PEM形式）",
    metaDescription: "Web Crypto APIを使用し、ブラウザ内で安全に2048/4096ビットのRSA鍵ペア（PEM形式）を生成します。",
    h1Heading: "オンライン RSA鍵ペア生成ツール",
    shortIntro: "SSH認証やデータ暗号化に使用できる安全な公開鍵と秘密鍵のペアを作成します。",
    features: ["1024、2048、4096ビットの鍵長選択", "標準PEMフォーマット（PKCS#1 / PKCS#8）", "ブラウザ内完全ローカル生成による最高度の安全性", "鍵ファイルの直接ダウンロード対応"],
    howToUseSteps: ["鍵のサイズ（ビット数）を選択します", "「鍵ペアを生成」ボタンをクリックします", "公開鍵と秘密鍵をダウンロードまたはコピーします"]
  },
  "sql-formatter": {
    name: "SQLフォーマッター（クエリ整形ツール）",
    description: "複雑なSQLクエリを綺麗にインデント・改行し、キーワードの大文字化を自動で行います。",
    seoTitle: "SQL整形ツール オンライン無料 - SQLクエリのフォーマット＆インデント",
    metaDescription: "乱雑なSQLコードを綺麗に整形。MySQL、PostgreSQL、SQLite等の主要SQL方言に対応した無料フォーマッター。",
    h1Heading: "オンライン SQLフォーマッター＆整形ツール",
    shortIntro: "読みづらいSQLクエリを一瞬で美しく構造化されたコードに整形します。",
    features: ["主要なSQL方言（MySQL、Postgres、Oracle等）に対応", "SQL予約語の大文字自動変換", "調整可能なインデント設定", "リアルタイムの構文ハイライト"],
    howToUseSteps: ["整形したいSQLクエリを貼り付けます", "使用するデータベースの種類を選択します", "「整形する」をクリックして結果をコピーします"]
  },
  "cron-expression-generator": {
    name: "Cron式ジェネレーター＆バリデーター",
    description: "Cron式（定期実行スケジュール）を視覚的なUIで作成し、次回実行日時をわかりやすく確認できます。",
    seoTitle: "Cron式生成ツール オンライン無料 - Crontabスケジュール作成",
    metaDescription: "Linuxのcrontabやタスクスケジューラ用のCron式を視覚的に作成。日本語での説明と次回の実行予定日時を表示。",
    h1Heading: "オンライン Cron式ジェネレーター＆検証ツール",
    shortIntro: "構文エラーの心配なく、直感的な操作でcrontabの定期実行スケジュールを作成できます。",
    features: ["分・時・日・曜日の視覚的エディタ", "自然な日本語によるスケジュールのリアルタイム解説", "次回5回分の実行予定日時の自動算出", "標準的なLinux crontab構文に完全準拠"],
    howToUseSteps: ["実行したい頻度（毎時・毎日など）を選択します", "実行時刻や曜日を調整します", "生成されたCron式をコピーします"]
  }
};
