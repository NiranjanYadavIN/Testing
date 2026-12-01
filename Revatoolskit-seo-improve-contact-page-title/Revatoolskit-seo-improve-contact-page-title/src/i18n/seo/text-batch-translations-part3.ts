import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// DUTCH (NL) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_NL: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Woorden- en Tekenteller",
    description: "Tel woorden, tekens, zinnen, alinea's, leestijd en spreektijd in realtime.",
    seoTitle: "Gratis Online Woordenteller - Tekens, Zinnen & Leestijd",
    metaDescription: "Analyseer uw tekst direct: tel exact het aantal woorden, tekens (met/zonder spaties), zinnen en geschatte leestijd.",
    h1Heading: "Online Woorden- en Tekenteller",
    shortIntro: "Nauwkeurige realtime tekstanalyse voor schrijvers, studenten en SEO-specialisten.",
    features: [
      "Tellen van woorden en tekens met en zonder spaties",
      "Automatische detectie van zinnen, alinea's en zoekwoorddichtheid",
      "Berekening van geschatte lees- en spreektijd",
      "100% veilige verwerking in uw browser zonder dataverkeer"
    ],
    howToUseSteps: [
      "Typ of plak uw tekst in het invoerveld.",
      "Zie de statistieken direct bijwerken tijdens het typen.",
      "Bekijk geavanceerde gegevens zoals leestijd en tekstdichtheid."
    ]
  },
  "case-converter": {
    name: "Hoofdletters en Kleine Letters Converter",
    description: "Zet tekst om naar HOOFDLETTERS, kleine letters, Titel Case, camelCase, snake_case en kebab-case.",
    seoTitle: "Tekst Hoofdletters en Kleine Letters Converter Online",
    metaDescription: "Verander direct de lettergrootte van uw tekst: hoofdletters, kleine letters, titels, camelCase, snake_case en alternerend.",
    h1Heading: "Hoofdletters & Kleine Letters Converter",
    shortIntro: "Formatteer elke tekst of code-identificatie in verschillende typografische stijlen met één klik.",
    features: [
      "Standaardstijlen: HOOFDLETTERS, kleine letters, Titelstijl, Zinsbegin",
      "Ontwikkelaarsformaten: camelCase, PascalCase, snake_case, kebab-case",
      "Speciale stijlen: aLtErNeReNd en Omgekeerde tekst",
      "Kopieer met één klik naar het klembord"
    ],
    howToUseSteps: [
      "Plak uw tekst in het invoerveld.",
      "Klik op de knop van de gewenste stijl.",
      "Kopieer de getransformeerde tekst direct."
    ]
  },
  "diff-checker": {
    name: "Tekstvergelijker (Diff Checker)",
    description: "Vergelijk twee teksten of codebestanden en markeer verschillen, toevoegingen en verwijderingen regel voor regel.",
    seoTitle: "Gratis Online Tekstvergelijker - Diff Checker voor Tekst & Code",
    metaDescription: "Ontdek direct verschillen tussen twee tekstversies of codefragmenten met duidelijke kleurmarkeringen.",
    h1Heading: "Online Tekst- en Codevergelijker",
    shortIntro: "Visuele diff-tool voor het inspecteren van verschillen tussen documentversies en broncode.",
    features: [
      "Zij-aan-zij weergave (Split) of gecombineerde weergave (Inline)",
      "Markering op regel- en karakterniveau",
      "Opties om spaties en hoofdlettergevoeligheid te negeren",
      "100% lokale verwerking in de browser voor maximale privacy"
    ],
    howToUseSteps: [
      "Plaats de originele tekst links en de gewijzigde versie rechts.",
      "Kies de gesplitste of gecombineerde weergave.",
      "Bekijk de toegevoegde (groen) en verwijderde (rood) segmenten."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Lorem Ipsum Generator",
    description: "Genereer aangepaste dummy-tekst per alinea, zin, woord of lijst voor mockups en ontwerpen.",
    seoTitle: "Lorem Ipsum Generator Online - Dummy Tekst voor Designers",
    metaDescription: "Genereer eenvoudig Lorem Ipsum placeholder-tekst voor webdesign, drukwerk en typografische ontwerpen.",
    h1Heading: "Lorem Ipsum Dummy Tekst Generator",
    shortIntro: "Genereer klassieke of met HTML opgemaakte neptekst voor uw ontwerpvoorstellen en lay-outs.",
    features: [
      "Flexibele generatie op basis van alinea's, zinnen, woorden of lijsten",
      "Optie om te starten met 'Lorem ipsum dolor sit amet...'",
      "Optionele HTML-tags (<p>, <ul>, <li>)",
      "Snelle kopieerknop voor efficiënt werken"
    ],
    howToUseSteps: [
      "Selecteer het gewenste aantal en het eenheidstype.",
      "Schakel eventueel HTML-opmaak in of uit.",
      "Klik op 'Genereren' en kopieer de placeholder-tekst."
    ]
  },
  "markdown-editor": {
    name: "Markdown Editor & Live Voorvertoning",
    description: "Realtime Markdown-editor met gesynchroniseerde live preview, GitHub Flavour-ondersteuning en HTML-export.",
    seoTitle: "Gratis Online Markdown Editor - Live Preview & HTML Export",
    metaDescription: "Schrijf en formatteer Markdown met een gesplitste live preview. Ondersteunt tabellen, takenlijsten en schone HTML-export.",
    h1Heading: "Markdown Editor met Live Voorvertoning",
    shortIntro: "Schrijf technische documentatie, notities en artikelen in Markdown met directe visuele weergave.",
    features: [
      "Realtime preview met gesynchroniseerd scrollen",
      "Volledige ondersteuning voor GitHub Flavored Markdown (GFM)",
      "Syntax-highlighting in codeblokken",
      "Export naar .md-bestand, schone HTML of directe kopie"
    ],
    howToUseSteps: [
      "Schrijf uw Markdown-tekst in het linkervenster.",
      "Zie het gerenderde resultaat direct in het rechtervenster.",
      "Gebruik de knoppenbalk voor snelle opmaak of exporteer naar HTML."
    ]
  },
  "slug-generator": {
    name: "URL Slug Generator",
    description: "Converteer titels en zinnen naar schone, SEO-vriendelijke URL-slugs zonder speciale tekens of accenten.",
    seoTitle: "URL Slug Generator Online - SEO Vriendelijke Links Maken",
    metaDescription: "Maak schone, leesbare URL's voor artikelen en webpagina's door accenten, symbolen en spaties te verwijderen.",
    h1Heading: "SEO URL Slug Generator",
    shortIntro: "Zet elke titel om in een zoekmachinevriendelijke web-URL met automatische karakter-normalisatie.",
    features: [
      "Automatische verwijdering van accenten en speciale tekens",
      "Aanpasbare scheidingstekens (koppelteken, liggend streepje, enz.)",
      "Automatische omzetting naar kleine letters",
      "Met één klik kopiëren naar het klembord"
    ],
    howToUseSteps: [
      "Plak de titel in het invoerveld.",
      "Kies het gewenste scheidingsteken (standaard koppelteken '-').",
      "Kopieer de gegenereerde slug voor gebruik in uw CMS."
    ]
  },
  "remove-duplicate-lines": {
    name: "Dubbele Regels Verwijderen",
    description: "Schoon tekstlijsten op door herhaalde regels te verwijderen, met sorteeropties en witruimte-opschoning.",
    seoTitle: "Dubbele Regels Verwijderen Online - Tekstlijsten Opschonen",
    metaDescription: "Verwijder direct dubbele regels uit tekstbestanden, e-maillijsten of datasets. Sorteer op alfabet en wis lege regels.",
    h1Heading: "Dubbele Regels uit Tekst Verwijderen",
    shortIntro: "Schoon grote hoeveelheden data, URL's of zoekwoorden op door dubbele regels snel en nauwkeurig te verwijderen.",
    features: [
      "Hoofdlettergevoelig of -ongevoelig vergelijken",
      "Automatisch alfabetisch sorteren (A-Z / Z-A) of volgorde behouden",
      "Verwijderen van lege regels en overtollige spaties",
      "Statistieken over oorspronkelijke, verwijderde en unieke regels"
    ],
    howToUseSteps: [
      "Plak uw lijst met duplicaten in het tekstvak.",
      "Stel de gewenste instellingen voor sortering en hoofdletters in.",
      "Kopieer de opgeschoonde lijst met unieke items."
    ]
  },
  "character-frequency-counter": {
    name: "Karakter- & Letterfrequentie Analyser",
    description: "Analyseer de frequentie en verdeling van elke letter, cijfer, symbool en spatie in uw tekst met grafieken en tabellen.",
    seoTitle: "Karakter Frequentie Teller Online - Letterstatistieken & Analyse",
    metaDescription: "Ontdek hoe vaak elk teken voorkomt in uw tekst. Met percentages, overzichtelijke tabellen en interactieve grafieken.",
    h1Heading: "Karakter- en Letterfrequentie Analyser",
    shortIntro: "Tekstanalyse-tool voor taalkunde, cryptografie en tekstoptimalisatie om tekenverdeling te onderzoeken.",
    features: [
      "Gedetailleerde tabel met absolute aantallen en percentages",
      "Visuele staafdiagram van de frequentieverdeling",
      "Filters om hoofdletters, spaties of leestekens te negeren",
      "Exporteer de resultaten naar tabel of CSV"
    ],
    howToUseSteps: [
      "Voer de te analyseren tekst in het editorveld in.",
      "Pas de filters voor hoofdletters en speciale tekens aan.",
      "Bekijk de frequentietabel en het verdelingsdiagram."
    ]
  },
  "binary-to-text": {
    name: "Binair naar Tekst Converter",
    description: "Zet binaire code (0 en 1) om in leesbare tekst (ASCII/UTF-8) en vertaal normale tekst naar binaire code.",
    seoTitle: "Binair naar Tekst & Tekst naar Binair Converter Online",
    metaDescription: "Vertaal 8-bits binaire code eenvoudig naar leesbare tekst of zet woorden en zinnen direct om in binaire getallenreeksen.",
    h1Heading: "Binair naar Tekst en Tekst naar Binair Converter",
    shortIntro: "Vertaal binaire bytes naar begrijpelijke tekst en vice versa voor educatieve en ontwikkeldoeleinden.",
    features: [
      "Realtime bidirectionele conversie (Binair ⇄ Tekst)",
      "Ondersteuning voor 8-bits blokken met of zonder spatiescheiding",
      "Validatie van binaire invoer met duidelijke foutmeldingen",
      "Volledige UTF-8 ondersteuning voor internationale tekens"
    ],
    howToUseSteps: [
      "Plak de binaire code of typ tekst in het juiste invoerveld.",
      "Kies de conversierichting en het byte-scheidingsteken.",
      "Kopieer het geconverteerde resultaat direct."
    ]
  },
  "hex-to-text": {
    name: "Hexadecimaal naar Tekst Converter",
    description: "Converteer hexadecimale waarden naar leesbare tekst en codeer tekst naar hexadecimale tekenreeksen.",
    seoTitle: "Hex naar Tekst & Tekst naar Hex Converter Online",
    metaDescription: "Decodeer hexadecimale waarden naar UTF-8 tekst of converteer elke tekststring naar een schone hex-code.",
    h1Heading: "Hexadecimaal naar Tekst Converter Online",
    shortIntro: "Handige tool voor ontwikkelaars om hexadecimale reeksen snel om te zetten naar leesbare tekst en omgekeerd.",
    features: [
      "Bidirectionele conversie (Hexadecimaal ⇄ Tekst)",
      "Voorvoegselopties (0x, \\x of gescheiden door spaties)",
      "Volledige compatibiliteit met speciale tekens en emoji's in UTF-8",
      "Realtime validatie van geldige hexadecimale tekens"
    ],
    howToUseSteps: [
      "Voer de hex-code of tekst in het invoerveld in.",
      "Selecteer het gewenste uitvoerformaat en de scheidingstekens.",
      "Kopieer de geconverteerde data met één klik."
    ]
  },
  "morse-code-translator": {
    name: "Morsecode Vertaler",
    description: "Vertaal tekst naar morsecode met audio-weergave of decodeer punten en strepen naar leesbare tekst.",
    seoTitle: "Morsecode Vertaler Online met Audio - Tekst & Signalen",
    metaDescription: "Vertaal tekst naar internationale morsecode met geluid. Decodeer punten en strepen snel naar letters.",
    h1Heading: "Morsecode Vertaler met Geluidsspeler",
    shortIntro: "Codeer en decodeer internationale morsecode met instelbare audiosignalen en een overzichtelijke alfabet-referentietabel.",
    features: [
      "Bidirectionele vertaling (Tekst ⇄ Morsecode)",
      "Audiospeler met instelbare snelheid (WPM) en toonfrequentie",
      "Volledige referentietabel voor letters, cijfers en tekens in morse",
      "Ondersteuning voor standaard leestekens"
    ],
    howToUseSteps: [
      "Typ uw tekst of voer morsecode in (. en -).",
      "Klik op 'Afspelen' om het audiosignaal van de morsecode te beluisteren.",
      "Kopieer de vertaling naar uw klembord."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Caesarcijfer Codeerder & Decodeerder",
    description: "Versleutel en ontsleutel berichten met het klassieke Caesarcijfer (verschuiving 1 tot 25) en brute-force analyse.",
    seoTitle: "Caesarcijfer Online - Versleutelen, Ontsleutelen & Brute Force",
    metaDescription: "Versleutel en kraak berichten met het klassieke Caesar-verschuivingscijfer. Met instelbare shift en 25-staps brute force tabel.",
    h1Heading: "Caesarcijfer: Versleuteling & Ontsleuteling",
    shortIntro: "Klassiek cryptografisch hulpmiddel voor het coderen, decoderen en analyseren van alfabetische verschuivingscijfers.",
    features: [
      "Instelbare verschuiving van 1 tot 25 posities (inclusief ROT13)",
      "Brute-force modus die alle 25 mogelijke verschuivingen tegelijk toont",
      "Behoud van hoofdletters, kleine letters en leestekens",
      "Educatieve uitleg over de werking van het historische algoritme"
    ],
    howToUseSteps: [
      "Voer het bericht in dat u wilt versleutelen of ontsleutelen.",
      "Stel het aantal verschuivingsposities (Shift) in.",
      "Kopieer het resultaat of gebruik de brute-force tabel om de sleutel te vinden."
    ]
  }
,
  "text-to-file": {
    name: "Tekstbestand Maker (.TXT)",
    description: "Maak, bewerk en download platte tekstbestanden (.txt) rechtstreeks in uw browser met realtime statistieken en automatisch opslaan.",
    seoTitle: "Tekst naar TXT Bestand Maken - Gratis Online | RevaTools Kit",
    metaDescription: "Maak, bewerk en download .txt bestanden direct in uw browser. Snel, veilig, privé, met realtime woordenteller en automatische conceptopslag.",
    h1Heading: "Tekstbestand Maker & .TXT Generator Online",
    shortIntro: "Maak, bewerk en download platte tekstbestanden (.txt) direct vanuit uw browser zonder software-installatie.",
    features: [
      "Directe .TXT download met universele UTF-8 codering.",
      "Realtime tekststatistieken: woorden, tekens, regels en bestandsgrootte.",
      "Automatische lokale conceptopslag zodat u nooit werk verliest.",
      "100% privé & in de browser: uw teksten verlaten uw apparaat nooit."
    ],
    howToUseSteps: [
      "Typ of plak uw tekst in de online editor.",
      "Pas desgewenst de bestandsnaam aan in het daarvoor bestemde veld.",
      "Bekijk direct de statistieken van woorden en tekens.",
      "Klik op 'Opslaan als .TXT' om het bestand direct te downloaden."
    ],
    benefits: [
      "Geen installatie nodig: werkt direct op computer, tablet en telefoon.",
      "Volledige privacy: alle verwerking vindt lokaal plaats zonder serveruploads.",
      "Universeel compatibel met Windows, Mac, Linux, Android en iOS."
    ],
    useCases: [
      "Snel notities maken en exporteren als schone platte tekst.",
      "Configuratiebestanden of logboeknotities voor ontwikkelaars maken.",
      "To-do lijsten en concepten opslaan zonder zware opmaak."
    ],
    faqs: [
      {
        question: "Is de tekstbestandmaker gratis te gebruiken?",
        answer: "Ja, de tool is 100% gratis, onbeperkt en vereist geen registratie."
      },
      {
        question: "Zijn mijn gegevens veilig?",
        answer: "Absoluut. Alles gebeurt lokaal in uw browser en niets wordt naar een server gestuurd."
      }
    ]
  }
};

// ==========================================
// POLISH (PL) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_PL: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Licznik Słów i Znaków",
    description: "Liczy słowa, znaki, zdania, akapity, czas czytania i czas mowy w czasie rzeczywistym.",
    seoTitle: "Licznik Słów Online Za Darmo - Znaki, Zdania i Czas Czytania",
    metaDescription: "Analizuj tekst natychmiast: dokładna liczba słów, znaków (ze spacjami i bez), zdań, akapitów i szacowany czas czytania.",
    h1Heading: "Licznik Słów i Znaków Online",
    shortIntro: "Precyzyjne narzędzie do analizy tekstu w czasie rzeczywistym dla pisarzy, studentów i specjalistów SEO.",
    features: [
      "Zliczanie słów oraz znaków ze spacjami i bez spacji",
      "Wykrywanie zdań, akapitów i gęstości słów kluczowych",
      "Szacowanie czasu czytania po cichu i na głos",
      "W 100% bezpieczne przetwarzanie w przeglądarce bez wysyłania danych"
    ],
    howToUseSteps: [
      "Wpisz lub wklej tekst do pola edytora.",
      "Obserwuj aktualizację statystyk na bieżąco podczas pisania.",
      "Sprawdź szczegółowe wskaźniki, takie jak czas czytania i gęstość słów."
    ]
  },
  "case-converter": {
    name: "Konwerter Wielkości Liter",
    description: "Zmieniaj wielkość liter: WIELKIE LITERY, małe litery, Jak W Tytule, camelCase, snake_case i kebab-case.",
    seoTitle: "Konwerter Wielkości Liter Online - Duże i Małe Litery",
    metaDescription: "Zmieniaj rejestr liter w tekście błyskawicznie: wersaliki, małe litery, kapitalizacja słów, camelCase, snake_case i naprzemiennie.",
    h1Heading: "Konwerter Wielkości Liter w Tekście",
    shortIntro: "Formatuj dowolny tekst lub nazwy zmiennych w kodzie na różne style typograficzne za jednym kliknięciem.",
    features: [
      "Style standardowe: WIELKIE LITERY, małe litery, Jak w tytule, Pierwsza w zdaniu",
      "Formaty programistyczne: camelCase, PascalCase, snake_case, kebab-case",
      "Style specjalne: nApRzEmIeNnIe i Tekst odwrócony",
      "Kopiowanie do schowka jednym kliknięciem"
    ],
    howToUseSteps: [
      "Wklej tekst do pola wejściowego.",
      "Kliknij przycisk z wybranym stylem wielkości liter.",
      "Skopiuj przekonwertowany tekst bezpośrednio do schowka."
    ]
  },
  "diff-checker": {
    name: "Porównywarka Tekstów (Diff Checker)",
    description: "Porównaj dwa teksty lub pliki z kodem z wyróżnieniem różnic, dodanych i usuniętych linii.",
    seoTitle: "Porównywarka Tekstów Online Za Darmo - Diff Checker Kodu i Tekstu",
    metaDescription: "Znajdź różnice między dwoma wersjami tekstu lub kodu źródłowego z czytelnym podświetleniem modyfikacji.",
    h1Heading: "Narzędzie do Porównywania Tekstów i Kodu Online",
    shortIntro: "Wizualne narzędzie diff do precyzyjnej inspekcji zmian między wersjami dokumentów i kodu źródłowego.",
    features: [
      "Widok obok siebie (Split) lub widok połączony (Inline)",
      "Wyróżnianie na poziomie całych linii oraz pojedynczych znaków",
      "Opcje ignorowania spacji oraz wielkości liter",
      "Przetwarzanie w 100% lokalne w przeglądarce gwarantujące poufność"
    ],
    howToUseSteps: [
      "Wklej oryginalny tekst po lewej stronie, a wersję zmienioną po prawej.",
      "Wybierz widok dzielony lub jednokolumnowy.",
      "Sprawdź dodane (zielone) i usunięte (czerwone) fragmenty."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Generator Lorem Ipsum",
    description: "Generuj spersonalizowany tekst zastępczy według liczby akapitów, zdań, słów lub list do makiet i projektów.",
    seoTitle: "Generator Lorem Ipsum Online - Tekst Zaślepkujący dla Projektantów",
    metaDescription: "Generuj teksty zastępcze Lorem Ipsum do makiet stron internetowych, projektów graficznych i prób typograficznych.",
    h1Heading: "Generator Tekstu Zastępczego Lorem Ipsum",
    shortIntro: "Twórz klasyczny lub sformatowany znacznikami HTML tekst zaślepkowy do projektów graficznych i makiet.",
    features: [
      "Elastyczne generowanie według akapitów, zdań, słów lub list",
      "Opcja rozpoczęcia od tradycyjnego 'Lorem ipsum dolor sit amet...'",
      "Opcjonalne formatowanie znacznikami HTML (<p>, <ul>, <li>)",
      "Szybki przycisk kopiowania do schowka"
    ],
    howToUseSteps: [
      "Wybierz liczbę i typ jednostek (akapity, słowa itp.).",
      "Włącz lub wyłącz znaczniki HTML według potrzeb.",
      "Kliknij 'Generuj' i skopiuj wygenerowany tekst."
    ]
  },
  "markdown-editor": {
    name: "Edytor Markdown z Podglądem Na Żywo",
    description: "Edytor Markdown w czasie rzeczywistym ze zsynchronizowanym podglądem na żywo, obsługą GitHub Flavour i eksportem HTML.",
    seoTitle: "Darmowy Edytor Markdown Online - Podgląd na Żywo & Eksport HTML",
    metaDescription: "Pisz i formatuj dokumenty w Markdown z podglądem na żywo. Obsługa tabel, list zadań i czystego eksportu do HTML.",
    h1Heading: "Edytor Markdown z Podglądem w Czasie Rzeczywistym",
    shortIntro: "Twórz dokumentację techniczną, artykuły i notatki w formacie Markdown z natychmiastowym podglądem wizualnym.",
    features: [
      "Podgląd w czasie rzeczywistym ze zsynchronizowanym przewijaniem",
      "Pełna obsługa formatu GitHub Flavored Markdown (GFM)",
      "Podświetlanie składni w blokach kodu programistycznego",
      "Eksport do pliku .md, czystego kodu HTML lub bezpośrednie kopiowanie"
    ],
    howToUseSteps: [
      "Wpisz tekst w formacie Markdown w lewym panelu edytora.",
      "Obserwuj sformatowany wynik w prawym oknie w czasie rzeczywistym.",
      "Użyj paska narzędzi do formatowania lub wyeksportuj wynik do HTML."
    ]
  },
  "slug-generator": {
    name: "Generator Slugów URL",
    description: "Konwertuj tytuły i zdania na czytelne, przyjazne dla SEO slugi URL z polskimi znakami diakrytycznymi.",
    seoTitle: "Generator Slugów URL Online - Przyjazne Linki SEO",
    metaDescription: "Twórz czyste i czytelne adresy URL dla swoich artykułów i stron internetowych, usuwając polskie ogonki, symbole i spacje.",
    h1Heading: "Generator Slugów URL dla SEO",
    shortIntro: "Zamieniaj tytuły na zoptymalizowane pod wyszukiwarki adresy internetowe z automatyczną konwersją polskich znaków.",
    features: [
      "Automatyczna zamiana polskich znaków (ą->a, ę->e, ś->s, ć->c itp.)",
      "Konfigurowalne separatory (myślnik, podkreślenie lub własny znak)",
      "Automatyczna konwersja na małe litery i usuwanie znaków specjalnych",
      "Kopiowanie gotowego sluga jednym kliknięciem"
    ],
    howToUseSteps: [
      "Wklej tytuł artykułu lub frazę do pola tekstowego.",
      "Wybierz preferowany separator (domyślnie myślnik '-').",
      "Skopiuj wygenerowany slug do swojego systemu CMS."
    ]
  },
  "remove-duplicate-lines": {
    name: "Usuwanie Duplikatów Linii",
    description: "Oczyszczaj listy tekstowe z powtarzających się linii z opcją sortowania alfabetycznego i usuwania pustych wierszy.",
    seoTitle: "Usuwanie Duplikatów Linii Online - Czyszczenie List Tekstowych",
    metaDescription: "Błyskawicznie usuwaj powtarzające się linie z list adresów e-mail, danych lub słów kluczowych. Sortowanie alfabetyczne i czyszczenie spacji.",
    h1Heading: "Usuwanie Powtarzających się Linii w Tekście",
    shortIntro: "Oczyszczaj duże bazy danych, listy URL lub słów kluczowych, usuwając duplikaty szybko i precyzyjnie.",
    features: [
      "Opcja uwzględniania lub ignorowania wielkości liter (Case Sensitive)",
      "Automatyczne sortowanie alfabetyczne (A-Z / Z-A) lub zachowanie kolejności",
      "Usuwanie pustych linii i obcinanie zbędnych spacji",
      "Statystyki: początkowa liczba linii, usunięte duplikaty i unikalne wpisy"
    ],
    howToUseSteps: [
      "Wklej listę zawierającą powtórzenia do pola tekstowego.",
      "Dostosuj opcje wielkości liter i sortowania.",
      "Skopiuj oczyszczoną listę z unikalnymi wierszami."
    ]
  },
  "character-frequency-counter": {
    name: "Analizator Częstotliwości Znaków",
    description: "Analizuj częstotliwość występowania i rozkład każdej litery, cyfry, symbolu i spacji w tekście z wykresami.",
    seoTitle: "Licznik Częstotliwości Znaków Online - Statystyka Liter i Znaków",
    metaDescription: "Sprawdź, jak często poszczególne litery i znaki pojawiają się w Twoim tekście. Czytelna tabela procentowa i wykres słupkowy.",
    h1Heading: "Analizator Częstotliwości Znaków i Liter",
    shortIntro: "Narzędzie analizy tekstu dla lingwistyki, kryptografii i optymalizacji treści pisanych.",
    features: [
      "Szczegółowa tabela z liczbą wystąpień i udziałem procentowym każdego znaku",
      "Wizualny wykres słupkowy rozkładu częstotliwości",
      "Filtry ignorowania wielkości liter, spacji lub znaków interpunkcyjnych",
      "Eksport wyników do formatu tabeli lub pliku CSV"
    ],
    howToUseSteps: [
      "Wpisz lub wklej tekst do analizy w edytorze.",
      "Dostosuj filtry wielkich liter i znaków specjalnych.",
      "Sprawdź tabelę częstotliwości i wykres procentowy."
    ]
  },
  "binary-to-text": {
    name: "Konwerter Kodu Binarnego na Tekst",
    description: "Konwertuj kod binarny (0 i 1) na czytelny tekst (ASCII/UTF-8) oraz tłumacz zwykły tekst na kod binarny.",
    seoTitle: "Konwerter Kod Binarny na Tekst & Tekst na Binarny Online",
    metaDescription: "Przetłumacz 8-bitowy kod binarny na czytelny tekst lub zamień słowa i zdania na sekwencje zer i jedynek.",
    h1Heading: "Konwerter Kodu Binarnego na Tekst i Tekstu na Binarny",
    shortIntro: "Tłumacz sekwencje bajtów binarnych na zrozumiałe litery i odwrotnie do celów edukacyjnych i programistycznych.",
    features: [
      "Konwersja dwukierunkowa w czasie rzeczywistym (Binarny ⇄ Tekst)",
      "Obsługa bloków 8-bitowych z rozdzieleniem spacjami lub ciągłych",
      "Walidacja danych binarnych z wykrywaniem błędnych znaków",
      "Pełna obsługa polskich znaków diakrytycznych w standardzie UTF-8"
    ],
    howToUseSteps: [
      "Wklej ciąg binarny lub wpisz tekst w odpowiednim polu.",
      "Wybierz kierunek konwersji i separator bajtów.",
      "Skopiuj przekonwertowany wynik jednym kliknięciem."
    ]
  },
  "hex-to-text": {
    name: "Konwerter Szesnastkowy na Tekst (Hex)",
    description: "Konwertuj wartości szesnastkowe (HEX) na czytelny tekst i koduj teksty do formatu szesnastkowego.",
    seoTitle: "Konwerter Hex na Tekst & Tekst na Szesnastkowy Online",
    metaDescription: "Dekoduj wartości szesnastkowe na tekst UTF-8 lub zamieniaj dowolny ciąg znaków na uporządkowany kod HEX.",
    h1Heading: "Konwerter Szesnastkowy (HEX) na Tekst Online",
    shortIntro: "Narzędzie programistyczne do szybkiego tłumaczenia ciągów szesnastkowych na czytelny tekst i odwrotnie.",
    features: [
      "Konwersja dwukierunkowa (Szesnastkowy ⇄ Tekst)",
      "Opcje prefiksów (0x, \\x lub oddzielone spacjami)",
      "Pełna obsługa polskich znaków i emotikonów w UTF-8",
      "Walidacja poprawności znaków szesnastkowych w czasie rzeczywistym"
    ],
    howToUseSteps: [
      "Wprowadź kod szesnastkowy lub tekst do konwersji.",
      "Wybierz format wyjściowy i separatory.",
      "Skopiuj przekonwertowane dane do schowka."
    ]
  },
  "morse-code-translator": {
    name: "Tłumacz Kodu Morse'a",
    description: "Tłumacz tekst na kod Morse'a z odtwarzaczem dźwięku lub dekoduj kropki i kreski na czytelny tekst.",
    seoTitle: "Tłumacz Kodu Morse'a Online z Dźwiękiem - Tekst i Sygnały",
    metaDescription: "Przetłumacz tekst na międzynarodowy kod Morse'a i odsłuchaj sygnał dźwiękowy. Szybko dekoduj kropki i kreski na litery.",
    h1Heading: "Tłumacz Kodu Morse'a z Odtwarzaczem Audio",
    shortIntro: "Koduj i dekoduj międzynarodowy kod Morse'a z generatorem sygnałów dźwiękowych i tabelą alfabetu Morse'a.",
    features: [
      "Tłumaczenie dwukierunkowe Tekst ⇄ Kod Morse'a",
      "Odtwarzacz audio z regulacją tempa (WPM) i częstotliwości dźwięku",
      "Kompletna tabela referencyjna alfabetu i cyfr w kodzie Morse'a",
      "Obsługa standardowych znaków interpunkcyjnych"
    ],
    howToUseSteps: [
      "Wpisz tekst lub wprowadź kod Morse'a (. i -).",
      "Kliknij 'Odtwórz', aby usłyszeć sygnał dźwiękowy wiadomości.",
      "Skopiuj przetłumaczony tekst do schowka."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Szyfr Cezara - Szyfrowanie i Deszyfrowanie",
    description: "Szyfruj i deszyfruj wiadomości klasycznym szyfrem przesuwającym Cezara (przesunięcie 1-25) z analizą brute-force.",
    seoTitle: "Szyfr Cezara Online - Szyfrowanie, Deszyfrowanie & Brute Force",
    metaDescription: "Zaszyfruj i odszyfruj wiadomości za pomocą szyfru Cezara. Regulowane przesunięcie oraz pełna tabela próby 25 kombinacji.",
    h1Heading: "Szyfr Cezara: Kodowanie i Dekodowanie",
    shortIntro: "Klasyczne narzędzie kryptograficzne do szyfrowania, łamania i analizowania szyfrów przesunięcia alfabetycznego.",
    features: [
      "Regulowane przesunięcie od 1 do 25 pozycji (w tym ROT13)",
      "Tryb brute force prezentujący wszystkie 25 możliwych przesunięć naraz",
      "Zachowanie wielkości liter i znaków interpunkcyjnych",
      "Wyjaśnienie zasady działania historycznego algorytmu podstawieniowego"
    ],
    howToUseSteps: [
      "Wpisz tekst, który chcesz zaszyfrować lub odszyfrować.",
      "Wybierz liczbę pozycji przesunięcia (Shift).",
      "Skopiuj wynik lub skorzystaj z tabeli brute-force, aby znaleźć właściwy klucz."
    ]
  }
,
  "text-to-file": {
    name: "Kreator Plików Tekstowych (.TXT)",
    description: "Twórz, edytuj i pobieraj pliki czystego tekstu (.txt) bezpośrednio w przeglądarce ze statystykami na żywo i automatycznym zapisem.",
    seoTitle: "Kreator Plików TXT Online Za Darmo | RevaTools Kit",
    metaDescription: "Twórz, edytuj i pobieraj pliki .txt natychmiast w przeglądarce. Szybko, bezpiecznie, bez rejestracji i z licznikiem słów na żywo.",
    h1Heading: "Kreator Plików Tekstowych i Generator .TXT",
    shortIntro: "Twórz, edytuj i natychmiast pobieraj pliki zwykłego tekstu (.txt) bezpośrednio w przeglądarce bez instalowania oprogramowania.",
    features: [
      "Błyskawiczne pobieranie w formacie .TXT z uniwersalnym kodowaniem UTF-8.",
      "Statystyki w czasie rzeczywistym: słowa, znaki, linie i rozmiar pliku.",
      "Automatyczny lokalny zapis wersji roboczej.",
      "100% prywatności: Twoje teksty nigdy nie opuszczają Twojej przeglądarki."
    ],
    howToUseSteps: [
      "Wpisz lub wklej tekst w edytorze online.",
      "Wpisz żądaną nazwę pliku w polu nazwy.",
      "Sprawdź na żywo liczbę słów, znaków i rozmiar pliku.",
      "Kliknij 'Zapisz jako .TXT', aby natychmiast pobrać plik na urządzenie."
    ],
    benefits: [
      "Bez instalacji: działa od razu na komputerach, tabletach i telefonach.",
      "Pełna prywatność: przetwarzanie w 100% lokalne bez wysyłania danych na serwery.",
      "Zgodność ze wszystkimi systemami operacyjnymi."
    ],
    useCases: [
      "Szybkie notatki i eksport do czystego tekstu bez formatowania.",
      "Tworzenie plików konfiguracyjnych i notatek dla programistów.",
      "Zapisywanie list zadań i szkiców bez zbędnych stylów."
    ],
    faqs: [
      {
        question: "Czy korzystanie z tego narzędzia jest bezpłatne?",
        answer: "Tak, narzędzie jest w 100% darmowe, bez limitów i bez rejestracji."
      },
      {
        question: "Czy moje teksty są bezpieczne?",
        answer: "Całkowicie. Cały proces odbywa się lokalnie w Twojej przeglądarce."
      }
    ]
  }
};

// ==========================================
// TURKISH (TR) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_TR: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Kelime ve Karakter Sayacı",
    description: "Gerçek zamanlı olarak kelime, karakter, cümle, paragraf, okuma süresi ve konuşma süresini hesaplayın.",
    seoTitle: "Ücretsiz Online Kelime Sayacı - Karakter, Cümle ve Okuma Süresi",
    metaDescription: "Metninizi anında analiz edin: boşluklu/boşluksuz karakter sayısı, kelime, cümle, paragraf ve tahmini okuma süresi.",
    h1Heading: "Online Kelime ve Karakter Sayacı",
    shortIntro: "Yazarlar, öğrenciler ve SEO uzmanları için hassas ve anlık gerçek zamanlı metin analiz aracı.",
    features: [
      "Boşluklu ve boşluksuz kelime ve karakter sayımı",
      "Cümle, paragraf ve anahtar kelime yoğunluğu tespiti",
      "Sessiz okuma ve sesli konuşma süresi tahmini",
      "Sunucuya veri göndermeden tarayıcıda %100 güvenli işlem"
    ],
    howToUseSteps: [
      "Metninizi yazın veya düzenleyici alanına yapıştırın.",
      "Yazarken sayaçların anlık olarak güncellendiğini görün.",
      "Okuma süresi ve kelime dağılımı gibi detaylı istatistikleri inceleyin."
    ]
  },
  "case-converter": {
    name: "Büyük / Küçük Harf Dönüştürücü",
    description: "Metinleri BÜYÜK HARF, küçük harf, Başlık Düzeni, camelCase, snake_case ve kebab-case formatlarına dönüştürün.",
    seoTitle: "Büyük Küçük Harf Dönüştürücü Online - Metin Formatları",
    metaDescription: "Metinlerinizin harf boyutunu kolayca değiştirin: büyük harf, küçük harf, başlık düzeni, camelCase, snake_case ve dalgalı yazı.",
    h1Heading: "Metin Büyük & Küçük Harf Dönüştürücü",
    shortIntro: "Herhangi bir metni veya kod değişken adını tek tıkla farklı tipografik stillere dönüştürün.",
    features: [
      "Standart stiller: BÜYÜK HARF, küçük harf, Başlık Formatı, Cümle düzeni",
      "Geliştirici formatları: camelCase, PascalCase, snake_case, kebab-case",
      "Özel stiller: dAlGaLı yAzI ve Ters Metin",
      "Tek tıkla panoya hızlı kopyalama"
    ],
    howToUseSteps: [
      "Metninizi giriş kutusuna yapıştırın.",
      "Uygulamak istediğiniz harf düzeni butonuna tıklayın.",
      "Dönüştürülen metni doğrudan panoya kopyalayın."
    ]
  },
  "diff-checker": {
    name: "Metin Karşılaştırma (Diff Checker)",
    description: "İki metni veya kod dosyasını karşılaştırarak farkları, eklenen ve silinen satırları renklerle inceleyin.",
    seoTitle: "Ücretsiz Online Metin Karşılaştırma - Diff Checker Kod & Metin",
    metaDescription: "İki metin veya kod sürümü arasındaki farkları hızlıca tespit edin. Eklenen ve silinen kısımları renkli vurgularla görüntüleyin.",
    h1Heading: "Online Metin ve Kod Karşılaştırma Aracı",
    shortIntro: "Belgeler ve kaynak kodları arasındaki değişiklikleri ve farkları incelemek için görsel diff aracı.",
    features: [
      "Yan yana görünüm (Split) veya birleşik görünüm (Inline)",
      "Satır ve tekil karakter düzeyinde detaylı fark vurgulama",
      "Boşlukları ve büyük/küçük harf farklarını yok sayma seçenekleri",
      "Gizliliğinizi koruyan %100 istemci taraflı güvenli çalışma"
    ],
    howToUseSteps: [
      "Orijinal metni sol kutuya, güncellenmiş metni sağ kutuya yapıştırın.",
      "Yan yana veya tek sütunlu karşılaştırma görünümünü seçin.",
      "Eklenen (yeşil) ve çıkarılan (kırmızı) kısımları kontrol edin."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Lorem Ipsum Üretici",
    description: "Tasarım ve mizanpajlar için paragraf, cümle, kelime veya liste sayısına göre sahte (dummy) metin oluşturun.",
    seoTitle: "Lorem Ipsum Oluşturucu Online - Tasarımcılar İçin Sahte Metin",
    metaDescription: "Web tasarım, baskı ve tipografi çalışmaları için özelleştirilebilir Lorem Ipsum dolgu metni üretin.",
    h1Heading: "Lorem Ipsum Sahte Metin Oluşturucu",
    shortIntro: "Görsel tasarımlarınız ve prototipleriniz için klasik veya HTML etiketli dolgu metinleri üretin.",
    features: [
      "Paragraf, cümle, kelime veya liste bazında esnek üretim",
      "Klasik 'Lorem ipsum dolor sit amet...' ile başlama seçeneği",
      "İsteğe bağlı HTML etiketleri ekleme (<p>, <ul>, <li>)",
      "Hızlı çalışma için tek tıkla kopyalama butonu"
    ],
    howToUseSteps: [
      "Miktarı ve birim türünü (paragraf, kelime vb.) belirleyin.",
      "İhtiyacınıza göre HTML etiketlerini etkinleştirin veya kapatın.",
      "'Oluştur' butonuna basın ve metni projenize kopyalayın."
    ]
  },
  "markdown-editor": {
    name: "Markdown Düzenleyici ve Canlı Önizleme",
    description: "Eşzamanlı canlı önizleme, GitHub Flavour desteği ve temiz HTML dışa aktarma özellikli Markdown editörü.",
    seoTitle: "Ücretsiz Online Markdown Editörü - Canlı Önizleme & HTML Çıktı",
    metaDescription: "Markdown belgelerinizi canlı önizleme ile yazın ve biçimlendirin. Tabloları, görev listelerini ve HTML çıktısını destekler.",
    h1Heading: "Canlı Önizlemeli Markdown Düzenleyici",
    shortIntro: "Teknik dokümanlar, makaleler ve notlar yazmak için anlık görsel çıktılı modern Markdown ortamı.",
    features: [
      "Senkronize kaydırmalı gerçek zamanlı canlı önizleme",
      "GitHub Flavored Markdown (GFM) sözdizimine tam uyumluluk",
      "Kod bloklarında renkli sözdizimi vurgulaması",
      ".md dosyası indirme, temiz HTML koduna dönüştürme ve kopyalama"
    ],
    howToUseSteps: [
      "Sol panelde Markdown sözdizimini kullanarak içeriğinizi yazın.",
      "Sağ panelde anında biçimlendirilmiş görsel sonucu takip edin.",
      "Araç çubuğunu kullanarak hızlı biçimlendirin veya HTML olarak aktarın."
    ]
  },
  "slug-generator": {
    name: "URL Slug Oluşturucu",
    description: "Başlık ve cümleleri Türkçe karakterleri dönüştürerek temiz, SEO dostu URL slug'larına çevirin.",
    seoTitle: "URL Slug Oluşturucu Online - SEO Uyumlu Bağlantılar",
    metaDescription: "Türkçe karakterleri (ç, ğ, ı, ö, ş, ü) ve sembolleri temizleyerek blog yazılarınız için SEO dostu kalıcı bağlantılar oluşturun.",
    h1Heading: "SEO Uyumlu URL Slug Oluşturucu",
    shortIntro: "Başlıkları arama motorlarının sevdiği temiz ve okunabilir web adreslerine otomatik olarak dönüştürün.",
    features: [
      "Türkçe karakterleri otomatik dönüştürme (ç->c, ğ->g, ı->i, ö->o, ş->s, ü->u)",
      "Özelleştirilebilir ayraçlar (tire '-', alt çizgi '_' vb.)",
      "Otomatik küçük harfe dönüştürme ve gereksiz bağlaçları temizleme",
      "Tek tıkla panoya kopyalama"
    ],
    howToUseSteps: [
      "Başlığınızı giriş kutusuna yapıştırın.",
      "İstediğiniz ayraç karakterini seçin (varsayılan: tire '-').",
      "Oluşturulan slug'ı web sitenizde kullanmak üzere kopyalayın."
    ]
  },
  "remove-duplicate-lines": {
    name: "Yinelenen Satırları Kaldırma",
    description: "Metin listelerindeki tekrar eden satırları kaldırın, alfabetik sıralayın ve boşlukları temizleyin.",
    seoTitle: "Tekrar Eden Satırları Silme Online - Metin Listesi Temizleyici",
    metaDescription: "E-posta listelerinizden veya veri tablolarınızdan yinelenen satırları anında temizleyin. Alfabetik sıralama ve boşluk temizleme.",
    h1Heading: "Metindeki Yinelenen Satırları Temizleme",
    shortIntro: "Büyük veri listeleri, URL listeleri veya kelime gruplarındaki mükerrer satırları hızla temizleyin.",
    features: [
      "Büyük/küçük harfe duyarlı veya duyarsız karşılaştırma seçeneği",
      "Otomatik alfabetik sıralama (A-Z / Z-A) veya orijinal sırayı koruma",
      "Boş satırları silme ve kenar boşluklarını kırpma",
      "Başlangıç satırı, silinen mükerrer sayısı ve kalan tekil satır istatistiği"
    ],
    howToUseSteps: [
      "Yinelenen satırlar içeren listenizi metin kutusuna yapıştırın.",
      "Sıralama ve büyük/küçük harf ayarlarını belirleyin.",
      "Temizlenen benzersiz satırları tek tıkla kopyalayın."
    ]
  },
  "character-frequency-counter": {
    name: "Karakter Frekansı Analizörü",
    description: "Metninizdeki her bir harf, rakam, sembol ve boşluğun kullanım sıklığını grafik ve tablolarla analiz edin.",
    seoTitle: "Karakter Kullanım Sıklığı Sayacı Online - Harf İstatistikleri",
    metaDescription: "Metninizde hangi harfin kaç kez geçtiğini ve yüzdesel oranını öğrenin. Görsel sütun grafiği ve detaylı istatistik tablosu.",
    h1Heading: "Karakter ve Harf Frekansı Analizörü",
    shortIntro: "Dilbilim, temel kriptografi ve metin analitiği için karakter dağılımını inceleyen gelişmiş araç.",
    features: [
      "Her karakter için adet ve yüzde oranını gösteren detaylı tablo",
      "Görsel frekans dağılımı sütun grafiği",
      "Büyük/küçük harf ayrımını, boşlukları veya noktalama işaretlerini yok sayma filtreleri",
      "Sonuçları tablo formatında kopyalama veya CSV olarak indirme"
    ],
    howToUseSteps: [
      "Analiz edilecek metni editör alanına girin.",
      "Büyük harf ve özel sembol filtrelerini ayarlayın.",
      "Karakter dağılım tablosunu ve grafiğini inceleyin."
    ]
  },
  "binary-to-text": {
    name: "İkili Kod (Binary) - Metin Dönüştürücü",
    description: "İkili kodları (0 ve 1) okunabilir metne (ASCII/UTF-8) çevirin veya normal metinleri ikili koda dönüştürün.",
    seoTitle: "Binary - Metin & Metin - İkili Kod Dönüştürücü Online",
    metaDescription: "8 bitlik ikili kodları (01000001...) anında metne çevirin veya cümlelerinizi binary kod dizilerine dönüştürün.",
    h1Heading: "İkili Kod (Binary) ve Metin Dönüştürücü",
    shortIntro: "0 ve 1'lerden oluşan ikili bayt dizilerini anlaşılır karakterlere ve tersine dönüştüren pratik araç.",
    features: [
      "Gerçek zamanlı iki yönlü dönüştürme (Binary ⇄ Metin)",
      "Boşluklu veya bitişik 8 bitlik blok formatı desteği",
      "Geçersiz ikili karakter tespiti ve hata uyarısı",
      "Türkçe karakterler için tam UTF-8 uyumluluğu"
    ],
    howToUseSteps: [
      "İkili kodu veya metni ilgili giriş kutusuna yapıştırın.",
      "Dönüşüm yönünü ve bayt ayraç karakterini belirleyin.",
      "Dönüştürülen sonucu anında kopyalayın."
    ]
  },
  "hex-to-text": {
    name: "Onaltılık (Hex) - Metin Dönüştürücü",
    description: "Onaltılık (Hexadecimal) dizeleri okunabilir metne dönüştürün veya metinleri Hex formatında kodlayın.",
    seoTitle: "Hex - Metin & Metin - Hexadecimal Dönüştürücü Online",
    metaDescription: "Hexadecimal değerleri UTF-8 metne çözün veya herhangi bir metni temiz Hex kodlarına dönüştürün.",
    h1Heading: "Hexadecimal - Metin Dönüştürücü Online",
    shortIntro: "Geliştiriciler için onaltılık kodlar ile okunabilir metin arasında hızlı çift yönlü çeviri aracı.",
    features: [
      "Çift yönlü dönüşüm (Hexadecimal ⇄ Metin)",
      "Önek seçenekleri (0x, \\x veya boşlukla ayrılmış)",
      "Türkçe karakterler ve emojilerle tam UTF-8 uyumluluğu",
      "Geçerli Hex karakterlerinin anlık doğrulaması"
    ],
    howToUseSteps: [
      "Hex kodunu veya metni giriş alanına yazın.",
      "Çıktı formatını ve ayraçları belirleyin.",
      "Dönüştürülen veriyi tek tıkla kopyalayın."
    ]
  },
  "morse-code-translator": {
    name: "Mors Alfabesi Çevirici",
    description: "Metinleri sesli oynatıcı ile Mors alfabesine çevirin veya nokta ve çizgileri okunabilir metne dönüştürün.",
    seoTitle: "Mors Alfabesi Çevirici Online (Sesli) - Metin & Sinyaller",
    metaDescription: "Metinleri uluslararası Mors alfabesine çevirip sesli olarak dinleyin. Nokta ve çizgileri kolayca metne dönüştürün.",
    h1Heading: "Ses Oynatıcılı Mors Alfabesi Çevirici",
    shortIntro: "Uluslararası Mors alfabesini sesli sinyal tonları ve referans tablosu ile şifreleyin ve çözün.",
    features: [
      "İki yönlü çeviri (Metin ⇄ Mors Alfabesi)",
      "Hız (WPM) ve sinyal tonu frekansı ayarlanabilir ses çalar",
      "Tüm harf ve rakamları içeren kapsamlı Mors referans tablosu",
      "Noktalama işaretleri desteği"
    ],
    howToUseSteps: [
      "Metninizi yazın veya Mors kodunu (. ve -) girin.",
      "Mors kodunun sesli sinyalini dinlemek için 'Oynat' butonuna basın.",
      "Çevrilen sonucu panoya kopyalayın."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Sezar Şifreleme ve Deşifreleme",
    description: "Mesajları klasik Sezar Şifrelemesi (1-25 kaydırma) ile şifreleyin, çözün ve kaba kuvvet (brute-force) ile analiz edin.",
    seoTitle: "Sezar Şifreleme Online - Şifrele, Deşifre Et & Brute Force",
    metaDescription: "Sezar kaydırmalı şifreleme yöntemiyle gizli mesajlar oluşturun veya çözün. Ayarlanabilir kaydırma ve 25 kombinasyonlu brute-force tablosu.",
    h1Heading: "Sezar Şifreleme ve Deşifreleme Aracı",
    shortIntro: "Alfabetik kaydırma yöntemiyle çalışan tarihi Sezar şifresi için şifreleme, çözme ve analiz aracı.",
    features: [
      "1 ila 25 pozisyon arasında ayarlanabilir kaydırma (ROT13 dahil)",
      "25 olası kaydırmanın tamamını aynı anda gösteren kaba kuvvet (brute-force) modu",
      "Büyük/küçük harfleri ve noktalama işaretlerini koruma seçeneği",
      "Tarihi şifreleme algoritmasının çalışma prensibi anlatımı"
    ],
    howToUseSteps: [
      "Şifrelemek veya çözmek istediğiniz mesajı girin.",
      "Kaydırma miktarını (Shift) belirleyin.",
      "Sonucu kopyalayın veya doğru anahtarı bulmak için kaba kuvvet tablosundan faydalanın."
    ]
  }
,
  "text-to-file": {
    name: "Metin Dosyası Oluşturucu (.TXT)",
    description: "Gerçek zamanlı istatistikler ve otomatik taslak kaydetme özelliğiyle doğrudan tarayıcınızda düz metin (.txt) dosyaları oluşturun, düzenleyin ve indirin.",
    seoTitle: "Metin Dosyası Oluşturucu - Ücretsiz Online .TXT İndir | RevaTools Kit",
    metaDescription: "Tarayıcınızda anında .txt metin dosyaları oluşturun, düzenleyin ve indirin. Hızlı, güvenli, kayıt gerektirmez ve kelime sayacı içerir.",
    h1Heading: "Online Metin Dosyası Oluşturucu & .TXT Kaydedici",
    shortIntro: "Yazılım yüklemeye gerek kalmadan doğrudan tarayıcınızda düz metin (.txt) dosyaları oluşturun, düzenleyin ve anında indirin.",
    features: [
      "Evrensel UTF-8 kodlamasıyla anında .TXT dosya indirme.",
      "Gerçek zamanlı kelime, karakter, satır ve dosya boyutu takibi.",
      "Çalışmalarınızı kaybetmemeniz için otomatik yerel taslak kaydı.",
      "%100 gizli ve güvenli: metniniz asla tarayıcınız dışına çıkmaz."
    ],
    howToUseSteps: [
      "Metninizi online düzenleyiciye yazın veya yapıştırın.",
      "Dosya adı alanında istediğiniz dosya adını belirleyin.",
      "Gerçek zamanlı kelime sayısını ve dosya boyutunu kontrol edin.",
      "Dosyayı anında indirmek için 'TXT Olarak Kaydet' düğmesine tıklayın."
    ],
    benefits: [
      "Kurulum gerekmez: masaüstü, tablet veya mobilde doğrudan çalışır.",
      "Tam gizlilik: sunucuya yükleme yapılmaz, her şey cihazınızda işlenir.",
      "Tüm işletim sistemleriyle evrensel uyumluluk."
    ],
    useCases: [
      "Hızlı notlar alıp temiz düz metin olarak dışa aktarma.",
      "Geliştiriciler için yapılandırma dosyaları ve kod notları oluşturma.",
      "Görev listelerini ve taslakları karmaşık biçimlendirmeler olmadan kaydetme."
    ],
    faqs: [
      {
        question: "Bu metin dosyası oluşturucu ücretsiz mi?",
        answer: "Evet, hiçbir ücret, abonelik veya sınır olmadan %100 ücretsizdir."
      },
      {
        question: "Metin verilerim güvende mi?",
        answer: "Kesinlikle evet. Tüm işlemler cihazınızın tarayıcısında yerel olarak gerçekleşir."
      }
    ]
  }
};

// ==========================================
// VIETNAMESE (VI) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_VI: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "Đếm Số Từ và Ký Tự",
    description: "Đếm số từ, ký tự, câu, đoạn văn, ước tính thời gian đọc và thời gian nói theo thời gian thực.",
    seoTitle: "Bộ Đếm Từ Online Miễn Phí - Ký Tự, Đoạn Văn & Thời Gian Đọc",
    metaDescription: "Phân tích văn bản tức thì: đếm chính xác số từ, ký tự (có/không có khoảng trắng), câu, đoạn văn và thời gian đọc.",
    h1Heading: "Bộ Đếm Số Từ và Ký Tự Trực Tuyến",
    shortIntro: "Công cụ phân tích văn bản thời gian thực chính xác dành cho nhà văn, học sinh và chuyên gia SEO.",
    features: [
      "Đếm số từ và ký tự có hoặc không bao gồm khoảng trắng",
      "Tự động tính số câu, số đoạn văn và mật độ từ khóa",
      "Ước tính thời gian đọc thầm và thời gian đọc diễn thuyết",
      "Xử lý trực tiếp trên trình duyệt, an toàn và bảo mật thông tin"
    ],
    howToUseSteps: [
      "Nhập hoặc dán văn bản của bạn vào ô soạn thảo.",
      "Theo dõi các chỉ số thống kê cập nhật trực tiếp khi gõ.",
      "Xem chi tiết thời gian đọc và mật độ các từ ngữ."
    ]
  },
  "case-converter": {
    name: "Chuyển Đổi Chữ Hoa / Chữ Thường",
    description: "Chuyển đổi kiểu chữ: CHỮ HOA, chữ thường, Viết Hoa Đầu Từ, camelCase, snake_case và kebab-case.",
    seoTitle: "Chuyển Đổi Chữ Hoa Chữ Thường Online - Định Dạng Kiểu Chữ",
    metaDescription: "Đổi kiểu chữ văn bản nhanh chóng: chữ in hoa, in thường, viết hoa chữ cái đầu mỗi từ, camelCase, snake_case và so le.",
    h1Heading: "Công Cụ Chuyển Đổi Chữ Hoa & Chữ Thường",
    shortIntro: "Định dạng bất kỳ đoạn văn bản hoặc tên biến mã nguồn thành nhiều kiểu chữ khác nhau chỉ trong một cú nhấp.",
    features: [
      "Kiểu chữ tiêu chuẩn: CHỮ HOA, chữ thường, Viết Hoa Tiêu Đề, Viết hoa đầu câu",
      "Định dạng lập trình viên: camelCase, PascalCase, snake_case, kebab-case",
      "Kiểu đặc biệt: cHữ sO lE và Chữ Đảo Ngược",
      "Sao chép vào khay nhớ tạm nhanh chóng"
    ],
    howToUseSteps: [
      "Dán văn bản cần chuyển đổi vào ô nhập liệu.",
      "Nhấp vào nút kiểu chữ bạn mong muốn áp dụng.",
      "Sao chép văn bản đã chuyển đổi để sử dụng."
    ]
  },
  "diff-checker": {
    name: "So Sánh Văn Bản (Diff Checker)",
    description: "So sánh hai đoạn văn bản hoặc tệp mã nguồn và làm nổi bật các điểm khác biệt, phần thêm và phần xóa theo từng dòng.",
    seoTitle: "So Sánh Văn Bản Online Miễn Phí - Diff Checker Mã Nguồn & Text",
    metaDescription: "Tìm điểm khác biệt giữa hai phiên bản văn bản hoặc mã code với phần tô màu trực quan rõ ràng.",
    h1Heading: "Công Cụ So Sánh Văn Bản & Mã Nguồn Trực Tuyến",
    shortIntro: "Công cụ diff trực quan để kiểm tra các thay đổi và sự khác biệt giữa các phiên bản tài liệu hoặc mã nguồn.",
    features: [
      "Chế độ xem song song hai bên (Split) hoặc gộp chung (Inline)",
      "Tô màu khác biệt chi tiết đến từng dòng và từng ký tự",
      "Tùy chọn bỏ qua khoảng trắng thừa và phân biệt chữ hoa/thường",
      "Xử lý hoàn toàn trong trình duyệt đảm bảo tuyệt đối tính riêng tư"
    ],
    howToUseSteps: [
      "Dán văn bản gốc vào khung bên trái và phiên bản mới vào khung bên phải.",
      "Chọn chế độ xem song song hoặc một cột.",
      "Kiểm tra các phần được thêm vào (màu xanh) và phần bị xóa (màu đỏ)."
    ]
  },
  "lorem-ipsum-generator": {
    name: "Tạo Đoạn Văn Lorem Ipsum",
    description: "Tạo văn bản giả lập (dummy text) tùy chỉnh theo số đoạn, câu, từ hoặc danh sách cho thiết kế và dàn trang.",
    seoTitle: "Tạo Văn Bản Lorem Ipsum Online - Dummy Text Cho Thiết Kế",
    metaDescription: "Tạo đoạn văn bản giữ chỗ Lorem Ipsum linh hoạt cho thiết kế website, đồ họa và thử nghiệm kiểu chữ typography.",
    h1Heading: "Trình Tạo Đoạn Văn Mẫu Lorem Ipsum",
    shortIntro: "Tạo văn bản giữ chỗ kinh điển hoặc kèm thẻ HTML cho các bản mẫu giao diện và thiết kế ấn phẩm.",
    features: [
      "Tạo linh hoạt theo số đoạn văn, câu, từ hoặc danh sách gạch đầu dòng",
      "Tùy chọn luôn bắt đầu bằng câu quen thuộc 'Lorem ipsum dolor sit amet...'",
      "Định dạng tùy chọn với các thẻ HTML (<p>, <ul>, <li>)",
      "Nút sao chép tiện lợi giúp tiết kiệm thời gian làm việc"
    ],
    howToUseSteps: [
      "Chọn số lượng và đơn vị cần tạo (đoạn văn, từ, v.v.).",
      "Bật hoặc tắt thẻ HTML tùy theo nhu cầu dự án.",
      "Nhấp vào 'Tạo' và sao chép văn bản mẫu vào thiết kế của bạn."
    ]
  },
  "markdown-editor": {
    name: "Trình Soạn Thảo Markdown & Xem Trước Trực Tiếp",
    description: "Trình soạn thảo Markdown thời gian thực với bản xem trước song song, hỗ trợ chuẩn GitHub Flavour và xuất mã HTML.",
    seoTitle: "Trình Soạn Thảo Markdown Online Miễn Phí - Xem Trực Tiếp & Xuất HTML",
    metaDescription: "Viết và định dạng tài liệu Markdown với khung xem trước song song. Hỗ trợ bảng biểu, danh sách công việc và xuất HTML sạch.",
    h1Heading: "Trình Soạn Thảo Markdown Xem Trực Tiếp",
    shortIntro: "Soạn thảo tài liệu kỹ thuật, ghi chú và bài viết bằng Markdown với giao diện xem kết quả ngay lập tức.",
    features: [
      "Xem trước thời gian thực với tính năng cuộn trang đồng bộ",
      "Hỗ trợ đầy đủ cú pháp GitHub Flavored Markdown (GFM)",
      "Tô sáng cú pháp trong các khối mã lập trình",
      "Xuất ra tệp .md, mã HTML sạch hoặc sao chép nhanh"
    ],
    howToUseSteps: [
      "Soạn nội dung bằng cú pháp Markdown ở khung bên trái.",
      "Quan sát kết quả hiển thị định dạng ở khung bên phải ngay lập tức.",
      "Sử dụng thanh công cụ để định dạng nhanh hoặc xuất ra HTML."
    ]
  },
  "slug-generator": {
    name: "Tạo Slug URL Thân Thiện SEO",
    description: "Chuyển đổi tiêu đề và câu tiếng Việt có dấu thành slug URL không dấu sạch sẽ, tối ưu chuẩn SEO.",
    seoTitle: "Tạo URL Slug Online Miễn Phí - Tạo Đường Dẫn Chuẩn SEO",
    metaDescription: "Tạo liên kết URL chuẩn SEO cho bài viết và trang web bằng cách loại bỏ dấu tiếng Việt, ký tự đặc biệt và khoảng trắng thừa.",
    h1Heading: "Trình Tạo URL Slug Thân Thiện Với SEO",
    shortIntro: "Biến đổi các tiêu đề tiếng Việt thành đường dẫn URL không dấu sạch sẽ được công cụ tìm kiếm ưu tiên.",
    features: [
      "Tự động chuyển đổi tiếng Việt có dấu thành không dấu hoàn hảo",
      "Tùy chỉnh ký tự phân cách (dấu gạch ngang '-', gạch dưới '_', v.v.)",
      "Tự động chuyển thành chữ thường và lọc bỏ các từ dừng không cần thiết",
      "Sao chép slug vào bộ nhớ tạm chỉ với một cú nhấp"
    ],
    howToUseSteps: [
      "Dán tiêu đề bài viết vào ô nhập liệu.",
      "Chọn ký tự phân cách mong muốn (mặc định là dấu gạch ngang '-').",
      "Sao chép slug vừa tạo để gắn vào đường dẫn trang web của bạn."
    ]
  },
  "remove-duplicate-lines": {
    name: "Xóa Dòng Trùng Lặp",
    description: "Lọc và loại bỏ các dòng bị lặp lại trong danh sách văn bản, hỗ trợ sắp xếp theo bảng chữ cái và xóa dòng trống.",
    seoTitle: "Xóa Dòng Trùng Lặp Online - Làm Sạch Danh Sách Văn Bản",
    metaDescription: "Xóa nhanh các dòng bị trùng trong danh sách email, dữ liệu hoặc từ khóa. Sắp xếp thứ tự ABC và xóa khoảng trắng dư thừa.",
    h1Heading: "Công Cụ Xóa Dòng Trùng Lặp Trong Văn Bản",
    shortIntro: "Làm sạch danh sách dữ liệu, URL hoặc danh sách từ khóa lớn bằng cách loại bỏ các mục bị lặp lại chính xác.",
    features: [
      "Tùy chọn phân biệt hoặc không phân biệt chữ hoa/chữ thường",
      "Tự động sắp xếp theo thứ tự chữ cái (A-Z / Z-A) hoặc giữ nguyên thứ tự gốc",
      "Xóa dòng trống và loại bỏ khoảng trắng thừa đầu cuối",
      "Thống kê số dòng ban đầu, số dòng trùng bị xóa và số dòng duy nhất còn lại"
    ],
    howToUseSteps: [
      "Dán danh sách chứa các dòng bị trùng vào khung văn bản.",
      "Thiết lập các tùy chọn phân biệt chữ hoa và cách sắp xếp.",
      "Sao chép danh sách đã lọc sạch các mục duy nhất."
    ]
  },
  "character-frequency-counter": {
    name: "Phân Tích Tần Suất Ký Tự",
    description: "Phân tích tần suất xuất hiện và phân bổ của từng chữ cái, con số, ký hiệu và khoảng trắng với biểu đồ trực quan.",
    seoTitle: "Đếm Tần Suất Ký Tự Online - Thống Kê Chữ Cái & Tần Suất Xuất Hiện",
    metaDescription: "Khám phá số lần xuất hiện và tỷ lệ phần trăm của từng ký tự trong văn bản. Đi kèm bảng thống kê và biểu đồ cột trực quan.",
    h1Heading: "Phân Tích Tần Suất Xuất Hiện Ký Tự & Chữ Cái",
    shortIntro: "Công cụ phân tích văn bản cho ngôn ngữ học, mật mã học cơ bản và tối ưu hóa nội dung.",
    features: [
      "Bảng chi tiết số lần xuất hiện và tỷ lệ phần trăm của từng ký tự",
      "Biểu đồ cột trực quan thể hiện sự phân bổ tần suất",
      "Bộ lọc bỏ qua chữ hoa/thường, khoảng trắng hoặc dấu câu",
      "Xuất kết quả dưới dạng bảng hoặc tệp CSV"
    ],
    howToUseSteps: [
      "Nhập hoặc dán văn bản cần phân tích vào khung soạn thảo.",
      "Điều chỉnh các bộ lọc chữ hoa và ký tự đặc biệt.",
      "Xem bảng tần suất chi tiết và biểu đồ phân bổ tỷ lệ."
    ]
  },
  "binary-to-text": {
    name: "Chuyển Đổi Nhị Phân Sang Văn Bản",
    description: "Chuyển mã nhị phân (0 và 1) thành chữ viết đọc được (ASCII/UTF-8) và dịch văn bản thông thường sang mã nhị phân.",
    seoTitle: "Chuyển Mã Nhị Phân Sang Chữ & Chữ Sang Nhị Phân Online",
    metaDescription: "Dịch chuỗi mã nhị phân 8-bit thành văn bản có nghĩa hoặc mã hóa câu từ thành các dãy số 0 và 1 nhanh chóng.",
    h1Heading: "Chuyển Đổi Mã Nhị Phân và Văn Bản Hai Chiều",
    shortIntro: "Dịch các chuỗi byte nhị phân thành ký tự chữ viết và ngược lại cho mục đích học tập và lập trình.",
    features: [
      "Chuyển đổi hai chiều thời gian thực (Nhị phân ⇄ Văn bản)",
      "Hỗ trợ khối 8-bit có hoặc không có dấu cách ngăn cách",
      "Kiểm tra tính hợp lệ của mã nhị phân và báo lỗi khi có ký tự lạ",
      "Hỗ trợ đầy đủ tiếng Việt và các ký tự quốc tế UTF-8"
    ],
    howToUseSteps: [
      "Dán mã nhị phân hoặc gõ chữ vào ô nhập liệu tương ứng.",
      "Chọn hướng chuyển đổi và ký tự ngăn cách byte.",
      "Sao chép kết quả đã được chuyển đổi."
    ]
  },
  "hex-to-text": {
    name: "Chuyển Đổi Thập Lục Phân (Hex) Sang Văn Bản",
    description: "Chuyển đổi chuỗi Thập lục phân (Hexadecimal) sang văn bản đọc được và mã hóa văn bản thành mã Hex.",
    seoTitle: "Chuyển Đổi Hex Sang Văn Bản & Văn Bản Sang Hex Online",
    metaDescription: "Giải mã các giá trị thập lục phân sang văn bản UTF-8 hoặc chuyển bất kỳ đoạn chữ nào thành chuỗi mã Hex chuẩn xác.",
    h1Heading: "Chuyển Đổi Thập Lục Phân (HEX) Sang Văn Bản Online",
    shortIntro: "Công cụ dành cho lập trình viên để chuyển đổi qua lại giữa chuỗi Hex và văn bản đọc được.",
    features: [
      "Chuyển đổi hai chiều (Thập lục phân ⇄ Văn bản)",
      "Tùy chọn tiền tố (0x, \\x hoặc ngăn cách bằng khoảng trắng)",
      "Tương thích hoàn toàn với tiếng Việt có dấu và biểu tượng cảm xúc UTF-8",
      "Kiểm tra chuỗi Hex hợp lệ theo thời gian thực"
    ],
    howToUseSteps: [
      "Nhập chuỗi mã Hex hoặc văn bản cần chuyển đổi.",
      "Chọn định dạng đầu ra và ký tự phân cách.",
      "Sao chép dữ liệu đã chuyển đổi chỉ với một cú nhấp chuột."
    ]
  },
  "morse-code-translator": {
    name: "Trình Dịch Mã Morse",
    description: "Dịch văn bản sang mã Morse có phát âm thanh hoặc giải mã các chấm và gạch thành văn bản đọc được.",
    seoTitle: "Dịch Mã Morse Online Có Âm Thanh - Văn Bản & Tín Hiệu",
    metaDescription: "Dịch văn bản sang mã Morse quốc tế và lắng nghe âm thanh phát tín hiệu. Giải mã chấm gạch sang chữ cái nhanh chóng.",
    h1Heading: "Trình Dịch Mã Morse Có Trình Phát Âm Thanh",
    shortIntro: "Mã hóa và giải mã tín hiệu Morse quốc tế với âm thanh bíp có thể tùy chỉnh và bảng tra cứu chữ cái Morse đầy đủ.",
    features: [
      "Dịch hai chiều Văn bản ⇄ Mã Morse",
      "Trình phát âm thanh có thể tùy chỉnh tốc độ (WPM) và tần số âm",
      "Bảng tra cứu đầy đủ cho toàn bộ chữ cái và chữ số trong mã Morse",
      "Hỗ trợ các dấu câu thông dụng"
    ],
    howToUseSteps: [
      "Gõ văn bản hoặc nhập mã Morse (. và -).",
      "Nhấn nút 'Phát' để nghe tín hiệu âm thanh của mã Morse.",
      "Sao chép kết quả đã dịch vào bộ nhớ tạm."
    ]
  },
  "caesar-cipher-encoder": {
    name: "Mã Hóa & Giải Mã Caesar",
    description: "Mã hóa và giải mã thông điệp bằng phương pháp dịch chuyển Caesar cổ điển (dịch 1-25 ký tự) kèm bảng vét cạn (brute-force).",
    seoTitle: "Mật Mã Caesar Online - Mã Hóa, Giải Mã & Vét Cạn Brute-Force",
    metaDescription: "Mã hóa và giải mã tin nhắn bí mật bằng mật mã dịch chuyển Caesar. Tùy chỉnh bước dịch và bảng giải mã 25 trường hợp cùng lúc.",
    h1Heading: "Công Cụ Mã Hóa và Giải Mã Mật Mã Caesar",
    shortIntro: "Công cụ mật mã học cổ điển để mã hóa, giải mã và phá khóa thông điệp bằng phép dịch chuyển bảng chữ cái.",
    features: [
      "Tùy chỉnh bước dịch chuyển từ 1 đến 25 vị trí (bao gồm cả ROT13)",
      "Chế độ vét cạn (brute-force) hiển thị đồng thời cả 25 bước dịch có thể",
      "Tùy chọn giữ nguyên chữ hoa, chữ thường và dấu câu",
      "Giải thích nguyên lý hoạt động của thuật toán thay thế lịch sử"
    ],
    howToUseSteps: [
      "Nhập thông điệp bạn muốn mã hóa hoặc giải mã.",
      "Chọn số bước dịch chuyển chữ cái (Shift).",
      "Sao chép kết quả hoặc tra bảng brute-force để tìm chìa khóa giải mã."
    ]
  }
