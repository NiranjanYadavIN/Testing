import { LocalizedToolMeta } from "./pilot-translations";
import { EXCHANGE_1031_SEO_MAP } from "./exchange-1031-seo";

// ==========================================
// 9. DUTCH (nl) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_NL: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.nl,
  "loan-calculator": {
    name: "Lening & Hypotheek Calculator",
    description: "Bereken maandelijkse termijnen, totale rentekosten en het complete aflossingsschema voor persoonlijke leningen of hypotheken.",
    seoTitle: "Lening Calculator Online - Maandbedrag, Rente & Aflossing Berekenen",
    metaDescription: "Bereken de maandlasten van een lening of hypotheek. Inclusief aflossingstabel, totale rente en restschuldoverzicht.",
    h1Heading: "Lening & Aflossing Calculator Online",
    shortIntro: "Bereken nauwkeurig uw maandelijkse aflossingstermijn, de totale rentelast en het verloop van uw openstaande leenschuld.",
    features: [
      "Berekening van vaste maandelijkse annuïteiten",
      "Gedetailleerd aflossingsschema met uitsplitsing naar rente en aflossing",
      "Geschikt voor persoonlijke leningen, autoleningen en hypotheken",
      "Inzichtelijk overzicht van de totale financieringskosten"
    ],
    howToUseSteps: [
      "Voer het gewenste leenbedrag (de hoofdsom) in.",
      "Geef het jaarlijkse rentepercentage op.",
      "Kies de looptijd in jaren of maanden om de maandlast te berekenen."
    ]
  },
  "compound-interest-calculator": {
    name: "Samengestelde Rente Calculator (Rente-op-Rente)",
    description: "Bereken de exponentiële groei van uw beleggingen en spaargeld dankzij het rente-op-rente-effect en periodieke inleg.",
    seoTitle: "Samengestelde Rente Calculator Online - Rente op Rente & Vermogensopbouw",
    metaDescription: "Bereken het effect van samengestelde rente op uw spaargeld en beleggingen. Simuleer maandelijkse inleg, rendement en eindkapitaal.",
    h1Heading: "Samengestelde Rente & Vermogensgroei Calculator",
    shortIntro: "Ontdek de kracht van samengestelde interest en bekijk hoe uw vermogen op de lange termijn exponentieel groeit.",
    features: [
      "Simulatie met startkapitaal en regelmatige maandelijkse bijstortingen",
      "Verschillende opties voor rentebijschrijving (jaarlijks, maandelijks)",
      "Heldere scheiding tussen eigen inleg en opgebouwde renteopbrengsten",
      "Grafische projectie van de vermogensopbouw door de jaren heen"
    ],
    howToUseSteps: [
      "Voer uw startinleg of beginkapitaal in.",
      "Geef het maandelijkse inlegbedrag en het verwachte jaarlijkse rendement op.",
      "Kies de looptijd in jaren om het eindresultaat te bekijken."
    ]
  },
  "tip-calculator": {
    name: "Fooi Calculator & Rekening Splitsen",
    description: "Bereken eenvoudig de gepaste fooi in restaurants en cafés en splits de totale rekening eerlijk tussen alle tafelgenoten.",
    seoTitle: "Fooi Calculator Online - Fooi Berekenen & Rekening Eerlijk Delen",
    metaDescription: "Bereken de fooi voor het bedienend personeel en deel het totaalbedrag per persoon. Snel, nauwkeurig en met handige afrondingsoptie.",
    h1Heading: "Fooi Calculator & Rekening Splitser",
    shortIntro: "Bepaal direct de juiste fooi voor goede service en splits de rekening van een etentje moeiteloos en eerlijk per persoon.",
    features: [
      "Snelle selectie van standaard fooipercentages (10%, 15%, 20%) of eigen invoer",
      "Automatische verdeling van de totale som over het aantal personen",
      "Handige afrondingsfunctie voor gemakkelijke contante of pinbetalingen",
      "Overzichtelijke samenvatting: fooibedrag, totaalsom en bedrag per persoon"
    ],
    howToUseSteps: [
      "Vul het totale rekeningbedrag van het restaurant in.",
      "Selecteer het gewenste percentage aan fooi.",
      "Voer het aantal personen in om het te betalen bedrag per persoon te zien."
    ]
  },
  "salary-calculator": {
    name: "Bruto Netto Salaris Calculator",
    description: "Reken uw bruto salaris om naar een geschat netto salaris na aftrek van loonheffing, sociale premies en belastingen.",
    seoTitle: "Bruto Netto Calculator Online - Salaris, Loonbelasting & Netto Loon",
    metaDescription: "Bereken uw netto maandsalaris uit het bruto jaarloon of maandloon. Krijg inzicht in loonbelasting, premies en uw daadwerkelijke nettoloon.",
    h1Heading: "Bruto Netto Salaris Calculator",
    shortIntro: "Ontdek precies hoeveel geld u na aftrek van belastingen en sociale premies daadwerkelijk op uw bankrekening gestort krijgt.",
    features: [
      "Snelle omrekening tussen jaar-, maand-, week- en uurloon",
      "Inschatting van inhoudingen voor loonbelasting en sociale zekerheid",
      "Transparant overzicht van bruto versus netto inkomsten",
      "Ideaal hulpmiddel bij salarisonderhandelingen en nieuwe baanvoorstellen"
    ],
    howToUseSteps: [
      "Vul uw overeengekomen bruto maand- of jaarsalaris in.",
      "Pas eventuele persoonlijke heffingskortingen of aftrekposten aan.",
      "Bekijk direct het geschatte netto maandsalaris op uw loonstrook."
    ]
  },
  "roi-calculator": {
    name: "ROI Calculator (Return on Investment)",
    description: "Bereken het rendement op investering (ROI), de nettowinst en de financiële efficiëntie van projecten, bedrijven of marketingcampagnes.",
    seoTitle: "ROI Calculator Online - Return on Investment & Rendement Berekenen",
    metaDescription: "Bereken het Return on Investment (ROI) percentage en de nettowinst van investeringen, projecten en campagnes met standaardformules.",
    h1Heading: "ROI (Return on Investment) & Rendement Calculator",
    shortIntro: "Evalueer het financiële succes en het winstpercentage van elke investering, aankoop of marketinguitgave.",
    features: [
      "Directe berekening van het ROI-percentage (Return on Investment)",
      "Berekening van de behaalde nettowinst in geld",
      "Duidelijke vergelijking tussen de investeringskosten en de opbrengsten",
      "Betrouwbare standaardformule voor zakelijke en persoonlijke investeringen"
    ],
    howToUseSteps: [
      "Vul de totale kosten van de investering in.",
      "Voer de totale behaalde opbrengst of eindwaarde in.",
      "Bekijk direct het ROI-percentage en het nettowinstbedrag."
    ]
  }
};

