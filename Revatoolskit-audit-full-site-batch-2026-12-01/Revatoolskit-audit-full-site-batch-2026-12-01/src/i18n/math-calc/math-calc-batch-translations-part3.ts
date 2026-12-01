import { LocalizedToolMeta } from "../seo/pilot-translations";

// ==========================================
// DUTCH (NL) - BATCH 9.2: CALCULATORS & MATH
// ==========================================
export const MATH_CALC_TOOLS_9_2_NL: Record<string, Partial<LocalizedToolMeta>> = {
  "roi-calculator": {
    name: "ROI Calculator (Rendement op Investeringen)",
    description: "Bereken het rendement op investeringen (ROI percentage), de nettowinst en het geannualiseerde rendement van uw projecten.",
    seoTitle: "ROI Calculator Online Gratis - Rendement op Investering Berekenen",
    metaDescription: "Bereken eenvoudig uw ROI en nettowinst. Vergelijk initiële kosten, opbrengsten en geannualiseerde rendementen overzichtelijk.",
    h1Heading: "Online ROI (Return on Investment) Calculator",
    shortIntro: "Evalueer de financiële rentabiliteit van uw investeringen of marketingcampagnes door een nauwkeurige ROI- en winstberekening.",
    features: ["Directe berekening van ROI-percentage en nettowinst", "Ondersteuning voor geannualiseerd rendement", "Duidelijk overzicht van totale kosten versus opbrengsten", "Visuele grafiek van investeringsrendement"],
    howToUseSteps: ["Voer het oorspronkelijke investeringsbedrag in", "Vul de behaalde opbrengst of eindwaarde in", "Geef optioneel de looptijd van de investering op", "Krijg direct het ROI-percentage en de nettowinst te zien"]
  },
  "gpa-calculator": {
    name: "GPA Calculator & Gewogen Gemiddelde",
    description: "Bereken uw gewogen cijfergemiddelde en GPA op de 4.0-schaal of in percentages voor middelbare school en universiteit.",
    seoTitle: "GPA Calculator Online Gratis - Gewogen Cijfergemiddelde Berekenen",
    metaDescription: "Bereken uw universitaire of school-GPA met studiepuntenweging. Converteer cijfers naar de internationale 4.0-schaal.",
    h1Heading: "Online GPA en Cijfergemiddelde Calculator",
    shortIntro: "Bereken snel en nauwkeurig uw gewogen academische cijfergemiddelde op basis van behaalde cijfers en studiepunten (ECTS).",
    features: ["Ondersteuning voor 4.0-schaal, lettersysteem (A-F) en percentages", "Weging op basis van studiepunten en ECTS per vak", "Onbeperkt aantal vakken en semesters toevoegen", "Realtime berekening van het cumulatieve GPA"],
    howToUseSteps: ["Voeg uw vakken toe met de bijbehorende cijfers", "Vul het aantal studiepunten per vak in", "Selecteer het gewenste beoordelingssysteem", "Bekijk direct uw gewogen cumulatieve GPA"]
  },
  "percentage-calculator": {
    name: "Procent Calculator Online",
    description: "Los alle gangbare procentberekeningen op: percentage van een getal, procentuele toename/afname en relatieve verschillen.",
    seoTitle: "Procent Calculator Online Gratis - Eenvoudig Procenten Berekenen",
    metaDescription: "Bereken snel percentages: hoeveel is X% van Y, procentuele stijging, daling, kortingen en stapsgewijze wiskundige formules.",
    h1Heading: "Gratis Online Procenten Calculator",
    shortIntro: "Het complete hulpmiddel voor alle procentberekeningen inclusief duidelijke stapsgewijze wiskundige uitleg.",
    features: ["Berekening van percentage over een totaalbedrag", "Berekening van procentuele toename en afname tussen twee getallen", "Bereken welk percentage een getal uitmaakt van een ander getal", "Duidelijke weergave van de toegepaste formules"],
    howToUseSteps: ["Kies het gewenste type procentberekening", "Vul de getallen in de invoervelden in", "Krijg direct de exacte wiskundige uitkomst", "Bekijk de formule en de tussenstappen"]
  },
  "loan-calculator": {
    name: "Lening & Aflossing Calculator",
    description: "Bereken maandelijkse leentermijnen, totale rentekosten en bekijk een gedetailleerd aflossingsschema voor leningen en hypotheken.",
    seoTitle: "Lening Calculator Online - Maandlasten & Aflossingsschema Berekenen",
    metaDescription: "Bereken de maandlasten van persoonlijke leningen en hypotheken. Bekijk totale rentekosten en een volledig aflossingsoverzicht.",
    h1Heading: "Online Lening & Hypotheek Calculator",
    shortIntro: "Simuleer persoonlijke leningen of hypotheken met een nauwkeurige berekening van maandlasten, rentekosten en looptijd.",
    features: ["Berekening van vaste maandtermijn (annuïteit)", "Volledig aflossingsschema van maand tot maand", "Duidelijke splitsing tussen aflossing en rentebetaling", "Grafische weergave van het restschuldverloop"],
    howToUseSteps: ["Voer het totale leenbedrag in", "Vul het jaarlijkse rentepercentage in", "Stel de looptijd in jaren of maanden in", "Bekijk de maandlasten en het volledige aflossingsschema"]
  },
  "compound-interest": {
    name: "Samengestelde Rente Calculator (Rente-op-rente)",
    description: "Bereken de groei van uw spaargeld en beleggingen met het rente-op-rente effect en periodieke maandelijkse inleg.",
    seoTitle: "Samengestelde Rente Calculator - Rente op Rente Vermogensopbouw",
    metaDescription: "Bereken het effect van samengestelde rente op uw vermogen. Simuleer maandelijkse inleg, rendement en vermogensgroei met grafieken.",
    h1Heading: "Online Samengestelde Rente & Beleggingscalculator",
    shortIntro: "Ontdek de kracht van rente-op-rente en projecteer de toekomstige groei van uw vermogen met regelmatige inleg.",
    features: ["Berekening met dagelijkse, maandelijkse of jaarlijkse rentebijschrijving", "Ondersteuning voor periodieke maandelijkse inleg", "Interactieve grafiek van vermogensontwikkeling over tijd", "Vergelijking tussen ingelegde inleg en opgebouwde rente"],
    howToUseSteps: ["Voer het initiële startkapitaal in", "Voeg het gewenste maandelijkse inlegbedrag toe", "Stel het verwachte jaarlijkse rendement en de looptijd in", "Bekijk de prognose van het eindvermogen en de renteopbrengst"]
  },
  "bmi-calculator": {
    name: "BMI Calculator (Body Mass Index)",
    description: "Bereken uw Body Mass Index (BMI) in metrische of imperiale eenheden en ontdek uw ideale gewichtsbereik volgens de WHO.",
    seoTitle: "BMI Calculator Online Gratis - Body Mass Index & Gezond Gewicht WHO",
    metaDescription: "Bereken uw BMI op basis van lengte en gewicht. Ontdek of u ondergewicht, een gezond gewicht, overgewicht of obesitas heeft volgens de WHO.",
    h1Heading: "Online BMI (Body Mass Index) Calculator",
    shortIntro: "Beoordeel uw lichaamsgewicht en gezondheidstoestand door uw BMI te berekenen volgens de officiële normen van de WHO.",
    features: ["Ondersteuning voor metrisch (kg/cm) en imperiaal (lbs/inch)", "Officiële classificatie volgens WHO-richtlijnen", "Berekening van het ideale gewichtsbereik voor uw lengte", "Interactieve kleurenschaal voor visuele indicatie"],
    howToUseSteps: ["Kies het maatsysteem (metrisch of imperiaal)", "Voer uw lengte en huidige lichaamsgewicht in", "Geef optioneel leeftijd en geslacht op voor extra context", "Bekijk uw BMI-score en bijbehorende gewichtscategorie"]
  },
  "discount-calculator": {
    name: "Korting Calculator & Uitverkoop Prijzen",
    description: "Bereken de uiteindelijke prijs met korting, het totale bespaarde bedrag en eventuele belastingen snel en overzichtelijk.",
    seoTitle: "Korting Calculator Online - Uitverkoopprijs en Besparing Berekenen",
    metaDescription: "Bereken de uiteindelijke prijs na procentuele korting. Zie direct hoeveel geld u bespaart tijdens uitverkoop en acties.",
    h1Heading: "Online Korting en Uitverkoop Prijs Calculator",
    shortIntro: "Ontdek direct de uiteindelijke prijs van artikelen in de uitverkoop en bereken hoeveel u daadwerkelijk bespaart met korting.",
    features: ["Berekening van kortingsprijs en besparing in euro's", "Ondersteuning voor dubbele stapelkortingen (bijv. 20% + 10% extra)", "Optie om belasting/btw mee te rekenen", "Omgekeerde berekening: bereken het kortingspercentage uit twee prijzen"],
    howToUseSteps: ["Voer de oorspronkelijke prijs van het artikel in", "Vul het kortingspercentage in", "Voeg eventueel btw of een extra korting toe", "Bekijk de te betalen eindprijs en uw totale besparing"]
  }
};

