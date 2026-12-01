import { LocalizedToolMeta } from "./pilot-translations";

// ============================================================================
// BATCH 2C - DEVELOPER & TEXT TOOLS (PART 3: NL, PL, TR, VI, KO, AR)
// ============================================================================

export const BATCH_2C_NL: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "CSS Formatteerder & Minifier",
    description: "Formatteer, verfraai of comprimeer CSS-code met aanpasbare inspringing, selector-opschoning en foutloze syntaxis.",
    seoTitle: "CSS Formatteerder Online - CSS Code Verfraaien & Verkleinen",
    metaDescription: "CSS-code online formatteren en verfraaien. Pas inspringing aan, verwijder spaties en optimaliseer stylesheets.",
    h1Heading: "CSS Formatteerder en Code Optimizer",
    shortIntro: "Breng structuur aan in uw stylesheets met overzichtelijke inspringing of comprimeer naar één regel."
  },
  "css-gradient-generator": {
    name: "CSS Gradient Generator",
    description: "Creëer prachtige lineaire, radiale en conische CSS-verlopen met visuele kleurstop-aanpassingen en directe code-export.",
    seoTitle: "CSS Gradient Generator Online - Lineaire & Radiale Verlopen Maken",
    metaDescription: "Genereer online CSS-achtergrondverlopen. Kies kleuren, hoeken en stijlen met directe CSS-code voor uw website.",
    h1Heading: "CSS Verloop en Gradient Generator",
    shortIntro: "Ontwerp vloeiende kleurverlopen met interactieve kleurkiezers en kopieer direct de CSS-code."
  },
  "epoch-converter": {
    name: "Unix Epoch Timestamp Converter",
    description: "Converteer Unix-timestamps naar begrijpelijke datums en omgekeerd met tijdzone-ondersteuning en ISO 8601 formaat.",
    seoTitle: "Unix Timestamp Converter Online - Epoch Tijd naar Datum",
    metaDescription: "Zet Unix timestamps om in leesbare tijden en datums. Ondersteunt seconden, milliseconden en UTC-tijdzones in realtime.",
    h1Heading: "Unix Timestamp en Epoch Tijd Converter",
    shortIntro: "Vertaal numerieke tijdstempels direct naar duidelijke datum- en tijdsweergaven."
  },
  "find-replace": {
    name: "Tekst Zoeken en Vervangen",
    description: "Zoek en vervang woorden, zinnen of tekstpatronen in bulk met ondersteuning voor reguliere expressies (RegEx).",
    seoTitle: "Tekst Zoeken en Vervangen Online - Bulk Vervangen met RegEx",
    metaDescription: "Vervang tekst in bulk online. Zoek woorden of RegEx-patronen met realtime aantal gevonden overeenkomsten.",
    h1Heading: "Tekst Massaal Zoeken en Vervangen",
    shortIntro: "Vervang termen of complexe tekstpatronen in lange documenten snel en met uiterste precisie."
  },
  "json-compare": {
    name: "JSON Vergelijker (Diff)",
    description: "Vergelijk twee JSON-objecten naast elkaar en markeer toegevoegde, gewijzigde of verwijderde waarden visueel.",
    seoTitle: "JSON Vergelijken Online - Verschillen tussen JSON Bestanden (Diff)",
    metaDescription: "Vergelijk twee JSON-bestanden online. Vind semantische verschillen en gewijzigde velden visueel gemarkeerd.",
    h1Heading: "Visuele JSON Diff en Vergelijkingstool",
    shortIntro: "Ontdek direct afwijkingen tussen twee JSON-documenten via een overzichtelijke gesplitste weergave."
  },
  "jwt-generator": {
    name: "JWT Generator & Decoder",
    description: "Genereer, onderteken, decodeer en inspecteer JSON Web Tokens (JWT) met standaardalgoritmen (HS256) en payload-bewerking.",
    seoTitle: "JWT Generator Online - JSON Web Tokens Maken en Decoderen",
    metaDescription: "Maak en onderteken JSON Web Tokens (JWT) online. Inspecteer header, payload en handtekening voor API-testen.",
    h1Heading: "JSON Web Token (JWT) Generator en Tester",
    shortIntro: "Genereer en inspecteer veilige JWT-tokens voor API-ontwikkeling en authenticatietests."
  },
  "markdown-previewer": {
    name: "Markdown Live Editor & Preview",
    description: "Schrijf en bekijk Markdown-code (GFM) in realtime met HTML-rendering, tabellen en code-accentuering.",
    seoTitle: "Markdown Editor Online met Live Preview - GFM & HTML Export",
    metaDescription: "Gratis online Markdown-editor met directe preview. Ondersteunt GitHub Flavored Markdown, tabellen en HTML-export.",
    h1Heading: "Realtime Markdown Editor en Voorbeeldweergave",
    shortIntro: "Schrijf teksten in Markdown met een synchroon gesplitst scherm en volledige ondersteuning voor tabellen."
  },
  "regex-tester": {
    name: "Reguliere Expressies (RegEx) Tester",
    description: "Test, analyseer en valideer reguliere expressies in realtime met visuele markering van overeenkomsten en capture-groepen.",
    seoTitle: "RegEx Tester Online - Reguliere Expressies Testen & Valideren",
    metaDescription: "Test en controleer reguliere expressies (RegEx) online. Visuele weergave van matches, groepen en modificaties (g, i, m).",
    h1Heading: "RegEx Tester en Debugger voor Reguliere Expressies",
    shortIntro: "Controleer uw RegEx-patronen direct in de browser met directe visuele markering van alle tekstmatches."
  },
  "reverse-text": {
    name: "Tekst & Woorden Omdraaien",
    description: "Draai letters, woorden of volledige regels om met één klik voor puzzels, sociale media of geheime boodschappen.",
    seoTitle: "Tekst Omdraaien Online - Achterstevoren Schrijven",
    metaDescription: "Schrijf tekst achterstevoren online gratis. Keer letters, woorden of zinsvolgordes direct om.",
    h1Heading: "Tekst en Woorden Achterstevoren Zetten",
    shortIntro: "Draai de volgorde van zinnen of letters om van rechts naar links met één druk op de knop."
  },
  "text-line-counter": {
    name: "Tekstregels Teller",
    description: "Tel het totale aantal regels, lege regels, gevulde regels, alinea's en tekens in uw tekst of broncode.",
    seoTitle: "Regelteller Online - Regels, Alinea's en Tekens Tellen",
    metaDescription: "Tel regels in tekst of code online. Krijg direct inzicht in totale regels, niet-lege regels en alineastatistieken.",
    h1Heading: "Regels en Alinea's Teller voor Tekst",
    shortIntro: "Analyseer de opbouw van uw tekst of broncode met nauwkeurige tellingen van regels en alinea's."
  },
  "text-to-binary": {
    name: "Tekst naar Binair Converter",
    description: "Zet leesbare tekst om in 8-bits binaire code (nullen en enen) of vertaal binaire code terug naar ASCII / UTF-8 karakters.",
    seoTitle: "Tekst naar Binair Converter Online - Binaire Vertaler",
    metaDescription: "Vertaal tekst naar binaire code en binair naar tekst online. Nauwkeurige 8-bits ASCII-omzetting.",
    h1Heading: "Tekst naar Binair en Binair naar Tekst Vertaler",
    shortIntro: "Codeer en decodeer berichten tussen reguliere tekst en reeksen binaire nullen en enen."
  },
  "vcard-qr-generator": {
    name: "vCard Contact QR-code Generator",
    description: "Maak QR-codes met uw contactgegevens (vCard / MeCard): naam, telefoon, e-mail en adres om met één scan op te slaan.",
    seoTitle: "vCard QR-code Generator Online - Digitaal Visitekaartje",
    metaDescription: "Genereer gratis vCard QR-codes. Laat relaties uw contactgegevens met hun smartphone scannen en direct opslaan.",
    h1Heading: "QR-code Generator voor Visitekaartjes (vCard)",
    shortIntro: "Creëer digitale visitekaartjes in QR-code formaat zodat contactpersonen uw gegevens direct in hun telefoon opslaan."
  },
  "wifi-qr-generator": {
    name: "WiFi QR-code Generator",
    description: "Genereer een QR-code voor uw WiFi-netwerk: gasten scannen de code en verbinden direct zonder handmatig wachtwoord intypen.",
    seoTitle: "WiFi QR-code Generator Online - Direct Verbinden met WiFi",
    metaDescription: "Maak een QR-code voor uw WiFi-netwerk online. Laat gasten direct verbinden met WiFi door de code te scannen met hun smartphone.",
    h1Heading: "QR-code Generator voor Draadloze Netwerken (WiFi)",
    shortIntro: "Deel uw WiFi-netwerk eenvoudig door een QR-code te genereren die gasten direct kunnen scannen."
  },
  "xml-formatter": {
    name: "XML Formatteerder & Validator",
    description: "Formatteer, laat inspringen en valideer ongestructureerde XML-documenten met tagcontrole en foutopsporing.",
    seoTitle: "XML Formatteerder Online - XML Code Verfraaien & Valideren",
    metaDescription: "Formatteer XML-bestanden online. Nette inspringing, syntaxisvalidatie en betere leesbaarheid voor uw gegevens.",
    h1Heading: "XML Formatteerder en Syntaxis Validator",
    shortIntro: "Zet rommelige XML-bestanden om in een overzichtelijke boomstructuur met duidelijke inspringing."
  },
  "yaml-formatter": {
    name: "YAML Formatteerder & Validator",
    description: "Formatteer en valideer de syntaxis van YAML-configuratiebestanden (Kubernetes, Docker Compose, CI/CD) in uw browser.",
    seoTitle: "YAML Formatteerder Online - YAML Valideren en Inspringen",
    metaDescription: "Formatteer en controleer YAML-bestanden online. Herstel inspringingsfouten in configuratiebestanden voor cloud en containers.",
    h1Heading: "YAML Formatteerder en Syntaxiscontrole",
    shortIntro: "Zorg voor foutloze inspringing en syntaxis van uw YAML-manifesten voor soepele implementaties."
  },
  "zalgo-generator": {
    name: "Zalgo Tekst Generator (Glitch)",
    description: "Creëer corrupte tekst met chaotische diakritische tekens en een glitch-effect (Zalgo Tekst) met instelbare intensiteit.",
    seoTitle: "Zalgo Tekst Generator Online - Glitch & Creepy Tekst Maken",
    metaDescription: "Genereer Zalgo glitch-tekst online. Voeg chaotische tekens toe voor griezelige letters op sociale media en in games.",
    h1Heading: "Zalgo Glitch-tekst en Griezelige Typografie Generator",
    shortIntro: "Transformeer gewone woorden in mysterieuze, verstoorde Unicode-letters met een instelbaar glitch-effect."
  }
};