,
  "text-to-file": {
    name: "Tạo Tệp Văn Bản (.TXT)",
    description: "Tạo, chỉnh sửa và tải xuống tệp văn bản thuần (.txt) trực tiếp trên trình duyệt với thống kê thời gian thực và tự động lưu nháp.",
    seoTitle: "Tạo Tệp Văn Bản TXT Trực Tuyến Miễn Phí | RevaTools Kit",
    metaDescription: "Tạo, chỉnh sửa và tải tệp .txt tức thì trên trình duyệt. Nhanh chóng, bảo mật, miễn phí, tích hợp bộ đếm từ và ký tự thời gian thực.",
    h1Heading: "Công Cụ Tạo Tệp Văn Bản & Lưu .TXT Trực Tuyến",
    shortIntro: "Tạo, chỉnh sửa và tải xuống tệp văn bản thuần (.txt) ngay trên trình duyệt mà không cần cài đặt phần mềm.",
    features: [
      "Tải tệp .TXT tức thì với mã hóa chuẩn UTF-8 toàn cầu.",
      "Thống kê trực tiếp: đếm từ, ký tự, dòng và kích thước tệp.",
      "Tự động lưu bản nháp cục bộ để không bao giờ bị mất dữ liệu.",
      "Bảo mật 100%: văn bản của bạn không bao giờ gửi đến máy chủ."
    ],
    howToUseSteps: [
      "Nhập hoặc dán văn bản của bạn vào trình soạn thảo.",
      "Đặt tên tệp theo ý muốn tại ô Tên tệp.",
      "Theo dõi thống kê số từ và kích thước tệp thời gian thực.",
      "Nhấp vào 'Lưu dạng .TXT' để tải tệp về thiết bị ngay lập tức."
    ],
    benefits: [
      "Không cần cài đặt: hoạt động mượt mà trên máy tính, máy tính bảng và điện thoại.",
      "Bảo mật tuyệt đối: xử lý 100% trong trình duyệt thiết bị của bạn.",
      "Tương thích hoàn hảo với mọi hệ điều hành (Windows, macOS, Linux, iOS, Android)."
    ],
    useCases: [
      "Ghi chú nhanh và xuất ra tệp văn bản sạch.",
      "Tạo tệp cấu hình, nhật ký log hoặc ghi chú lập trình.",
      "Lưu danh sách công việc và bản nháp không bị dính định dạng rườm rà."
    ],
    faqs: [
      {
        question: "Công cụ này có hoàn toàn miễn phí không?",
        answer: "Có, công cụ miễn phí 100%, không giới hạn và không cần đăng ký tài khoản."
      },
      {
        question: "Dữ liệu của tôi có an toàn không?",
        answer: "Tuyệt đối an toàn. Tất cả quá trình xử lý đều diễn ra cục bộ trong trình duyệt của bạn."
      }
    ]
  }
};

