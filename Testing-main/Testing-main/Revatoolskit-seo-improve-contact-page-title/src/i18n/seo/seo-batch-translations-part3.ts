import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// DUTCH (NL) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_NL: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "XML Sitemap Generator",
    description: "Genereer XML-sitemaps conform de standaarden van Google, Bing en andere zoekmachines met prioriteiten en updatefrequenties.",
    seoTitle: "Gratis XML Sitemap Generator Online - SEO Optimalisatie",
    metaDescription: "Maak binnen enkele seconden geldige XML-sitemaps voor uw website. Stel wijzigingsdatums, frequenties en prioriteiten in voor betere indexering.",
    h1Heading: "XML Sitemap Generator Online",
    shortIntro: "Genereer een professioneel sitemap.xml-bestand om zoekmachinecrawlers te helpen alle pagina's van uw website efficiënt te indexeren.",
    features: ["Volledig conform het sitemaps.org protocol", "Instellingen voor changefreq, priority en lastmod", "Bulk-generatie voor meerdere URL's tegelijk", "1-klik download van sitemap.xml"],
    howToUseSteps: ["Voer de URL's van uw website in", "Stel de updatefrequentie en crawlprioriteit in", "Bekijk de gegenereerde XML-structuur in realtime", "Kopieer de code of download het bestand"]
  },
  "robots-txt": {
    name: "Robots.txt Generator",
    description: "Maak geoptimaliseerde robots.txt-richtlijnen om het crawlen door Googlebot, Bingbot en andere zoekmachines te sturen.",
    seoTitle: "Robots.txt Generator Online - Crawl- en Indexatiebeheer SEO",
    metaDescription: "Genereer een aangepast robots.txt-bestand om zoekmachines te begeleiden, ongewenste bots te blokkeren en privépagina's te beschermen.",
    h1Heading: "Robots.txt Generator Online",
    shortIntro: "Stel duidelijke regels in voor Allow, Disallow en Sitemap-locaties om zoekmachinecrawlers veilig te sturen.",
    features: ["Ondersteuning voor specifieke User-agents (Googlebot, Bingbot)", "Richtlijnen voor Allow, Disallow en Crawl-delay", "Automatische integratie van Sitemap-URL", "Realtime syntaxverificatie"],
    howToUseSteps: ["Selecteer de relevante bots of crawlers", "Voeg de toe te staan of te blokkeren paden toe", "Geef de URL van uw sitemap.xml op", "Download of kopieer het robots.txt-bestand"]
  },
  "meta-tag": {
    name: "Meta Tag Generator",
    description: "Ontwerp complete HTML-metatags, Open Graph-tags en Twitter Cards voor een hogere CTR en betere sociale weergave.",
    seoTitle: "Meta Tag Generator SEO Online - Open Graph & Twitter Cards",
    metaDescription: "Genereer geoptimaliseerde metatags voor zoekmachines en sociale netwerken. Live voorvertoning van Google-zoekresultaten.",
    h1Heading: "SEO Meta Tag & Open Graph Generator",
    shortIntro: "Creëer aantrekkelijke titels, metabeschrijvingen en sociale tags om uw positie in Google en social sharing te verbeteren.",
    features: ["Generatie van Title, Description en Keywords", "Volledige Open Graph-tags voor Facebook en LinkedIn", "Twitter Cards (summary, summary_large_image)", "Tekenteller met aanbevolen lengtelimieten"],
    howToUseSteps: ["Voer de paginatitel, beschrijving en URL in", "Voeg een link naar de afbeelding voor sociale media toe", "Controleer de aanbevolen tekenlimieten", "Kopieer de HTML-tags naar de <head> van uw pagina"]
  },
  "meta-analyzer": {
    name: "Meta Tag Analyzer",
    description: "Audit en analyseer de HTML-header en metatags van uw website om SEO-problemen en lengtebeperkingen te detecteren.",
    seoTitle: "Meta Tag Analyzer Online - On-Page SEO Audit",
    metaDescription: "Plak de HTML-code van uw pagina om ontbrekende titels, dubbele beschrijvingen en indexeringsfouten op te sporen.",
    h1Heading: "SEO Meta Tag Analyzer",
    shortIntro: "Inspecteer het <head>-gedeelte van uw website op titellengtewaarschuwingen, ontbrekende canonical-tags en crawlproblemen.",
    features: ["Detectie van Title, Description en Canonical tags", "Lengteanalyse op basis van best practices", "Controle van Open Graph- en robots-tags", "Direct verbeterrapport met aanbevelingen"],
    howToUseSteps: ["Plak de HTML-code van het <head>-gedeelte", "Klik op Meta Tags Analyseren", "Bekijk de waarschuwingen en SEO-scores", "Pas de aanbevolen verbeteringen toe"]
  },
  "keyword-density": {
    name: "Zoekwoorddichtheid Controle",
    description: "Analyseer de frequentie en het percentage zoekwoorden in uw tekst om over-optimalisatie (keyword stuffing) te voorkomen.",
    seoTitle: "Zoekwoorddichtheid Controle Online - SEO Tekstanalyse",
    metaDescription: "Bereken de procentuele dichtheid van zoekwoorden en frases in uw artikelen voor een evenwichtige en natuurlijke SEO-tekst.",
    h1Heading: "Zoekwoorddichtheid Controle & Analyse",
    shortIntro: "Plak uw artikeltekst om de verdeling van belangrijke zoektermen te evalueren en een natuurlijke dichtheid te waarborgen.",
    features: ["Analyse van losse woorden en combinaties van 2-3 woorden", "Automatische filtering van stopwoorden", "Exacte percentageberekening van dichtheid", "Waarschuwing bij overmatige trefwoorddichtheid"],
    howToUseSteps: ["Plak de tekst van uw artikel in het veld", "Stel de minimale woordlengte in", "Bekijk het overzicht met frequenties en percentages", "Pas uw tekst aan naar een ideale dichtheid (1-2.5%)"]
  },
  "canonical-generator": {
    name: "Canonical URL Generator",
    description: "Genereer nauwkeurige rel='canonical'-tags om domeinwaarde te consolideren en duplicate content in Google te voorkomen.",
    seoTitle: "Canonical URL Tag Generator rel='canonical' Online",
    metaDescription: "Genereer canonieke tags om zoekmachines de voorkeursversie van een pagina door te geven en dubbele content te vermijden.",
    h1Heading: "Canonical Tag Generator rel='canonical'",
    shortIntro: "Genereer de exacte canonieke HTML-code om de zoekpositie van uw hoofddomein te beschermen tegen URL-variaties.",
    features: ["Standaardconforme rel='canonical'-opmaak", "Ondersteuning voor HTTP/HTTPS en slashes aan het einde", "Snelle realtime verwerking in de browser", "Direct kopiëren van de HTML-tag"],
    howToUseSteps: ["Voer de officiële hoofd-URL van de pagina in", "Controleer het protocol en de URL-structuur", "Bekijk de gegenereerde HTML-tag", "Plak de tag in het <head>-gedeelte van de pagina"]
  },
  "hreflang-generator": {
    name: "Hreflang Tag Generator",
    description: "Genereer wederzijdse hreflang-tags voor meertalige websites en internationale geografische targeting.",
    seoTitle: "Hreflang Tag Generator Online - Meertalige & Internationale SEO",
    metaDescription: "Maak geldige rel='alternate' hreflang-tags met ISO 639-1 taal- en ISO 3166-1 landcodes voor wereldwijde websites.",
    h1Heading: "Meertalige Hreflang Tag Generator",
    shortIntro: "Zorg ervoor dat Google gebruikers automatisch naar de juiste taal- en landversie van uw website leidt.",
    features: ["Ondersteuning voor officiële ISO taal- en landcodes", "Inclusief x-default richtlijn voor standaardpagina's", "Wederzijdse alternatieve linkgeneratie", "Exporteerbaar naar HTML of XML-sitemap"],
    howToUseSteps: ["Voeg URL's toe voor alle ondersteunde talen en regio's", "Selecteer de bijbehorende taal- en landcodes", "Stel de x-default standaardpagina in", "Plaats de gegenereerde tags in het <head>-gedeelte"]
  },
  "text-to-slug-generator": {
    name: "URL Slug Generator",
    description: "Zet titels en teksten om in schone, leesbare en zoekmachinevriendelijke URL-slugs voor uw website of blog.",
    seoTitle: "URL Slug Generator Online - Schone & SEO-vriendelijke URL's",
    metaDescription: "Transformeer tekst naar gebruiksvriendelijke URL-slugs. Verwijdert accenten, speciale tekens en overbodige woorden direct.",
    h1Heading: "SEO URL Slug Generator",
    shortIntro: "Maak nette en duidelijke webadressen van uw artikeltitels of productnamen voor betere indexering en gebruikservaring.",
    features: ["Automatische opschoning van leestekens en symbolen", "Instelbare scheidingstekens (koppelteken, underscore)", "Optie voor het verwijderen van stopwoorden", "Automatische omzetting naar kleine letters"],
    howToUseSteps: ["Typ of plak de titel van uw pagina of artikel", "Kies het gewenste scheidingsteken", "Bekijk de geoptimaliseerde slug in realtime", "Kopieer de URL naar uw CMS of project"]
  }
};

