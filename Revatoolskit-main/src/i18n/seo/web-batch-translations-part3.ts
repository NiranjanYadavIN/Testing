import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// DUTCH (NL) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_NL: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "CSV naar JSON Converter",
    description: "Converteer CSV-bestanden en tabellen direct naar een schoon, gestructureerd JSON-formaat.",
    seoTitle: "CSV naar JSON Converter Online - Snel, Veilig & Gratis",
    metaDescription: "Zet door komma's of tabs gescheiden CSV-gegevens om in gestructureerde JSON voor webontwikkeling. 100% in uw browser.",
    h1Heading: "CSV naar JSON Converter Online",
    shortIntro: "Plak uw CSV-tekst of upload een bestand om direct schone JSON-objecten of -arrays te genereren.",
    features: ["Automatische detectie van kopteksten en scheidingstekens", "Uitvoer als object-array of 2D-matrix", "100% lokale verwerking in de browser", "JSON met één klik kopiëren of downloaden"],
    howToUseSteps: ["Plak uw CSV-tekst of upload een .csv-bestand", "Stel de gewenste verwerkingsopties in", "Bekijk direct het geformatteerde JSON-resultaat", "Kopieer de code of download het .json-bestand"]
  },
  "json-to-csv": {
    name: "JSON naar CSV Converter",
    description: "Converteer JSON-arrays en -objecten naar tabelvormige CSV-bestanden voor Excel en spreadsheets.",
    seoTitle: "JSON naar CSV Converter Online - Exporteer naar Excel & Spreadsheets",
    metaDescription: "Zet JSON-datastructuren eenvoudig om in handige CSV-tabellen voor Microsoft Excel en Google Spreadsheets. Veilig en snel.",
    h1Heading: "JSON naar CSV Converter Online",
    shortIntro: "Vorm complexe JSON-gegevens om tot overzichtelijke CSV-tabellen voor data-analyse en rapportages.",
    features: ["Automatisch afvlakken van geneste objecten", "Aanpasbare scheidingstekens (komma, puntkomma, tab)", "Geschikt voor grote datasets", "Directe download van CSV-bestand"],
    howToUseSteps: ["Plak uw JSON-code in de editor", "Pas de kolom- en scheidingsopties aan", "Controleer de gegenereerde tabelweergave", "Download uw CSV-bestand voor Excel"]
  },
  "csv-column-extractor": {
    name: "CSV Kolom Extractor",
    description: "Filter, extraheer en herorden specifieke kolommen uit CSV-bestanden met het grootste gemak.",
    seoTitle: "CSV Kolom Extractor Online - Filter & Herorden Tabelkolommen",
    metaDescription: "Kies en behoud alleen de benodigde kolommen uit grote CSV-bestanden zonder zware software te installeren.",
    h1Heading: "CSV Kolom Extractor",
    shortIntro: "Isoleer en download uitsluitend de gewenste gegevenskolommen uit elk CSV-bestand in slechts enkele klikken.",
    features: ["Visuele kolomselectie met selectievakjes", "Eenvoudig volgorde van kolommen aanpassen", "Directe tabelvoorbeeldweergave", "Snelle export naar een nieuw CSV-bestand"],
    howToUseSteps: ["Upload of plak uw volledige CSV-bestand", "Vink de kolommen aan die u wilt behouden", "Pas de volgorde aan indien gewenst", "Download het gefilterde CSV-bestand"]
  },
  "json-to-excel-converter": {
    name: "JSON naar Excel Converter",
    description: "Zet JSON-gegevens om in professioneel opgemaakte Excel-spreadsheets (.xlsx of .csv).",
    seoTitle: "JSON naar Excel Converter Online - Maak XLSX Spreadsheets",
    metaDescription: "Converteer API-antwoorden en JSON-arrays direct naar handige Excel-werkmappen. Veilig en lokaal verwerkt.",
    h1Heading: "JSON naar Excel Converter Online",
    shortIntro: "Exporteer JSON-collecties direct naar nette spreadsheets voor zakelijke berekeningen en dashboards.",
    features: ["Automatische kolomkoppen", "Volledig compatibel met Microsoft Excel en Google Spreadsheets", "Veilige verwerking op uw apparaat", "Ondersteuning voor hiërarchische structuren"],
    howToUseSteps: ["Plak uw JSON-data-array", "Controleer het tabelvoorbeeld", "Klik op 'Converteren naar Excel'", "Sla het gegenereerde werkblad op"]
  },
  "curl-to-fetch-converter": {
    name: "cURL naar Fetch Converter",
    description: "Zet terminal cURL-commando's om in moderne, schone JavaScript Fetch-code.",
    seoTitle: "cURL naar Fetch (JavaScript) Converter Online - Code Generator",
    metaDescription: "Vorm cURL-opdrachten direct om naar JavaScript fetch(), async/await of Axios-code. Onmisbaar voor frontend ontwikkelaars.",
    h1Heading: "cURL naar JavaScript Fetch Converter",
    shortIntro: "Plak elk willekeurig cURL-commando en ontvang direct het bijbehorende JavaScript fetch-codefragment voor uw applicatie.",
    features: ["Ondersteuning voor headers, cookies, POST/PUT en JSON-body", "Moderne syntaxis met async/await", "Optie voor Axios-codegeneratie", "Snel kopiëren naar klembord"],
    howToUseSteps: ["Kopieer het cURL-commando uit de terminal of DevTools", "Plak het in het invoerveld", "Bekijk de gegenereerde JavaScript Fetch-code", "Kopieer de code naar uw project"]
  },
  "color-contrast-checker": {
    name: "Kleurcontrast Checker",
    description: "Controleer de contrastverhouding tussen tekst en achtergrond volgens de WCAG 2.1 richtlijnen (AA / AAA).",
    seoTitle: "WCAG Kleurcontrast Checker Online - Toegankelijk Webdesign",
    metaDescription: "Test kleurcontrastverhoudingen voor digitale toegankelijkheid volgens WCAG AA en AAA standaarden voor inclusief webdesign.",
    h1Heading: "Kleurcontrast Checker (WCAG)",
    shortIntro: "Zorg ervoor dat uw webpagina's voor iedereen perfect leesbaar zijn door het kleurcontrast te toetsen aan de officiële WCAG-eisen.",
    features: ["Realtime berekening van de contrastverhouding (bijv. 4.5:1, 7:1)", "Duidelijke indicatoren voor AA- en AAA-naleving", "Kleurkiezer met ondersteuning voor HEX, RGB en HSL", "Voorbeeldweergave voor normale en grote tekst"],
    howToUseSteps: ["Selecteer de tekstkleur of voer de HEX-waarde in", "Kies de achtergrondkleur", "Bekijk de contrastratio en de WCAG-beoordeling", "Pas de tinten aan tot het gewenste toegankelijkheidsniveau is bereikt"]
  },
  "color-palette-generator": {
    name: "Kleurenpalet Generator",
    description: "Creëer harmonieuze kleurenschema's (complementair, analoog, triadisch) met HEX- en RGB-codes.",
    seoTitle: "Kleurenpalet Generator Online - Maak Harmonieuze Kleurschema's",
    metaDescription: "Genereer evenwichtige en professionele kleurenpaletten voor websites, apps en huisstijlen. Exporteer naar HEX, RGB en CSS.",
    h1Heading: "Kleurenpalet Generator",
    shortIntro: "Ontdek en ontwerp aantrekkelijke kleurencombinaties voor uw digitale ontwerpen op basis van beproefde kleurentheorieën.",
    features: ["Harmoniemodi: complementair, analoog, triadisch en monochroom", "Fijnafstelling van verzadiging en helderheid", "Exporteer naar CSS-variabelen en HEX-codes", "Vergrendel favoriete kleuren"],
    howToUseSteps: ["Kies een basiskleur of genereer een willekeurig palet", "Selecteer de gewenste kleurharmonie", "Pas de kleurtinten aan uw ontwerpstijl aan", "Kopieer de HEX-codes of CSS-variabelen"]
  },
  "opengraph-preview": {
    name: "Open Graph Voorbeeld",
    description: "Test en bekijk hoe uw weblinks worden weergegeven op Facebook, Twitter / X, LinkedIn en WhatsApp.",
    seoTitle: "Open Graph Voorbeeld & Social Card Debugger Online - SEO Tool",
    metaDescription: "Controleer hoe uw pagina's op sociale media verschijnen. Optimaliseer og:title, og:image en og:description voor maximale doorklikratio.",
    h1Heading: "Open Graph Voorbeeld & Debugger",
    shortIntro: "Optimaliseer de deelkaarten van uw website op sociale media door realistische voorvertoningen te inspecteren vóór publicatie.",
    features: ["Nauwkeurige voorbeelden voor Facebook, X/Twitter en LinkedIn", "Validatie van og:image afmetingen en verhoudingen", "Automatische detectie van ontbrekende meta-tags", "Kant-en-klare HTML meta-tags generator"],
    howToUseSteps: ["Voer de URL van uw pagina in of vul de gegevens handmatig in", "Bekijk de voorvertoning op elk sociaal platform", "Pas te lange titels of ongunstige afbeeldingen aan", "Kopieer de geoptimaliseerde meta-tags naar uw website"]
  }
};

