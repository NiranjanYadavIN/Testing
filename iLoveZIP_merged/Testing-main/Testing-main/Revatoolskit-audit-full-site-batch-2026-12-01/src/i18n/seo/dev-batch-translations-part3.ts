import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// DUTCH (NL) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_NL: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "HTML naar PDF Converter",
    description: "Converteer HTML-code en webpagina's naar nette PDF-documenten met ondersteuning voor CSS, marges en A4-formaat.",
    seoTitle: "HTML naar PDF Converter Gratis Online - Exporteer naar PDF",
    metaDescription: "Zet HTML en CSS direct om in printklare PDF-bestanden. Snel, privé en met live voorbeeld in uw browser.",
    h1Heading: "HTML naar PDF Converter Online",
    shortIntro: "Render en exporteer HTML- en CSS-documenten met hoge kwaliteit rechtstreeks in uw browser.",
    features: [
      "Ondersteuning voor A4, Letter en aangepaste formaten",
      "Volledige CSS- en typografie-ondersteuning",
      "Realtime voorbeeldweergave voor downloaden",
      "100% lokaal in de browser verwerkt"
    ],
    howToUseSteps: [
      "Plak uw HTML- en CSS-code in de editor.",
      "Stel marges, richting en papierformaat in.",
      "Bekijk het voorbeeld en klik op 'PDF downloaden'."
    ]
  },
  "json-formatter": {
    name: "JSON Formatteerder & Beautifier",
    description: "Formatteer, verfraai, valideer en verklein JSON-code met syntaxmarkering en interactieve boomstructuur.",
    seoTitle: "JSON Formatteerder Gratis Online - JSON Opschonen & Valideren",
    metaDescription: "Formatteer en valideer rommelige JSON direct online. Corrigeer syntaxfouten, vouw knooppunten in en kopieer schone code.",
    h1Heading: "JSON Formatteerder & Beautifier Online",
    shortIntro: "Structureer complexe JSON-gegevens met instelbare inspringing en directe foutdetectie.",
    features: [
      "Aanpasbare inspringing (2 spaties, 4 spaties of tabs)",
      "Interactieve boomweergave met inklapbare takken",
      "1-klik minificatie voor productie",
      "Realtime detectie van syntaxfouten"
    ],
    howToUseSteps: [
      "Plak uw ruwe JSON-tekst in het invoerveld.",
      "Kies de inspringing en klik op 'Formatteren'.",
      "Bekijk de boomstructuur of kopieer de opgemaakte JSON."
    ]
  },
  "json-validator": {
    name: "JSON Validator & Linter",
    description: "Controleer JSON-syntax volgens de RFC 8259-standaard en spoor ontbrekende haken en overtollige komma's op.",
    seoTitle: "JSON Validator Online - Controleer Syntax & Fouten",
    metaDescription: "Valideer uw JSON-syntax direct online. Nauwkeurige aanduiding van regel en kolom bij eventuele fouten.",
    h1Heading: "Gratis JSON Validator Online",
    shortIntro: "Verifieer de geldigheid van elke JSON-structuur met uiterst precieze foutopsporing in uw browser.",
    features: [
      "Directe validatie volgens RFC 8259",
      "Precieze aanduiding van regel en kolom bij fouten",
      "Ondersteuning voor grote JSON-bestanden",
      "100% privacy zonder gegevensoverdracht"
    ],
    howToUseSteps: [
      "Plak uw JSON in het validatievak.",
      "Bekijk de realtime status (Geldig / Ongeldig).",
      "Corrigeer gemarkeerde fouten op de aangegeven regel."
    ]
  },
  "html-formatter": {
    name: "HTML Formatteerder & Minifier",
    description: "Formatteer en comprimeer HTML-code door tags netjes in te springen of overbodige witruimtes te verwijderen.",
    seoTitle: "HTML Formatteerder Online - HTML Opschonen & Minificeren",
    metaDescription: "Formatteer en optimaliseer HTML-code. Nette inspringing of minificatie voor snellere laadtijden van webpagina's.",
    h1Heading: "HTML Formatteerder & Minifier",
    shortIntro: "Structureer uw HTML-opmaak overzichtelijk of comprimeer voor maximale websnelheid.",
    features: [
      "Automatische inspringing van geneste tags",
      "Minificatie voor minimale bestandsgrootte",
      "Behoud van script- en stijlblokken",
      "Snel kopiëren met één klik"
    ],
    howToUseSteps: [
      "Voer uw HTML-code in de editor in.",
      "Kies 'Opschonen' of 'Minificeren'.",
      "Kopieer het geoptimaliseerde resultaat direct."
    ]
  },
  "js-minifier": {
    name: "JavaScript Minifier",
    description: "Comprimeer en verklein JavaScript-code door opmerkingen en overbodige spaties te verwijderen voor snellere websites.",
    seoTitle: "JavaScript Minifier Gratis Online - JS Code Comprimeren",
    metaDescription: "Minificeer uw JavaScript-code direct. Verlaag de bestandsgrootte van uw scripts voor maximale laadsnelheid.",
    h1Heading: "JavaScript Minifier Online",
    shortIntro: "Verklein uw JS-bestanden direct in uw browser voor betere prestaties van uw webapplicaties.",
    features: [
      "Verwijdering van opmerkingen en overbodige spaties",
      "Berekening van besparingspercentage en bytes",
      "Opschoonmodus voor herstel van leesbaarheid",
      "Veilige 100% client-side uitvoering"
    ],
    howToUseSteps: [
      "Plak uw JavaScript-code in het invoerpaneel.",
      "Klik op 'Minificeren' om te verwerken.",
      "Kopieer het gecomprimeerde script."
    ]
  },
  "base64-encoder": {
    name: "Base64 Encoder Online",
    description: "Codeer platte tekst en UTF-8-tekenreeksen snel en veilig naar het Base64-formaat.",
    seoTitle: "Base64 Encoder Gratis Online - Tekst naar Base64 Omzetten",
    metaDescription: "Converteer tekst en tekenreeksen direct naar Base64. Ondersteunt UTF-8, speciale tekens en URL-safe codering.",
    h1Heading: "Base64 Encoder Online",
    shortIntro: "Transformeer tekstreeksen naar standaard of URL-veilige Base64-representaties rechtstreeks in uw browser.",
    features: [
      "Directe realtime codering van tekst naar Base64",
      "Volledige ondersteuning voor internationale UTF-8-tekens",
      "Keuze tussen standaard en URL-Safe formaat",
      "Snel kopiëren naar het klembord met één klik"
    ],
    howToUseSteps: [
      "Typ of plak de tekst in het invoerveld.",
      "De Base64-tekenreeks wordt direct gegenereerd.",
      "Klik op 'Kopiëren' om het resultaat te gebruiken."
    ]
  },
  "base64-decoder": {
    name: "Base64 Decoder Online",
    description: "Decodeer Base64-tekenreeksen terug naar leesbare platte tekst met volledige UTF-8-ondersteuning.",
    seoTitle: "Base64 Decoder Gratis Online - Base64 naar Tekst Herstellen",
    metaDescription: "Decodeer Base64-reeksen direct naar platte tekst. Ondersteunt standaard en URL-safe formaten met validatie.",
    h1Heading: "Base64 Decoder Online",
    shortIntro: "Herstel gecodeerde Base64-gegevens in milliseconden veilig en privé naar de oorspronkelijke tekst.",
    features: [
      "Directe realtime decodering",
      "Automatische foutdetectie bij ongeldige tekenreeksen",
      "Ondersteuning voor standaard en URL-Safe tekens",
      "100% privé in uw eigen browser"
    ],
    howToUseSteps: [
      "Plak de Base64-tekenreeks in het tekstvak.",
      "De gedecodeerde tekst verschijnt onmiddellijk in het uitvoerveld.",
      "Kopieer de herstelde tekst met één klik."
    ]
  },
  "url-encoder-decoder": {
    name: "URL Encoder & Decoder",
    description: "Codeer en decodeer URL's en query-parameters volgens de RFC 3986 standaard (Percent-Encoding).",
    seoTitle: "URL Encoder & Decoder Online - Percent Encoding Tool",
    metaDescription: "Codeer en decodeer URL's en parameters. Zet speciale tekens om in %XX of herstel naar leesbare tekst.",
    h1Heading: "URL Encoder & Decoder Online",
    shortIntro: "Schoon en formatteer webadressen en parameters met betrouwbare procentuele codering.",
    features: [
      "Ondersteuning voor encodeURI en encodeURIComponent",
      "Directe tweerichtingsconversie",
      "Correcte afhandeling van speciale tekens en accenten",
      "Gestructureerde weergave van queryparameters"
    ],
    howToUseSteps: [
      "Voer de URL of tekst in het bovenste veld in.",
      "Kies 'Coderen' of 'Decoderen'.",
      "Kopieer het resultaat voor uw links of API's."
    ]
  },
  "md5-generator": {
    name: "MD5 Hash Generator",
    description: "Bereken 128-bits cryptografische MD5-hashes van willekeurige tekst met uitvoer in hoofdletters of kleine letters.",
    seoTitle: "MD5 Hash Generator Gratis Online - MD5 Checksum Berekenen",
    metaDescription: "Genereer direct een 32-tekens MD5-hash. Bereken betrouwbare controlesommen veilig in uw browser.",
    h1Heading: "MD5 Hash Generator Online",
    shortIntro: "Genereer 32-cijferige hexadecimale MD5-hashes direct en zonder gegevens naar servers te sturen.",
    features: [
      "Directe generatie van 32-tekens MD5-hash",
      "Keuze tussen hoofdletters en kleine letters",
      "Realtime berekening tijdens het typen",
      "100% lokale en veilige verwerking"
    ],
    howToUseSteps: [
      "Voer tekst in het invoerveld in.",
      "De MD5-hash wordt automatisch gegenereerd.",
      "Klik op kopiëren om de hash te bewaren."
    ]
  },
  "sha-generator": {
    name: "SHA Hash Generator (SHA-1, SHA-256, SHA-512)",
    description: "Genereer veilige cryptografische hashes met SHA-1, SHA-256 en SHA-512 via de native Web Crypto API.",
    seoTitle: "SHA-256 & SHA-1 Hash Generator Gratis Online",
    metaDescription: "Bereken SHA-256, SHA-1 en SHA-512 hashes direct met de ingebouwde browsercryptografie.",
    h1Heading: "SHA-256 / SHA-1 Hash Generator",
    shortIntro: "Maak sterke cryptografische handtekeningen en SHA-digests voor gegevensvalidatie.",
    features: [
      "Ondersteuning voor SHA-1, SHA-256, SHA-384 en SHA-512",
      "Hoge snelheid via Web Crypto API",
      "Hexadecimale en Base64 uitvoerformaten",
      "Geen gegevensoverdracht naar externe servers"
    ],
    howToUseSteps: [
      "Voer de gewenste tekst in.",
      "Kies het gewenste SHA-algoritme (bijv. SHA-256).",
      "Kopieer het berekende hexadecimale resultaat."
    ]
  },
  "uuid-generator": {
    name: "UUID / GUID v4 Generator",
    description: "Genereer cryptografisch veilige versie 4 UUID's en GUID's per stuk of in bulk met diverse opmaakopties.",
    seoTitle: "UUID v4 Generator Gratis Online - GUIDs in Bulk Maken",
    metaDescription: "Maak willekeurige, veilige UUID's en GUID's v4 online. Bulkaanmaak met opties voor koppeltekens en hoofdletters.",
    h1Heading: "UUID / GUID v4 Generator Online",
    shortIntro: "Genereer universeel unieke identificatienummers (UUID v4) volgens RFC 4122 voor databases en API's.",
    features: [
      "Bulkaanmaak tot 500 UUID's tegelijk",
      "Opties voor koppeltekens, hoofdletters en accolades",
      "Cryptografisch veilige willekeur (crypto.getRandomValues)",
      "Downloaden als tekstbestand of snel kopiëren"
    ],
    howToUseSteps: [
      "Kies het gewenste aantal UUID's.",
      "Stel de opmaakvoorkeuren in.",
      "Klik op 'Genereer UUID's' en kopieer de lijst."
    ]
  },
  "color-converter": {
    name: "Kleur Converter (HEX, RGB, HSL, CMYK)",
    description: "Converteer kleurcodes tussen HEX, RGB, HSL, HSV en CMYK met interactieve kleurenkiezer en contrastberekening.",
    seoTitle: "Kleur Converter Gratis Online - HEX naar RGB, HSL, CMYK",
    metaDescription: "Zet kleurwaarden tussen HEX, RGB, HSL en CMYK direct om. Inclusief visuele kiezer en kant-en-klare CSS-code.",
    h1Heading: "Kleur Converter (HEX, RGB, HSL)",
    shortIntro: "Transformeer en synchroniseer kleurcodes tussen alle webdesignformaten met realtime voorbeeld.",
    features: [
      "Directe conversie tussen HEX, RGB, HSL, HSV en CMYK",
      "Interactieve visuele kleurenkiezer",
      "Direct bruikbare CSS-kleurcode",
      "WCAG-contrast- en toegankelijkheidscontrole"
    ],
    howToUseSteps: [
      "Voer een kleurcode in of kies een kleur op het wiel.",
      "Bekijk de omgerekende waarden in alle kleurruimtes.",
      "Kopieer het gewenste formaat met één klik."
    ]
  },
  "github-zip-uploader": {
    name: "GitHub ZIP Uploader",
    description: "Upload en commit ZIP-archieven direct naar GitHub-repositories en branches zonder Git CLI vanaf mobiel of pc.",
    seoTitle: "GitHub ZIP Uploader Gratis Online - ZIP Bestanden naar GitHub Committen",
    metaDescription: "Upload ZIP-bestanden direct naar GitHub vanaf uw smartphone of computer. Geen Git CLI vereist, enkele atomaire commit en 100% veilig.",
    h1Heading: "GitHub ZIP Uploader Online",
    shortIntro: "Pak ZIP-projecten lokaal uit in uw browser en commit ze direct naar elk GitHub-repository en doelbranch.",
    features: [
      "100% lokaal in de browser zonder bestanden of tokens op tussenliggende servers op te slaan",
      "Mobielvriendelijk: upload complete projecten rechtstreeks vanuit bestandsbeheer op Android of iOS",
      "Eén enkele atomaire Git-commit via de officiële GitHub Git Data API",
      "Automatische filtering van systeembestanden zoals .DS_Store en __MACOSX"
    ],
    howToUseSteps: [
      "Voer uw GitHub Personal Access Token (PAT) in.",
      "Geef het doelrepository en de gewenste branch op.",
      "Selecteer het ZIP-bestand van uw project op uw apparaat.",
      "Klik op 'Committen & Pushen naar GitHub'."
    ],
    benefits: [
      "Geen Git-installatie of terminalcommando's nodig",
      "Maximale veiligheid met directe API-verbinding naar api.github.com",
      "Directe koppeling naar het nieuwe commit en de repository"
    ],
    useCases: [
      "Ontwikkelaars en studenten die werken op telefoons of tablets",
      "Snel publiceren van gedownloade templates en projectarchieven op GitHub",
      "Werken op afgeschermde computers of Chromebooks zonder Git CLI"
    ],
    faqs: [
      {
        question: "Is het uploaden van ZIP-bestanden naar GitHub veilig?",
        answer: "Ja, 100% veilig. Uw bestanden en token worden uitsluitend in het browsergeheugen verwerkt en direct naar GitHub verzonden."
      },
      {
        question: "Welke rechten heeft het token nodig?",
        answer: "Het 'repo'-recht voor privé-repositories of 'public_repo' voor openbare repositories."
      }
    ]
  }
};

