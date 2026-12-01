import type { LocalizedToolMeta } from "../seo/pilot-translations";

// ==========================================
// DUTCH (NL) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_NL: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Wachtwoord Sterkte Checker",
    description: "Analyseer de veiligheid, entropie en breekbaarheid van uw wachtwoorden in realtime met volledige privacy.",
    seoTitle: "Wachtwoord Sterkte Checker Online - Test Wachtwoordveiligheid",
    metaDescription: "Test de sterkte van uw wachtwoord direct in uw browser zonder data naar een server te sturen. Entropie- en kraaktijdberekening.",
    h1Heading: "Online Wachtwoord Sterkte Checker",
    shortIntro: "Ontdek hoe veilig uw wachtwoord is tegen brute-force aanvallen in een veilige omgeving.",
    features: ["Berekening van bit-entropie en veiligheidsscore", "Schatting van brute-force kraaktijd", "Detectie van veelvoorkomende patronen en herhalingen", "100% verwerking in de browser"],
    howToUseSteps: ["Typ uw wachtwoord in het invoerveld", "Bekijk de sterkte-indicator en aanbevelingen", "Maak uw wachtwoord nog veiliger"]
  },
  "hash-generator": {
    name: "Cryptografische Hash Generator (MD5, SHA-256)",
    description: "Genereer veilige cryptografische hashes zoals MD5, SHA-1, SHA-256 en SHA-512 direct in uw browser.",
    seoTitle: "Hash Generator Online - MD5, SHA-1, SHA-256 & SHA-512 Maken",
    metaDescription: "Bereken cryptografische controlesommen en hashes voor tekst met MD5, SHA-256 en SHA-512.",
    h1Heading: "Online Cryptografische Hash Generator",
    shortIntro: "Maak digitale vingerafdrukken van teksten om data-integriteit te verifiëren.",
    features: ["Ondersteuning voor MD5, SHA-1, SHA-256, SHA-512", "Realtime berekening tijdens het typen", "Snel kopiëren met één klik", "Volledig lokaal en privé"],
    howToUseSteps: ["Voer de gewenste tekst in", "Selecteer het gewenste hash-algoritme", "Kopieer de gegenereerde hash"]
  },
  "jwt-decoder": {
    name: "JWT Token Decoder (JSON Web Token)",
    description: "Decodeer en inspecteer headers en payloads van JSON Web Tokens met controle op verloopdatum.",
    seoTitle: "JWT Decoder Online Gratis - JSON Web Tokens Inspecteren",
    metaDescription: "Inspecteer JWT tokens veilig in uw browser. Bekijk claims, verloopdata en handtekeningen zonder geheime sleutels te delen.",
    h1Heading: "Online JWT Token Decoder & Inspector",
    shortIntro: "Visualiseer en controleer de inhoud van JSON Web Tokens snel en betrouwbaar.",
    features: ["Aparte decodering van Header, Payload en Signature", "Automatische omzetting van UNIX timestamps", "Visuele waarschuwing bij verlopen tokens", "Geen gegevensoverdracht naar servers"],
    howToUseSteps: ["Plak het JWT token in het tekstvak", "Bekijk de gedecodeerde JSON gegevens", "Controleer de geldigheid en claims"]
  },
  "base64-converter": {
    name: "Base64 Encoder & Decoder",
    description: "Codeer en decodeer tekst en binaire gegevens naar Base64 formaat met volledige UTF-8 ondersteuning.",
    seoTitle: "Base64 Encoder & Decoder Online - Tekst en Gegevens Omzetten",
    metaDescription: "Gratis online tool om tekst naar Base64 te converteren of Base64 reeksen terug te decoderen naar leesbare tekst.",
    h1Heading: "Online Base64 Encoder & Decoder",
    shortIntro: "Zet snel en veilig gegevens om van en naar Base64 formaat.",
    features: ["Bidirectionele realtime conversie", "Volledige ondersteuning voor speciale UTF-8 tekens", "Automatische formaatherkenning", "Snel kopiëren naar klembord"],
    howToUseSteps: ["Voer de tekst of Base64 reeks in", "Kies Coderen of Decoderen", "Kopieer het resultaat"]
  },
  "uuid-generator": {
    name: "UUID / GUID Generator (v4 & v1)",
    description: "Genereer universeel unieke identificatoren (UUID v4) individueel of in bulk met opmaakopties.",
    seoTitle: "UUID v4 Generator Online Gratis - Unieke GUIDs Maken",
    metaDescription: "Genereer standaard conforme UUIDs (v4 / GUID) individueel of in bulk. Opties voor hoofdletters en koppeltekens.",
    h1Heading: "Online UUID / GUID Generator",
    shortIntro: "Creëer willekeurige, unieke identificatiecodes voor databases en APIs.",
    features: ["Bulk-generatie tot 1000 UUIDs tegelijk", "Keuze voor hoofd-/kleine letters en koppeltekens", "Cryptografisch veilige willekeurige waarden", "Eenvoudig exporteren"],
    howToUseSteps: ["Kies het gewenste aantal UUIDs", "Stel de opmaakopties in", "Kopieer de gegenereerde codes"]
  },
  "rsa-key-generator": {
    name: "RSA Sleutelpaar Generator (Publiek & Privé)",
    description: "Genereer asymmetrische cryptografische RSA sleutelparen (2048 & 4096 bit) in PEM formaat lokaal in uw browser.",
    seoTitle: "RSA Sleutel Generator Online - Publieke & Privé PEM Sleutels",
    metaDescription: "Genereer veilige RSA sleutelparen met 2048 of 4096 bits in PEM formaat via de Web Crypto API.",
    h1Heading: "Online RSA Sleutelpaar Generator",
    shortIntro: "Genereer veilige publieke en privésleutels voor SSH authenticatie, SSL certificaten en encryptie.",
    features: ["Sleutelgroottes: 1024, 2048 en 4096 bits", "Standaard PEM formaat (PKCS#1 & PKCS#8)", "Veilige lokale berekening in de browser", "Direct downloaden van sleutelbestanden"],
    howToUseSteps: ["Kies de gewenste sleutelgrootte in bits", "Klik op Genereer sleutelpaar", "Download of kopieer de publieke en privésleutel"]
  },
  "sql-formatter": {
    name: "SQL Formatter & Beautifier",
    description: "Formatteer en structureer complexe SQL queries voor MySQL, PostgreSQL, SQLite en Oracle.",
    seoTitle: "SQL Formatter Online Gratis - SQL Queries Netjes Maken",
    metaDescription: "Maak rommelige SQL code netjes en gestructureerd met automatische inspringing en hoofdletters voor trefwoorden.",
    h1Heading: "Online SQL Formatter & Beautifier",
    shortIntro: "Transformeer onoverzichtelijke SQL queries direct naar schone en leesbare code.",
    features: ["Ondersteuning voor verschillende SQL dialecten", "Automatische hoofdletters voor SQL sleutelwoorden", "Aanpasbare inspringing", "Realtime syntax highlighting"],
    howToUseSteps: ["Plak de ongeformatteerde SQL query", "Selecteer het database dialect", "Klik op Formatteer en kopieer de query"]
  },
  "cron-expression-generator": {
    name: "Cron Expressie Generator & Validator",
    description: "Maak en valideer Cron expressies visueel met duidelijke tekstuele uitleg en berekening van volgende uitvoermomenten.",
    seoTitle: "Cron Expressie Generator Online - Crontab Taken Plannen",
    metaDescription: "Bouw eenvoudig Cron expressies voor Linux crontab en taakplanners. Bekijk direct de komende uitvoertijden.",
    h1Heading: "Online Cron Expressie Generator",
    shortIntro: "Stel geautomatiseerde cron taken samen zonder risico op syntaxfouten dankzij de visuele editor.",
    features: ["Visuele editor voor minuten, uren en dagen", "Realtime vertaling naar begrijpelijke taal", "Weergave van de eerstvolgende 5 uitvoermomenten", "Standaard Linux crontab compatibiliteit"],
    howToUseSteps: ["Kies het gewenste herhalingsinterval", "Pas de tijdstippen en dagen aan", "Kopieer de gegenereerde Cron expressie"]
  }
};

