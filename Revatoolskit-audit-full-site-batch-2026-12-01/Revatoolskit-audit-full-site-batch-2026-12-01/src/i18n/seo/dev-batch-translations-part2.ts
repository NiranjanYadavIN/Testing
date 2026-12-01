import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// ITALIAN (IT) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_IT: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "Convertitore da HTML a PDF",
    description: "Converti codice HTML e pagine web in documenti PDF puliti e stampabili con supporto completo di CSS, margini e formato A4.",
    seoTitle: "Convertitore HTML in PDF Online Gratis - Esporta in PDF",
    metaDescription: "Converti codice HTML e fogli di stile CSS in file PDF pronti per la stampa. Rapido, sicuro e con anteprima in tempo reale.",
    h1Heading: "Convertitore da HTML a PDF Online",
    shortIntro: "Genera ed esporta documenti PDF di alta qualità a partire dal tuo codice HTML e CSS direttamente nel browser.",
    features: [
      "Supporto formati A4, Lettera e dimensioni personalizzate",
      "Pieno supporto per stili CSS e responsive design",
      "Anteprima in tempo reale prima del download",
      "Elaborazione 100% nel browser senza caricamento su server esterni"
    ],
    howToUseSteps: [
      "Incolla il codice HTML e CSS nell'editor.",
      "Regola i margini, l'orientamento e il formato della pagina.",
      "Verifica l'anteprima e clicca su 'Scarica PDF'."
    ]
  },
  "json-formatter": {
    name: "Formattatore e Visualizzatore JSON",
    description: "Formatta, abbellisci, valida e minifica codice JSON con evidenziazione della sintassi e visualizzazione ad albero interattiva.",
    seoTitle: "Formattatore JSON Online Gratis - Abbellire e Validare JSON",
    metaDescription: "Formatta e convalida JSON disordinato all'istante. Correggi errori di sintassi, comprimi nodi e copia il codice pulito.",
    h1Heading: "Formattatore e Abbellitore JSON Online",
    shortIntro: "Organizza strutture JSON complesse con rientro personalizzabile, visualizzatore ad albero e controllo sintassi istantaneo.",
    features: [
      "Rientro personalizzabile (2 spazi, 4 spazi o tabulazioni)",
      "Visualizzatore ad albero interattivo con nodi comprimibili",
      "Minificazione con un clic per ambienti di produzione",
      "Rilevamento ed evidenziazione degli errori in tempo reale"
    ],
    howToUseSteps: [
      "Incolla il testo JSON non formattato nell'area di input.",
      "Scegli il tipo di rientro e clicca su 'Formatta'.",
      "Esplora la struttura o copia il codice JSON formattato."
    ]
  },
  "json-validator": {
    name: "Validatore JSON e Linter",
    description: "Verifica la conformità della sintassi JSON allo standard RFC 8259, individuando virgole in eccesso e parentesi mancanti.",
    seoTitle: "Validatore JSON Online - Verifica Sintassi ed Errori",
    metaDescription: "Convalida la sintassi del tuo JSON online all'istante. Individua errori con indicazione precisa di riga e colonna.",
    h1Heading: "Validatore JSON Online Gratis",
    shortIntro: "Controlla la validità di qualsiasi struttura JSON con diagnostica precisa degli errori direttamente nel browser.",
    features: [
      "Validazione istantanea conforme allo standard RFC 8259",
      "Indicazione millimetrica di riga e colonna dell'errore",
      "Supporto per file JSON di grandi dimensioni",
      "Elaborazione sicura e privata senza invio di dati"
    ],
    howToUseSteps: [
      "Incolla il codice JSON nel riquadro di validazione.",
      "Controlla lo stato di validità (Valido / Non valido) in tempo reale.",
      "Correggi gli errori segnalati alla riga indicata."
    ]
  },
  "html-formatter": {
    name: "Formattatore e Minificatore HTML",
    description: "Abbellisci e minifica codice HTML organizzando i tag con rientro corretto o comprimendo gli spazi per la velocità web.",
    seoTitle: "Formattatore HTML Online - Abbellire e Minificare HTML",
    metaDescription: "Formatta e ottimizza il tuo codice HTML. Abbellisci il rientro o minifica il markup per velocizzare i tempi di caricamento.",
    h1Heading: "Formattatore e Minificatore HTML",
    shortIntro: "Struttura il tuo markup HTML in modo ordinato e leggibile oppure comprimilo per prestazioni web ottimali.",
    features: [
      "Rientro automatico dei tag annidati",
      "Minificazione per ridurre la dimensione del file",
      "Conservazione dei blocchi di script e stile",
      "Copia veloce del risultato con un clic"
    ],
    howToUseSteps: [
      "Inserisci il tuo codice HTML nell'editor.",
      "Seleziona 'Abbellisci' per formattare o 'Minifica' per comprimere.",
      "Copia il codice elaborato con un clic."
    ]
  },
  "js-minifier": {
    name: "Minificatore JavaScript",
    description: "Comprimi e minifica codice JavaScript eliminando commenti e spazi per ridurre il peso dei file e velocizzare i siti.",
    seoTitle: "Minificatore JS Online Gratis - Comprimere Codice JavaScript",
    metaDescription: "Minifica il tuo codice JavaScript all'istante. Riduci il peso dei tuoi script per ottenere la massima velocità di caricamento.",
    h1Heading: "Minificatore JavaScript Online",
    shortIntro: "Riduci le dimensioni dei tuoi file JavaScript direttamente nel browser per migliorare le prestazioni delle tue applicazioni.",
    features: [
      "Rimozione di commenti e spazi vuoti ridondanti",
      "Calcolo del risparmio in byte e percentuale di compressione",
      "Modalità di formattazione per facilitare la lettura",
      "Elaborazione sicura 100% lato client"
    ],
    howToUseSteps: [
      "Incolla il codice JavaScript nel pannello.",
      "Clicca su 'Minifica' per avviare la compressione.",
      "Copia il codice ottimizzato per il tuo progetto."
    ]
  },
  "base64-encoder": {
    name: "Codificatore Base64 Online",
    description: "Codifica testo normale e stringhe UTF-8 in formato Base64 in modo rapido e sicuro.",
    seoTitle: "Codificatore Base64 Online Gratis - Convertire Testo in Base64",
    metaDescription: "Converti qualsiasi stringa o testo in formato Base64 all'istante. Supporta caratteri speciali UTF-8 e formato URL-safe.",
    h1Heading: "Codificatore Base64 Online",
    shortIntro: "Trasforma stringhe di testo in rappresentazione Base64 standard o URL-safe direttamente nel browser.",
    features: [
      "Codifica istantanea da testo a Base64",
      "Pieno supporto per caratteri internazionali UTF-8",
      "Opzione per formato standard o URL-Safe",
      "Copia immediata negli appunti con un clic"
    ],
    howToUseSteps: [
      "Scrivi o incolla il testo da codificare.",
      "La stringa Base64 viene generata automaticamente in tempo reale.",
      "Clicca su 'Copia' per utilizzare la stringa codificata."
    ]
  },
  "base64-decoder": {
    name: "Decodificatore Base64 Online",
    description: "Decodifica stringhe Base64 in testo in chiaro leggibile con pieno supporto per codifica UTF-8.",
    seoTitle: "Decodificatore Base64 Online Gratis - Convertire Base64 in Testo",
    metaDescription: "Decodifica stringhe Base64 in testo normale all'istante. Supporta formati standard e URL-safe con validazione immediata.",
    h1Heading: "Decodificatore Base64 Online",
    shortIntro: "Ripristina i tuoi dati codificati in Base64 nel testo originale in pochi millisecondi e in totale sicurezza.",
    features: [
      "Decodifica istantanea in tempo reale",
      "Rilevamento automatico di stringhe non valide",
      "Supporto per stringhe standard e URL-Safe",
      "100% privato nel tuo browser"
    ],
    howToUseSteps: [
      "Incolla la stringa Base64 nell'area di input.",
      "Il testo decodificato appare immediatamente nell'output.",
      "Copia il testo in chiaro con un clic."
    ]
  },
  "url-encoder-decoder": {
    name: "Codificatore e Decodificatore URL",
    description: "Codifica e decodifica parametri URL e stringhe di query secondo lo standard RFC 3986 (Percent-Encoding).",
    seoTitle: "Codificatore e Decodificatore URL Online - Percent Encoding",
    metaDescription: "Codifica e decodifica componenti URL e query string. Converti caratteri speciali in %XX o ripristina testo leggibile.",
    h1Heading: "Codificatore e Decodificatore URL",
    shortIntro: "Pulisci, sanitizza e formatta indirizzi web e parametri di query con la codifica percentuale standard.",
    features: [
      "Supporto per encodeURI e encodeURIComponent",
      "Conversione bidirezionale istantanea",
      "Gestione di caratteri speciali e accentati",
      "Scomposizione strutturata dei parametri di query"
    ],
    howToUseSteps: [
      "Inserisci l'URL o il testo nel campo superiore.",
      "Seleziona 'Codifica' o 'Decodifica'.",
      "Copia il risultato formattato per i tuoi link o API."
    ]
  },
  "md5-generator": {
    name: "Generatore di Hash MD5",
    description: "Calcola hash crittografici MD5 a 128 bit a partire da qualsiasi stringa con output in maiuscolo o minuscolo.",
    seoTitle: "Generatore di Hash MD5 Online Gratis - Calcolare Checksum MD5",
    metaDescription: "Genera hash MD5 a 32 caratteri all'istante. Calcola somme di controllo sicure per dati e password nel tuo browser.",
    h1Heading: "Generatore di Hash MD5 Online",
    shortIntro: "Genera impronte e somme di controllo MD5 a 32 caratteri esadecimali in modo immediato e privato.",
    features: [
      "Generazione istantanea di hash MD5 a 32 caratteri",
      "Output configurabile in maiuscolo o minuscolo",
      "Calcolo in tempo reale durante la digitazione",
      "Elaborazione 100% locale senza server esterni"
    ],
    howToUseSteps: [
      "Inserisci il testo nel campo di input.",
      "L'hash MD5 viene calcolato automaticamente.",
      "Clicca sul pulsante copia per prelevare l'hash."
    ]
  },
  "sha-generator": {
    name: "Generatore di Hash SHA (SHA-1, SHA-256, SHA-512)",
    description: "Genera hash crittografici sicuri SHA-1, SHA-256 e SHA-512 utilizzando la Web Crypto API nativa.",
    seoTitle: "Generatore di Hash SHA-256 e SHA-1 Online Gratis",
    metaDescription: "Calcola hash SHA-256, SHA-1 e SHA-512 all'istante con l'accelerazione crittografica nativa del browser.",
    h1Heading: "Generatore di Hash SHA-256 / SHA-1",
    shortIntro: "Crea firme crittografiche sicure e digest SHA ad alta affidabilità per la verifica dell'integrità dei dati.",
    features: [
      "Supporto per algoritmi SHA-1, SHA-256, SHA-384 e SHA-512",
      "Accelerazione nativa con Web Crypto API del browser",
      "Formati di output in esadecimale e Base64",
      "Nessun dato viene inviato a server esterni"
    ],
    howToUseSteps: [
      "Scrivi o incolla il testo da sottoporre ad hashing.",
      "Seleziona l'algoritmo SHA desiderato (es. SHA-256).",
      "Copia il digest esadecimale ottenuto."
    ]
  },
  "uuid-generator": {
    name: "Generatore di UUID / GUID v4",
    description: "Genera identificatori univoci universali (UUID / GUID) v4 crittograficamente sicuri singolarmente o in blocco.",
    seoTitle: "Generatore di UUID v4 Online Gratis - Creare GUID in Blocco",
    metaDescription: "Genera UUID e GUID versione 4 casuali e sicuri. Crea identificatori multipli con opzioni per trattini e lettere maiuscole.",
    h1Heading: "Generatore di UUID / GUID v4 Online",
    shortIntro: "Crea identificatori unici universali (UUID v4) ad alta entropia conformi a RFC 4122 per database e API.",
    features: [
      "Generazione in blocco fino a 500 UUID simultaneamente",
      "Opzioni per trattini, maiuscole e parentesi graffe",
      "Generazione crittografica sicura (crypto.getRandomValues)",
      "Download in formato testo o copia rapida negli appunti"
    ],
    howToUseSteps: [
      "Seleziona il numero di UUID da generare.",
      "Imposta le preferenze di formattazione.",
      "Clicca su 'Genera UUID' e copia la lista."
    ]
  },
  "color-converter": {
    name: "Convertitore di Colore (HEX, RGB, HSL, CMYK)",
    description: "Converti codici colore tra formati HEX, RGB, HSL, HSV e CMYK con selettore visuale e calcolo del contrasto.",
    seoTitle: "Convertitore di Colore Online Gratis - HEX in RGB, HSL, CMYK",
    metaDescription: "Converti valori di colore tra HEX, RGB, HSL e CMYK all'istante. Con selettore visivo e codice CSS pronto all'uso.",
    h1Heading: "Convertitore di Colore HEX, RGB e HSL",
    shortIntro: "Trasforma e sincronizza i codici colore tra tutti i formati web con anteprima visiva interattiva.",
    features: [
      "Conversione istantanea tra HEX, RGB, HSL, HSV e CMYK",
      "Selettore di colore visivo e interattivo",
      "Codice CSS pronto per essere copiato",
      "Verifica del contrasto e accessibilità WCAG"
    ],
    howToUseSteps: [
      "Inserisci un codice colore o usa il selettore visivo.",
      "Visualizza le equivalenze in tutti i modelli di colore.",
      "Copia la sintassi desiderata con un clic."
    ]
  },
  "github-zip-uploader": {
    name: "Uploader ZIP per GitHub",
    description: "Carica e invia archivi ZIP direttamente a repository e branch GitHub senza Git CLI da cellulare o PC.",
    seoTitle: "Uploader ZIP per GitHub Online Gratis - Caricare ZIP su Repository",
    metaDescription: "Carica file ZIP su GitHub direttamente dal tuo browser mobile o computer. Senza Git CLI, commit atomico unico e massima sicurezza.",
    h1Heading: "Uploader ZIP per GitHub Online",
    shortIntro: "Estrai e invia progetti ZIP direttamente a qualsiasi repository e branch GitHub dal tuo smartphone o computer.",
    features: [
      "100% nel browser senza caricare file o credenziali su server intermedi",
      "Ottimizzato per dispositivi mobili: carica archivi ZIP da Android o iOS",
      "Commit atomico unico tramite la Git Data API ufficiale di GitHub",
      "Esclusione automatica di file di sistema come .DS_Store e __MACOSX"
    ],
    howToUseSteps: [
      "Inserisci il tuo GitHub Personal Access Token (PAT).",
      "Specifica il repository e il branch di destinazione.",
      "Seleziona il file ZIP dal tuo dispositivo.",
      "Clicca su 'Esegui Commit e Push su GitHub'."
    ],
    benefits: [
      "Nessuna necessità di Git o comandi da terminale",
      "Sicurezza elevata con connessione diretta ad api.github.com",
      "Link immediati al commit e al repository aggiornato"
    ],
    useCases: [
      "Sviluppatori e studenti che gestiscono progetti da tablet o smartphone",
      "Caricamento immediato di template e codice sorgente in formato ZIP",
      "Lavoro su macchine senza privilegi di terminale o senza Git"
    ],
    faqs: [
      {
        question: "È sicuro caricare file ZIP su GitHub tramite questo strumento?",
        answer: "Sì, assolutamente. I dati rimangono nella memoria del browser e vengono inviati direttamente alle API di GitHub."
      },
      {
        question: "Quali permessi servono per il token GitHub?",
        answer: "Il permesso 'repo' per i repository privati o 'public_repo' per quelli pubblici."
      }
    ]
  }
};