// ==========================================
// POLISH (PL) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_PL: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "Konwerter HTML na PDF",
    description: "Konwertuj kod HTML i strony internetowe na dokumenty PDF z obsługą stylów CSS, marginesów i formatu A4.",
    seoTitle: "Konwerter HTML na PDF Online Za Darmo - Eksport do PDF",
    metaDescription: "Przekształć HTML i CSS w gotowe do druku pliki PDF. Szybko, bezpiecznie i z podglądem na żywo w przeglądarce.",
    h1Heading: "Konwerter HTML na PDF Online",
    shortIntro: "Renderuj i eksportuj kod HTML oraz CSS do plików PDF wysokiej jakości bezpośrednio w przeglądarce.",
    features: [
      "Obsługa formatów A4, Letter i niestandardowych rozmiarów",
      "Pełne wsparcie dla stylów CSS i typografii",
      "Podgląd w czasie rzeczywistym przed pobraniem",
      "Przetwarzanie w 100% lokalne w przeglądarce"
    ],
    howToUseSteps: [
      "Wklej kod HTML i CSS do edytora.",
      "Dostosuj marginesy, orientację i rozmiar strony.",
      "Sprawdź podgląd i kliknij 'Pobierz PDF'."
    ]
  },
  "json-formatter": {
    name: "Formatowanie i Walidacja JSON",
    description: "Formatuj, upiększaj, waliduj i minifikuj kod JSON z kolorowaniem składni i interaktywnym widokiem drzewa.",
    seoTitle: "Formatowanie JSON Online Za Darmo - Upiększanie i Walidacja JSON",
    metaDescription: "Formatuj i sprawdzaj kod JSON błyskawicznie. Naprawiaj błędy składniowe, zwijaj węzły i kopiuj czysty kod.",
    h1Heading: "Formatowanie i Upiększanie JSON Online",
    shortIntro: "Strukturyzuj złożone dane JSON z konfigurowalnym wcięciem i błyskawiczną walidacją błędów.",
    features: [
      "Wybór wcięć (2 spacje, 4 spacje lub tabulatory)",
      "Interaktywne drzewo z rozwijanymi węzłami",
      "Minifikacja jednym kliknięciem do celów produkcyjnych",
      "Wykrywanie błędów składniowych w czasie rzeczywistym"
    ],
    howToUseSteps: [
      "Wklej surowy JSON do panelu wejściowego.",
      "Wybierz styl wcięcia i kliknij 'Formatuj'.",
      "Przeglądaj drzewo struktury lub skopiuj sformatowany JSON."
    ]
  },
  "json-validator": {
    name: "Walidator JSON i Linter",
    description: "Sprawdzaj poprawność składni JSON zgodnie ze standardem RFC 8259, wykrywając zbędne przecinki i brakujące nawiasy.",
    seoTitle: "Walidator JSON Online - Sprawdzanie Składni i Błędów",
    metaDescription: "Sprawdź poprawność kodu JSON online. Dokładne wskazanie numeru linii i kolumny z błędem.",
    h1Heading: "Darmowy Walidator JSON Online",
    shortIntro: "Weryfikuj zgodność dowolnej struktury JSON z precyzyjną diagnostyką błędów bezpośrednio w przeglądarce.",
    features: [
      "Natychmiastowa walidacja według normy RFC 8259",
      "Precyzyjne wskazanie linii i kolumny błędu",
      "Obsługa dużych plików danych JSON",
      "100% prywatności bez wysyłania danych na serwery"
    ],
    howToUseSteps: [
      "Wklej kod JSON w pole walidacji.",
      "Sprawdź status poprawności (Prawidłowy / Nieprawidłowy).",
      "Popraw błędy we wskazanych liniach."
    ]
  },
  "html-formatter": {
    name: "Formatowanie i Minifikacja HTML",
    description: "Upiększaj i kompresuj kod HTML, porządkując wcięcia tagów lub usuwając zbędne spacje dla szybszego ładowania stron.",
    seoTitle: "Formatowanie HTML Online - Upiększanie i Minifikacja HTML",
    metaDescription: "Formatuj i optymalizuj kod HTML. Estetyczne wcięcia lub minifikacja zmniejszająca wagę strony.",
    h1Heading: "Formatowanie i Minifikacja HTML",
    shortIntro: "Organizuj znaczniki HTML w przejrzystą strukturę lub kompresuj kod dla maksymalnej wydajności.",
    features: [
      "Automatyczne wcięcia dla zagnieżdżonych tagów",
      "Minifikacja redukująca rozmiar pliku",
      "Zachowanie bloków skryptów i stylów",
      "Szybkie kopiowanie jednym kliknięciem"
    ],
    howToUseSteps: [
      "Wpisz swój kod HTML w edytorze.",
      "Wybierz 'Upiększ' lub 'Minifikuj'.",
      "Skopiuj zoptymalizowany kod."
    ]
  },
  "js-minifier": {
    name: "Minifikator JavaScript",
    description: "Kompresuj i minifikuj kod JavaScript, usuwając komentarze i zbędne białe znaki dla szybszego działania witryn.",
    seoTitle: "Minifikator JS Online Za Darmo - Kompresja Kodu JavaScript",
    metaDescription: "Minifikuj kod JavaScript natychmiastowo. Zmniejsz wagę skryptów dla maksymalnej prędkości ładowania.",
    h1Heading: "Minifikator JavaScript Online",
    shortIntro: "Zmniejsz rozmiar plików JS bezpośrednio w przeglądarce, przyspieszając swoje aplikacje webowe.",
    features: [
      "Usuwanie zbędnych komentarzy i spacji",
      "Obliczanie procentu kompresji i zaoszczędzonych bajtów",
      "Tryb formatowania ułatwiający czytanie kodu",
      "Bezpieczne przetwarzanie w 100% po stronie klienta"
    ],
    howToUseSteps: [
      "Wklej kod JavaScript do panelu.",
      "Kliknij 'Minifikuj' w celu optymalizacji.",
      "Skopiuj skompresowany skrypt."
    ]
  },
  "base64-encoder": {
    name: "Koder Base64 Online",
    description: "Koduj zwykły tekst i ciągi znaków UTF-8 do formatu Base64 szybko, bezpiecznie i bez ograniczeń.",
    seoTitle: "Koder Base64 Online Za Darmo - Konwersja Tekstu na Base64",
    metaDescription: "Konwertuj tekst na format Base64 natychmiastowo. Obsługuje polskie znaki UTF-8, symbole i format URL-safe.",
    h1Heading: "Koder Base64 Online",
    shortIntro: "Przekształcaj ciągi tekstowe w standardową lub bezpieczną dla adresów URL reprezentację Base64.",
    features: [
      "Błyskawiczne kodowanie tekstu do Base64",
      "Pełne wsparcie dla polskich znaków i UTF-8",
      "Opcja formatu standardowego i URL-Safe",
      "Szybkie kopiowanie do schowka jednym kliknięciem"
    ],
    howToUseSteps: [
      "Wpisz lub wklej tekst w pole wejściowe.",
      "Wynik w Base64 generuje się automatycznie.",
      "Kliknij 'Kopiuj', aby pobrać zakodowany tekst."
    ]
  },
  "base64-decoder": {
    name: "Dekoder Base64 Online",
    description: "Dekoduj ciągi Base64 z powrotem do czytelnego tekstu z pełną obsługą znaków diakrytycznych UTF-8.",
    seoTitle: "Dekoder Base64 Online Za Darmo - Przywracanie Base64 na Tekst",
    metaDescription: "Dekoduj ciągi Base64 do zwykłego tekstu. Obsługuje format standardowy i URL-safe z automatyczną walidacją.",
    h1Heading: "Dekoder Base64 Online",
    shortIntro: "Przywracaj zakodowane dane Base64 do postaci oryginalnej w ułamku sekundy z pełną prywatnością.",
    features: [
      "Błyskawiczne dekodowanie w czasie rzeczywistym",
      "Automatyczne wykrywanie nieprawidłowych znaków",
      "Wsparcie dla Base64 tradycyjnego oraz URL-Safe",
      "W 100% prywatne przetwarzanie w przeglądarce"
    ],
    howToUseSteps: [
      "Wklej ciąg Base64 w pole tekstowe.",
      "Zdekodowany tekst pojawi się natychmiast w polu wynikowym.",
      "Skopiuj odzyskany tekst jednym kliknięciem."
    ]
  },
  "url-encoder-decoder": {
    name: "Koder i Dekoder URL",
    description: "Koduj i dekoduj parametry adresów URL oraz ciągi zapytań zgodnie ze standardem RFC 3986 (Percent-Encoding).",
    seoTitle: "Koder i Dekoder URL Online - Narzędzie Percent Encoding",
    metaDescription: "Koduj i dekoduj adresy URL oraz parametry zapytań. Zamieniaj znaki specjalne na %XX lub przywracaj zwykły tekst.",
    h1Heading: "Koder i Dekoder URL Online",
    shortIntro: "Czyść i formatuj adresy internetowe oraz parametry za pomocą standardowego kodowania procentowego.",
    features: [
      "Wsparcie dla metod encodeURI oraz encodeURIComponent",
      "Natychmiastowa konwersja dwukierunkowa",
      "Poprawna obsługa polskich znaków i znaków specjalnych",
      "Strukturalny podział parametrów zapytania"
    ],
    howToUseSteps: [
      "Wprowadź adres URL lub tekst w górnym polu.",
      "Wybierz 'Koduj' lub 'Dekoduj'.",
      "Skopiuj sformatowany wynik do swoich linków lub API."
    ]
  },
  "md5-generator": {
    name: "Generator Skrótów MD5",
    description: "Obliczaj 128-bitowe skróty kryptograficzne MD5 z dowolnego tekstu z wyborem wielkich lub małych liter.",
    seoTitle: "Generator MD5 Online Za Darmo - Obliczanie Sumy Kontrolnej MD5",
    metaDescription: "Generuj 32-znakowy skrót MD5 błyskawicznie. Obliczaj sumy kontrolne dla weryfikacji danych w przeglądarce.",
    h1Heading: "Generator Skrótów MD5 Online",
    shortIntro: "Twórz 32-znakowe sumy kontrolne MD5 bez wysyłania poufnych informacji na zewnętrzne serwery.",
    features: [
      "Błyskawiczne generowanie 32-znakowego skrótu MD5",
      "Wybór wielkości liter (małe / wielkie litery)",
      "Kalkulacja na żywo podczas pisania",
      "100% lokalne i bezpieczne działanie"
    ],
    howToUseSteps: [
      "Wpisz tekst w polu wejściowym.",
      "Skrót MD5 zostanie wygenerowany automatycznie.",
      "Kliknij przycisk kopiowania, aby zachować skrót."
    ]
  },
  "sha-generator": {
    name: "Generator Skrótów SHA (SHA-1, SHA-256, SHA-512)",
    description: "Generuj bezpieczne skróty kryptograficzne SHA-1, SHA-256 i SHA-512 przy użyciu natywnego Web Crypto API.",
    seoTitle: "Generator SHA-256 i SHA-1 Online Za Darmo",
    metaDescription: "Obliczaj skróty SHA-256, SHA-1 i SHA-512 natychmiastowo z wykorzystaniem wbudowanej kryptografii przeglądarki.",
    h1Heading: "Generator Skrótów SHA-256 / SHA-1",
    shortIntro: "Twórz bezpieczne sygnatury kryptograficzne i skróty SHA do weryfikacji integralności danych.",
    features: [
      "Wsparcie dla algorytmów SHA-1, SHA-256, SHA-384 i SHA-512",
      "Wysoka wydajność dzięki Web Crypto API",
      "Formaty wyjściowe szesnastkowe (Hex) oraz Base64",
      "Brak przesyłania danych przez internet"
    ],
    howToUseSteps: [
      "Wpisz lub wklej tekst źródłowy.",
      "Wybierz algorytm SHA (np. SHA-256).",
      "Skopiuj wygenerowany skrót szesnastkowy."
    ]
  },
  "uuid-generator": {
    name: "Generator UUID / GUID v4",
    description: "Generuj unikalne identyfikatory (UUID / GUID) v4 bezpieczne kryptograficznie pojedynczo lub masowo.",
    seoTitle: "Generator UUID v4 Online Za Darmo - Masowe Tworzenie GUID",
    metaDescription: "Twórz losowe, bezpieczne UUID i GUID v4. Generowanie hurtowe z opcjami myślników i wielkich liter.",
    h1Heading: "Generator UUID / GUID v4 Online",
    shortIntro: "Generuj unikalne identyfikatory uniwersalne (UUID v4) zgodne z normą RFC 4122 dla baz danych i API.",
    features: [
      "Generowanie hurtowe do 500 UUID jednocześnie",
      "Opcje myślników, wielkich liter i nawiasów klamrowych",
      "Kryptograficznie bezpieczna losowość (crypto.getRandomValues)",
      "Pobieranie jako plik tekstowy lub szybkie kopiowanie"
    ],
    howToUseSteps: [
      "Wybierz liczbę identyfikatorów do wygenerowania.",
      "Ustaw opcje formatowania.",
      "Kliknij 'Generuj UUID' i skopiuj listę."
    ]
  },
  "color-converter": {
    name: "Konwerter Kolorów (HEX, RGB, HSL, CMYK)",
    description: "Konwertuj kody kolorów między formatami HEX, RGB, HSL, HSV i CMYK z próbnikiem barw i kalkulatorem kontrastu.",
    seoTitle: "Konwerter Kolorów Online Za Darmo - HEX na RGB, HSL, CMYK",
    metaDescription: "Przeliczaj wartości kolorów między HEX, RGB, HSL i CMYK błyskawicznie. Zawiera próbnik barw i kod CSS do skopiowania.",
    h1Heading: "Konwerter Kolorów HEX, RGB i HSL",
    shortIntro: "Przeliczaj i synchronizuj formaty kolorów dla projektów graficznych i stron WWW z podglądem na żywo.",
    features: [
      "Błyskawiczna konwersja między HEX, RGB, HSL, HSV i CMYK",
      "Interaktywny selektor barw",
      "Gotowy do wklejenia kod CSS",
      "Weryfikacja kontrastu i dostępności WCAG"
    ],
    howToUseSteps: [
      "Wpisz kod koloru lub wybierz odcień na kole barw.",
      "Sprawdź przeliczone wartości we wszystkich formatach.",
      "Skopiuj żądany format jednym kliknięciem."
    ]
  },
  "github-zip-uploader": {
    name: "Wgrywarka ZIP na GitHub",
    description: "Wysyłaj i zatwierdzaj archiwa ZIP bezpośrednio do repozytoriów GitHub bez Git CLI z telefonu lub komputera.",
    seoTitle: "Wgrywarka ZIP na GitHub Online Za Darmo - Zatwierdzanie ZIP w Repozytorium",
    metaDescription: "Wysyłaj pliki ZIP na GitHub bezpośrednio z przeglądarki w telefonie lub na PC. Bez instalacji Git CLI, jeden czysty commit i pełne bezpieczeństwo.",
    h1Heading: "Wgrywarka ZIP na GitHub Online",
    shortIntro: "Rozpakuj i zatwierdź archiwa ZIP bezpośrednio w dowolnym repozytorium i gałęzi GitHub ze smartfona lub komputera.",
    features: [
      "100% po stronie klienta bez przesyłania plików i tokenów na serwery pośredniczące",
      "Wygodne dla urządzeń mobilnych: wysyłaj całe projekty z menedżera plików w Androidzie lub iOS",
      "Jeden atomowy commit przez oficjalne Git Data API GitHuba",
      "Automatyczne usuwanie zbędnych plików systemowych jak .DS_Store czy __MACOSX"
    ],
    howToUseSteps: [
      "Wpisz swój osobisty token dostępu GitHub (PAT).",
      "Podaj docelowe repozytorium oraz nazwę gałęzi.",
      "Wybierz archiwum ZIP ze swojego urządzenia.",
      "Kliknij 'Zatwierdź i Wyślij na GitHub'."
    ],
    benefits: [
      "Brak konieczności instalowania Gita czy wpisywania poleceń w terminalu",
      "Maksymalna prywatność dzięki bezpośredniej komunikacji z api.github.com",
      "Błyskawiczne linki do nowego commita i zaktualizowanego repozytorium"
    ],
    useCases: [
      "Programiści i studenci pracujący na telefonach lub tabletach",
      "Błyskawiczne wrzucanie pobranych szablonów stron i paczek ZIP na GitHub",
      "Praca na komputerach z ograniczeniami administracyjnymi bez Gita"
    ],
    faqs: [
      {
        question: "Czy przesyłanie plików ZIP na GitHub jest bezpieczne?",
        answer: "Tak, w 100%. Token i pliki są przetwarzane wyłącznie w pamięci podręcznej przeglądarki i trafiają prosto do api.github.com."
      },
      {
        question: "Jakich uprawnień wymaga token?",
        answer: "Uprawnienia 'repo' dla repozytoriów prywatnych lub 'public_repo' dla publicznych."
      }
    ]
  }
};