// ==========================================
// POLISH (PL) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_PL: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "Konwerter CSV na JSON",
    description: "Błyskawicznie konwertuj pliki i tabele CSV na uporządkowany format JSON.",
    seoTitle: "Konwerter CSV na JSON Online - Szybki, Bezpieczny i Darmowy",
    metaDescription: "Przekształcaj dane CSV rozdzielane przecinkami lub tabulatorami w czysty kod JSON. 100% bezpieczne przetwarzanie w przeglądarce.",
    h1Heading: "Konwerter CSV na JSON Online",
    shortIntro: "Wklej dane CSV lub prześlij plik, aby natychmiast wygenerować sformatowaną tablicę lub obiekty JSON.",
    features: ["Automatyczne wykrywanie nagłówków i separatorów", "Format wyjściowy jako tablica obiektów lub macierz 2D", "W 100% lokalne przetwarzanie w przeglądarce", "Kopiowanie i pobieranie pliku JSON jednym kliknięciem"],
    howToUseSteps: ["Wklej tekst CSV lub załaduj plik .csv", "Dostosuj opcje parsowania (separator, typy danych)", "Sprawdź wygenerowany wynik JSON", "Skopiuj wynik lub pobierz plik .json"]
  },
  "json-to-csv": {
    name: "Konwerter JSON na CSV",
    description: "Konwertuj tablice i obiekty JSON na tabele CSV zgodne z programem Excel.",
    seoTitle: "Konwerter JSON na CSV Online - Eksportuj do Excela i Arkuszy",
    metaDescription: "Przekształcaj struktury JSON w czytelne tabele CSV gotowe do otwarcia w Microsoft Excel lub Arkuszach Google. Szybko i bezpiecznie.",
    h1Heading: "Konwerter JSON na CSV Online",
    shortIntro: "Zmień złożone dane JSON w przejrzyste tabele CSV ułatwiające analizę i raportowanie biznesowe.",
    features: ["Spłaszczanie zagnieżdżonych obiektów", "Konfigurowalne separatory (przecinek, średnik, tabulator)", "Obsługa dużych zbiorów danych", "Bezpośrednie pobieranie pliku CSV"],
    howToUseSteps: ["Wklej kod JSON do edytora", "Ustaw preferowane kolumny i separatory", "Sprawdź podgląd wygenerowanej tabeli", "Pobierz gotowy plik CSV dla Excela"]
  },
  "csv-column-extractor": {
    name: "Ekstraktor Kolumn CSV",
    description: "Filtruj, wyodrębniaj i zmieniaj kolejność określonych kolumn z plików CSV bez żadnego wysiłku.",
    seoTitle: "Ekstraktor Kolumn CSV Online - Filtruj i Reorganizuj Kolumny",
    metaDescription: "Wybieraj i zapisuj tylko potrzebne kolumny z dużych plików CSV bez konieczności instalowania oprogramowania.",
    h1Heading: "Ekstraktor Kolumn CSV",
    shortIntro: "Pobieraj wyłącznie interesujące Cię kolumny danych z dowolnego pliku CSV za pomocą kilku kliknięć.",
    features: ["Wizualny wybór kolumn za pomocą pól wyboru", "Wygodna zmiana kolejności kolumn", "Natychmiastowy podgląd wierszy", "Szybki eksport do nowego pliku CSV"],
    howToUseSteps: ["Prześlij lub wklej pełne dane CSV", "Zaznacz kolumny, które chcesz zachować", "Zmień kolejność kolumn w razie potrzeby", "Pobierz przefiltrowany plik CSV"]
  },
  "json-to-excel-converter": {
    name: "Konwerter JSON na Excel",
    description: "Konwertuj dane JSON na czytelne arkusze kalkulacyjne Excel (.xlsx lub .csv).",
    seoTitle: "Konwerter JSON na Excel Online - Twórz Arkusze XLSX",
    metaDescription: "Przekształcaj odpowiedzi API i zbiory JSON w sformatowane arkusze Excela. Prywatnie i bez wysyłania danych na serwery.",
    h1Heading: "Konwerter JSON na Excel Online",
    shortIntro: "Eksportuj dane JSON bezpośrednio do uporządkowanych arkuszy kalkulacyjnych gotowych do zestawień i analiz.",
    features: ["Automatyczne generowanie nagłówków kolumn", "Pełna zgodność z programami Excel i Google Sheets", "Bezpieczne przetwarzanie po stronie klienta", "Obsługa struktur hierarchicznych"],
    howToUseSteps: ["Wklej tablicę danych JSON", "Sprawdź podgląd tabelaryczny", "Kliknij 'Konwertuj na Excel'", "Zapisz wygenerowany skoroszyt na dysku"]
  },
  "curl-to-fetch-converter": {
    name: "Konwerter cURL na Fetch",
    description: "Konwertuj polecenia konsolowe cURL na nowoczesny i czytelny kod JavaScript Fetch.",
    seoTitle: "Konwerter cURL na Fetch (JavaScript) Online - Generator Kodu",
    metaDescription: "Przekształcaj polecenia cURL w kod JavaScript fetch(), async/await lub Axios w kilka sekund. Niezbędne narzędzie dla programistów.",
    h1Heading: "Konwerter cURL na JavaScript Fetch",
    shortIntro: "Wklej dowolne polecenie cURL i natychmiast uzyskaj gotowy kod JavaScript fetch do wklejenia w swoim projekcie.",
    features: ["Obsługa nagłówków, ciasteczek, metod POST/PUT i danych JSON", "Nowoczesna składnia z async/await", "Opcja generowania kodu Axios", "Szybkie kopiowanie do schowka"],
    howToUseSteps: ["Skopiuj polecenie cURL z terminala lub narzędzi deweloperskich", "Wklej je w polu wejściowym", "Przejrzyj wygenerowany kod Fetch", "Skopiuj fragment kodu do swojej aplikacji"]
  },
  "color-contrast-checker": {
    name: "Tester Kontrastu Kolorów",
    description: "Sprawdź współczynnik kontrastu tekstu i tła zgodnie z wytycznymi dostępności WCAG 2.1 (AA / AAA).",
    seoTitle: "Tester Kontrastu Kolorów WCAG Online - Dostępność Cyfrowa",
    metaDescription: "Testuj współczynnik kontrastu kolorów pod kątem standardów WCAG AA i AAA. Zadbaj o czytelność i dostępność swoich stron internetowych.",
    h1Heading: "Tester Kontrastu Kolorów (WCAG)",
    shortIntro: "Upewnij się, że Twoje projekty są czytelne dla wszystkich użytkowników, sprawdzając kontrast barw z oficjalnymi normami WCAG.",
    features: ["Obliczanie kontrastu w czasie rzeczywistym (np. 4.5:1, 7:1)", "Jasne wskaźniki spełnienia kryteriów AA i AAA", "Próbnik kolorów obsługujący formaty HEX, RGB i HSL", "Podgląd tekstu zwykłego i o powiększonym rozmiarze"],
    howToUseSteps: ["Wybierz kolor tekstu lub wpisz kod HEX", "Wybierz kolor tła", "Sprawdź współczynnik kontrastu i werdykt WCAG", "Dostosuj odcienie, aby osiągnąć pożądany poziom dostępności"]
  },
  "color-palette-generator": {
    name: "Generator Palet Kolorów",
    description: "Twórz harmonijne kompozycje kolorystyczne (dopełniające, analogiczne, triady) z kodami HEX i RGB.",
    seoTitle: "Generator Palet Kolorów Online - Twórz Harmonijne Zestawy Barw",
    metaDescription: "Generuj profesjonalne i zrównoważone palety barw dla stron www, aplikacji i identyfikacji wizualnej. Eksport do HEX, RGB i CSS.",
    h1Heading: "Generator Palet Kolorów",
    shortIntro: "Odkrywaj i projektuj atrakcyjne zestawy kolorystyczne dla swoich projektów cyfrowych w oparciu o reguły teorii barw.",
    features: ["Zasady harmonii: dopełniające, analogiczne, triada i monochromatyczne", "Precyzyjna regulacja jasności i nasycenia", "Eksport do zmiennych CSS i kodów HEX", "Blokowanie ulubionych odcieni"],
    howToUseSteps: ["Wybierz kolor bazowy lub wygeneruj losową paletę", "Wybierz pożądany schemat harmonii", "Dopracuj barwy pod kątem nastroju projektu", "Skopiuj kody HEX lub zmienne CSS"]
  },
  "opengraph-preview": {
    name: "Podgląd Open Graph",
    description: "Przetestuj i zobacz, jak Twoje linki będą prezentować się na Facebooku, Twitterze / X, LinkedIn i WhatsAppie.",
    seoTitle: "Podgląd Open Graph i Debuger Kart Społecznościowych Online - Narzędzie SEO",
    metaDescription: "Sprawdź wygląd linków udostępnianych w mediach społecznościowych. Optymalizuj tagi og:title, og:image i og:description.",
    h1Heading: "Podgląd i Debuger Open Graph",
    shortIntro: "Zwiększ klikalność swoich wpisów w social media, testując wygląd kart udostępniania przed opublikowaniem treści.",
    features: ["Precyzyjne podglądy dla Facebooka, X/Twittera i LinkedIn", "Weryfikacja wymiarów i proporcji grafiki og:image", "Wykrywanie brakujących metatagów", "Generator gotowych tagów HTML do wdrożenia"],
    howToUseSteps: ["Wpisz adres URL strony lub uzupełnij pola ręcznie", "Sprawdź prezentację linku na różnych portalach", "Skoryguj zbyt długie tytuły lub niedopasowane grafiki", "Wklej zoptymalizowane metatagi do kodu witryny"]
  }
};