export const BATCH_2C_PL: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "Formatowanie i Minifikacja CSS",
    description: "Formatuj, upiększaj lub kompresuj kod CSS z dostosowywanym wcięciem, porządkowaniem selektorów i czystą składnią.",
    seoTitle: "Formatowanie CSS Online - Upiększanie i Minifikacja Kodu CSS",
    metaDescription: "Formatuj i oczyszczaj kod CSS online za darmo. Dopasuj wcięcia, usuń zbędne spacje i zoptymalizuj arkusze stylów.",
    h1Heading: "Formatowanie i Optymalizacja Kodu CSS",
    shortIntro: "Uporządkuj swoje arkusze stylów za pomocą czytelnych wcięć lub skompresuj plik do wersji produkcyjnej."
  },
  "css-gradient-generator": {
    name: "Generator Gradientów CSS",
    description: "Twórz piękne liniowe, promieniste i stożkowe gradienty CSS z podglądem na żywo i gotowym kodem do skopiowania.",
    seoTitle: "Generator Gradientów CSS Online - Gradienty Liniowe i Promieniste",
    metaDescription: "Generuj płynne gradienty CSS online. Dobieraj kolory, kąty nachylenia i kopiuj gotowy kod CSS dla swojej witryny.",
    h1Heading: "Generator Płynnych Przejść Tonalnych i Gradientów CSS",
    shortIntro: "Projektuj estetyczne gradienty tła z interaktywną paletą barw i natychmiastowym kodem CSS."
  },
  "epoch-converter": {
    name: "Konwerter Czasu Unix Epoch",
    description: "Konwertuj znaczniki czasu Unix na czytelne daty i odwrotnie z obsługą stref czasowych, milisekund i formatu ISO 8601.",
    seoTitle: "Konwerter Unix Timestamp Online - Zmiana Epoch na Datę",
    metaDescription: "Konwertuj znaczniki czasu Unix Epoch na czytelne godziny i daty w czasie rzeczywistym. Obsługa sekund, milisekund i UTC.",
    h1Heading: "Konwerter Znaczników Czasu Unix i Epoch",
    shortIntro: "Przekształcaj numeryczne znaczniki czasu na zrozumiałe daty z zegarem w czasie rzeczywistym."
  },
  "find-replace": {
    name: "Znajdź i Zamień Tekst",
    description: "Wyszukuj i zamieniaj słowa, frazy lub wzorce tekstu hurtowo z obsługą wyrażeń regularnych (RegEx).",
    seoTitle: "Znajdź i Zamień Tekst Online - Masowa Zamiana z RegEx",
    metaDescription: "Narzędzie do masowego wyszukiwania i zamiany tekstu online. Zmieniaj słowa lub wzorce RegEx z licznikiem dopasowań.",
    h1Heading: "Wyszukiwarka i Masowa Zamiana Tekstu",
    shortIntro: "Zamieniaj powtarzające się frazy lub skomplikowane wzorce w długich dokumentach szybko i bezbłędnie."
  },
  "json-compare": {
    name: "Porównywarka JSON (Diff)",
    description: "Porównaj dwa obiekty lub pliki JSON obok siebie i zobacz dodane, zmienione lub usunięte klucze w czytelnym układzie.",
    seoTitle: "Porównywarka JSON Online - Różnice między Plikami JSON (Diff)",
    metaDescription: "Porównaj dwa kody JSON online. Znajdź różnice semantyczne, zmienione pola i niespójności danych.",
    h1Heading: "Wizualne Porównywanie Plików JSON (JSON Diff)",
    shortIntro: "Wykrywaj rozbieżności danych i zmiany wartości między dwoma dokumentami JSON w widoku podzielonym."
  },
  "jwt-generator": {
    name: "Generator i Dekoder JWT",
    description: "Twórz, podpisuj, dekoduj i analizuj tokeny JSON Web (JWT) ze standardowymi algorytmami (HS256) i edycją ładunku.",
    seoTitle: "Generator JWT Online - Tworzenie i Dekodowanie JSON Web Token",
    metaDescription: "Twórz i podpisuj tokeny JSON Web Token (JWT) online. Sprawdzaj nagłówek, payload i sygnaturę do testów API.",
    h1Heading: "Generator i Narzędzie do Testowania Tokenów JWT",
    shortIntro: "Generuj i badaj tokeny JWT z niestandardowymi danymi na potrzeby tworzenia i testowania bezpiecznych API."
  },
  "markdown-previewer": {
    name: "Edytor Markdown z Podglądem na Żywo",
    description: "Pisz i przeglądaj kod Markdown (GFM) w czasie rzeczywistym z renderowaniem HTML, tabelami i kolorowaniem składni.",
    seoTitle: "Edytor Markdown Online z Podglądem - Eksport GFM do HTML",
    metaDescription: "Darmowy edytor Markdown online z podglądem na żywo. Obsługuje tabele, listy zadań i natychmiastowy eksport do HTML.",
    h1Heading: "Edytor i Podgląd Markdown w Czasie Rzeczywistym",
    shortIntro: "Twórz dokumenty w formacie Markdown z synchronicznym podglądem i pełną obsługą specyfikacji GitHub."
  },
  "regex-tester": {
    name: "Tester Wyrażeń Regularnych (RegEx)",
    description: "Testuj, analizuj i weryfikuj wyrażenia regularne w czasie rzeczywistym z podświetlaniem dopasowań i grup przechwytujących.",
    seoTitle: "Tester RegEx Online - Sprawdzanie Wyrażeń Regularnych",
    metaDescription: "Testuj wyrażenia regularne (RegEx) online. Wizualne wyróżnianie dopasowań, grupy przechwytywania i flagi (g, i, m).",
    h1Heading: "Tester i Debuger Wyrażeń Regularnych (RegEx)",
    shortIntro: "Sprawdzaj wzorce RegEx bezpośrednio w przeglądarce z natychmiastowym kolorowym podświetleniem wyników."
  },
  "reverse-text": {
    name: "Odwracanie Tekstu i Słów",
    description: "Odwracaj litery, słowa lub całe linie tekstu jednym kliknięciem do zagadek, szyfrów i wpisów na portalach społecznościowych.",
    seoTitle: "Odwracanie Tekstu Online - Pisanie od Tyłu",
    metaDescription: "Pisz tekst od tyłu online za darmo. Odwracaj litery, słowa lub kolejność zdań w mgnieniu oka.",
    h1Heading: "Narzędzie do Odwracania Tekstu i Wyrazów",
    shortIntro: "Zmieniaj kolejność liter lub słów w zdaniach od prawej do lewej z pełną automatyzacją."
  },
  "text-line-counter": {
    name: "Licznik Linii Tekstu",
    description: "Zliczaj łączną liczbę wierszy, puste linie, zapełnione linie, akapity i znaki w tekście lub kodzie źródłowym.",
    seoTitle: "Licznik Linii Tekstu Online - Liczenie Linii i Akapitów",
    metaDescription: "Licz linie tekstu lub kodu online. Błyskawicznie sprawdzaj liczbę wierszy, akapitów i znaków w dokumencie.",
    h1Heading: "Licznik Linii, Akapitów i Znaków Tekstu",
    shortIntro: "Analizuj strukturę swoich dokumentów tekstowych lub plików z kodem za pomocą precyzyjnych statystyk wierszy."
  },
  "text-to-binary": {
    name: "Konwerter Tekstu na Kod Binarny",
    description: "Przekształcaj zwykły tekst na kod binarny 8-bitowy (zera i jedynki) lub tłumacz kod binarny na litery ASCII / UTF-8.",
    seoTitle: "Konwerter Tekstu na Kod Binarny Online - Tłumacz Binarny",
    metaDescription: "Przetłumacz tekst na kod binarny (zera i jedynki) i odwrotnie online za darmo. Precyzyjne kodowanie 8-bitowe.",
    h1Heading: "Tłumacz Tekstu na Binarny i Binarnego na Tekst",
    shortIntro: "Koduj i dekoduj wiadomości między tradycyjnym tekstem a ciągami zer i jedynek."
  },
  "vcard-qr-generator": {
    name: "Generator Kodów QR dla Wizytówek (vCard)",
    description: "Generuj kody QR z danymi kontaktowymi (vCard / MeCard): imię, telefon, email i adres do zapisania w smartfonie jednym skanem.",
    seoTitle: "Generator QR Code vCard Online - Cyfrowa Wizytówka",
    metaDescription: "Twórz darmowe kody QR vCard. Umożliwiaj klientom skanowanie i natychmiastowe zapisywanie numeru w kontaktach telefonu.",
    h1Heading: "Generator Kodów QR dla Wizytówek Elektronicznych (vCard)",
    shortIntro: "Twórz profesjonalne kody QR kontaktów, aby kontrahenci mogli zapisać Twoje dane w telefonie jednym skanem."
  },
  "wifi-qr-generator": {
    name: "Generator Kodów QR do Sieci WiFi",
    description: "Stwórz kod QR dla sieci bezprzewodowej: goście skanują kod aparatem i łączą się z WiFi bez wpisywania hasła.",
    seoTitle: "Generator QR Kodów do WiFi Online - Połącz z WiFi Skanem",
    metaDescription: "Wygeneruj kod QR do WiFi za darmo. Pozwól gościom łączyć się z Twoją siecią bezprzewodową natychmiast po zeskanowaniu.",
    h1Heading: "Generator Kodów QR do Logowania w Sieci WiFi",
    shortIntro: "Udostępniaj sieć WiFi bez konieczności dyktowania skomplikowanych haseł dzięki kodom QR."
  },
  "xml-formatter": {
    name: "Formatowanie i Walidator XML",
    description: "Formatuj, wcinaj i waliduj niesformatowane pliki XML ze sprawdzaniem poprawności domknięcia znaczników.",
    seoTitle: "Formatowanie XML Online - Upiększanie i Walidacja Kodu XML",
    metaDescription: "Formatuj pliki XML online. Eleganckie wcięcia, sprawdzanie składni znaczników i zwiększona przejrzystość danych.",
    h1Heading: "Formatowanie i Sprawdzanie Poprawności XML",
    shortIntro: "Przekształć nieczytelny kod XML w uporządkowaną strukturę z wyraźną hierarchią wcięć."
  },
  "yaml-formatter": {
    name: "Formatowanie i Walidator YAML",
    description: "Formatuj, wyrównuj odstępy i sprawdzaj składnię plików konfiguracyjnych YAML (Kubernetes, Docker Compose, CI/CD).",
    seoTitle: "Formatowanie YAML Online - Walidacja i Wcięcia Plików YAML",
    metaDescription: "Formatuj i waliduj pliki YAML online. Naprawiaj błędy wcięć w plikach konfiguracyjnych dla środowisk chmurowych.",
    h1Heading: "Formatowanie i Kontrola Składni YAML",
    shortIntro: "Upewnij się, że pliki YAML posiadają prawidłowe wcięcia i są wolne od błędów składniowych."
  },
  "zalgo-generator": {
    name: "Generator Tekstu Zalgo (Glitch)",
    description: "Generuj zniekształcony tekst z chaotycznymi znakami diakrytycznymi i efektem glitch (Zalgo Text) z regulacją szaleństwa.",
    seoTitle: "Generator Tekstu Zalgo Online - Mroczny Tekst i Efekt Glitch",
    metaDescription: "Twórz przeklęty tekst Zalgo online. Dodawaj przerażające znaki diakrytyczne i efekty glitch do postów i gier.",
    h1Heading: "Generator Tekstu Zalgo i Zniekształceń Glitch",
    shortIntro: "Przekształcaj zwykłe słowa w tajemnicze, zniekształcone ciągi znaków Unicode z efektem wizualnych zakłóceń."
  }
};