// ==========================================
// TURKISH (TR) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_TR: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "HTML - PDF Dönüştürücü",
    description: "HTML kodlarını ve web sayfalarını CSS stilleri, kenar boşlukları ve A4 desteğiyle temiz PDF belgelerine dönüştürün.",
    seoTitle: "HTML - PDF Dönüştürücü Ücretsiz Online - PDF Olarak Dışa Aktar",
    metaDescription: "HTML ve CSS kodlarını baskıya hazır PDF dosyalarına dönüştürün. Hızlı, güvenli ve tarayıcınızda canlı önizleme.",
    h1Heading: "HTML - PDF Dönüştürücü Online",
    shortIntro: "HTML ve CSS belgelerinizi doğrudan tarayıcınızda yüksek kalitede PDF olarak oluşturun ve indirin.",
    features: [
      "A4, Letter ve özel boyut desteği",
      "Eksiksiz CSS stili ve tipografi desteği",
      "İndirmeden önce anlık canlı önizleme",
      "Sunucuya yükleme olmadan %100 tarayıcı içi işleme"
    ],
    howToUseSteps: [
      "HTML ve CSS kodunuzu düzenleyiciye yapıştırın.",
      "Kenar boşluklarını, yönü ve sayfa boyutunu ayarlayın.",
      "Önizlemeyi kontrol edip 'PDF İndir' butonuna tıklayın."
    ]
  },
  "json-formatter": {
    name: "JSON Biçimlendirici ve Düzenleyici",
    description: "JSON kodunu sözdizimi vurgulama ve etkileşimli ağaç görünümü ile biçimlendirin, doğrulayın ve küçültün (Minify).",
    seoTitle: "JSON Biçimlendirici Ücretsiz Online - JSON Düzenleme ve Doğrulama",
    metaDescription: "Karışık JSON kodlarını anında düzenleyin ve doğrulayın. Sözdizimi hatalarını bulun, düğümleri daraltın ve temiz kodu kopyalayın.",
    h1Heading: "JSON Biçimlendirici ve Düzenleyici Online",
    shortIntro: "Karmaşık JSON verilerini ayarlanabilir girintileme, ağaç görünümü ve anlık hata kontrolüyle düzenleyin.",
    features: [
      "Özelleştirilebilir girinti (2 boşluk, 4 boşluk veya sekme)",
      "Daraltılabilir düğümlere sahip etkileşimli ağaç görünümü",
      "Canlı ortamlar için tek tıkla Minify (küçültme)",
      "Gerçek zamanlı sözdizimi hata tespiti"
    ],
    howToUseSteps: [
      "Ham JSON metnini giriş paneline yapıştırın.",
      "Girinti boyutunu seçip 'Biçimlendir' butonuna tıklayın.",
      "Ağaç yapısını inceleyin veya biçimlendirilmiş JSON'u kopyalayın."
    ]
  },
  "json-validator": {
    name: "JSON Doğrulayıcı ve Linter",
    description: "JSON dosyalarının RFC 8259 standartlarına uygunluğunu denetleyin; fazlalık virgülleri ve eksik parantezleri tespit edin.",
    seoTitle: "JSON Doğrulayıcı Online - JSON Sözdizimi ve Hata Kontrolü",
    metaDescription: "JSON sözdiziminizi anında çevrimiçi doğrulayın. Satır ve sütun numarasıyla kesin hata tespiti.",
    h1Heading: "Ücretsiz JSON Doğrulayıcı Online",
    shortIntro: "Herhangi bir JSON yapısının geçerliliğini tarayıcınızda milimetrik hata tespitiyle doğrulayın.",
    features: [
      "RFC 8259 standardına uygun anlık doğrulama",
      "Satır ve sütun numarasıyla kesin hata konumu",
      "Büyük boyutlu JSON dosyalarını işleme desteği",
      "Veri aktarımı olmadan tam gizlilik"
    ],
    howToUseSteps: [
      "JSON kodunu doğrulama kutusuna yapıştırın.",
      "Geçerlilik durumunu anında görün (Geçerli / Geçersiz).",
      "Belirtilen satırdaki hataları düzeltin."
    ]
  },
  "html-formatter": {
    name: "HTML Biçimlendirici ve Küçültücü",
    description: "HTML kodlarını etiket girintilerini düzenleyerek güzelleştirin veya boşlukları silerek dosya boyutunu küçültün.",
    seoTitle: "HTML Biçimlendirici Online - HTML Düzenle ve Minify Yap",
    metaDescription: "HTML kodunu biçimlendirin ve optimize edin. Sayfa yükleme hızını artırmak için girintileri düzenleyin veya küçültün.",
    h1Heading: "HTML Biçimlendirici ve Minifier",
    shortIntro: "HTML işaretlemenizi okunabilir bir yapıya dönüştürün veya web performansı için sıkıştırın.",
    features: [
      "İç içe etiketler için otomatik girintileme",
      "Dosya boyutunu düşüren etkili Minify",
      "Script ve stil bloklarını koruma",
      "Tek tıkla anında panoya kopyalama"
    ],
    howToUseSteps: [
      "HTML kodunuzu düzenleyiciye girin.",
      "'Biçimlendir' veya 'Küçült' seçeneğini seçin.",
      "Optimize edilmiş kodu kopyalayın."
    ]
  },
  "js-minifier": {
    name: "JavaScript Küçültücü (Minifier)",
    description: "Web sitelerinizin daha hızlı yüklenmesi için yorumları ve gereksiz boşlukları silerek JS kodunu sıkıştırın.",
    seoTitle: "JavaScript Minifier Ücretsiz Online - JS Kod Sıkıştırma",
    metaDescription: "JavaScript kodunuzu anında küçültün. Maksimum yükleme hızı için betik dosyası boyutunu azaltın.",
    h1Heading: "JavaScript Minifier Online",
    shortIntro: "Web uygulamalarınızın hızını artırmak için JavaScript dosyalarını doğrudan tarayıcınızda küçültün.",
    features: [
      "Gereksiz yorum ve boşlukların temizlenmesi",
      "Sıkıştırma oranı ve bayt tasarrufu hesabı",
      "Okunabilirlik için kod düzenleme modu",
      "%100 güvenli istemci taraflı işleme"
    ],
    howToUseSteps: [
      "JavaScript kodunuzu giriş alanına yapıştırın.",
      "İşlemi başlatmak için 'Küçült'e tıklayın.",
      "Sıkıştırılmış kodu projeniz için kopyalayın."
    ]
  },
  "base64-encoder": {
    name: "Base64 Kodlayıcı Online",
    description: "Düz metinleri ve UTF-8 dizgelerini Base64 formatına hızlı ve güvenli bir şekilde dönüştürün.",
    seoTitle: "Base64 Kodlayıcı Ücretsiz Online - Metni Base64'e Dönüştür",
    metaDescription: "Metin ve dizgeleri anında Base64 formatına dönüştürün. Türkçe karakterler, UTF-8 ve URL-safe desteği.",
    h1Heading: "Base64 Kodlayıcı Online",
    shortIntro: "Metin dizgelerinizi standart veya URL uyumlu Base64 biçimine doğrudan tarayıcınızda dönüştürün.",
    features: [
      "Metinden Base64'e gerçek zamanlı anında dönüştürme",
      "Türkçe karakterler ve UTF-8 tam desteği",
      "Standart ve URL-Safe format seçeneği",
      "Tek tıkla panoya hızlı kopyalama"
    ],
    howToUseSteps: [
      "Metninizi giriş kutusuna yazın veya yapıştırın.",
      "Base64 dizgesi anında üretilecektir.",
      "Sonucu kullanmak için 'Kopyala'ya tıklayın."
    ]
  },
  "base64-decoder": {
    name: "Base64 Çözücü Online",
    description: "Base64 ile kodlanmış dizgeleri UTF-8 desteğiyle orijinal okunabilir metne geri dönüştürün.",
    seoTitle: "Base64 Çözücü Ücretsiz Online - Base64'ü Metne Çevir",
    metaDescription: "Base64 dizgelerini anında düz metne çözün. Standart ve URL-safe formatlarını otomatik doğrulama ile destekler.",
    h1Heading: "Base64 Çözücü Online",
    shortIntro: "Base64 ile kodlanmış verileri milisaniyeler içinde güvenli ve gizli olarak orijinal metne geri getirin.",
    features: [
      "Anlık gerçek zamanlı kod çözme",
      "Geçersiz dizgeleri otomatik hata tespiti",
      "Standart ve URL-Safe Base64 desteği",
      "Tarayıcınızda %100 gizli ve güvenli"
    ],
    howToUseSteps: [
      "Base64 dizgesini metin alanına yapıştırın.",
      "Çözülen metin anında sonuç kutusunda görünecektir.",
      "Geri yüklenen metni tek tıkla kopyalayın."
    ]
  },
  "url-encoder-decoder": {
    name: "URL Kodlayıcı ve Çözücü",
    description: "URL adreslerini ve sorgu parametrelerini RFC 3986 standardına (Percent-Encoding) göre kodlayın ve çözün.",
    seoTitle: "URL Kodlayıcı ve Çözücü Online - Percent Encoding Aracı",
    metaDescription: "URL adreslerini ve sorgu parametrelerini kodlayın ve çözün. Özel karakterleri %XX formatına dönüştürün veya metne geri çevirin.",
    h1Heading: "URL Kodlayıcı ve Çözücü",
    shortIntro: "Web adreslerini ve sorgu parametrelerini standart yüzde kodlamasıyla kolayca temizleyin ve biçimlendirin.",
    features: [
      "encodeURI ve encodeURIComponent yöntemleri desteği",
      "Anlık çift yönlü dönüştürme",
      "Türkçe karakterler ve özel simgelerin doğru işlenmesi",
      "Sorgu parametrelerini yapısal ayrıştırma"
    ],
    howToUseSteps: [
      "URL veya metni üst alana girin.",
      "'Kodla' veya 'Çöz' seçeneğini seçin.",
      "Biçimlendirilmiş sonucu bağlantılarınız için kopyalayın."
    ]
  },
  "md5-generator": {
    name: "MD5 Hash Oluşturucu",
    description: "Herhangi bir metinden büyük/küçük harf seçenekleriyle 128 bitlik kriptografik MD5 hash değerleri üretin.",
    seoTitle: "MD5 Hash Oluşturucu Ücretsiz Online - MD5 Doğrulama Değeri",
    metaDescription: "32 karakterlik MD5 hash değerini anında üretin. Tarayıcınızda veri bütünlüğü için güvenli sağlama toplamı hesaplayın.",
    h1Heading: "MD5 Hash Oluşturucu Online",
    shortIntro: "Harici sunuculara veri göndermeden 32 basamaklı onaltılık MD5 hash değerlerini anında oluşturun.",
    features: [
      "32 karakterli MD5 hash anında oluşturma",
      "Büyük veya küçük harf çıktı seçeneği",
      "Yazarken anlık gerçek zamanlı hesaplama",
      "%100 yerel ve güvenli çalıştırma"
    ],
    howToUseSteps: [
      "Metni giriş kutusuna yazın.",
      "MD5 hash değeri otomatik olarak hesaplanacaktır.",
      "Hash değerini kaydetmek için kopyala butonuna tıklayın."
    ]
  },
  "sha-generator": {
    name: "SHA Hash Oluşturucu (SHA-1, SHA-256, SHA-512)",
    description: "Tarayıcının yerel Web Crypto API'sini kullanarak SHA-1, SHA-256 ve SHA-512 güvenli kriptografik özetler üretin.",
    seoTitle: "SHA-256 ve SHA-1 Hash Oluşturucu Ücretsiz Online",
    metaDescription: "SHA-256, SHA-1 ve SHA-512 hash değerlerini tarayıcının yerel kriptografi motoruyla anında hesaplayın.",
    h1Heading: "SHA-256 / SHA-1 Hash Oluşturucu",
    shortIntro: "Veri doğrulaması için yüksek güvenlikli kriptografik imzalar ve SHA özetleri oluşturun.",
    features: [
      "SHA-1, SHA-256, SHA-384 ve SHA-512 algoritmaları desteği",
      "Web Crypto API ile donanımsal hız",
      "Onaltılık (Hex) ve Base64 çıktı formatları",
      "Sunucuya hiçbir veri gönderilmez"
    ],
    howToUseSteps: [
      "Hashlenecek metni girin veya yapıştırın.",
      "İstediğiniz SHA algoritmasını seçin (örn: SHA-256).",
      "Üretilen onaltılık özeti kopyalayın."
    ]
  },
  "uuid-generator": {
    name: "UUID / GUID v4 Oluşturucu",
    description: "Kriptografik olarak güvenli sürüm 4 UUID ve GUID değerlerini tek tek veya toplu halde üretin.",
    seoTitle: "UUID v4 Oluşturucu Ücretsiz Online - Toplu GUID Üretme",
    metaDescription: "Rastgele ve güvenli UUID / GUID v4 üretin. Tireli/tiresiz ve büyük harf seçenekleriyle toplu oluşturma desteği.",
    h1Heading: "UUID / GUID v4 Oluşturucu Online",
    shortIntro: "Veritabanları ve API'ler için RFC 4122 uyumlu yüksek entropili benzersiz tanımlayıcılar (UUID v4) oluşturun.",
    features: [
      "Tek seferde 500 adede kadar toplu üretim",
      "Tireli, tiresiz, büyük harf ve süslü parantez ayarları",
      "Kriptografik rastlantısallık (crypto.getRandomValues)",
      "Metin dosyası olarak indirme veya hızlı kopyalama"
    ],
    howToUseSteps: [
      "Oluşturulacak UUID sayısını belirleyin.",
      "Biçimlendirme seçeneklerini ayarlayın.",
      "'UUID Oluştur' butonuna tıklayıp listeyi kopyalayın."
    ]
  },
  "color-converter": {
    name: "Renk Dönüştürücü (HEX, RGB, HSL, CMYK)",
    description: "HEX, RGB, HSL, HSV ve CMYK renk kodları arasında karşılıklı dönüşüm yapın, renk seçici ve kontrast oranını görün.",
    seoTitle: "Renk Dönüştürücü Ücretsiz Online - HEX'ten RGB, HSL, CMYK'ye",
    metaDescription: "Renk değerlerini HEX, RGB, HSL ve CMYK formatları arasında anında dönüştürün. Etkileşimli renk seçici ve CSS kodları.",
    h1Heading: "Renk Dönüştürücü (HEX, RGB, HSL)",
    shortIntro: "Web tasarımı için gerekli tüm renk kodlarını canlı görsel önizleme eşliğinde anında dönüştürün.",
    features: [
      "HEX, RGB, HSL, HSV ve CMYK arasında anlık çift yönlü dönüşüm",
      "Etkileşimli görsel renk seçici tekerlek",
      "Doğrudan kullanıma hazır CSS renk kodları",
      "WCAG kontrast ve okunabilirlik kontrolü"
    ],
    howToUseSteps: [
      "Renk kodunu yazın veya renk tekerleğinden bir ton seçin.",
      "Tüm renk uzaylarındaki karşılıklarını inceleyin.",
      "İhtiyacınız olan formatı tek tıkla kopyalayın."
    ]
  },
  "github-zip-uploader": {
    name: "GitHub ZIP Yükleyici",
    description: "ZIP arşivlerini Git CLI olmadan mobilden veya masaüstünden doğrudan herhangi bir GitHub deposuna yükleyin ve commit edin.",
    seoTitle: "GitHub ZIP Yükleyici Ücretsiz Online - ZIP Dosyalarını GitHub'a Commit Et",
    metaDescription: "ZIP arşivlerini telefonunuzdan veya bilgisayarınızdan doğrudan GitHub deposuna yükleyin. Git komutları olmadan, tek atomik commit ve %100 güvenli.",
    h1Heading: "GitHub ZIP Yükleyici Online",
    shortIntro: "ZIP projelerini tarayıcınızda açarak doğrudan herhangi bir GitHub deposuna ve dalına tek bir commit ile yükleyin.",
    features: [
      "%100 tarayıcı içi işlem, dosyalarınız veya belirteçleriniz harici sunucularda depolanmaz",
      "Mobil uyumlu: Android veya iOS dosya yöneticisinden tüm projeyi kolayca yükleyin",
      "GitHub resmi Git Data API'si üzerinden tek ve temiz bir atomik commit",
      ".DS_Store ve __MACOSX gibi gereksiz sistem dosyalarını otomatik olarak filtreleme"
    ],
    howToUseSteps: [
      "GitHub Kişisel Erişim Belirtecinizi (PAT) girin.",
      "Hedef depoyu ve dal adını belirtin.",
      "Cihazınızdan projenin ZIP dosyasını seçin.",
      "'Commit Et ve GitHub'a Yükle' butonuna tıklayın."
    ],
    benefits: [
      "Terminal veya Git kurulumuna ihtiyaç duymaz",
      "Doğrudan api.github.com ile güvenli ve hızlı iletişim",
      "Oluşturulan yeni commit ve depoya anında erişim bağlantısı"
    ],
    useCases: [
      "Telefon veya tabletten kod yazan yazılımcılar ve öğrenciler",
      "İndirilen web şablonları veya ZIP başlangıç paketlerini hızlıca GitHub'a aktarma",
      "Komut satırı izinleri olmayan kısıtlı bilgisayarlarda çalışma"
    ],
    faqs: [
      {
        question: "ZIP dosyalarımı bu araçla GitHub'a yüklemek güvenli mi?",
        answer: "Evet, %100 güvenlidir. Bilgileriniz yalnızca tarayıcı belleğinde işlenir ve doğrudan GitHub API'sine iletilir."
      },
      {
        question: "Belirteç için hangi izinler gereklidir?",
        answer: "Özel depolar için 'repo', genel depolar için 'public_repo' izni gereklidir."
      }
    ]
  }
};