// ==========================================
// INDONESIAN (ID) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_ID: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "Konverter HTML ke PDF",
    description: "Ubah kode HTML dan halaman web menjadi dokumen PDF berkualitas tinggi dengan dukungan CSS, margin, dan ukuran A4.",
    seoTitle: "Konverter HTML ke PDF Online Gratis - Ekspor ke PDF",
    metaDescription: "Konversi kode HTML dan CSS menjadi dokumen PDF siap cetak. Cepat, aman, dan dengan pratinjau langsung di browser.",
    h1Heading: "Konverter HTML ke PDF Online",
    shortIntro: "Render dan ekspor dokumen HTML dan CSS menjadi PDF beresolusi tinggi langsung di dalam browser Anda.",
    features: [
      "Dukungan format A4, Letter, dan ukuran khusus",
      "Dukungan penuh untuk gaya CSS dan tipografi",
      "Pratinjau langsung sebelum mengunduh",
      "100% diproses di browser tanpa unggah data ke server"
    ],
    howToUseSteps: [
      "Tempel kode HTML dan CSS ke dalam editor.",
      "Atur margin, orientasi halaman, dan ukuran kertas.",
      "Lihat pratinjau dan klik 'Unduh PDF'."
    ]
  },
  "json-formatter": {
    name: "Format & Rapikan JSON",
    description: "Format, rapikan, validasi, dan minifikasi kode JSON dengan penyorotan sintaks dan tampilan pohon interaktif.",
    seoTitle: "Format JSON Online Gratis - Rapikan & Validasi JSON",
    metaDescription: "Format dan rapikan data JSON berantakan secara instan. Perbaiki kesalahan sintaks, ciutkan simpul, dan salin kode bersih.",
    h1Heading: "Format dan Rapikan JSON Online",
    shortIntro: "Strukturkan data JSON yang kompleks dengan indentasi yang dapat disesuaikan dan validasi sintaks seketika.",
    features: [
      "Pilihan indentasi (2 spasi, 4 spasi, atau tab)",
      "Tampilan pohon interaktif dengan simpul yang dapat dilipat",
      "Minifikasi satu klik untuk keperluan produksi",
      "Deteksi dan penyorotan kesalahan sintaks secara langsung"
    ],
    howToUseSteps: [
      "Tempel teks JSON mentah ke panel input.",
      "Pilih gaya indentasi dan klik 'Format'.",
      "Jelajahi struktur data atau salin JSON yang telah rapi."
    ]
  },
  "json-validator": {
    name: "Validator JSON & Linter",
    description: "Validasi kepatuhan sintaks JSON sesuai standar RFC 8259, mendeteksi koma berlebih dan kurung kurawal yang hilang.",
    seoTitle: "Validator JSON Online - Cek Sintaks & Kesalahan JSON",
    metaDescription: "Validasi sintaks JSON Anda secara online seketika. Temukan kesalahan sintaks dengan lokasi baris dan kolom yang akurat.",
    h1Heading: "Validator JSON Online Gratis",
    shortIntro: "Periksa keabsahan struktur JSON apa pun dengan diagnosis kesalahan yang sangat presisi di browser Anda.",
    features: [
      "Validasi instan sesuai standar RFC 8259",
      "Penunjuk lokasi baris dan kolom kesalahan yang tepat",
      "Mendukung file JSON berukuran besar",
      "Privasi penuh tanpa pengiriman data ke internet"
    ],
    howToUseSteps: [
      "Tempel kode JSON ke area validasi.",
      "Periksa status validasi (Valid / Tidak Valid) secara langsung.",
      "Perbaiki kesalahan pada baris yang ditunjukkan."
    ]
  },
  "html-formatter": {
    name: "Format & Minifikasi HTML",
    description: "Rapikan dan perkecil kode HTML dengan mengatur indentasi tag atau menghapus spasi yang tidak perlu.",
    seoTitle: "Format HTML Online - Rapikan & Minifikasi HTML",
    metaDescription: "Format dan optimalkan kode HTML Anda. Rapikan indentasi atau kompres kode untuk mempercepat waktu muat situs.",
    h1Heading: "Format & Minifikasi HTML",
    shortIntro: "Susun markup HTML Anda agar mudah dibaca atau kompres untuk performa website yang maksimal.",
    features: [
      "Indentasi otomatis untuk tag bersarang",
      "Minifikasi efektif untuk mengurangi ukuran file",
      "Mempertahankan blok script dan style",
      "Salin hasil instan dengan satu klik"
    ],
    howToUseSteps: [
      "Masukkan kode HTML ke dalam editor.",
      "Pilih 'Rapikan' untuk format atau 'Minifikasi' untuk kompres.",
      "Salin kode yang telah dioptimalkan."
    ]
  },
  "js-minifier": {
    name: "Minifikasi JavaScript",
    description: "Kompres dan perkecil ukuran kode JavaScript dengan menghapus komentar dan spasi berlebih untuk pemuatan kilat.",
    seoTitle: "Minifikasi JS Online Gratis - Kompres Kode JavaScript",
    metaDescription: "Minifikasi kode JavaScript Anda secara instan. Kurangi ukuran skrip untuk kecepatan memuat website yang maksimal.",
    h1Heading: "Minifikasi JavaScript Online",
    shortIntro: "Kurangi ukuran file JavaScript langsung di browser Anda untuk meningkatkan kecepatan aplikasi web Anda.",
    features: [
      "Penghapusan komentar dan spasi yang tidak perlu",
      "Perhitungan persentase kompresi dan penghematan byte",
      "Mode perapian kode untuk memudahkan pembacaan",
      "Pemrosesan 100% aman di sisi klien"
    ],
    howToUseSteps: [
      "Tempel kode JavaScript ke panel input.",
      "Klik 'Minifikasi' untuk memproses.",
      "Salin skrip yang telah dikompresi."
    ]
  },
  "base64-encoder": {
    name: "Encoder Base64 Online",
    description: "Enkripsi dan ubah teks biasa serta string UTF-8 menjadi format Base64 dengan cepat dan aman.",
    seoTitle: "Encoder Base64 Online Gratis - Ubah Teks ke Base64",
    metaDescription: "Ubah teks atau string apa pun ke format Base64 secara instan. Mendukung karakter khusus UTF-8 dan format URL-safe.",
    h1Heading: "Encoder Base64 Online",
    shortIntro: "Ubah string teks menjadi representasi Base64 standar atau URL-safe langsung di browser Anda.",
    features: [
      "Pengkodean teks ke Base64 secara langsung",
      "Dukungan penuh untuk karakter internasional UTF-8",
      "Pilihan format Base64 standar atau URL-Safe",
      "Salin cepat ke papan klip dengan satu klik"
    ],
    howToUseSteps: [
      "Ketik atau tempel teks pada kotak input.",
      "Hasil Base64 langsung dibuat seketika.",
      "Klik 'Salin' untuk menggunakan hasil pengkodean."
    ]
  },
  "base64-decoder": {
    name: "Decoder Base64 Online",
    description: "Dekode string Base64 kembali menjadi teks yang dapat dibaca dengan dukungan penuh untuk UTF-8.",
    seoTitle: "Decoder Base64 Online Gratis - Ubah Base64 ke Teks",
    metaDescription: "Dekode string Base64 kembali ke teks biasa secara instan dengan dukungan karakter UTF-8 dan privasi terjamin.",
    h1Heading: "Decoder Base64 Online",
    shortIntro: "Kembalikan data terenkripsi Base64 menjadi teks aslinya dalam hitungan milidetik secara aman dan privat.",
    features: [
      "Dekode instan secara real-time",
      "Deteksi otomatis string Base64 yang tidak valid",
      "Mendukung string standar maupun URL-Safe",
      "100% privat dan aman di browser Anda"
    ],
    howToUseSteps: [
      "Tempel string Base64 pada area teks.",
      "Teks yang didekode akan langsung muncul pada hasil.",
      "Salin teks asli dengan satu klik."
    ]
  },
  "url-encoder-decoder": {
    name: "Encoder & Decoder URL",
    description: "Kodekan dan dekodekan URL serta parameter query sesuai standar RFC 3986 (Percent-Encoding).",
    seoTitle: "Encoder & Decoder URL Online - Alat Percent Encoding",
    metaDescription: "Kodekan dan dekodekan URL serta parameter query. Ubah karakter khusus menjadi %XX atau kembalikan ke teks biasa.",
    h1Heading: "Encoder & Decoder URL",
    shortIntro: "Bersihkan dan format URL serta parameter query web dengan pengkodean persen standar yang akurat.",
    features: [
      "Mendukung fungsi encodeURI dan encodeURIComponent",
      "Konversi dua arah secara seketika",
      "Penanganan karakter khusus dan tanda baca",
      "Pemisahan parameter URL yang terstruktur"
    ],
    howToUseSteps: [
      "Masukkan URL atau teks pada kolom atas.",
      "Pilih 'Encode' atau 'Decode'.",
      "Salin hasil untuk tautan atau panggilan API Anda."
    ]
  },
  "md5-generator": {
    name: "Generator Hash MD5",
    description: "Buat hash kriptografi MD5 128-bit dari teks apa pun dengan opsi huruf besar atau kecil.",
    seoTitle: "Generator Hash MD5 Online Gratis - Buat Checksum MD5",
    metaDescription: "Hasilkan hash MD5 32 karakter secara instan. Hitung checksum kriptografi untuk validasi data di browser Anda.",
    h1Heading: "Generator Hash MD5 Online",
    shortIntro: "Buat checksum dan sidik jari MD5 32 karakter heksadesimal secara instan dan privat di browser Anda.",
    features: [
      "Pembuatan hash MD5 32 karakter seketika",
      "Pilihan output huruf besar atau huruf kecil",
      "Penghitungan dinamis saat Anda mengetik",
      "Pemrosesan 100% lokal tanpa koneksi ke server luar"
    ],
    howToUseSteps: [
      "Ketik teks pada bidang input.",
      "Hash MD5 akan dihitung secara otomatis.",
      "Klik tombol salin untuk mengambil nilai hash."
    ]
  },
  "sha-generator": {
    name: "Generator Hash SHA (SHA-1, SHA-256, SHA-512)",
    description: "Hasilkan hash kriptografi SHA-1, SHA-256, dan SHA-512 yang aman menggunakan Web Crypto API bawaan browser.",
    seoTitle: "Generator Hash SHA-256 & SHA-1 Online Gratis",
    metaDescription: "Hitung hash SHA-256, SHA-1, dan SHA-512 seketika dengan akselerasi kriptografi asli browser Anda.",
    h1Heading: "Generator Hash SHA-256 / SHA-1",
    shortIntro: "Buat tanda tangan kriptografi dan digest SHA berkeamanan tinggi untuk memverifikasi integritas data.",
    features: [
      "Mendukung standar SHA-1, SHA-256, SHA-384, dan SHA-512",
      "Akselerasi cepat dengan Web Crypto API browser",
      "Format output heksadesimal dan Base64",
      "Tidak ada data yang dikirim ke server luar"
    ],
    howToUseSteps: [
      "Ketik atau tempel teks yang ingin di-hash.",
      "Pilih algoritma SHA yang diinginkan (misalnya SHA-256).",
      "Salin hasil digest heksadesimal."
    ]
  },
  "uuid-generator": {
    name: "Generator UUID / GUID v4",
    description: "Buat identifier unik universal (UUID / GUID) v4 yang aman secara kriptografi satuan atau dalam jumlah banyak.",
    seoTitle: "Generator UUID v4 Online Gratis - Buat GUID Massal",
    metaDescription: "Hasilkan UUID dan GUID versi 4 acak dan aman. Buat banyak identifier unik sekaligus dengan opsi tanda hubung dan huruf besar.",
    h1Heading: "Generator UUID / GUID v4 Online",
    shortIntro: "Hasilkan identifier unik universal (UUID v4) berentropi tinggi sesuai standar RFC 4122 untuk database dan API.",
    features: [
      "Pembuatan massal hingga 500 UUID sekaligus",
      "Pilihan dengan tanda hubung, tanpa tanda hubung, dan huruf besar",
      "Nilai acak kriptografi aman (crypto.getRandomValues)",
      "Unduh sebagai file teks atau salin instan"
    ],
    howToUseSteps: [
      "Tentukan jumlah UUID yang ingin dibuat.",
      "Atur opsi format (huruf besar/kecil, tanda hubung).",
      "Klik 'Buat UUID' dan salin daftar hasilnya."
    ]
  },
  "color-converter": {
    name: "Konverter Warna (HEX, RGB, HSL, CMYK)",
    description: "Konversi kode warna antara HEX, RGB, HSL, HSV, dan CMYK dengan pemilih warna visual dan kalkulator kontras.",
    seoTitle: "Konverter Warna Online Gratis - HEX ke RGB, HSL, CMYK",
    metaDescription: "Konversi nilai warna antara HEX, RGB, HSL, dan CMYK seketika. Dilengkapi pemilih warna interaktif dan kode CSS siap pakai.",
    h1Heading: "Konverter Warna HEX, RGB, dan HSL",
    shortIntro: "Ubah dan sesuaikan nilai warna ke berbagai format desain web dengan pratinjau interaktif.",
    features: [
      "Konversi dua arah instan antara HEX, RGB, HSL, HSV, dan CMYK",
      "Pemilih warna visual yang interaktif",
      "Sintaks kode CSS siap salin",
      "Pemeriksaan kontras teks dan aksesibilitas WCAG"
    ],
    howToUseSteps: [
      "Masukkan kode warna atau gunakan pemilih warna visual.",
      "Lihat nilai hasil konversi pada semua format warna.",
      "Salin format yang Anda butuhkan dengan satu klik."
    ]
  },
  "github-zip-uploader": {
    name: "Pengunggah ZIP ke GitHub",
    description: "Unggah dan commit file ZIP langsung ke repositori GitHub tanpa Git CLI dari ponsel atau desktop.",
    seoTitle: "Pengunggah ZIP ke GitHub Online Gratis - Unggah File ZIP ke Repositori",
    metaDescription: "Unggah arsip ZIP ke GitHub langsung dari browser ponsel atau PC Anda. Tanpa Git CLI, commit atomik cepat, dan 100% aman.",
    h1Heading: "Pengunggah ZIP ke GitHub Online",
    shortIntro: "Ekstrak dan commit proyek arsip ZIP langsung ke repositori dan branch GitHub mana pun dari browser Anda.",
    features: [
      "100% sisi klien di browser tanpa menyimpan file atau token di server perantara",
      "Mendukung smartphone: unggah proyek utuh dari file manager Android atau iOS",
      "Commit atomik tunggal melalui API resmi Git Data GitHub",
      "Pembersihan otomatis file sampah sistem seperti .DS_Store dan __MACOSX"
    ],
    howToUseSteps: [
      "Masukkan Personal Access Token (PAT) GitHub Anda.",
      "Tentukan repositori tujuan dan nama branch.",
      "Pilih file ZIP proyek dari perangkat Anda.",
      "Klik 'Commit & Unggah ke GitHub' untuk menyelesaikan proses."
    ],
    benefits: [
      "Tidak perlu instalasi Git maupun perintah command line",
      "Privasi penuh dengan koneksi langsung ke api.github.com",
      "Tautan langsung ke commit baru dan cabang repositori"
    ],
    useCases: [
      "Developer dan pelajar yang membuat kode dari ponsel atau tablet",
      "Mengunggah template web atau starter pack ZIP dengan cepat",
      "Bekerja pada perangkat sekolah atau kantor tanpa akses Git CLI"
    ],
    faqs: [
      {
        question: "Apakah aman mengunggah file ZIP menggunakan alat ini?",
        answer: "Ya, 100% aman. Data dan token hanya ada di memori browser dan langsung dikirim ke api.github.com."
      },
      {
        question: "Izin token apa yang dibutuhkan?",
        answer: "Izin 'repo' untuk repositori pribadi atau 'public_repo' untuk repositori publik."
      }
    ]
  }
};