// ==========================================
// POLISH (PL) - BATCH 9.2: CALCULATORS & MATH
// ==========================================
export const MATH_CALC_TOOLS_9_2_PL: Record<string, Partial<LocalizedToolMeta>> = {
  "roi-calculator": {
    name: "Kalkulator ROI (Zwrot z Inwestycji)",
    description: "Oblicz procentowy zwrot z inwestycji (ROI), zysk netto oraz roczną stopę zwrotu dla swoich projektów i przedsięwzięć.",
    seoTitle: "Kalkulator ROI Online Za Darmo - Oblicz Zwrot z Inwestycji i Zysk",
    metaDescription: "Oblicz wskaźnik ROI i zysk netto. Porównaj koszty początkowe, przychody oraz roczną rentowność inwestycji w prosty sposób.",
    h1Heading: "Internetowy Kalkulator ROI (Zwrotu z Inwestycji)",
    shortIntro: "Oceń opłacalność finansową dowolnej inwestycji lub kampanii marketingowej, obliczając wskaźnik ROI i realny zysk netto.",
    features: ["Natychmiastowe obliczanie procentu ROI i zysku netto", "Obsługa rocznej stopy zwrotu (Annualized ROI)", "Przejrzyste zestawienie kosztów całkowitych i przychodów", "Wizualizacja graficzna rentowności inwestycji"],
    howToUseSteps: ["Wpisz kwotę początkowej inwestycji", "Podaj uzyskany przychód lub wartość końcową", "Opcjonalnie określ czas trwania inwestycji", "Otrzymaj natychmiast procent ROI i zysk netto"]
  },
  "gpa-calculator": {
    name: "Kalkulator GPA i Średniej Ocen",
    description: "Oblicz ważoną średnią ocen i GPA w skali 4.0 lub procentowej dla szkół i uczelni wyższych z uwzględnieniem punktów ECTS.",
    seoTitle: "Kalkulator GPA Online Za Darmo - Średnia Ważona Ocen ze Studiów",
    metaDescription: "Oblicz średnią ważoną ocen z punktami ECTS. Przelicz oceny ze studiów na międzynarodową skalę GPA 4.0 szybko i dokładnie.",
    h1Heading: "Internetowy Kalkulator GPA i Średniej Ważonej Ocen",
    shortIntro: "Oblicz swoją średnią ważoną ocen na podstawie punktów ECTS i godzin zajęć w prosty i precyzyjny sposób.",
    features: ["Obsługa skali 4.0, ocen polskich (2-5) oraz procentowych", "Ważenie punktami ECTS i wagami poszczególnych przedmiotów", "Możliwość dodawania nieograniczonej liczby przedmiotów", "Obliczanie skumulowanego GPA w czasie rzeczywistym"],
    howToUseSteps: ["Dodaj przedmioty wraz z uzyskanymi ocenami", "Wpisz liczbę punktów ECTS lub wagę każdego przedmiotu", "Wybierz pożądaną skalę ocen", "Sprawdź swoją skumulowaną średnią ważoną ocen"]
  },
  "percentage-calculator": {
    name: "Kalkulator Procentowy Online",
    description: "Rozwiązuj codzienne obliczenia procentowe: procent z liczby, wzrost/spadek procentowy oraz różnice względne.",
    seoTitle: "Kalkulator Procentowy Online Za Darmo - Szybkie Obliczanie Procentów",
    metaDescription: "Łatwe obliczanie procentów online: ile to jest X% z Y, wzrost i spadek procentowy, rabaty oraz wzory matematyczne krok po kroku.",
    h1Heading: "Darmowy Kalkulator Procentowy Online",
    shortIntro: "Kompleksowe narzędzie do wszelkich obliczeń procentowych z czytelnym wyjaśnieniem wzorów matematycznych.",
    features: ["Obliczanie wartości danego procentu z liczby", "Obliczanie procentowego wzrostu i spadku między dwiema wartościami", "Wyznaczanie, jakim procentem jednej liczby jest druga", "Szczegółowe wyjaśnienie zastosowanych wzorów"],
    howToUseSteps: ["Wybierz rodzaj obliczenia procentowego", "Wpisz liczby w odpowiednie pola formularza", "Uzyskaj dokładny wynik matematyczny natychmiast", "Zapoznaj się z zastosowanym wzorem obliczeniowym"]
  },
  "loan-calculator": {
    name: "Kalkulator Kredytowy i Harmonogram Spłat",
    description: "Oblicz miesięczną ratę kredytu, całkowity koszt odsetek oraz zobacz szczegółowy harmonogram spłat pożyczki lub kredytu hipotecznego.",
    seoTitle: "Kalkulator Kredytowy Online - Rata Kredytu i Harmonogram Spłat",
    metaDescription: "Oblicz ratę kredytu gotówkowego lub hipotecznego. Zobacz całkowitą kwotę odsetek i pełny harmonogram spłat rat kapitałowo-odsetkowych.",
    h1Heading: "Internetowy Kalkulator Kredytowy i Pożyczkowy",
    shortIntro: "Przeprowadź symulację kredytu gotówkowego lub hipotecznego, obliczając stałą ratę miesięczną, odsetki i harmonogram.",
    features: ["Obliczanie równej raty miesięcznej (raty annuitetowe)", "Pełny harmonogram spłat rozpisany na każdy miesiąc", "Wyraźny podział raty na część kapitałową i odsetkową", "Wykresy przedstawiające spadek zadłużenia w czasie"],
    howToUseSteps: ["Wpisz całkowitą kwotę zaciąganego kredytu", "Podaj roczne oprocentowanie nominalne", "Określ okres spłaty w latach lub miesiącach", "Sprawdź wysokość miesięcznej raty oraz tabelę spłat"]
  },
  "compound-interest": {
    name: "Kalkulator Procentu Składanego",
    description: "Sprawdź, jak urosną Twoje oszczędności dzięki procentowi składanemu, regularnym comiesięcznym dopłatom i kapitalizacji.",
    seoTitle: "Kalkulator Procentu Składanego Online - Oszczędzanie i Inwestycje",
    metaDescription: "Oblicz procent składany dla swoich oszczędności. Symuluj miesięczne dopłaty, oprocentowanie i zobacz wzrost kapitału na wykresie.",
    h1Heading: "Internetowy Kalkulator Procentu Składanego i Inwestycji",
    shortIntro: "Wykorzystaj magię procentu składanego i zobacz prognozę wzrostu swojego majątku przy regularnym oszczędzaniu.",
    features: ["Obliczanie kapitalizacji dziennej, miesięcznej lub rocznej", "Uwzględnianie regularnych comiesięcznych dopłat do kapitału", "Interaktywny wykres rozwoju oszczędności w czasie", "Porównanie wpłaconego kapitału z wypracowanymi odsetkami"],
    howToUseSteps: ["Wpisz kapitał początkowy", "Podaj kwotę comiesięcznych dopłat", "Określ przewidywane roczne oprocentowanie i czas trwania", "Zobacz prognozowany stan oszczędności i sumę odsetek"]
  },
  "bmi-calculator": {
    name: "Kalkulator BMI (Wskaźnik Masy Ciała)",
    description: "Oblicz swój wskaźnik masy ciała (BMI) w jednostkach metrycznych lub imperialnych i sprawdź prawidłową wagę według norm WHO.",
    seoTitle: "Kalkulator BMI Online Za Darmo - Wskaźnik Masy Ciała Normy WHO",
    metaDescription: "Oblicz swój wskaźnik BMI na podstawie wagi i wzrostu. Sprawdź, czy Twoja waga jest w normie, masz niedowagę, nadwagę czy otyłość wg WHO.",
    h1Heading: "Internetowy Kalkulator BMI (Wskaźnika Masy Ciała)",
    shortIntro: "Sprawdź stan odżywienia organizmu i proporcje ciała, obliczając wskaźnik BMI według oficjalnych norm WHO.",
    features: ["Obsługa jednostek metrycznych (kg/cm) oraz imperialnych (lbs/cale)", "Oficjalna klasyfikacja zakresów wagowych według WHO", "Obliczanie idealnego zakresu wagi dla danego wzrostu", "Interaktywna kolorowa skala ułatwiająca interpretację"],
    howToUseSteps: ["Wybierz system jednostek (metryczny lub imperialny)", "Wpisz swój wzrost oraz aktualną wagę", "Opcjonalnie podaj wiek i płeć dla dodatkowych danych", "Odczytaj wynik BMI i przypisaną kategorię masy ciała"]
  },
  "discount-calculator": {
    name: "Kalkulator Rabatów i Cen Promocyjnych",
    description: "Oblicz ostateczną cenę po rabacie, zaoszczędzoną kwotę oraz wpływ podatków szybko i bez błędów podczas zakupów.",
    seoTitle: "Kalkulator Rabatów Online - Cena po Zniżce i Zaoszczędzona Kwota",
    metaDescription: "Oblicz cenę po rabacie procentowym. Dowiedz się dokładnie, ile zaoszczędzisz podczas wyprzedaży i promocji sklepowych.",
    h1Heading: "Internetowy Kalkulator Rabatów i Cen Promocyjnych",
    shortIntro: "Sprawdź ostateczną cenę produktów na wyprzedaży i przekonaj się, ile pieniędzy zaoszczędzisz dzięki zniżce procentowej.",
    features: ["Obliczanie ceny po zniżce oraz kwoty oszczędności w złotówkach", "Obsługa podwójnych rabatów łączonych (np. -20% i dodatkowe -10%)", "Opcja uwzględnienia podatku VAT", "Obliczenie odwrotne: wyznaczanie procentu rabatu z różnicy cen"],
    howToUseSteps: ["Wpisz pierwotną cenę produktu", "Podaj oferowany procent rabatu", "Opcjonalnie dodaj podatek lub dodatkowy rabat", "Sprawdź ostateczną cenę do zapłaty i kwotę oszczędności"]
  }
};