export const BATCH_2C_TR: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "CSS Biçimlendirici ve Sıkıştırıcı (Minifier)",
    description: "CSS kodlarınızı özelleştirilebilir girintilerle düzenleyin, seçicileri temizleyin veya tek satıra sıkıştırın.",
    seoTitle: "CSS Biçimlendirici Online - CSS Kodunu Düzenleme ve Sıkıştırma",
    metaDescription: "CSS kodlarını online biçimlendirin ve güzelleştirin. Girintileri ayarlayın, gereksiz boşlukları silin ve stil sayfalarını optimize edin.",
    h1Heading: "CSS Kod Biçimlendirme ve İyileştirme Aracı",
    shortIntro: "Stil dosyalarınızı okunaklı girintilerle düzenleyin ya da yayın için minimum boyuta sıkıştırın."
  },
  "css-gradient-generator": {
    name: "CSS Degrade (Gradient) Oluşturucu",
    description: "Canlı önizleme ve anında CSS kodu çıktısıyla harika doğrusal, dairesel ve konik renk geçişleri tasarlayın.",
    seoTitle: "CSS Gradient Oluşturucu Online - Doğrusal & Dairesel Renk Geçişleri",
    metaDescription: "Online CSS degrade kodları üretin. Renkleri, açıları ve stilleri belirleyip web siteniz için anında CSS kodunu kopyalayın.",
    h1Heading: "CSS Renk Geçişi ve Gradient Tasarım Aracı",
    shortIntro: "İnteraktif renk seçicilerle modern renk geçişleri tasarlayın ve CSS kodunu doğrudan sitenize ekleyin."
  },
  "epoch-converter": {
    name: "Unix Epoch Zaman Damgası Dönüştürücü",
    description: "Unix zaman damgalarını anlaşılır tarihlere ve tarihleri zaman damgasına saat dilimi ve ISO 8601 desteğiyle dönüştürün.",
    seoTitle: "Unix Zaman Damgası Dönüştürücü Online - Epoch Zamanı Tarihe Çevirme",
    metaDescription: "Unix Epoch zaman damgalarını okunabilir tarihlere dönüştürün. Saniye, milisaniye ve UTC saat dilimi desteği.",
    h1Heading: "Unix Zaman Damgası ve Epoch Saati Dönüştürücü",
    shortIntro: "Sayısal Unix zaman damgalarını anlaşılır tarih ve saat bilgilerine saniyeler içinde çevirin."
  },
  "find-replace": {
    name: "Metin Bul ve Değiştir",
    description: "Düzenli ifadeler (RegEx) desteğiyle büyük metinlerde kelimeleri, cümleleri veya kalıpları topluca arayın ve değiştirin.",
    seoTitle: "Metin Bul ve Değiştir Online - RegEx ile Toplu Değiştirme",
    metaDescription: "Online metin bulma ve toplu değiştirme aracı. Eşleşme sayacıyla kelimeleri veya RegEx kalıplarını kolayca değiştirin.",
    h1Heading: "Toplu Metin Bulma ve Değiştirme Aracı",
    shortIntro: "Uzun dokümanlardaki tekrar eden ifadeleri veya karmaşık desenleri hızlı ve eksiksiz biçimde değiştirin."
  },
  "json-compare": {
    name: "JSON Karşılaştırıcı (Diff)",
    description: "İki JSON nesnesini veya dosyasını yan yana karşılaştırın; eklenen, silinen veya değiştirilen anahtarları renklerle görün.",
    seoTitle: "JSON Karşılaştırma Online - JSON Dosya Farkları Bulucu (Diff)",
    metaDescription: "İki JSON kodunu online karşılaştırın. Yapısal farkları, değişen değerleri ve veri uyumsuzluklarını görsel olarak keşfedin.",
    h1Heading: "Görsel JSON Fark Karşılaştırma Aracı (Diff)",
    shortIntro: "İki JSON belgesi arasındaki veri farklarını bölünmüş ekranda renkli vurgularla anında tespit edin."
  },
  "jwt-generator": {
    name: "JWT Oluşturucu ve Kod Çözücü",
    description: "Standart algoritmalarla (HS256) JSON Web Token (JWT) üretin, imzalayın, kodunu çözün ve başlık/veri yükünü denetleyin.",
    seoTitle: "JWT Oluşturucu Online - JSON Web Token Üretme ve Çözme",
    metaDescription: "JSON Web Token (JWT) oluşturun ve imzalayın. API güvenlik testleri için başlık, veri yükü ve imzayı inceleyin.",
    h1Heading: "JSON Web Token (JWT) Üretici ve Test Aracı",
    shortIntro: "API geliştirme ve yetkilendirme testleri için özel başlıklı ve yüklemeli JWT tokenları oluşturun."
  },
  "markdown-previewer": {
    name: "Canlı Önizlemeli Markdown Editörü",
    description: "HTML çıktısı, tablolar ve kod renklendirme desteğiyle GitHub uyumlu Markdown (GFM) kodlarınızı canlı olarak yazın ve inceleyin.",
    seoTitle: "Canlı Markdown Editörü Online - GFM ve HTML Dönüştürücü",
    metaDescription: "Ücretsiz online Markdown editörü. Canlı önizleme, tablolar, kontrol listeleri ve anında HTML dışa aktarma desteği.",
    h1Heading: "Gerçek Zamanlı Markdown Editörü ve Önizleme",
    shortIntro: "Bölünmüş ekranda yazdığınız içeriği anında görerek Markdown belgelerinizi kolayca hazırlayın."
  },
  "regex-tester": {
    name: "Düzenli İfadeler (RegEx) Test Aracı",
    description: "Düzenli ifade kalıplarını gerçek zamanlı test edin, eşleşen kısımları renkli vurgularla ve yakalama gruplarıyla görün.",
    seoTitle: "RegEx Test Aracı Online - Düzenli İfade Test Etme ve Doğrulama",
    metaDescription: "Düzenli ifadeleri (RegEx) online test edin. Eşleşme vurgulama, yakalama grupları ve bayrak ayarları (g, i, m).",
    h1Heading: "Düzenli İfade (RegEx) Test ve Hata Ayıklama Aracı",
    shortIntro: "RegEx desenlerinizin doğruluğunu canlı eşleşme vurgularıyla tarayıcınızda anında doğrulayın."
  },
  "reverse-text": {
    name: "Metin ve Kelime Ters Çevirici",
    description: "Harfleri, kelimeleri veya tüm satırları tek tıklamayla tersine çevirin; eğlenceli paylaşımlar ve şifrelemeler için kullanın.",
    seoTitle: "Metni Tersten Yazma Online - Kelimeleri Ters Çevirme",
    metaDescription: "Metinleri online ücretsiz tersten yazın. Harfleri, kelimeleri veya cümle sırasını anında tersyüz edin.",
    h1Heading: "Metin, Kelime ve Cümle Ters Çevirici",
    shortIntro: "Herhangi bir cümlenin harflerini sağdan sola ters çevirin veya kelime dizilişini otomatik olarak değiştirin."
  },
  "text-line-counter": {
    name: "Metin Satır Sayacı",
    description: "Metninizdeki veya kodunuzdaki toplam satır, boş satır, dolu satır, paragraf ve karakter sayısını anında hesaplayın.",
    seoTitle: "Metin Satır Sayacı Online - Satır ve Paragraf Sayma",
    metaDescription: "Metin veya kod satırlarını online sayın. Toplam satır, dolu satır ve paragraf istatistiklerini hemen öğrenin.",
    h1Heading: "Metin Satır, Paragraf ve Karakter Sayacı",
    shortIntro: "Metinlerinizin veya kod bloklarınızın yapısını detaylı satır ve boşluk istatistikleriyle analiz edin."
  },
  "text-to-binary": {
    name: "Metni İkili (Binary) Koda Dönüştürücü",
    description: "Okunabilir metinleri 8-bit ikili koda (0 ve 1) çevirin veya ikili kodları alfanümerik ASCII / UTF-8 karakterlerine dönüştürün.",
    seoTitle: "Metni İkili Koda Çevirme Online - Binary Çevirici",
    metaDescription: "Metni ikili koda ve ikili kodu metne ücretsiz çevirin. 8-bit standart ASCII kodlama desteği.",
    h1Heading: "Metinden İkili Koda ve İkili Koddan Metne Çevirici",
    shortIntro: "Mesajlarınızı standart harfler ile sıfır ve birlerden oluşan ikili kod dizileri arasında çevirin."
  },
  "vcard-qr-generator": {
    name: "vCard Kişi Kartı QR Kod Üretici",
    description: "Kişi bilgilerinizi (vCard / MeCard) içeren QR kodlar oluşturun: isim, telefon, e-posta ve adresi tek taramayla rehbere ekleyin.",
    seoTitle: "vCard QR Kod Oluşturucu Online - Dijital Kartvizit",
    metaDescription: "Ücretsiz vCard QR kodları oluşturun. Müşterilerinizin numaranızı telefon rehberine tek taramayla kaydetmesini sağlayın.",
    h1Heading: "Elektronik Kartvizit (vCard) QR Kod Oluşturucu",
    shortIntro: "İletişim bilgilerinizi içeren modern QR kodlar oluşturarak insanların sizi tek taramayla kaydetmesini sağlayın."
  },
  "wifi-qr-generator": {
    name: "WiFi QR Kod Oluşturucu",
    description: "Kablosuz ağınız için QR kod üretin: misafirler şifreyi elle yazmadan kamerayla tarayıp anında WiFi ağına bağlansın.",
    seoTitle: "WiFi QR Kod Oluşturucu Online - Şifresiz Hızlı WiFi Bağlantısı",
    metaDescription: "WiFi ağınız için ücretsiz QR kod oluşturun. Misafirleriniz karmaşık şifre girmeden tarayarak anında internete bağlansın.",
    h1Heading: "Kablosuz Ağ (WiFi) Bağlantı QR Kod Oluşturucu",
    shortIntro: "Ağ bilgilerinizi içeren bir QR kod hazırlayarak misafirlerinizin tek tıkla ağa bağlanmasını sağlayın."
  },
  "xml-formatter": {
    name: "XML Biçimlendirici ve Doğrulayıcı",
    description: "Düzensiz XML kodlarını girintilerle biçimlendirin, etiket kapanışlarını kontrol edin ve sözdizimi hatalarını doğrulayın.",
    seoTitle: "XML Biçimlendirici Online - XML Kodunu Düzenleme ve Doğrulama",
    metaDescription: "XML dosyalarını online biçimlendirin. Düzenli girintiler, etiket yapısı denetimi ve daha iyi veri okunabilirliği.",
    h1Heading: "XML Biçimlendirme ve Sözdizimi Denetleyici",
    shortIntro: "Karmaşık XML belgelerini düzenli bir hiyerarşik yapıya kavuşturarak kolayca incelenmesini sağlayın."
  },
  "yaml-formatter": {
    name: "YAML Biçimlendirici ve Doğrulayıcı",
    description: "YAML yapılandırma dosyalarının (Kubernetes, Docker Compose) girinti boşluklarını düzenleyin ve sözdizimini doğrulayın.",
    seoTitle: "YAML Biçimlendirici Online - YAML Doğrulama ve Girinti Düzenleme",
    metaDescription: "YAML dosyalarını online biçimlendirin ve doğrulayın. Bulut yapılandırma dosyalarınızdaki boşluk hatalarını giderin.",
    h1Heading: "YAML Biçimlendirme ve Sözdizimi Kontrol Aracı",
    shortIntro: "YAML dosyalarınızın girinti düzenini düzelterek dağıtım öncesinde yapılandırma hatalarının önüne geçin."
  },
  "zalgo-generator": {
    name: "Zalgo Metin Oluşturucu (Glitch)",
    description: "Kaotik işaretlerle bozulmuş, korkutucu ve glitch efektli metinler (Zalgo Text) oluşturun; bozulma seviyesini kendiniz seçin.",
    seoTitle: "Zalgo Metin Oluşturucu Online - Glitch & Korkunç Yazı Tipleri",
    metaDescription: "Online Zalgo metinleri üretin. Sosyal medya ve oyunlar için bozuk karakterler ve korkutucu yazı efektleri ekleyin.",
    h1Heading: "Zalgo Glitch ve Bozuk Karakter Metin Üretici",
    shortIntro: "Sıradan kelimeleri gizemli ve üst üste binen bozuk Unicode karakterlerine dönüştürün."
  }
};