// ==========================================
// TURKISH (TR) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_TR: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "CSV - JSON Dönüştürücü",
    description: "CSV dosyalarını ve tablolarını anında düzenli ve yapılandırılmış JSON formatına dönüştürün.",
    seoTitle: "Online CSV - JSON Dönüştürücü - Hızlı, Güvenli ve Ücretsiz",
    metaDescription: "Virgülle veya sekmeyle ayrılmış CSV verilerini tarayıcınızda doğrudan JSON nesnelerine dönüştürün. %100 yerel ve gizli.",
    h1Heading: "Online CSV - JSON Dönüştürücü",
    shortIntro: "CSV verinizi yapıştırın veya dosya yükleyerek saniyeler içinde temiz JSON dizileri ve nesneleri elde edin.",
    features: ["Başlık satırı ve ayırıcıları otomatik algılama", "Nesne dizisi veya 2B matris çıktı seçenekleri", "Tarayıcınızda %100 yerel veri işleme", "Tek tıkla JSON kopyalama veya indirme"],
    howToUseSteps: ["CSV metnini yapıştırın veya .csv dosyasını yükleyin", "Ayrıştırma seçeneklerini belirleyin (ayırıcı, veri türü)", "Biçimlendirilmiş JSON çıktısını anında inceleyin", "Sonucu kopyalayın veya .json dosyası olarak indirin"]
  },
  "json-to-csv": {
    name: "JSON - CSV Dönüştürücü",
    description: "JSON dizilerini ve nesnelerini Excel ve elektronik tablolara uygun CSV dosyalarına dönüştürün.",
    seoTitle: "Online JSON - CSV Dönüştürücü - Excel ve Tablolara Aktarın",
    metaDescription: "JSON verilerini Microsoft Excel veya Google E-Tablolar ile açabileceğiniz standart CSV tablolarına kolayca çevirin.",
    h1Heading: "Online JSON - CSV Dönüştürücü",
    shortIntro: "Karmaşık JSON veri yapılarını veri analizi ve raporlama için standart CSV tablolarına dönüştürün.",
    features: ["İç içe nesneleri otomatik düzleştirme", "Özelleştirilebilir ayırıcılar (virgül, noktalı virgül, tab)", "Büyük veri kümelerini sorunsuz işleme", "Doğrudan CSV dosyası indirme"],
    howToUseSteps: ["JSON kodunuzu düzenleyiciye yapıştırın", "Sütun ve ayırıcı tercihlerini ayarlayın", "Oluşturulan tablo önizlemesini kontrol edin", "Excel için hazır CSV dosyanızı indirin"]
  },
  "csv-column-extractor": {
    name: "CSV Sütun Çıkarıcı",
    description: "CSV dosyalarınızdaki belirli sütunları zahmetsizce filtreleyin, ayıklayın ve yeniden sıralayın.",
    seoTitle: "Online CSV Sütun Çıkarıcı - Tablo Sütunlarını Filtreleyin",
    metaDescription: "Büyük CSV tablolarından yalnızca ihtiyacınız olan sütunları kolayca seçip ayıklayın. Hızlı ve güvenli.",
    h1Heading: "CSV Sütun Çıkarıcı",
    shortIntro: "Herhangi bir CSV dosyasından yalnızca ilgilendiğiniz veri sütunlarını birkaç tıklamayla ayıklayın ve indirin.",
    features: ["Onay kutuları ile görsel sütun seçimi", "Sütunların sırasını kolayca değiştirme", "Anlık satır önizlemesi", "Temiz yeni CSV dosyasına hızlı dışa aktarma"],
    howToUseSteps: ["CSV dosyanızı yükleyin veya yapıştırın", "Saklamak istediğiniz sütunları işaretleyin", "Gerekirse sütun sıralamasını düzenleyin", "Filtrelenmiş yeni CSV dosyasını indirin"]
  },
  "json-to-excel-converter": {
    name: "JSON - Excel Dönüştürücü",
    description: "JSON verilerini profesyonel formatta Excel çalışma sayfalarına (.xlsx veya .csv) dönüştürün.",
    seoTitle: "Online JSON - Excel Dönüştürücü - XLSX Çalışma Sayfaları Oluşturun",
    metaDescription: "API yanıtlarını ve JSON dizilerini doğrudan Excel tablolarına çevirin. Sunucuya veri göndermeden güvenli işlem.",
    h1Heading: "Online JSON - Excel Dönüştürücü",
    shortIntro: "JSON verilerini raporlama ve kurumsal hesaplamalar için düzenli Excel tabloları halinde dışa aktarın.",
    features: ["Otomatik sütun başlığı oluşturma", "Microsoft Excel ve Google E-Tablolar ile tam uyumluluk", "Cihazınızda güvenli istemci taraflı işlem", "Hiyerarşik yapı desteği"],
    howToUseSteps: ["JSON veri dizinizi yapıştırın", "Tablo önizlemesini inceleyin", "'Excel'e Dönüştür' butonuna tıklayın", "Oluşturulan çalışma kitabını bilgisayarınıza kaydedin"]
  },
  "curl-to-fetch-converter": {
    name: "cURL - Fetch Dönüştürücü",
    description: "Terminal cURL komutlarını modern ve temiz JavaScript Fetch koduna dönüştürün.",
    seoTitle: "cURL - Fetch (JavaScript) Dönüştürücü Online - Kod Üretici",
    metaDescription: "cURL isteklerini anında JavaScript fetch(), async/await veya Axios koduna çevirin. Web geliştiricileri için pratik araç.",
    h1Heading: "cURL - JavaScript Fetch Dönüştürücü",
    shortIntro: "Herhangi bir cURL komutunu yapıştırın ve projenize ekleyebileceğiniz hazır JavaScript fetch kodunu anında alın.",
    features: ["Başlıklar, çerezler, POST/PUT metodları ve JSON gövde desteği", "async/await ile modern sözdizimi", "Axios kodu üretebilme seçeneği", "Tek tıkla panoya kopyalama"],
    howToUseSteps: ["cURL komutunu terminalden veya DevTools'tan kopyalayın", "Giriş alanına yapıştırın", "Oluşturulan JavaScript Fetch kodunu inceleyin", "Kod parçacığını projenize yapıştırın"]
  },
  "color-contrast-checker": {
    name: "Renk Kontrastı Kontrolü",
    description: "Metin ve arka plan arasındaki renk kontrast oranını WCAG 2.1 (AA / AAA) erişilebilirlik standartlarına göre test edin.",
    seoTitle: "WCAG Renk Kontrastı Kontrol Aracı - Web Erişilebilirliği",
    metaDescription: "Metin ve arka plan renk kontrastını hesaplayarak WCAG AA ve AAA standartlarına uygunluğu kontrol edin. Erişilebilir UI tasarımları yapın.",
    h1Heading: "Renk Kontrastı Kontrol Aracı (WCAG)",
    shortIntro: "Resmi WCAG standartlarına göre kontrast oranını test ederek arayüzlerinizin herkes için kolay okunabilir olmasını sağlayın.",
    features: ["Gerçek zamanlı kontrast oranı hesaplama (örn. 4.5:1, 7:1)", "AA ve AAA standartları için net başarı göstergeleri", "HEX, RGB ve HSL renk seçici desteği", "Normal ve büyük metin boyutu önizlemeleri"],
    howToUseSteps: ["Metin rengini seçin veya HEX kodunu yazın", "Arka plan rengini belirleyin", "Kontrast oranını ve WCAG uygunluk durumunu görün", "İstenen erişilebilirlik seviyesine ulaşana kadar renkleri ayarlayın"]
  },
  "color-palette-generator": {
    name: "Renk Paleti Oluşturucu",
    description: "HEX ve RGB kodlarıyla dengeli ve uyumlu renk kombinasyonları (tamamlayıcı, benzer, üçlü) oluşturun.",
    seoTitle: "Online Renk Paleti Oluşturucu - Uyumlu Renk Şemaları Tasarlayın",
    metaDescription: "Web siteleri, uygulamalar ve kurumsal kimlikler için profesyonel renk paletleri üretin. HEX, RGB ve CSS olarak dışa aktarın.",
    h1Heading: "Renk Paleti Oluşturucu",
    shortIntro: "Renk teorisi kurallarına dayalı olarak dijital projeleriniz için etkileyici ve uyumlu renk kombinasyonları keşfedin.",
    features: ["Uyum modları: tamamlayıcı, benzer, üçlü ve monokrom", "Parlaklık ve doygunluk hassas ayarları", "CSS değişkenleri ve HEX kodları olarak kopyalama", "Beğenilen renkleri kilitleme özelliği"],
    howToUseSteps: ["Bir ana renk seçin veya rastgele bir palet oluşturun", "İstediğiniz renk uyumu kuralını seçin", "Tonları projenizin tarzına göre özelleştirin", "HEX kodlarını veya CSS değişkenlerini kopyalayın"]
  },
  "opengraph-preview": {
    name: "Open Graph Önizleme",
    description: "Bağlantılarınızın Facebook, Twitter / X, LinkedIn ve WhatsApp'ta nasıl görüneceğini test edin ve görüntüleyin.",
    seoTitle: "Open Graph Önizleme ve Sosyal Kart Hata Ayıklayıcı - SEO Aracı",
    metaDescription: "Web sayfalarınızın sosyal medya paylaşımlarındaki görünümünü kontrol edin. og:title, og:image ve og:description etiketlerini optimize edin.",
    h1Heading: "Open Graph Önizleme ve Hata Ayıklayıcı",
    shortIntro: "Sosyal medya paylaşım kartlarını önceden test ederek içeriğinizin sosyal ağlardaki tıklama oranını artırın.",
    features: ["Facebook, X/Twitter ve LinkedIn için birebir önizleme", "og:image boyut ve oran doğrulaması", "Eksik meta etiketlerini tespit etme", "Doğrudan kullanıma hazır HTML meta etiket üretici"],
    howToUseSteps: ["Sayfa URL'sini girin veya alanları manuel doldurun", "Sosyal platformlardaki kart görünümünü inceleyin", "Başlık veya görsel hatalarını düzeltin", "Optimize edilen meta etiketleri web sitenize ekleyin"]
  }
};