// ==========================================
// TURKISH (TR) - BATCH 9.2: CALCULATORS & MATH
// ==========================================
export const MATH_CALC_TOOLS_9_2_TR: Record<string, Partial<LocalizedToolMeta>> = {
  "roi-calculator": {
    name: "ROI Hesaplama (Yatırım Getirisi Hesaplayıcı)",
    description: "Yatırımlarınız ve projeleriniz için yatırım getirisi (ROI yüzdesi), net kâr ve yıllıklandırılmış getiri oranını hesaplayın.",
    seoTitle: "ROI Hesaplama Online Ücretsiz - Yatırım Getirisi ve Kârlılık",
    metaDescription: "Yatırım getirisi (ROI) ve net kârı kolayca hesaplayın. Maliyetleri, gelirleri ve yıllık kârlılığı karşılaştırarak analiz edin.",
    h1Heading: "Online ROI (Yatırım Getirisi) Hesaplama Aracı",
    shortIntro: "Yatırımlarınızın ve pazarlama harcamalarınızın finansal kârlılığını ROI yüzdesini ve net kazancınızı hesaplayarak ölçün.",
    features: ["Anında ROI yüzdesi ve net kâr hesaplama", "Yıllıklandırılmış getiri oranı (Annualized ROI) desteği", "Toplam maliyet ve kazanılan gelir karşılaştırması", "Yatırım getirisi grafiksel görselleştirmesi"],
    howToUseSteps: ["Başlangıç yatırım tutarını girin", "Elde edilen toplam geliri veya nihai değeri yazın", "İsteğe bağlı olarak yatırım süresini belirtin", "ROI yüzdesini ve net kârınızı anında görüntüleyin"]
  },
  "gpa-calculator": {
    name: "GPA ve Not Ortalaması Hesaplama (GNO / AGNO)",
    description: "Üniversite ve liseler için kredili ağırlıklı not ortalamasını ve 4.0 üzerinden GPA değerini hesaplayın.",
    seoTitle: "GPA Hesaplama Online Ücretsiz - Üniversite Ağırlıklı Not Ortalaması (AGNO)",
    metaDescription: "Kredili ders not ortalamanızı (AGNO/GPA) hesaplayın. Harf notlarını 4.0'lık sisteme dönüştürün ve akademik başarınızı takip edin.",
    h1Heading: "Online GPA ve Üniversite Not Ortalaması Hesaplayıcı",
    shortIntro: "Ders kredileri ve harf notlarına göre ağırlıklı genel not ortalamanızı (AGNO/GPA) hızlı ve hatasız hesaplayın.",
    features: ["4.0 ölçeği, harf notları (AA-FF) ve yüzdelik sistem desteği", "Ders kredisi (AKTS) ağırlıklı ortalama hesaplama", "Sınırsız sayıda ders ve dönem ekleme olanağı", "Kümülatif GPA değerinin anlık güncellenmesi"],
    howToUseSteps: ["Derslerinizi ve aldığınız harf notlarını ekleyin", "Her dersin kredi (AKTS) değerini girin", "Kullanmak istediğiniz not ölçeğini seçin", "Ağırlıklı kümülatif GPA ortalamanızı anında görün"]
  },
  "percentage-calculator": {
    name: "Yüzde Hesaplama Aracı Online",
    description: "Yaygın yüzde işlemlerini çözün: bir sayının yüzdesi, yüzde artış/azalış ve değerler arası yüzde farkı.",
    seoTitle: "Yüzde Hesaplama Online Ücretsiz - Kolay ve Hızlı Yüzde Hesaplayıcı",
    metaDescription: "Online yüzde hesaplayıcı: X sayısının %Y'si kaçtır, yüzde artış, azalış, indirim ve oran hesaplama formülleri adım adım.",
    h1Heading: "Ücretsiz Online Yüzde Hesaplama Aracı",
    shortIntro: "Adım adım formül açıklamaları ile her türlü yüzde işlemini saniyeler içinde çözen kapsamlı matematiksel araç.",
    features: ["Belirli bir toplamın yüzdelik tutarını hesaplama", "İki sayı arasındaki yüzde artış ve azalışı hesaplama", "Bir sayının diğerine oranını yüzde cinsinden bulma", "Uygulanan matematik formüllerinin adım adım açıklaması"],
    howToUseSteps: ["Yapmak istediğiniz yüzde hesaplama türünü seçin", "Sayıları ilgili kutucuklara girin", "Matematiksel net sonucu anında alın", "Kullanılan formül detaylarını inceleyin"]
  },
  "loan-calculator": {
    name: "Kredi ve Taksit Hesaplama (Ödeme Planı)",
    description: "Aylık kredi taksit tutarını, toplam faiz maliyetini hesaplayın ve detaylı kredi geri ödeme tablosunu görüntüleyin.",
    seoTitle: "Kredi Hesaplama Online - Aylık Taksit Tutarı ve Ödeme Planı Hesaplayıcı",
    metaDescription: "İhtiyaç, konut ve taşıt kredisi taksitlerini hesaplayın. Toplam faiz ödemesini ve aylık amortisman tablosunu detaylıca görün.",
    h1Heading: "Online Kredi ve Taksit Hesaplama Aracı",
    shortIntro: "Çekmek istediğiniz kredinin aylık taksit tutarını, toplam faizini ve ayrıntılı geri ödeme planını anında simüle edin.",
    features: ["Sabit aylık eşit taksit (anüite) tutarı hesaplama", "Ay ay detaylandırılmış eksiksiz ödeme planı tablosu", "Ödenen anapara ve faiz tutarlarının net ayrımı", "Kalan borç bakiyesini gösteren grafikler"],
    howToUseSteps: ["Çekmek istediğiniz kredi anapara tutarını girin", "Yıllık veya aylık faiz oranını yazın", "Vade süresini ay veya yıl olarak belirleyin", "Aylık taksit tutarınızı ve ödeme planınızı inceleyin"]
  },
  "compound-interest": {
    name: "Bileşik Faiz Hesaplama (Yatırım Birikim Simülatörü)",
    description: "Bileşik faiz etkisi ve düzenli aylık eklemelerle birikimlerinizin ve yatırımlarınızın uzun vadeli büyümesini simüle edin.",
    seoTitle: "Bileşik Faiz Hesaplama Online - Yatırım ve Birikim Büyümesi Simülatörü",
    metaDescription: "Bileşik faiz hesaplama aracıyla paranızın değer artışını görün. Düzenli aylık tasarruf, getiri oranı ve birikim projeksiyonu çıkarın.",
    h1Heading: "Online Bileşik Faiz ve Yatırım Büyümesi Hesaplayıcı",
    shortIntro: "Bileşik faizin gücünden yararlanarak düzenli birikimlerinizin gelecekteki toplam değerini grafiklerle hesaplayın.",
    features: ["Günlük, aylık veya yıllık bileşik faiz hesaplaması", "Düzenli aylık birikim eklemeleri desteği", "Zaman içindeki varlık gelişimini gösteren interaktif grafik", "Yatırılan anapara ile kazanılan faiz getirisinin karşılaştırması"],
    howToUseSteps: ["Başlangıçtaki anapara tutarını girin", "Aylık düzenli ekleyeceğiniz tasarruf miktarını belirtin", "Beklenen yıllık getiri oranını ve yatırım süresini yazın", "Gelecekteki toplam birikim ve faiz kazancı projeksiyonunu inceleyin"]
  },
  "bmi-calculator": {
    name: "VKİ Hesaplama (Vücut Kitle İndeksi)",
    description: "Metrik veya emperyal birimlerle Vücut Kitle İndeksinizi (VKİ/BMI) hesaplayın ve DSÖ standartlarına göre ideal kilonuzu öğrenin.",
    seoTitle: "VKİ Hesaplama Online Ücretsiz - Vücut Kitle İndeksi ve İdeal Kilo DSÖ",
    metaDescription: "Boy ve kilonuza göre VKİ (Vücut Kitle İndeksi) hesaplayın. Zayıf, normal kilolu, fazla kilolu veya obezite durumunuzu DSÖ normlarıyla öğrenin.",
    h1Heading: "Online VKİ (Vücut Kitle İndeksi) Hesaplama Aracı",
    shortIntro: "Dünya Sağlık Örgütü (DSÖ) kriterlerine göre boy ve kilonuzu değerlendirerek ideal kilo aralığınızı hesaplayın.",
    features: ["Metrik (kg/cm) ve emperyal (lbs/inç) birim desteği", "Resmi DSÖ vücut ağırlığı sınıflandırması", "Boyunuza uygun ideal kilo aralığının hesaplanması", "Görsel takip için renkli seviye göstergesi"],
    howToUseSteps: ["Birim sistemini seçin (metrik veya emperyal)", "Boyunuzu ve mevcut kilonuzu girin", "Ek bilgiler için isteğe bağlı olarak yaş ve cinsiyet belirtin", "VKİ skorunuzu ve kilo kategorisi sonucunuzu görün"]
  },
  "discount-calculator": {
    name: "İndirim Hesaplama (İndirimli Fiyat ve Kazanç)",
    description: "İndirim yüzdesiyle son satış fiyatını, toplam yapılan tasarrufu ve vergi eklemelerini kolayca hesaplayın.",
    seoTitle: "İndirim Hesaplama Online - İndirimli Fiyat ve Tasarruf Tutarı Hesaplayıcı",
    metaDescription: "Yüzde indirimli fiyatı ve tasarruf ettiğiniz net tutarı anında hesaplayın. Çift indirim ve KDV seçenekleriyle alışverişte kâr edin.",
    h1Heading: "Online İndirim ve Kampanyalı Fiyat Hesaplayıcı",
    shortIntro: "Alışveriş ve indirim dönemlerinde etiket fiyatı üzerinden indirimli fiyatı ve cebinizde kalan parayı saniyeler içinde hesaplayın.",
    features: ["İndirimli satış fiyatı ve net tasarruf tutarını hesaplama", "Kademeli çift indirim desteği (örn. %20 + sepette ek %10)", "KDV / Vergi oranı ekleme seçeneği", "Tersine hesaplama: İki fiyattan indirim yüzdesini çıkarma"],
    howToUseSteps: ["Ürünün ilk etiket fiyatını girin", "Uygulanacak indirim yüzdesini belirtin", "İsteğe bağlı olarak vergi veya ek sepet indirimi ekleyin", "Ödeyeceğiniz net tutarı ve toplam kazancınızı görün"]
  }
};