export const BATCH_2C_VI: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "Định Dạng và Nén CSS (Minifier)",
    description: "Làm đẹp, thụt đầu dòng hoặc nén mã nguồn CSS với tùy chọn thụt lề linh hoạt, dọn dẹp bộ chọn và cú pháp sạch sẽ.",
    seoTitle: "Định Dạng CSS Online - Làm Đẹp & Nén Tối Ưu Mã CSS",
    metaDescription: "Định dạng và làm đẹp mã CSS trực tuyến miễn phí. Tùy chỉnh thụt lề, xóa khoảng trắng thừa và tối ưu hóa stylesheet.",
    h1Heading: "Công cụ Định Dạng và Tối Ưu Mã CSS",
    shortIntro: "Sắp xếp mã CSS của bạn với cấu trúc thụt dòng rõ ràng hoặc nén thành một dòng duy nhất để tăng tốc độ trang web."
  },
  "css-gradient-generator": {
    name: "Tạo Màu Chuyển Sắc CSS (Gradient)",
    description: "Tạo dải màu chuyển sắc tuyến tính, tỏa tròn hoặc hình nón đẹp mắt với thanh điều khiển trực quan và sao chép mã CSS ngay lập tức.",
    seoTitle: "Tạo Gradient CSS Online - Dải Màu Chuyển Sắc Tuyến Tính & Tròn",
    metaDescription: "Công cụ tạo màu gradient CSS online. Tùy chỉnh màu sắc, góc nghiêng và lấy mã CSS màu nền nhanh chóng cho website.",
    h1Heading: "Công cụ Thiết Kế Màu Chuyển Sắc Gradient CSS",
    shortIntro: "Thiết kế các dải màu chuyển tiếp mượt mà với bảng chọn màu trực quan và sao chép mã CSS vào trang web của bạn."
  },
  "epoch-converter": {
    name: "Chuyển Đổi Dấu Thời Gian Unix Epoch",
    description: "Chuyển đổi dấu thời gian Unix (giây, mili giây) sang ngày giờ dễ đọc và ngược lại với hỗ trợ múi giờ và chuẩn ISO 8601.",
    seoTitle: "Chuyển Đổi Unix Timestamp Online - Đổi Giờ Epoch Sang Ngày",
    metaDescription: "Chuyển đổi Unix timestamp sang ngày giờ đọc được theo thời gian thực. Hỗ trợ giây, mili giây và múi giờ quốc tế UTC.",
    h1Heading: "Công cụ Chuyển Đổi Unix Timestamp và Giờ Epoch",
    shortIntro: "Chuyển các con số mốc thời gian Unix thành định dạng ngày tháng rõ ràng và dễ hiểu trong chớp mắt."
  },
  "find-replace": {
    name: "Tìm Kiếm và Thay Thế Văn Bản",
    description: "Tìm kiếm và thay thế từ ngữ, cụm từ hoặc mẫu văn bản hàng loạt với sự hỗ trợ của biểu thức chính quy (RegEx).",
    seoTitle: "Tìm và Thay Thế Văn Bản Online - Thay Thế Hàng Loạt với RegEx",
    metaDescription: "Công cụ tìm kiếm và thay thế văn bản hàng loạt trực tuyến. Đếm số lượng kết quả và hỗ trợ biểu thức chính quy RegEx chuẩn xác.",
    h1Heading: "Công cụ Tìm Kiếm và Thay Thế Văn Bản Hàng Loạt",
    shortIntro: "Thay thế các từ khóa lặp lại hoặc các mẫu văn bản phức tạp trong tài liệu dài một cách nhanh chóng và chính xác."
  },
  "json-compare": {
    name: "So Sánh Tệp JSON (Diff)",
    description: "So sánh hai đối tượng hoặc tệp JSON cạnh nhau và làm nổi bật các trường dữ liệu được thêm, sửa hoặc xóa.",
    seoTitle: "So Sánh JSON Online - Tìm Điểm Khác Biệt Giữa 2 File JSON (Diff)",
    metaDescription: "So sánh cấu trúc JSON trực tuyến. Nhận diện sai lệch dữ liệu, các khóa bị sửa đổi và điểm khác biệt rõ ràng.",
    h1Heading: "Công cụ So Sánh Khác Biệt Dữ Liệu JSON (Diff)",
    shortIntro: "Phát hiện sự khác nhau về giá trị và cấu trúc giữa hai tài liệu JSON với màn hình so sánh song song trực quan."
  },
  "jwt-generator": {
    name: "Tạo và Giải Mã JSON Web Token (JWT)",
    description: "Tạo, ký, giải mã và kiểm tra JSON Web Token (JWT) với thuật toán tiêu chuẩn (HS256) cùng khả năng chỉnh sửa payload.",
    seoTitle: "Tạo JWT Online - Kiểm Tra và Giải Mã JSON Web Token",
    metaDescription: "Tạo và ký chuỗi JSON Web Token (JWT) online. Kiểm tra phần header, payload và chữ ký cho việc kiểm thử bảo mật API.",
    h1Heading: "Công cụ Tạo và Kiểm Thử JSON Web Token (JWT)",
    shortIntro: "Tạo và kiểm tra các mã token JWT với dữ liệu tùy chỉnh phục vụ quá trình phát triển và kiểm tra xác thực API."
  },
  "markdown-previewer": {
    name: "Trình Soạn Thảo Markdown Xem Trực Tiếp",
    description: "Viết và xem trước định dạng Markdown (GFM) theo thời gian thực với hiển thị HTML, bảng dữ liệu và đánh dấu khối mã.",
    seoTitle: "Soạn Thảo Markdown Online Xem Trước - Xuất HTML Chuẩn GFM",
    metaDescription: "Trình soạn thảo Markdown online miễn phí với cửa sổ xem trước tức thì. Hỗ trợ bảng, danh sách việc cần làm và xuất mã HTML.",
    h1Heading: "Trình Soạn Thảo và Xem Trước Markdown Trực Tiếp",
    shortIntro: "Soạn thảo văn bản Markdown với màn hình chia đôi đồng bộ và hỗ trợ đầy đủ các định dạng danh sách và bảng biểu."
  },
  "regex-tester": {
    name: "Kiểm Thử Biểu Thức Chính Quy (RegEx)",
    description: "Kiểm tra, phân tích và gỡ lỗi biểu thức chính quy trong thời gian thực với tính năng làm nổi bật kết quả trùng khớp.",
    seoTitle: "Kiểm Thử RegEx Online - Kiểm Tra Biểu Thức Chính Quy",
    metaDescription: "Kiểm thử biểu thức chính quy (RegEx) online. Tô sáng các kết quả khớp, phân tích nhóm bắt giữ và cài đặt cờ (g, i, m).",
    h1Heading: "Công cụ Kiểm Thử và Gỡ Lỗi Biểu Thức Chính Quy (RegEx)",
    shortIntro: "Xác minh độ chính xác của các mẫu biểu thức RegEx trực tiếp trên trình duyệt với kết quả hiển thị tức thì."
  },
  "reverse-text": {
    name: "Đảo Ngược Văn Bản và Chữ Cái",
    description: "Đảo ngược chuỗi ký tự, từ ngữ hoặc thứ tự cả dòng văn bản chỉ với một cú nhấp chuột phục vụ giải đố và mạng xã hội.",
    seoTitle: "Đảo Ngược Chữ Online - Viết Ngược Văn Bản và Ký Tự",
    metaDescription: "Viết chữ ngược online miễn phí. Đảo chiều ký tự, trật tự từ ngữ hoặc cả đoạn văn bản ngay lập tức.",
    h1Heading: "Công cụ Đảo Ngược Văn Bản, Chữ và Từ Ngữ",
    shortIntro: "Đảo chiều các câu chữ từ phải sang trái hoặc đổi ngược trật tự các từ trong câu hoàn toàn tự động."
  },
  "text-line-counter": {
    name: "Đếm Số Dòng Văn Bản",
    description: "Đếm tổng số dòng, dòng trống, dòng có chữ, số đoạn văn và tổng số ký tự trong đoạn văn bản hoặc mã nguồn.",
    seoTitle: "Đếm Dòng Văn Bản Online - Đếm Số Dòng và Đoạn Văn",
    metaDescription: "Đếm số dòng của văn bản hoặc mã lập trình online. Xem ngay tổng số dòng, dòng thực tế và số lượng đoạn văn.",
    h1Heading: "Bộ Đếm Số Dòng, Đoạn Văn và Ký Tự",
    shortIntro: "Phân tích chi tiết cấu trúc văn bản hoặc tệp mã nguồn của bạn với thống kê số dòng và ngắt đoạn chính xác."
  },
  "text-to-binary": {
    name: "Chuyển Văn Bản Sang Mã Nhị Phân",
    description: "Chuyển đổi chữ viết thông thường sang mã nhị phân 8-bit (gồm các số 0 và 1) hoặc dịch mã nhị phân ngược lại thành chữ ASCII / UTF-8.",
    seoTitle: "Chuyển Chữ Sang Mã Nhị Phân Online - Dịch Mã Nhị Phân",
    metaDescription: "Chuyển đổi văn bản thành mã nhị phân (0 và 1) và ngược lại online miễn phí. Độ chuẩn xác cao theo tiêu chuẩn 8-bit ASCII.",
    h1Heading: "Công cụ Dịch Văn Bản Sang Nhị Phân và Ngược Lại",
    shortIntro: "Mã hóa và giải mã các thông điệp giữa bảng chữ cái thông thường và chuỗi nhị phân gồm số không và số một."
  },
  "vcard-qr-generator": {
    name: "Tạo Mã QR Danh Thiếp Điện Tử (vCard)",
    description: "Tạo mã QR chứa thông tin liên hệ (vCard / MeCard): họ tên, số điện thoại, email và địa chỉ để lưu danh bạ chỉ với một lần quét.",
    seoTitle: "Tạo Mã QR vCard Online - Danh Thiếp Điện Tử Thông Minh",
    metaDescription: "Tạo mã QR vCard miễn phí. Cho phép khách hàng quét mã và lưu trực tiếp số điện thoại và email vào danh bạ điện thoại.",
    h1Heading: "Công cụ Tạo Mã QR Cho Danh Thiếp (vCard)",
    shortIntro: "Thiết kế danh thiếp điện tử thông minh dạng mã QR giúp đối tác lưu thông tin liên lạc của bạn một cách nhanh chóng."
  },
  "wifi-qr-generator": {
    name: "Tạo Mã QR Kết Nối Mạng WiFi",
    description: "Tạo mã QR cho mạng WiFi: khách chỉ cần quét mã bằng camera điện thoại để kết nối internet ngay mà không cần nhập mật khẩu thủ công.",
    seoTitle: "Tạo Mã QR WiFi Online - Quét Mã Kết Nối WiFi Nhanh",
    metaDescription: "Tạo mã QR kết nối WiFi miễn phí. Giúp khách quét mã là truy cập được ngay vào mạng internet không cần hỏi mật khẩu.",
    h1Heading: "Công cụ Tạo Mã QR Kết Nối WiFi Nhanh Chóng",
    shortIntro: "Chia sẻ mạng WiFi dễ dàng thông qua mã QR để bạn bè và khách hàng quét và kết nối tức thì."
  },
  "xml-formatter": {
    name: "Định Dạng và Kiểm Tra Cú Pháp XML",
    description: "Định dạng, thụt dòng và kiểm tra tính hợp lệ của tài liệu XML lộn xộn với tính năng rà soát thẻ đóng mở.",
    seoTitle: "Định Dạng XML Online - Làm Đẹp và Kiểm Tra Cú Pháp XML",
    metaDescription: "Định dạng mã XML online. Thụt đầu dòng ngăn nắp, kiểm tra tính toàn vẹn của thẻ và nâng cao khả năng đọc dữ liệu.",
    h1Heading: "Công cụ Định Dạng và Kiểm Tra Cú Pháp XML",
    shortIntro: "Chuyển đổi dữ liệu XML lộn xộn thành cấu trúc cây phân tầng gọn gàng, dễ dàng kiểm tra và gỡ lỗi."
  },
  "yaml-formatter": {
    name: "Định Dạng và Kiểm Tra Cú Pháp YAML",
    description: "Định dạng, căn chỉnh khoảng cách thụt dòng và kiểm tra cú pháp tệp cấu hình YAML (Kubernetes, Docker Compose, CI/CD).",
    seoTitle: "Định Dạng YAML Online - Kiểm Tra Cú Pháp và Thụt Lề YAML",
    metaDescription: "Định dạng và kiểm tra tệp YAML online. Sửa lỗi khoảng trắng thụt lề trong các tệp cấu hình đám mây của bạn.",
    h1Heading: "Công cụ Định Dạng và Rà Soát Cú Pháp YAML",
    shortIntro: "Đảm bảo tính chính xác tuyệt đối về số lượng dấu cách thụt dòng cho các tệp cấu hình triển khai của bạn."
  },
  "zalgo-generator": {
    name: "Tạo Chữ Zalgo (Chữ Hỗn Loạn Glitch)",
    description: "Tạo kiểu chữ bị biến dạng với các ký hiệu dấu phụ kỳ lạ và hiệu ứng glitch ma quái (chữ Zalgo) với mức độ hỗn loạn tùy chỉnh.",
    seoTitle: "Tạo Chữ Zalgo Online - Font Chữ Rùng Rợn và Hiệu Ứng Glitch",
    metaDescription: "Tạo kiểu chữ lỗi Zalgo online. Thêm các dấu phụ quái dị và hiệu ứng nhiễu loạn cho mạng xã hội và trò chơi.",
    h1Heading: "Công cụ Tạo Phông Chữ Zalgo và Hiệu Ứng Glitch",
    shortIntro: "Biến các từ ngữ bình thường thành văn bản mang phong cách ma mị với vô số ký tự phụ xếp chồng lên nhau."
  }
};

