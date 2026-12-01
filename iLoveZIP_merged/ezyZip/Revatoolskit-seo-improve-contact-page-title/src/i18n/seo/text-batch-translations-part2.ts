import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// ITALIAN (IT) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_IT: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Conteggio Parole e Caratteri",
    description: "Conta parole, caratteri, frasi, paragrafi, tempo di lettura e tempo di parlato in tempo reale.",
    seoTitle: "Contatore di Parole Online Gratis - Caratteri e Tempo di Lettura",
    metaDescription: "Analizza istantaneamente il tuo testo: conteggio esatto di parole, caratteri (con/senza spazi), frasi, paragrafi e tempo stimato di lettura.",
    h1Heading: "Contatore di Parole e Caratteri Online",
    shortIntro: "Strumento di analisi testuale accurato e in tempo reale per scrittori, studenti e professionisti SEO.",
    features: [
      "Conteggio di parole e caratteri con e senza spazi",
      "Rilevamento di frasi, paragrafi e densità delle parole chiave",
      "Stima del tempo di lettura e di esposizione orale",
      "Elaborazione immediata e sicura nel browser"
    ],
    howToUseSteps: [
      "Digita o incolla il tuo testo nell'editor.",
      "Osserva i contatori aggiornarsi in tempo reale durante la digitazione.",
      "Consulta le metriche avanzate di lettura e densità dei vocaboli."
    ]
  },
  "case-converter": {
    name: "Convertitore Maiuscolo / Minuscolo",
    description: "Converti testo tra MAIUSCOLO, minuscolo, Formato Titolo, camelCase, snake_case e kebab-case.",
    seoTitle: "Convertitore Testo Maiuscole e Minuscole Online",
    metaDescription: "Modifica facilmente il formato del testo: maiuscolo, minuscolo, formato titolo, testo alternato, camelCase e snake_case.",
    h1Heading: "Convertitore di Maiuscole e Minuscole Online",
    shortIntro: "Formatta qualsiasi testo o variabile di codice in diversi stili di capitalizzazione in un istante.",
    features: [
      "Stili standard: MAIUSCOLO, minuscolo, Formato Titolo, Inizio Frase",
      "Formati per programmatori: camelCase, PascalCase, snake_case, kebab-case",
      "Stili creativi: aLtErNaTo e Testo Capovolto",
      "Copia rapida con un clic negli appunti"
    ],
    howToUseSteps: [
      "Incolla il tuo testo nel campo di input.",
      "Clicca sul pulsante dello stile di capitalizzazione desiderato.",
      "Copia direttamente il testo convertito."
    ]
  },
  "diff-checker": {
    name: "Confronto Testi (Diff Checker)",
    description: "Confronta due testi o file di codice evidenziando differenze, aggiunte ed eliminazioni riga per riga.",
    seoTitle: "Confronto Testi Online Gratis - Diff Checker Testo & Codice",
    metaDescription: "Trova le differenze tra due versioni di un testo o codice sorgente con evidenziazione visiva chiara di aggiunte e rimozioni.",
    h1Heading: "Strumento di Confronto Testi e Codice Online",
    shortIntro: "Strumento visivo per ispezionare discrepanze e modifiche tra due versioni di un documento.",
    features: [
      "Visualizzazione affiancata (Split) o unificata (Inline)",
      "Evidenziazione a livello di singola riga e singolo carattere",
      "Opzioni per ignorare spazi bianchi e differenze di maiuscole/minuscole",
      "Elaborazione 100% lato client a tutela della privacy"
    ],
    howToUseSteps: [
      "Inserisci il testo originale a sinistra e la versione modificata a destra.",
      "Scegli la visualizzazione affiancata o in linea.",
      "Esamina le parti aggiunte (verde) e rimosse (rosso)."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Generatore di Lorem Ipsum",
    description: "Genera testo fittizio personalizzato per paragrafi, frasi, parole o elenchi per layout e design.",
    seoTitle: "Generatore di Lorem Ipsum Online - Testo Segnaposto per Designer",
    metaDescription: "Crea testo fittizio Lorem Ipsum personalizzato per mockup, siti web, progetti grafici e prove tipografiche.",
    h1Heading: "Generatore di Testo Fittizio Lorem Ipsum",
    shortIntro: "Crea testo segnaposto classico o formattato con tag HTML per i tuoi progetti e prototipi visivi.",
    features: [
      "Generazione flessibile per paragrafi, frasi, parole o liste puntate",
      "Opzione per iniziare sempre con 'Lorem ipsum dolor sit amet...'",
      "Formattazione opzionale con tag HTML (<p>, <ul>, <li>)",
      "Pulsante di copia veloce per velocizzare il lavoro"
    ],
    howToUseSteps: [
      "Seleziona la quantità e l'unità di misura (paragrafi, parole, ecc.).",
      "Attiva o disattiva i tag HTML a seconda delle tue esigenze.",
      "Fai clic su 'Genera' e copia il testo nel tuo progetto."
    ]
  },
  "markdown-editor": {
    name: "Editor Markdown e Anteprima Live",
    description: "Editor Markdown in tempo reale con anteprima affiancata sincronizzata, supporto GitHub Flavour ed export HTML.",
    seoTitle: "Editor Markdown Online Gratis - Anteprima Live ed Esportazione",
    metaDescription: "Scrivi e formatta Markdown con anteprima in tempo reale. Supporta tabelle, liste di controllo ed esportazione pulita in HTML.",
    h1Heading: "Editor Markdown con Anteprima in Tempo Reale",
    shortIntro: "Scrivi documentazione, appunti e articoli in Markdown con resa visiva istantanea e comandi rapidi.",
    features: [
      "Anteprima immediata con scorrimento sincronizzato",
      "Supporto completo per GitHub Flavored Markdown (GFM)",
      "Evidenziazione della sintassi per i blocchi di codice",
      "Esportazione in file .md, HTML pulito o copia diretta"
    ],
    howToUseSteps: [
      "Scrivi in formato Markdown nel riquadro di sinistra.",
      "Guarda il testo renderizzato nel riquadro di destra in tempo reale.",
      "Usa la barra degli strumenti per formattare o esportare in HTML."
    ]
  },
  "slug-generator": {
    name: "Generatore di Slug URL",
    description: "Converti titoli e frasi in slug URL puliti, ottimizzati per la SEO e privi di caratteri speciali o accenti.",
    seoTitle: "Generatore Slug URL Online - Creare Link Ottimizzati SEO",
    metaDescription: "Crea link puliti e leggibili per i tuoi articoli e pagine web rimuovendo accenti, simboli e spazi superflui.",
    h1Heading: "Generatore di Slug URL per SEO",
    shortIntro: "Trasforma qualsiasi testo in un URL leggibile per i motori di ricerca con normalizzazione dei caratteri.",
    features: [
      "Rimozione automatica di lettere accentate e caratteri speciali",
      "Separatori configurabili (trattino, trattino basso o personalizzato)",
      "Conversione automatica in minuscolo e filtro opzionale per stop words",
      "Copia istantanea negli appunti con un clic"
    ],
    howToUseSteps: [
      "Incolla il titolo o la frase nel riquadro di input.",
      "Scegli il separatore desiderato (predefinito: trattino '-').",
      "Copia lo slug generato per il tuo CMS o sistema di routing."
    ]
  },
  "remove-duplicate-lines": {
    name: "Rimozione Righe Duplicate",
    description: "Pulisci e deduplica elenchi di testo rimuovendo le righe duplicate, con opzioni di ordinamento e rimozione spazi.",
    seoTitle: "Rimuovi Righe Duplicate Online - Pulizia Liste di Testo",
    metaDescription: "Elimina le righe ripetute da elenchi, liste di email o file di dati in un attimo. Con ordinamento alfabetico e pulizia spazi.",
    h1Heading: "Rimozione di Righe Duplicate nel Testo",
    shortIntro: "Elimina duplicati da grandi elenchi di dati, URL o vocaboli in modo rapido e accurato.",
    features: [
      "Confronto sensibile o insensibile a maiuscole/minuscole",
      "Ordinamento alfabetico automatico (A-Z / Z-A) o mantenimento dell'ordine originario",
      "Rimozione delle righe vuote e degli spazi superflui",
      "Conteggio di righe iniziali, duplicati rimossi e righe uniche"
    ],
    howToUseSteps: [
      "Incolla la tua lista contenente duplicati nel box di testo.",
      "Imposta le preferenze di maiuscole/minuscole e ordinamento.",
      "Copia la lista ripulita con gli elementi univoci."
    ]
  },
  "character-frequency-counter": {
    name: "Analizzatore Frequenza Caratteri",
    description: "Analizza la frequenza e la distribuzione di ogni lettera, numero, simbolo e spazio nel tuo testo con grafici e tabelle.",
    seoTitle: "Frequenza Caratteri Online - Statistiche e Analisi Lettere",
    metaDescription: "Calcola la frequenza di comparsa di ciascun carattere nel tuo testo con tabelle percentuali e grafici a barre interattivi.",
    h1Heading: "Analizzatore di Frequenza dei Caratteri e Lettere",
    shortIntro: "Strumento di analisi testuale per linguistica, crittografia di base e ottimizzazione dei contenuti scritti.",
    features: [
      "Tabella dettagliata con conteggio assoluto e percentuale per ogni carattere",
      "Grafico a barre visivo della distribuzione delle frequenze",
      "Filtri per ignorare maiuscole/minuscole, spazi o punteggiatura",
      "Esportazione dei risultati in formato tabella o CSV"
    ],
    howToUseSteps: [
      "Inserisci o incolla il testo da analizzare nell'editor.",
      "Regola i filtri per maiuscole e caratteri speciali.",
      "Esamina la tabella delle frequenze e i grafici percentuali."
    ]
  },
  "binary-to-text": {
    name: "Convertitore Binario in Testo",
    description: "Converti codice binario (0 e 1) in testo leggibile (ASCII/UTF-8) e traduci normale testo in sequenze binarie.",
    seoTitle: "Convertitore Binario in Testo e Testo in Binario Online",
    metaDescription: "Converti facilmente codice binario a 8 bit in caratteri leggibili o codifica parole e frasi in stringhe binarie.",
    h1Heading: "Convertitore Binario in Testo e Testo in Binario",
    shortIntro: "Traduci sequenze binarie in testo comprensibile e viceversa per scopi didattici o di programmazione.",
    features: [
      "Conversione bidirezionale in tempo reale (Binario ⇄ Testo)",
      "Supporto per blocchi a 8 bit con o senza separazione di spazi",
      "Riconoscimento e segnalazione di caratteri binari non validi",
      "Pieno supporto ai caratteri internazionali UTF-8"
    ],
    howToUseSteps: [
      "Incolla la sequenza binaria o il testo nel campo corrispondente.",
      "Seleziona la direzione di conversione e il delimitatore di byte.",
      "Copia istantaneamente il testo o codice generato."
    ]
  },
  "hex-to-text": {
    name: "Convertitore Esadecimale in Testo",
    description: "Converti stringhe in formato Esadecimale in testo leggibile e codifica testi in valori esadecimali.",
    seoTitle: "Convertitore Hex in Testo & Testo in Esadecimale Online",
    metaDescription: "Decodifica valori esadecimali in testo chiaro UTF-8 o trasforma qualsiasi testo in una sequenza esadecimale pulita.",
    h1Heading: "Convertitore Esadecimale in Testo Online",
    shortIntro: "Strumento per sviluppatori per tradurre rapidamente stringhe esadecimali in testo leggibile e viceversa.",
    features: [
      "Conversione bidirezionale (Esadecimale ⇄ Testo)",
      "Opzioni di prefisso (0x, \\x o separati da spazio)",
      "Compatibilità con caratteri speciali, accenti ed emoji UTF-8",
      "Validazione automatica di sequenze esadecimali corrette"
    ],
    howToUseSteps: [
      "Inserisci il codice esadecimale o il testo da convertire.",
      "Seleziona il formato di output desiderato e i delimitatori.",
      "Copia i dati convertiti con un solo clic."
    ]
  },
  "morse-code-translator": {
    name: "Traduttore Codice Morse",
    description: "Traduci testo in codice Morse con riproduzione audio o decodifica segnali di punti e linee in testo.",
    seoTitle: "Traduttore Codice Morse Online con Audio - Testo & Segnali",
    metaDescription: "Traduci testo in codice Morse internazionale con riproduzione audio. Decodifica punti e linee in lettere istantaneamente.",
    h1Heading: "Traduttore Codice Morse con Riproduttore Audio",
    shortIntro: "Codifica e decodifica codice Morse internazionale con riproduzione di suoni e tabella dell'alfabeto Morse.",
    features: [
      "Traduzione bidirezionale Testo ⇄ Codice Morse",
      "Riproduzione audio con regolazione della velocità (WPM) e della frequenza del tono",
      "Tabella di consultazione completa per lettere e numeri in Morse",
      "Supporto per i principali segni di punteggiatura"
    ],
    howToUseSteps: [
      "Digita il testo o inserisci sequenze Morse (. e -).",
      "Premi 'Riproduci' per ascoltare il segnale acustico del messaggio.",
      "Copia la traduzione negli appunti."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Cifrario di Cesare - Codificatore & Decodificatore",
    description: "Cifra e decifra messaggi con il cifrario a scorrimento di Cesare (spostamento da 1 a 25) con analisi a forza bruta.",
    seoTitle: "Cifrario di Cesare Online - Cifra, Decifra & Brute-Force",
    metaDescription: "Cripta e decripta messaggi con il classico cifrario di Cesare. Spostamento regolabile e tabella di decodifica a forza bruta.",
    h1Heading: "Cifrario di Cesare: Codifica e Decodifica",
    shortIntro: "Strumento di crittografia classica per cifrare, decifrare e forzare testi tramite spostamento alfabetico.",
    features: [
      "Spostamento regolabile da 1 a 25 posizioni (incluso ROT13)",
      "Modalità forza bruta che mostra tutte le 25 combinazioni possibili contemporaneamente",
      "Conservazione opzionale di maiuscole, minuscole e punteggiatura",
      "Spiegazione didattica del principio di sostituzione classica"
    ],
    howToUseSteps: [
      "Inserisci il messaggio che desideri cifrare o decifrare.",
      "Scegli il numero di posizioni di spostamento (Shift).",
      "Copia il risultato oppure controlla la tabella forza bruta per individuare la chiave."
    ]
  }
,
  "text-to-file": {
    name: "Creatore di File di Testo (.TXT)",
    description: "Crea, modifica e scarica file di testo normale (.txt) direttamente nel tuo browser con metriche in tempo reale e salvataggio automatico delle bozze.",
    seoTitle: "Creatore di File di Testo TXT Online Gratis | RevaTools Kit",
    metaDescription: "Crea, modifica e scarica file .txt istantaneamente nel tuo browser. Veloce, privato, sicuro, con conteggio parole e salvataggio bozze automatico.",
    h1Heading: "Creatore di File di Testo e Generatore .TXT",
    shortIntro: "Crea, modifica e scarica file di testo normale (.txt) istantaneamente direttamente dal tuo browser senza installare alcun software.",
    features: [
      "Download diretto in formato .TXT con codifica universale UTF-8.",
      "Statistiche in tempo reale: parole, caratteri, righe e dimensione del file.",
      "Salvataggio bozza locale automatico per non perdere mai il tuo lavoro.",
      "100% privato e sicuro: il tuo testo non lascia mai il tuo browser."
    ],
    howToUseSteps: [
      "Scrivi o incolla il testo nell'editor online.",
      "Personalizza il nome del file desiderato nell'apposito campo.",
      "Controlla il conteggio parole e caratteri aggiornato in tempo reale.",
      "Fai clic su 'Salva come .TXT' per scaricare immediatamente il file."
    ],
    benefits: [
      "Nessuna installazione richiesta: funziona su smartphone, tablet e computer.",
      "Massima riservatezza: elaborazione 100% locale senza upload verso server.",
      "Compatibilità universale con qualsiasi sistema operativo."
    ],
    useCases: [
      "Prendere appunti veloci ed esportarli come testo puro senza formattazione.",
      "Creare file di configurazione, log o note di programmazione.",
      "Salvare elenchi di cose da fare e bozze pulite."
    ],
    faqs: [
      {
        question: "Questo strumento per file di testo è gratuito?",
        answer: "Sì, lo strumento è completamente gratuito, illimitato e non richiede alcuna registrazione."
      },
      {
        question: "I miei dati sono al sicuro?",
        answer: "Assolutamente sì. Tutto viene elaborato localmente all'interno del tuo browser."
      }
    ]
  }
};

// ==========================================
// INDONESIAN (ID) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_ID: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Penghitung Kata dan Karakter",
    description: "Hitung kata, karakter, kalimat, paragraf, perkiraan waktu baca, dan waktu bicara secara real-time.",
    seoTitle: "Penghitung Kata Online Gratis - Karakter, Paragraf & Waktu Baca",
    metaDescription: "Analisis teks Anda secara instan: jumlah tepat kata, karakter (dengan/tanpa spasi), kalimat, paragraf, dan estimasi waktu baca.",
    h1Heading: "Penghitung Kata dan Karakter Online",
    shortIntro: "Alat analisis teks yang akurat dan instan untuk penulis, pelajar, dan praktisi SEO.",
    features: [
      "Hitung kata dan karakter dengan atau tanpa spasi",
      "Deteksi jumlah kalimat, paragraf, dan kepadatan kata kunci",
      "Estimasi waktu membaca dalam hati dan membaca bersuara",
      "Pemrosesan langsung di browser secara aman tanpa mengirim data ke server"
    ],
    howToUseSteps: [
      "Ketik atau tempel teks Anda ke dalam kotak editor.",
      "Lihat penghitung statistik diperbarui secara langsung saat Anda mengetik.",
      "Periksa rincian waktu baca dan distribusi kata."
    ]
  },
  "case-converter": {
    name: "Pengubah Huruf Besar dan Kecil",
    description: "Ubah format teks menjadi HURUF BESAR, huruf kecil, Huruf Judul, camelCase, snake_case, dan kebab-case.",
    seoTitle: "Pengubah Kapitalisasi Huruf Teks Online - Huruf Besar & Kecil",
    metaDescription: "Ubah format huruf teks Anda dengan cepat: kapital, huruf kecil, format judul, selang-seling, camelCase, dan snake_case.",
    h1Heading: "Pengubah Format Huruf Besar & Kecil Teks",
    shortIntro: "Format teks atau nama variabel kode ke berbagai gaya penulisan secara instan.",
    features: [
      "Format umum: HURUF BESAR, huruf kecil, Format Judul, Huruf Awal Kalimat",
      "Format pemrograman: camelCase, PascalCase, snake_case, kebab-case",
      "Format unik: sElAnG-sElInG dan Teks Terbalik",
      "Salin ke papan klip dengan satu klik cepat"
    ],
    howToUseSteps: [
      "Tempel teks Anda ke kolom input.",
      "Klik tombol gaya kapitalisasi yang diinginkan.",
      "Salin teks hasil konversi langsung ke clipboard."
    ]
  },
  "diff-checker": {
    name: "Pemeriksa Perbedaan Teks (Diff Checker)",
    description: "Bandingkan dua teks atau berkas kode dan sorot perbedaan, penambahan, dan penghapusan baris demi baris.",
    seoTitle: "Pemeriksa Perbedaan Teks Online Gratis - Diff Checker Kode & Teks",
    metaDescription: "Bandingkan dua versi dokumen atau kode dengan cepat dan lihat perbedaan penambahan serta penghapusan dengan sorotan warna yang jelas.",
    h1Heading: "Alat Perbandingan Teks dan Kode Online",
    shortIntro: "Alat diff visual untuk memeriksa perbedaan dan perubahan antara dua versi teks atau berkas kode sumber.",
    features: [
      "Tampilan berdampingan (Split) atau tampilan bersatu (Inline)",
      "Sorotan perbedaan hingga tingkat baris dan karakter individual",
      "Opsi untuk mengabaikan spasi dan perbedaan huruf besar/kecil",
      "Pemrosesan 100% di browser untuk privasi data maksimal"
    ],
    howToUseSteps: [
      "Masukkan teks asli di sisi kiri dan teks baru di sisi kanan.",
      "Pilih tampilan perbandingan berdampingan atau inline.",
      "Periksa perbedaan penambahan (hijau) dan penghapusan (merah)."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Pembuat Teks Lorem Ipsum",
    description: "Buat teks tiruan (dummy text) kustom berdasarkan jumlah paragraf, kalimat, kata, atau daftar untuk desain.",
    seoTitle: "Generator Lorem Ipsum Online - Teks Dummy untuk Desainer & Web",
    metaDescription: "Buat teks tiruan Lorem Ipsum yang fleksibel untuk kebutuhan mockup, tata letak situs web, dan uji coba tipografi.",
    h1Heading: "Generator Teks Dummy Lorem Ipsum",
    shortIntro: "Hasilkan teks tiruan klasik atau berformat tag HTML untuk mockup dan desain visual Anda.",
    features: [
      "Pilihan fleksibel berdasarkan jumlah paragraf, kalimat, kata, atau daftar",
      "Opsi untuk selalu memulai dengan kalimat 'Lorem ipsum dolor sit amet...'",
      "Format opsional dengan tag HTML (<p>, <ul>, <li>)",
      "Tombol salin instan untuk alur kerja yang lebih cepat"
    ],
    howToUseSteps: [
      "Tentukan jumlah dan jenis satuan (paragraf, kata, dll.).",
      "Aktifkan atau nonaktifkan tag HTML sesuai kebutuhan.",
      "Klik 'Hasilkan' dan salin teks dummy ke proyek Anda."
    ]
  },
  "markdown-editor": {
    name: "Editor Markdown & Pratinjau Langsung",
    description: "Editor Markdown real-time dengan pratinjau langsung berdampingan, dukungan GitHub Flavour, dan ekspor ke HTML.",
    seoTitle: "Editor Markdown Online Gratis - Pratinjau Langsung & Ekspor HTML",
    metaDescription: "Tulis dan format dokumen Markdown dengan pratinjau langsung real-time. Mendukung tabel, daftar tugas, dan ekspor HTML bersih.",
    h1Heading: "Editor Markdown dengan Pratinjau Real-Time",
    shortIntro: "Tulis dokumentasi, catatan, dan artikel dalam format Markdown dengan tampilan hasil instan.",
    features: [
      "Pratinjau langsung dengan pengguliran layar yang tersinkronisasi",
      "Mendukung penuh sintaks GitHub Flavored Markdown (GFM)",
      "Penyorotan sintaksis pada blok kode pemrograman",
      "Ekspor ke berkas .md, kode HTML bersih, atau salin langsung"
    ],
    howToUseSteps: [
      "Ketik teks Markdown Anda di panel editor sebelah kiri.",
      "Lihat hasil render formatnya di panel kanan secara instan.",
      "Gunakan bilah alat untuk memformat cepat atau mengekspor ke HTML."
    ]
  },
  "slug-generator": {
    name: "Pembuat URL Slug",
    description: "Ubah judul dan kalimat menjadi slug URL yang bersih, ramah SEO, serta bebas dari karakter khusus dan simbol.",
    seoTitle: "Generator URL Slug Online Gratis - URL Ramah SEO",
    metaDescription: "Buat tautan URL yang rapi dan mudah dibaca untuk artikel dan halaman web Anda dengan membersihkan spasi dan simbol.",
    h1Heading: "Generator URL Slug Ramah SEO",
    shortIntro: "Ubah teks apa pun menjadi URL yang dioptimalkan untuk mesin pencari dengan normalisasi karakter otomatis.",
    features: [
      "Penghapusan otomatis karakter khusus, aksen, dan tanda baca",
      "Pemisah yang dapat diatur (tanda hubung '-', garis bawah '_', dll.)",
      "Konversi otomatis ke huruf kecil dan pemfilteran stop words",
      "Salin ke papan klip dengan satu klik cepat"
    ],
    howToUseSteps: [
      "Tempel judul artikel atau kalimat ke dalam kolom input.",
      "Pilih karakter pemisah yang diinginkan (default: tanda hubung '-').",
      "Salin slug URL yang dihasilkan untuk digunakan di website Anda."
    ]
  },
  "remove-duplicate-lines": {
    name: "Penghapus Baris Duplikat",
    description: "Bersihkan dan deduplikasi daftar teks dengan menghapus baris yang berulang, disertai opsi pengurutan dan pembersihan spasi.",
    seoTitle: "Hapus Baris Duplikat Online - Pembersih Daftar Teks",
    metaDescription: "Hapus baris duplikat dari daftar email, teks, atau data secara instan. Lengkap dengan pengurutan alfabetis dan pembersihan spasi.",
    h1Heading: "Penghapus Baris Duplikat Teks",
    shortIntro: "Bersihkan daftar data, URL, atau kata-kata berjumlah besar dengan membuang data duplikat secara cepat dan akurat.",
    features: [
      "Opsi peka atau tidak peka huruf besar/kecil (case sensitive)",
      "Pengurutan alfabetis otomatis (A-Z / Z-A) atau mempertahankan urutan asli",
      "Penghapusan baris kosong dan pembersihan spasi berlebih",
      "Statistik jumlah baris awal, duplikat yang dihapus, dan baris unik tersisa"
    ],
    howToUseSteps: [
      "Tempel daftar teks Anda yang berisi baris duplikat.",
      "Atur opsi sensitivitas huruf besar/kecil dan pengurutan.",
      "Salin daftar hasil yang sudah bersih dan bebas duplikasi."
    ]
  },
  "character-frequency-counter": {
    name: "Penganalisis Frekuensi Karakter",
    description: "Analisis distribusi dan frekuensi setiap huruf, angka, simbol, dan spasi dalam teks Anda dengan grafik dan tabel lengkap.",
    seoTitle: "Penghitung Frekuensi Karakter Online - Analisis Distribusi Huruf",
    metaDescription: "Ketahui frekuensi kemunculan setiap karakter dalam teks Anda. Dilengkapi tabel persentase dan grafik visual yang interaktif.",
    h1Heading: "Penganalisis Frekuensi Karakter dan Huruf",
    shortIntro: "Alat analisis teks untuk linguistik, studi statistik kata, dan optimalisasi konten.",
    features: [
      "Tabel lengkap dengan jumlah kemunculan dan persentase setiap karakter",
      "Grafik batang visual untuk melihat distribusi frekuensi",
      "Filter untuk mengabaikan huruf besar, spasi, atau tanda baca",
      "Ekspor hasil analisis ke format tabel atau CSV"
    ],
    howToUseSteps: [
      "Masukkan teks yang ingin dianalisis ke dalam kotak teks.",
      "Sesuaikan filter untuk huruf kapital dan simbol khusus.",
      "Lihat tabel statistik frekuensi dan grafik persentasenya."
    ]
  },
  "binary-to-text": {
    name: "Konverter Biner ke Teks",
    description: "Ubah kode biner (angka 0 dan 1) menjadi teks biasa yang terbaca (ASCII/UTF-8) dan terjemahkan teks menjadi kode biner.",
    seoTitle: "Konverter Biner ke Teks & Teks ke Biner Online",
    metaDescription: "Terjemahkan kode biner 8-bit menjadi teks yang mudah dibaca atau ubah kalimat menjadi deretan angka biner secara instan.",
    h1Heading: "Konverter Biner ke Teks dan Teks ke Biner",
    shortIntro: "Terjemahkan urutan byte biner ke karakter huruf dan sebaliknya untuk keperluan belajar maupun pengembangan aplikasi.",
    features: [
      "Konversi dua arah secara real-time (Biner ⇄ Teks)",
      "Mendukung format blok 8-bit dengan atau tanpa spasi pemisah",
      "Validasi input biner dengan pendeteksian karakter yang tidak valid",
      "Dukungan penuh untuk karakter UTF-8 internasional"
    ],
    howToUseSteps: [
      "Tempel kode biner atau ketik teks biasa pada kolom yang disediakan.",
      "Pilih arah konversi dan karakter pemisah biner.",
      "Salin hasil terjemahan secara langsung."
    ]
  },
  "hex-to-text": {
    name: "Konverter Heksadesimal ke Teks",
    description: "Ubah deretan nilai Heksadesimal menjadi teks biasa dan ubah teks apa pun menjadi format heksadesimal.",
    seoTitle: "Konverter Hex ke Teks & Teks ke Heksadesimal Online",
    metaDescription: "Dekode nilai heksadesimal menjadi teks UTF-8 atau ubah teks apa pun menjadi urutan kode heksadesimal yang rapi.",
    h1Heading: "Konverter Heksadesimal ke Teks Online",
    shortIntro: "Alat praktis bagi pengembang untuk menerjemahkan nilai heksadesimal menjadi teks yang mudah dibaca dan sebaliknya.",
    features: [
      "Konversi dua arah (Heksadesimal ⇄ Teks)",
      "Pilihan format awalan (0x, \\x, atau dipisah spasi)",
      "Kompatibel penuh dengan karakter khusus dan emoji UTF-8",
      "Validasi keaslian kode heksadesimal secara real-time"
    ],
    howToUseSteps: [
      "Masukkan kode heksadesimal atau teks yang ingin dikonversi.",
      "Pilih format keluaran dan karakter pemisah.",
      "Salin data hasil konversi dengan satu klik."
    ]
  },
  "morse-code-translator": {
    name: "Penerjemah Kode Morse",
    description: "Terjemahkan teks ke kode Morse dengan pemutar audio atau dekode sinyal titik dan garis menjadi teks terbaca.",
    seoTitle: "Penerjemah Kode Morse Online dengan Audio - Teks & Sinyal",
    metaDescription: "Terjemahkan teks ke kode Morse internasional dan dengarkan suaranya. Dekode titik dan garis menjadi teks dengan mudah.",
    h1Heading: "Penerjemah Kode Morse dengan Pemutar Suara",
    shortIntro: "Enkripsi dan dekripsi kode Morse internasional dengan pemutaran nada audio dan tabel alfabet Morse lengkap.",
    features: [
      "Penerjemahan dua arah Teks ⇄ Kode Morse",
      "Pemutar audio dengan pengaturan kecepatan nada (WPM) dan frekuensi suara",
      "Tabel referensi lengkap untuk alfabet dan angka dalam sandi Morse",
      "Dukungan tanda baca standar"
    ],
    howToUseSteps: [
      "Ketik teks biasa atau masukkan kode Morse (. dan -).",
      "Klik tombol 'Putar' untuk mendengarkan sinyal audio kode Morse.",
      "Salin hasil terjemahan untuk dibagikan."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Enkripsi & Dekripsi Caesar Cipher",
    description: "Enkripsi dan dekripsi pesan menggunakan sandi klasik Caesar Cipher (pergeseran 1 hingga 25) beserta metode brute force.",
    seoTitle: "Sandi Caesar Online - Enkripsi, Dekripsi & Analisis Brute-Force",
    metaDescription: "Kunci dan buka pesan rahasia dengan sandi pergeseran Caesar. Dilengkapi pengatur shift dan tabel uji coba 25 kombinasi sekaligus.",
    h1Heading: "Enkripsi & Dekripsi Sandi Caesar",
    shortIntro: "Alat kriptografi klasik untuk mengamankan dan membaca pesan bersandi pergeseran alfabet.",
    features: [
      "Pergeseran kunci yang dapat diatur dari 1 hingga 25 (termasuk ROT13)",
      "Mode brute force untuk melihat seluruh 25 kemungkinan pergeseran sekaligus",
      "Pilihan mempertahankan huruf kapital, huruf kecil, dan tanda baca",
      "Penjelasan edukatif tentang cara kerja algoritma substitusi Caesar"
    ],
    howToUseSteps: [
      "Masukkan pesan yang ingin dienkripsi atau didekripsi.",
      "Tentukan jumlah pergeseran huruf (Shift).",
      "Salin hasilnya atau gunakan tabel brute force untuk memecahkan sandi."
    ]
  }
,
  "text-to-file": {
    name: "Pembuat File Teks (.TXT)",
    description: "Buat, edit, dan unduh file teks biasa (.txt) langsung di browser Anda dengan statistik waktu nyata dan penyimpanan draf otomatis.",
    seoTitle: "Pembuat File Teks TXT Online Gratis | RevaTools Kit",
    metaDescription: "Buat, edit, dan unduh file .txt secara instan di browser Anda. Cepat, aman, tanpa registrasi, dengan penghitung kata dan simpan otomatis.",
    h1Heading: "Pembuat File Teks dan Generator .TXT Online",
    shortIntro: "Buat, edit, dan unduh file teks biasa (.txt) secara instan langsung dari browser Anda tanpa perlu menginstal aplikasi apa pun.",
    features: [
      "Unduh langsung format .TXT dengan pengkodean universal UTF-8.",
      "Statistik waktu nyata: jumlah kata, karakter, baris, dan ukuran file.",
      "Penyimpanan draf otomatis di browser agar tulisan tidak hilang.",
      "100% privat & aman: teks Anda tidak pernah dikirim ke server luar."
    ],
    howToUseSteps: [
      "Ketik atau tempel teks Anda di editor online.",
      "Tentukan nama file yang diinginkan pada kolom nama file.",
      "Pantau statistik kata dan karakter secara langsung.",
      "Klik tombol 'Simpan sebagai .TXT' untuk langsung mengunduh file."
    ],
    benefits: [
      "Tanpa instalasi: langsung berjalan di ponsel, tablet, maupun komputer.",
      "Privasi total: pemrosesan lokal seutuhnya tanpa unggah ke server.",
      "Kompatibel penuh dengan semua perangkat dan sistem operasi."
    ],
    useCases: [
      "Mencatat cepat dan mengekspor teks bersih tanpa pemformatan rumit.",
      "Membuat file konfigurasi, log, atau skrip kode untuk pengembang.",
      "Menyimpan draf tulisan dan daftar tugas dengan rapi."
    ],
    faqs: [
      {
        question: "Apakah alat pembuat file teks ini gratis?",
        answer: "Ya, alat ini 100% gratis digunakan kapan saja tanpa batas dan tanpa akun."
      },
      {
        question: "Apakah teks yang saya masukkan aman?",
        answer: "Sangat aman. Seluruh proses hanya berjalan di perangkat Anda dan tidak dikirim ke mana pun."
      }
    ]
  }
};

// ==========================================
// RUSSIAN (RU) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_RU: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Счетчик Слов и Символов",
    description: "Подсчет слов, символов, предложений, абзацев, времени чтения и времени речи в реальном времени.",
    seoTitle: "Счетчик Слов Онлайн Бесплатно - Символы, Знаки и Время Чтения",
    metaDescription: "Мгновенный анализ текста: точный подсчет слов, символов (с пробелами и без), предложений, абзацев и времени чтения.",
    h1Heading: "Онлайн Счетчик Слов и Символов",
    shortIntro: "Точный инструмент анализа текста в реальном времени для авторов, копирайтеров, студентов и SEO-специалистов.",
    features: [
      "Подсчет слов и символов с пробелами и без пробелов",
      "Определение количества предложений, абзацев и плотности ключевых слов",
      "Расчет примерного времени чтения про себя и вслух",
      "Безопасная обработка в браузере без передачи данных на сервер"
    ],
    howToUseSteps: [
      "Введите или вставьте текст в поле редактора.",
      "Следите за обновлением показателей в реальном времени.",
      "Изучите статистику по времени чтения и плотности слов."
    ]
  },
  "case-converter": {
    name: "Конвертер Регистра Текста",
    description: "Преобразование текста в ЗАГЛАВНЫЕ, строчные, Как В Заголовке, camelCase, snake_case и kebab-case.",
    seoTitle: "Конвертер Регистра Текста Онлайн - Прописные и Строчные Буквы",
    metaDescription: "Быстро меняйте регистр текста: прописные, строчные буквы, капитализация слов, camelCase, snake_case и заборчик.",
    h1Heading: "Онлайн Конвертер Регистра Текста",
    shortIntro: "Форматируйте любой текст или названия программных переменных в нужный стиль регистра за секунду.",
    features: [
      "Стандартные стили: ЗАГЛАВНЫЕ, строчные, Как в заголовках, С первой заглавной",
      "Стили программирования: camelCase, PascalCase, snake_case, kebab-case",
      "Специальные форматы: ЗаБоРчИк и Перевернутый текст",
      "Быстрое копирование в буфер обмена в один клик"
    ],
    howToUseSteps: [
      "Вставьте текст в поле ввода.",
      "Нажмите кнопку с нужным стилем регистра.",
      "Скопируйте преобразованный текст в буфер обмена."
    ]
  },
  "diff-checker": {
    name: "Сравнение Текстов (Diff Checker)",
    description: "Сравните два текста или файла с кодом с подсветкой различий, добавленных и удаленных строк.",
    seoTitle: "Сравнение Текстов Онлайн Бесплатно - Diff Checker Текста и Кода",
    metaDescription: "Находите различия между двумя версиями текста или программного кода с наглядной цветовой подсветкой изменений.",
    h1Heading: "Онлайн Инструмент Сравнения Текстов и Кода",
    shortIntro: "Визуальный diff-инструмент для точной проверки расхождений между версиями документов и исходного кода.",
    features: [
      "Режим просмотра рядом (Split) или единым списком (Inline)",
      "Подсветка различий на уровне строк и отдельных символов",
      "Опции игнорирования пробелов и регистра букв",
      "100% локальная обработка данных в браузере"
    ],
    howToUseSteps: [
      "Вставьте оригинальный текст слева, а измененный — справа.",
      "Выберите раздельный или объединенный вид сравнения.",
      "Оцените добавленные (зеленый) и удаленные (красный) фрагменты."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Генератор Lorem Ipsum",
    description: "Генератор текста-рыбы по количеству абзацев, предложений, слов или списков для макетов и верстки.",
    seoTitle: "Генератор Lorem Ipsum Онлайн - Текст-рыба для Дизайнеров",
    metaDescription: "Создавайте настраиваемый текст-рыбу Lorem Ipsum для макетов сайтов, полиграфии и тестирования шрифтов.",
    h1Heading: "Генератор Текста-Рыбы Lorem Ipsum",
    shortIntro: "Создавайте классический фиктивный текст или текст с HTML-тегами для оформления макетов и прототипов.",
    features: [
      "Гибкая генерация по абзацам, предложениям, словам или спискам",
      "Возможность начать с фразы 'Lorem ipsum dolor sit amet...'",
      "Опциональное добавление HTML-тегов (<p>, <ul>, <li>)",
      "Быстрое копирование в один клик для удобства работы"
    ],
    howToUseSteps: [
      "Укажите количество и тип единиц (абзацы, слова и т.д.).",
      "Включите или отключите HTML-разметку при необходимости.",
      "Нажмите 'Сгенерировать' и скопируйте текст в проект."
    ]
  },
  "markdown-editor": {
    name: "Markdown Редактор с Превью",
    description: "Редактор Markdown в реальном времени с синхронным предпросмотром, поддержкой GitHub Flavour и экспортом в HTML.",
    seoTitle: "Онлайн Markdown Редактор Бесплатно - Превью и Экспорт в HTML",
    metaDescription: "Пишите и форматируйте Markdown с живым предпросмотром. Поддержка таблиц, списков задач и чистого экспорта в HTML.",
    h1Heading: "Markdown Редактор с Живым Предпросмотром",
    shortIntro: "Создавайте техническую документацию, статьи и заметки в формате Markdown с мгновенным отображением результата.",
    features: [
      "Мгновенный предпросмотр с синхронной прокруткой окон",
      "Полная поддержка синтаксиса GitHub Flavored Markdown (GFM)",
      "Подсветка синтаксиса в блоках программного кода",
      "Экспорт в файл .md, чистый HTML-код или прямое копирование"
    ],
    howToUseSteps: [
      "Пишите текст в формате Markdown в левой панели редактора.",
      "Смотрите отрендеренный результат в правой панели в реальном времени.",
      "Используйте панель инструментов для форматирования или экспорта в HTML."
    ]
  },
  "slug-generator": {
    name: "Генератор URL ЧПУ (Slug)",
    description: "Преобразует заголовки и фразы в понятные, SEO-оптимизированные URL-слаги с транслитерацией кириллицы.",
    seoTitle: "Генератор URL Slug Онлайн - ЧПУ Ссылки с Транслитерацией",
    metaDescription: "Создавайте понятные и чистые URL для статей и страниц сайта с автоматической транслитерацией русских букв.",
    h1Heading: "Генератор ЧПУ URL (Slug) для SEO",
    shortIntro: "Преобразуйте заголовки в понятные человеку и поисковым системам ссылки с транслитерацией кириллицы.",
    features: [
      "Автоматическая транслитерация кириллицы в латиницу (ГОСТ / ISO)",
      "Настраиваемые разделители (дефис, подчеркивание или свой символ)",
      "Автоматический перевод в нижний регистр и удаление спецсимволов",
      "Копирование готового слага в буфер обмена в один клик"
    ],
    howToUseSteps: [
      "Вставьте заголовок статьи или фразу в поле ввода.",
      "Выберите желаемый разделитель (по умолчанию дефис '-').",
      "Скопируйте полученный slug для использования на сайте."
    ]
  },
  "remove-duplicate-lines": {
    name: "Удаление Дубликатов Строк",
    description: "Очистка списков от повторяющихся строк с возможностью сортировки, удаления пустых строк и пробелов.",
    seoTitle: "Удалить Дубликаты Строк Онлайн - Очистка Текстовых Списков",
    metaDescription: "Мгновенно удаляйте повторяющиеся строки из списков, баз email или данных. Сортировка по алфавиту и удаление пробелов.",
    h1Heading: "Удаление Повторяющихся Строк в Тексте",
    shortIntro: "Быстро очищайте большие списки данных, URL или ключевых слов от дублирующихся строк.",
    features: [
      "Учет или игнорирование регистра символов",
      "Автоматическая алфавитная сортировка (А-Я / Я-А) или сохранение исходного порядка",
      "Удаление пустых строк и обрезка лишних пробелов",
      "Статистика: исходное число строк, удаленные дубликаты и уникальный остаток"
    ],
    howToUseSteps: [
      "Вставьте список с повторяющимися строками в текстовое поле.",
      "Настройте параметры учета регистра и сортировки.",
      "Скопируйте очищенный список с уникальными строками."
    ]
  },
  "character-frequency-counter": {
    name: "Анализатор Частоты Символов",
    description: "Анализ частоты и распределения каждой буквы, цифры, знака препинания и пробела в тексте с графиками и таблицами.",
    seoTitle: "Частота Символов в Тексте Онлайн - Анализ Букв и Знаков",
    metaDescription: "Узнайте частоту встречаемости каждого символа в тексте. Наглядная таблица процентов и график распределения.",
    h1Heading: "Анализатор Частоты Символов и Букв",
    shortIntro: "Инструмент текстового анализа для лингвистики, базовой криптографии и анализа плотности знаков.",
    features: [
      "Подробная таблица с точным количеством и процентом каждого символа",
      "Наглядная столбчатая диаграмма распределения частот",
      "Фильтры для игнорирования регистра, пробелов или знаков препинания",
      "Экспорт результатов в формате таблицы или CSV"
    ],
    howToUseSteps: [
      "Введите или вставьте текст для анализа в редактор.",
      "Настройте фильтры регистра и специальных символов.",
      "Изучите таблицу частотности и визуальный график."
    ]
  },
  "binary-to-text": {
    name: "Конвертер Двоичного Кода в Текст",
    description: "Преобразование двоичного кода (0 и 1) в читаемый текст (UTF-8/ASCII) и перевод обычного текста в двоичный код.",
    seoTitle: "Конвертер Двоичного Кода в Текст и Текста в Двоичный Код",
    metaDescription: "Переводите 8-битный двоичный код в понятный текст или преобразуйте слова и фразы в последовательность нулей и единиц.",
    h1Heading: "Конвертер Двоичного Кода в Текст и Наоборот",
    shortIntro: "Мгновенный перевод двоичных байтов в понятные символы и обратно для учебы, разработки и анализа.",
    features: [
      "Двусторонняя конвертация в реальном времени (Двоичный ⇄ Текст)",
      "Поддержка 8-битного формата с разделителями пробелами или без них",
      "Валидация двоичного ввода с подсветкой ошибок",
      "Полная поддержка русских букв и символов UTF-8"
    ],
    howToUseSteps: [
      "Вставьте двоичный код или обычный текст в соответствующее поле.",
      "Выберите направление перевода и символ-разделитель байтов.",
      "Скопируйте полученный результат."
    ]
  },
  "hex-to-text": {
    name: "Конвертер Шестнадцатеричного Кода в Текст",
    description: "Преобразование шестнадцатеричных (HEX) значений в читаемый текст и кодирование текста в шестнадцатеричный формат.",
    seoTitle: "Конвертер HEX в Текст & Текста в Шестнадцатеричный Код Онлайн",
    metaDescription: "Декодируйте шестнадцатеричные значения в текст UTF-8 или преобразуйте любой текст в аккуратную строку HEX-кодов.",
    h1Heading: "Конвертер Шестнадцатеричного Кода в Текст Онлайн",
    shortIntro: "Инструмент разработчика для быстрого преобразования шестнадцатеричных строк в читаемый текст и наоборот.",
    features: [
      "Двусторонняя конвертация (Шестнадцатеричный ⇄ Текст)",
      "Опции префиксов (0x, \\x или разделение пробелами)",
      "Полная совместимость с русскими буквами, спецсимволами и эмодзи UTF-8",
      "Проверка корректности шестнадцатеричных символов в реальном времени"
    ],
    howToUseSteps: [
      "Введите шестнадцатеричный код или текст для конвертации.",
      "Выберите формат вывода и символы-разделители.",
      "Скопируйте готовые данные в буфер обмена."
    ]
  },
  "morse-code-translator": {
    name: "Переводчик Азбуки Морзе",
    description: "Перевод текста в азбуку Морзе со звуковым воспроизведением и декодирование точек и тире в понятный текст.",
    seoTitle: "Переводчик Азбуки Морзе Онлайн со Звуком - Текст и Сигналы",
    metaDescription: "Переводите текст в международную и русскую азбуку Морзе с аудио-воспроизведением. Быстро декодируйте точки и тире в текст.",
    h1Heading: "Переводчик Азбуки Морзе со Звуковым Проигрывателем",
    shortIntro: "Кодируйте и декодируйте азбуку Морзе с воспроизведением звуковых сигналов и наглядной таблицей кодов.",
    features: [
      "Двусторонний перевод Текст ⇄ Азбука Морзе",
      "Воспроизведение звука с настройкой скорости (WPM) и частоты тона",
      "Поддержка как латинского, так и русского (кириллического) алфавита Морзе",
      "Таблица кодов Морзе для букв, цифр и знаков препинания"
    ],
    howToUseSteps: [
      "Введите текст или последовательность точек (.) и тире (-).",
      "Нажмите 'Воспроизвести' для прослушивания звукового сигнала.",
      "Скопируйте перевод в буфер обмена."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Шифратор и Дешифратор Цезаря",
    description: "Шифрование и расшифровка сообщений классическим шифром Цезаря (сдвиг от 1 до 32) и брутфорс-перебор всех вариантов.",
    seoTitle: "Шифр Цезаря Онлайн - Зашифровать, Расшифровать и Брутфорс",
    metaDescription: "Зашифруйте и расшифруйте текст с помощью шифра Цезаря. Настройка шага сдвига и таблица перебора всех комбинаций.",
    h1Heading: "Шифратор и Дешифратор Шифра Цезаря",
    shortIntro: "Классический инструмент криптографии для шифрования, расшифровки и подбора ключа сдвига алфавита.",
    features: [
      "Настраиваемый сдвиг для русского и английского алфавитов (включая ROT13)",
      "Режим брутфорса, показывающий все возможные варианты сдвига сразу",
      "Сохранение регистра букв и знаков препинания",
      "Наглядное объяснение принципа работы шифра подстановки"
    ],
    howToUseSteps: [
      "Введите текст, который хотите зашифровать или расшифровать.",
      "Укажите величину сдвига (Shift).",
      "Скопируйте результат или воспользуйтесь таблицей брутфорса для поиска ключа."
    ]
  }
,
  "text-to-file": {
    name: "Создатель Текстовых Файлов (.TXT)",
    description: "Создавайте, редактируйте и скачивайте текстовые файлы (.txt) прямо в браузере с отображением статистики в реальном времени и автосохранением черновика.",
    seoTitle: "Создать Текстовый Файл TXT Онлайн Бесплатно | RevaTools Kit",
    metaDescription: "Создавайте, редактируйте и сохраняйте файлы .txt мгновенно в браузере. Быстро, безопасно, бесплатно, со счетчиком слов и автосохранением.",
    h1Heading: "Создатель Текстовых Файлов и Генератор .TXT",
    shortIntro: "Создавайте, редактируйте и мгновенно скачивайте текстовые файлы (.txt) прямо в браузере без установки программ.",
    features: [
      "Мгновенное скачивание в формате .TXT с универсальной кодировкой UTF-8.",
      "Статистика в реальном времени: слова, символы, строки и размер файла.",
      "Автоматическое локальное сохранение черновика в браузере.",
      "100% конфиденциальность: текст никогда не отправляется на серверы."
    ],
    howToUseSteps: [
      "Введите или вставьте текст в онлайн-редактор.",
      "Укажите желаемое имя файла в соответствующем поле.",
      "Следите за количеством слов и размером файла в реальном времени.",
      "Нажмите 'Сохранить как .TXT', чтобы мгновенно загрузить файл на устройство."
    ],
    benefits: [
      "Без установки программ: работает на смартфонах, планшетах и компьютерах.",
      "Полная безопасность: все операции выполняются локально в браузере.",
      "Универсальная совместимость со всеми операционными системами."
    ],
    useCases: [
      "Быстрые заметки без лишнего форматирования.",
      "Создание файлов конфигураций, логов и заметок к коду.",
      "Хранение списков дел и черновиков без лишних стилей."
    ],
    faqs: [
      {
        question: "Этот инструмент создания текстовых файлов бесплатный?",
        answer: "Да, инструмент полностью бесплатный, не имеет ограничений и не требует регистрации."
      },
      {
        question: "В безопасности ли мои тексты?",
        answer: "Абсолютно. Вся обработка происходит исключительно локально на вашем устройстве."
      }
    ]
  }
};

// ==========================================
// JAPANESE (JA) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_JA: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "文字数・単語数カウント",
    description: "文字数、単語数、行数、段落数、読了目安時間、スピーチ時間をリアルタイムで高精度に計測します。",
    seoTitle: "無料オンライン文字数カウント・単語数カウンター - 読了時間計算",
    metaDescription: "入力と同時にリアルタイムで文字数（スペース有無別）、単語数、段落数、読了時間を高精度に計測・分析します。",
    h1Heading: "オンライン文字数・単語数カウンター",
    shortIntro: "ライター、ブロガー、学生、SEO担当者のための高精度リアルタイムテキスト分析ツールです。",
    features: [
      "文字数（空白を含む・含まない）および単語数の同時計測",
      "段落数、行数、文の数の自動検出とキーワード密度分析",
      "黙読時間および音読スピーチ時間の自動見積もり",
      "サーバーにデータを送信しないブラウザ内安全処理"
    ],
    howToUseSteps: [
      "エディタエリアにテキストを入力または貼り付けます。",
      "入力中にリアルタイムで更新される各カウンターを確認します。",
      "読了目安時間やキーワードの出現頻度などの詳細情報を確認します。"
    ]
  },
  "case-converter": {
    name: "大文字・小文字・ケース変換",
    description: "大文字・小文字、タイトルケース、camelCase、snake_case、kebab-caseなど多彩な形式へ一括変換します。",
    seoTitle: "大文字・小文字変換ツール オンライン - ケース変換・命名規則",
    metaDescription: "英字テキストの大文字・小文字変換、単語の先頭大文字化、camelCase、snake_case、kebab-caseへ瞬時に相互変換します。",
    h1Heading: "テキスト大文字・小文字＆命名規則変換ツール",
    shortIntro: "英文テキストやプログラムの変数名を、様々なタイポグラフィ・命名規則形式にワンクリックで変換します。",
    features: [
      "標準形式：UPPERCASE（大文字）、lowercase（小文字）、Title Case、Sentence case",
      "開発者用命名規則：camelCase、PascalCase、snake_case、kebab-case",
      "特殊形式：交互大文字小文字（aLtErNaTiNg）、反転テキスト",
      "ワンクリックでクリップボードへ簡単コピー"
    ],
    howToUseSteps: [
      "入力欄に変換したいテキストを貼り付けます。",
      "適用したい形式の変換ボタンをクリックします。",
      "変換された結果をクリップボードにコピーして使用します。"
    ]
  },
  "diff-checker": {
    name: "テキスト差分チェッカー (Diff Checker)",
    description: "2つのテキストやプログラムコードを比較し、変更箇所・追加・削除行を色分けして視覚的に比較します。",
    seoTitle: "無料オンラインテキスト差分比較ツール - Diff Checker コード＆テキスト",
    metaDescription: "2つのテキストやソースコードの差分を瞬時に比較検出。追加・削除された箇所を分かりやすくカラーハイライト表示します。",
    h1Heading: "オンラインテキスト＆コード差分比較ツール",
    shortIntro: "文書の改訂履歴やソースコードの変更点を正確かつ視覚的にチェックできるDiffツールです。",
    features: [
      "左右2分割表示（Split View）または統合インライン表示の切り替え",
      "行単位および文字単位での詳細な差分ハイライト",
      "空白文字の違いや大文字・小文字の差異を無視するオプション",
      "プライバシーを守る100%クライアントサイド安全処理"
    ],
    howToUseSteps: [
      "左側に元のテキスト、右側に変更後のテキストを入力します。",
      "左右分割またはインラインの表示モードを選択します。",
      "追加（緑色）および削除（赤色）の変更箇所を確認します。"
    ]
  },
  "lorem-ipsum-generator": {
    name: "Lorem Ipsum ダミーテキスト生成",
    description: "デザインやWebサイト制作に必要なダミーテキスト（ロレム・イプサム）を指定段落・単語数で生成します。",
    seoTitle: "Lorem Ipsum 生成ツール オンライン - デザイナー用ダミーテキスト",
    metaDescription: "Webデザイン、レイアウト、印刷モックアップ用のLorem Ipsumダミーテキストを段落・文字数指定で瞬時に生成します。",
    h1Heading: "Lorem Ipsum ダミーテキスト生成ツール",
    shortIntro: "Web制作やグラフィックデザインのモックアップに必要なプレースホルダーテキストを生成します。",
    features: [
      "段落数、文の数、単語数、リスト形式から柔軟に生成指定可能",
      "おなじみの「Lorem ipsum dolor sit amet...」で始めるオプション",
      "HTMLタグ（<p>、<ul>、<li>）付きでの出力に対応",
      "ワンクリックで素早くクリップボードにコピー可能"
    ],
    howToUseSteps: [
      "生成したい数量と単位（段落、単語など）を設定します。",
      "必要に応じてHTMLタグの付与を選択します。",
      "「生成」をクリックし、作成されたダミーテキストをコピーします。"
    ]
  },
  "markdown-editor": {
    name: "Markdown エディタ＆リアルタイムプレビュー",
    description: "リアルタイム同期プレビュー、GitHub Flavored Markdown対応、HTML書き出し機能を備えた高機能エディタです。",
    seoTitle: "無料オンライン Markdown エディタ - ライブプレビュー＆HTML変換",
    metaDescription: "左右分割のリアルタイムプレビュー付きMarkdownエディタ。テーブル、チェックリスト、コードブロック対応でHTML出力も可能。",
    h1Heading: "リアルタイムプレビュー付き Markdown エディタ",
    shortIntro: "技術文書、メモ、ブログ記事の執筆に最適な、即時レンダリング対応のオンラインMarkdown編集環境です。",
    features: [
      "スクロールが同期するリアルタイム分割プレビュー",
      "GitHub Flavored Markdown (GFM) 仕様に完全対応",
      "コードブロックの美しいシンタックスハイライト表示",
      ".mdファイル保存、クリーンなHTMLコード変換・コピー機能"
    ],
    howToUseSteps: [
      "左側のエディタパネルにMarkdown形式で文章を記述します。",
      "右側のプレビューパネルで整えられた見た目を即座に確認します。",
      "ツールバーを使って書式を設定するか、HTMLとして書き出します。"
    ]
  },
  "slug-generator": {
    name: "URL スラッグ生成ツール",
    description: "記事タイトルや文字列を、SEOに最適化されたクリーンな英数字URLスラッグに変換します。",
    seoTitle: "URLスラッグ生成ツール オンライン - SEOに強いクリーンURL作成",
    metaDescription: "ブログ記事やWebページ用のURLスラッグを瞬時に生成。特殊文字や記号を除去しSEOフレンドリーなパーマリンクを作成します。",
    h1Heading: "SEOフレンドリー URLスラッグ生成ツール",
    shortIntro: "タイトル文字列を検索エンジンに好まれる半角英数字のクリーンなURLスラッグに自動整形します。",
    features: [
      "特殊文字、記号、不要な空白の自動除去と正規化",
      "区切り文字のカスタマイズ（ハイフン「-」、アンダースコア「_」など）",
      "小文字への自動統一およびストップワード除外機能",
      "生成されたスラッグをワンクリックでクリップボードへコピー"
    ],
    howToUseSteps: [
      "入力欄に記事タイトルやテキストを入力します。",
      "希望する区切り文字を選択します（標準：ハイフン「-」）。",
      "生成されたURLスラッグをコピーしてCMSやルーティングに設定します。"
    ]
  },
  "remove-duplicate-lines": {
    name: "重複行削除・テキスト整理ツール",
    description: "テキストリストから重複している行を瞬時に削除し、五十音・アルファベットソートや空行除去を行います。",
    seoTitle: "重複行削除ツール オンライン - リスト整理＆ソート",
    metaDescription: "メールリストやデータから重複した行をワンクリックで一括削除。五十音順ソートや空行除去にも対応したクリーンアップツール。",
    h1Heading: "重複行削除・テキストリスト整理ツール",
    shortIntro: "大量のデータリスト、URLリスト、キーワード群から重複した行を正確に抽出し削除します。",
    features: [
      "大文字・小文字の区別（Case Sensitive）設定オプション",
      "アルファベット・五十音順ソート（昇順/降順）または元の並び順維持",
      "空行の自動削除および前後の余分な空白トリム機能",
      "元の行数、削除された重複行数、ユニーク行数の統計表示"
    ],
    howToUseSteps: [
      "重複を含むテキストリストを入力欄に貼り付けます。",
      "ソート方法や大文字小文字の区別などのオプションを設定します。",
      "重複が削除されたユニークなリストをワンクリックでコピーします。"
    ]
  },
  "character-frequency-counter": {
    name: "文字頻度・出現回数アナライザー",
    description: "テキスト内に登場する各文字、数字、記号、スペースの出現回数と割合をグラフと表で詳細に分析します。",
    seoTitle: "文字出現頻度カウンター オンライン - テキスト文字統計分析",
    metaDescription: "テキスト内の各文字の出現回数とパーセンテージをグラフと一覧表で可視化。暗号解読や言語統計、分析に最適。",
    h1Heading: "文字出現頻度・統計アナライザー",
    shortIntro: "文章内の文字構成比率をグラフと一覧表で視覚的に把握できるテキスト統計分析ツールです。",
    features: [
      "文字ごとの絶対出現回数および全体に対する構成比率（％）一覧表",
      "出現頻度を視覚的に把握できる棒グラフ表示",
      "大文字・小文字の統合、スペースや記号を除外するフィルター機能",
      "分析結果のテーブルコピーおよびCSV書き出し対応"
    ],
    howToUseSteps: [
      "分析したいテキストをエディタに入力または貼り付けます。",
      "大文字小文字の区別や記号の除外フィルターを設定します。",
      "出現頻度テーブルとグラフで結果を確認します。"
    ]
  },
  "binary-to-text": {
    name: "2進数 ⇄ テキスト変換ツール",
    description: "2進数（0と1の並び）を読める文字（ASCII/UTF-8）に変換、または通常のテキストを2進数コードに相互変換します。",
    seoTitle: "2進数 テキスト変換ツール オンライン - バイナリ ⇄ 文字列 相互変換",
    metaDescription: "8ビットの2進数バイナリコードを日本語・英語テキストに変換、または通常の文章を2進数データに瞬時に変換します。",
    h1Heading: "2進数 ⇄ テキスト相互変換ツール",
    shortIntro: "0と1のバイナリコードと通常の文章を双方向にスムーズに翻訳・変換できるツールです。",
    features: [
      "リアルタイム双方向変換（2進数 ⇄ テキスト）",
      "8ビットごとのスペース区切り有無の柔軟な切り替え",
      "無効な2進数入力の自動検出とエラー表示",
      "日本語（UTF-8）および国際文字コードに完全対応"
    ],
    howToUseSteps: [
      "変換したい2進数コードまたはテキストを入力欄に入力します。",
      "変換方向とバイト区切り記号を選択します。",
      "変換結果を即座にコピーして利用します。"
    ]
  },
  "hex-to-text": {
    name: "16進数 ⇄ テキスト変換ツール",
    description: "16進数（HEX）文字列を読みやすいテキスト（UTF-8）に変換、またはテキストを16進コードに変換します。",
    seoTitle: "16進数 テキスト変換 オンライン - Hex ⇄ 文字列 相互変換ツール",
    metaDescription: "16進数（HEX）コードを日本語・英語テキストにデコード、またはテキストを16進数表記にエンコードします。",
    h1Heading: "16進数 (HEX) ⇄ テキスト変換ツール",
    shortIntro: "開発者向けの16進数コードと通常の文字列を即座に相互翻訳できるオンラインユーティリティです。",
    features: [
      "リアルタイム双方向変換（16進数 ⇄ テキスト）",
      "プレフィックス形式の選択（0x、\\x、またはスペース区切り）",
      "日本語（UTF-8）や絵文字、特殊記号にも完全対応",
      "有効な16進数文字列のリアルタイム検証機能"
    ],
    howToUseSteps: [
      "16進数コードまたはテキストを入力欄に入力します。",
      "出力形式と区切り文字のオプションを選択します。",
      "ワンクリックで変換結果をコピーします。"
    ]
  },
  "morse-code-translator": {
    name: "モールス信号 翻訳＆音声再生ツール",
    description: "テキストをモールス信号に変換してビープ音を再生、またはトン・ツー（. と -）の信号を文字に復号します。",
    seoTitle: "モールス信号 翻訳ツール オンライン（音声再生付き） - 文字 ⇄ モールス符号",
    metaDescription: "日本語・英語テキストをモールス信号に変換し音声再生。モールス符号（点と線）から文章へのデコードにも対応。",
    h1Heading: "モールス信号 翻訳＆音声再生ツール",
    shortIntro: "国際モールス符号の符号化・復号と、本物のビープ音再生機能を備えたモールス信号ツールです。",
    features: [
      "リアルタイム双方向翻訳（テキスト ⇄ モールス信号）",
      "再生速度（WPM）とトーン周波数を調整できるオーディオプレーヤー搭載",
      "アルファベット、数字、記号を網羅したモールス符号一覧表",
      "一般的な記号や特殊な符号にも幅広く対応"
    ],
    howToUseSteps: [
      "テキストまたはモールス信号（. と -）を入力します。",
      "「再生」ボタンをクリックしてモールス信号の音声を確認します。",
      "変換された結果をクリップボードにコピーします。"
    ]
  },
  "caesar-cipher-encoder": {
    name: "シーザー暗号 暗号化＆復号ツール",
    description: "古典的なシーザー暗号（1〜25文字のシフト）によるメッセージの暗号化・復号と総当たり解読（ブルートフォース）を行います。",
    seoTitle: "シーザー暗号 暗号化・復号ツール オンライン - 総当たり解読対応",
    metaDescription: "アルファベットの文字ずらし（シーザー暗号/ROT13）でメッセージを暗号化・復号。全25パターンの総当たり解読表も完備。",
    h1Heading: "シーザー暗号 暗号化・復号・ブルートフォース解読",
    shortIntro: "文字のアルファベット順をシフトさせる歴史的な古典暗号の暗号化・復号・解読ツールです。",
    features: [
      "1〜25文字のシフト数調整機能（ROT13にも対応）",
      "すべての25通りのシフト結果を一覧表示する総当たり（ブルートフォース）モード",
      "大文字・小文字・記号の保持オプション",
      "シーザー暗号の仕組みを学べる解説付き"
    ],
    howToUseSteps: [
      "暗号化または復号したい文章を入力します。",
      "シフト数（ずらす文字数）を指定します。",
      "暗号化されたメッセージをコピーするか、総当たり表から解読結果を探します。"
    ]
  }