// ==========================================
// KOREAN (KO) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_KO: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "글자수 및 단어수 세기",
    description: "실시간으로 글자수(공백 포함/제외), 단어수, 문장수, 문단수, 예상 읽기 시간 및 말하기 시간을 측정합니다.",
    seoTitle: "무료 온라인 글자수 세기 - 단어수, 문장수 & 읽기 시간 계산",
    metaDescription: "텍스트를 입력하는 즉시 공백 포함/제외 글자수, 단어수, 문장수, 문단수 및 예상 읽기 시간을 정밀하게 분석합니다.",
    h1Heading: "온라인 글자수 및 단어수 카운터",
    shortIntro: "자기소개서 작성, 레포트, 블로그 글 작성 및 SEO 최적화를 위한 실시간 정밀 텍스트 분석 도구입니다.",
    features: [
      "공백 포함 및 공백 제외 글자수, 단어수 동시 측정",
      "문장수, 문단수 자동 계산 및 주요 키워드 밀도 분석",
      "묵독 예상 읽기 시간 및 스피치 발표 소요 시간 산출",
      "서버로 데이터를 전송하지 않는 안전한 100% 브라우저 내 처리"
    ],
    howToUseSteps: [
      "편집기 영역에 텍스트를 직접 입력하거나 붙여넣습니다.",
      "타이핑하는 동안 실시간으로 갱신되는 카운터를 확인합니다.",
      "읽기 시간과 단어 통계 등 고급 분석 데이터를 확인합니다."
    ]
  },
  "case-converter": {
    name: "대문자 / 소문자 / 케이스 변환기",
    description: "영문 텍스트를 대문자, 소문자, 제목 형태, camelCase, snake_case, kebab-case 등 다양한 형식으로 일괄 변환합니다.",
    seoTitle: "영문 대소문자 변환기 온라인 - 대문자, 소문자, 케이스 변환",
    metaDescription: "영문 대소문자 일괄 변환: 전체 대문자, 전체 소문자, 단어 첫 글자 대문자, camelCase, snake_case 변환을 손쉽게 수행하세요.",
    h1Heading: "영문 대소문자 및 텍스트 케이스 변환기",
    shortIntro: "영문 텍스트나 프로그래밍 변수명을 원하는 표기법 스타일로 즉시 변환할 수 있습니다.",
    features: [
      "표준 서식: UPPERCASE(대문자), lowercase(소문자), Title Case, Sentence case",
      "개발자 표기법: camelCase, PascalCase, snake_case, kebab-case",
      "특수 서식: 교차 대소문자(aLtErNaTiNg) 및 텍스트 반전",
      "원클릭 클립보드 복사 기능"
    ],
    howToUseSteps: [
      "입력창에 변환할 영문 텍스트를 붙여넣습니다.",
      "원하는 변환 형식 버튼을 클릭합니다.",
      "변환된 텍스트를 클립보드에 복사하여 활용합니다."
    ]
  },
  "diff-checker": {
    name: "텍스트 차이 비교 (Diff Checker)",
    description: "두 개의 텍스트나 소스 코드 파일을 비교하여 변경, 추가, 삭제된 라인을 색상으로 시각화합니다.",
    seoTitle: "무료 온라인 텍스트 비교 도구 - Diff Checker 코드 & 텍스트",
    metaDescription: "두 텍스트 또는 코드 버전 간의 차이점을 즉시 찾아내고 추가된 부분과 삭제된 부분을 색상 하이라이트로 확인하세요.",
    h1Heading: "온라인 텍스트 및 코드 비교 도구",
    shortIntro: "문서의 수정 내역이나 소스 코드의 변경 사항을 명확하고 정밀하게 비교할 수 있는 시각적 Diff 도구입니다.",
    features: [
      "좌우 나란히 보기(Split) 및 통합 인라인(Inline) 보기 지원",
      "라인 단위 및 개별 글자 단위의 정밀한 차이점 강조",
      "공백 및 대소문자 차이 무시 옵션 제공",
      "완전한 개인정보 보호를 위한 100% 브라우저 로컬 처리"
    ],
    howToUseSteps: [
      "왼쪽 칸에 원본 텍스트를, 오른쪽 칸에 수정된 텍스트를 입력합니다.",
      "좌우 분할 또는 한 줄 통합 보기 모드를 선택합니다.",
      "추가된 내용(녹색)과 삭제된 내용(빨간색)을 확인합니다."
    ]
  },
  "lorem-ipsum-generator": {
    name: "로렘 입숨(Lorem Ipsum) 생성기",
    description: "웹 디자인, 출판, 시안 제작에 필요한 더미 텍스트(Lorem Ipsum)를 문단, 문장, 단어 수에 맞춰 생성합니다.",
    seoTitle: "로렘 입숨 생성기 온라인 - 디자이너를 위한 더미 텍스트",
    metaDescription: "웹사이트 레이아웃, 그래픽 시안 및 폰트 테스트에 필요한 Lorem Ipsum 더미 텍스트를 손쉽게 생성하세요.",
    h1Heading: "로렘 입숨(Lorem Ipsum) 더미 텍스트 생성기",
    shortIntro: "목업 디자인 및 프로토타입 시안에 필요한 표준 플레이스홀더 텍스트를 생성합니다.",
    features: [
      "문단, 문장, 단어, 리스트 단위별 유연한 생성 옵션",
      "'Lorem ipsum dolor sit amet...'으로 시작하는 기본 옵션",
      "HTML 태그(<p>, <ul>, <li>) 포함 출력 지원",
      "작업 효율을 높여주는 원클릭 빠른 복사 버튼"
    ],
    howToUseSteps: [
      "생성할 수량과 단위(문단, 단어 등)를 설정합니다.",
      "필요에 따라 HTML 태그 포함 여부를 지정합니다.",
      "'생성'을 누르고 생성된 더미 텍스트를 복사합니다."
    ]
  },
  "markdown-editor": {
    name: "마크다운 편집기 & 실시간 미리보기",
    description: "실시간 동기화 미리보기, GitHub Flavour 지원, HTML 내보내기 기능을 갖춘 마크다운 에디터입니다.",
    seoTitle: "무료 온라인 마크다운 에디터 - 실시간 미리보기 & HTML 변환",
    metaDescription: "좌우 분할 실시간 미리보기로 마크다운 문서를 작성하고 서식을 지정하세요. 표, 체크리스트 지원 및 HTML 변환 지원.",
    h1Heading: "실시간 미리보기를 지원하는 마크다운 에디터",
    shortIntro: "기술 문서, 개발 노트, 블로그 글 작성을 위한 즉각적인 렌더링 지원 온라인 마크다운 작성 환경입니다.",
    features: [
      "스크롤 동기화가 적용된 실시간 분할 미리보기",
      "GitHub Flavored Markdown (GFM) 문법 완벽 지원",
      "코드 블록에 대한 구문 강조(Syntax Highlighting)",
      ".md 파일 저장, 깨끗한 HTML 변환 및 원클릭 복사"
    ],
    howToUseSteps: [
      "왼쪽 에디터 창에 마크다운 문법으로 내용을 작성합니다.",
      "오른쪽 미리보기 창에서 실시간으로 렌더링되는 서식을 확인합니다.",
      "툴바를 사용하여 서식을 빠르게 적용하거나 HTML로 내보냅니다."
    ]
  },
  "slug-generator": {
    name: "URL 슬러그(Slug) 생성기",
    description: "문서 제목이나 문구를 SEO에 최적화된 깔끔한 영문 URL 슬러그로 자동 변환합니다.",
    seoTitle: "URL 슬러그 생성기 온라인 - SEO 친화적인 클린 URL 만들기",
    metaDescription: "블로그 글과 웹페이지를 위한 깔끔하고 읽기 쉬운 URL 슬러그를 생성하세요. 특수문자와 공백을 정리하여 검색엔진에 최적화합니다.",
    h1Heading: "SEO 최적화 URL 슬러그 생성기",
    shortIntro: "제목 텍스트를 검색엔진이 선호하는 영문 소문자와 하이픈으로 구성된 클린 URL 슬러그로 변환합니다.",
    features: [
      "특수문자, 기호, 불필요한 공백 자동 제거 및 정규화",
      "구분 기호 맞춤 설정(하이픈 '-', 언더스코어 '_' 등)",
      "영문 소문자 자동 변환 및 불용어 필터링 옵션",
      "원클릭 클립보드 복사 지원"
    ],
    howToUseSteps: [
      "입력창에 제목이나 문구를 붙여넣습니다.",
      "원하는 구분 기호를 선택합니다 (기본값: 하이픈 '-').",
      "생성된 슬러그를 복사하여 블로그나 웹사이트 경로에 적용합니다."
    ]
  },
  "remove-duplicate-lines": {
    name: "중복 줄(행) 제거 도구",
    description: "텍스트 목록에서 중복된 줄을 찾아 제거하고, 가나다/알파벳 정렬 및 빈 줄 정리를 수행합니다.",
    seoTitle: "중복 줄 제거기 온라인 - 텍스트 목록 정리 및 정렬",
    metaDescription: "이메일 목록이나 데이터에서 겹치는 중복 줄을 즉시 제거하세요. 가나다순 정렬과 빈 줄 삭제를 지원합니다.",
    h1Heading: "텍스트 중복 줄(행) 제거 및 정리 도구",
    shortIntro: "대량의 데이터 목록, URL 주소, 키워드 목록에서 중복 항목을 빠르고 정확하게 정리합니다.",
    features: [
      "대소문자 구분(Case Sensitive) 여부 설정 옵션",
      "가나다/알파벳 자동 정렬(오름차순/내림차순) 또는 원본 순서 유지",
      "빈 줄 자동 제거 및 앞뒤 공백(Trim) 정리",
      "원본 줄 수, 삭제된 중복 수, 고유한 줄 수 통계 제공"
    ],
    howToUseSteps: [
      "중복이 포함된 텍스트 목록을 입력창에 붙여넣습니다.",
      "정렬 방식과 대소문자 구분 옵션을 설정합니다.",
      "중복이 제거된 고유 목록을 한 번에 복사합니다."
    ]
  },
  "character-frequency-counter": {
    name: "글자 빈도수 분석기",
    description: "텍스트에 포함된 각 글자, 숫자, 기호, 공백의 출현 빈도와 백분율을 표와 그래프로 정밀 분석합니다.",
    seoTitle: "글자 출현 빈도수 분석기 온라인 - 문자 통계 및 분포",
    metaDescription: "텍스트 내 각 문자의 등장 횟수와 비율을 확인하세요. 인터랙티브 막대 그래프와 상세 통계 표를 제공합니다.",
    h1Heading: "문자 및 글자 출현 빈도수 분석기",
    shortIntro: "언어학 연구, 기본 암호 분석, 텍스트 구성 통계를 확인하기 위한 문자 빈도 분석 도구입니다.",
    features: [
      "문자별 절대 출현 횟수와 구성 비율(%)을 나타내는 상세 표",
      "빈도 분포를 시각적으로 보여주는 막대 그래프",
      "대소문자 통합, 공백 및 문장부호 제외 필터 기능",
      "분석 결과 표 복사 및 CSV 파일 내보내기 지원"
    ],
    howToUseSteps: [
      "분석할 텍스트를 에디터 영역에 입력합니다.",
      "대소문자 구분 및 특수문자 제외 필터를 설정합니다.",
      "글자별 빈도 통계 표와 그래프를 확인합니다."
    ]
  },
  "binary-to-text": {
    name: "2진수 ⇄ 텍스트 변환기",
    description: "2진수 코드(0과 1)를 읽을 수 있는 텍스트(UTF-8/ASCII)로 변환하거나 일반 텍스트를 2진수로 변환합니다.",
    seoTitle: "2진수 텍스트 변환기 온라인 - 바이너리 ⇄ 문자열 상호 변환",
    metaDescription: "8비트 2진수 코드를 한글/영문 텍스트로 변환하거나 문장을 0과 1의 바이너리 코드로 손쉽게 변환하세요.",
    h1Heading: "2진수 코드 및 텍스트 상호 변환기",
    shortIntro: "0과 1로 이루어진 바이너리 바이트와 일반 문자열을 양방향으로 매끄럽게 번역하는 도구입니다.",
    features: [
      "실시간 양방향 변환 (2진수 ⇄ 텍스트)",
      "8비트 단위 띄어쓰기 구분 형식 유연 지원",
      "유효하지 않은 2진수 입력 자동 감지 및 오류 표시",
      "한글(UTF-8) 및 특수문자 완벽 지원"
    ],
    howToUseSteps: [
      "변환할 2진수 코드 또는 텍스트를 해당 입력창에 넣습니다.",
      "변환 방향과 바이트 구분 기호를 선택합니다.",
      "변환된 결과를 즉시 복사하여 사용합니다."
    ]
  },
  "hex-to-text": {
    name: "16진수 ⇄ 텍스트 변환기",
    description: "16진수(Hexadecimal) 문자열을 읽을 수 있는 텍스트로 변환하거나 텍스트를 16진수 코드로 인코딩합니다.",
    seoTitle: "16진수 텍스트 변환기 온라인 - Hex ⇄ 문자열 변환",
    metaDescription: "Hexadecimal 16진수 값을 UTF-8 텍스트로 디코딩하거나 텍스트를 깔끔한 16진수 표기로 인코딩하세요.",
    h1Heading: "16진수(HEX) ⇄ 텍스트 변환기 온라인",
    shortIntro: "개발자를 위한 16진수 코드와 문자열 간의 신속한 양방향 변환 도구입니다.",
    features: [
      "실시간 양방향 변환 (16진수 ⇄ 텍스트)",
      "접두사 서식 선택 (0x, \\x 또는 공백 구분)",
      "한글(UTF-8) 및 이모지, 특수문자 완벽 호환",
      "유효한 16진수 문자열 실시간 검증"
    ],
    howToUseSteps: [
      "16진수 코드 또는 텍스트를 입력창에 입력합니다.",
      "출력 서식과 구분자 옵션을 선택합니다.",
      "변환된 데이터를 원클릭으로 복사합니다."
    ]
  },
  "morse-code-translator": {
    name: "모스 부호 번역기 & 오디오 재생",
    description: "텍스트를 모스 부호로 변환하여 비프음으로 재생하거나 모스 신호(점과 선)를 읽을 수 있는 텍스트로 복호화합니다.",
    seoTitle: "모스 부호 번역기 온라인 (소리 재생 지원) - 텍스트 ⇄ 모스 부호",
    metaDescription: "한글 및 영문 텍스트를 국제 모스 부호로 변환하고 소리로 들어보세요. 점(.)과 선(-) 신호를 문자로 손쉽게 해독합니다.",
    h1Heading: "오디오 재생 지원 모스 부호 번역기",
    shortIntro: "국제 모스 부호의 부호화 및 복호화와 실제 비프음 사운드 재생 기능을 갖춘 모스 부호 도구입니다.",
    features: [
      "실시간 양방향 번역 (텍스트 ⇄ 모스 부호)",
      "재생 속도(WPM)와 톤 주파수 조절이 가능한 오디오 플레이어 탑재",
      "알파벳, 한글 자모, 숫자를 망라한 모스 부호 일람표 제공",
      "주요 문장부호 및 특수기호 지원"
    ],
    howToUseSteps: [
      "텍스트를 입력하거나 모스 부호(. 및 -)를 입력합니다.",
      "'재생' 버튼을 눌러 모스 신호의 소리를 확인합니다.",
      "변환된 결과를 클립보드에 복사합니다."
    ]
  },
  "caesar-cipher-encoder": {
    name: "카이사르(시저) 암호 암호화 & 복호화",
    description: "고전 카이사르(시저) 암호(1~25글자 시프트)로 메시지를 암호화/복호화하고 무차별 대입(brute-force)으로 해독합니다.",
    seoTitle: "카이사르(시저) 암호 온라인 - 암호화, 복호화 & 무차별 대입 해독",
    metaDescription: "알파벳 자리 이동(시저 암호/ROT13)으로 비밀 메시지를 암호화하고 복호화하세요. 25가지 전체 조합 무차별 대입 표 제공.",
    h1Heading: "카이사르(시저) 암호 암호화 & 복호화 도구",
    shortIntro: "알파벳 순서를 이동시키는 역사적인 치환 암호를 암호화, 복호화 및 분석할 수 있는 도구입니다.",
    features: [
      "1~25자리 이동(시프트) 수치 자유 조절 (ROT13 포함)",
      "25가지 모든 이동 결과를 한눈에 확인하는 무차별 대입(Brute-force) 모드",
      "대소문자 및 문장부호 유지 옵션",
      "시저 암호 알고리즘의 원리를 배울 수 있는 해설 제공"
    ],
    howToUseSteps: [
      "암호화 또는 복호화할 문장을 입력합니다.",
      "시프트할 글자 수를 지정합니다.",
      "암호화된 결과를 복사하거나 무차별 대입 표에서 해독된 문장을 찾습니다."
    ]
  }
