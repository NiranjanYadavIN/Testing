import { LanguageCode } from "./config";

export interface ToolsLocalizationBatch15 {
  // AmazonFbaCalculator
  verifiedFormulas: string;
  storageSeason: string;
  monthsInStorage: string;
  copyFullFbaReport: string;
  amazonFba: string;
  targetMode: string;

  // MonetagCpmCalculator
  configureAdPlacements: string;
  smartlinksProTip: string;
  revenueProjectionForecasts: string;
  bypassIosLimitsWithIpp: string;
  geographicTargetingOptimization: string;
  tier3TargetingDesc: string;

  // FirebasePricingCalculator
  sparkFreeTierNotice: string;
  blazeOverageNotice: string;

  // CurlToFetchConverter
  apiConverterBadge: string;
  apiConverter?: string;

  // GlassmorphismGenerator
  glassmorphismHeading: string;
  glassmorphism?: string;

  // HtmlFormatter
  formatOrMinifyBlock: string;
  formatOrMinifyThisBlock?: string;

  // SvgVectorStudio
  homeButtonPlaceholder: string;
  homeButton?: string;

  // TextLineCounter
  increment: string;

  // Batch 15 tools
  noItemsAssigned: string;
  tinyTitle: string;
  siteTitleHeader: string;
  cosmicPlanetaryShield: string;
  hyperlinksParsedAuto: string;
  testInNewTab: string;
}