// ==========================================
// RUSSIAN (RU) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_RU: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "Конвертер HTML в PDF",
    description: "Преобразуйте HTML-код и веб-страницы в аккуратные PDF-документы с поддержкой CSS-стилей, отступов и формата A4.",
    seoTitle: "Конвертер HTML в PDF Онлайн Бесплатно - Экспорт в PDF",
    metaDescription: "Конвертируйте HTML и CSS в готовые к печати PDF файлы. Быстро, безопасно и с предпросмотром в реальном времени.",
    h1Heading: "Конвертер HTML в PDF Онлайн",
    shortIntro: "Рендерите и экспортируйте HTML и CSS в PDF документы высокой четкости прямо в вашем браузере.",
    features: [
      "Поддержка форматов A4, Letter и пользовательских размеров",
      "Полная поддержка CSS-стилей и адаптивной верстки",
      "Предварительный просмотр перед скачиванием",
      "100% обработка в браузере без загрузки на сервер"
    ],
    howToUseSteps: [
      "Вставьте ваш HTML и CSS код в редактор.",
      "Настройте отступы, ориентацию и размер страницы.",
      "Проверьте предпросмотр и нажмите 'Скачать PDF'."
    ]
  },
  "json-formatter": {
    name: "Форматирование и Валидация JSON",
    description: "Форматируйте, украшайте, проверяйте и сжимайте JSON код с подсветкой синтаксиса и интерактивным деревом структуры.",
    seoTitle: "Форматирование JSON Онлайн Бесплатно - Валидация JSON",
    metaDescription: "Форматируйте и валидируйте JSON код мгновенно. Исправляйте ошибки синтаксиса, сворачивайте узлы и копируйте чистый код.",
    h1Heading: "Форматирование и Валидация JSON Онлайн",
    shortIntro: "Структурируйте сложные JSON данные с настраиваемыми отступами, интерактивным деревом и мгновенной проверкой ошибок.",
    features: [
      "Настраиваемые отступы (2 пробела, 4 пробела или табуляция)",
      "Интерактивное дерево с возможностью сворачивания узлов",
      "Минификация в один клик для продакшена",
      "Мгновенное обнаружение и подсветка синтаксических ошибок"
    ],
    howToUseSteps: [
      "Вставьте исходный JSON в поле ввода.",
      "Выберите отступ и нажмите 'Форматировать'.",
      "Просматривайте дерево или скопируйте готовый JSON."
    ]
  },
  "json-validator": {
    name: "Валидатор JSON и Линтер",
    description: "Проверяйте синтаксис JSON по стандарту RFC 8259, находя лишние запятые, пропущенные скобки и неверные типы данных.",
    seoTitle: "Валидатор JSON Онлайн - Проверка Синтаксиса и Ошибок",
    metaDescription: "Проверьте валидность вашего JSON онлайн. Точное указание номера строки и столбца с ошибкой.",
    h1Heading: "Валидатор JSON Онлайн Бесплатно",
    shortIntro: "Проверьте корректность любой JSON структуры с точным определением места ошибки прямо в браузере.",
    features: [
      "Мгновенная проверка по стандарту RFC 8259",
      "Точное указание номера строки и столбца с ошибкой",
      "Поддержка больших объемов данных JSON",
      "Полная конфиденциальность без передачи данных в сеть"
    ],
    howToUseSteps: [
      "Вставьте JSON код в поле валидации.",
      "Мгновенно увидите статус (Валиден / Не валиден).",
      "Исправьте ошибки в указанной строке."
    ]
  },
  "html-formatter": {
    name: "Форматирование и Минификация HTML",
    description: "Форматируйте и сжимайте HTML-код, выравнивая вложенность тегов или удаляя лишние пробелы для ускорения страниц.",
    seoTitle: "Форматирование HTML Онлайн - Форматировать и Сжать HTML",
    metaDescription: "Форматируйте и оптимизируйте HTML-код. Красивые отступы или минификация для ускорения загрузки сайта.",
    h1Heading: "Форматирование и Минификация HTML",
    shortIntro: "Организуйте разметку HTML в читаемый вид или сожмите код для максимальной производительности сайта.",
    features: [
      "Автоматическая расстановка отступов для вложенных тегов",
      "Минификация для уменьшения размера файлов",
      "Сохранение блоков скриптов и стилей",
      "Быстрое копирование результата в один клик"
    ],
    howToUseSteps: [
      "Вставьте ваш HTML-код в редактор.",
      "Выберите 'Форматировать' или 'Минифицировать'.",
      "Скопируйте очищенный код."
    ]
  },
  "js-minifier": {
    name: "Минификатор JavaScript",
    description: "Сжимайте и минифицируйте код JavaScript, удаляя комментарии и пробелы для максимальной скорости загрузки.",
    seoTitle: "Минификатор JS Онлайн Бесплатно - Сжатие JavaScript Кода",
    metaDescription: "Минифицируйте JavaScript код мгновенно. Уменьшите размер скриптов для ускорения загрузки сайта.",
    h1Heading: "Минификатор JavaScript Онлайн",
    shortIntro: "Уменьшите вес JS-файлов прямо в браузере для повышения скорости работы ваших веб-приложений.",
    features: [
      "Удаление комментариев и лишних пробелов",
      "Расчет процента сжатия и экономии в байтах",
      "Режим форматирования для удобного чтения",
      "Безопасная обработка 100% на стороне клиента"
    ],
    howToUseSteps: [
      "Вставьте код JavaScript в поле ввода.",
      "Нажмите 'Минифицировать' для обработки.",
      "Скопируйте сжатый скрипт."
    ]
  },
  "base64-encoder": {
    name: "Кодировщик Base64 Онлайн",
    description: "Кодируйте обычный текст и строки UTF-8 в формат Base64 быстро, безопасно и без ограничений.",
    seoTitle: "Кодировщик Base64 Онлайн Бесплатно - Текст в Base64",
    metaDescription: "Преобразуйте текст в формат Base64 мгновенно. Поддержка кириллицы UTF-8, спецсимволов и URL-safe формата.",
    h1Heading: "Кодировщик Base64 Онлайн",
    shortIntro: "Преобразуйте текстовые строки в стандартный или URL-safe формат Base64 прямо в браузере.",
    features: [
      "Мгновенное кодирование текста в Base64",
      "Полная поддержка русских символов и UTF-8",
      "Поддержка стандартного и URL-Safe форматов",
      "Копирование в буфер обмена в один клик"
    ],
    howToUseSteps: [
      "Введите или вставьте текст в поле ввода.",
      "Результат в Base64 сгенерируется мгновенно.",
      "Нажмите 'Копировать' для использования строки."
    ]
  },
  "base64-decoder": {
    name: "Декодировщик Base64 Онлайн",
    description: "Декодируйте строки Base64 обратно в читаемый текст с полной поддержкой кириллицы и кодировки UTF-8.",
    seoTitle: "Декодировщик Base64 Онлайн Бесплатно - Base64 в Текст",
    metaDescription: "Декодируйте Base64 строки в обычный текст мгновенно. Поддержка стандартного и URL-safe формата с валидацией.",
    h1Heading: "Декодировщик Base64 Онлайн",
    shortIntro: "Восстановите закодированные в Base64 данные в исходный текст за миллисекунды безопасно и конфиденциально.",
    features: [
      "Мгновенное декодирование в реальном времени",
      "Автоматическое обнаружение некорректных строк",
      "Поддержка стандартного и URL-Safe Base64",
      "100% приватность в вашем браузере"
    ],
    howToUseSteps: [
      "Вставьте строку Base64 в текстовое поле.",
      "Декодированный текст сразу появится в блоке результата.",
      "Скопируйте исходный текст в один клик."
    ]
  },
  "url-encoder-decoder": {
    name: "Кодировщик и Декодировщик URL",
    description: "Кодируйте и декодируйте параметры URL и строки запросов по стандарту RFC 3986 (Percent-Encoding).",
    seoTitle: "Кодировщик и Декодировщик URL Онлайн - Percent Encoding",
    metaDescription: "Кодируйте и декодируйте URL и параметры запросов. Преобразуйте спецсимволы в %XX или обратно в читаемый текст.",
    h1Heading: "Кодировщик и Декодировщик URL",
    shortIntro: "Очищайте и форматируйте веб-адреса и параметры запросов с помощью стандартного процентного кодирования.",
    features: [
      "Поддержка encodeURI и encodeURIComponent",
      "Мгновенное двустороннее преобразование",
      "Обработка кириллицы и специальных символов",
      "Структурированный разбор параметров запроса"
    ],
    howToUseSteps: [
      "Введите URL или текст в верхнее поле.",
      "Выберите 'Кодировать' или 'Декодировать'.",
      "Скопируйте готовый результат для ваших ссылок или API."
    ]
  },
  "md5-generator": {
    name: "Генератор Хешей MD5",
    description: "Вычисляйте 128-битные криптографические хеши MD5 для любого текста с выбором заглавных или строчных букв.",
    seoTitle: "Генератор Хешей MD5 Онлайн Бесплатно - Создать Хеш MD5",
    metaDescription: "Сгенерируйте 32-значный MD5 хеш мгновенно. Расчет контрольных сумм для проверки целостности данных в браузере.",
    h1Heading: "Генератор Хешей MD5 Онлайн",
    shortIntro: "Создавайте 32-значные шестнадцатеричные хеши MD5 мгновенно и без отправки данных на сервер.",
    features: [
      "Мгновенная генерация 32-значного MD5 хеша",
      "Выбор регистра: заглавные или строчные буквы",
      "Расчет в реальном времени при вводе текста",
      "100% локальная и безопасная обработка"
    ],
    howToUseSteps: [
      "Введите текст в поле ввода.",
      "MD5 хеш сгенерируется автоматически.",
      "Нажмите кнопку копирования, чтобы сохранить результат."
    ]
  },
  "sha-generator": {
    name: "Генератор Хешей SHA (SHA-1, SHA-256, SHA-512)",
    description: "Генерируйте криптографические хеши SHA-1, SHA-256 и SHA-512 с использованием нативного браузерного Web Crypto API.",
    seoTitle: "Генератор Хешей SHA-256 и SHA-1 Онлайн Бесплатно",
    metaDescription: "Вычисляйте криптографические хеши SHA-256, SHA-1 и SHA-512 мгновенно с аппаратным ускорением браузера.",
    h1Heading: "Генератор Хешей SHA-256 / SHA-1",
    shortIntro: "Создавайте защищенные цифровые подписи и дайджесты SHA для надежной проверки целостности информации.",
    features: [
      "Поддержка алгоритмов SHA-1, SHA-256, SHA-384 и SHA-512",
      "Высокая скорость благодаря Web Crypto API",
      "Шестнадцатеричный и Base64 форматы вывода",
      "Никаких сетевых запросов и отправки данных"
    ],
    howToUseSteps: [
      "Введите или вставьте исходный текст.",
      "Выберите нужный алгоритм SHA (например, SHA-256).",
      "Скопируйте полученный шестнадцатеричный дайджест."
    ]
  },
  "uuid-generator": {
    name: "Генератор UUID / GUID v4",
    description: "Генерируйте криптографически стойкие уникальные идентификаторы (UUID / GUID) v4 поштучно или массово.",
    seoTitle: "Генератор UUID v4 Онлайн Бесплатно - Создать GUID Массово",
    metaDescription: "Создавайте случайные и безопасные UUID и GUID v4. Массовая генерация с настройкой дефисов и регистра.",
    h1Heading: "Генератор UUID / GUID v4 Онлайн",
    shortIntro: "Генерируйте универсальные уникальные идентификаторы (UUID v4) по стандарту RFC 4122 для баз данных и API.",
    features: [
      "Массовая генерация до 500 UUID одновременно",
      "Настройка дефисов, заглавных букв и фигурных скобок",
      "Криптографически стойкая случайность (crypto.getRandomValues)",
      "Скачивание в виде текстового файла или быстрое копирование"
    ],
    howToUseSteps: [
      "Укажите количество идентификаторов для генерации.",
      "Настройте параметры форматирования.",
      "Нажмите 'Сгенерировать UUID' и скопируйте список."
    ]
  },
  "color-converter": {
    name: "Конвертер Цветов (HEX, RGB, HSL, CMYK)",
    description: "Конвертируйте цветовые коды между HEX, RGB, HSL, HSV и CMYK с визуальной палитрой и расчетом контрастности.",
    seoTitle: "Конвертер Цветов Онлайн Бесплатно - HEX в RGB, HSL, CMYK",
    metaDescription: "Переводите цвета между HEX, RGB, HSL и CMYK мгновенно. Интерактивная палитра и готовый CSS-код.",
    h1Heading: "Конвертер Цветов HEX, RGB и HSL",
    shortIntro: "Преобразуйте и синхронизируйте цветовые коды во всех популярных форматах веб-дизайна с визуальным предпросмотром.",
    features: [
      "Мгновенная конвертация между HEX, RGB, HSL, HSV и CMYK",
      "Интерактивная визуальная палитра цветов",
      "Готовый CSS код для быстрой вставки в стили",
      "Проверка контрастности и доступности WCAG"
    ],
    howToUseSteps: [
      "Введите цветовой код или выберите оттенок на палитре.",
      "Ознакомьтесь с пересчитанными значениями во всех форматах.",
      "Скопируйте нужный формат в один клик."
    ]
  },
  "github-zip-uploader": {
    name: "Загрузчик ZIP на GitHub",
    description: "Загружайте и коммитьте ZIP-архивы напрямую в репозитории GitHub без консольного Git с телефона или ПК.",
    seoTitle: "Загрузчик ZIP на GitHub Онлайн Бесплатно - Коммит ZIP-архивов в репозиторий",
    metaDescription: "Загружайте ZIP-проекты на GitHub прямо из браузера на телефоне или ПК. Без установки Git CLI, один чистый коммит и полная конфиденциальность.",
    h1Heading: "Загрузчик ZIP на GitHub Онлайн",
    shortIntro: "Распаковывайте и коммитьте ZIP-архивы напрямую в любой репозиторий и ветку GitHub прямо в вашем браузере.",
    features: [
      "100% в браузере без передачи токенов или файлов на сторонние серверы",
      "Удобно для смартфонов: загрузка проектов из файлового менеджера Android или iOS",
      "Один атомарный коммит через официальный GitHub Git Data API",
      "Автоматическая фильтрация мусорных файлов (.DS_Store, __MACOSX, .git)"
    ],
    howToUseSteps: [
      "Укажите персональный токен доступа GitHub (PAT).",
      "Введите имя репозитория и целевую ветку.",
      "Выберите ZIP-архив на вашем устройстве.",
      "Нажмите 'Закоммитить и Отправить на GitHub'."
    ],
    benefits: [
      "Не требуется установка Git или работа в терминале",
      "Полная безопасность благодаря прямому обмену с api.github.com",
      "Мгновенная ссылка на созданный коммит и репозиторий"
    ],
    useCases: [
      "Разработчики и студенты, работающие с мобильных устройств",
      "Быстрая публикация скачанных шаблонов и ZIP-исходников на GitHub",
      "Работа на Chromebooks и ПК с ограничениями на установку ПО"
    ],
    faqs: [
      {
        question: "Безопасно ли использовать данный инструмент для коммита на GitHub?",
        answer: "Да, на 100%. Все файлы распаковываются локально в памяти браузера и отправляются напрямую на api.github.com."
      },
      {
        question: "Какие права требуются для токена?",
        answer: "Право 'repo' для приватных репозиториев или 'public_repo' для публичных."
      }
    ]
  }
};