,
  "text-to-file": {
    name: "텍스트 파일 생성 및 .TXT 저장기",
    description: "프로그램 설치 없이 브라우저에서 직접 일반 텍스트(.txt) 파일을 작성, 편집 및 다운로드하세요. 실시간 글자수 통계 및 자동 저장 지원.",
    seoTitle: "무료 온라인 TXT 텍스트 파일 만들기 | RevaTools Kit",
    metaDescription: "브라우저에서 일반 텍스트(.txt) 파일을 즉시 작성하고 다운로드하세요. 실시간 단어수/글자수 카운터, 임시 저장 및 완벽한 보안 제공.",
    h1Heading: "온라인 텍스트 파일 생성기 & .TXT 메이커",
    shortIntro: "별도의 프로그램 설치 없이 브라우저에서 바로 순수 텍스트(.txt) 파일을 작성, 편집하고 다운로드하세요.",
    features: [
      "표준 UTF-8 인코딩 지원으로 깨짐 없는 즉각적인 .TXT 파일 다운로드.",
      "실시간 글자수, 단어수, 줄 수 및 파일 크기 집계.",
      "작업 내용을 안전하게 보존하는 브라우저 로컬 자동 임시 저장 기능.",
      "100% 안전한 클라이언트 전용: 입력한 텍스트가 서버로 전송되지 않습니다."
    ],
    howToUseSteps: [
      "온라인 편집기에 텍스트를 입력하거나 붙여넣습니다.",
      "원하는 파일명을 지정합니다.",
      "실시간으로 글자수와 파일 크기 통계를 확인합니다.",
      "'TXT 파일로 저장' 버튼을 클릭하여 기기로 즉시 다운로드합니다."
    ],
    benefits: [
      "설치 불필요: PC, 태블릿, 스마트폰 브라우저에서 즉시 사용 가능.",
      "완벽한 개인정보 보호: 모든 처리는 사용자의 기기 내부에서만 수행.",
      "모든 운영체제(Windows, Mac, Linux, Android, iOS) 완벽 호환."
    ],
    useCases: [
      "빠른 메모 작성 후 서식 없는 깔끔한 텍스트로 내보내기.",
      "개발자용 설정 파일, 로그 및 코드 스니펫 작성.",
      "불필요한 서식 없는 순수 텍스트 문서 보관."
    ],
    faqs: [
      {
        question: "이 텍스트 파일 생성 도구는 무료인가요?",
        answer: "네, 아무런 제한 없이 100% 무료이며 회원가입도 필요하지 않습니다."
      },
      {
        question: "작성한 텍스트 데이터는 안전한가요?",
        answer: "네. 모든 텍스트 작성과 다운로드는 브라우저 내부에서만 처리되며 서버로 전송되지 않습니다."
      }
    ]
  }
};