// ==========================================
// POLISH (PL) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_PL: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Tester Bezpieczeństwa Hasła",
    description: "Sprawdź siłę, entropię i podatność swoich haseł na złamanie w czasie rzeczywistym z pełną prywatnością.",
    seoTitle: "Tester Siły Hasła Online - Sprawdź Bezpieczeństwo Hasła",
    metaDescription: "Testuj bezpieczeństwo haseł bezpośrednio w przeglądarce bez wysyłania danych na serwer. Obliczanie entropii i czasu łamania.",
    h1Heading: "Online Tester Siły i Bezpieczeństwa Hasła",
    shortIntro: "Dowiedz się, jak odporne na ataki brute-force jest Twoje hasło w całkowicie bezpieczny sposób.",
    features: ["Obliczanie entropii w bitach i ocena bezpieczeństwa", "Szacowany czas łamania metodą brute-force", "Wykrywanie popularnych wzorców i powtórzeń", "100% przetwarzanie w przeglądarce"],
    howToUseSteps: ["Wpisz hasło w pole tekstowe", "Sprawdź wskaźnik siły oraz wskazówki", "Popraw hasło, aby zwiększyć bezpieczeństwo"]
  },
  "hash-generator": {
    name: "Generator Hashy Kryptograficznych (MD5, SHA-256)",
    description: "Generuj bezpieczne hashe kryptograficzne MD5, SHA-1, SHA-256 i SHA-512 natychmiastowo.",
    seoTitle: "Generator Hashy Online - Obliczanie MD5, SHA-1, SHA-256",
    metaDescription: "Szybki generator sum kontrolnych i hashy kryptograficznych online dla tekstu z obsługą MD5, SHA-256 i SHA-512.",
    h1Heading: "Online Generator Hashy Kryptograficznych",
    shortIntro: "Twórz cyfrowe odciski palca dla dowolnego tekstu, aby weryfikować integralność danych.",
    features: ["Obsługa MD5, SHA-1, SHA-256, SHA-512", "Obliczanie w czasie rzeczywistym podczas wpisywania", "Kopiowanie jednym kliknięciem", "Pełne bezpieczeństwo i prywatność"],
    howToUseSteps: ["Wpisz tekst do zahashowania", "Wybierz algorytm haszujący", "Skopiuj wygenerowany hash"]
  },
  "jwt-decoder": {
    name: "Dekoder Tokenów JWT (JSON Web Token)",
    description: "Dekoduj i analizuj nagłówki oraz dane (payload) tokenów JWT z weryfikacją terminu ważności.",
    seoTitle: "Dekoder JWT Online Za Darmo - Analiza Tokenów JSON Web Token",
    metaDescription: "Bezpiecznie sprawdzaj zawartość tokenów JWT w przeglądarce. Zobacz claims, daty wygaśnięcia i strukturę tokena.",
    h1Heading: "Online Dekoder Tokenów JWT",
    shortIntro: "Przeglądaj i weryfikuj zawartość tokenów JWT szybko i bezpiecznie.",
    features: ["Osobne dekodowanie Header, Payload i Podpisu", "Formatowanie timestampów UNIX na czytelne daty", "Ostrzeżenie o wygaśnięciu tokena", "Brak wysyłania tokenów na serwer"],
    howToUseSteps: ["Wklej token JWT w pole tekstowe", "Przejrzyj odczytane dane w formacie JSON", "Sprawdź uprawnienia i ważność"]
  },
  "base64-converter": {
    name: "Konwerter Base64 (Koder i Dekoder)",
    description: "Koduj i dekoduj tekst oraz pliki binarne do formatu Base64 z pełną obsługą znaków UTF-8.",
    seoTitle: "Koder i Dekoder Base64 Online - Konwersja Tekstu",
    metaDescription: "Darmowe narzędzie online do kodowania tekstu w Base64 i dekodowania ciągów Base64 do czytelnej postaci.",
    h1Heading: "Online Koder i Dekoder Base64",
    shortIntro: "Konwertuj dane do formatu Base64 i z powrotem w bezpieczny i szybki sposób.",
    features: ["Dwukierunkowa konwersja w czasie rzeczywistym", "Pełna obsługa polskich znaków i UTF-8", "Automatyczne wykrywanie formatu", "Szybkie kopiowanie"],
    howToUseSteps: ["Wpisz tekst lub ciąg Base64", "Wybierz Koduj lub Dekoduj", "Skopiuj otrzymany wynik"]
  },
  "uuid-generator": {
    name: "Generator UUID / GUID (v4 i v1)",
    description: "Generuj unikalne identyfikatory uniwersalne (UUID v4) pojedynczo lub pakietowo z opcjami formatu.",
    seoTitle: "Generator UUID v4 Online Za Darmo - Tworzenie Kodów GUID",
    metaDescription: "Generuj losowe identyfikatory UUID v4 zgodne ze standardem RFC 4122. Opcje wielkości liter i myślników.",
    h1Heading: "Online Generator UUID / GUID",
    shortIntro: "Twórz unikalne losowe identyfikatory dla baz danych i interfejsów API.",
    features: ["Generowanie do 1000 kodów UUID na raz", "Wybór wielkich/małych liter i myślników", "Kryptograficznie bezpieczne wartości", "Wygodny eksport"],
    howToUseSteps: ["Wybierz liczbę identyfikatorów", "Dostosuj opcje formatowania", "Skopiuj wygenerowane kody UUID"]
  },
  "rsa-key-generator": {
    name: "Generator Kluczy RSA (Publiczny i Prywatny)",
    description: "Generuj pary asymetrycznych kluczy kryptograficznych RSA (2048 i 4096 bitów) w formacie PEM lokalnie w przeglądarce.",
    seoTitle: "Generator Kluczy RSA Online - Klucze Publiczne i Prywatne PEM",
    metaDescription: "Generuj bezpieczne pary kluczy RSA 2048 lub 4096 bitów w formacie PEM z użyciem Web Crypto API.",
    h1Heading: "Online Generator Par Kluczy RSA",
    shortIntro: "Twórz bezpieczne pary kluczy do uwierzytelniania SSH, certyfikatów SSL i szyfrowania danych.",
    features: ["Długości klucza: 1024, 2048 i 4096 bitów", "Format standardowy PEM (PKCS#1 i PKCS#8)", "Bezpieczne lokalne generowanie", "Pobieranie plików kluczy jednym kliknięciem"],
    howToUseSteps: ["Wybierz rozmiar klucza w bitach", "Kliknij Generuj parę kluczy", "Pobierz lub skopiuj klucze"]
  },
  "sql-formatter": {
    name: "Formater Zapytań SQL",
    description: "Formatuj i wyrównuj złożone zapytania SQL dla MySQL, PostgreSQL, SQLite i Oracle.",
    seoTitle: "Formater SQL Online Za Darmo - Upiększanie i Wyrównywanie Zapytań SQL",
    metaDescription: "Przekształć nieczytelny kod SQL w przejrzystą, uporządkowaną strukturę z automatycznymi wcięciami.",
    h1Heading: "Online Formater i Upiększacz Zapytań SQL",
    shortIntro: "Uporządkuj swoje zapytania SQL jednym kliknięciem, tworząc czytelny i profesjonalny kod.",
    features: ["Wsparcie dla popularnych dialektów SQL", "Automatyczna zamiana słów kluczowych na wielkie litery", "Konfigurowalne wcięcia", "Kolorowanie składni na żywo"],
    howToUseSteps: ["Wklej nieuporządkowane zapytanie SQL", "Wybierz dialekt bazy danych", "Kliknij Formatuj i skopiuj wynik"]
  },
  "cron-expression-generator": {
    name: "Generator i Walidator Wyrażeń Cron",
    description: "Twórz i weryfikuj wyrażenia Cron wizualnie z czytelnym opisem słownym i harmonogramem przyszłych uruchomień.",
    seoTitle: "Generator Wyrażeń Cron Online - Harmonogram Zadań Crontab",
    metaDescription: "Twórz wyrażenia Cron dla harmonogramu zadań Linux crontab za pomocą intuicyjnego edytora wizualnego.",
    h1Heading: "Online Generator Wyrażeń Cron",
    shortIntro: "Twórz harmonogramy zadań automatycznych bez ryzyka popełnienia błędu w składni.",
    features: ["Wizualny wybór minut, godzin i dni", "Opis harmonogramu w języku naturalnym na żywo", "Podgląd kolejnych 5 dat uruchomienia", "Standardowa składnia kompatybilna z Linuksem"],
    howToUseSteps: ["Wybierz pożądaną częstotliwość uruchamiania", "Ustaw godziny i dni", "Skopiuj gotowe wyrażenie Cron"]
  }
};