// ==========================================
// 10. POLISH (pl) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_PL: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.pl,
  "loan-calculator": {
    name: "Kalkulator Kredytowy i Harmonogram Spłat",
    description: "Oblicz wysokość raty miesięcznej, całkowity koszt odsetek oraz pełny harmonogram spłaty kredytu gotówkowego lub hipotecznego.",
    seoTitle: "Kalkulator Kredytowy Online - Rata Kredytu, Odsetki i Harmonogram",
    metaDescription: "Oblicz miesięczną ratę kredytu gotówkowego lub hipotecznego. Zobacz całkowity koszt odsetek oraz szczegółowy harmonogram spłat.",
    h1Heading: "Kalkulator Kredytowy i Harmonogram Spłaty Online",
    shortIntro: "Precyzyjnie oszacuj wysokość miesięcznej raty, całkowitą kwotę odsetek do zapłaty oraz przebieg spłaty kapitału kredytu.",
    features: [
      "Obliczanie stałej miesięcznej raty równej (system annuitetowy)",
      "Szczegółowy harmonogram z rozbiciem na część kapitałową i odsetkową",
      "Obsługa kredytów gotówkowych, samochodowych i hipotecznych",
      "Przejrzyste zestawienie całkowitego kosztu finansowania"
    ],
    howToUseSteps: [
      "Wpisz wnioskowaną kwotę kredytu (kapitał początkowy).",
      "Podaj roczne oprocentowanie nominalne lub RRSO.",
      "Wybierz okres spłaty w latach lub miesiącach, aby poznać wysokość raty."
    ]
  },
  "compound-interest-calculator": {
    name: "Kalkulator Procentu Składanego (Kapitalizacja)",
    description: "Oblicz wykładniczy wzrost swoich oszczędności i inwestycji dzięki magii procentu składanego i regularnym dopłatom miesięcznym.",
    seoTitle: "Kalkulator Procentu Składanego Online - Oszczędzanie i Inwestycje",
    metaDescription: "Oblicz procent składany dla swoich oszczędności. Sprawdź zysk z lokat i inwestycji przy regularnych wpłatach miesięcznych i kapitalizacji.",
    h1Heading: "Kalkulator Procentu Składanego i Wzrostu Kapitału",
    shortIntro: "Przekonaj się, jak działa procent składany w budowaniu majątku i zobacz, jak Twój kapitał pomnaża się w długim horyzoncie czasowym.",
    features: [
      "Symulacja z kapitałem początkowym i regularnymi dopłatami miesięcznymi",
      "Elastyczny wybór częstotliwości kapitalizacji odsetek",
      "Czytelne rozróżnienie pomiędzy sumą wpłaconych środków a wypracowanym zyskiem",
      "Wykres prezentujący tempo przyrostu oszczędności z roku na rok"
    ],
    howToUseSteps: [
      "Wprowadź kwotę wpłaty początkowej (startowej).",
      "Wpisz wysokość miesięcznych dopłat oraz oczekiwaną roczną stopę zwrotu.",
      "Wskaż okres inwestycji w latach, aby zobaczyć końcowy stan majątku."
    ]
  },
  "tip-calculator": {
    name: "Kalkulator Napiwków i Dzielenia Rachunku",
    description: "Oblicz odpowiednią kwotę napiwku w restauracji oraz podziel całkowity rachunek równo między wszystkich uczestników spotkania.",
    seoTitle: "Kalkulator Napiwków Online - Dzielenie Rachunku w Restauracji",
    metaDescription: "Oblicz napiwek dla kelnera i podziel rachunek z restauracji na osoby. Szybkie, precyzyjne narzędzie z opcją zaokrąglania kwot.",
    h1Heading: "Kalkulator Napiwków i Podziału Rachunku",
    shortIntro: "Wylicz optymalny napiwek za dobrą obsługę i sprawiedliwie podziel koszt posiłku na każdego z przyjaciół przy stole.",
    features: [
      "Szybki wybór popularnych stawek napiwku (10%, 15%, 20%) lub własna wartość",
      "Automatyczny podział kwoty całkowitej przez liczbę osób",
      "Wygodna funkcja zaokrąglania sumy do pełnych złotych",
      "Przejrzyste podsumowanie: kwota napiwku, łączny rachunek i koszt na osobę"
    ],
    howToUseSteps: [
      "Wpisz łączną kwotę z paragonu lub rachunku.",
      "Wybierz procent napiwku, jaki chcesz zostawić obsłudze.",
      "Podaj liczbę osób, aby wyliczyć należność przypadającą na każdego."
    ]
  },
  "salary-calculator": {
    name: "Kalkulator Wynagrodzeń Brutto Netto",
    description: "Przelicz pensję brutto na kwotę netto «na rękę» po potrąceniu składek ZUS (emerytalna, rentowa, chorobowa) i zaliczki na podatek dochodowy (PIT).",
    seoTitle: "Kalkulator Wynagrodzeń Brutto Netto Online - Pensja na Rękę i ZUS",
    metaDescription: "Kalkulator wynagrodzeń: przelicz pensję z brutto na netto na rękę. Sprawdź składki ZUS, zaliczkę PIT oraz koszt pracodawcy.",
    h1Heading: "Kalkulator Wynagrodzeń Brutto Netto (Umowa o Pracę)",
    shortIntro: "Dowiedz się dokładnie, ile pieniędzy wpłynie na Twoje konto bankowe każdego miesiąca po odliczeniu obowiązkowych danin publicznych.",
    features: [
      "Błyskawiczne przeliczanie zarobków rocznych, miesięcznych i stawki godzinowej",
      "Szacowanie składek na ubezpieczenia społeczne, zdrowotne oraz podatku PIT",
      "Szczegółowe zestawienie różnic pomiędzy kwotą brutto a netto",
      "Niezastąpione narzędzie podczas rozmów rekrutacyjnych i negocjacji płacowych"
    ],
    howToUseSteps: [
      "Wpisz kwotę ustalonego wynagrodzenia brutto.",
      "Dopasuj ewentualne parametry podatkowe.",
      "Sprawdź wyliczoną kwotę netto pensji do wypłaty."
    ]
  },
  "roi-calculator": {
    name: "Kalkulator ROI (Zwrot z Inwestycji)",
    description: "Oblicz procentowy wskaźnik zwrotu z inwestycji (ROI), zysk netto oraz efektywność ekonomiczną przedsięwzięć i kampanii reklamowych.",
    seoTitle: "Kalkulator ROI Online - Obliczanie Zwrotu z Inwestycji i Zysku Netto",
    metaDescription: "Kalkulator wskaźnika ROI (Return on Investment). Oblicz opłacalność inwestycji, zysk netto i rentowność działań biznesowych i marketingowych.",
    h1Heading: "Kalkulator Wskaźnika ROI (Zwrotu z Inwestycji)",
    shortIntro: "Oceń opłacalność finansową i stopę zysku dla dowolnych inwestycji kapitałowych, zakupów biznesowych czy kampanii reklamowych.",
    features: [
      "Bezpośrednie wyliczanie wskaźnika ROI w ujęciu procentowym",
      "Kalkulacja zysku netto wygenerowanego przez inwestycję",
      "Przejrzyste zestawienie poniesionych nakładów finansowych i osiągniętych przychodów",
      "Standardowa formuła finansowa do podejmowania trafnych decyzji biznesowych"
    ],
    howToUseSteps: [
      "Wpisz całkowity koszt poniesiony na inwestycję.",
      "Wprowadź uzyskany łączny przychód lub wartość końcową przedsięwzięcia.",
      "Odczytaj wartość procentową wskaźnika ROI oraz kwotę zysku netto."
    ]
  }
};