// ==========================================
// VIETNAMESE (VI) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_VI: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "Chuyển Đổi CSV Sang JSON",
    description: "Chuyển đổi các tệp và bảng dữ liệu CSV sang định dạng JSON có cấu trúc sạch sẽ ngay lập tức.",
    seoTitle: "Chuyển Đổi CSV Sang JSON Trực Tuyến - Nhanh Chóng & Miễn Phí",
    metaDescription: "Chuyển đổi dữ liệu CSV phân tách bằng dấu phẩy hoặc tab thành JSON chuẩn cho ứng dụng và API. Xử lý an toàn 100% trên trình duyệt.",
    h1Heading: "Chuyển Đổi CSV Sang JSON Trực Tuyến",
    shortIntro: "Dán dữ liệu CSV hoặc tải tệp lên để chuyển đổi thành các mảng hoặc đối tượng JSON chỉ trong vài giây.",
    features: ["Tự động phát hiện hàng tiêu đề và dấu phân cách", "Xuất dưới dạng mảng đối tượng hoặc ma trận 2D", "Xử lý an toàn hoàn toàn cục bộ trên trình duyệt", "Sao chép hoặc tải tệp JSON chỉ với một cú nhấp"],
    howToUseSteps: ["Dán văn bản CSV hoặc tải lên tệp .csv", "Tùy chỉnh các thiết lập phân tích (dấu phân cách, kiểu dữ liệu)", "Xem trước kết quả JSON đã định dạng", "Sao chép mã hoặc tải xuống tệp .json"]
  },
  "json-to-csv": {
    name: "Chuyển Đổi JSON Sang CSV",
    description: "Chuyển đổi mảng và đối tượng JSON thành các tệp bảng CSV tương thích với Excel và bảng tính.",
    seoTitle: "Chuyển Đổi JSON Sang CSV Trực Tuyến - Xuất Ra Excel & Bảng Tính",
    metaDescription: "Dễ dàng chuyển đổi cấu trúc dữ liệu JSON thành bảng CSV chuẩn để mở trong Microsoft Excel hoặc Google Sheets.",
    h1Heading: "Chuyển Đổi JSON Sang CSV Trực Tuyến",
    shortIntro: "Biến đổi dữ liệu JSON phức tạp thành các tệp CSV chuẩn phục vụ cho việc phân tích dữ liệu và báo cáo.",
    features: ["Tự động làm phẳng các đối tượng lồng nhau", "Tùy chỉnh dấu phân cách (dấu phẩy, chấm phẩy, tab)", "Xử lý mượt mà các tập dữ liệu lớn", "Tải xuống trực tiếp tệp CSV"],
    howToUseSteps: ["Dán mã JSON vào trình soạn thảo", "Chọn tùy chọn cột và dấu phân tách mong muốn", "Kiểm tra bảng kết quả trực quan theo thời gian thực", "Tải xuống tệp CSV sẵn sàng cho Excel"]
  },
  "csv-column-extractor": {
    name: "Trích Xuất Cột CSV",
    description: "Lọc, trích xuất và sắp xếp lại các cột mong muốn từ tệp CSV một cách dễ dàng.",
    seoTitle: "Trích Xuất Cột CSV Trực Tuyến - Lọc & Sắp Xếp Lại Cột Dữ Liệu",
    metaDescription: "Chọn và giữ lại các cột dữ liệu cần thiết từ tệp CSV lớn mà không cần cài đặt phần mềm phức tạp.",
    h1Heading: "Công Cụ Trích Xuất Cột CSV",
    shortIntro: "Tách và tải xuống chỉ những cột dữ liệu bạn quan tâm từ bất kỳ tệp CSV nào chỉ với vài thao tác đơn giản.",
    features: ["Chọn cột trực quan bằng các hộp kiểm (checkbox)", "Dễ dàng thay đổi thứ tự các cột", "Xem trước các hàng dữ liệu tức thì", "Xuất nhanh ra tệp CSV mới sạch sẽ"],
    howToUseSteps: ["Tải lên hoặc dán toàn bộ dữ liệu CSV", "Tích chọn các cột bạn muốn giữ lại", "Sắp xếp lại thứ tự cột nếu cần thiết", "Tải xuống tệp CSV đã lọc"]
  },
  "json-to-excel-converter": {
    name: "Chuyển Đổi JSON Sang Excel",
    description: "Chuyển đổi dữ liệu JSON thành bảng tính Excel (.xlsx hoặc .csv) với định dạng rõ ràng.",
    seoTitle: "Chuyển Đổi JSON Sang Excel Trực Tuyến - Tạo Bảng Tính XLSX",
    metaDescription: "Chuyển phản hồi API và danh sách JSON thành tệp bảng tính Excel chuyên nghiệp ngay trên trình duyệt mà không cần tải lên máy chủ.",
    h1Heading: "Chuyển Đổi JSON Sang Excel Trực Tuyến",
    shortIntro: "Xuất dữ liệu JSON trực tiếp sang bảng tính Excel định dạng đẹp mắt phục vụ cho báo cáo và thống kê.",
    features: ["Tự động tạo tiêu đề cho từng cột", "Tương thích hoàn toàn với Microsoft Excel và Google Sheets", "Bảo mật dữ liệu tuyệt đối trên thiết bị của bạn", "Hỗ trợ cấu trúc dữ liệu nhiều tầng"],
    howToUseSteps: ["Dán mảng dữ liệu JSON của bạn", "Kiểm tra bảng xem trước dữ liệu", "Nhấp vào nút 'Chuyển sang Excel'", "Lưu tệp bảng tính về máy tính của bạn"]
  },
  "curl-to-fetch-converter": {
    name: "Chuyển Đổi cURL Sang Fetch",
    description: "Chuyển đổi các lệnh cURL dòng lệnh thành mã JavaScript Fetch hiện đại và ngắn gọn.",
    seoTitle: "Chuyển Đổi cURL Sang Fetch (JavaScript) Trực Tuyến - Trình Tạo Mã API",
    metaDescription: "Biến đổi lệnh cURL thành mã JavaScript fetch(), async/await hoặc Axios ngay lập tức. Công cụ tiện ích cho lập trình viên web.",
    h1Heading: "Chuyển Đổi cURL Sang JavaScript Fetch",
    shortIntro: "Dán bất kỳ lệnh cURL nào và nhận ngay đoạn mã JavaScript fetch chuẩn để sử dụng trực tiếp trong ứng dụng của bạn.",
    features: ["Hỗ trợ headers, cookies, các phương thức POST/PUT và JSON payload", "Cú pháp hiện đại sử dụng async/await", "Tùy chọn xuất mã Axios", "Sao chép nhanh vào clipboard"],
    howToUseSteps: ["Sao chép lệnh cURL từ terminal hoặc DevTools", "Dán vào ô nhập liệu", "Xem mã JavaScript Fetch được tạo tức thì", "Sao chép đoạn mã vào dự án của bạn"]
  },
  "color-contrast-checker": {
    name: "Kiểm Tra Độ Tương Phản Màu",
    description: "Đánh giá tỷ lệ tương phản giữa chữ và nền theo tiêu chuẩn trợ năng WCAG 2.1 (AA / AAA).",
    seoTitle: "Kiểm Tra Tương Phản Màu WCAG Trực Tuyến - Thiết Kế Web Chuẩn Trợ Năng",
    metaDescription: "Tính toán tỷ lệ tương phản màu sắc và kiểm tra độ tuân thủ tiêu chuẩn WCAG AA và AAA giúp trang web dễ đọc với mọi người dùng.",
    h1Heading: "Kiểm Tra Độ Tương Phản Màu (WCAG)",
    shortIntro: "Đảm bảo giao diện trang web của bạn dễ đọc và thân thiện với tất cả người dùng bằng cách đo độ tương phản màu sắc theo chuẩn WCAG.",
    features: ["Tính toán tỷ lệ tương phản theo thời gian thực (ví dụ: 4.5:1, 7:1)", "Chỉ báo đạt tiêu chuẩn WCAG AA và AAA rõ ràng", "Bảng chọn màu hỗ trợ mã HEX, RGB và HSL", "Xem trước hiển thị với cỡ chữ thường và chữ lớn"],
    howToUseSteps: ["Chọn màu chữ hoặc nhập mã màu HEX", "Chọn màu nền", "Xem tỷ lệ tương phản và kết quả đánh giá tiêu chuẩn", "Điều chỉnh các sắc độ màu cho đến khi đạt mức mong muốn"]
  },
  "color-palette-generator": {
    name: "Tạo Bảng Màu Tự Động",
    description: "Tạo các bảng phối màu hài hòa (tương phản, tương đồng, tam giác màu) với mã màu HEX và RGB.",
    seoTitle: "Tạo Bảng Màu Trực Tuyến - Phối Màu Chuyên Nghiệp Cho Thiết Kế",
    metaDescription: "Tạo các bảng màu cân bằng và ấn tượng cho thiết kế giao diện, website và thương hiệu. Xuất mã màu HEX, RGB và biến CSS.",
    h1Heading: "Công Cụ Tạo Bảng Màu",
    shortIntro: "Khám phá và sáng tạo các bộ phối màu chuyên nghiệp cho dự án kỹ thuật số dựa trên các nguyên tắc phối màu thị giác.",
    features: ["Các chế độ phối màu: tương phản, tương đồng, tam giác và đơn sắc", "Tinh chỉnh độ sáng và độ bão hòa màu sắc", "Xuất ra biến CSS và mã HEX dễ dàng", "Khóa màu yêu thích khi tạo ngẫu nhiên"],
    howToUseSteps: ["Chọn màu chủ đạo hoặc tạo ngẫu nhiên một bảng màu", "Chọn quy tắc phối màu bạn muốn áp dụng", "Tinh chỉnh sắc độ cho phù hợp với phong cách dự án", "Sao chép mã HEX hoặc các biến CSS"]
  },
  "opengraph-preview": {
    name: "Xem Trước Open Graph",
    description: "Kiểm tra và mô phỏng cách đường link của bạn hiển thị trên Facebook, Twitter / X, LinkedIn và WhatsApp.",
    seoTitle: "Xem Trước Open Graph & Gỡ Lỗi Thẻ Mạng Xã Hội Trực Tuyến - SEO Tool",
    metaDescription: "Kiểm tra hình ảnh và nội dung khi chia sẻ liên kết trên mạng xã hội. Tối ưu hóa các thẻ og:title, og:image và og:description.",
    h1Heading: "Xem Trước & Gỡ Lỗi Thẻ Open Graph",
    shortIntro: "Tối ưu hóa khả năng thu hút lượt nhấp từ mạng xã hội bằng cách kiểm tra trước thẻ hiển thị liên kết trước khi đăng tải.",
    features: ["Mô phỏng chính xác giao diện trên Facebook, X/Twitter và LinkedIn", "Kiểm tra kích thước và tỷ lệ khung hình của og:image", "Phát hiện các thẻ meta còn thiếu", "Tạo sẵn các thẻ HTML meta chuẩn để sao chép"],
    howToUseSteps: ["Nhập URL của trang web hoặc điền thông tin thủ công", "Xem trước giao diện thẻ chia sẻ trên từng mạng xã hội", "Chỉnh sửa tiêu đề hoặc hình ảnh nếu bị cắt bớt", "Sao chép các thẻ meta đã hoàn thiện vào mã nguồn website"]
  }
};