export const TOOLS_LOCALIZATION_BATCH15: Record<LanguageCode, ToolsLocalizationBatch15> = {
  // 1. English (en)
  en: {
    verifiedFormulas: "Verified Formulas",
    storageSeason: "Storage Season",
    monthsInStorage: "Months in Storage",
    copyFullFbaReport: "Copy Full FBA Report",
    amazonFba: "Amazon FBA",
    targetMode: "Target Mode",
    configureAdPlacements: "Configure Ad Placements",
    smartlinksProTip: "Pro Tip: For high volume social traffic, direct Smartlinks can boost cumulative eCPMs significantly!",
    revenueProjectionForecasts: "Revenue Projection Forecasts",
    bypassIosLimitsWithIpp: "Bypass iOS Limits with IPP",
    geographicTargetingOptimization: "Geographic Targeting Optimization",
    tier3TargetingDesc: "If your traffic comes heavily from Tier 3 countries (India, Indonesia, South Asia), push your volume higher by utilizing high-paying Smartlink redirects in content files or download pages. Advertisers pay incredible premiums on CPI (Cost-Per-Install) offers in these regions.",
    sparkFreeTierNotice: "Great! Your configured usage fits perfectly inside the Firebase Spark Free Tier limits. You would pay $0.00 on Firebase without needing to enter a card.",
    blazeOverageNotice: "Your monthly usage has crossed Spark limits. On the Blaze Pay-As-You-Go Plan, you only pay for what you use above the free tier. Check the Cost Optimization tab to reduce Firestore Reads/Writes.",
    apiConverterBadge: "API Converter",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Format or minify this block",
    homeButtonPlaceholder: "Home Button",
    increment: "Increment",
    noItemsAssigned: "No items assigned",
    tinyTitle: "Tiny Title",
    siteTitleHeader: "Site Title Header",
    cosmicPlanetaryShield: "Cosmic Planetary Shield",
    hyperlinksParsedAuto: "Hyperlinks are parsed automatically",
    testInNewTab: "Test in New Tab",
  },

  // 2. Spanish (es)
  es: {
    verifiedFormulas: "Fórmulas verificadas",
    storageSeason: "Temporada de almacenamiento",
    monthsInStorage: "Meses en almacenamiento",
    copyFullFbaReport: "Copiar informe FBA completo",
    amazonFba: "Amazon FBA",
    targetMode: "Modo objetivo",
    configureAdPlacements: "Configurar ubicaciones de anuncios",
    smartlinksProTip: "Consejo profesional: Para tráfico social de alto volumen, los Smartlinks directos pueden aumentar significativamente los eCPM acumulados.",
    revenueProjectionForecasts: "Previsiones de proyección de ingresos",
    bypassIosLimitsWithIpp: "Superar límites de iOS con IPP",
    geographicTargetingOptimization: "Optimización de segmentación geográfica",
    tier3TargetingDesc: "Si su tráfico proviene principalmente de países de Nivel 3 (India, Indonesia, Asia del Sur), aumente su volumen utilizando redirecciones Smartlink bien remuneradas en archivos de contenido o páginas de descarga. Los anunciantes pagan primas excelentes en ofertas CPI en estas regiones.",
    sparkFreeTierNotice: "¡Excelente! Su uso configurado encaja perfectamente dentro de los límites gratuitos del plan Spark de Firebase. Pagará $0.00 en Firebase sin necesidad de ingresar una tarjeta.",
    blazeOverageNotice: "Su uso mensual ha superado los límites de Spark. En el plan Blaze Pay-As-You-Go, solo paga por lo que usa por encima del nivel gratuito. Consulte la pestaña Optimización de costos para reducir lecturas/escrituras de Firestore.",
    apiConverterBadge: "Conversor de API",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Formatear o minificar este bloque",
    homeButtonPlaceholder: "Botón de inicio",
    increment: "Incrementar",
    noItemsAssigned: "Sin elementos asignados",
    tinyTitle: "Título diminuto",
    siteTitleHeader: "Encabezado del título del sitio",
    cosmicPlanetaryShield: "Escudo Planetario Cósmico",
    hyperlinksParsedAuto: "Los hipervínculos se analizan automáticamente",
    testInNewTab: "Probar en pestaña nueva",
  },

  // 3. Portuguese (pt)
  pt: {
    verifiedFormulas: "Fórmulas verificadas",
    storageSeason: "Temporada de armazenamento",
    monthsInStorage: "Meses em armazenamento",
    copyFullFbaReport: "Copiar relatório FBA completo",
    amazonFba: "Amazon FBA",
    targetMode: "Modo de destino",
    configureAdPlacements: "Configurar posicionamentos de anúncios",
    smartlinksProTip: "Dica profissional: Para tráfego social de alto volume, Smartlinks diretos podem aumentar significativamente os eCPMs cumulativos!",
    revenueProjectionForecasts: "Previsões de projeção de receita",
    bypassIosLimitsWithIpp: "Contornar limites do iOS com IPP",
    geographicTargetingOptimization: "Otimização de segmentação geográfica",
    tier3TargetingDesc: "Se o seu tráfego vem predominantemente de países Tier 3 (Índia, Indonésia, Sul da Ásia), aumente seu volume utilizando redirecionamentos Smartlink de alta remuneração em arquivos de conteúdo ou páginas de download. Os anunciantes pagam excelentes prêmios em ofertas CPI nessas regiões.",
    sparkFreeTierNotice: "Ótimo! O uso configurado cabe perfeitamente nos limites gratuitos do plano Spark do Firebase. Você pagará $0.00 no Firebase sem precisar inserir um cartão.",
    blazeOverageNotice: "Seu uso mensal ultrapassou os limites do Spark. No Plano Blaze Pay-As-You-Go, você paga apenas pelo que usar acima do nível gratuito. Verifique a guia Otimização de Custos para reduzir leituras/gravações do Firestore.",
    apiConverterBadge: "Conversor de API",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Formatar ou minificar este bloco",
    homeButtonPlaceholder: "Botão de início",
    increment: "Incrementar",
    noItemsAssigned: "Nenhum item atribuído",
    tinyTitle: "Título minúsculo",
    siteTitleHeader: "Cabeçalho do título do site",
    cosmicPlanetaryShield: "Escudo Planetário Cósmico",
    hyperlinksParsedAuto: "Os hiperlinks são analisados automaticamente",
    testInNewTab: "Testar em nova aba",
  },

  // 4. German (de)
  de: {
    verifiedFormulas: "Verifizierte Formeln",
    storageSeason: "Lagerungssaison",
    monthsInStorage: "Monate im Lager",
    copyFullFbaReport: "Vollständigen FBA-Bericht kopieren",
    amazonFba: "Amazon FBA",
    targetMode: "Zielmodus",
    configureAdPlacements: "Werbeplatzierungen konfigurieren",
    smartlinksProTip: "Profi-Tipp: Bei hohem Social-Media-Traffic können direkte Smartlinks die kumulativen eCPMs deutlich steigern!",
    revenueProjectionForecasts: "Umsatzprognosen und Hochrechnungen",
    bypassIosLimitsWithIpp: "iOS-Limits mit IPP umgehen",
    geographicTargetingOptimization: "Optimierung des geografischen Targetings",
    tier3TargetingDesc: "Wenn Ihr Traffic hauptsächlich aus Tier-3-Ländern (Indien, Indonesien, Südasien) stammt, steigern Sie Ihr Volumen durch gut bezahlte Smartlink-Weiterleitungen in Inhaltsdateien oder Download-Seiten. Werbetreibende zahlen in diesen Regionen hervorragende Prämien für CPI-Angebote.",
    sparkFreeTierNotice: "Großartig! Ihre konfigurierte Nutzung passt perfekt in die kostenlosen Spark-Tariflimits von Firebase. Sie zahlen 0,00 $ bei Firebase, ohne eine Karte eingeben zu müssen.",
    blazeOverageNotice: "Ihre monatliche Nutzung hat die Spark-Limits überschritten. Beim Blaze Pay-As-You-Go-Plan zahlen Sie nur für das, was Sie über die Freigrenze hinaus nutzen. Prüfen Sie den Tab Kostenoptimierung, um Firestore-Lese-/Schreibvorgänge zu reduzieren.",
    apiConverterBadge: "API-Konverter",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Diesen Block formatieren oder minifizieren",
    homeButtonPlaceholder: "Startseite-Schaltfläche",
    increment: "Inkrementieren",
    noItemsAssigned: "Keine Elemente zugewiesen",
    tinyTitle: "Winziger Titel",
    siteTitleHeader: "Website-Titel-Kopfzeile",
    cosmicPlanetaryShield: "Kosmischer Planetenschild",
    hyperlinksParsedAuto: "Hyperlinks werden automatisch analysiert",
    testInNewTab: "In neuem Tab testen",
  },

  // 5. French (fr)
  fr: {
    verifiedFormulas: "Formules vérifiées",
    storageSeason: "Saison de stockage",
    monthsInStorage: "Mois en stockage",
    copyFullFbaReport: "Copier le rapport FBA complet",
    amazonFba: "Amazon FBA",
    targetMode: "Mode cible",
    configureAdPlacements: "Configurer les emplacements publicitaires",
    smartlinksProTip: "Conseil de pro: Pour un trafic social à fort volume, les Smartlinks directs peuvent augmenter considérablement les eCPM cumulés !",
    revenueProjectionForecasts: "Prévisions de projection des revenus",
    bypassIosLimitsWithIpp: "Contourner les limites d'iOS avec IPP",
    geographicTargetingOptimization: "Optimisation du ciblage géographique",
    tier3TargetingDesc: "Si votre trafic provient principalement de pays de niveau 3 (Inde, Indonésie, Asie du Sud), augmentez votre volume en utilisant des redirections Smartlink bien rémunérées dans les fichiers de contenu ou les pages de téléchargement. Les annonceurs paient d'excellentes primes sur les offres CPI dans ces régions.",
    sparkFreeTierNotice: "Génial ! Votre utilisation configurée s'intègre parfaitement dans les limites du forfait gratuit Firebase Spark. Vous paieriez 0,00 $ sur Firebase sans carte bancaire.",
    blazeOverageNotice: "Votre utilisation mensuelle a dépassé les limites de Spark. Avec le forfait Blaze Pay-As-You-Go, vous ne payez que ce que vous utilisez au-delà du niveau gratuit. Consultez l'onglet Optimisation des coûts pour réduire les lectures/écritures Firestore.",
    apiConverterBadge: "Convertisseur d'API",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Formater ou minifier ce bloc",
    homeButtonPlaceholder: "Bouton d'accueil",
    increment: "Incrémenter",
    noItemsAssigned: "Aucun élément attribué",
    tinyTitle: "Titre minuscule",
    siteTitleHeader: "En-tête de titre du site",
    cosmicPlanetaryShield: "Bouclier Planétaire Cosmique",
    hyperlinksParsedAuto: "Les hyperliens sont analysés automatiquement",
    testInNewTab: "Tester dans un nouvel onglet",
  },

  // 6. Italian (it)
  it: {
    verifiedFormulas: "Formule verificate",
    storageSeason: "Stagione di stoccaggio",
    monthsInStorage: "Mesi di stoccaggio",
    copyFullFbaReport: "Copia report FBA completo",
    amazonFba: "Amazon FBA",
    targetMode: "Modalità obiettivo",
    configureAdPlacements: "Configura posizionamenti pubblicitari",
    smartlinksProTip: "Suggerimento pro: Per un elevato traffico social, gli Smartlink diretti possono aumentare notevolmente gli eCPM cumulativi!",
    revenueProjectionForecasts: "Previsioni di proiezione delle entrate",
    bypassIosLimitsWithIpp: "Supera i limiti di iOS con IPP",
    geographicTargetingOptimization: "Ottimizzazione del targeting geografico",
    tier3TargetingDesc: "Se il tuo traffico proviene principalmente da paesi di Livello 3 (India, Indonesia, Asia meridionale), aumenta il volume utilizzando reindirizzamenti Smartlink ad alto rendimento nei file di contenuto o nelle pagine di download. Gli inserzionisti pagano ottimi premi sulle offerte CPI in queste regioni.",
    sparkFreeTierNotice: "Ottimo! L'utilizzo configurato rientra perfettamente nei limiti del piano gratuito Spark di Firebase. Pagheresti $0.00 su Firebase senza dover inserire una carta.",
    blazeOverageNotice: "Il tuo utilizzo mensile ha superato i limiti di Spark. Con il piano Blaze Pay-As-You-Go, paghi solo per ciò che usi oltre la quota gratuita. Controlla la scheda Ottimizzazione costi per ridurre le letture/scritture di Firestore.",
    apiConverterBadge: "Convertitore API",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Formatta o minimizza questo blocco",
    homeButtonPlaceholder: "Pulsante Home",
    increment: "Incrementa",
    noItemsAssigned: "Nessun elemento assegnato",
    tinyTitle: "Titolo minuscolo",
    siteTitleHeader: "Intestazione titolo del sito",
    cosmicPlanetaryShield: "Scudo Planetario Cosmico",
    hyperlinksParsedAuto: "I collegamenti ipertestuali vengono analizzati automaticamente",
    testInNewTab: "Prova in una nuova scheda",
  },

  // 7. Indonesian (id)
  id: {
    verifiedFormulas: "Formula Terverifikasi",
    storageSeason: "Musim Penyimpanan",
    monthsInStorage: "Bulan dalam Penyimpanan",
    copyFullFbaReport: "Salin Laporan FBA Lengkap",
    amazonFba: "Amazon FBA",
    targetMode: "Mode Target",
    configureAdPlacements: "Konfigurasi Penempatan Iklan",
    smartlinksProTip: "Tips Pro: Untuk traffic media sosial bervolume tinggi, Smartlink langsung dapat meningkatkan eCPM kumulatif secara signifikan!",
    revenueProjectionForecasts: "Prakiraan Proyeksi Pendapatan",
    bypassIosLimitsWithIpp: "Lewati Batasan iOS dengan IPP",
    geographicTargetingOptimization: "Optimalisasi Penargetan Geografis",
    tier3TargetingDesc: "Jika traffic Anda sebagian besar berasal dari negara Tier 3 (India, Indonesia, Asia Selatan), dorong volume Anda lebih tinggi dengan memanfaatkan pengalihan Smartlink berbayar tinggi di file konten atau halaman unduhan. Pengiklan membayar premi luar biasa untuk penawaran CPI di wilayah ini.",
    sparkFreeTierNotice: "Bagus! Penggunaan yang Anda konfigurasi sangat pas dalam batas Paket Gratis Firebase Spark. Anda akan membayar $0.00 di Firebase tanpa perlu kartu kredit.",
    blazeOverageNotice: "Penggunaan bulanan Anda telah melebihi batas Spark. Pada Paket Blaze Pay-As-You-Go, Anda hanya membayar penggunaan di atas kuota gratis. Periksa tab Optimalisasi Biaya untuk mengurangi Baca/Tulis Firestore.",
    apiConverterBadge: "Konverter API",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Format atau minimalkan blok ini",
    homeButtonPlaceholder: "Tombol Beranda",
    increment: "Tambah",
    noItemsAssigned: "Tidak ada item yang ditetapkan",
    tinyTitle: "Judul Kecil",
    siteTitleHeader: "Header Judul Situs",
    cosmicPlanetaryShield: "Perisai Planet Kosmik",
    hyperlinksParsedAuto: "Tautan diurai secara otomatis",
    testInNewTab: "Uji di Tab Baru",
  },

  // 8. Dutch (nl)
  nl: {
    verifiedFormulas: "Geverifieerde formules",
    storageSeason: "Opslagseizoen",
    monthsInStorage: "Maanden in opslag",
    copyFullFbaReport: "Kopieer volledig FBA-rapport",
    amazonFba: "Amazon FBA",
    targetMode: "Doelmodus",
    configureAdPlacements: "Advertentieplaatsingen configureren",
    smartlinksProTip: "Pro-tip: Voor social traffic met een hoog volume kunnen directe Smartlinks de cumulatieve eCPM's aanzienlijk verhogen!",
    revenueProjectionForecasts: "Inkomstenprognoses",
    bypassIosLimitsWithIpp: "Omzeil iOS-limieten met IPP",
    geographicTargetingOptimization: "Geografische targeting-optimalisatie",
    tier3TargetingDesc: "Als uw verkeer voornamelijk afkomstig is uit Tier 3-landen (India, Indonesië, Zuid-Azië), verhoog dan uw volume door goedbetalende Smartlink-omleidingen te gebruiken in inhoudsbestanden of downloadpagina's. Adverteerders betalen uitstekende premies voor CPI-aanbiedingen in deze regio's.",
    sparkFreeTierNotice: "Geweldig! Uw geconfigureerde gebruik past perfect binnen de gratis Spark-limieten van Firebase. U betaalt $0.00 op Firebase zonder een kaart in te voeren.",
    blazeOverageNotice: "Uw maandelijkse gebruik heeft de Spark-limieten overschreden. Op het Blaze Pay-As-You-Go-abonnement betaalt u alleen voor wat u boven het gratis niveau gebruikt. Bekijk het tabblad Kostenoptimalisatie om Firestore-lees-/schrijfbewerkingen te verminderen.",
    apiConverterBadge: "API-converter",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Formatteer of verklein dit blok",
    homeButtonPlaceholder: "Home-knop",
    increment: "Verhogen",
    noItemsAssigned: "Geen items toegewezen",
    tinyTitle: "Kleine titel",
    siteTitleHeader: "Koptekst van sitetitel",
    cosmicPlanetaryShield: "Kosmisch Planetair Schild",
    hyperlinksParsedAuto: "Hyperlinks worden automatisch verwerkt",
    testInNewTab: "Test in nieuw tabblad",
  },

  // 9. Polish (pl)
  pl: {
    verifiedFormulas: "Zweryfikowane formuły",
    storageSeason: "Sezon magazynowy",
    monthsInStorage: "Miesiące w magazynie",
    copyFullFbaReport: "Kopiuj pełny raport FBA",
    amazonFba: "Amazon FBA",
    targetMode: "Tryb docelowy",
    configureAdPlacements: "Skonfiguruj miejsca docelowe reklam",
    smartlinksProTip: "Wskazówka: W przypadku dużego ruchu z mediów społecznościowych bezpośrednie Smartlinki mogą znacznie zwiększyć skumulowany eCPM!",
    revenueProjectionForecasts: "Prognozy projekcji przychodów",
    bypassIosLimitsWithIpp: "Obejdź limity iOS za pomocą IPP",
    geographicTargetingOptimization: "Optymalizacja targetowania geograficznego",
    tier3TargetingDesc: "Jeśli Twój ruch pochodzi głównie z krajów poziomu 3 (Indie, Indonezja, Azja Południowa), zwiększ wolumen za pomocą wysoko płatnych przekierowań Smartlink w plikach treści lub na stronach pobierania. Reklamodawcy płacą doskonałe premie za oferty CPI w tych regionach.",
    sparkFreeTierNotice: "Świetnie! Skonfigurowane użycie idealnie mieści się w bezpłatnych limitach planu Firebase Spark. Na Firebase zapłacisz 0,00 $ bez konieczności podawania karty.",
    blazeOverageNotice: "Twoje miesięczne użycie przekroczyło limity Spark. W planie Blaze Pay-As-You-Go płacisz tylko za to, co zużyjesz powyżej bezpłatnego poziomu. Sprawdź kartę Optymalizacja kosztów, aby ograniczyć odczyty/zapisy Firestore.",
    apiConverterBadge: "Konwerter API",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Sformatuj lub zminifikuj ten blok",
    homeButtonPlaceholder: "Przycisk strony głównej",
    increment: "Zwiększ",
    noItemsAssigned: "Brak przypisanych elementów",
    tinyTitle: "Malutki tytuł",
    siteTitleHeader: "Nagłówek tytułu witryny",
    cosmicPlanetaryShield: "Kosmiczna Tarcza Planetarna",
    hyperlinksParsedAuto: "Hiperłącza są analizowane automatycznie",
    testInNewTab: "Przetestuj w nowej karcie",
  },

  // 10. Turkish (tr)
  tr: {
    verifiedFormulas: "Doğrulanmış Formüller",
    storageSeason: "Depolama Sezonu",
    monthsInStorage: "Depoda Geçen Aylar",
    copyFullFbaReport: "Tam FBA Raporunu Kopyala",
    amazonFba: "Amazon FBA",
    targetMode: "Hedef Modu",
    configureAdPlacements: "Reklam Yerleşimlerini Yapılandırın",
    smartlinksProTip: "Profesyonel İpucu: Yüksek hacimli sosyal trafik için doğrudan Smartlink'ler kümülatif eCPM'leri önemli ölçüde artırabilir!",
    revenueProjectionForecasts: "Gelir Tahmini Projeksiyonları",
    bypassIosLimitsWithIpp: "IPP ile iOS Limitlerini Aşın",
    geographicTargetingOptimization: "Coğrafi Hedefleme Optimizasyonu",
    tier3TargetingDesc: "Trafiğiniz yoğunlukla 3. Kademe ülkelerden (Hindistan, Endonezya, Güney Asya) geliyorsa, içerik dosyalarında veya indirme sayfalarında yüksek kazançlı Smartlink yönlendirmeleri kullanarak hacminizi artırın. Reklamverenler bu bölgelerdeki CPI tekliflerine mükemmel primler öder.",
    sparkFreeTierNotice: "Harika! Yapılandırılan kullanımınız Firebase Spark Ücretsiz Plan sınırları içine mükemmel şekilde uyuyor. Kart girmeye gerek kalmadan Firebase'de 0,00 $ ödersiniz.",
    blazeOverageNotice: "Aylık kullanımınız Spark sınırlarını aştı. Blaze Kullandıkça Öde Planında, yalnızca ücretsiz kademenin üzerinde kullandığınız kadar ödersiniz. Firestore Okuma/Yazma işlemlerini azaltmak için Maliyet Optimizasyonu sekmesini kontrol edin.",
    apiConverterBadge: "API Dönüştürücü",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Bu bloğu biçimlendirin veya küçültün",
    homeButtonPlaceholder: "Ana Sayfa Düğmesi",
    increment: "Artır",
    noItemsAssigned: "Öğe atanmadı",
    tinyTitle: "Küçük Başlık",
    siteTitleHeader: "Site Başlığı Başlığı",
    cosmicPlanetaryShield: "Kozmik Gezegensel Kalkan",
    hyperlinksParsedAuto: "Köprüler otomatik olarak ayrıştırılır",
    testInNewTab: "Yeni Sekmede Test Et",
  },

  // 11. Vietnamese (vi)
  vi: {
    verifiedFormulas: "Công thức đã xác minh",
    storageSeason: "Mùa lưu kho",
    monthsInStorage: "Số tháng lưu kho",
    copyFullFbaReport: "Sao chép toàn bộ báo cáo FBA",
    amazonFba: "Amazon FBA",
    targetMode: "Chế độ mục tiêu",
    configureAdPlacements: "Cấu hình vị trí đặt quảng cáo",
    smartlinksProTip: "Mẹo chuyên nghiệp: Đối với lượng truy cập mạng xã hội lớn, Smartlinks trực tiếp có thể tăng đáng kể eCPM tích lũy!",
    revenueProjectionForecasts: "Dự báo doanh thu",
    bypassIosLimitsWithIpp: "Vượt qua giới hạn iOS bằng IPP",
    geographicTargetingOptimization: "Tối ưu hóa nhắm mục tiêu theo địa lý",
    tier3TargetingDesc: "Nếu lưu lượng truy cập của bạn chủ yếu đến từ các quốc gia Cấp 3 (Ấn Độ, Indonesia, Nam Á), hãy đẩy khối lượng của bạn lên cao hơn bằng cách sử dụng các liên kết chuyển hướng Smartlink được trả phí cao trong các tệp nội dung hoặc trang tải xuống. Các nhà quảng cáo trả mức phí rất cao cho các ưu đãi CPI ở những khu vực này.",
    sparkFreeTierNotice: "Tuyệt vời! Mức sử dụng đã định cấu hình của bạn hoàn toàn nằm trong giới hạn Gói miễn phí Firebase Spark. Bạn sẽ trả 0,00 đô la trên Firebase mà không cần nhập thẻ.",
    blazeOverageNotice: "Mức sử dụng hàng tháng của bạn đã vượt quá giới hạn Spark. Trên Gói trả phí theo mức sử dụng Blaze, bạn chỉ trả tiền cho những gì sử dụng vượt mức miễn phí. Kiểm tra tab Tối ưu hóa chi phí để giảm số lần đọc/ghi Firestore.",
    apiConverterBadge: "Bộ chuyển đổi API",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Định dạng hoặc thu nhỏ khối này",
    homeButtonPlaceholder: "Nút trang chủ",
    increment: "Tăng",
    noItemsAssigned: "Chưa có mục nào được gán",
    tinyTitle: "Tiêu đề nhỏ",
    siteTitleHeader: "Tiêu đề đầu trang trang web",
    cosmicPlanetaryShield: "Khiên Hành Tinh Vũ Trụ",
    hyperlinksParsedAuto: "Siêu liên kết được phân tích tự động",
    testInNewTab: "Thử nghiệm trong tab mới",
  },

  // 12. Russian (ru)
  ru: {
    verifiedFormulas: "Проверенные формулы",
    storageSeason: "Сезон хранения",
    monthsInStorage: "Месяцев на складе",
    copyFullFbaReport: "Скопировать полный отчет FBA",
    amazonFba: "Amazon FBA",
    targetMode: "Целевой режим",
    configureAdPlacements: "Настройка размещения рекламы",
    smartlinksProTip: "Совет профи: Для большого объема трафика из соцсетей прямые Smartlink могут существенно повысить совокупный eCPM!",
    revenueProjectionForecasts: "Прогнозы доходов",
    bypassIosLimitsWithIpp: "Обход ограничений iOS с помощью IPP",
    geographicTargetingOptimization: "Оптимизация географического таргетинга",
    tier3TargetingDesc: "Если ваш трафик поступает в основном из стран 3-го уровня (Индия, Индонезия, Южная Азия), увеличьте объем за счет высокооплачиваемых перенаправлений Smartlink в файлах контента или на страницах загрузки. Рекламодатели платят отличные премии за предложения CPI в этих регионах.",
    sparkFreeTierNotice: "Отлично! Настроенное использование полностью укладывается в бесплатные лимиты тарифа Firebase Spark. Вы заплатите 0,00 $ в Firebase без ввода карты.",
    blazeOverageNotice: "Ваше ежемесячное использование превысило лимиты Spark. В тарифе Blaze Pay-As-You-Go вы платите только за то, что используете сверх бесплатного уровня. Проверьте вкладку Оптимизация расходов, чтобы снизить операции чтения/записи Firestore.",
    apiConverterBadge: "Конвертер API",
    glassmorphismHeading: "Glassmorphism",
    formatOrMinifyBlock: "Форматировать или минифицировать этот блок",
    homeButtonPlaceholder: "Кнопка «Главная»",
    increment: "Увеличить",
    noItemsAssigned: "Элементы не назначены",
    tinyTitle: "Крошечный заголовок",
    siteTitleHeader: "Заголовок шапки сайта",
    cosmicPlanetaryShield: "Космический планетарный щит",
    hyperlinksParsedAuto: "Гиперссылки обрабатываются автоматически",
    testInNewTab: "Проверить в новой вкладке",
  },

  // 13. Japanese (ja)
  ja: {
    verifiedFormulas: "検証済みフォーミュラ",
    storageSeason: "保管シーズン",
    monthsInStorage: "保管月数",
    copyFullFbaReport: "FBA完全レポートをコピー",
    amazonFba: "Amazon FBA",
    targetMode: "ターゲットモード",
    configureAdPlacements: "広告プレースメントの設定",
    smartlinksProTip: "プロのヒント: 大規模なソーシャルトラフィックの場合、直接スマートリンクにより累積eCPMを大幅に向上させることができます！",
    revenueProjectionForecasts: "収益予測プロジェクション",
    bypassIosLimitsWithIpp: "IPPでiOSの制限を回避",
    geographicTargetingOptimization: "地域ターゲティングの最適化",
    tier3TargetingDesc: "トラフィックの多くがTier 3国（インド、インドネシア、南アジア）からのものである場合、コンテンツファイルやダウンロードページで高収益のスマートリンク・リダイレクトを活用してボリュームを増やしましょう。広告主はこれらの地域でのCPIオファーに優れたプレミアムを支払っています。",
    sparkFreeTierNotice: "素晴らしい！設定した使用量はFirebase Spark無料枠の制限に完全に収まっています。カードを登録することなくFirebaseで$0.00で利用できます。",
    blazeOverageNotice: "毎月の使用量がSparkの上限を超過しました。Blaze従量課金プランでは、無料枠を超えた分のみ料金が発生します。「コスト最適化」タブでFirestoreの読み取り/書き込みを削減する方法を確認してください。",
    apiConverterBadge: "APIコンバーター",
    glassmorphismHeading: "グラスモーフィズム",
    formatOrMinifyBlock: "このブロックを整形または圧縮",
    homeButtonPlaceholder: "ホームボタン",
    increment: "増分",
    noItemsAssigned: "アイテムが割り当てられていません",
    tinyTitle: "極小タイトル",
    siteTitleHeader: "サイトタイトルヘッダー",
    cosmicPlanetaryShield: "コズミック・プラネタリー・シールド",
    hyperlinksParsedAuto: "ハイパーリンクは自動解析されます",
    testInNewTab: "新しいタブでテスト",
  },

  // 14. Korean (ko)
  ko: {
    verifiedFormulas: "검증된 공식",
    storageSeason: "보관 시즌",
    monthsInStorage: "보관 개월 수",
    copyFullFbaReport: "전체 FBA 보고서 복사",
    amazonFba: "Amazon FBA",
    targetMode: "타겟 모드",
    configureAdPlacements: "광고 게재위치 구성",
    smartlinksProTip: "전문가 팁: 대규모 소셜 트래픽의 경우 직접 스마트링크를 사용하면 누적 eCPM을 크게 높일 수 있습니다!",
    revenueProjectionForecasts: "수익 예측 전망",
    bypassIosLimitsWithIpp: "IPP로 iOS 제한 우회",
    geographicTargetingOptimization: "지리적 타겟팅 최적화",
    tier3TargetingDesc: "트래픽이 Tier 3 국가(인도, 인도네시아, 남아시아)에서 주로 발생하는 경우, 콘텐츠 파일이나 다운로드 페이지에서 수익성 높은 스마트링크 리디렉션을 활용하여 볼륨을 늘리세요. 광고주는 이러한 지역의 CPI 제안에 탁월한 프리미엄을 지불합니다.",
    sparkFreeTierNotice: "좋습니다! 구성된 사용량은 Firebase Spark 무료 등급 한도 내에 완벽하게 맞습니다. 카드 정보를 입력하지 않고도 Firebase에서 $0.00를 지불하게 됩니다.",
    blazeOverageNotice: "월간 사용량이 Spark 한도를 초과했습니다. Blaze 종량제 요금제에서는 무료 등급을 초과한 사용량에 대해서만 비용을 지불합니다. Firestore 읽기/쓰기를 줄이려면 비용 최적화 탭을 확인하세요.",
    apiConverterBadge: "API 변환기",
    glassmorphismHeading: "글래스모피즘",
    formatOrMinifyBlock: "이 블록 서식 지정 또는 축소",
    homeButtonPlaceholder: "홈 버튼",
    increment: "증가",
    noItemsAssigned: "할당된 항목 없음",
    tinyTitle: "아주 작은 제목",
    siteTitleHeader: "사이트 제목 헤더",
    cosmicPlanetaryShield: "우주 행성 보호막",
    hyperlinksParsedAuto: "하이퍼링크가 자동으로 파싱됩니다",
    testInNewTab: "새 탭에서 테스트",
  },

  // 15. Arabic (ar)
  ar: {
    verifiedFormulas: "صيغ تم التحقق منها",
    storageSeason: "موسم التخزين",
    monthsInStorage: "أشهر التخزين",
    copyFullFbaReport: "نسخ تقرير FBA الكامل",
    amazonFba: "أمازون FBA",
    targetMode: "وضع الهدف",
    configureAdPlacements: "تكوين مواضع الإعلانات",
    smartlinksProTip: "نصيحة احترافية: بالنسبة لحركة المرور الاجتماعية ذات الحجم الكبير، يمكن للروابط الذكية المباشرة زيادة التكلفة الفعلية لكل ألف ظهور التراكمية بشكل كبير!",
    revenueProjectionForecasts: "توقعات الإيرادات التقديرية",
    bypassIosLimitsWithIpp: "تجاوز قيود iOS باستخدام IPP",
    geographicTargetingOptimization: "تحسين الاستهداف الجغرافي",
    tier3TargetingDesc: "إذا كانت حركة المرور الخاصة بك تأتي بشكل كبير من بلدان المستوى 3 (الهند، إندونيسيا، جنوب آسيا)، فقم بزيادة حجمك من خلال استخدام عمليات إعادة توجيه الروابط الذكية ذات الدفع المرتفع في ملفات المحتوى أو صفحات التنزيل. يدفع المعلنون مكافآت ممتازة على عروض CPI في هذه المناطق.",
    sparkFreeTierNotice: "رائع! استخدامك الذي تم تكوينه يتناسب تمامًا مع حدود خطة Spark المجانية من Firebase. ستدفع 0.00 دولار على Firebase دون الحاجة إلى إدخال بطاقة.",
    blazeOverageNotice: "تجاوز استخدامك الشهري حدود Spark. في خطة Blaze للدفع حسب الاستخدام، تدفع فقط مقابل ما تستخدمه فوق المستوى المجاني. راجع علامة التبويب تحسين التكلفة لتقليل عمليات قراءة/كتابة Firestore.",
    apiConverterBadge: "محول API",
    glassmorphismHeading: "جلاسمورفيزم",
    formatOrMinifyBlock: "تنسيق أو تصغير هذه الكتلة",
    homeButtonPlaceholder: "زر الصفحة الرئيسية",
    increment: "زيادة",
    noItemsAssigned: "لم يتم تعيين أي عناصر",
    tinyTitle: "عنوان صغير جدًا",
    siteTitleHeader: "رأس عنوان الموقع",
    cosmicPlanetaryShield: "درع كوكبي كوني",
    hyperlinksParsedAuto: "يتم تحليل الروابط التشعبية تلقائيًا",
    testInNewTab: "اختبار في علامة تبويب جديدة",
  },
};