export const BATCH_2C_KO: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "CSS 코드 포맷터 및 압축기 (Minifier)",
    description: "지저분한 CSS 코드를 일정한 들여쓰기로 깔끔하게 정리하거나, 파일 용량을 최소화하기 위해 1줄로 압축합니다.",
    seoTitle: "CSS 코드 포맷터 온라인 - CSS 정리 및 압축 툴",
    metaDescription: "CSS 코드를 온라인에서 자동으로 정리하세요. 들여쓰기 조절, 선택자 정리, 불필요한 공백 제거 및 최적화를 지원합니다.",
    h1Heading: "CSS 코드 포맷터 및 최적화 도구",
    shortIntro: "스타일시트 코드를 읽기 쉽게 정리하거나 웹 사이트 성능 향상을 위해 최소 크기로 압축하세요."
  },
  "css-gradient-generator": {
    name: "CSS 그라디언트 생성기",
    description: "선형, 방사형, 원뿔형 CSS 그라디언트를 시각적 색상 정지점 편집기를 통해 디자인하고 즉시 코드를 복사합니다.",
    seoTitle: "CSS 그라디언트 생성기 온라인 - 선형 및 방사형 배경 색상 코드",
    metaDescription: "온라인에서 화려한 CSS 배경 그라디언트를 만드세요. 각도와 색상을 조절하여 웹사이트에 바로 적용할 수 있는 코드를 복사합니다.",
    h1Heading: "CSS 그라디언트 배경 디자인 도구",
    shortIntro: "인터랙티브 컬러 팔레트로 부드러운 그러데이션 배경을 디자인하고 CSS 코드를 바로 적용하세요."
  },
  "epoch-converter": {
    name: "Unix Epoch 타임스탬프 변환기",
    description: "Unix 타임스탬프(초, 밀리초)를 이해하기 쉬운 날짜로 변환하거나, 날짜를 타임스탬프로 상호 변환합니다.",
    seoTitle: "Unix 타임스탬프 변환 온라인 - Epoch 시간을 날짜로 변환",
    metaDescription: "Unix Epoch 타임스탬프와 날짜를 실시간으로 상호 변환하세요. 초, 밀리초 단위 및 UTC/KST 시간대를 지원합니다.",
    h1Heading: "Unix 타임스탬프 및 Epoch 시간 변환기",
    shortIntro: "숫자로 이루어진 유닉스 타임스탬프를 직관적인 날짜와 시간 형식으로 즉시 변환하세요."
  },
  "find-replace": {
    name: "텍스트 찾기 및 바꾸기",
    description: "정규식(RegEx) 지원을 통해 긴 문서 내의 단어, 문장, 특정 패턴을 대량으로 검색하고 일괄 치환합니다.",
    seoTitle: "텍스트 찾기 및 바꾸기 온라인 - 정규식 대량 일괄 치환",
    metaDescription: "온라인 텍스트 일괄 검색 및 바꾸기 도구. 실시간 일치 건수 확인과 정규식 지원으로 단어를 빠르게 교체하세요.",
    h1Heading: "텍스트 대량 검색 및 일괄 치환 도구",
    shortIntro: "문서 내의 반복되는 단어나 복잡한 텍스트 패턴을 빠르고 정확하게 찾아 원하는 내용으로 변경하세요."
  },
  "json-compare": {
    name: "JSON 차이 비교기 (Diff)",
    description: "두 개의 JSON 코드나 파일을 나란히 비교하여 추가, 수정, 삭제된 키와 값을 시각적으로 하이라이트합니다.",
    seoTitle: "JSON 비교 툴 온라인 - 두 JSON 파일 간 차이점 비교 (Diff)",
    metaDescription: "두 개의 JSON 데이터를 온라인에서 비교하세요. 구조적 차이점, 변경된 값, 데이터 불일치를 색상으로 표시합니다.",
    h1Heading: "시각적 JSON 구조 차이 비교 도구 (Diff)",
    shortIntro: "좌우 분할 화면을 통해 두 JSON 문서 간의 데이터 불일치와 변경 사항을 직관적으로 확인하세요."
  },
  "jwt-generator": {
    name: "JWT 생성기 및 디코더",
    description: "표준 알고리즘(HS256)으로 JSON Web Token(JWT)을 생성 및 서명하고, 헤더 및 페이로드를 디코딩하여 검증합니다.",
    seoTitle: "JWT 생성기 온라인 - JSON Web Token 생성 및 디코딩",
    metaDescription: "JSON Web Token(JWT)을 온라인에서 생성하고 서명하세요. API 인증 테스트를 위한 헤더, 페이로드, 서명 검증을 지원합니다.",
    h1Heading: "JSON Web Token (JWT) 생성 및 테스트 도구",
    shortIntro: "API 개발 및 인증 테스트에 필요한 커스텀 JWT 토큰을 손쉽게 생성하고 내용을 확인하세요."
  },
  "markdown-previewer": {
    name: "마크다운 실시간 에디터 및 뷰어",
    description: "GitHub 호환 마크다운(GFM)을 작성하면서 HTML 렌더링 결과, 표, 코드 블록을 실시간 분할 화면으로 확인합니다.",
    seoTitle: "마크다운 에디터 온라인 실시간 뷰어 - GFM 및 HTML 변환",
    metaDescription: "무료 온라인 마크다운 편집기. 실시간 미리보기, 표, 할 일 목록을 지원하며 HTML 코드로 즉시 내보낼 수 있습니다.",
    h1Heading: "실시간 마크다운 편집기 및 미리보기",
    shortIntro: "작성하는 내용이 즉시 렌더링되는 분할 화면을 통해 마크다운 문서를 쾌적하게 작성하세요."
  },
  "regex-tester": {
    name: "정규표현식 (RegEx) 테스터",
    description: "정규표현식 패턴을 실시간으로 테스트하고 일치하는 텍스트 하이라이트 및 캡처 그룹 결과를 직관적으로 검증합니다.",
    seoTitle: "정규식 테스터 온라인 - 정규표현식 검증 및 실시간 테스트",
    metaDescription: "브라우저에서 정규표현식을 실시간으로 검증하세요. 매칭 하이라이트, 캡처 그룹 확인 및 플래그(g, i, m) 설정을 지원합니다.",
    h1Heading: "정규표현식 (RegEx) 테스트 및 디버깅 도구",
    shortIntro: "입력한 정규식 패턴이 의도대로 동작하는지 실시간 시각적 강조 표시를 통해 즉시 확인하세요."
  },
  "reverse-text": {
    name: "텍스트 뒤집기 및 글자 반전",
    description: "글자 순서, 단어 순서 또는 문장 전체를 클릭 한 번으로 거꾸로 뒤집어 암호 놀이나 SNS 게시물에 활용합니다.",
    seoTitle: "텍스트 뒤집기 온라인 - 글자 거꾸로 쓰기 및 단어 반전",
    metaDescription: "텍스트를 거꾸로 뒤집는 무료 온라인 툴. 글자 단위, 단어 단위, 줄 단위로 문장을 즉시 반전시킵니다.",
    h1Heading: "텍스트, 단어, 글자 거꾸로 뒤집기 도구",
    shortIntro: "글자의 순서를 오른쪽에서 왼쪽으로 뒤집거나 단어의 배치를 자동으로 역순으로 변경하세요."
  },
  "text-line-counter": {
    name: "텍스트 줄 수 및 문단 수 계산기",
    description: "텍스트나 프로그래밍 코드의 총 줄 수, 빈 줄, 작성된 줄 수, 문단 수, 글자 수를 실시간으로 집계합니다.",
    seoTitle: "텍스트 줄 수 세기 온라인 - 행 수, 문단 수, 글자 수 계산",
    metaDescription: "텍스트나 코드의 줄 수를 온라인에서 측정하세요. 총 줄 수, 유효 줄 수, 문단 통계를 즉각 확인할 수 있습니다.",
    h1Heading: "텍스트 줄 수, 문단 수, 글자 수 집계기",
    shortIntro: "문서나 코드의 구조를 정확한 줄 수와 문단 통계를 통해 한눈에 분석하세요."
  },
  "text-to-binary": {
    name: "텍스트 ⇔ 2진수 상호 변환기",
    description: "일반 텍스트를 8비트 2진수 코드(0과 1)로 변환하거나 2진수 코드를 원래의 알파벳 문자열로 복원합니다.",
    seoTitle: "텍스트 2진수 변환 온라인 - 이진수 코드 번역기",
    metaDescription: "텍스트를 2진수 코드(0과 1)로 변환하고 2진수를 텍스트로 번역하세요. 정확한 8비트 ASCII 표준 지원.",
    h1Heading: "텍스트 2진수 및 2진수 텍스트 번역기",
    shortIntro: "일상 언어와 컴퓨터의 기본 언어인 0과 1의 2진수 문자열을 손쉽게 상호 변환하세요."
  },
  "vcard-qr-generator": {
    name: "vCard 연락처 QR코드 생성기",
    description: "이름, 전화번호, 이메일, 주소 등 연락처 정보(vCard / MeCard)를 담은 QR코드를 생성하여 한 번의 스캔으로 저장합니다.",
    seoTitle: "vCard QR코드 만들기 온라인 - 디지털 명함 QR 생성",
    metaDescription: "연락처를 등록할 수 있는 vCard QR코드를 무료로 만드세요. 스마트폰 카메라로 스캔하여 즉시 전화번호부에 저장할 수 있습니다.",
    h1Heading: "vCard 디지털 명함 및 연락처 QR코드 생성기",
    shortIntro: "스캔 한 번으로 상대방의 휴대전화 주소록에 내 연락처가 등록되는 스마트한 QR코드를 만드세요."
  },
  "wifi-qr-generator": {
    name: "와이파이(WiFi) 연결 QR코드 생성기",
    description: "와이파이 네트워크용 QR코드를 생성하세요. 손님이 비밀번호를 입력할 필요 없이 카메라 스캔만으로 즉시 접속됩니다.",
    seoTitle: "와이파이 QR코드 생성기 온라인 - 스캔으로 빠른 WiFi 연결",
    metaDescription: "WiFi 연결용 QR코드를 무료로 제작하세요. 복잡한 비밀번호 입력 없이 스캔 한 번으로 인터넷에 접속할 수 있습니다.",
    h1Heading: "WiFi 무선 네트워크 접속 QR코드 생성기",
    shortIntro: "와이파이 비밀번호를 일일이 알려줄 필요 없이 카메라로 찍어 바로 접속하는 QR코드를 만드세요."
  },
  "xml-formatter": {
    name: "XML 코드 포맷터 및 유효성 검사기",
    description: "정리되지 않은 XML 코드를 읽기 쉬운 들여쓰기로 포맷팅하고 태그 닫힘 등 구문 오류를 검증합니다.",
    seoTitle: "XML 코드 포맷터 온라인 - XML 정리 및 구문 유효성 검사",
    metaDescription: "XML 파일을 온라인에서 정렬하세요. 깔끔한 들여쓰기, 태그 닫힘 검사, 가독성 향상을 지원합니다.",
    h1Heading: "XML 코드 포맷터 및 구문 검증 도구",
    shortIntro: "복잡하고 지저분한 XML 문서를 계층 구조에 맞게 정리하여 데이터 가독성과 분석 편의성을 높이세요."
  },
  "yaml-formatter": {
    name: "YAML 코드 포맷터 및 문법 검사기",
    description: "쿠버네티스나 도커 컴포즈 등 YAML 설정 파일의 들여쓰기 공백을 정리하고 문법 오류를 검사합니다.",
    seoTitle: "YAML 포맷터 온라인 - YAML 문법 검사 및 들여쓰기 정리",
    metaDescription: "YAML 파일을 온라인에서 포맷팅하고 검증하세요. 들여쓰기 공백 오류를 찾아 클라우드 설정 문제를 사전에 방지합니다.",
    h1Heading: "YAML 포맷터 및 문법 검증 도구",
    shortIntro: "들여쓰기가 엄격한 YAML 파일의 공백 오류를 교정하여 배포 시 오류가 발생하지 않도록 돕습니다."
  },
  "zalgo-generator": {
    name: "Zalgo(잘고) 문자 생성기 (글리치 텍스트)",
    description: "일반 텍스트에 기괴한 결합 문자 기호를 덧붙여 기괴하게 깨진 글리치 텍스트(Zalgo Text)를 생성합니다.",
    seoTitle: "Zalgo 문자 생성기 온라인 - 기괴한 폰트 및 글리치 텍스트",
    metaDescription: "기괴하게 깨진 Zalgo 텍스트를 생성하세요. 광기 단계를 조절하여 소셜 미디어나 게임에 어울리는 글리치 효과를 만듭니다.",
    h1Heading: "Zalgo 글리치 텍스트 및 기괴한 문자 생성기",
    shortIntro: "문자 위아래로 무수히 많은 기호를 겹쳐서 오싹하고 기괴한 느낌의 글리치 텍스트를 만드세요."
  }
};