,
  "text-to-file": {
    name: "テキストファイル作成・保存 (.TXT)",
    description: "ブラウザ上で直接プレーンテキスト（.txt）ファイルを作成・編集・ダウンロード。リアルタイム文字数カウントと自動下書き保存機能を搭載。",
    seoTitle: "無料オンライン TXT テキストファイル作成ツール | RevaTools Kit",
    metaDescription: "ブラウザ上で素早く.txtファイルを作成・保存。文字数・単語数カウント、自動保存機能付きで安心・安全・無料。",
    h1Heading: "オンライン テキストファイル作成・.TXTメーカー",
    shortIntro: "ソフトウェアをインストールすることなく、ブラウザ上でプレーンテキスト（.txt）ファイルを瞬時に作成・編集・ダウンロードできます。",
    features: [
      "世界共通のUTF-8エンコードに対応した即時.TXTダウンロード。",
      "単語数、文字数、行数、ファイルサイズのリアルタイム表示。",
      "作業の紛失を防ぐ自動ローカル下書き保存機能。",
      "100%プライベート：入力内容は外部サーバーに送信されません。"
    ],
    howToUseSteps: [
      "オンラインエディタにテキストを入力または貼り付けます。",
      "必要に応じてファイル名入力欄にお好みのファイル名を入力します。",
      "リアルタイムで文字数やファイルサイズを確認します。",
      "'TXTとして保存' ボタンをクリックしてファイルを端末にダウンロードします。"
    ],
    benefits: [
      "インストール不要：PC、タブレット、スマホのブラウザで即座に動作。",
      "安心の完全プライベート：すべて端末内でローカル処理されます。",
      "すべての主要OS（Windows、macOS、Linux、iOS、Android）に対応。"
    ],
    useCases: [
      "装飾のないプレーンテキストでの素早いメモ取りと書き出し。",
      "開発者向けの設定ファイル、コードスニペット、ログの作成。",
      "シンプルなToDoリストや下書きの保存。"
    ],
    faqs: [
      {
        question: "このテキストファイル作成ツールは無料ですか？",
        answer: "はい、会員登録や利用回数の制限なく完全無料でご利用いただけます。"
      },
      {
        question: "入力したテキストデータは安全ですか？",
        answer: "はい。データは外部サーバーに一切送信されず、お使いのブラウザ内でのみ処理されます。"
      }
    ]
  }
};