// ==========================================
// POLISH (PL) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_PL: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "Generator mapy witryny XML",
    description: "Generuj mapy witryny XML zgodne ze standardami Google i Bing z konfiguracją priorytetów i częstotliwości aktualizacji.",
    seoTitle: "Generator XML Sitemap Online - Optymalizacja SEO",
    metaDescription: "Twórz poprawne pliki sitemap.xml w kilka sekund. Ustaw daty modyfikacji, priorytety i częstotliwość indeksowania strony.",
    h1Heading: "Generator mapy witryny XML online",
    shortIntro: "Wygeneruj profesjonalny plik sitemap.xml, aby pomóc robotom Google i Bing szybko i dokładnie zaindeksować wszystkie podstrony.",
    features: ["Zgodność ze standardem sitemaps.org", "Konfiguracja changefreq, priority oraz lastmod", "Masowe generowanie adresów URL", "Pobieranie pliku XML jednym kliknięciem"],
    howToUseSteps: ["Wprowadź lub wklej listę adresów URL", "Ustaw częstotliwość zmian i priorytet indeksacji", "Sprawdź wygenerowaną strukturę XML", "Skopiuj kod lub pobierz plik sitemap.xml"]
  },
  "robots-txt": {
    name: "Generator Robots.txt",
    description: "Twórz zoptymalizowane reguły robots.txt, aby kontrolować indeksowanie przez roboty Googlebot, Bingbot i inne skanery.",
    seoTitle: "Generator Robots.txt Online - Zarządzanie Indeksacją SEO",
    metaDescription: "Wygeneruj plik robots.txt, aby kierować robotami wyszukiwarek, blokować niepożądane boty i chronić prywatne katalogi witryny.",
    h1Heading: "Generator pliku Robots.txt online",
    shortIntro: "Zdefiniuj przejrzyste dyrektywy Allow, Disallow oraz ścieżkę do mapy witryny, aby zoptymalizować budżet indeksowania.",
    features: ["Obsługa konkretnych User-agentów (Googlebot, Bingbot)", "Dyrektywy Allow, Disallow oraz Crawl-delay", "Automatyczne dołączanie linku do Sitemap", "Weryfikacja składni w czasie rzeczywistym"],
    howToUseSteps: ["Wybierz roboty lub skanery internetowe", "Dodaj ścieżki do dozwolenia lub zablokowania", "Podaj adres URL pliku sitemap.xml", "Pobierz lub skopiuj gotowy plik robots.txt"]
  },
  "meta-tag": {
    name: "Generator meta tagów",
    description: "Twórz kompletne znaczniki meta HTML, Open Graph i Twitter Cards, aby zwiększyć współczynnik klikalności (CTR) i zasięg w social media.",
    seoTitle: "Generator Meta Tagów SEO Online - Open Graph & Twitter Cards",
    metaDescription: "Generuj zoptymalizowane meta tagi dla wyszukiwarek i mediów społecznościowych. Podgląd na żywo snippetów w Google.",
    h1Heading: "Generator Meta Tagów SEO i Open Graph",
    shortIntro: "Twórz angażujące tytuły, opisy meta i znaczniki społecznościowe, aby poprawić pozycję strony w wyszukiwarkach.",
    features: ["Generowanie znaczników Title, Description i Keywords", "Pełne tagi Open Graph dla Facebooka i LinkedIn", "Twitter Cards (summary, large image)", "Licznik znaków z zalecanymi limitami"],
    howToUseSteps: ["Wpisz tytuł, opis oraz adres URL podstrony", "Podaj link do obrazu wyróżniającego dla social media", "Sprawdź dopasowanie do zalecanej długości znaków", "Wklej wygenerowane tagi do sekcji <head> witryny"]
  },
  "meta-analyzer": {
    name: "Analizator meta tagów",
    description: "Audytuj i analizuj nagłówki HTML oraz meta tagi podstron, aby wykrywać błędy SEO i przekroczenia limitów znaków.",
    seoTitle: "Analizator Meta Tagów Online - Audyt On-Page SEO",
    metaDescription: "Wklej kod HTML strony, aby sprawdzić brakujące tytuły, zduplikowane opisy i nieprawidłowe dyrektywy indeksowania.",
    h1Heading: "Analizator Meta Tagów SEO",
    shortIntro: "Przeanalizuj sekcję <head> witryny pod kątem ostrzeżeń o długości tytułu, braku tagu kanonicznego i błędów indeksacji.",
    features: ["Wykrywanie tagów Title, Description i Canonical", "Analiza zgodności z zalecanymi limitami długości", "Weryfikacja tagów Open Graph i robots", "Natychmiastowy raport z rekomendacjami zmian"],
    howToUseSteps: ["Wklej kod HTML sekcji <head> strony", "Kliknij przycisk Analizuj Meta Tagi", "Zapoznaj się z ostrzeżeniami i oceną SEO", "Wprowadź sugerowane poprawki w kodzie witryny"]
  },
  "keyword-density": {
    name: "Sprawdzanie gęstości słów kluczowych",
    description: "Analizuj częstotliwość i procentowe nasycenie słowami kluczowymi w tekście, aby zapobiec karom za upychanie fraz (keyword stuffing).",
    seoTitle: "Sprawdzanie Gęstości Słów Kluczowych Online - Analiza Tekstu SEO",
    metaDescription: "Oblicz procentowe występowanie słów i fraz kluczowych w artykule, aby zapewnić naturalny i skuteczny tekst pod SEO.",
    h1Heading: "Analizator gęstości słów kluczowych",
    shortIntro: "Wklej treść swojego artykułu, aby ocenić rozkład słów kluczowych i utrzymać optymalny poziom nasycenia frazami.",
    features: ["Analiza pojedynczych słów oraz fraz 2-3 wyrazowych", "Automatyczne odrzucanie słów pospolitych (stop words)", "Dokładny procentowy kalkulator gęstości", "Ostrzeżenia przed nadmierną optymalizacją"],
    howToUseSteps: ["Wklej treść artykułu lub tekstu strony", "Ustaw minimalną długość zliczanych wyrazów", "Przejrzyj tabelę częstotliwości i udziału procentowego", "Dostosuj treść do idealnego poziomu gęstości (1-2.5%)"]
  },
  "canonical-generator": {
    name: "Generator kanonicznych adresów URL",
    description: "Twórz precyzyjne tagi rel='canonical', aby łączyć moc podstron i zapobiegać duplikacji treści w wyszukiwarkach.",
    seoTitle: "Generator Tagów Kanonicznych rel='canonical' Online",
    metaDescription: "Wygeneruj tag rel='canonical', aby wskazać wyszukiwarkom preferowany adres URL strony i uniknąć duplikatów.",
    h1Heading: "Generator tagu rel='canonical'",
    shortIntro: "Uzyskaj prawidłowy kod HTML tagu kanonicznego, aby chronić pozycje głównego adresu przed parametrami śledzącymi.",
    features: ["Standardowy format rel='canonical'", "Obsługa protokołów HTTP/HTTPS i ukośników końcowych", "Szybkie generowanie bezpośrednio w przeglądarce", "Kopiowanie fragmentu HTML jednym kliknięciem"],
    howToUseSteps: ["Wprowadź główny, kanoniczny adres URL strony", "Upewnij się co do poprawności protokołu i ścieżki", "Sprawdź wygenerowany tag HTML", "Wklej kod do sekcji <head> strony internetowej"]
  },
  "hreflang-generator": {
    name: "Generator tagów Hreflang",
    description: "Twórz powiązane tagi hreflang dla wielojęzycznych witryn i precyzyjnego targetowania międzynarodowego.",
    seoTitle: "Generator Tagów Hreflang Online - Międzynarodowe SEO",
    metaDescription: "Generuj poprawne tagi rel='alternate' hreflang z kodami języków ISO 639-1 i krajów ISO 3166-1 dla serwisów globalnych.",
    h1Heading: "Generator tagów Hreflang dla stron wielojęzycznych",
    shortIntro: "Pomóż wyszukiwarkom wyświetlać użytkownikom odpowiednią wersję językową i regionalną Twojej witryny.",
    features: ["Pełna obsługa kodów językowych i regionalnych ISO", "Dyrektywa x-default dla wersji domyślnej", "Wzajemne generowanie linków alternatywnych", "Eksport do kodu HTML lub mapy XML witryny"],
    howToUseSteps: ["Dodaj adresy URL dla wszystkich wersji językowych", "Wybierz odpowiednie kody języka i kraju", "Ustaw wersję domyślną x-default", "Skopiuj tagi do sekcji <head> każdej wersji strony"]
  },
  "text-to-slug-generator": {
    name: "Generator przyjaznych adresów URL (Slug)",
    description: "Przekształcaj tytuły artykułów i teksty w czytelne, zwięzłe i zoptymalizowane pod SEO slugi URL.",
    seoTitle: "Generator Slugów URL Online - Przyjazne Adresy URL dla SEO",
    metaDescription: "Konwertuj tekst na estetyczne slugi URL. Automatycznie usuwa polskie znaki diakrytyczne, spacje i symbole specjalne.",
    h1Heading: "Generator przyjaznych slugów URL dla SEO",
    shortIntro: "Twórz przejrzyste i czytelne adresy URL z tytułów wpisów blogowych lub produktów, wspierając pozycjonowanie.",
    features: ["Automatyczna zamiana polskich znaków (ą->a, ę->e itd.)", "Wybór separatora (myślnik, podkreślenie)", "Opcja usuwania zbędnych słów (stop words)", "Automatyczna zmiana na małe litery"],
    howToUseSteps: ["Wpisz lub wklej tytuł artykułu albo produktu", "Wybierz preferowany separator słów", "Zobacz gotowy slug wygenerowany na żywo", "Skopiuj adres do swojego systemu CMS"]
  }
};