// ==========================================
// VIETNAMESE (VI) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_VI: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "Công cụ Chuyển đổi HTML sang PDF",
    description: "Chuyển đổi mã HTML và trang web thành tài liệu PDF sắc nét với hỗ trợ CSS, căn lề và khổ giấy A4.",
    seoTitle: "Chuyển HTML sang PDF Miễn Phí Trực Tuyến - Xuất File PDF",
    metaDescription: "Chuyển đổi mã HTML và CSS thành tệp PDF sẵn sàng in ấn. Nhanh chóng, an toàn và có bản xem trước trực tiếp.",
    h1Heading: "Chuyển đổi HTML sang PDF Trực Tuyến",
    shortIntro: "Hiển thị và xuất các tài liệu HTML/CSS thành tệp PDF chất lượng cao ngay trong trình duyệt của bạn.",
    features: [
      "Hỗ trợ khổ giấy A4, Letter và kích thước tùy chỉnh",
      "Hỗ trợ đầy đủ phong cách CSS và bố cục phản hồi",
      "Xem trước trực tiếp thời gian thực trước khi tải xuống",
      "Xử lý 100% tại trình duyệt không cần tải lên máy chủ"
    ],
    howToUseSteps: [
      "Dán mã HTML và CSS vào trình chỉnh sửa.",
      "Tùy chỉnh lề, hướng trang và kích thước giấy.",
      "Kiểm tra bản xem trước và nhấp vào 'Tải xuống PDF'."
    ]
  },
  "json-formatter": {
    name: "Định dạng & Làm đẹp JSON",
    description: "Định dạng, làm đẹp, kiểm tra hợp lệ và nén chuỗi JSON với tính năng tô sáng cú pháp và cây phân cấp trực quan.",
    seoTitle: "Định dạng JSON Miễn Phí Trực Tuyến - Làm Đẹp & Kiểm Tra JSON",
    metaDescription: "Định dạng và kiểm tra cú pháp JSON tức thì. Sửa lỗi cú pháp, thu gọn nút dữ liệu và sao chép mã sạch.",
    h1Heading: "Định dạng & Làm đẹp JSON Trực Tuyến",
    shortIntro: "Cấu trúc dữ liệu JSON phức tạp với thụt lề tùy chọn, trình xem cây và phát hiện lỗi tức thì.",
    features: [
      "Tùy chọn thụt đầu dòng (2 khoảng trắng, 4 khoảng trắng hoặc tab)",
      "Trình xem cây tương tác với các nút có thể thu gọn",
      "Nén Minify một chạm cho môi trường thực tế",
      "Phát hiện và tô sáng lỗi cú pháp theo thời gian thực"
    ],
    howToUseSteps: [
      "Dán chuỗi JSON thô vào khung nhập liệu.",
      "Chọn kiểu thụt lề và nhấp vào 'Định dạng'.",
      "Khám phá cấu trúc cây hoặc sao chép JSON đã định dạng."
    ]
  },
  "json-validator": {
    name: "Kiểm tra Tính Hợp lệ JSON & Linter",
    description: "Kiểm tra cú pháp JSON theo chuẩn RFC 8259, phát hiện dấu phẩy thừa, dấu ngoặc thiếu và lỗi định dạng.",
    seoTitle: "Kiểm tra JSON Trực Tuyến - Phát Hiện Lỗi Cú Pháp JSON",
    metaDescription: "Kiểm tra tính hợp lệ của chuỗi JSON trực tuyến. Chỉ rõ số dòng và số cột bị lỗi một cách chính xác.",
    h1Heading: "Kiểm tra JSON Hợp lệ Miễn Phí Trực Tuyến",
    shortIntro: "Xác thực cấu trúc JSON với chẩn đoán vị trí lỗi chính xác tới từng dòng ngay trong trình duyệt.",
    features: [
      "Xác thực tức thì theo tiêu chuẩn RFC 8259",
      "Xác định chính xác số dòng và số cột xảy ra lỗi",
      "Hỗ trợ phân tích các tệp JSON kích thước lớn",
      "Bảo mật tuyệt đối không gửi dữ liệu ra ngoài"
    ],
    howToUseSteps: [
      "Dán chuỗi JSON vào khu vực kiểm tra.",
      "Quan sát trạng thái hợp lệ (Hợp lệ / Không hợp lệ) ngay lập tức.",
      "Sửa lỗi tại vị trí dòng được chỉ dẫn."
    ]
  },
  "html-formatter": {
    name: "Định dạng & Nén HTML",
    description: "Làm đẹp hoặc nén mã HTML bằng cách thụt lề các thẻ gọn gàng hoặc loại bỏ khoảng trắng thừa để tăng tốc độ tải trang.",
    seoTitle: "Định dạng HTML Trực Tuyến - Làm Đẹp & Minify HTML",
    metaDescription: "Định dạng và tối ưu hóa mã HTML. Thụt lề dễ đọc hoặc nén dung lượng trang web để tăng tốc độ tải.",
    h1Heading: "Định dạng & Nén Mã HTML",
    shortIntro: "Tổ chức mã HTML thành cấu trúc rõ ràng hoặc nén lại để tối ưu hóa hiệu suất website.",
    features: [
      "Tự động thụt lề cho các thẻ HTML lồng nhau",
      "Nén dung lượng tệp hiệu quả",
      "Bảo toàn nguyên vẹn các khối script và style",
      "Sao chép kết quả nhanh chóng với một cú nhấp chuột"
    ],
    howToUseSteps: [
      "Nhập mã HTML vào trình chỉnh sửa.",
      "Chọn 'Làm đẹp' hoặc 'Nén'.",
      "Sao chép mã đã được tối ưu hóa."
    ]
  },
  "js-minifier": {
    name: "Nén Mã JavaScript (Minifier)",
    description: "Nén và giảm dung lượng mã JavaScript bằng cách xóa chú thích và khoảng trắng thừa để trang web tải nhanh hơn.",
    seoTitle: "Nén JS Trực Tuyến Miễn Phí - Nén Mã JavaScript",
    metaDescription: "Nén mã JavaScript của bạn tức thì. Giảm dung lượng tệp script để tăng tốc độ tải trang web tối đa.",
    h1Heading: "Nén JavaScript Trực Tuyến",
    shortIntro: "Giảm dung lượng tệp JavaScript trực tiếp trong trình duyệt để cải thiện tốc độ ứng dụng web của bạn.",
    features: [
      "Xóa sạch các chú thích và khoảng trắng dư thừa",
      "Tính toán tỷ lệ nén và số byte tiết kiệm được",
      "Chế độ làm đẹp phục hồi khả năng đọc mã",
      "Xử lý 100% an toàn ở phía máy khách"
    ],
    howToUseSteps: [
      "Dán mã JavaScript vào bảng nhập liệu.",
      "Nhấp vào 'Nén' để bắt đầu xử lý.",
      "Sao chép đoạn mã đã nén cho dự án của bạn."
    ]
  },
  "base64-encoder": {
    name: "Mã hóa Base64 Trực Tuyến",
    description: "Mã hóa văn bản thông thường và chuỗi UTF-8 tiếng Việt sang định dạng Base64 nhanh chóng và an toàn.",
    seoTitle: "Mã hóa Base64 Miễn Phí Trực Tuyến - Chuyển Văn Bản sang Base64",
    metaDescription: "Chuyển đổi văn bản sang Base64 tức thì. Hỗ trợ tiếng Việt có dấu, ký tự UTF-8 và định dạng an toàn cho URL.",
    h1Heading: "Mã hóa Base64 Trực Tuyến",
    shortIntro: "Chuyển đổi chuỗi văn bản thành định dạng Base64 tiêu chuẩn hoặc an toàn cho URL ngay trong trình duyệt.",
    features: [
      "Mã hóa tức thì theo thời gian thực",
      "Hỗ trợ đầy đủ tiếng Việt có dấu và ký tự quốc tế UTF-8",
      "Tùy chọn định dạng tiêu chuẩn hoặc URL-Safe",
      "Sao chép nhanh vào bộ nhớ tạm chỉ với một cú nhấp chuột"
    ],
    howToUseSteps: [
      "Nhập hoặc dán văn bản vào ô đầu vào.",
      "Chuỗi Base64 sẽ được tạo tự động ngay lập tức.",
      "Nhấp vào 'Sao chép' để sử dụng chuỗi đã mã hóa."
    ]
  },
  "base64-decoder": {
    name: "Giải mã Base64 Trực Tuyến",
    description: "Giải mã chuỗi Base64 trở lại văn bản gốc đọc được với hỗ trợ đầy đủ tiếng Việt và bảng mã UTF-8.",
    seoTitle: "Giải mã Base64 Miễn Phí Trực Tuyến - Chuyển Base64 sang Văn Bản",
    metaDescription: "Giải mã chuỗi Base64 thành văn bản thuần túy tức thì. Hỗ trợ định dạng tiêu chuẩn và URL-safe có kiểm tra hợp lệ.",
    h1Heading: "Giải mã Base64 Trực Tuyến",
    shortIntro: "Khôi phục dữ liệu đã mã hóa Base64 về văn bản gốc trong tích tắc một cách an toàn và bảo mật.",
    features: [
      "Giải mã tức thì theo thời gian thực",
      "Tự động phát hiện lỗi với chuỗi Base64 không hợp lệ",
      "Hỗ trợ cả chuỗi Base64 chuẩn và URL-Safe",
      "Bảo mật 100% bên trong trình duyệt của bạn"
    ],
    howToUseSteps: [
      "Dán chuỗi Base64 vào ô văn bản.",
      "Văn bản được giải mã sẽ xuất hiện ngay lập tức ở ô kết quả.",
      "Sao chép văn bản đã phục hồi chỉ với một cú nhấp chuột."
    ]
  },
  "url-encoder-decoder": {
    name: "Mã hóa và Giải mã URL",
    description: "Mã hóa và giải mã liên kết URL cùng các tham số truy vấn theo tiêu chuẩn RFC 3986 (Percent-Encoding).",
    seoTitle: "Mã hóa & Giải mã URL Trực Tuyến - Công Cụ Percent Encoding",
    metaDescription: "Mã hóa và giải mã đường dẫn URL và chuỗi truy vấn. Chuyển ký tự đặc biệt thành dạng %XX hoặc giải mã sang văn bản thường.",
    h1Heading: "Mã hóa & Giải mã Đường Dẫn URL",
    shortIntro: "Làm sạch và định dạng địa chỉ web và tham số URL với chuẩn mã hóa phần trăm chính xác.",
    features: [
      "Hỗ trợ hai phương thức encodeURI và encodeURIComponent",
      "Chuyển đổi hai chiều tức thì",
      "Xử lý chuẩn xác tiếng Việt có dấu và các ký tự đặc biệt",
      "Phân tích cấu trúc tham số truy vấn rõ ràng"
    ],
    howToUseSteps: [
      "Nhập URL hoặc văn bản vào trường phía trên.",
      "Chọn 'Mã hóa' hoặc 'Giải mã'.",
      "Sao chép kết quả đã xử lý cho các liên kết hoặc API của bạn."
    ]
  },
  "md5-generator": {
    name: "Tạo Mã Băm MD5 Trực Tuyến",
    description: "Tính toán chuỗi băm mật mã MD5 128-bit từ văn bản bất kỳ với tùy chọn chữ hoa hoặc chữ thường.",
    seoTitle: "Tạo Mã Băm MD5 Miễn Phí Trực Tuyến - Tính Checksum MD5",
    metaDescription: "Tạo mã băm MD5 32 ký tự tức thì. Tính toán mã kiểm tra tính toàn vẹn của dữ liệu an toàn ngay trong trình duyệt.",
    h1Heading: "Tạo Mã Băm MD5 Trực Tuyến",
    shortIntro: "Tạo chuỗi băm thập lục phân MD5 32 ký tự tức thì mà không cần gửi dữ liệu đến máy chủ bên ngoài.",
    features: [
      "Tạo chuỗi băm MD5 32 ký tự ngay lập tức",
      "Tùy chọn kết quả chữ hoa hoặc chữ thường",
      "Tính toán trực tiếp ngay khi bạn gõ văn bản",
      "Xử lý 100% cục bộ và an toàn tuyệt đối"
    ],
    howToUseSteps: [
      "Nhập văn bản vào ô nhập liệu.",
      "Mã băm MD5 sẽ được tính toán tự động.",
      "Nhấp vào nút sao chép để lưu mã băm."
    ]
  },
  "sha-generator": {
    name: "Tạo Mã Băm SHA (SHA-1, SHA-256, SHA-512)",
    description: "Tạo các mã băm mật mã bảo mật SHA-1, SHA-256 và SHA-512 sử dụng Web Crypto API gốc của trình duyệt.",
    seoTitle: "Tạo Mã Băm SHA-256 & SHA-1 Miễn Phí Trực Tuyến",
    metaDescription: "Tính toán mã băm SHA-256, SHA-1 và SHA-512 tức thì với công cụ mật mã gốc của trình duyệt.",
    h1Heading: "Tạo Mã Băm SHA-256 / SHA-1",
    shortIntro: "Tạo chữ ký mật mã an toàn cao và tóm lược SHA để xác minh tính toàn vẹn của dữ liệu.",
    features: [
      "Hỗ trợ đầy đủ các thuật toán SHA-1, SHA-256, SHA-384 và SHA-512",
      "Tốc độ cực nhanh nhờ Web Crypto API gốc",
      "Định dạng đầu ra Hex và Base64",
      "Không gửi bất kỳ dữ liệu nào qua mạng"
    ],
    howToUseSteps: [
      "Nhập hoặc dán văn bản cần băm.",
      "Chọn thuật toán SHA mong muốn (ví dụ: SHA-256).",
      "Sao chép chuỗi mã băm kết quả."
    ]
  },
  "uuid-generator": {
    name: "Tạo UUID / GUID v4 Trực Tuyến",
    description: "Tạo định danh duy nhất toàn cầu (UUID / GUID) v4 an toàn mật mã đơn lẻ hoặc hàng loạt với nhiều tùy chọn.",
    seoTitle: "Tạo UUID v4 Miễn Phí Trực Tuyến - Tạo Hàng Loạt GUID",
    metaDescription: "Tạo UUID và GUID v4 ngẫu nhiên và an toàn. Hỗ trợ tạo hàng loạt với tùy chọn dấu gạch nối và chữ in hoa.",
    h1Heading: "Tạo UUID / GUID v4 Trực Tuyến",
    shortIntro: "Tạo định danh duy nhất toàn cầu (UUID v4) chuẩn RFC 4122 cho cơ sở dữ liệu và các điểm cuối API.",
    features: [
      "Tạo hàng loạt lên đến 500 UUID cùng một lúc",
      "Tùy chọn có dấu gạch nối, chữ hoa và dấu ngoặc nhọn",
      "Ngẫu nhiên an toàn mật mã (crypto.getRandomValues)",
      "Tải xuống dưới dạng tệp văn bản hoặc sao chép nhanh"
    ],
    howToUseSteps: [
      "Chọn số lượng UUID bạn cần tạo.",
      "Thiết lập các tùy chọn định dạng.",
      "Nhấp vào 'Tạo UUID' và sao chép danh sách."
    ]
  },
  "color-converter": {
    name: "Chuyển Đổi Mã Màu (HEX, RGB, HSL, CMYK)",
    description: "Chuyển đổi qua lại giữa các mã màu HEX, RGB, HSL, HSV và CMYK kèm bộ chọn màu trực quan và tỷ lệ tương phản.",
    seoTitle: "Chuyển Đổi Mã Màu Miễn Phí Trực Tuyến - HEX sang RGB, HSL, CMYK",
    metaDescription: "Chuyển đổi giá trị màu giữa HEX, RGB, HSL và CMYK tức thì. Tích hợp bộ chọn màu trực quan và mã CSS có sẵn.",
    h1Heading: "Chuyển Đổi Mã Màu HEX, RGB và HSL",
    shortIntro: "Chuyển đổi và đồng bộ hóa các định dạng màu sắc cho thiết kế web với bản xem trước trực quan tức thì.",
    features: [
      "Chuyển đổi hai chiều tức thì giữa HEX, RGB, HSL, HSV và CMYK",
      "Bảng chọn màu trực quan và sinh động",
      "Mã CSS chuẩn sẵn sàng để sao chép",
      "Kiểm tra độ tương phản và khả năng tiếp cận WCAG"
    ],
    howToUseSteps: [
      "Nhập mã màu hoặc chọn một sắc thái từ vòng tròn màu.",
      "Xem kết quả quy đổi trên tất cả các không gian màu.",
      "Sao chép định dạng bạn cần chỉ với một cú nhấp chuột."
    ]
  },
  "github-zip-uploader": {
    name: "Công cụ Tải ZIP lên GitHub",
    description: "Tải lên và commit tệp ZIP trực tiếp vào bất kỳ kho lưu trữ GitHub nào mà không cần Git CLI từ điện thoại hoặc máy tính.",
    seoTitle: "Tải ZIP lên GitHub Miễn Phí Trực Tuyến - Commit Tệp ZIP vào Kho Lưu Trữ",
    metaDescription: "Tải các tệp ZIP lên GitHub trực tiếp từ trình duyệt điện thoại hoặc PC. Không cần cài đặt Git CLI, commit nguyên tử duy nhất và bảo mật 100%.",
    h1Heading: "Công cụ Tải ZIP lên GitHub Trực Tuyến",
    shortIntro: "Giải nén và commit toàn bộ dự án ZIP trực tiếp vào bất kỳ kho lưu trữ và nhánh GitHub nào ngay trên trình duyệt.",
    features: [
      "Xử lý 100% trong trình duyệt, không lưu trữ tệp hay mã truy cập trên máy chủ trung gian",
      "Tối ưu cho di động: đẩy toàn bộ dự án từ trình quản lý tệp Android hoặc iOS",
      "Một commit nguyên tử duy nhất qua API Git Data chính thức của GitHub",
      "Tự động loại bỏ các tệp rác hệ thống như .DS_Store và __MACOSX"
    ],
    howToUseSteps: [
      "Nhập mã truy cập cá nhân (PAT) GitHub của bạn.",
      "Chỉ định kho lưu trữ đích và tên nhánh.",
      "Chọn tệp ZIP dự án từ thiết bị của bạn.",
      "Nhấp vào 'Commit & Đẩy lên GitHub'."
    ],
    benefits: [
      "Không cần cài đặt Git hay sử dụng dòng lệnh terminal",
      "Bảo mật tối đa nhờ kết nối trực tiếp đến api.github.com",
      "Nhận ngay liên kết tới commit và nhánh vừa được cập nhật"
    ],
    useCases: [
      "Lập trình viên và học sinh thao tác trên điện thoại hoặc máy tính bảng",
      "Đưa các template tải về hoặc bộ khung ZIP lên GitHub nhanh chóng",
      "Làm việc trên các máy tính hạn chế quyền quản trị hoặc không có Git"
    ],
    faqs: [
      {
        question: "Tải tệp ZIP lên GitHub bằng công cụ này có an toàn không?",
        answer: "Có, an toàn 100%. Tệp và mã token chỉ nằm trong bộ nhớ trình duyệt và gửi thẳng đến api.github.com."
      },
      {
        question: "Cần những quyền gì cho mã truy cập token?",
        answer: "Quyền 'repo' đối với kho riêng tư hoặc 'public_repo' đối với kho công khai."
      }
    ]
  }
};

