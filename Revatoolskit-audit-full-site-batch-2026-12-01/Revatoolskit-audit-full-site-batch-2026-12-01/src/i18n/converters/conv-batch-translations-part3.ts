import type { LocalizedToolMeta } from "../seo/pilot-translations";

// ==========================================
// DUTCH (NL) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_NL: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "YAML naar JSON & JSON naar YAML Converter",
    description: "Converteer YAML- en JSON-bestanden en -structuren direct naar elkaar met nauwkeurige syntaxisvalidatie.",
    seoTitle: "YAML naar JSON Converter Online Gratis - JSON omzetten naar YAML",
    metaDescription: "Converteer YAML naar JSON en JSON naar YAML online. Automatische inspringingscontrole, bestanden downloaden en veilige verwerking.",
    h1Heading: "YAML naar JSON / JSON naar YAML Converter Online",
    shortIntro: "Zet configuratiebestanden moeiteloos om tussen YAML en JSON met automatische foutdetectie en nette opmaak.",
    features: ["Directe bidirectionele conversie (YAML <-> JSON)", "Realtime syntaxisvalidatie en foutcontrole", "Behoud van alle datatypes (booleans, getallen, arrays)", "100% client-side verwerking met volledige privacy"],
    howToUseSteps: ["Plak uw YAML- of JSON-code in het invoerveld", "Selecteer de gewenste conversierichting", "Controleer het resultaat in het uitvoervenster", "Kopieer de code of download het bestand direct"]
  },
  "json-to-excel-converter": {
    name: "JSON naar Excel & CSV Converter",
    description: "Converteer JSON-arrays en -objecten binnen enkele seconden naar Microsoft Excel-spreadsheets (.xlsx) en CSV-tabellen.",
    seoTitle: "JSON naar Excel Converter Online - JSON omzetten naar XLSX en CSV",
    metaDescription: "Transformeer complexe JSON-gegevens gratis naar downloadbare Excel-bestanden (.xlsx) en overzichtelijke CSV-tabellen.",
    h1Heading: "JSON naar Excel / CSV Converter Online",
    shortIntro: "Exporteer API-antwoorden en geneste JSON-structuren naar overzichtelijke Excel-werkbladen voor data-analyse.",
    features: ["Automatisch afvlakken van geneste JSON-structuren", "Direct exporteren naar Microsoft Excel-formaat (.xlsx)", "Alternatieve downloadoptie in CSV-indeling", "Interactieve tabelvoorvertoning voor het downloaden"],
    howToUseSteps: ["Plak uw JSON-array of data in de editor", "Bekijk de automatisch gegenereerde tabelweergave", "Kies voor Excel (.xlsx) of CSV-formaat", "Download direct uw spreadsheetbestand"]
  },
  "curl-to-fetch-converter": {
    name: "cURL naar Fetch (JavaScript) Converter",
    description: "Zet terminal cURL-commando's om in moderne JavaScript fetch()-code, direct klaar voor gebruik in webapps.",
    seoTitle: "cURL naar Fetch Converter Online - cURL omzetten naar JS Fetch",
    metaDescription: "Converteer cURL-opdrachten direct naar native JavaScript fetch()-aanroepen of moderne async/await-functies.",
    h1Heading: "cURL naar JavaScript Fetch Converter Online",
    shortIntro: "Plak cURL-commando's uit Postman of de terminal en ontvang direct schone JavaScript fetch-code met headers en body.",
    features: ["Ondersteunt alle HTTP-methoden (GET, POST, PUT, DELETE)", "Automatische mapping van headers en autorisatietokens", "Genereert moderne en leesbare async/await code", "Ondersteuning voor JSON-payloads en formdata"],
    howToUseSteps: ["Plak uw gekopieerde cURL-commando in het invoerveld", "De JavaScript fetch()-code wordt direct gegenereerd", "Kies tussen Promises of async/await-stijl", "Kopieer het codefragment naar uw project"]
  },
  "diff-checker": {
    name: "Tekst- en Codeverschillen Vergelijker (Diff Checker)",
    description: "Vergelijk twee teksten of codebestanden regel voor regel om toevoegingen, verwijderingen en wijzigingen in kleur te zien.",
    seoTitle: "Tekst & Code Diff Checker Online - Verschillen Vergelijken",
    metaDescription: "Vergelijk twee teksten of broncodebestanden naast elkaar. Duidelijke kleurmarkeringen voor gewijzigde, toegevoegde en verwijderde regels.",
    h1Heading: "Online Tekst & Code Diff Checker",
    shortIntro: "Vind direct de exacte verschillen tussen twee versies van een document of codefragment met een overzichtelijke weergave.",
    features: ["Nauwkeurige vergelijking op regel- en woordniveau", "Gesplitste (Split) en samengevoegde (Unified) weergave", "Duidelijke kleurmarkering: groen (toegevoegd), rood (verwijderd)", "Statistieken van alle gevonden wijzigingen"],
    howToUseSteps: ["Plak de originele tekst aan de linkerkant", "Plak de gewijzigde tekst aan de rechterkant", "Klik op Teksten Vergelijken", "Bekijk de gemarkeerde verschillen op het scherm"]
  },
  "html-to-markdown": {
    name: "HTML naar Markdown Converter",
    description: "Zet opgemaakte HTML-code om in schone Markdown (.md) met behoud van tabellen, lijsten, links en koppen.",
    seoTitle: "HTML naar Markdown Converter Online - HTML omzetten naar MD",
    metaDescription: "Converteer HTML-code naar overzichtelijke Markdown. Ondersteunt tabellen, citaten, codeblokken, links en afbeeldingen.",
    h1Heading: "HTML naar Markdown Converter Online",
    shortIntro: "Converteer webpagina-inhoud of HTML-code snel naar standaard Markdown-documenten voor blogs en documentatie.",
    features: ["Automatisch verwijderen van overtollige HTML-tags", "Volledige ondersteuning voor GitHub Flavored Markdown (GFM)", "Behoudt codeblokken inclusief taalindicatie", "Snel kopiëren of downloaden als .md-bestand"],
    howToUseSteps: ["Plak uw HTML-code in het invoerveld", "De conversie naar Markdown gebeurt direct realtime", "Controleer de gerenderde voorvertoning", "Kopieer de gegenereerde Markdown-tekst"]
  },
  "markdown-to-html": {
    name: "Markdown naar HTML Converter",
    description: "Converteer Markdown-teksten (.md) naar semantische HTML-code met een live voorvertoning van het gerenderde resultaat.",
    seoTitle: "Markdown naar HTML Converter Online - MD renderen naar HTML",
    metaDescription: "Converteer Markdown-bestanden naar schone en semantische HTML. Ideaal voor blogs, websites en documentatie.",
    h1Heading: "Markdown naar HTML Converter Online",
    shortIntro: "Typ of plak Markdown-tekst en ontvang direct de bijbehorende semantische HTML-code met live visuele preview.",
    features: ["Volledige compatibiliteit met GitHub Flavored Markdown (GFM)", "Genereert nette en semantische HTML5-code", "Live visuele voorvertoning tijdens het typen", "Opties om geformatteerde of geminificeerde HTML te kopiëren"],
    howToUseSteps: ["Typ of plak uw Markdown-tekst in de editor", "Bekijk de visuele voorvertoning en de gegenereerde HTML", "Pas eventuele opmaakopties naar wens aan", "Kopieer de gegenereerde HTML-code"]
  },
  "css-clamp-calculator": {
    name: "CSS Clamp Calculator (Vloeiende Typografie)",
    description: "Bereken CSS clamp()-waarden voor vloeiende, responsieve lettergroottes en marges tussen verschillende schermbreedtes.",
    seoTitle: "CSS Clamp Calculator Online - Vloeiende Typografie & Tussenruimte",
    metaDescription: "Genereer CSS clamp(min, val, max) functies voor lettertypes en marges die naadloos schalen van mobiel tot desktop.",
    h1Heading: "CSS Clamp Calculator voor Vloeiende Typografie",
    shortIntro: "Bouw moderne responsieve interfaces met vloeiende typografie zonder tientallen statische media queries te schrijven.",
    features: ["Automatische berekening van helling (slope) en snijpunt in rem/vw", "Interactieve schaalgrafiek in realtime", "Aanpasbare minimale en maximale schermbreedtes", "Direct kopieerbare CSS-code"],
    howToUseSteps: ["Voer de minimale en maximale lettergrootte in (px of rem)", "Stel de begin- en eindschermbreedtes (viewports) in", "Bekijk de berekende schaalkromme", "Kopieer de gegenereerde CSS clamp() functie"]
  },
  "words-to-time-calculator": {
    name: "Woorden naar Lees- en Spreektijd Calculator",
    description: "Bereken de geschatte leesduur en spreektijd voor teksten en toespraken op basis van het aantal woorden.",
    seoTitle: "Woorden naar Leestijd & Spreektijd Calculator Online",
    metaDescription: "Bereken hoeveel minuten het kost om een tekst te lezen of uit te spreken. Instelbare WPM-snelheid voor toespraken en video's.",
    h1Heading: "Woorden naar Lees- en Spreektijd Calculator",
    shortIntro: "Schat nauwkeurig de tijdsduur van presentaties, toespraken, artikelen en videoscripts op basis van het woordaantal.",
    features: ["Instelbare snelheden: stil lezen, rustig, normaal en snel spreken", "Realtime tijdsberekening in minuten en seconden", "Gelijktijdige telling van woorden, tekens en alinea's", "Onmisbaar voor sprekers, podcasters en contentschrijvers"],
    howToUseSteps: ["Plak uw tekst of script in het invoerveld", "Selecteer het gewenste lees- of spreektempo (WPM)", "Bekijk direct de berekende geschatte tijdsduur", "Pas het tempo aan naar uw eigen presentatiestijl"]
  }
};