// ==========================================
// KOREAN (KO) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_KO: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "CSV JSON 변환기",
    description: "CSV 파일 및 표 데이터를 깔끔하고 구조화된 JSON 형식으로 즉시 변환합니다.",
    seoTitle: "무료 온라인 CSV JSON 변환기 - 빠르고 안전한 데이터 변환",
    metaDescription: "쉼표나 탭으로 구분된 CSV 데이터를 웹 개발 및 API에 적합한 JSON 배열/객체로 즉시 변환합니다. 브라우저 내 100% 로컬 처리.",
    h1Heading: "CSV JSON 변환기 온라인",
    shortIntro: "CSV 텍스트를 붙여넣거나 파일을 업로드하여 즉시 구조화된 JSON 데이터로 변환하세요.",
    features: ["헤더 행 및 구분자 자동 감지", "객체 배열 또는 2D 매트릭스 출력 지원", "브라우저 내 100% 안전한 로컬 처리", "원클릭 JSON 복사 및 다운로드"],
    howToUseSteps: ["CSV 텍스트를 붙여넣거나 .csv 파일 업로드", "파싱 옵션 설정 (구분 기호, 데이터 타입)", "실시간 변환된 JSON 결과 확인", "결과 복사 또는 .json 파일로 저장"]
  },
  "json-to-csv": {
    name: "JSON CSV 변환기",
    description: "JSON 배열 및 객체를 엑셀과 호환되는 표 형식의 CSV 파일로 변환합니다.",
    seoTitle: "온라인 JSON CSV 변환기 - 엑셀 및 스프레드시트 내보내기",
    metaDescription: "JSON 데이터 구조를 Microsoft Excel 또는 Google 스프레드시트에서 열 수 있는 표준 CSV 파일로 손쉽게 변환하세요.",
    h1Heading: "JSON CSV 변환기 온라인",
    shortIntro: "복잡한 JSON 데이터를 표 형태의 표준 CSV 파일로 변환하여 데이터 분석 및 보고서 작성을 간편하게 수행하세요.",
    features: ["중첩된 객체 자동 평탄화(Flattening)", "구분자 설정 지원 (쉼표, 세미콜론, 탭)", "대용량 데이터셋 처리 지원", "CSV 파일 즉시 다운로드"],
    howToUseSteps: ["에디터에 JSON 코드를 붙여넣기", "열 및 구분자 옵션 설정", "실시간으로 생성된 표 미리보기 확인", "엑셀용 CSV 파일 다운로드"]
  },
  "csv-column-extractor": {
    name: "CSV 열 추출기",
    description: "CSV 파일에서 필요한 열만 손쉽게 선택, 추출 및 재정렬합니다.",
    seoTitle: "온라인 CSV 열 추출기 - 테이블 열 필터링 및 재정렬",
    metaDescription: "무거운 프로그램 없이 대용량 CSV 파일에서 원하는 열만 체크박스로 간편하게 선택하여 추출하세요.",
    h1Heading: "CSV 열 추출기",
    shortIntro: "어떤 CSV 파일에서든 필요한 데이터 열만 선택하여 몇 번의 클릭으로 깔끔하게 다운로드하세요.",
    features: ["체크박스를 통한 직관적인 열 선택", "열 순서 재정렬 기능", "실시간 행 미리보기", "새로운 CSV 파일로 빠른 내보내기"],
    howToUseSteps: ["CSV 파일 업로드 또는 데이터 붙여넣기", "유지할 열 체크 선택", "필요한 경우 열 순서 변경", "필터링된 CSV 파일 다운로드"]
  },
  "json-to-excel-converter": {
    name: "JSON 엑셀 변환기",
    description: "JSON 데이터를 정돈된 서식의 Excel 스프레드시트(.xlsx 또는 .csv)로 변환합니다.",
    seoTitle: "온라인 JSON 엑셀 변환기 - XLSX 스프레드시트 생성",
    metaDescription: "API 응답 및 JSON 배열을 보고서용 엑셀 파일로 즉시 변환하세요. 서버 전송 없는 안전한 브라우저 변환.",
    h1Heading: "JSON 엑셀 변환기 온라인",
    shortIntro: "JSON 데이터 컬렉션을 업무 보고 및 분석에 바로 활용할 수 있는 깔끔한 엑셀 파일로 내보내세요.",
    features: ["자동 열 헤더 생성", "Microsoft Excel 및 Google Sheets 완벽 호환", "클라이언트 기반의 안전한 데이터 처리", "계층형 데이터 구조 지원"],
    howToUseSteps: ["JSON 데이터 배열 붙여넣기", "표 형식 미리보기 확인", "'Excel로 변환' 버튼 클릭", "생성된 엑셀 통합 문서 저장"]
  },
  "curl-to-fetch-converter": {
    name: "cURL Fetch 변환기",
    description: "터미널 cURL 명령어를 현대적이고 깔끔한 JavaScript Fetch 코드로 변환합니다.",
    seoTitle: "cURL JavaScript Fetch 변환기 - API 코드 생성기",
    metaDescription: "cURL 명령어를 JavaScript fetch(), async/await 또는 Axios 코드로 즉시 변환합니다. 프론트엔드 개발자 필수 도구.",
    h1Heading: "cURL - JavaScript Fetch 변환기",
    shortIntro: "복잡한 cURL 명령어를 붙여넣기만 하면 웹 프로젝트에 바로 사용할 수 있는 JavaScript fetch 코드를 생성합니다.",
    features: ["헤더, 쿠키, POST/PUT 메서드 및 JSON 본문 완벽 지원", "async/await 기반의 최신 문법", "Axios 코드 생성 옵션 제공", "원클릭 클립보드 복사"],
    howToUseSteps: ["터미널 또는 DevTools에서 cURL 명령어 복사", "입력창에 명령어 붙여넣기", "생성된 JavaScript Fetch 코드 확인", "프로젝트에 코드 스니펫 복사하여 적용"]
  },
  "color-contrast-checker": {
    name: "색상 대비 검사기",
    description: "WCAG 2.1(AA / AAA) 웹 접근성 기준에 따라 텍스트와 배경 간의 명도 대비율을 측정합니다.",
    seoTitle: "WCAG 색상 대비 검사기 온라인 - 웹 접근성 컬러 검증",
    metaDescription: "텍스트와 배경색의 명도 대비율을 계산하여 웹 접근성 표준 WCAG AA 및 AAA 적합 여부를 확인하세요.",
    h1Heading: "색상 대비 검사기 (WCAG)",
    shortIntro: "공식 WCAG 접근성 가이드라인을 바탕으로 모든 사용자가 읽기 쉬운 명확한 색상 대비를 유지할 수 있도록 검사합니다.",
    features: ["실시간 명도 대비율 계산 (예: 4.5:1, 7:1)", "AA 및 AAA 기준 통과 여부 명확한 표시", "HEX, RGB, HSL 지원 컬러 피커", "일반 텍스트 및 대형 텍스트 미리보기"],
    howToUseSteps: ["텍스트 색상 선택 또는 HEX 코드 입력", "배경 색상 선택", "명도 대비율 및 WCAG 적합 판정 확인", "원하는 접근성 수준에 도달할 때까지 색상 미세 조정"]
  },
  "color-palette-generator": {
    name: "색상 팔레트 생성기",
    description: "색채 이론에 기반하여 조화로운 색상 조합(보색, 유사색, 3색 조화)과 HEX/RGB 코드를 생성합니다.",
    seoTitle: "온라인 색상 팔레트 생성기 - 조화로운 컬러 스킴 제작",
    metaDescription: "웹사이트, UI 디자인 및 브랜딩을 위한 아름답고 균형 잡힌 컬러 팔레트를 생성하세요. HEX, RGB 및 CSS 변수 지원.",
    h1Heading: "색상 팔레트 생성기",
    shortIntro: "색채 조화의 법칙을 활용하여 디지털 디자인 프로젝트에 어울리는 프로페셔널한 색상 배색을 찾아보세요.",
    features: ["조화 모드: 보색, 유사색, 3색 조화(Triadic), 단색(Monochrome)", "밝기 및 채도 정밀 조절", "CSS 변수 및 HEX 코드 출력", "마음에 드는 색상 고정(Lock) 기능"],
    howToUseSteps: ["기본 색상 선택 또는 무작위 팔레트 생성", "원하는 색상 조화 규칙 선택", "디자인 스타일에 맞춰 색조 미세 조정", "HEX 코드 또는 CSS 변수 복사"]
  },
  "opengraph-preview": {
    name: "Open Graph 미리보기",
    description: "소셜 미디어(Facebook, Twitter / X, LinkedIn, WhatsApp)에 링크 공유 시 표시되는 카드를 시뮬레이션합니다.",
    seoTitle: "Open Graph 미리보기 및 소셜 카드 디버거 - SEO 도구",
    metaDescription: "웹페이지가 소셜 미디어에서 어떻게 공유되는지 확인하세요. og:title, og:image, og:description 태그를 실시간으로 최적화합니다.",
    h1Heading: "Open Graph 미리보기 & 디버거",
    shortIntro: "콘텐츠 배포 전 소셜 공유 카드의 실제 표시 형태를 미리 확인하여 소셜 미디어 클릭률을 극대화하세요.",
    features: ["Facebook, X/Twitter, LinkedIn 전용 카드 미리보기", "og:image 이미지 크기 및 비율 검증", "누락된 메타 태그 자동 감지", "바로 적용 가능한 HTML 메타 태그 생성"],
    howToUseSteps: ["페이지 URL 입력 또는 수동으로 메타데이터 입력", "각 소셜 플랫폼별 카드 미리보기 확인", "잘려 보이는 텍스트나 부적절한 이미지 조정", "최적화된 메타 태그를 웹사이트에 복사하여 적용"]
  }
};