// ==========================================
// TURKISH (TR) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_TR: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Şifre Güvenliği ve Güç Testi",
    description: "Şifrelerinizin güvenliğini, entropisini ve kırılma süresini gerçek zamanlı olarak tam gizlilikle analiz edin.",
    seoTitle: "Şifre Güç Testi Online - Şifre Güvenliğini Kontrol Et",
    metaDescription: "Şifrenizin ne kadar güçlü olduğunu tarayıcınızda sunucuya göndermeden test edin. Entropi hesabı ve kaba kuvvet tahminleri.",
    h1Heading: "Çevrimiçi Şifre Güvenlik Testi",
    shortIntro: "Şifrenizin siber saldırılara karşı dayanıklılığını tamamen güvenli ve gizli şekilde ölçün.",
    features: ["Bit cinsinden entropi ve güvenlik puanı", "Kaba kuvvet (brute-force) kırılma süresi tahmini", "Yaygın kalıp ve tekrar tespiti", "Tarayıcıda %100 yerel işleme"],
    howToUseSteps: ["Şifrenizi giriş alanına yazın", "Güvenlik seviyesini ve önerileri inceleyin", "Şifrenizi daha güçlü hale getirin"]
  },
  "hash-generator": {
    name: "Kriptografik Hash Oluşturucu (MD5, SHA-256)",
    description: "MD5, SHA-1, SHA-256 ve SHA-512 kriptografik özet değerlerini anında oluşturun.",
    seoTitle: "Hash Oluşturucu Online - MD5, SHA-1, SHA-256 Hesaplama",
    metaDescription: "Metin dizgileri için MD5, SHA-256 ve SHA-512 kriptografik hash değerlerini online ve güvenle hesaplayın.",
    h1Heading: "Çevrimiçi Kriptografik Hash Oluşturucu",
    shortIntro: "Veri bütünlüğünü doğrulamak için metinlerinizden dijital parmak izleri oluşturun.",
    features: ["MD5, SHA-1, SHA-256, SHA-512 desteği", "Yazarken anlık gerçek zamanlı hesaplama", "Tek tıkla panoya kopyalama", "Veri göndermeden tam gizlilik"],
    howToUseSteps: ["Hash oluşturulacak metni girin", "İstediğiniz hash algoritmasını seçin", "Oluşturulan hash değerini kopyalayın"]
  },
  "jwt-decoder": {
    name: "JWT Token Çözücü (JSON Web Token)",
    description: "JSON Web Token başlıklarını ve yüklerini (payload) son kullanma tarihi kontrolüyle birlikte güvenle inceleyin.",
    seoTitle: "JWT Çözücü Online Ücretsiz - JSON Web Token İnceleme",
    metaDescription: "JWT belirteçlerini tarayıcınızda güvenle çözün. Gizli anahtarları paylaşmadan claims ve süre bilgilerini görüntüleyin.",
    h1Heading: "Çevrimiçi JWT Token Çözücü ve İnceleyici",
    shortIntro: "JSON Web Token içeriğini ve geçerliliğini anında görüntüleyin ve doğrulayın.",
    features: ["Header, Payload ve İmza için ayrı çözme", "UNIX zaman damgalarını okunabilir tarihe çevirme", "Süresi dolmuş tokenlar için görsel uyarı", "Sunucuya veri göndermeden güvenli işlem"],
    howToUseSteps: ["JWT tokenınızı metin kutusuna yapıştırın", "Çözülen JSON verilerini inceleyin", "Geçerlilik süresini ve yetkileri kontrol edin"]
  },
  "base64-converter": {
    name: "Base64 Dönüştürücü (Kodlayıcı ve Çözücü)",
    description: "Metin ve verileri Base64 formatına tam UTF-8 desteğiyle dönüştürün veya çözün.",
    seoTitle: "Base64 Dönüştürücü Online - Base64 Kodlama ve Çözme",
    metaDescription: "Metinleri Base64 formatına kodlamak veya Base64 dizgilerini orijinal metne dönüştürmek için ücretsiz araç.",
    h1Heading: "Çevrimiçi Base64 Kodlayıcı ve Çözücü",
    shortIntro: "Verilerinizi Base64 formatına ve geri hızlıca dönüştürün.",
    features: ["Gerçek zamanlı iki yönlü dönüştürme", "Türkçe ve UTF-8 karakter tam desteği", "Otomatik format algılama", "Hızlı kopyalama"],
    howToUseSteps: ["Metni veya Base64 kodunu girin", "Kodla veya Çöz seçeneğini tıklayın", "Sonucu kopyalayın"]
  },
  "uuid-generator": {
    name: "UUID / GUID Oluşturucu (v4 ve v1)",
    description: "Evrensel benzersiz tanımlayıcıları (UUID v4) tekli veya toplu olarak format seçenekleriyle oluşturun.",
    seoTitle: "UUID v4 Oluşturucu Online Ücretsiz - Benzersiz GUID Üret",
    metaDescription: "RFC 4122 standartlarına uygun rastgele UUID v4 kodları üretin. Büyük harf ve tire seçenekleri mevcuttur.",
    h1Heading: "Çevrimiçi UUID / GUID Oluşturucu",
    shortIntro: "Veritabanları ve API'ler için rastgele benzersiz kimlik kodları oluşturun.",
    features: ["Aynı anda 1000 adede kadar UUID üretimi", "Büyük/küçük harf ve tire ayarları", "Kriptografik olarak güvenli rastgele değerler", "Kolay dışa aktarma"],
    howToUseSteps: ["Üretilecek UUID miktarını belirleyin", "Format seçeneklerini ayarlayın", "Üretilen UUID kodlarını kopyalayın"]
  },
  "rsa-key-generator": {
    name: "RSA Anahtar Çifti Oluşturucu (Açık ve Gizli)",
    description: "2048 ve 4096 bit RSA kriptografik anahtar çiftlerini PEM formatında tarayıcınızda yerel olarak oluşturun.",
    seoTitle: "RSA Anahtar Oluşturucu Online - Açık ve Gizli PEM Anahtarları",
    metaDescription: "Web Crypto API ile tarayıcınızda güvenle 2048 veya 4096 bit RSA açık ve özel anahtar çiftleri üretin.",
    h1Heading: "Çevrimiçi RSA Anahtar Çifti Oluşturucu",
    shortIntro: "SSH doğrulaması ve veri şifreleme için güvenli asimetrik anahtar çiftleri oluşturun.",
    features: ["1024, 2048 ve 4096 bit anahtar boyutları", "Standart PEM formatı (PKCS#1 ve PKCS#8)", "Tarayıcıda %100 güvenli yerel hesaplama", "Anahtar dosyalarını tek tıkla indirme"],
    howToUseSteps: ["Anahtar boyutunu bit cinsinden seçin", "Anahtar Çifti Oluştur butonuna tıklayın", "Açık ve özel anahtarları indirin veya kopyalayın"]
  },
  "sql-formatter": {
    name: "SQL Sorgu Biçimlendirici ve Düzenleyici",
    description: "MySQL, PostgreSQL, SQLite ve Oracle için karmaşık SQL sorgularını biçimlendirin ve girintileyin.",
    seoTitle: "SQL Biçimlendirici Online Ücretsiz - SQL Kodunu Güzelleştir ve Düzenle",
    metaDescription: "Karışık SQL sorgularını otomatik girinti ve anahtar kelime büyütme ile okunabilir ve düzenli hale getirin.",
    h1Heading: "Çevrimiçi SQL Biçimlendirici",
    shortIntro: "Okunması zor SQL sorgularınızı tek bir tıklamayla standart ve temiz koda dönüştürün.",
    features: ["Popüler SQL lehçeleri desteği", "SQL anahtar kelimelerini otomatik büyük harfe çevirme", "Özelleştirilebilir girinti", "Canlı sözdizimi vurgulama"],
    howToUseSteps: ["Ham SQL sorgunuzu yapıştırın", "Veritabanı türünü seçin", "Biçimlendir butonuna basıp sonucu kopyalayın"]
  },
  "cron-expression-generator": {
    name: "Cron İfadesi Oluşturucu ve Doğrulayıcı",
    description: "Cron ifadelerini görsel arayüzle oluşturun, doğal dilde açıklamasını ve sonraki çalışma zamanlarını görün.",
    seoTitle: "Cron İfadesi Oluşturucu Online - Crontab Görev Zamanlayıcı",
    metaDescription: "Linux crontab görevleri için görsel olarak Cron ifadesi oluşturun. Yaklaşan çalışma saatlerini önceden görün.",
    h1Heading: "Çevrimiçi Cron İfadesi Oluşturucu",
    shortIntro: "Sözdizimi hatası yapma endişesi olmadan otomatik görev zamanlamaları hazırlayın.",
    features: ["Dakika, saat ve günler için görsel düzenleyici", "Türkçe anlaşılır açıklama", "Gelecekteki 5 çalışma zamanının gösterimi", "Standart Linux crontab uyumluluğu"],
    howToUseSteps: ["Tekrarlama sıklığını seçin", "Çalışma saat ve günlerini ayarlayın", "Oluşturulan Cron ifadesini kopyalayın"]
  }
};