// ==========================================
// POLISH (PL) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_PL: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "Konwerter YAML na JSON i JSON na YAML",
    description: "Błyskawicznie konwertuj struktury i pliki YAML na JSON i odwrotnie z precyzyjną walidacją składni.",
    seoTitle: "Konwerter YAML na JSON Online Za Darmo - Zamiana JSON na YAML",
    metaDescription: "Konwertuj YAML na JSON i JSON na YAML online. Sprawdzanie wcięć, pobieranie plików i bezpieczne przetwarzanie w przeglądarce.",
    h1Heading: "Konwerter YAML na JSON / JSON na YAML Online",
    shortIntro: "Przekształcaj pliki konfiguracyjne między formatami YAML i JSON z automatycznym wykrywaniem błędów i czytelnym formatowaniem.",
    features: ["Błyskawiczna konwersja dwukierunkowa (YAML <-> JSON)", "Ścisła walidacja składni w czasie rzeczywistym", "Zachowanie typów danych (tablice, wartości logiczne, liczby)", "Przetwarzanie w 100% po stronie przeglądarki z zachowaniem prywatności"],
    howToUseSteps: ["Wklej kod YAML lub JSON w polu wejściowym", "Wybierz pożądany kierunek konwersji", "Sprawdź sformatowany wynik w panelu wyjściowym", "Skopiuj wynik lub pobierz gotowy plik"]
  },
  "json-to-excel-converter": {
    name: "Konwerter JSON na Excel i CSV",
    description: "Konwertuj tablice i obiekty JSON na arkusze kalkulacyjne Microsoft Excel (.xlsx) oraz tabele CSV w kilka sekund.",
    seoTitle: "Konwerter JSON na Excel Online - Konwertuj JSON do XLSX i CSV",
    metaDescription: "Przekształcaj złożone dane JSON w pliki Excel (.xlsx) oraz tabele CSV do pobrania za darmo.",
    h1Heading: "Konwerter JSON na Excel / CSV Online",
    shortIntro: "Eksportuj odpowiedzi API i zagnieżdżone obiekty JSON do arkuszy kalkulacyjnych gotowych do analizy danych.",
    features: ["Automatyczne spłaszczanie zagnieżdżonych struktur JSON", "Bezpośredni eksport do formatu Microsoft Excel (.xlsx)", "Alternatywna opcja pobrania w formacie CSV", "Interaktywny podgląd tabelaryczny przed pobraniem"],
    howToUseSteps: ["Wklej tablicę lub dane JSON do edytora", "Zobacz automatycznie wygenerowany podgląd tabeli", "Wybierz format eksportu Excel (.xlsx) lub CSV", "Pobierz gotowy arkusz kalkulacyjny na dysk"]
  },
  "curl-to-fetch-converter": {
    name: "Konwerter cURL na Fetch (JavaScript)",
    description: "Konwertuj polecenia konsolowe cURL na nowoczesny kod JavaScript fetch(), gotowy do użycia w aplikacjach internetowych.",
    seoTitle: "Konwerter cURL na Fetch Online - Zamiana cURL na JS Fetch",
    metaDescription: "Przekształcaj polecenia cURL w natywny kod JavaScript fetch() lub funkcje async/await błyskawicznie.",
    h1Heading: "Konwerter cURL na JavaScript Fetch Online",
    shortIntro: "Wklej polecenie cURL z terminala lub Postmana, aby otrzymać czytelny kod JavaScript fetch z nagłówkami i ciałem zapytania.",
    features: ["Obsługa wszystkich metod HTTP (GET, POST, PUT, DELETE, PATCH)", "Automatyczne mapowanie nagłówków i tokenów autoryzacji", "Generowanie nowoczesnego kodu async/await", "Pełna obsługa obiektów JSON i formularzy"],
    howToUseSteps: ["Wklej skopiowane polecenie cURL w pole tekstowe", "Kod JavaScript fetch() zostanie wygenerowany natychmiast", "Wybierz styl kodu (Promises lub async/await)", "Skopiuj fragment kodu do swojego projektu"]
  },
  "diff-checker": {
    name: "Porównywarka Tekstu i Kodu (Diff Checker)",
    description: "Porównuj dwa teksty lub pliki kodu linia po linii, aby wyróżnić kolorem dodane, usunięte i zmodyfikowane fragmenty.",
    seoTitle: "Porównywarka Tekstu i Kodu Online - Diff Checker Różnic",
    metaDescription: "Porównaj dwa teksty lub pliki z kodem obok siebie. Kolorowe wyróżnienia zmienionych, usuniętych i dodanych linii.",
    h1Heading: "Online Porównywarka Tekstu i Kodu (Diff Checker)",
    shortIntro: "Odkryj dokładne różnice między dwiema wersjami dokumentu lub kodu źródłowego dzięki czytelnemu widokowi porównawczemu.",
    features: ["Dokładne porównywanie linijka po linijce i słowo po słowie", "Widok podzielony (Split) oraz scalony (Unified)", "Przejrzysta kolorystyka: zielony (dodane), czerwony (usunięte)", "Szczegółowe statystyki wykrytych różnic"],
    howToUseSteps: ["Wklej oryginalny tekst po lewej stronie", "Wklej zmieniony tekst po prawej stronie", "Kliknij przycisk Porównaj Teksty", "Przeanalizuj wyróżnione zmiany na ekranie"]
  },
  "html-to-markdown": {
    name: "Konwerter HTML na Markdown",
    description: "Konwertuj sformatowany kod HTML na czystą składnię Markdown (.md) z zachowaniem tabel, list, linków i nagłówków.",
    seoTitle: "Konwerter HTML na Markdown Online - Zamiana HTML na MD",
    metaDescription: "Przekształcaj kod HTML w czysty tekst Markdown. Obsługa tabel, cytatów, bloków kodu, linków i obrazków.",
    h1Heading: "Konwerter HTML na Markdown Online",
    shortIntro: "Przekształcaj treść stron internetowych lub znaczniki HTML w standardowe dokumenty Markdown dla blogów i wiki.",
    features: ["Automatyczne usuwanie zbędnych znaczników HTML", "Pełna obsługa składni GitHub Flavored Markdown (GFM)", "Zachowywanie bloków kodu z etykietami języka", "Szybkie kopiowanie lub pobieranie pliku .md"],
    howToUseSteps: ["Wklej kod HTML w polu wejściowym", "Konwersja do Markdown odbywa się w czasie rzeczywistym", "Sprawdź wyrenderowany podgląd", "Skopiuj wygenerowany tekst Markdown"]
  },
  "markdown-to-html": {
    name: "Konwerter Markdown na HTML",
    description: "Konwertuj teksty Markdown (.md) na semantyczny kod HTML z podglądem na żywo renderowanego wyniku.",
    seoTitle: "Konwerter Markdown na HTML Online - Renderowanie MD do HTML",
    metaDescription: "Konwertuj pliki Markdown na semantyczny kod HTML. Czysta struktura dla blogów, stron i dokumentacji.",
    h1Heading: "Konwerter Markdown na HTML Online",
    shortIntro: "Pisz lub wklejaj tekst Markdown i natychmiast uzyskaj sformatowany kod HTML z podglądem wizualnym na żywo.",
    features: ["Pełna zgodność z GitHub Flavored Markdown (GFM)", "Generowanie czystego i semantycznego kodu HTML5", "Wizualny podgląd renderowania w czasie rzeczywistym", "Opcje kopiowania sformatowanego lub zminifikowanego HTML"],
    howToUseSteps: ["Wpisz lub wklej tekst Markdown w edytorze", "Zobacz podgląd na żywo i wygenerowany kod HTML", "Dostosuj opcje formatowania według potrzeb", "Skopiuj gotowy kod HTML"]
  },
  "css-clamp-calculator": {
    name: "Kalkulator CSS Clamp (Płynna Typografia)",
    description: "Obliczaj wartości funkcji CSS clamp() dla płynnie skalujących się fontów i odstępów między różnymi szerokościami ekranu.",
    seoTitle: "Kalkulator CSS Clamp Online - Płynna Typografia i Odstępy",
    metaDescription: "Generuj funkcje CSS clamp(min, val, max) dla responsywnych fontów i marginesów, które płynnie skalują się od telefonów do komputerów.",
    h1Heading: "Kalkulator Płynnej Typografii CSS Clamp",
    shortIntro: "Twórz nowoczesne responsywne interfejsy z płynną typografią bez konieczności pisania dziesiątek statycznych media queries.",
    features: ["Automatyczne obliczanie nachylenia (slope) i punktu przecięcia w rem/vw", "Interaktywny wykres krzywej skalowania w czasie rzeczywistym", "Dowolne ustawianie minimalnej i maksymalnej szerokości ekranu", "Gotowy do skopiowania kod właściwości CSS"],
    howToUseSteps: ["Wprowadź minimalny i maksymalny rozmiar fontu w px lub rem", "Ustaw początkową i końcową szerokość ekranu (viewport)", "Przeanalizuj wyliczony wykres skalowania", "Skopiuj wygenerowaną funkcję CSS clamp()"]
  },
  "words-to-time-calculator": {
    name: "Kalkulator Słów na Czas Czytania i Mówienia",
    description: "Oblicz szacowany czas czytania oraz wystąpienia (przemowy) na podstawie liczby słów lub wklejonego tekstu.",
    seoTitle: "Kalkulator Słów na Czas Czytania i Wystąpienia Online",
    metaDescription: "Sprawdź, ile minut zajmie przeczytanie lub wygłoszenie tekstu. Regulowana prędkość słów na minutę (WPM) dla przemówień i filmów.",
    h1Heading: "Kalkulator Słów na Czas Czytania i Mowy",
    shortIntro: "Precyzyjnie oszacuj czas trwania prezentacji, przemówień, artykułów i scenariuszy wideo na podstawie objętości tekstu.",
    features: ["Różne tryby tempa: czytanie po cichu, mowa powolna, normalna i szybka", "Obliczenia w czasie rzeczywistym w minutach i sekundach", "Jednoczesne zliczanie słów, znaków i akapitów", "Niezastąpione narzędzie dla prelegentów, podcasterów i autorów"],
    howToUseSteps: ["Wklej tekst lub scenariusz w polu głównym", "Wybierz tempo czytania lub mówienia (WPM)", "Zobacz natychmiast wyliczony czas trwania", "Dopasuj prędkość do swojego stylu wypowiedzi"]
  }
};