// ==========================================
// ARABIC (AR) - BATCH 7.3: WEB & DATA UTILITIES
// ==========================================
export const WEB_TOOLS_7_3_AR: Record<string, Partial<LocalizedToolMeta>> = {
  "csv-to-json": {
    name: "محول CSV إلى JSON",
    description: "حوّل ملفات وجداول CSV إلى تنسيق JSON منظم ونظيف على الفور وبأمان كامل.",
    seoTitle: "محول CSV إلى JSON مجاناً أونلاين - سريع وآمن 100%",
    metaDescription: "حوّل بيانات CSV المفصولة بفواصل أو مسافات إلى مصفوفات وكائنات JSON جاهزة للاستخدام في تطبيقاتك. معالجة محلية بالكامل في متصفحك.",
    h1Heading: "محول CSV إلى JSON أونلاين",
    shortIntro: "الصق نص CSV أو ارفع ملفك لتحويله فوراً إلى بيانات JSON منسقة ومنظمة وجاهزة للبرمجة.",
    features: ["كشف تلقائي لصف العناوين والفواصل", "تصدير بصيغة مصفوفة كائنات أو مصفوفة ثنائية الأبعاد", "معالجة محلية 100% داخل المتصفح", "نسخ أو تنزيل ملف JSON بنقرة واحدة"],
    howToUseSteps: ["الصق نص CSV أو ارفع ملف .csv", "اضبط خيارات التحليل (الفاصل، أنواع البيانات)", "شاهد نتيجة JSON المنسقة في الحال", "انسخ النتيجة أو حمّل ملف .json"]
  },
  "json-to-csv": {
    name: "محول JSON إلى CSV",
    description: "حوّل مصفوفات وكائنات JSON إلى جداول CSV متوافقة تماماً مع برنامج Excel وجداول البيانات.",
    seoTitle: "محول JSON إلى CSV أونلاين - تصدير إلى Excel وجداول البيانات",
    metaDescription: "حوّل هياكل بيانات JSON المعقدة إلى جداول CSV قياسية لفتحها في Microsoft Excel أو Google Sheets بسهولة وسرعة.",
    h1Heading: "محول JSON إلى CSV أونلاين",
    shortIntro: "حوّل مصفوفات JSON إلى ملفات CSV جدولية لتسهيل تحليل البيانات وإعداد التقارير المحاسبية.",
    features: ["تسطيح تلقائي للكائنات المتداخلة", "فواصل مخصصة (فاصلة، فاصلة منقوطة، علامة تبويب)", "معالجة ممتازة للبيانات الضخمة", "تنزيل مباشر لملف CSV"],
    howToUseSteps: ["الصق كود JSON في المحرر", "اضبط خيارات الأعمدة والفاصل المرغوب", "راجع الجدول الناتج في الوقت الفعلي", "حمّل ملف CSV الجاهز لبرنامج Excel"]
  },
  "csv-column-extractor": {
    name: "أداة استخراج أعمدة CSV",
    description: "قم بفرز واستخراج وإعادة ترتيب أعمدة معينة من ملفات CSV بكل سهولة ومرونة.",
    seoTitle: "أداة استخراج أعمدة CSV أونلاين - تصفية وتنظيم الجداول",
    metaDescription: "حدد واستخرج الأعمدة الضرورية فقط من ملفات CSV الكبيرة دون الحاجة إلى برامج معقدة. سريع وخاص.",
    h1Heading: "أداة استخراج أعمدة CSV",
    shortIntro: "اعزل ونزّل فقط أعمدة البيانات التي تهمك من أي جدول CSV خلال ثوانٍ وبنقرات بسيطة.",
    features: ["تحديد مرئي للأعمدة عبر مربعات الاختيار", "إعادة ترتيب تسلسل الأعمدة بسهولة", "معاينة فورية للصفوف الناتجة", "تصدير سريع إلى ملف CSV جديد ونظيف"],
    howToUseSteps: ["ارفع أو الصق بيانات CSV الكاملة", "حدد الأعمدة التي تريد الاحتفاظ بها", "أعد ترتيب الأعمدة إذا لزم الأمر", "حمّل ملف CSV المصفى الجديد"]
  },
  "json-to-excel-converter": {
    name: "محول JSON إلى Excel",
    description: "حوّل بيانات JSON إلى مصنفات Excel احترافية ومنسقة (.xlsx أو .csv).",
    seoTitle: "محول JSON إلى Excel أونلاين - إنشاء جداول بيانات XLSX",
    metaDescription: "حوّل استجابات API ومصفوفات JSON إلى ملفات إكسل منسقة وجاهزة للتقارير دون إرسال بياناتك إلى خوادم خارجية.",
    h1Heading: "محول JSON إلى Excel أونلاين",
    shortIntro: "صدّر مجموعات بيانات JSON مباشرة إلى جداول إكسل أنيقة وجاهزة للاستخدام في التقارير الإدارية والتحليلات.",
    features: ["إنشاء تلقائي لعناوين الأعمدة", "توافق تام مع Microsoft Excel وGoogle Sheets", "معالجة آمنة محلياً في متصفحك", "دعم الهياكل المتداخلة"],
    howToUseSteps: ["الصق مصفوفة بيانات JSON", "تحقق من المعاينة الجدولية", "انقر على 'تحويل إلى Excel'", "احفظ ملف الإكسل الناتج على جهازك"]
  },
  "curl-to-fetch-converter": {
    name: "محول cURL إلى Fetch",
    description: "حوّل أوامر cURL الطرفية إلى كود JavaScript Fetch حديث ونظيف.",
    seoTitle: "محول cURL إلى JavaScript Fetch أونلاين - منشئ كود API",
    metaDescription: "حوّل طلبات cURL المعقدة إلى كود JavaScript fetch() أو async/await أو Axios في ثوانٍ. أداة أساسية للمطورين.",
    h1Heading: "محول cURL إلى JavaScript Fetch",
    shortIntro: "الصق أي أمر cURL واحصل فوراً على كود JavaScript fetch جاهز للنسخ في مشروعك البرمجي.",
    features: ["دعم الرؤوس (Headers) والكوكيز وطلبات POST/PUT وجسم JSON", "صيغة حديثة تعتمد على async/await", "خيار لتوليد كود مكتبة Axios", "نسخ سريع إلى الحافظة بنقرة واحدة"],
    howToUseSteps: ["انسخ أمر cURL من الطرفية أو أدوات المطورين", "الصقه في حقل الإدخال", "راجع كود JavaScript Fetch الناتج", "انسخ الشيفرة مباشرة إلى مشروعك"]
  },
  "color-contrast-checker": {
    name: "فاحص تباين الألوان",
    description: "تحقق من نسبة تباين الألوان بين النص والخلفية وفق معايير سهولة الوصول WCAG 2.1 (AA / AAA).",
    seoTitle: "فاحص تباين الألوان WCAG أونلاين - إمكانية الوصول للويب",
    metaDescription: "احسب نسبة تباين الألوان وتأكد من توافق تصميم موقعك مع معايير WCAG AA وAAA لضمان قراءة مريحة لجميع المستخدمين.",
    h1Heading: "فاحص تباين الألوان (WCAG)",
    shortIntro: "تأكد من أن نصوصك وواجهاتك واضحة وسهلة القراءة للجميع من خلال قياس التباين وفق معايير الوصول الرقمي العالمية.",
    features: ["حساب فوري لنسبة التباين (مثل 4.5:1، 7:1)", "مؤشرات واضحة لاجتياز معايير AA وAAA", "منتقي ألوان يدعم صيغ HEX وRGB وHSL", "معاينة للنصوص العادية والكبيرة"],
    howToUseSteps: ["اختر لون النص أو أدخل كود HEX", "اختر لون الخلفية", "اطّلع على نسبة التباين وحالة التوافق مع WCAG", "عدّل التدرجات حتى تصل إلى المستوى المطلوب"]
  },
  "color-palette-generator": {
    name: "مولد لوحات الألوان",
    description: "أنشئ مخططات ألوان متناسقة ومتناغمة (مكملة، مماثلة، ثلاثية) مع أكواد HEX وRGB.",
    seoTitle: "مولد لوحات الألوان أونلاين - تصميم تناسق ألوان متكامل",
    metaDescription: "أنشئ لوحات ألوان متوازنة واحترافية لتصميم المواقع والواجهات والهويات البصرية. تصدير بصيغ HEX وRGB ومتغيرات CSS.",
    h1Heading: "مولد لوحات الألوان",
    shortIntro: "استكشف وصمم تركيبات ألوان جذابة لمشاريعك الرقمية بناءً على القواعد الرياضية لنظرية الألوان.",
    features: ["أنماط التناغم: مكمل، مماثل، ثلاثي وأحادي اللون", "ضبط دقيق للإضاءة والتشبع", "تصدير إلى متغيرات CSS وأكواد HEX", "خاصية تثبيت الألوان المفضلة"],
    howToUseSteps: ["اختر لوناً أساسياً أو أنشئ لوحة عشوائية", "حدد قاعدة تناغم الألوان المفضلة", "عدّل الدرجات لتناسب هوية تصميمك", "انسخ أكواد HEX أو متغيرات CSS"]
  },
  "opengraph-preview": {
    name: "معاينة Open Graph",
    description: "اختبر وعاين كيف ستظهر روابط موقعك عند مشاركتها على فيسبوك وتويتر / X ولينكد إن وواتساب.",
    seoTitle: "معاينة Open Graph ومصحح البطاقات الاجتماعية أونلاين - أداة SEO",
    metaDescription: "تحقق من مظهر بطاقات المشاركة لروابطك على منصات التواصل الاجتماعي. حسّن وسوم og:title وog:image وog:description لزيادة النقرات.",
    h1Heading: "معاينة ومصحح وسوم Open Graph",
    shortIntro: "حسّن مظهر روابطك على وسائل التواصل الاجتماعي بمحاكاة بطاقات المشاركة بدقة قبل نشر المحتوى.",
    features: ["معاينة واقعية لفيسبوك وX/Twitter ولينكد إن", "التحقق من أبعاد ونسب صورة og:image", "اكتشاف وسوم الميتا المفقودة", "توليد وسوم HTML جاهزة للإدراج في موقعك"],
    howToUseSteps: ["أدخل رابط الصفحة أو املأ الحقول يدوياً", "راجع شكل البطاقة على المنصات المختلفة", "صحح أي عناوين طويلة أو صور غير متناسبة", "انسخ وسوم الميتا المحسنة وضعها في موقعك"]
  }
};