// ==========================================
// KOREAN (KO) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_KO: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "HTML PDF 변환기",
    description: "HTML 코드 및 웹페이지를 CSS 스타일, 여백 및 A4 크기를 지원하는 깔끔한 인쇄용 PDF 문서로 변환합니다.",
    seoTitle: "HTML PDF 변환기 무료 온라인 - 웹페이지 PDF 내보내기",
    metaDescription: "HTML 및 CSS 코드를 인쇄 준비된 PDF 파일로 즉시 변환합니다. 브라우저에서 안전하게 실시간 미리보기 지원.",
    h1Heading: "HTML PDF 변환기 온라인",
    shortIntro: "브라우저에서 직접 HTML과 CSS를 고품질 PDF 문서로 렌더링하고 내보냅니다.",
    features: [
      "A4, Letter 및 사용자 정의 용지 크기 지원",
      "CSS 스타일 및 반응형 레이아웃 완벽 지원",
      "다운로드 전 실시간 라이브 미리보기 제공",
      "서버 업로드 없는 100% 브라우저 내 안전 처리"
    ],
    howToUseSteps: [
      "HTML 및 CSS 코드를 에디터에 붙여넣습니다.",
      "여백, 용지 방향(가로/세로) 및 용지 크기를 설정합니다.",
      "미리보기를 확인한 후 'PDF 다운로드'를 클릭합니다."
    ]
  },
  "json-formatter": {
    name: "JSON 포맷터 & 뷰어",
    description: "JSON 코드의 구문 강조 및 대화형 트리 뷰를 통해 코드를 정렬, 검증 및 Minify(압축)합니다.",
    seoTitle: "JSON 포맷터 무료 온라인 - JSON 정렬 및 오류 검증",
    metaDescription: "정리되지 않은 JSON 코드를 즉시 정렬하고 유효성을 검사합니다. 구문 오류 수정, 노드 접기 및 정리된 코드 복사.",
    h1Heading: "JSON 포맷터 & 유효성 검사기",
    shortIntro: "사용자 정의 들여쓰기와 대화형 트리 뷰를 통해 복잡한 JSON 데이터를 체계적으로 구조화합니다.",
    features: [
      "들여쓰기 설정 (2칸 공백, 4칸 공백 또는 탭)",
      "접고 펼칠 수 있는 대화형 트리 보기",
      "프로덕션 배포를 위한 원클릭 Minify 압축",
      "실시간 구문 오류 감지 및 하이라이트"
    ],
    howToUseSteps: [
      "원시 JSON 텍스트를 입력 패널에 붙여넣습니다.",
      "들여쓰기 간격을 선택하고 '포맷'을 클릭합니다.",
      "트리 구조를 탐색하거나 정리된 JSON을 복사합니다."
    ]
  },
  "json-validator": {
    name: "JSON 유효성 검사기 & 린터",
    description: "RFC 8259 표준에 따라 JSON 구문을 엄격히 검사하고 누락된 괄호나 불필요한 쉼표를 찾아냅니다.",
    seoTitle: "JSON 유효성 검사기 온라인 - JSON 구문 및 오류 검사",
    metaDescription: "JSON 구문 오류를 온라인에서 즉시 검사합니다. 정확한 오류 발생 라인과 열 번호를 안내합니다.",
    h1Heading: "무료 JSON 유효성 검사기 온라인",
    shortIntro: "브라우저에서 모든 JSON 데이터의 유효성을 정밀하게 검증하고 오류 위치를 즉시 확인합니다.",
    features: [
      "RFC 8259 표준 준수 실시간 즉시 유효성 검사",
      "오류 발생 라인 및 컬럼 번호 정밀 표시",
      "대용량 JSON 파일 고속 분석 지원",
      "외부 서버 데이터 전송 없는 완벽한 개인정보 보호"
    ],
    howToUseSteps: [
      "검사할 JSON 코드를 입력창에 붙여넣습니다.",
      "실시간 유효성 상태(유효 / 무효)를 즉시 확인합니다.",
      "표시된 라인의 구문 오류를 수정합니다."
    ]
  },
  "html-formatter": {
    name: "HTML 포맷터 & 압축기",
    description: "HTML 태그 들여쓰기를 보기 좋게 정렬하거나 불필요한 공백을 제거하여 파일 용량을 압축합니다.",
    seoTitle: "HTML 포맷터 온라인 - HTML 정렬 및 Minify 압축",
    metaDescription: "HTML 코드를 정렬하고 최적화합니다. 가독성 높은 계층 정렬 또는 웹 속도 개선을 위한 Minify 지원.",
    h1Heading: "HTML 포맷터 & Minifier",
    shortIntro: "HTML 마크업을 가독성 있게 정리하거나 웹사이트 속도 향상을 위해 압축합니다.",
    features: [
      "중첩 태그 자동 들여쓰기 정렬",
      "파일 크기를 줄여주는 효율적인 Minify 압축",
      "스크립트 및 스타일 블록의 안전한 보존",
      "원클릭 빠른 클립보드 복사"
    ],
    howToUseSteps: [
      "HTML 코드를 에디터에 입력합니다.",
      "'정렬' 또는 'Minify'를 선택합니다.",
      "최적화된 코드를 복사합니다."
    ]
  },
  "js-minifier": {
    name: "자바스크립트 압축기 (JS Minifier)",
    description: "주석과 불필요한 공백을 제거하여 JavaScript 코드를 압축하고 웹 페이지 로딩 속도를 향상시킵니다.",
    seoTitle: "자바스크립트 압축기 무료 온라인 - JS 코드 Minify",
    metaDescription: "JavaScript 코드를 즉시 압축합니다. 스크립트 파일 크기를 줄여 웹사이트 로딩 속도를 최적화하세요.",
    h1Heading: "JavaScript Minifier 온라인",
    shortIntro: "브라우저에서 직접 JS 파일 용량을 축소하여 웹 애플리케이션의 성능을 개선합니다.",
    features: [
      "불필요한 주석 및 공백 완벽 제거",
      "압축률 및 절약된 바이트 용량 자동 계산",
      "가독성 복원을 위한 코드 정렬 모드 지원",
      "클라이언트 측 100% 안전한 연산 처리"
    ],
    howToUseSteps: [
      "입력창에 JavaScript 코드를 붙여넣습니다.",
      "'Minify' 버튼을 클릭하여 압축을 실행합니다.",
      "압축된 최적화 스크립트를 복사합니다."
    ]
  },
  "base64-encoder": {
    name: "Base64 인코더 온라인",
    description: "일반 텍스트 및 한글 UTF-8 문자열을 Base64 포맷으로 빠르고 안전하게 변환합니다.",
    seoTitle: "Base64 인코더 무료 온라인 - 텍스트를 Base64로 변환",
    metaDescription: "텍스트 및 문자열을 Base64 형식으로 즉시 변환합니다. 한글 UTF-8, 특수 문자 및 URL-Safe 규격 완벽 지원.",
    h1Heading: "Base64 인코더 온라인",
    shortIntro: "브라우저에서 텍스트 문자열을 표준 또는 URL 안전 Base64 형식으로 고속 변환합니다.",
    features: [
      "텍스트에서 Base64로의 실시간 즉시 인코딩",
      "한글 및 UTF-8 특수 문자 완벽 지원",
      "표준 포맷 및 URL-Safe 옵션 선택",
      "원클릭 빠른 클립보드 복사"
    ],
    howToUseSteps: [
      "입력 상자에 변환할 텍스트를 입력합니다.",
      "Base64 문자열이 실시간으로 생성됩니다.",
      "'복사'를 클릭하여 결과를 바로 사용합니다."
    ]
  },
  "base64-decoder": {
    name: "Base64 디코더 온라인",
    description: "Base64로 인코딩된 문자열을 한글 UTF-8 텍스트로 정확하게 복원하여 디코딩합니다.",
    seoTitle: "Base64 디코더 무료 온라인 - Base64를 텍스트로 복원",
    metaDescription: "Base64 문자열을 원본 텍스트로 즉시 디코딩합니다. 한글 UTF-8 및 URL-Safe 형식 완벽 지원.",
    h1Heading: "Base64 디코더 온라인",
    shortIntro: "Base64 데이터를 밀리초 단위로 안전하고 비공개로 원본 텍스트로 복원합니다.",
    features: [
      "실시간 즉각적인 디코딩 처리",
      "유효하지 않은 Base64 문자열 자동 오류 감지",
      "표준 및 URL-Safe Base64 포맷 지원",
      "브라우저 내 100% 안전한 개인정보 보호"
    ],
    howToUseSteps: [
      "Base64 문자열을 텍스트 영역에 붙여넣습니다.",
      "디코딩된 텍스트가 결과창에 즉시 표시됩니다.",
      "복원된 일반 텍스트를 클릭하여 복사합니다."
    ]
  },
  "url-encoder-decoder": {
    name: "URL 인코더 & 디코더",
    description: "RFC 3986 표준에 따라 웹 URL 및 쿼리 파라미터를 퍼센트 인코딩(%XX)으로 변환 및 복원합니다.",
    seoTitle: "URL 인코더 & 디코더 온라인 - Percent Encoding 도구",
    metaDescription: "URL 주소 및 쿼리 문자열을 인코딩/디코딩합니다. 특수문자를 %XX로 변환하거나 일반 텍스트로 복원.",
    h1Heading: "URL 인코더 & 디코더 온라인",
    shortIntro: "표준 퍼센트 인코딩을 통해 웹 주소와 쿼리 파라미터를 안전하게 정리하고 변환합니다.",
    features: [
      "encodeURI 및 encodeURIComponent 두 가지 방식 지원",
      "실시간 양방향 고속 변환",
      "한글 및 특수 기호 문자열 완벽 처리",
      "쿼리 파라미터 구조적 분해 보기 지원"
    ],
    howToUseSteps: [
      "상단 입력란에 URL 또는 텍스트를 입력합니다.",
      "'인코드' 또는 '디코드'를 선택합니다.",
      "변환된 결과를 복사하여 링크 또는 API에 적용합니다."
    ]
  },
  "md5-generator": {
    name: "MD5 해시 생성기",
    description: "모든 텍스트에서 128비트 암호화 MD5 해시를 대문자 또는 소문자로 즉시 계산하여 생성합니다.",
    seoTitle: "MD5 해시 생성기 무료 온라인 - MD5 체크섬 계산",
    metaDescription: "32자리 MD5 해시를 온라인에서 즉시 생성합니다. 브라우저에서 데이터 무결성 검증을 위한 체크섬 계산.",
    h1Heading: "MD5 해시 생성기 온라인",
    shortIntro: "외부 서버 전송 없이 브라우저에서 32자리 16진수 MD5 체크섬을 즉시 생성합니다.",
    features: [
      "32자 MD5 해시 실시간 즉시 생성",
      "대문자 또는 소문자 출력 형식 선택",
      "텍스트 입력과 동시에 즉각적인 계산",
      "100% 로컬 기반 안전한 보안 처리"
    ],
    howToUseSteps: [
      "입력창에 텍스트를 입력합니다.",
      "MD5 해시가 자동으로 계산됩니다.",
      "복사 버튼을 클릭하여 해시값을 가져옵니다."
    ]
  },
  "sha-generator": {
    name: "SHA 해시 생성기 (SHA-1, SHA-256, SHA-512)",
    description: "브라우저 내장 Web Crypto API를 사용하여 SHA-1, SHA-256, SHA-512 암호화 해시를 안전하게 생성합니다.",
    seoTitle: "SHA-256 & SHA-1 해시 생성기 무료 온라인",
    metaDescription: "SHA-256, SHA-1, SHA-512 해시를 브라우저 내장 암호화 엔진으로 즉시 계산합니다. 초고속 및 안전.",
    h1Heading: "SHA-256 / SHA-1 해시 생성기",
    shortIntro: "데이터 무결성 검증을 위한 고강도 암호화 서명 및 SHA 다이제스트를 생성합니다.",
    features: [
      "SHA-1, SHA-256, SHA-384, SHA-512 표준 알고리즘 지원",
      "Web Crypto API를 통한 하드웨어 가속 성능",
      "16진수(Hex) 및 Base64 출력 포맷 지원",
      "외부 서버로 데이터가 절대 전송되지 않음"
    ],
    howToUseSteps: [
      "해시할 텍스트를 입력하거나 붙여넣습니다.",
      "원하는 SHA 알고리즘(예: SHA-256)을 선택합니다.",
      "생성된 16진수 다이제스트를 복사합니다."
    ]
  },
  "uuid-generator": {
    name: "UUID / GUID v4 생성기",
    description: "암호학적으로 안전한 버전 4 UUID 및 GUID 식별자를 단일 또는 대량으로 일괄 생성합니다.",
    seoTitle: "UUID v4 생성기 무료 온라인 - 대량 GUID 일괄 생성",
    metaDescription: "안전한 난수 기반 UUID 및 GUID v4를 생성합니다. 하이픈 유무, 대문자 설정 및 대량 일괄 생성 지원.",
    h1Heading: "UUID / GUID v4 생성기 온라인",
    shortIntro: "데이터베이스 기본 키 및 API 설계에 필수적인 고엔트로피 UUID v4(RFC 4122 준수)를 생성합니다.",
    features: [
      "한 번에 최대 500개의 UUID 일괄 생성 지원",
      "하이픈 유무, 대소문자, 중괄호 포맷 옵션 설정",
      "암호학적으로 안전한 난수 생성 (crypto.getRandomValues)",
      "텍스트 파일 다운로드 또는 원클릭 빠른 복사"
    ],
    howToUseSteps: [
      "생성할 UUID 개수를 지정합니다.",
      "서식 옵션(하이픈, 대소문자 등)을 설정합니다.",
      "'UUID 생성'을 클릭하고 목록을 복사합니다."
    ]
  },
  "color-converter": {
    name: "색상 코드 변환기 (HEX, RGB, HSL, CMYK)",
    description: "HEX, RGB, HSL, HSV, CMYK 간의 색상 코드를 상호 변환하고 컬러 피커 및 명암비를 계산합니다.",
    seoTitle: "색상 코드 변환기 무료 온라인 - HEX를 RGB, HSL, CMYK로 변환",
    metaDescription: "HEX, RGB, HSL, CMYK 색상 값을 실시간으로 변환합니다. 인터랙티브 컬러 피커 및 CSS 코드 제공.",
    h1Heading: "색상 코드 변환 (HEX, RGB, HSL)",
    shortIntro: "웹 디자인에 필요한 모든 색상 포맷을 시각적 미리보기와 함께 신속하게 상호 변환합니다.",
    features: [
      "HEX, RGB, HSL, HSV, CMYK 간의 즉각적인 양방향 변환",
      "직관적인 시각적 컬러 피커 지원",
      "즉시 사용 가능한 CSS 색상 코드 출력",
      "WCAG 접근성 대비율(명암비) 자동 점검"
    ],
    howToUseSteps: [
      "색상 코드를 입력하거나 컬러 휠에서 원하는 색을 선택합니다.",
      "모든 색상 공간으로 변환된 값을 확인합니다.",
      "필요한 포맷의 코드를 원클릭으로 복사합니다."
    ]
  },
  "github-zip-uploader": {
    name: "GitHub ZIP 업로더",
    description: "Git CLI 설치 없이 모바일이나 PC 브라우저에서 ZIP 압축 파일을 GitHub 저장소와 브랜치로 바로 커밋하고 푸시합니다.",
    seoTitle: "GitHub ZIP 업로더 무료 온라인 - ZIP 압축 파일 저장소로 직접 커밋",
    metaDescription: "스마트폰이나 브라우저에서 ZIP 프로젝트를 GitHub에 바로 커밋하고 푸시하세요. Git CLI 없이 단일 원자적 커밋으로 안전하게 전송합니다.",
    h1Heading: "GitHub ZIP 업로더 온라인",
    shortIntro: "브라우저에서 직접 ZIP 파일을 풀고 GitHub 저장소 및 브랜치로 깔끔하게 커밋하고 푸시합니다.",
    features: [
      "중간 서버 저장 없이 100% 브라우저 메모리 내 안전한 클라이언트 처리",
      "모바일 완벽 지원: Android나 iOS 파일 관리자에서 전체 프로젝트 압축본 즉시 전송",
      "GitHub 공식 Git Data API를 통한 단일 원자적(Atomic) 클린 커밋",
      ".DS_Store, __MACOSX 등 불필요한 시스템 파일 자동 제외 필터링"
    ],
    howToUseSteps: [
      "GitHub 개인 액세스 토큰(PAT)을 입력합니다.",
      "대상 저장소(owner/repo)와 브랜치 이름을 지정합니다.",
      "기기에서 프로젝트 ZIP 파일을 선택합니다.",
      "'커밋하고 GitHub로 푸시'를 클릭합니다."
    ],
    benefits: [
      "복잡한 터미널 명령어나 Git 프로그램 설치 불필요",
      "api.github.com과의 직접 통신으로 최고 수준의 개인정보 보호",
      "푸시 완료 후 생성된 커밋 및 저장소로 바로 이동하는 링크 제공"
    ],
    useCases: [
      "스마트폰이나 태블릿으로 프로젝트를 관리하는 개발자 및 학생",
      "다운로드받은 템플릿 압축 파일이나 스타터 킷의 신속한 GitHub 업로드",
      "Git CLI 설치가 제한된 크롬북이나 학교/공용 PC 환경"
    ],
    faqs: [
      {
        question: "GitHub ZIP 업로더를 통한 파일 전송은 안전한가요?",
        answer: "네, 100% 안전합니다. 토큰과 파일 데이터는 서버에 저장되지 않고 브라우저에서 직접 GitHub API로 전송됩니다."
      },
      {
        question: "토큰에 어떤 권한이 필요한가요?",
        answer: "비공개 저장소는 'repo', 공개 저장소는 'public_repo' 권한이 필요합니다."
      }
    ]
  }
};