// ==========================================
// 11. TURKISH (tr) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_TR: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.tr,
  "loan-calculator": {
    name: "Kredi Hesaplama & Ödeme Planı",
    description: "Konut kredisi, ihtiyaç kredisi ve taşıt kredisi için aylık taksit tutarını, toplam faiz maliyetini ve detaylı geri ödeme planını hesaplayın.",
    seoTitle: "Kredi Hesaplama Online - Aylık Taksit, Faiz ve Geri Ödeme Tablosu",
    metaDescription: "Online kredi hesaplama aracı. İhtiyaç, konut ve taşıt kredisi aylık taksit tutarı, toplam faiz ödemesi ve amortisman planı hesaplayın.",
    h1Heading: "Kredi Hesaplama ve Geri Ödeme Planı Aracı",
    shortIntro: "Çekmek istediğiniz kredinin aylık taksit miktarını, toplam faiz yükünü ve ana para ödeme seyrini şeffaf şekilde hesaplayın.",
    features: [
      "Eşit taksitli (anuiteli) aylık sabit ödeme tutarı hesaplama",
      "Ana para ve faiz ayrımını gösteren ayrıntılı amortisman tablosu",
      "İhtiyaç, konut, taşıt kredileri ve ticari finansmana uyumlu",
      "Kredinin toplam geri ödeme tutarının net karşılaştırması"
    ],
    howToUseSteps: [
      "Çekmek istediğiniz kredi tutarını (ana parayı) yazın.",
      "Banka tarafından uygulanan yıllık veya aylık faiz oranını girin.",
      "Vade süresini (ay veya yıl) belirleyerek aylık taksit tutarını görüntüleyin."
    ]
  },
  "compound-interest-calculator": {
    name: "Bileşik Faiz Hesaplama (Faizin Faizi)",
    description: "Düzenli aylık tasarruf ve birikimlerinizin bileşik faiz etkisiyle zaman içinde nasıl katlanarak büyüyeceğini simüle edin.",
    seoTitle: "Bileşik Faiz Hesaplama Online - Birikim ve Yatırım Getirisi",
    metaDescription: "Bileşik faiz getirisi hesaplama aracı. Aylık düzenli birikimler, mevduat faiz oranı ve yatırım vadesine göre gelecekteki servetinizi hesaplayın.",
    h1Heading: "Bileşik Faiz ve Birikim Büyümesi Hesaplama",
    shortIntro: "Bileşik getirinin finansal gücünden yararlanın ve düzenli yatırımlarınızın uzun vadede nasıl katlanacağını görün.",
    features: [
      "Başlangıç sermayesi ve düzenli aylık eklemelerle simülasyon",
      "Esnek faiz işletim sıklığı seçenekleri (aylık, yıllık)",
      "Yatırdığınız ana para ile kazanılan net faiz getirisinin belirgin ayrımı",
      "Yıllara göre birikim artışını gösteren grafiksel projeksiyon"
    ],
    howToUseSteps: [
      "Başlangıçta yatıracağınız ana para tutarını girin.",
      "Aylık ekleme tutarını ve beklenen yıllık faiz oranını yazın.",
      "Vade yılını seçerek toplam nihai birikim tutarını inceleyin."
    ]
  },
  "tip-calculator": {
    name: "Bahşiş Hesaplama & Hesap Paylaşımı (Alman Usulü)",
    description: "Restoran ve kafelerde uygun bahşiş tutarını hesaplayın ve toplam adisyon tutarını masadaki kişiler arasında eşit olarak paylaştırın.",
    seoTitle: "Bahşiş Hesaplama ve Hesap Bölme - Restoran Hesabı Alman Usulü",
    metaDescription: "Restoran bahşişi ve kişi başı hesap bölme aracı. Bahşiş oranını belirleyin, hesabı kişi sayısına göre adilce paylaştırın.",
    h1Heading: "Bahşiş ve Hesap Paylaşımı Hesaplama Aracı",
    shortIntro: "Garson veya servis için uygun bahşiş miktarını belirleyin ve toplam hesabı arkadaşlarınız arasında zahmetsizce eşit bölün.",
    features: [
      "Yaygın bahşiş yüzdeleri (%10, %15, %20) veya özel oran belirleme",
      "Toplam tutarın kişi sayısına göre otomatik eşit bölüşümü",
      "Nakit ve kart ödemelerini kolaylaştıran tutar yuvarlama özelliği",
      "Şeffaf döküm: bahşiş tutarı, genel toplam ve kişi başı düşen pay"
    ],
    howToUseSteps: [
      "Adisyondaki toplam hesap tutarını girin.",
      "Bırakmak istediğiniz bahşiş yüzdesini seçin.",
      "Kişi sayısını belirterek herkesin ödeyeceği tutarı öğrenin."
    ]
  },
  "salary-calculator": {
    name: "Brüt Net Maaş Hesaplama",
    description: "Brüt maaşınızı SGK primi, işsizlik sigortası ve gelir vergisi kesintilerinden sonra elinize geçecek net maaşa dönüştürün.",
    seoTitle: "Brüt Net Maaş Hesaplama Online - Net Ele Geçen Ücret ve Kesintiler",
    metaDescription: "Online brüt net maaş hesaplama. Brüt ücretten SGK işçi payı, gelir vergisi ve damga vergisi kesintileri sonrası net maaşı hesaplayın.",
    h1Heading: "Brüt Net Maaş ve Bordro Hesaplama Aracı",
    shortIntro: "Vergiler ve yasal kesintilerden sonra her ay banka hesabınıza yatacak olan net tutarı kuruşu kuruşuna öğrenin.",
    features: [
      "Yıllık, aylık, haftalık ve saatlik ücretler arasında hızlı dönüşüm",
      "SGK işçi kesintileri ve gelir vergisi dilimlerinin tahmini",
      "Brüt ve net gelir karşılaştırmasının şeffaf dökümü",
      "İş tekliflerini ve zam oranlarını değerlendirmek için mükemmel araç"
    ],
    howToUseSteps: [
      "Sözleşmedeki brüt aylık veya yıllık maaş tutarınızı girin.",
      "Gerekli vergi parametrelerini seçin.",
      "Hesabınıza yatacak tahmini net maaş tutarını hemen görün."
    ]
  },
  "roi-calculator": {
    name: "ROI Hesaplama (Yatırım Getirisi Oranı)",
    description: "Yatırımın geri dönüş oranını (ROI), elde edilen net kârı ve ticari ya da reklam harcamalarınızın kârlılık performansını hesaplayın.",
    seoTitle: "ROI Hesaplama Online - Return on Investment & Kârlılık Oranı",
    metaDescription: "Yatırım Getirisi (ROI) ve net kâr hesaplama aracı. Pazarlama kampanyaları, iş yatırımları ve sermaye projelerinin kârlılığını ölçün.",
    h1Heading: "ROI (Yatırım Getirisi) ve Kârlılık Hesaplama",
    shortIntro: "Herhangi bir ticari yatırımın, dijital reklam kampanyasının veya iş girişiminin finansal getirisini ve kâr oranını ölçümleyin.",
    features: [
      "Yüzdelik ROI (Return on Investment) değerinin doğrudan hesaplanması",
      "Girişimden elde edilen net parasal kârın hesaplanması",
      "Harcanan yatırım maliyeti ile kazanılan gelirin net karşılaştırması",
      "Stratejik iş kararları için standart finansal formül"
    ],
    howToUseSteps: [
      "Yatırım için harcanan toplam maliyet tutarını girin.",
      "Elde edilen toplam geliri veya yatırımın son değerini yazın.",
      "ROI yüzdesini ve kazanılan net kâr tutarını anında görün."
    ]
  }
};