// ==========================================
// ARABIC (AR) - TEXT & STRING UTILITIES
// ==========================================
export const TEXT_TOOLS_AR: Record<string, Partial<LocalizedToolMeta>> = {
  "word-counter": {
    name: "عداد الكلمات والحروف",
    description: "عد الكلمات والحروف والجمل والفقرات ووقت القراءة ووقت التحدث في الوقت الفعلي بدقة متناهية.",
    seoTitle: "عداد الكلمات والحروف أونلاين مجاناً - عدد الكلمات ووقت القراءة",
    metaDescription: "حلل نصك فورياً: حساب دقيق لعدد الكلمات، الحروف (مع وبدون المسافات)، الجمل، الفقرات والوقت المقدر للقراءة.",
    h1Heading: "عداد الكلمات والحروف والنصوص أونلاين",
    shortIntro: "أداة دقيقة وفورية لتحليل النصوص للكتّاب والطلاب والمدونين ومحترفي السيو (SEO).",
    features: [
      "حساب دقيق لعدد الكلمات والحروف مع وبدون المسافات",
      "كشف عدد الجمل والفقرات وكثافة الكلمات المفتاحية",
      "تقدير وقت القراءة الصامتة ووقت الإلقاء الصوتي",
      "معالجة محلية آمنة 100% داخل المتصفح دون إرسال البيانات لأي خادم"
    ],
    howToUseSteps: [
      "اكتب أو الصق نصك داخل مربع التحرير.",
      "تابع العدادات وهي تتحدث فورياً أثناء الكتابة.",
      "اطّلع على الإحصائيات المتقدمة مثل وقت القراءة وتوزيع الكلمات."
    ]
  },
  "case-converter": {
    name: "محول حالة الأحرف الإنجليزية",
    description: "تحويل النصوص الإنجليزية بين الأحرف الكبيرة والصغيرة ونمط العنوان و camelCase و snake_case و kebab-case.",
    seoTitle: "محول حالة الأحرف أونلاين - أحرف كبيرة وصغيرة وتنسيقات برمجية",
    metaDescription: "غيّر حالة الأحرف الإنجليزية فورياً: أحرف كبيرة UPPERCASE، صغيرة lowercase، بداية الكلمات Capitalize، و camelCase و snake_case.",
    h1Heading: "محول حالة الأحرف وتنسيقات النصوص الإنجليزية",
    shortIntro: "نسق أي نص أو اسم متغير برمجي إلى أنماط التسمية المختلفة بنقرة زر واحدة.",
    features: [
      "الأنماط القياسية: أحرف كبيرة، أحرف صغيرة، نمط العنوان، بداية الجملة",
      "صيغ المبرمجين: camelCase و PascalCase و snake_case و kebab-case",
      "أنماط مميزة: الأحرف المتبادلة والنص المقلوب",
      "نسخ فوري إلى الحافظة بنقرة واحدة"
    ],
    howToUseSteps: [
      "الصق النص في حقل الإدخال.",
      "اضغط على زر نمط التنسيق الذي ترغب في تطبيقه.",
      "انسخ النص المحول مباشرة إلى الحافظة."
    ]
  },
  "diff-checker": {
    name: "مقارنة النصوص (Diff Checker)",
    description: "قارن بين نصين أو ملفي كود برمجي واكتشف الفروقات والأسطر المضافة والمحذوفة بدقة وتلوين واضح.",
    seoTitle: "مقارنة النصوص أونلاين مجاناً - أداة مقارنة الكود والنصوص Diff",
    metaDescription: "اكتشف الاختلافات بين نسختين من نص أو كود برمجي مع تمييز لوني واضح للإضافات والحذوفات.",
    h1Heading: "أداة مقارنة النصوص والأكواد البرمجية أونلاين",
    shortIntro: "أداة بصرية لفحص التغييرات والاختلافات بين إصدارات المستندات والأكواد المصدرية.",
    features: [
      "عرض جنبًا إلى جنب (Split) أو عرض مدمج في عمود واحد (Inline)",
      "تمييز دقيق على مستوى الأسطر والحروف الفردية",
      "خيارات لتجاهل المسافات الفارغة وحالة الأحرف",
      "معالجة محلية 100% في المتصفح لضمان الخصوصية التامة"
    ],
    howToUseSteps: [
      "ضع النص الأصلي في الجانب الأيمن والنص المعدل في الجانب الأيسر.",
      "اختر طريقة العرض المنقسمة أو المدمجة.",
      "راجع الأجزاء المضافة (باللون الأخضر) والمحذوفة (باللون الأحمر)."
    ]
  },
  "lorem-ipsum-generator": {
    name: "مولد نصوص لوريم إيبسوم (Lorem Ipsum)",
    description: "توليد نصوص وهمية قابلة للتخصيص حسب عدد الفقرات أو الجمل أو الكلمات أو القوائم لتصاميم المواقع والمطبوعات.",
    seoTitle: "مولد نص لوريم إيبسوم أونلاين - نص بديل وهمي للمصممين",
    metaDescription: "أنشئ نصوصاً تجريبية لوريم إيبسوم لتصاميم واجهات الويب، المخططات والمطبوعات واختبار الخطوط بسهولة.",
    h1Heading: "مولد النص التجريبي لوريم إيبسوم",
    shortIntro: "أنشئ نصوصاً وهمية كلاسيكية أو منسقة بوسوم HTML لاستخدامها في تصاميمك ونماذجك الأولية.",
    features: [
      "توليد مرن حسب عدد الفقرات أو الجمل أو الكلمات أو القوائم",
      "خيار البدء بالعبارة التقليدية 'Lorem ipsum dolor sit amet...'",
      "تضمين وسوم HTML اختيارياً (<p>, <ul>, <li>)",
      "زر نسخ سريع لتسريع سير عمل التصميم"
    ],
    howToUseSteps: [
      "حدد الكمية ونوع الوحدة المطلوبة (فقرات، كلمات، إلخ).",
      "قم بتفعيل أو تعطيل وسوم HTML حسب حاجتك.",
      "اضغط على 'توليد' وانسخ النص التجريبي إلى مشروعك."
    ]
  },
  "markdown-editor": {
    name: "محرر ماركداون مع معاينة حية",
    description: "محرر ماركداون فوري مع معاينة حية متزامنة، ودعم GitHub Flavour وتصدير نظيف إلى HTML.",
    seoTitle: "محرر ماركداون أونلاين مجاناً - معاينة مباشرة وتصدير HTML",
    metaDescription: "اكتب ونسق مستندات Markdown مع معاينة فورية مقسمة. يدعم الجداول وقوائم المهام وتصدير HTML نظيف.",
    h1Heading: "محرر ماركداون مع معاينة فورية مباشرة",
    shortIntro: "بيئة لكتابة التوثيقات التقنية والملاحظات والمقالات بصيغة Markdown مع عرض فوري للنتيجة.",
    features: [
      "معاينة فورية مع تمرير متزامن بين شاشتي التحرير والعرض",
      "دعم كامل لصيغة GitHub Flavored Markdown (GFM)",
      "تمييز لوني للأكواد البرمجية داخل الكتل",
      "تصدير كملف .md أو كود HTML نظيف أو نسخ مباشر"
    ],
    howToUseSteps: [
      "اكتب محتواك بصيغة Markdown في اللوحة اليمنى.",
      "شاهد النتيجة المنسقة فورياً في اللوحة اليسرى.",
      "استخدم شريط الأدوات للتنسيق السريع أو التصدير إلى HTML."
    ]
  },
  "slug-generator": {
    name: "مولد الروابط اللطيفة (URL Slug)",
    description: "تحويل العناوين والعبارات إلى روابط slug نظيفة وصديقة لمحركات البحث (SEO) وخالية من الرموز المعقدة.",
    seoTitle: "مولد روابط URL Slug أونلاين - إنشاء روابط صديقة للسيو SEO",
    metaDescription: "أنشئ روابط URL سهلة القراءة ومحسنة للسيو لمقالاتك وصفحاتك مع تنظيف الرموز والمسافات الزائدة.",
    h1Heading: "مولد الروابط اللطيفة URL Slug لمحركات البحث",
    shortIntro: "حوّل عناوين المقالات إلى روابط سهلة القراءة ومفضلة لدى محركات البحث بصورة آلية.",
    features: [
      "إزالة الرموز الخاصة والتنقيط والمسافات غير الضرورية",
      "فواصل قابلة للتخصيص (شرطة '-' أو شرطة سفلية '_' وغيرها)",
      "تحويل الحروف إلى صغيرة وإزالة الكلمات الزائدة",
      "نسخ الرابط بضغطة واحدة إلى الحافظة"
    ],
    howToUseSteps: [
      "الصق عنوان المقال في مربع الإدخال.",
      "اختر الفاصل المناسب (الافتراضي: شرطة '-').",
      "انسخ الـ Slug الناتج واستخدمه في موقعك أو نظام إدارة المحتوى."
    ]
  },
  "remove-duplicate-lines": {
    name: "حذف الأسطر المكررة",
    description: "تنظيف قوائم النصوص وحذف الأسطر المكررة مع إمكانية الترتيب الأبجدي وحذف الأسطر الفارغة والمسافات.",
    seoTitle: "حذف الأسطر المكررة أونلاين - تنظيف وترتيب القوائم النصية",
    metaDescription: "احذف الأسطر المكررة من قوائم الإيميلات أو البيانات أو الكلمات المفتاحية فورياً. مع الترتيب الأبجدي وتنظيف الفراغات.",
    h1Heading: "أداة حذف الأسطر المكررة من النصوص",
    shortIntro: "نظف القوائم الضخمة من البيانات والروابط والكلمات بحذف التكرارات بدقة وسرعة.",
    features: [
      "خيارات لمطابقة حالة الأحرف أو تجاهلها",
      "ترتيب أبجدي تلقائي (أ-ي / ي-أ) أو الاحتفاظ بالترتيب الأصلي",
      "حذف الأسطر الفارغة وإزالة المسافات الزائدة من الأطراف",
      "إحصائيات توضح عدد الأسطر الأصلية، المكررة المحذوفة، والفريدة المتبقية"
    ],
    howToUseSteps: [
      "الصق قائمتك التي تحتوي على تكرارات في مربع النص.",
      "حدد خيارات الترتيب ومطابقة الأحرف.",
      "انسخ القائمة المنقاة الخالية من التكرار بنقرة واحدة."
    ]
  },
  "character-frequency-counter": {
    name: "محلل تكرار الحروف والرموز",
    description: "تحليل نسبة وتكرار ظهور كل حرف ورقم ورمز ومسافة في النص مع رسوم بيانية وجداول تفصيلية.",
    seoTitle: "حساب تكرار الحروف أونلاين - إحصائيات الحروف ونسب ظهورها",
    metaDescription: "اكتشف عدد مرات ظهور كل حرف ونسبته المئوية في النص. مع جدول إحصائي ورسم بياني شريطي تفاعلي.",
    h1Heading: "محلل إحصائيات وتكرار الحروف والرموز",
    shortIntro: "أداة تحليل نصي للأبحاث اللغوية وعلم التشفير وتحليل كثافة النصوص المكتوبة.",
    features: [
      "جدول مفصل بالعدد الكلي والنسبة المئوية لكل حرف ورمز",
      "رسم بياني شريطي يوضح توزيع تكرار الحروف",
      "فلاتر لتجاهل حالة الأحرف أو المسافات أو علامات الترقيم",
      "تصدير نتائج التحليل كجدول أو ملف CSV"
    ],
    howToUseSteps: [
      "أدخل النص المراد تحليله في المحرر.",
      "اضبط فلاتر المسافات والرموز الخاصة.",
      "استعرض جدول التكرارات والرسم البياني للنسب."
    ]
  },
  "binary-to-text": {
    name: "محول النظام الثنائي إلى نص",
    description: "تحويل الكود الثنائي (0 و 1) إلى نص مقروء (UTF-8/ASCII) وترجمة النصوص العادية إلى كود ثنائي.",
    seoTitle: "محول ثنائي إلى نص & نص إلى ثنائي أونلاين (Binary to Text)",
    metaDescription: "ترجم الأكواد الثنائية ذات الـ 8 بت إلى نصوص واضحة أو حول الكلمات والعبارات إلى شفرة ثنائية فورياً.",
    h1Heading: "محول الكود الثنائي (Binary) والنصوص المتبادل",
    shortIntro: "أداة لترجمة بايتات النظام الثنائي إلى حروف مقروءة وبالعكس للأغراض التعليمية والبرمجية.",
    features: [
      "تحويل ثنائي الاتجاه في الوقت الفعلي (ثنائي ⇄ نص)",
      "دعم صيغة 8-بت مع خيارات الفصل بالمسافات أو بدونها",
      "التحقق من صحة الإدخال الثنائي وتنبيه الأخطاء",
      "دعم كامل للحروف العربية وعلامات UTF-8 الدولية"
    ],
    howToUseSteps: [
      "الصق الكود الثنائي أو اكتب النص في الحقل المناسب.",
      "اختر اتجاه التحويل وفاصل البايتات المطلوب.",
      "انسخ النتيجة المحولة فورياً."
    ]
  },
  "hex-to-text": {
    name: "محول النظام الست عشري إلى نص",
    description: "تحويل القيم الست عشرية (Hexadecimal) إلى نص مقروء وترميز النصوص إلى كود ست عشري.",
    seoTitle: "محول Hex إلى نص & نص إلى Hex أونلاين",
    metaDescription: "فك ترميز القيم الست عشرية إلى نصوص UTF-8 أو حول أي نص إلى شفرة Hex مرتبة ودقيقة.",
    h1Heading: "محول الست عشري (HEX) إلى نص أونلاين",
    shortIntro: "أداة للمطورين للتحويل السريع بين سلاسل Hex والنصوص المقروءة وبالعكس.",
    features: [
      "تحويل ثنائي الاتجاه (ست عشري ⇄ نص)",
      "خيارات البادئة (0x أو \\x أو مفصولة بمسافات)",
      "توافق تام مع اللغة العربية والرموز التعبيرية في UTF-8",
      "فحص فوري لصحة قيم الـ Hex المدخلة"
    ],
    howToUseSteps: [
      "أدخل كود الـ Hex أو النص المراد تحويله.",
      "حدد صيغة الإخراج والفواصل المطلوبة.",
      "انسخ البيانات المحولة بنقرة زر واحدة."
    ]
  },
  "morse-code-translator": {
    name: "مترجم شفرة مورس مع الصوت",
    description: "ترجمة النصوص إلى شفرة مورس مع مشغل صوتي لنغمات البيب، وفك شفرات النقاط والشرطات إلى نصوص مقروءة.",
    seoTitle: "مترجم شفرة مورس أونلاين مع الصوت - نصوص وإشارات مورس",
    metaDescription: "ترجم النصوص إلى شفرة مورس الدولية واستمع إلى الصوت الحقيقي للإشارات. فك النقاط والشرطات إلى نصوص فورياً.",
    h1Heading: "مترجم شفرة مورس مع مشغل نغمات الصوت",
    shortIntro: "تشفير وفك شفرة مورس الدولية مع ميزة الاستماع للنغمات وجدول مرجعي كامل لحروف وأرقام مورس.",
    features: [
      "ترجمة ثنائية الاتجاه (نص ⇄ شفرة مورس)",
      "مشغل صوتي يتيح ضبط سرعة النغمات (WPM) وتردد الصوت",
      "جدول مرجعي شامل للحروف والأرقام في شفرة مورس",
      "دعم علامات الترقيم والرموز الشائعة"
    ],
    howToUseSteps: [
      "اكتب النص أو أدخل شفرة مورس (. و -).",
      "اضغط على زر 'تشغيل' للاستماع إلى النغمة الصوتية لشفرة مورس.",
      "انسخ النتيجة المترجمة إلى الحافظة."
    ]
  },
  "caesar-cipher-encoder": {
    name: "شفرة قيصر - تشفير وفك تشفير",
    description: "تشفير وفك تشفير الرسائل بشفرة قيصر الإزاحية التاريخية (إزاحة 1 إلى 25) مع فحص القوة الغاشمة (brute-force).",
    seoTitle: "شفرة قيصر أونلاين - تشفير، فك تشفير وهجوم القوة الغاشمة",
    metaDescription: "شفر وفك تشفير الرسائل باستخدام شفرة إزاحة قيصر. مع ضبط عدد خانات الإزاحة وجدول تجربة كل الـ 25 احتمالاً دفعة واحدة.",
    h1Heading: "أداة تشفير وفك شفرة قيصر الكلاسيكية",
    shortIntro: "أداة في علم التشفير الكلاسيكي لتشفير وفك وتحليل شفرات الإزاحة الأبجدية.",
    features: [
      "إزاحة قابلة للتعديل من 1 إلى 25 خانة (تشمل ROT13)",
      "وضع القوة الغاشمة (Brute-force) الذي يعرض جميع الاحتمالات الـ 25 معاً",
      "الحفاظ على حالة الأحرف وعلامات الترقيم",
      "شرح تعليمي لآلية عمل خوارزمية التعويض التاريخية"
    ],
    howToUseSteps: [
      "أدخل الرسالة التي تريد تشفيرها أو فك تشفيرها.",
      "حدد مقدار الإزاحة المطلوبة (Shift).",
      "انسخ النتيجة أو استخدم جدول القوة الغاشمة للعثور على مفتاح الحل."
    ]
  }
,
  "text-to-file": {
    name: "منشئ ملفات النصوص (.TXT)",
    description: "أنشئ وحرر وحمّل ملفات النصوص العادية (.txt) مباشرة في متصفحك مع إحصائيات فورية وحفظ تلقائي للمسودة.",
    seoTitle: "إنشاء ملف نصي TXT أونلاين مجاناً | RevaTools Kit",
    metaDescription: "أنشئ وحرر وحمّل ملفات .txt فورياً في متصفحك. سريع، آمن، مجاني تماماً مع عداد كلمات فوري وتشفير UTF-8.",
    h1Heading: "منشئ ملفات النصوص ومولد ملفات .TXT أونلاين",
    shortIntro: "أنشئ وحرر وحمّل ملفات النصوص البسيطة (.txt) فورياً مباشرة من متصفحك دون الحاجة لتثبيت أي برامج.",
    features: [
      "تحميل فوري بصيغة .TXT بترميز UTF-8 العالمي الداعم للغة العربية.",
      "إحصائيات فورية: تتبع الكلمات والحروف والأسطر وحجم الملف.",
      "حفظ تلقائي محلي للمسودة لضمان عدم فقدان أي بيانات أثناء الكتابة.",
      "خصوصية وأمان 100%: نصوصك لا تغادر متصفحك أبداً ولا تُرفع لأي خادم."
    ],
    howToUseSteps: [
      "اكتب أو الصق نصك داخل المحرر أونلاين.",
      "حدد اسم الملف المرغوب في حقل اسم الملف.",
      "راجع إحصائيات الكلمات والحروف وحجم الملف فورياً.",
      "انقر على 'حفظ كملف TXT' لتنزيل الملف مباشرة إلى جهازك."
    ],
    benefits: [
      "بدون تثبيت: يعمل مباشرة على الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر.",
      "خصوصية مطلقة: معالجة محلية بالكامل بدون إرسال بيانات عبر الإنترنت.",
      "توافق شامل مع أنظمة Windows وMac وLinux وAndroid وiOS."
    ],
    useCases: [
      "تدوين الملاحظات السريعة وتصديرها كنص نظيف خالٍ من التنسيقات.",
      "إنشاء ملفات الإعدادات والبرمجة والسجلات للمطورين.",
      "حفظ قوائم المهام والمسودات دون تنسيقات معقدة."
    ],
    faqs: [
      {
        question: "هل أداة إنشاء ملفات النصوص مجانية؟",
        answer: "نعم، الأداة مجانية 100% بدون أي رسوم أو قيود أو حاجة للتسجيل."
      },
      {
        question: "هل نصوصي وبياناتي آمنة؟",
        answer: "بكل تأكيد، تتم جميع العمليات محلياً داخل متصفحك دون إرسال أي شيء لخوادم خارجية."
      }
    ]
  }
};