// ==========================================
// JAPANESE (JA) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_JA: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "HTML PDF 変換ツール",
    description: "HTMLコードやWebページをCSSスタイル、余白、A4サイズに対応した高品質なPDFドキュメントに変換します。",
    seoTitle: "HTML PDF 変換 無料オンライン - WebページをPDF出力",
    metaDescription: "HTMLやCSSコードを印刷対応のPDFファイルに瞬時に変換。ブラウザ内で安全に動作しリアルタイムプレビュー可能。",
    h1Heading: "HTML PDF 変換 オンライン",
    shortIntro: "ブラウザ内で直接、HTMLやCSSを高精度なPDFドキュメントとしてレンダリングおよびエクスポートします。",
    features: [
      "A4、レターサイズおよびカスタム寸法に対応",
      "CSSスタイルおよびレスポンシブ配置の完全サポート",
      "ダウンロード前のリアルタイムプレビュー表示",
      "サーバー送信なしでブラウザ内100%安全処理"
    ],
    howToUseSteps: [
      "HTMLとCSSコードをエディタに貼り付けます。",
      "余白、向き（縦/横）、用紙サイズを調整します。",
      "プレビューを確認して「PDFをダウンロード」をクリックします。"
    ]
  },
  "json-formatter": {
    name: "JSON 整形 & バリデータ",
    description: "JSONコードのインデント整形、検証、縮小（Minify）を構文ハイライトとインタラクティブなツリー表示で実行します。",
    seoTitle: "JSON 整形ツール 無料オンライン - JSON 整形 & エラー検証",
    metaDescription: "乱雑なJSONコードを瞬時に整形・検証。構文エラーの検出、ツリー展開・折りたたみ、整形コードのコピーに対応。",
    h1Heading: "JSON 整形 & エラー検証ツール",
    shortIntro: "複雑なJSONデータを好みのインデントで構造化し、ツリービューと構文チェックで素早く整理します。",
    features: [
      "インデント設定（2スペース、4スペース、タブ）",
      "折りたたみ可能なインタラクティブツリー表示",
      "本番環境向けのワンクリックMinify（圧縮）",
      "リアルタイムの構文エラー検出とハイライト"
    ],
    howToUseSteps: [
      "未整形のJSONを入力パネルに貼り付けます。",
      "インデント幅を選択し「整形」をクリックします。",
      "ツリー構造を確認するか、整形済みJSONをコピーします。"
    ]
  },
  "json-validator": {
    name: "JSON バリデータ & リンター",
    description: "RFC 8259標準に準拠してJSON構文を検証し、末尾の余分なカンマや括弧の不一致を正確に検出します。",
    seoTitle: "JSON バリデータ オンライン - 構文チェックとエラー検出",
    metaDescription: "JSONの構文エラーをオンラインで瞬時に検証。行番号と列番号でエラー箇所をピンポイント特定します。",
    h1Heading: "無料 JSON バリデータ オンライン",
    shortIntro: "ブラウザ上でJSONの整合性を厳密に検査し、エラー位置を正確に特定します。",
    features: [
      "RFC 8259規格に準拠した即時検証",
      "エラー箇所の行・列番号をピンポイント表示",
      "大容量JSONファイルの高速解析",
      "外部サーバーへデータを送信しない完全なプライバシー"
    ],
    howToUseSteps: [
      "検証エリアにJSONコードを貼り付けます。",
      "リアルタイムのステータス（有効 / 無効）を確認します。",
      "指摘された行のエラーを修正します。"
    ]
  },
  "html-formatter": {
    name: "HTML 整形 & 圧縮ツール",
    description: "HTMLタグのインデントを美しく整えるか、不要な空白や改行を削除してファイルサイズを最小化します。",
    seoTitle: "HTML 整形ツール オンライン - HTML 整形 & Minify",
    metaDescription: "HTMLコードを整形・最適化。階層インデントの整形や、Web表示速度向上のためのMinify圧縮に対応。",
    h1Heading: "HTML 整形 & Minify 圧縮",
    shortIntro: "HTMLマークアップを美しく読みやすい階層構造に整理、またはWeb高速化のために圧縮します。",
    features: [
      "ネストされたタグの自動インデント整形",
      "ファイルサイズを削減するMinify圧縮",
      "ScriptやStyleブロックの正確な保持",
      "ワンクリックでの高速クリップボードコピー"
    ],
    howToUseSteps: [
      "HTMLコードをエディタに入力します。",
      "「整形」または「Minify」を選択します。",
      "最適化されたコードをコピーします。"
    ]
  },
  "js-minifier": {
    name: "JavaScript Minifier (圧縮ツール)",
    description: "コメントや余分な空白を削除してJavaScriptコードを圧縮し、Webページの読み込み速度を向上させます。",
    seoTitle: "JavaScript Minifier 無料オンライン - JS コード圧縮",
    metaDescription: "JavaScriptコードを瞬時に圧縮・Minify。コメントや空白を削除してスクリプトのファイルサイズを削減します。",
    h1Heading: "JavaScript Minifier オンライン",
    shortIntro: "ブラウザ上でJSファイルの容量を削減し、Webアプリケーションの読み込み速度を最適化します。",
    features: [
      "不要なコメントや空白の完全削除",
      "圧縮率および削減バイト数の自動計算",
      "可読性を回復するコード整形モード",
      "クライアントサイド100%の安全な処理"
    ],
    howToUseSteps: [
      "入力欄にJavaScriptコードを貼り付けます。",
      "「Minify」をクリックして圧縮を実行します。",
      "最適化されたコードをコピーして利用します。"
    ]
  },
  "base64-encoder": {
    name: "Base64 エンコーダー オンライン",
    description: "テキストやUTF-8文字列を標準またはURL-Safe形式のBase64文字列に素早く安全に変換します。",
    seoTitle: "Base64 エンコーダー 無料オンライン - テキストをBase64変換",
    metaDescription: "日本語テキストや文字列をBase64に瞬時に変換。UTF-8、特殊文字、URL-Safe形式を完全サポート。",
    h1Heading: "Base64 エンコーダー オンライン",
    shortIntro: "ブラウザ内でテキスト文字列を標準Base64またはURLセーフ形式に高速変換します。",
    features: [
      "テキストからBase64へのリアルタイム即時エンコード",
      "日本語を含むUTF-8国際文字の完全サポート",
      "標準形式およびURL-Safe形式の選択",
      "ワンクリックでクリップボードへコピー"
    ],
    howToUseSteps: [
      "入力ボックスに変換したいテキストを入力します。",
      "Base64文字列がリアルタイムに生成されます。",
      "「コピー」をクリックして結果を利用します。"
    ]
  },
  "base64-decoder": {
    name: "Base64 デコーダー オンライン",
    description: "Base64エンコードされた文字列を元のテキストにデコードし、UTF-8文字を正しく復元します。",
    seoTitle: "Base64 デコーダー 無料オンライン - Base64をテキスト復元",
    metaDescription: "Base64文字列を元のプレーンテキストに瞬時にデコード。UTF-8日本語対応、URL-Safe対応。",
    h1Heading: "Base64 デコーダー オンライン",
    shortIntro: "Base64データを数ミリ秒で安全かつプライベートに元のテキストへ復元します。",
    features: [
      "リアルタイムの即時デコード処理",
      "不正なBase64文字列の自動エラー検出",
      "標準およびURL-Safe形式の両方に対応",
      "ブラウザ完結の安心セキュリティ"
    ],
    howToUseSteps: [
      "Base64文字列をテキストエリアに貼り付けます。",
      "デコードされたテキストが即座に表示されます。",
      "復元されたプレーンテキストをコピーします。"
    ]
  },
  "url-encoder-decoder": {
    name: "URL エンコーダー & デコーダー",
    description: "RFC 3986規格に従い、URLやクエリパラメータをパーセントエンコーディング（%XX）で変換・復元します。",
    seoTitle: "URL エンコーダー & デコーダー オンライン - パーセントエンコード",
    metaDescription: "URLやクエリパラメータをエンコード・デコード。特殊文字を%XX形式に変換、または読みやすい文字列に復元。",
    h1Heading: "URL エンコーダー & デコーダー",
    shortIntro: "WebアドレスやURLパラメータを標準のパーセントエンコーディングで安全にサニタイズ・整形します。",
    features: [
      "encodeURIおよびencodeURIComponentの両形式に対応",
      "双方向のリアルタイム即時変換",
      "日本語や記号・特殊文字の確実なエスケープ処理",
      "クエリパラメータの構造化分解表示"
    ],
    howToUseSteps: [
      "上部の入力欄にURLまたはテキストを入力します。",
      "「エンコード」または「デコード」を選択します。",
      "変換された結果をコピーしてリンクやAPIに利用します。"
    ]
  },
  "md5-generator": {
    name: "MD5 ハッシュ生成ツール",
    description: "任意のテキストから128ビットの暗号学的MD5ハッシュ値を大文字または小文字で瞬時に計算します。",
    seoTitle: "MD5 ハッシュ生成 無料オンライン - MD5 チェックサム計算",
    metaDescription: "32文字のMD5ハッシュをオンラインで即座に生成。データの整合性確認やチェックサム計算をブラウザで実行。",
    h1Heading: "MD5 ハッシュ生成 オンライン",
    shortIntro: "32文字の16進数MD5チェックサムを、外部サーバー通信なしで瞬時に生成します。",
    features: [
      "32文字のMD5ハッシュをリアルタイム生成",
      "大文字・小文字の出力形式選択",
      "入力と同時に即座に計算",
      "100%ローカル処理による完全な安全性"
    ],
    howToUseSteps: [
      "入力欄にテキストを入力します。",
      "対応するMD5ハッシュが自動的に計算されます。",
      "コピーボタンをクリックしてハッシュ値を取得します。"
    ]
  },
  "sha-generator": {
    name: "SHA ハッシュ生成ツール (SHA-1, SHA-256, SHA-512)",
    description: "ブラウザ標準のWeb Crypto APIを使用して、SHA-1、SHA-256、SHA-512ハッシュを安全かつ高速に生成します。",
    seoTitle: "SHA-256 & SHA-1 ハッシュ生成 無料オンライン",
    metaDescription: "SHA-256、SHA-1、SHA-512ハッシュを瞬時に計算。ブラウザ標準の高速暗号化APIで安全に動作。",
    h1Heading: "SHA-256 / SHA-1 ハッシュ生成",
    shortIntro: "データの完全性検証や署名のために、高強度のSHA暗号化ダイジェストを生成します。",
    features: [
      "SHA-1、SHA-256、SHA-384、SHA-512の標準アルゴリズム対応",
      "Web Crypto APIによる高速なネイティブ処理",
      "16進数（Hex）およびBase64出力形式",
      "外部サーバーへのデータ送信なし"
    ],
    howToUseSteps: [
      "ハッシュ化したいテキストを入力します。",
      "希望のSHAアルゴリズム（例: SHA-256）を選択します。",
      "生成された16進ダイジェストをコピーします。"
    ]
  },
  "uuid-generator": {
    name: "UUID / GUID v4 生成ツール",
    description: "暗号学的に安全なバージョン4 UUID / GUIDを単発または大量一括でカスタマイズ生成します。",
    seoTitle: "UUID v4 生成ツール 無料オンライン - GUID 一括作成",
    metaDescription: "ランダムで安全なUUID / GUID v4をオンライン生成。ハイフン有無や大文字小文字の指定、一括大量生成に対応。",
    h1Heading: "UUID / GUID v4 生成 オンライン",
    shortIntro: "データベースの主キーやAPI設計に必要な高エントロピーのUUID v4（RFC 4122準拠）を生成します。",
    features: [
      "最大500個のUUIDを一括大量生成",
      "ハイフン有無、大文字/小文字、中括弧オプション設定",
      "暗号論的疑似乱数生成（crypto.getRandomValues）",
      "テキストファイル保存または高速クリップボードコピー"
    ],
    howToUseSteps: [
      "生成したいUUIDの個数を指定します。",
      "フォーマット設定（ハイフン、大文字など）を選択します。",
      "「UUIDを生成」をクリックしてリストをコピーします。"
    ]
  },
  "color-converter": {
    name: "カラーコード変換 (HEX, RGB, HSL, CMYK)",
    description: "HEX、RGB、HSL、HSV、CMYK間でカラーコードを相互変換し、カラーピッカーとコントラスト比を計算します。",
    seoTitle: "カラーコード変換ツール 無料オンライン - HEXをRGB, HSL, CMYK変換",
    metaDescription: "HEX、RGB、HSL、CMYKのカラー値を瞬時に相互変換。インタラクティブなカラーピッカーとCSSコード出力を搭載。",
    h1Heading: "カラーコード変換 (HEX, RGB, HSL)",
    shortIntro: "Webデザインに必要なあらゆるカラーフォーマットを、ビジュアルプレビュー付きで素早く相互変換します。",
    features: [
      "HEX、RGB、HSL、HSV、CMYK間のリアルタイム相互変換",
      "直感的なビジュアルカラーピッカー",
      "そのまま使えるCSSカラーコード出力",
      "WCAGアクセシビリティコントラスト比チェック"
    ],
    howToUseSteps: [
      "カラーコードを入力するか、カラーピッカーで色を選択します。",
      "各色空間での換算値を一覧で確認します。",
      "必要な形式のコードをワンクリックでコピーします。"
    ]
  },
  "github-zip-uploader": {
    name: "GitHub ZIP アップローダー",
    description: "Git CLIを使わずにスマホやPCのブラウザからZIPファイルを任意のGitHubリポジトリへ直接コミット・プッシュ。",
    seoTitle: "GitHub ZIP アップローダー 無料オンライン - ZIPファイルをリポジトリへ直接コミット",
    metaDescription: "ZIPアーカイブをスマホやブラウザからGitHubへ直接アップロード＆コミット。Gitコマンド不要、1回のアトミックコミットで安全にプッシュ。",
    h1Heading: "GitHub ZIP アップローダー オンライン",
    shortIntro: "ブラウザ上でZIPアーカイブを展開し、GitHubリポジトリやブランチへ直接コミット＆プッシュします。",
    features: [
      "ブラウザ完結で外部の中継サーバーにファイルやトークンを一切保存しません",
      "スマホ対応：AndroidやiOSのファイル管理アプリから直接プロジェクトをプッシュ",
      "GitHub公式Git Data APIを使用した綺麗な単一アトミックコミット",
      ".DS_Storeや__MACOSXなどのシステム不要ファイルを自動除外"
    ],
    howToUseSteps: [
      "GitHubのパーソナルアクセストークン（PAT）を入力します。",
      "対象のリポジトリ名とブランチ名を指定します。",
      "端末からプロジェクトのZIPファイルを選択します。",
      "「コミットしてGitHubへプッシュ」をクリックします。"
    ],
    benefits: [
      "Gitコマンドやターミナル操作が一切不要",
      "api.github.comと直接通信する最高水準のセキュリティ",
      "プッシュ完了後すぐにコミットやリポジトリの確認が可能"
    ],
    useCases: [
      "スマホやタブレットで開発・学習を進めるエンジニアや学生",
      "ダウンロードしたWebテンプレートやテーマZIPの迅速なGitHub展開",
      "Git CLIがインストールできない学校や共用PCからの作業"
    ],
    faqs: [
      {
        question: "トークンやソースコードの安全性はどうなっていますか？",
        answer: "100%安全です。すべてのファイルはブラウザのメモリ内で展開され、直接GitHub APIへHTTPS送信されます。"
      },
      {
        question: "必要なトークンの権限は何ですか？",
        answer: "プライベートリポジトリの場合は'repo'権限、公開リポジトリの場合は'public_repo'権限が必要です。"
      }
    ]
  }
};