// ==========================================
// 12. VIETNAMESE (vi) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_VI: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.vi,
  "loan-calculator": {
    name: "Tính Lãi Suất Vay & Trả Góp Ngân Hàng",
    description: "Tính số tiền trả góp hàng tháng, tổng tiền lãi phải trả và bảng lịch trình trả nợ gốc lãi chi tiết cho khoản vay mua nhà, mua xe.",
    seoTitle: "Tính Lãi Suất Vay Online - Trả Góp Hàng Tháng, Lãi Vay Mua Nhà & Xe",
    metaDescription: "Công cụ tính tiền lãi vay ngân hàng và lịch trả góp hàng tháng. Hỗ trợ tính theo dư nợ giảm dần hoặc dư nợ gốc ban đầu chính xác.",
    h1Heading: "Công Cụ Tính Lãi Vay & Lịch Trả Góp Ngân Hàng",
    shortIntro: "Tính toán chính xác số tiền bạn phải trả hàng tháng, tổng chi phí lãi suất và lộ trình trả hết nợ vay ngân hàng.",
    features: [
      "Tính số tiền thanh toán định kỳ hàng tháng theo phương thức trả góp cố định",
      "Bảng phân bổ chi tiết tách biệt phần trả nợ gốc và nợ lãi qua từng tháng",
      "Phù hợp cho vay mua nhà đất, vay mua ô tô và vay tiêu dùng cá nhân",
      "Biểu đồ trực quan so sánh tổng vốn vay và tiền lãi tích lũy"
    ],
    howToUseSteps: [
      "Nhập tổng số tiền cần vay ngân hàng.",
      "Nhập mức lãi suất vay năm (%/năm).",
      "Chọn thời hạn vay theo năm hoặc tháng để xem số tiền trả góp hàng tháng."
    ]
  },
  "compound-interest-calculator": {
    name: "Tính Lãi Kép & Tích Lũy Đầu Tư",
    description: "Tính toán sức mạnh của lãi kép và sự gia tăng tài sản theo thời gian từ khoản tiền gửi tiết kiệm và các khoản tích lũy định kỳ.",
    seoTitle: "Tính Lãi Kép Online - Lãi Mẹ Đẻ Lãi Con & Kế Hoạch Tích Lũy",
    metaDescription: "Công cụ tính lãi kép online. Dự toán giá trị tài sản trong tương lai từ tiền gửi ban đầu, số tiền tích lũy hàng tháng và lãi suất kỳ vọng.",
    h1Heading: "Máy Tính Lãi Kép & Tăng Trưởng Tài Sản Tích Lũy",
    shortIntro: "Khai thác sức mạnh kỳ diệu của lãi kép để lập kế hoạch tự do tài chính và hình dung số tiền tích lũy của bạn sau nhiều năm.",
    features: [
      "Mô phỏng với số vốn ban đầu và các khoản gửi góp thêm định kỳ hàng tháng",
      "Tùy chọn chu kỳ nhập lãi (hàng tháng, hàng quý, hàng năm)",
      "Phân định rõ ràng giữa tổng số tiền bạn tự nộp và phần tiền lãi sinh ra",
      "Biểu đồ thể hiện đà tăng trưởng tài sản theo từng năm"
    ],
    howToUseSteps: [
      "Nhập số vốn đầu tư hoặc tiền tiết kiệm ban đầu.",
      "Nhập số tiền dự định gửi thêm mỗi tháng và mức lãi suất năm kỳ vọng.",
      "Chọn thời gian đầu tư theo số năm để xem biểu đồ tăng trưởng tài sản."
    ]
  },
  "tip-calculator": {
    name: "Tính Tiền Tip & Chia Tiền Hóa Đơn (Campuchia)",
    description: "Tính tiền tip (tiền boa) cho nhân viên phục vụ và chia đều tổng hóa đơn ăn uống tại nhà hàng cho từng người trong nhóm.",
    seoTitle: "Tính Tiền Tip & Chia Hóa Đơn - Chia Đều Tiền Ăn Uống Theo Đầu Người",
    metaDescription: "Công cụ tính tiền boa (tip) và chia hóa đơn ăn uống nhà hàng theo đầu người nhanh chóng, công bằng kèm tính năng làm tròn số tiền.",
    h1Heading: "Công Cụ Tính Tiền Tip & Chia Hóa Đơn Nhà Hàng",
    shortIntro: "Tính nhanh số tiền boa hợp lý cho dịch vụ và chia đều tiền ăn uống cho từng bạn bè trong nhóm mà không cần bấm máy tính phức tạp.",
    features: [
      "Các mức phần trăm tip gợi ý nhanh (10%, 15%, 20%) hoặc tự nhập",
      "Tự động chia đều tổng chi phí theo số lượng người tham gia",
      "Tính năng làm tròn số tiền giúp thanh toán tiền mặt hoặc chuyển khoản dễ dàng",
      "Bảng tóm tắt rõ ràng: tiền tip, tổng thanh toán và phần tiền mỗi người"
    ],
    howToUseSteps: [
      "Nhập tổng số tiền ghi trên hóa đơn nhà hàng.",
      "Chọn tỷ lệ phần trăm tiền tip bạn muốn gửi tặng.",
      "Nhập số lượng người để xem số tiền mỗi cá nhân cần đóng góp."
    ]
  },
  "salary-calculator": {
    name: "Tính Lương Gross sang Net (Lương Thực Nhận)",
    description: "Quy đổi lương Gross sang Net sau khi trừ các khoản đóng bảo hiểm xã hội (BHXH, BHYT, BHTN) và thuế thu nhập cá nhân (TNCN).",
    seoTitle: "Tính Lương Gross Sang Net Chuẩn - Thuế TNCN & Bảo Hiểm Xã Hội",
    metaDescription: "Công cụ tính lương Gross sang Net và Net sang Gross online chuẩn xác. Xem chi tiết mức đóng BHXH, BHYT, BHTN và thuế TNCN hàng tháng.",
    h1Heading: "Công Cụ Quy Đổi Lương Gross Sang Net",
    shortIntro: "Biết chính xác số tiền lương thực tế sẽ được chuyển về tài khoản ngân hàng của bạn sau khi trừ các khoản bảo hiểm bắt buộc và thuế TNCN.",
    features: [
      "Chuyển đổi linh hoạt giữa mức thu nhập năm, tháng và lương theo giờ",
      "Ước tính các mức trích đóng bảo hiểm bắt buộc và giảm trừ gia cảnh thuế TNCN",
      "Bảng đối chiếu minh bạch giữa tổng chi phí lương và tiền lương thực nhận",
      "Hỗ trợ đắc lực trong quá trình đàm phán mức lương khi phỏng vấn xin việc"
    ],
    howToUseSteps: [
      "Nhập mức lương Gross thỏa thuận trên hợp đồng lao động.",
      "Điều chỉnh số người phụ thuộc giảm trừ gia cảnh nếu có.",
      "Xem kết quả số tiền lương Net thực nhận về tay."
    ]
  },
  "roi-calculator": {
    name: "Tính ROI (Tỷ Suất Hoàn Vốn Đầu Tư)",
    description: "Tính tỷ lệ hoàn vốn đầu tư (ROI), lợi nhuận ròng và hiệu quả sinh lời của các dự án kinh doanh, bất động sản hoặc chiến dịch marketing.",
    seoTitle: "Tính ROI Online - Tỷ Suất Hoàn Vốn Đầu Tư & Lợi Nhuận Ròng",
    metaDescription: "Công cụ tính chỉ số ROI (Return on Investment) và lợi nhuận ròng. Đánh giá hiệu quả các chiến dịch quảng cáo và dự án đầu tư kinh doanh.",
    h1Heading: "Công Cụ Tính ROI (Tỷ Suất Sinh Lời Đầu Tư)",
    shortIntro: "Đo lường mức độ hiệu quả tài chính và tỷ lệ phần trăm sinh lời của bất kỳ khoản vốn đầu tư, chi phí quảng cáo hay hoạt động kinh doanh nào.",
    features: [
      "Tính toán trực tiếp chỉ số hoàn vốn ROI dưới dạng phần trăm",
      "Xác định chính xác số tiền lãi ròng thực tế tạo ra từ khoản đầu tư",
      "So sánh trực quan giữa tổng chi phí bỏ ra và tổng doanh thu thu về",
      "Công thức tài chính tiêu chuẩn phục vụ cho các quyết định đầu tư đúng đắn"
    ],
    howToUseSteps: [
      "Nhập tổng số vốn đầu tư ban đầu hoặc chi phí đã chi ra.",
      "Nhập tổng doanh thu thu về hoặc giá trị hiện tại của khoản đầu tư.",
      "Xem ngay tỷ lệ phần trăm ROI và số tiền lợi nhuận ròng đạt được."
    ]
  }
};