// ==========================================
// ARABIC (AR) - DEV & CONVERTER TOOLS
// ==========================================
export const DEV_TOOLS_AR: Record<string, Partial<LocalizedToolMeta>> = {
  "html-to-pdf": {
    name: "محول HTML إلى PDF",
    description: "قم بتحويل أكواد HTML وصفحات الويب إلى مستندات PDF عالية الدقة مع دعم كامل لتنسيقات CSS والهوامش وحجم A4.",
    seoTitle: "محول HTML إلى PDF مجاني عبر الإنترنت - تصدير إلى PDF",
    metaDescription: "قم بتحويل كود HTML و CSS إلى ملفات PDF جاهزة للطباعة فوراً. سريع وآمن مع معاينة مباشرة في المتصفح.",
    h1Heading: "محول HTML إلى PDF عبر الإنترنت",
    shortIntro: "قم بمعاينة وتصدير مستندات HTML و CSS إلى ملفات PDF احترافية مباشرة داخل متصفحك.",
    features: [
      "دعم مقاسات A4 و Letter والأبعاد المخصصة",
      "دعم كامل لتنسيقات CSS والتصميم المتجاوب",
      "معاينة حية وفورية قبل التنزيل",
      "معالجة محلية 100% داخل المتصفح دون رفع أي بيانات"
    ],
    howToUseSteps: [
      "الصق كود HTML و CSS في المحرر.",
      "اضبط الهوامش واتجاه الصفحة وحجم الورق.",
      "تحقق من المعاينة ثم انقر على 'تنزيل PDF'."
    ]
  },
  "json-formatter": {
    name: "منسق ومنظم JSON",
    description: "قم بتنسيق وترتيب والتحقق من صحة وضغط أكواد JSON مع تمييز الصيغة البرمجية وعرض الشجرة التفاعلي.",
    seoTitle: "منسق JSON مجاني عبر الإنترنت - ترتيب والتحقق من صحة JSON",
    metaDescription: "قم بتنسيق وفحص نصوص JSON الفوضوية على الفور. تصحيح الأخطاء وطي العقد ونسخ الكود المنظم.",
    h1Heading: "منسق ومنظم أكواد JSON عبر الإنترنت",
    shortIntro: "قم بهيكلة وتنظيم بيانات JSON المعقدة بمسافات بادئة قابلة للتخصيص وفحص فوري للأخطاء.",
    features: [
      "مسافات بادئة قابلة للتعديل (مسافتان، 4 مسافات، أو علامة تبويب)",
      "عرض شجري تفاعلي مع عقد قابلة للطي والتوسيع",
      "ضغط الكود (Minify) بنقرة واحدة لبيئات الإنتاج",
      "اكتشاف وتحديد الأخطاء النحوية في الوقت الفعلي"
    ],
    howToUseSteps: [
      "الصق نص JSON الأولي في لوحة الإدخال.",
      "اختر حجم المسافة البادئة واضغط على 'تنسيق'.",
      "تصفح الهيكل الشجري أو انسخ كود JSON المنسق."
    ]
  },
  "json-validator": {
    name: "مدقق صحة JSON ولينتر",
    description: "تحقق من مطابقة أكواد JSON لمعيار RFC 8259 واكتشف الفواصل الزائدة والأقواس المفقودة بدقة متناهية.",
    seoTitle: "مدقق JSON عبر الإنترنت - فحص الأخطاء وصحة كود JSON",
    metaDescription: "تحقق من صحة كود JSON عبر الإنترنت فوراً. تحديد دقيق لرقم السطر والعمود الذي يحتوي على الخطأ.",
    h1Heading: "مدقق صحة JSON مجاني عبر الإنترنت",
    shortIntro: "تحقق من صحة وسلامة أي هيكل JSON مع تحديد مواضع الأخطاء بدقة داخل متصفحك.",
    features: [
      "تحقق فوري مطابق للمعيار العالمي RFC 8259",
      "تحديد دقيق لرقم السطر والعمود عند وجود خطأ",
      "دعم تحليل ملفات JSON الكبيرة بكفاءة",
      "خصوصية تامة دون إرسال البيانات لأي خادم"
    ],
    howToUseSteps: [
      "الصق كود JSON في مربع التحقق.",
      "شاهد حالة الصحة (صالح / غير صالح) على الفور.",
      "صحح الأخطاء الموضحة في السطر المشار إليه."
    ]
  },
  "html-formatter": {
    name: "منسق وضواغط HTML",
    description: "قم بترتيب وتنسيق كود HTML أو إزالة الفراغات غير الضرورية لتقليل حجم الملف وتسريع تحميل الصفحات.",
    seoTitle: "منسق HTML عبر الإنترنت - ترتيب وضغط أكواد HTML",
    metaDescription: "قم بتنسيق وتحسين كود HTML. ترتيب المسافات البادئة أو ضغط الكود لتسريع أداء مواقع الويب.",
    h1Heading: "منسق وضواغط HTML",
    shortIntro: "قم بتنظيم وسم HTML في بنية واضحة ومقروءة أو ضغطه لأقصى أداء ممكن على الويب.",
    features: [
      "تنسيق تلقائي للوسوم المتداخلة",
      "ضغط فعال لتصغير حجم الملفات",
      "الحفاظ الكامل على وسوم النصوص البرمجية والأنماط",
      "نسخ سريع بنقرة واحدة إلى الحافظة"
    ],
    howToUseSteps: [
      "أدخل كود HTML في المحرر.",
      "اختر 'تنسيق' للترتيب أو 'ضغط' للتصغير.",
      "انسخ الكود المحسن مباشرة."
    ]
  },
  "js-minifier": {
    name: "ضاغط جافا سكريبت (JS Minifier)",
    description: "قم بضغط وتصغير كود JavaScript بحذف التعليقات والمسافات غير الضرورية لتسريع تحميل المواقع.",
    seoTitle: "ضاغط جافا سكريبت مجاني عبر الإنترنت - تصغير كود JS",
    metaDescription: "قم بضغط كود JavaScript الخاص بك فوراً. قلل حجم ملفات البرمجة لزيادة سرعة استجابة وتصفح الموقع.",
    h1Heading: "ضاغط جافا سكريبت عبر الإنترنت",
    shortIntro: "قلل حجم ملفات JavaScript مباشرة في متصفحك لتعزيز سرعة وأداء تطبيقات الويب الخاصة بك.",
    features: [
      "حذف التعليقات والمسافات الزائدة بدقة",
      "حساب نسبة الضغط وعدد البايتات الموفرة",
      "وضع إعادة التنسيق لتسهيل القراءة",
      "معالجة آمنة 100% في جانب العميل"
    ],
    howToUseSteps: [
      "الصق كود JavaScript في لوحة الإدخال.",
      "انقر فوق 'ضغط' للبدء في معالجة الكود.",
      "انسخ النص البرمجي المضغوط لمشروعك."
    ]
  },
  "base64-encoder": {
    name: "مشفر Base64 عبر الإنترنت",
    description: "قم بتشفير النصوص العادية وسلاسل UTF-8 إلى تنسيق Base64 بسرعة وأمان تام.",
    seoTitle: "مشفر Base64 مجاني عبر الإنترنت - تحويل النص إلى Base64",
    metaDescription: "حول أي نص أو سلسلة برمجية إلى Base64 فوراً. يدعم اللغة العربية والرموز الخاصة والتنسيق الآمن لعناوين URL.",
    h1Heading: "مشفر Base64 عبر الإنترنت",
    shortIntro: "حول السلاسل النصية إلى صيغة Base64 القياسية أو الآمنة للروابط مباشرة في متصفحك.",
    features: [
      "تشفير فوري في الوقت الفعلي من نص إلى Base64",
      "دعم كامل للنصوص العربية والحروف الخاصة بنظام UTF-8",
      "خيارات التنسيق القياسي والتنسيق الآمن للروابط URL-Safe",
      "نسخ سريع إلى الحافظة بنقرة زر واحدة"
    ],
    howToUseSteps: [
      "اكتب أو الصق النص في صندوق الإدخال.",
      "سيتم توليد نص Base64 المشفر فوراً.",
      "انقر على 'نسخ' لاستخدام السلسلة المشفرة."
    ]
  },
  "base64-decoder": {
    name: "مفكك تشفير Base64 عبر الإنترنت",
    description: "فك تشفير سلاسل Base64 واسترجع النص الأصلي المقروء بدعم كامل للغة العربية وترميز UTF-8.",
    seoTitle: "مفكك تشفير Base64 مجاني عبر الإنترنت - تحويل Base64 إلى نص",
    metaDescription: "فك تشفير سلاسل Base64 إلى نص عادي ومقروء فوراً. دعم كامل للتنسيق القياسي وURL-Safe مع فحص الصحة.",
    h1Heading: "مفكك تشفير Base64 عبر الإنترنت",
    shortIntro: "استرجع البيانات المشفرة بصيغة Base64 إلى نصها الأصلي في أجزاء من الثانية بأمان وسرية تامة.",
    features: [
      "فك تشفير فوري في الوقت الحقيقي",
      "اكتشاف تلقائي للسلاسل غير الصالحة",
      "دعم صيغ Base64 التقليدية والآمنة للروابط",
      "خصوصية تامة 100% داخل المتصفح"
    ],
    howToUseSteps: [
      "الصق سلسلة Base64 في المربع المخصص.",
      "سيظهر النص المفكك فوراً في شاشة النتائج.",
      "انسخ النص الأصلي المستعاد بنقرة واحدة."
    ]
  },
  "url-encoder-decoder": {
    name: "مشفر ومفكك تشفير الروابط (URL)",
    description: "قم بترميز وفك ترميز عناوين الروابط ومعلمات الاستعلام وفق معيار RFC 3986 (Percent-Encoding).",
    seoTitle: "مشفر ومفكك تشفير URL عبر الإنترنت - أداة Percent Encoding",
    metaDescription: "تشفير وفك تشفير عناوين URL والروابط. تحويل الرموز الخاصة إلى صيغة %XX أو إعادتها إلى نص مقروء.",
    h1Heading: "مشفر ومفكك تشفير الروابط URL",
    shortIntro: "قم بتنقية وتنسيق عناوين الويب ومعلمات الروابط باستخدام معايير الترميز بالنسب المئوية.",
    features: [
      "دعم كامل لدالتي encodeURI و encodeURIComponent",
      "تحويل ثنائي الاتجاه فوري",
      "معالجة دقيقة للحروف العربية والرموز الخاصة",
      "تحليل منظم لمعلمات وسلاسل الاستعلام"
    ],
    howToUseSteps: [
      "أدخل الرابط أو النص في الحقل العلوي.",
      "اختر 'تشفير' أو 'فك التشفير'.",
      "انسخ النتيجة المنسقة لاستخدامها في روابطك أو واجهاتك البرمجية."
    ]
  },
  "md5-generator": {
    name: "مولد تجزئة MD5",
    description: "احسب قيم تجزئة MD5 المشفرة بحجم 128 بت من أي نص مع خيارات الإخراج بأحرف كبيرة أو صغيرة.",
    seoTitle: "مولد تجزئة MD5 مجاني عبر الإنترنت - حساب البصمة الرقمية MD5",
    metaDescription: "أنشئ رمز تجزئة MD5 المكون من 32 حرفاً فوراً. احسب مجاميع التحقق للتحقق من سلامة البيانات في متصفحك.",
    h1Heading: "مولد تجزئة MD5 عبر الإنترنت",
    shortIntro: "أنشئ قيم تجزئة وبصمات MD5 المكونة من 32 خانة ست عشرية فوراً ودون إرسال بياناتك لخوادم خارجية.",
    features: [
      "توليد فوري لتجزئة MD5 المكونة من 32 حرفاً",
      "إمكانية اختيار الإخراج بأحرف كبيرة أو صغيرة",
      "حساب مباشر أثناء كتابة النص",
      "معالجة محلية وآمنة تماماً 100%"
    ],
    howToUseSteps: [
      "أدخل النص في حقل الإدخال.",
      "سيتم حساب تجزئة MD5 تلقائياً.",
      "انقر على زر النسخ للحصول على القيمة الناتجة."
    ]
  },
  "sha-generator": {
    name: "مولد تجزئة SHA (SHA-1, SHA-256, SHA-512)",
    description: "أنشئ قيم تجزئة مشفرة وآمنة باستخدام SHA-1 و SHA-256 و SHA-512 عبر واجهة Web Crypto API المدمجة.",
    seoTitle: "مولد تجزئة SHA-256 و SHA-1 مجاني عبر الإنترنت",
    metaDescription: "احسب تجزئات SHA-256 و SHA-1 و SHA-512 فوراً باستخدام محرك التشفير المدمج بالمتصفح بسرعة وأمان.",
    h1Heading: "مولد تجزئة SHA-256 / SHA-1",
    shortIntro: "أنشئ توقيعات مشفرة وملخصات SHA عالية الأمان للتحقق من سلامة وصحة البيانات.",
    features: [
      "دعم خوارزميات SHA-1 و SHA-256 و SHA-384 و SHA-512",
      "سرعة فائقة بالاعتماد على Web Crypto API",
      "تنسيقات إخراج بالنظام الست عشري و Base64",
      "عدم إرسال أي بيانات عبر شبكة الإنترنت"
    ],
    howToUseSteps: [
      "اكتب أو الصق النص المراد تجزئته.",
      "اختر خوارزمية SHA المطلوبة (مثل SHA-256).",
      "انسخ الناتج الست عشري المولد."
    ]
  },
  "uuid-generator": {
    name: "مولد UUID / GUID الإصدار 4",
    description: "قم بإنشاء معرفات فريدة عالمية (UUID / GUID v4) آمنة مشفرة بشكل فردي أو على دفعات متعددة.",
    seoTitle: "مولد UUID v4 مجاني عبر الإنترنت - إنشاء معرفات GUID جماعية",
    metaDescription: "أنشئ معرفات UUID و GUID عشوائية وآمنة. إنشاء كميات كبيرة مع خيارات الفواصل والأحرف الكبيرة.",
    h1Heading: "مولد معرفات UUID / GUID v4 عبر الإنترنت",
    shortIntro: "أنشئ معرفات فريدة عالمياً (UUID v4) عالية الإنتروبيا وفق معيار RFC 4122 لقواعد البيانات والواجهات البرمجية.",
    features: [
      "توليد مجمع يصل إلى 500 معرف في المرة الواحدة",
      "خيارات لإضافة الشرطات والأحرف الكبيرة والأقواس المعقوفة",
      "عشوائية مشفرة آمنة (crypto.getRandomValues)",
      "تنزيل كملف نصي أو نسخ سريع للحافظة"
    ],
    howToUseSteps: [
      "حدد عدد معرفات UUID المطلوب إنشاؤها.",
      "اضبط خيارات التنسيق المطلوبة.",
      "انقر على 'توليد UUIDs' وانسخ القائمة الناتجة."
    ]
  },
  "color-converter": {
    name: "محول رموز الألوان (HEX, RGB, HSL, CMYK)",
    description: "قم بالتحويل بين رموز الألوان HEX و RGB و HSL و HSV و CMYK مع منتقي ألوان مرئي وحساب نسبة التباين.",
    seoTitle: "محول الألوان مجاني عبر الإنترنت - تحويل HEX إلى RGB, HSL, CMYK",
    metaDescription: "حول قيم الألوان بين HEX و RGB و HSL و CMYK فوراً. يشمل منتقي ألوان تفاعلي وأكواد CSS جاهزة.",
    h1Heading: "محول رموز الألوان (HEX, RGB, HSL)",
    shortIntro: "حول ونسق بين جميع صيغ الألوان لتصميم الويب مع معاينة بصرية فورية وسهلة.",
    features: [
      "تحويل فوري ومتبادل بين HEX و RGB و HSL و HSV و CMYK",
      "منتقي ألوان بصري وتفاعلي",
      "أكواد CSS جاهزة للنسخ المباشر",
      "فحص تباين الألوان وملاءمة إمكانية الوصول WCAG"
    ],
    howToUseSteps: [
      "أدخل رمز اللون أو اختر درجة من عجلة الألوان التفاعلية.",
      "شاهد القيم المحولة في جميع نماذج الألوان.",
      "انسخ الصيغة التي تحتاجها بنقرة واحدة."
    ]
  },
  "github-zip-uploader": {
    name: "رافع ملفات ZIP إلى GitHub",
    description: "قم برفع وتثبيت ملفات ZIP مباشرة في مستودعات وفروع GitHub دون الحاجة إلى Git CLI من هاتفك أو حاسوبك.",
    seoTitle: "رافع ملفات ZIP إلى GitHub مجاني عبر الإنترنت - رفع مشاريع ZIP إلى المستودع",
    metaDescription: "ارفع ملفات المشاريع المضغوطة ZIP إلى GitHub مباشرة من متصفح هاتفك أو حاسوبك. بدون أوامر Git، تثبيت ذري نظيف وأمان كامل 100%.",
    h1Heading: "رافع ملفات ZIP إلى GitHub عبر الإنترنت",
    shortIntro: "فك ضغط مشاريع ZIP محلياً داخل المتصفح وثبتها مباشرة في أي مستودع وفرع على GitHub دون تعقيد.",
    features: [
      "معالجة 100% داخل المتصفح دون تخزين ملفاتك أو رموزك على خوادم وسيطة",
      "متوافق بالكامل مع الهواتف الذكية: ارفع مشاريع كاملة من مدير ملفات Android أو iOS",
      "تثبيت ذري واحد ومنظم عبر واجهة Git Data API الرسمية لـ GitHub",
      "تصفية ذكية واستبعاد تلقائي لملفات النظام الزائدة مثل .DS_Store و __MACOSX"
    ],
    howToUseSteps: [
      "أدخل رمز الوصول الشخصي (PAT) الخاص بـ GitHub.",
      "حدد اسم المستودع واسم الفرع المستهدف.",
      "اختر ملف ZIP الخاص بمشروعك من جهازك.",
      "انقر على 'تثبيت ورفع إلى GitHub'."
    ],
    benefits: [
      "لا حاجة لتثبيت Git أو كتابة أوامر في الطرفية (Terminal)",
      "خصوصية وأمان تام عبر الاتصال المباشر مع api.github.com",
      "روابط فورية لمعاينة التثبيت الجديد والفرع المحدث"
    ],
    useCases: [
      "المطورون والطلاب الذين يعملون من خلال الهواتف المحمولة أو الأجهزة اللوحية",
      "النقل السريع للقوالب البرمجية الجاهزة وملفات المشاريع المضغوطة إلى GitHub",
      "العمل على أجهزة الكمبيوتر المقيدة أو أجهزة Chromebook بدون أدوات سطر الأوامر"
    ],
    faqs: [
      {
        question: "هل رفع ملفات ZIP إلى GitHub عبر هذه الأداة آمن؟",
        answer: "نعم، آمن بنسبة 100%. الرمز والملفات لا يتم تخزينها في أي خادم، بل ترسل مباشرة من متصفحك إلى GitHub."
      },
      {
        question: "ما هي الصلاحيات المطلوبة لرمز الوصول؟",
        answer: "صلاحية 'repo' للمستودعات الخاصة، أو صلاحية 'public_repo' للمستودعات العامة."
      }
    ]
  }
};