// ==========================================
// TURKISH (TR) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_TR: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "XML Site Haritası Oluşturucu",
    description: "Google, Bing ve diğer arama motorlarının standartlarına uygun, öncelik ve güncelleme sıklığı ayarlı XML site haritaları oluşturun.",
    seoTitle: "Ücretsiz XML Site Haritası Oluşturucu Online - SEO Optimizasyonu",
    metaDescription: "Siteniz için saniyeler içinde geçerli sitemap.xml dosyaları oluşturun. Arama motorlarının sitenizi eksiksiz taramasını sağlayın.",
    h1Heading: "XML Site Haritası Oluşturucu Online",
    shortIntro: "Arama motoru botlarının web sitenizdeki tüm sayfaları kolayca keşfetmesi ve dizine eklemesi için profesyonel sitemap.xml oluşturun.",
    features: ["sitemaps.org standartlarına tam uyumluluk", "changefreq, priority ve lastmod ayarları", "Toplu URL girişi ve oluşturma", "Tek tıklamayla XML dosyası indirme"],
    howToUseSteps: ["Sitenizin URL listesini girin veya yapıştırın", "Güncelleme sıklığını ve tarama önceliğini belirleyin", "Oluşturulan XML yapısını canlı önizleyin", "Kodu kopyalayın veya sitemap.xml dosyasını indirin"]
  },
  "robots-txt": {
    name: "Robots.txt Oluşturucu",
    description: "Googlebot, Bingbot ve arama motoru botlarının tarama işlemlerini yönlendirmek için optimize edilmiş robots.txt dosyaları oluşturun.",
    seoTitle: "Robots.txt Oluşturucu Online - Tarama ve İndeksleme Kontrolü",
    metaDescription: "Arama motorlarını yönlendirmek, istenmeyen botları engellemek ve gizli dizinleri korumak için özel robots.txt oluşturun.",
    h1Heading: "Robots.txt Dosyası Oluşturucu Online",
    shortIntro: "Arama motorlarının tarama bütçesini optimize etmek için net Allow, Disallow kuralları ve Site Haritası bağlantıları tanımlayın.",
    features: ["Özel User-agent botları seçimi", "Allow, Disallow ve Crawl-delay kuralları", "Otomatik Sitemap URL ekleme desteği", "Anlık sözdizimi doğrulaması"],
    howToUseSteps: ["Hedef arama motoru botlarını belirleyin", "İzin verilecek veya engellenecek yolları ekleyin", "sitemap.xml adresinizi girin", "Oluşturulan robots.txt dosyasını indirin"]
  },
  "meta-tag": {
    name: "Meta Etiket Oluşturucu",
    description: "Tıklama oranını (CTR) ve sosyal medya görünürlüğünü artırmak için eksiksiz HTML meta etiketleri, Open Graph ve Twitter Cards oluşturun.",
    seoTitle: "SEO Meta Etiket Oluşturucu Online - Open Graph & Twitter Cards",
    metaDescription: "Arama motorları ve sosyal ağlar için optimize edilmiş meta etiketler oluşturun. Canlı Google snippet önizlemesi.",
    h1Heading: "SEO Meta Etiket ve Open Graph Oluşturucu",
    shortIntro: "Google sıralamalarını ve sosyal paylaşımları güçlendirmek için ilgi çekici başlıklar, açıklamalar ve sosyal etiketler hazırlayın.",
    features: ["Title, Description ve Keywords etiketleri üretimi", "Facebook ve LinkedIn için tam Open Graph etiketleri", "Twitter Cards (özet ve büyük görsel)", "Karakter sayısı ve uzunluk tavsiyesi"],
    howToUseSteps: ["Sayfa başlığı, açıklaması ve URL'sini yazın", "Sosyal medya paylaşım görseli bağlantısını ekleyin", "Karakter sınırlarının uygunluğunu kontrol edin", "Üretilen HTML etiketlerini sayfanızın <head> bölümüne yapıştırın"]
  },
  "meta-analyzer": {
    name: "Meta Etiket Analiz Aracı",
    description: "Web sitenizin HTML başlık kodlarını ve meta etiketlerini denetleyerek SEO hatalarını ve karakter aşımı sorunlarını tespit edin.",
    seoTitle: "Meta Etiket Analiz Aracı Online - Sayfa İçi SEO Denetimi",
    metaDescription: "Eksik başlıkları, yinelenen açıklamaları ve indeksleme sorunlarını denetlemek için sayfanızın HTML kodunu yapıştırın.",
    h1Heading: "SEO Meta Etiket Analiz Aracı",
    shortIntro: "Sayfanızın <head> alanını tarayarak başlık uzunluğu uyarılarını, eksik canonical etiketlerini ve indeksleme engellerini keşfedin.",
    features: ["Title, Description ve Canonical etiket tespiti", "Karakter uzunluk standartlarına uygunluk kontrolü", "Open Graph ve robots etiket doğrulaması", "Anında öneriler içeren SEO raporu"],
    howToUseSteps: ["Sayfanızın <head> bölümündeki HTML kodunu yapıştırın", "Meta Etiketleri Analiz Et butonuna tıklayın", "Uyarıları ve SEO skorunu inceleyin", "Önerilen düzeltmeleri sitenizde uygulayın"]
  },
  "keyword-density": {
    name: "Anahtar Kelime Yoğunluğu Kontrolü",
    description: "Metinlerinizdeki kelime sıklığını ve yüzdesini analiz ederek arama motoru aşırı optimizasyonu (keyword stuffing) cezalarını önleyin.",
    seoTitle: "Anahtar Kelime Yoğunluğu Kontrol Aracı Online - SEO Metin Analizi",
    metaDescription: "Makalelerinizdeki anahtar kelime ve kelime öbeği oranlarını hesaplayarak dengeli ve doğal SEO uyumlu içerikler oluşturun.",
    h1Heading: "Anahtar Kelime Yoğunluğu ve Sıklık Kontrolü",
    shortIntro: "Önemli terimlerin dağılımını ölçmek ve ideal yoğunluk oranını korumak için makale taslağınızı yapıştırın.",
    features: ["Tekil kelimeler ve 2-3 kelimelik öbek analizi", "Otomatik etkisiz kelime (stop words) filtreleme", "Hassas yüzdelik oran hesaplaması", "Aşırı optimizasyon uyarı sistemi"],
    howToUseSteps: ["Makale veya sayfa içeriğinizi yapıştırın", "Filtrelenecek minimum kelime uzunluğunu belirleyin", "Kelime sıklığı ve yüzde tablosunu inceleyin", "Metni ideal yoğunluk aralığına (%1-2.5) göre düzenleyin"]
  },
  "canonical-generator": {
    name: "Kanonik URL Oluşturucu",
    description: "Sayfa otoritesini birleştirmek ve Google'da yinelenen içerik (duplicate content) cezalarını önlemek için rel='canonical' etiketleri oluşturun.",
    seoTitle: "Kanonik URL Etiket Oluşturucu rel='canonical' Online",
    metaDescription: "Arama motorlarına bir sayfanın orijinal sürümünü belirtmek ve kopya içerik sorunlarından kaçınmak için kanonik etiket üretin.",
    h1Heading: "rel='canonical' Kanonik Etiket Oluşturucu",
    shortIntro: "URL parametreleri ve değişken adresler karşısında ana sayfanızın sıralama gücünü korumak için doğru HTML kodunu alın.",
    features: ["Standart rel='canonical' biçimlendirmesi", "HTTP/HTTPS ve eğik çizgi uyumluluğu", "Tarayıcıda anında üretim", "Tek tıkla HTML kodunu kopyalama"],
    howToUseSteps: ["Sayfanın ana ve resmi URL adresini girin", "Protokol ve adres doğruluğunu kontrol edin", "Üretilen HTML etiketini inceleyin", "Kodu sayfanızın <head> bölümüne ekleyin"]
  },
  "hreflang-generator": {
    name: "Hreflang Etiket Oluşturucu",
    description: "Çok dilli web siteleri ve uluslararası coğrafi hedefleme için karşılıklı bağlantılı hreflang etiketleri oluşturun.",
    seoTitle: "Hreflang Etiket Oluşturucu Online - Uluslararası & Çok Dilli SEO",
    metaDescription: "ISO 639-1 dil ve ISO 3166-1 ülke kodlarına uygun rel='alternate' hreflang etiketleri oluşturarak uluslararası sıralamanızı güçlendirin.",
    h1Heading: "Çok Dilli Siteler İçin Hreflang Etiket Oluşturucu",
    shortIntro: "Google'ın kullanıcılara bulundukları bölgeye ve konuştukları dile en uygun sayfa sürümünü göstermesini sağlayın.",
    features: ["Resmi ISO dil ve ülke kodları desteği", "Varsayılan sayfalar için x-default direktifi", "Karşılıklı alternatif bağlantı üretimi", "HTML veya XML Site Haritası formatında çıktı"],
    howToUseSteps: ["Tüm dil ve bölge sürümlerinin URL'lerini ekleyin", "İlgili dil ve ülke kodlarını seçin", "Varsayılan sayfayı (x-default) belirleyin", "Etiketleri her dil sürümünün <head> alanına yapıştırın"]
  },
  "text-to-slug-generator": {
    name: "URL Slug Oluşturucu",
    description: "Yazı başlıklarını ve metinleri temiz, okunabilir ve arama motoru dostu URL slug yapılarına dönüştürün.",
    seoTitle: "URL Slug Oluşturucu Online - SEO Uyumlu URL ve Kalıcı Bağlantı",
    metaDescription: "Metinleri SEO dostu URL sluglarına dönüştürün. Türkçe karakterleri, özel sembolleri ve boşlukları anında temizler.",
    h1Heading: "SEO Uyumlu URL Slug Oluşturucu",
    shortIntro: "Blog başlıklarınızdan ve ürün isimlerinizden arama motorlarının ve kullanıcıların kolayca anlayabileceği temiz adresler üretin.",
    features: ["Türkçe karakterleri (ç, ğ, ı, ö, ş, ü) otomatik dönüştürme", "Özelleştirilebilir ayırıcı karakterler (tire, alt çizgi)", "Gereksiz bağlaçları (stop words) çıkarma seçeneği", "Otomatik küçük harfe dönüştürme"],
    howToUseSteps: ["Yazı veya sayfa başlığını girin", "İstediğiniz ayırıcı karakteri seçin", "Canlı olarak üretilen temiz slugı görün", "URL'yi CMS sisteminize kopyalayın"]
  }
};