// ==========================================
// TURKISH (TR) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_TR: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "YAML - JSON ve JSON - YAML Dönüştürücü",
    description: "YAML ve JSON dosyalarını ve veri yapılarını hassas sözdizimi doğrulamasıyla anında birbirine dönüştürün.",
    seoTitle: "Ücretsiz YAML - JSON Dönüştürücü Online - JSON'ı YAML'a Çevirme",
    metaDescription: "YAML'ı JSON'a ve JSON'ı YAML'a online dönüştürün. Girinti kontrolü, dosya indirme ve güvenli tarayıcı içi işleme.",
    h1Heading: "Online YAML - JSON / JSON - YAML Dönüştürücü",
    shortIntro: "Yapılandırma dosyalarınızı otomatik sözdizimi tespiti ve temiz biçimlendirmeyle YAML ve JSON arasında dönüştürün.",
    features: ["Anlık çift yönlü dönüştürme (YAML <-> JSON)", "Gerçek zamanlı katı sözdizimi doğrulama", "Tüm veri tiplerini koruma (diziler, boolean, sayılar)", "Veri göndermeden %100 istemci tarafında güvenli çalışma"],
    howToUseSteps: ["YAML veya JSON kodunuzu giriş kutusuna yapıştırın", "İstediğiniz dönüştürme yönünü seçin", "Çıkış panelinde dönüştürülen yapıyı kontrol edin", "Sonucu kopyalayın veya dosya olarak indirin"]
  },
  "json-to-excel-converter": {
    name: "JSON - Excel ve CSV Dönüştürücü",
    description: "JSON dizilerini ve nesnelerini saniyeler içinde Microsoft Excel (.xlsx) tablolarına ve CSV dosyalarına dönüştürün.",
    seoTitle: "JSON - Excel Dönüştürücü Online - JSON'ı XLSX ve CSV'ye Çevir",
    metaDescription: "Karmaşık JSON verilerini ücretsiz olarak indirilebilir Excel (.xlsx) dosyalarına ve düzenli CSV tablolarına çevirin.",
    h1Heading: "Online JSON - Excel / CSV Dönüştürücü",
    shortIntro: "API yanıtlarını ve iç içe geçmiş JSON nesnelerini veri analizi için hazır Excel çalışma sayfalarına aktarın.",
    features: ["İç içe geçmiş JSON yapılarını otomatik düzleştirme", "Doğrudan Microsoft Excel (.xlsx) biçiminde dışa aktarma", "Alternatif CSV formatında indirme seçeneği", "İndirme öncesi etkileşimli tablo önizlemesi"],
    howToUseSteps: ["JSON dizinizi veya verinizi editöre yapıştırın", "Otomatik oluşturulan tablo önizlemesini inceleyin", "Excel (.xlsx) veya CSV formatını seçin", "Tablo dosyanızı hemen indirin"]
  },
  "curl-to-fetch-converter": {
    name: "cURL - Fetch (JavaScript) Dönüştürücü",
    description: "Terminaldeki cURL komutlarını web uygulamalarınızda kullanıma hazır modern JavaScript fetch() koduna dönüştürün.",
    seoTitle: "cURL - Fetch Dönüştürücü Online - cURL'ı JS Fetch'e Çevirme",
    metaDescription: "cURL komutlarını anında yerel JavaScript fetch() çağrılarına veya async/await fonksiyonlarına çevirin.",
    h1Heading: "Online cURL - JavaScript Fetch Dönüştürücü",
    shortIntro: "Postman veya terminalden kopyaladığınız cURL komutlarını başlıkları ve gövdesiyle temiz JavaScript fetch koduna dönüştürün.",
    features: ["Tüm HTTP metodlarını destekleme (GET, POST, PUT, DELETE, PATCH)", "Başlık ve yetkilendirme belirteçlerini otomatik eşleme", "Modern ve temiz async/await kodu üretme", "JSON gövdeleri ve form verileriyle tam uyumluluk"],
    howToUseSteps: ["Kopyaladığınız cURL komutunu metin alanına yapıştırın", "JavaScript fetch() kodu anında oluşturulacaktır", "Promises veya async/await kod stilini seçin", "Kod parçacığını projenize kopyalayın"]
  },
  "diff-checker": {
    name: "Metin ve Kod Fark Karşılaştırıcı (Diff Checker)",
    description: "Eklenen, silinen ve değiştirilen kısımları renkli olarak görmek için iki metni veya kod dosyasını satır satır karşılaştırın.",
    seoTitle: "Metin ve Kod Fark Karşılaştırıcı Online - Diff Checker",
    metaDescription: "İki metni veya kod dosyasını yan yana karşılaştırın. Değiştirilen, silinen ve eklenen satırlar için renkli vurgulama.",
    h1Heading: "Online Metin ve Kod Karşılaştırıcı (Diff Checker)",
    shortIntro: "Bir belgenin veya kaynak kodun iki sürümü arasındaki kesin farkları net ve renkli bir görünümle anında tespit edin.",
    features: ["Hassas satır satır ve kelime kelime karşılaştırma", "Yan yana (Split) ve birleşik (Unified) görünüm modları", "Sezgisel renk kodlaması: yeşil (eklenen), kırmızı (silinen)", "Tespit edilen değişikliklerin detaylı istatistiği"],
    howToUseSteps: ["Orijinal metni sol panele yapıştırın", "Değiştirilmiş metni sağ panele yapıştırın", "Metinleri Karşılaştır butonuna tıklayın", "Renkle vurgulanan farkları inceleyin"]
  },
  "html-to-markdown": {
    name: "HTML - Markdown Dönüştürücü",
    description: "Biçimlendirilmiş HTML kodunu tabloları, listeleri, bağlantıları ve başlıkları koruyarak temiz Markdown (.md) metnine dönüştürün.",
    seoTitle: "HTML - Markdown Dönüştürücü Online - HTML'i MD'ye Çevirme",
    metaDescription: "HTML kodunu temiz Markdown metnine dönüştürün. Tablolar, alıntılar, kod blokları ve resimler desteklenir.",
    h1Heading: "Online HTML - Markdown Dönüştürücü",
    shortIntro: "Web sayfası içeriklerini veya HTML etiketlerini bloglar ve belgeler için standart Markdown dokümanlarına hızla çevirin.",
    features: ["Gereksiz HTML etiketlerini otomatik temizleme", "GitHub Flavored Markdown (GFM) sözdizimine tam destek", "Dil etiketli kod bloklarını koruma", "Tek tıkla kopyalama veya .md dosyası olarak indirme"],
    howToUseSteps: ["HTML kodunuzu giriş alanına yapıştırın", "Markdown'a dönüşüm anında gerçekleşir", "Oluşturulan önizlemeyi kontrol edin", "Markdown metnini kopyalayın"]
  },
  "markdown-to-html": {
    name: "Markdown - HTML Dönüştürücü",
    description: "Markdown (.md) metinlerini canlı görsel önizleme eşliğinde anlamsal HTML koduna dönüştürün.",
    seoTitle: "Markdown - HTML Dönüştürücü Online - MD'yi HTML'e Çevirme",
    metaDescription: "Markdown dosyalarını anlamsal HTML koduna dönüştürün. Bloglar, web siteleri ve dokümantasyon için temiz yapı.",
    h1Heading: "Online Markdown - HTML Dönüştürücü",
    shortIntro: "Markdown metni yazın veya yapıştırın, anında canlı önizlemeyle birlikte biçimlendirilmiş HTML kodunu alın.",
    features: ["GitHub Flavored Markdown (GFM) ile tam uyumluluk", "Temiz ve anlamsal HTML5 kodu üretimi", "Yazarken anlık görsel canlı önizleme", "Biçimli veya sıkıştırılmış HTML kopyalama seçenekleri"],
    howToUseSteps: ["Markdown metninizi editöre yazın veya yapıştırın", "Canlı önizlemeyi ve üretilen HTML kodunu görün", "Gerekirse çıktı biçimlendirme ayarlarını yapın", "Oluşturulan HTML kodunu kopyalayın"]
  },
  "css-clamp-calculator": {
    name: "CSS Clamp Hesaplayıcı (Akışkan Tipografi)",
    description: "Farklı ekran genişlikleri arasında akıcı ve duyarlı yazı boyutları ve boşluklar oluşturmak için CSS clamp() değerlerini hesaplayın.",
    seoTitle: "CSS Clamp Hesaplayıcı Online - Akışkan Tipografi ve Boşluklar",
    metaDescription: "Mobilden masaüstüne sorunsuz ölçeklenen duyarlı yazı boyutları ve kenar boşlukları için CSS clamp(min, val, max) kodları üretin.",
    h1Heading: "Akışkan Tipografi CSS Clamp Hesaplayıcı",
    shortIntro: "Sayısız statik medya sorgusu yazmak zorunda kalmadan akıcı tipografiyle modern duyarlı tasarımlar oluşturun.",
    features: ["Eğim (slope) ve kesişim noktasının rem/vw cinsinden otomatik hesabı", "Gerçek zamanlı etkileşimli ölçeklendirme grafiği", "Minimum ve maksimum ekran genişliklerini özelleştirme", "Doğrudan kopyalanabilir CSS kod çıktısı"],
    howToUseSteps: ["Minimum ve maksimum yazı boyutunu px veya rem cinsinden girin", "Başlangıç ve bitiş ekran genişliklerini (viewport) belirleyin", "Hesaplanan ölçeklendirme eğrisini inceleyin", "Oluşturulan CSS clamp() fonksiyonunu kopyalayın"]
  },
  "words-to-time-calculator": {
    name: "Kelime Sayısından Okuma ve Konuşma Süresi Hesaplayıcı",
    description: "Kelime sayısına veya girilen metne göre tahmini okuma süresini ve konuşma (hitap) süresini dakika ve saniye olarak hesaplayın.",
    seoTitle: "Kelime Sayısından Okuma ve Konuşma Süresi Hesaplama Online",
    metaDescription: "Bir metnin okunmasının veya konuşulmasının kaç dakika süreceğini hesaplayın. Konuşmalar ve videolar için ayarlanabilir DKK hızı.",
    h1Heading: "Kelime Sayısından Okuma ve Konuşma Süresi Hesaplayıcı",
    shortIntro: "Metin hacmine göre sunumların, konuşmaların, blog yazılarının ve video senaryolarının süresini tam olarak tahmin edin.",
    features: ["Ayarlanabilir hızlar: içten okuma, yavaş, normal ve hızlı konuşma", "Dakika ve saniye cinsinden anlık süre hesaplama", "Kelime, karakter ve paragraf sayısını aynı anda sayma", "Konuşmacılar, podcast yayıncıları ve yazarlar için vazgeçilmez"],
    howToUseSteps: ["Metninizi veya senaryonuzu ana alana yapıştırın", "İstediğiniz okuma veya konuşma hızını (DKK) seçin", "Tahmini süreyi anında ekranda görün", "Hızı kendi sunum tarzınıza göre uyarlayın"]
  }
};