export const BATCH_2C_AR: Record<string, Partial<LocalizedToolMeta>> = {
  "css-formatter": {
    name: "منسق وضغط أكواد CSS",
    description: "نسق ورتب أو اضغط كود CSS الخاص بك مع خيارات للمسافات البادئة وتنظيف المحددات وتصحيح الصياغة البرمجية.",
    seoTitle: "تنسيق كود CSS أونلاين - تجميل وضغط أكواد CSS",
    metaDescription: "نسق وجمل أكواد CSS أونلاين مجاناً. اضبط المسافات البادئة وتخلص من الفراغات غير الضرورية لتحسين سرعة التصفح.",
    h1Heading: "أداة تنسيق وتحسين أكواد CSS البرمجية",
    shortIntro: "رتب ملفات الـ CSS الخاصة بموقعك بتنسيق منظم يسهل قراءته أو اضغطها في سطر واحد لتقليل حجمها."
  },
  "css-gradient-generator": {
    name: "منشئ تدرجات الألوان CSS Gradient",
    description: "صمم تدرجات لونية خطية وشعاعية ودائرية رائعة مع محرر مرئي لنقاط الألوان ونسخ فوري للكود البرمجي.",
    seoTitle: "منشئ تدرجات الألوان CSS أونلاين - خلفيات Gradient خطية وشعاعية",
    metaDescription: "أنشئ تدرجات ألوان CSS بخلفيات مذهلة أونلاين. اختر الألوان والزوايا وانسخ كود CSS جاهزاً لموقعك.",
    h1Heading: "أداة تصميم تدرجات الألوان CSS Gradient",
    shortIntro: "صمم تدرجات ألوان خلفية انسيابية بمحرر ألوان تفاعلي وانسخ كود CSS مباشرة إلى موقعك."
  },
  "epoch-converter": {
    name: "محول الطابع الزمني Unix Epoch Timestamp",
    description: "حوّل الطوابع الزمنية لنظام Unix إلى تواريخ وأوقات مفهومة والعكس مع دعم للمناطق الزمنية وصيغة ISO 8601.",
    seoTitle: "تحويل الطابع الزمني Unix Timestamp أونلاين - من Epoch إلى تاريخ",
    metaDescription: "تحويل الطابع الزمني Unix Epoch إلى تاريخ ووقت مفهومين في الوقت الفعلي. يدعم الثواني والميلي ثانية وتوقيت UTC.",
    h1Heading: "محول الطوابع الزمنية لنظام Unix ووقت Epoch",
    shortIntro: "حوّل الأرقام الزمنية ليونكس إلى تاريخ ووقت واضح ومفهوم في أجزاء من الثانية مع ساعة حية."
  },
  "find-replace": {
    name: "البحث والاستبدال في النصوص",
    description: "ابحث عن الكلمات والعبارات أو الأنماط النصية واستبدلها بالجملة مع دعم كامل للتعبيرات النمطية (RegEx).",
    seoTitle: "البحث والاستبدال في النصوص أونلاين - استبدال شامل مع RegEx",
    metaDescription: "أداة البحث والاستبدال في النصوص أونلاين. استبدل الكلمات أو أنماط التعبيرات النمطية مع عداد مباشر للمطابقات.",
    h1Heading: "أداة البحث والاستبدال الشامل في النصوص",
    shortIntro: "استبدل العبارات المتكررة أو الأنماط النصية المعقدة في المستندات الطويلة بسرعة ودقة فائقة."
  },
  "json-compare": {
    name: "مقارنة ملفات JSON (Diff)",
    description: "قارن بين كودين أو ملفين من JSON جنباً إلى جنب مع تمييز مرئي للمفاتيح المضافة أو المعدلة أو المحذوفة.",
    seoTitle: "مقارنة ملفات JSON أونلاين - اكتشاف الفروقات بين ملفات JSON (Diff)",
    metaDescription: "قارن بين نصوص JSON أونلاين. اكتشف الاختلافات البنائية والقيم المتغيرة وتناقضات البيانات بوضوح.",
    h1Heading: "أداة المقارنة البصرية لملفات JSON (Diff)",
    shortIntro: "اكتشف الفروق بين مستندين من JSON عبر شاشة منقسمة تميز التغييرات بالألوان التفاعلية."
  },
  "jwt-generator": {
    name: "منشئ ومفكك شفرات JWT",
    description: "أنشئ ووقّع وفكك وافحص رموز JSON Web Tokens (JWT) بالخوارزميات القياسية (HS256) مع تعديل محتوى الـ Payload.",
    seoTitle: "منشئ رموز JWT أونلاين - فك تشفير وفحص JSON Web Tokens",
    metaDescription: "أنشئ ووقّع رموز JWT أونلاين. افحص رأس التوكن والبيانات والتوقيع الإلكتروني لاختبارات أمان الـ API.",
    h1Heading: "أداة إنشاء واختبار وفحص رموز JWT",
    shortIntro: "أنشئ وافحص رموز JWT ببيانات مخصصة لأغراض تطوير واختبار مصادقة واجهات البرمجة."
  },
  "markdown-previewer": {
    name: "محرر ومستعرض Markdown المباشر",
    description: "اكتب واستعرض كود Markdown المتوافق مع GitHub (GFM) في الوقت الفعلي مع تحويل مباشر إلى HTML ودعم الجداول.",
    seoTitle: "محرر Markdown مع معاينة حية أونلاين - تصدير كود HTML",
    metaDescription: "محرر ماركداون مجاني أونلاين مع شاشة معاينة حية. يدعم جداول البيانات وقوائم المهام وتصدير HTML المباشر.",
    h1Heading: "محرر ومستعرض نصوص Markdown المباشر",
    shortIntro: "حرر نصوص Markdown عبر شاشة منقسمة متزامنة مع دعم كامل لتنسيقات الجداول والقوائم البرمجية."
  },
  "regex-tester": {
    name: "مختبر التعبيرات النمطية (RegEx)",
    description: "اختبر وافحص ونقح أنماط التعبيرات النمطية RegEx في الوقت الفعلي مع تمييز لوني فوري للمطابقات ومجموعات الالتقاط.",
    seoTitle: "مختبر التعبيرات النمطية RegEx أونلاين - فحص واختبار RegEx",
    metaDescription: "اختبر التعبيرات النمطية (RegEx) أونلاين. تمييز مرئي للمطابقات ومجموعات الالتقاط ودعم كامل للأعلام (g, i, m).",
    h1Heading: "أداة اختبار وتصحيح التعبيرات النمطية (RegEx)",
    shortIntro: "تأكد من دقة أنماط الـ RegEx الخاصة بك في المتصفح مع إبراز فوري للنتائج المتطابقة في النص."
  },
  "reverse-text": {
    name: "عكس النصوص والكلمات",
    description: "اعكس ترتيب الحروف أو الكلمات أو الأسطر بنقرة واحدة لأغراض الألغاز أو التشفير الخفيف والمشاركات الإبداعية.",
    seoTitle: "عكس الكلمات والنصوص أونلاين - كتابة النص بالمقلوب",
    metaDescription: "اعكس النص واكتب الكلمات بالمقلوب أونلاين مجاناً. اعكس ترتيب الحروف أو الكلمات في الجمل فورياً.",
    h1Heading: "أداة عكس النصوص والحروف والكلمات",
    shortIntro: "اقلب اتجاه الحروف من النهاية إلى البداية أو اعكس ترتيب الكلمات في الجملة تلقائياً."
  },
  "text-line-counter": {
    name: "عداد أسطر وفقرات النصوص",
    description: "احسب إجمالي الأسطر، والأسطر الفارغة، والأسطر الممتلئة، والفقرات، وإجمالي الحروف في نصوصك أو الأكواد البرمجية.",
    seoTitle: "عداد أسطر النصوص أونلاين - حساب عدد الأسطر والفقرات",
    metaDescription: "احسب عدد أسطر النصوص أو الأكواد أونلاين. احصل فوراً على إحصائيات الأسطر الفارغة وغير الفارغة والفقرات.",
    h1Heading: "عداد الأسطر والفقرات والحروف للنصوص",
    shortIntro: "حلل بنية نصوصك أو أكوادك البرمجية عبر إحصائيات دقيقة لعدد الأسطر والفواصل."
  },
  "text-to-binary": {
    name: "محول النصوص إلى نظام ثنائي (Binary)",
    description: "حوّل النصوص العادية إلى كود ثنائي من 8 بت (أصفار وآحاد) أو ترجم الأكواد الثنائية إلى نصوص وأحرف ASCII / UTF-8.",
    seoTitle: "تحويل النص إلى نظام ثنائي أونلاين - مترجم الكود الثنائي Binary",
    metaDescription: "حوّل النصوص إلى كود ثنائي (أصفار ووحدات) والرمز الثنائي إلى نصوص أونلاين. ترميز دقيق بمعيار ASCII 8 بت.",
    h1Heading: "مترجم النصوص إلى كود ثنائي والعكس",
    shortIntro: "شفر وفك تشفير الرسائل بين الأبجدية العادية وسلاسل الأرقام الثنائية المكونة من الصفر والواحد."
  },
  "vcard-qr-generator": {
    name: "منشئ رمز QR لبطاقات الاتصال (vCard)",
    description: "أنشئ رموز QR تحتوي على بيانات اتصالك (vCard / MeCard): الاسم، الهاتف، البريد، والعنوان ليحفظها الآخرون بمسحة واحدة.",
    seoTitle: "إنشاء رمز QR لبطاقة vCard أونلاين - بطاقة عمل رقمية",
    metaDescription: "أنشئ كود QR لبطاقة عمل vCard مجاناً. دع العملاء يمسحون الرمز لحفظ رقمك وبريدك في جهات اتصال هواتفهم فوراً.",
    h1Heading: "منشئ أكواد QR لبطاقات الأعمال الذكية (vCard)",
    shortIntro: "صمم بطاقة اتصال رقمية برمز QR تتيح لمعارفك حفظ رقمك وبريدك في هواتفهم بمسحة كاميرا واحدة."
  },
  "wifi-qr-generator": {
    name: "منشئ كود QR للاتصال بشبكة WiFi",
    description: "أنشئ رمز QR لشبكة الواي فاي: يمسح الضيوف الرمز بكاميرا هواتفهم للاتصال بالإنترنت فوراً دون الحاجة لكتابة كلمة السر.",
    seoTitle: "إنشاء كود QR لشبكة الواي فاي أونلاين - اتصال WiFi سريع",
    metaDescription: "أنشئ رمز QR لشبكة WiFi مجاناً. دع الضيوف والعملاء يتصلون بالإنترنت فوراً عبر مسح الرمز دون إدخال كلمة المرور.",
    h1Heading: "أداة إنشاء رمز QR للاتصال السريع بالواي فاي (WiFi)",
    shortIntro: "شارك شبكة الواي فاي الخاصة بك بإنشاء رمز QR يمسحه ضيوفك ليتصلوا بالإنترنت في ثوانٍ."
  },
  "xml-formatter": {
    name: "منسق وفاحص أكواد XML",
    description: "نسق ورتب المستندات غير المرتبة من XML بمسافات بادئة واضحة مع التحقق من سلامة وإغلاق الوسوم البرمجية.",
    seoTitle: "تنسيق كود XML أونلاين - ترتيب وفحص بنية XML",
    metaDescription: "نسق ملفات XML أونلاين. مسافات بادئة منتظمة، وفحص لإغلاق الوسوم لتعزيز وضوح وسهولة قراءة البيانات.",
    h1Heading: "منسق وفاحص صحة صياغة ملفات XML",
    shortIntro: "أعد تنظيم ملفات الـ XML غير المنسقة في تسلسل هرمي منظم يسهل فحص البيانات وتتبعها."
  },
  "yaml-formatter": {
    name: "منسق ومدقق صياغة YAML",
    description: "نسق واضبط المسافات البادئة وتأكد من صحة صياغة ملفات التكوين بصيغة YAML (Kubernetes, Docker Compose, CI/CD).",
    seoTitle: "تنسيق ملفات YAML أونلاين - فحص وتنسيق صياغة YAML",
    metaDescription: "نسق ودقق ملفات YAML أونلاين. صحح أخطاء المسافات البادئة في ملفات تكوين الخوادم والسحابة.",
    h1Heading: "أداة تنسيق وفحص صياغة ملفات YAML",
    shortIntro: "تأكد من صحة المسافات البادئة وقواعد الصياغة لملفات الـ YAML قبل النشر على الخوادم والحاويات."
  },
  "zalgo-generator": {
    name: "منشئ نصوص زالجو المشوهة (Zalgo Glitch)",
    description: "أنشئ نصوصاً ممسوخة ومليئة بالحركات العشوائية وتأثير الخلل البرمجي (Zalgo Text) مع إمكانية ضبط درجة التشويه.",
    seoTitle: "منشئ نصوص زالجو أونلاين - خطوط مشوهة وتأثير Glitch مرعب",
    metaDescription: "أنشئ نصوص زالجو المرعبة أونلاين. أضف حركات تشكيل فوضوية وتأثيرات غليتش لمنشورات الألعاب ومواقع التواصل.",
    h1Heading: "أداة إنشاء نصوص Zalgo المشوهة وتأثير Glitch",
    shortIntro: "حوّل الكلمات العادية إلى نصوص مشوهة وغامضة تتداخل فيها حركات يونيكود بتأثير بصري غير مألوف."
  }
};