// ==========================================
// 13. KOREAN (ko) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_KO: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.ko,
  "loan-calculator": {
    name: "대출 이자 계산기 & 원리금 균등상환",
    description: "주택담보대출, 전세자금대출, 신용대출의 월 상환금액, 총 이자비용 및 원리금균등·원금균등 상환 스케줄 표를 계산합니다.",
    seoTitle: "대출 이자 계산기 - 월 상환금액, 원리금균등 및 상환일정표",
    metaDescription: "대출 원리금 및 이자 계산기. 주택담보대출, 전세대출, 신용대출의 월 납입금, 총 이자 합계 및 회차별 대출 상환 스케줄을 제공합니다.",
    h1Heading: "대출 이자 및 월 상환금 계산기",
    shortIntro: "대출 원금, 연이자율, 대출 기간을 입력하여 매월 갚아야 하는 원금과 이자 및 총 대출비용을 정확하게 시뮬레이션하세요.",
    features: [
      "원리금균등분할상환 방식에 따른 매월 고정 상환액 계산",
      "원금과 이자 납입 비중을 한눈에 보여주는 상세 상환 계획표",
      "주택담보대출, 전세대출, 신용대출 및 자동차 할부금융 지원",
      "총 상환금액과 누적 이자 부담액의 명확한 비교 분석"
    ],
    howToUseSteps: [
      "대출받고자 하는 대출 원금(총 대출액)을 입력합니다.",
      "적용되는 연 이자율(%)을 입력합니다.",
      "대출 기간(년 또는 개월)을 선택하여 매월 납입할 상환금을 계산합니다."
    ]
  },
  "compound-interest-calculator": {
    name: "복리 계산기 (적금·투자 복리이자 시뮬레이션)",
    description: "매월 적립하는 투자금과 예치금에 복리 효과가 적용되었을 때 미래 자산이 얼마나 불어나는지 시간대별로 계산합니다.",
    seoTitle: "복리 계산기 온라인 - 적금 복리이자, 투자 수익률 및 자산 증식",
    metaDescription: "복리의 마법으로 미래 자산을 계산하는 복리 계산기. 초기 투자금, 월 적립액, 예상 연수익률을 통해 미래의 만기 수령액을 확인하세요.",
    h1Heading: "복리 계산기 & 적립식 자산 형성 시뮬레이터",
    shortIntro: "아인슈타인이 극찬한 복리 효과를 활용하여 장기 투자와 저축을 통해 형성될 자산의 미래 가치를 시뮬레이션합니다.",
    features: [
      "초기 원금과 매월 정기 납입액을 결합한 자산 증식 시뮬레이션",
      "복리 주기 설정 지원 (월복리, 연복리 등)",
      "원금 총액(내가 넣은 돈)과 복리 이자 수익의 시각적 분리 표시",
      "연도별 자산 성장 추이를 한눈에 파악할 수 있는 그래프 제공"
    ],
    howToUseSteps: [
      "시작 시점의 초기 투자 원금을 입력합니다.",
      "매월 정기적으로 적립할 금액과 예상 연 수익률(%)을 입력합니다.",
      "투자 기간(년)을 선택하여 최종 만기 자산 총액을 확인합니다."
    ]
  },
  "tip-calculator": {
    name: "팁 계산기 & 더치페이(N빵) 계산기",
    description: "해외 식당이나 서비스 이용 시 적절한 팁 금액을 계산하고, 모임이나 식사 후 총 결제 금액을 인원수대로 공평하게 분할 계산합니다.",
    seoTitle: "팁 계산기 & 더치페이 계산기 - 해외 식당 팁 및 N분의 1 분할",
    metaDescription: "해외여행 필수 팁 계산기 및 모임 식사비 더치페이(N분의 1) 계산 도구. 팁 비율 설정 및 1인당 지불 금액을 즉시 확인하세요.",
    h1Heading: "팁 계산기 및 모임 정산(더치페이) 계산기",
    shortIntro: "상황에 맞는 매너 있는 팁 금액을 계산하고, 친구들과의 식사 비용을 1원 단위까지 공평하게 1인당 금액으로 계산합니다.",
    features: [
      "자주 사용하는 기본 팁 비율(10%, 15%, 20%) 및 직접 입력 옵션",
      "참여 인원수에 따른 1인당 부담금 자동 분할 계산",
      "현금 정산이나 계좌이체를 편리하게 해주는 금액 올림/내림 기능",
      "영수증 금액, 팁 총액, 최종 결제액 및 1인당 금액의 일목요연한 정리"
    ],
    howToUseSteps: [
      "영수증의 총 청구 금액을 입력합니다.",
      "지급하고자 하는 팁 비율(%)을 선택합니다.",
      "함께한 인원수를 입력하여 각자 지불해야 할 1인당 금액을 확인합니다."
    ]
  },
  "salary-calculator": {
    name: "연봉 실수령액 계산기 (세전 세후 급여)",
    description: "연봉 및 월급의 세전 금액에서 4대 보험(국민연금, 건강보험, 고용보험)과 소득세를 제외한 실제 통장 입금 실수령액을 계산합니다.",
    seoTitle: "연봉 실수령액 계산기 - 4대 보험료, 근로소득세 및 세후 월급",
    metaDescription: "연봉을 세후 실수령액으로 변환하는 급여 계산기. 국민연금, 건강보험, 장기요양, 고용보험 및 근로소득세 공제액을 정확하게 계산합니다.",
    h1Heading: "연봉 실수령액 및 세후 월급 계산기",
    shortIntro: "근로계약서 상의 세전 연봉에서 법정 4대 보험료와 세금을 공제한 뒤 매월 통장에 실제로 찍히는 실수령액을 확인하세요.",
    features: [
      "연봉, 월급, 주급, 시급 간의 상호 환산 및 비교 기능",
      "4대 보험료(국민연금, 건강보험, 장기요양, 고용보험) 공제액 자동 추정",
      "세전 총급여와 세후 실수령액의 명확한 비교 분석",
      "이직 협상, 연봉 협상 및 취업 준비 시 유용한 필수 도구"
    ],
    howToUseSteps: [
      "계약된 세전 연봉 또는 세전 월급을 입력합니다.",
      "부양가족 수 등 공제 관련 조건을 필요에 따라 설정합니다.",
      "매월 내 통장에 들어오는 예상 실수령액을 확인합니다."
    ]
  },
  "roi-calculator": {
    name: "ROI 계산기 (투자자본수익률 및 투자회수율)",
    description: "투자 수익률(ROI), 순수익 금액, 사업 및 마케팅 광고 집행에 대한 자본 회수 효율성을 정확하게 계산합니다.",
    seoTitle: "ROI 계산기 - 투자수익률 (Return on Investment) 및 순이익 계산",
    metaDescription: "투자수익률(ROI) 온라인 계산기. 마케팅 캠페인, 신규 사업 프로젝트, 주식 및 부동산 투자의 순이익과 ROI 비율을 계산하세요.",
    h1Heading: "ROI (투자자본수익률) 및 사업 채산성 계산기",
    shortIntro: "투입된 비용 대비 창출된 재무적 성과와 순이익을 퍼센트(%)로 정량화하여 투자의 타당성을 객관적으로 평가합니다.",
    features: [
      "투자수익률(ROI) 퍼센트 수치의 즉각적인 산출",
      "투자를 통해 창출된 순수익(총수익 - 총비용) 금액 계산",
      "투입된 자본과 회수된 성과 간의 엄밀한 재무적 비교",
      "신규 프로젝트 투자, 광고 마케팅, 자산 운용에 폭넓게 활용 가능"
    ],
    howToUseSteps: [
      "투자에 소요된 총비용(투자 원금)을 입력합니다.",
      "투자를 통해 발생한 총수익(매출 또는 회수 금액)을 입력합니다.",
      "계산된 ROI 비율과 최종 순수익 금액을 확인합니다."
    ]
  }
};

// ==========================================
// 14. ARABIC (ar) - Batch 6.2
// ==========================================
export const FINANCE_TOOLS_6_2_AR: Record<string, Partial<LocalizedToolMeta>> = {
  "1031-exchange-calculator": EXCHANGE_1031_SEO_MAP.ar,
  "loan-calculator": {
    name: "حاسبة القروض والتمويل العقاري",
    description: "احسب القسط الشهري، إجمالي فوائد التمويل، وجدول سداد أصل الدين والفوائد للقروض الشخصية والعقارية وقروض السيارات.",
    seoTitle: "حاسبة القروض والتمويل أونلاين - القسط الشهري وجدول السداد",
    metaDescription: "حاسبة قروض وتمويل عقاري دقيقة. احسب القسط الشهري للتمويل، إجمالي الفوائد، وجدول إهلاك وسداد القرض الشخصي أو العقاري.",
    h1Heading: "حاسبة القروض والتمويل وجدول سداد الأقساط",
    shortIntro: "احسب بدقة متناهية قيمة القسط الشهري المترتب على تمويلك، وإجمالي الأرباح أو الفوائد، وخطة سداد الرصيد المتبقي.",
    features: [
      "حساب القسط الشهري الثابت وفق نظام الأقساط المتساوية (نظام الاستهلاك)",
      "جدول استهلاك تفصيلي يوضح حصة أصل القرض وحصة الفوائد في كل قسط",
      "دعم التمويل العقاري، القروض الشخصية، وتمويل شراء السيارات",
      "مقارنة واضحة بين التكلفة الإجمالية ومبلغ التمويل الأساسي"
    ],
    howToUseSteps: [
      "أدخل إجمالي مبلغ القرض أو التمويل المطلوب.",
      "حدد نسبة الفائدة السنوية أو هامش الربح السنوي.",
      "اختر مدة السداد بالسنوات أو الأشهر لاحتساب القسط الشهري."
    ]
  },
  "compound-interest-calculator": {
    name: "حاسبة الفائدة المركبة والأرباح التراكمية",
    description: "احسب قوة الفائدة المركبة ونمو استثماراتك ومدخراتك عبر الزمن من خلال الإيداعات الدورية وعوائد الاستثمار المتراكمة.",
    seoTitle: "حاسبة الفائدة المركبة أونلاين - نمو الاستثمارات والمدخرات",
    metaDescription: "حاسبة الفائدة المركبة والعوائد التراكمية. احسب القيمة المستقبلية لاستثماراتك ومدخراتك مع الإيداعات الشهرية ونسب الأرباح.",
    h1Heading: "حاسبة الفائدة المركبة ونمو الثروة الاستثمارية",
    shortIntro: "استفد من قوة النمو التراكمي في التخطيط لاستقلالك المالي وشاهد كيف تتضاعف أموالك على المدى الطويل بشكل أسي.",
    features: [
      "محاكاة تجمع بين رأس المال المبدئي والمساهمات الشهرية المنتظمة",
      "خيارات مرنة لفترات تكرار إضافة الأرباح (شهرياً، سنوياً)",
      "توضيح جلي للفرق بين إجمالي المبالغ المدفوعة من جيبك والأرباح المولدة",
      "رسم بياني يوضح مسار نمو رأس المال سنة بعد سنة"
    ],
    howToUseSteps: [
      "أدخل مبلغ رأس المال المبدئي أو الإيداع الأول.",
      "حدد مبلغ التوفير الشهري ونسبة العائد السنوي المتوقعة.",
      "اختر مدة الاستثمار بالسنوات لمشاهدة إجمالي رأس المال المتراكم."
    ]
  },
  "tip-calculator": {
    name: "حاسبة البقشيش وتقسيم الفاتورة",
    description: "احسب الإكرامية (البقشيش) المناسبة لخدمة المطاعم وقسم إجمالي الفاتورة بالتساوي والعدل بين جميع الأصدقاء.",
    seoTitle: "حاسبة البقشيش وتقسيم الفاتورة أونلاين - تقسيم حساب المطعم",
    metaDescription: "حاسبة البقشيش وتقسيم فاتورة المطعم على الأشخاص. احسب الإكرامية وقسم الحساب بسهولة ودقة مع ميزة تقريب الكسور.",
    h1Heading: "حاسبة البقشيش وتقسيم الفاتورة بين الأشخاص",
    shortIntro: "حدد قيمة الإكرامية اللائقة بجودة الخدمة وقسم حساب وجبة المطعم بالتساوي بين جميع المرافقين دون أي عناء حسابي.",
    features: [
      "خيارات سريعة لنسب البقشيش المعتادة (10%، 15%، 20%) أو كتابة نسبة مخصصة",
      "تقسيم فوري وإجمالي للحساب بناءً على عدد الأشخاص المشاركين",
      "خاصية تقريب المبالغ لتسهيل الدفع النقدي أو التحويل الإلكتروني",
      "تفصيل شامل: مبلغ البقشيش، الفاتورة الإجمالية، والمبلغ المستحق على كل فرد"
    ],
    howToUseSteps: [
      "أدخل المبلغ الإجمالي المدون في فاتورة المطعم.",
      "اختر نسبة البقشيش المئوية التي ترغب في تركها.",
      "حدد عدد الأشخاص لمعرفة نصيب كل فرد من الحساب."
    ]
  },
  "salary-calculator": {
    name: "حاسبة الراتب الصافي والإجمالي",
    description: "حوّل راتبك الإجمالي إلى الراتب الصافي الفعلي بعد خصم التأمينات الاجتماعية والضرائب والاستقطاعات الرسمية.",
    seoTitle: "حاسبة الراتب الصافي من الإجمالي أونلاين - مسير الرواتب والخصومات",
    metaDescription: "احسب الراتب الصافي المستلم بعد خصم التأمينات والضرائب من الراتب الإجمالي. تعرف على مستحقاتك الشهرية والسنوية بدقة.",
    h1Heading: "حاسبة الراتب الصافي ومسير الرواتب",
    shortIntro: "اعرف بدقة المبلغ المالي الفعلي الذي سيتم إيداعه في حسابك المصرفي شهرياً بعد خصم التزامات التأمين والضرائب.",
    features: [
      "تحويل سريع بين الراتب السنوي والشهري والأسبوعي والأجر بالساعة",
      "تقدير استقطاعات التأمينات الاجتماعية والتقاعد وضريبة الدخل",
      "مقارنة شفافة وواضحة بين الراتب الأساسي الإجمالي والصافي في اليد",
      "أداة لا غنى عنها عند التفاوض على عروض العمل والزيادات السنوية"
    ],
    howToUseSteps: [
      "أدخل الراتب الإجمالي المتفق عليه (شهرياً أو سنوياً).",
      "حدد خيارات الاستقطاع المطبقة في نظامك الوظيفي.",
      "اطلع على قيمة الراتب الصافي المقدر تحويله إلى حسابك."
    ]
  },
  "roi-calculator": {
    name: "حاسبة العائد على الاستثمار (ROI)",
    description: "احسب نسبة العائد على الاستثمار (ROI)، وصافي الربح المالي، ومعدل كفاءة المشاريع التجارية والحملات التسويقية.",
    seoTitle: "حاسبة العائد على الاستثمار ROI أونلاين - حساب الأرباح والجدوى",
    metaDescription: "احسب العائد على الاستثمار (Return on Investment) والأرباح الصافية للمشاريع التجارية والحملات الإعلانية بمعادلات مالية دقيقة.",
    h1Heading: "حاسبة العائد على الاستثمار (ROI) والأرباح الصافية",
    shortIntro: "قم بقياس النجاح المالي ومعدل الربحية التنافسي لأي استثمار رأسمالي، أو مشروع تجاري، أو حملة تسويقية رقمية.",
    features: [
      "احتساب مباشر للنسبة المئوية لمعدل العائد على الاستثمار (ROI)",
      "حساب صافي الأرباح المالية الناتجة عن المشروع بدقة",
      "مقارنة مالية دقيقة ومباشرة بين التكاليف المستثمرة والإيرادات المحققة",
      "صيغة مالية قياسية معتمدة لاتخاذ قرارات استثمارية مدروسة"
    ],
    howToUseSteps: [
      "أدخل التكلفة الإجمالية للاستثمار أو رأس المال المنفق.",
      "أدخل إجمالي الإيرادات أو القيمة النهائية المحققة من الاستثمار.",
      "شاهد نسبة الـ ROI المئوية ومبلغ صافي الأرباح المحققة فوراً."
    ]
  }
};
