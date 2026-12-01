import { LanguageCode } from "./config";

export interface ToolsLocalizationBatch14 {
  // MetaTag
  defaultsToStandardTitleAbove: string;
  linkToAbsoluteBannerPng: string;
  defaultsToStandardDescription: string;

  // HtmlToPdf
  secureConverter: string;
  convertHtmlToPristinePdf: string;

  // FlexboxPlayground
  enterContent: string;

  // HtmlFormatter
  helloWorld: string;

  // ImageToPdf
  letterPaperSize: string;
}

export const TOOLS_LOCALIZATION_BATCH14: Record<LanguageCode, ToolsLocalizationBatch14> = {
  // 1. English (en)
  en: {
    defaultsToStandardTitleAbove: "Defaults to standard title above",
    linkToAbsoluteBannerPng: "Link to absolute layout banner PNG",
    defaultsToStandardDescription: "Defaults to standard description",
    secureConverter: "SECURE CONVERTER",
    convertHtmlToPristinePdf: "Convert HTML to Pristine PDF",
    enterContent: "Enter content",
    helloWorld: "Hello World",
    letterPaperSize: "Letter",
  },

  // 2. Spanish (es)
  es: {
    defaultsToStandardTitleAbove: "Por defecto el título estándar anterior",
    linkToAbsoluteBannerPng: "Enlace al banner de diseño PNG absoluto",
    defaultsToStandardDescription: "Por defecto la descripción estándar",
    secureConverter: "CONVERSOR SEGURO",
    convertHtmlToPristinePdf: "Convertir HTML a PDF impecable",
    enterContent: "Introducir contenido",
    helloWorld: "Hola Mundo",
    letterPaperSize: "Carta",
  },

  // 3. Portuguese (pt)
  pt: {
    defaultsToStandardTitleAbove: "Padrão para o título acima",
    linkToAbsoluteBannerPng: "Link para o banner PNG absoluto",
    defaultsToStandardDescription: "Padrão para a descrição padrão",
    secureConverter: "CONVERSOR SEGURO",
    convertHtmlToPristinePdf: "Converter HTML para PDF impecável",
    enterContent: "Inserir conteúdo",
    helloWorld: "Olá Mundo",
    letterPaperSize: "Carta",
  },

  // 4. German (de)
  de: {
    defaultsToStandardTitleAbove: "Standardmäßig obiger Titel",
    linkToAbsoluteBannerPng: "Link zum absoluten Layout-Banner PNG",
    defaultsToStandardDescription: "Standardmäßig obige Beschreibung",
    secureConverter: "SICHERER KONVERTER",
    convertHtmlToPristinePdf: "HTML in makelloses PDF konvertieren",
    enterContent: "Inhalt eingeben",
    helloWorld: "Hallo Welt",
    letterPaperSize: "US-Letter",
  },

  // 5. French (fr)
  fr: {
    defaultsToStandardTitleAbove: "Titre standard par défaut ci-dessus",
    linkToAbsoluteBannerPng: "Lien vers la bannière PNG absolue",
    defaultsToStandardDescription: "Description standard par défaut",
    secureConverter: "CONVERTISSEUR SÉCURISÉ",
    convertHtmlToPristinePdf: "Convertir HTML en PDF impeccable",
    enterContent: "Saisir le contenu",
    helloWorld: "Bonjour le Monde",
    letterPaperSize: "Lettre",
  },

  // 6. Italian (it)
  it: {
    defaultsToStandardTitleAbove: "Predefinito sul titolo standard sopra",
    linkToAbsoluteBannerPng: "Link al banner PNG con layout assoluto",
    defaultsToStandardDescription: "Predefinito sulla descrizione standard",
    secureConverter: "CONVERTITORE SICURO",
    convertHtmlToPristinePdf: "Converti HTML in PDF impeccabile",
    enterContent: "Inserisci contenuto",
    helloWorld: "Ciao Mondo",
    letterPaperSize: "Lettera",
  },

  // 7. Indonesian (id)
  id: {
    defaultsToStandardTitleAbove: "Default ke judul standar di atas",
    linkToAbsoluteBannerPng: "Tautan ke banner PNG tata letak mutlak",
    defaultsToStandardDescription: "Default ke deskripsi standar",
    secureConverter: "KONVERTER AMAN",
    convertHtmlToPristinePdf: "Konversi HTML ke PDF Sempurna",
    enterContent: "Masukkan konten",
    helloWorld: "Halo Dunia",
    letterPaperSize: "Letter",
  },

  // 8. Dutch (nl)
  nl: {
    defaultsToStandardTitleAbove: "Standaard ingesteld op bovenstaande titel",
    linkToAbsoluteBannerPng: "Link naar absolute lay-out banner PNG",
    defaultsToStandardDescription: "Standaard ingesteld op standaard beschrijving",
    secureConverter: "BEVEILIGDE CONVERTER",
    convertHtmlToPristinePdf: "HTML converteren naar vlekkeloze PDF",
    enterContent: "Inhoud invoeren",
    helloWorld: "Hallo Wereld",
    letterPaperSize: "Letter",
  },

  // 9. Polish (pl)
  pl: {
    defaultsToStandardTitleAbove: "Domyślnie powyższy tytuł standardowy",
    linkToAbsoluteBannerPng: "Link do bezwzględnego banera PNG",
    defaultsToStandardDescription: "Domyślnie standardowy opis",
    secureConverter: "BEZPIECZNY KONWERTER",
    convertHtmlToPristinePdf: "Konwertuj HTML na nieskazitelny PDF",
    enterContent: "Wprowadź treść",
    helloWorld: "Witaj świecie",
    letterPaperSize: "Letter",
  },

  // 10. Turkish (tr)
  tr: {
    defaultsToStandardTitleAbove: "Varsayılan olarak yukarıdaki standart başlık",
    linkToAbsoluteBannerPng: "Mutlak düzen afişi PNG bağlantısı",
    defaultsToStandardDescription: "Varsayılan olarak standart açıklama",
    secureConverter: "GÜVENLİ DÖNÜŞTÜRÜCÜ",
    convertHtmlToPristinePdf: "HTML'yi Kusursuz PDF'e Dönüştür",
    enterContent: "İçerik girin",
    helloWorld: "Merhaba Dünya",
    letterPaperSize: "Letter",
  },

  // 11. Vietnamese (vi)
  vi: {
    defaultsToStandardTitleAbove: "Mặc định theo tiêu đề tiêu chuẩn phía trên",
    linkToAbsoluteBannerPng: "Liên kết tới biểu ngữ PNG bố cục tuyệt đối",
    defaultsToStandardDescription: "Mặc định theo mô tả tiêu chuẩn",
    secureConverter: "BỘ CHUYỂN ĐỔI BẢO MẬT",
    convertHtmlToPristinePdf: "Chuyển đổi HTML sang PDF sắc nét",
    enterContent: "Nhập nội dung",
    helloWorld: "Xin chào thế giới",
    letterPaperSize: "Letter",
  },

  // 12. Russian (ru)
  ru: {
    defaultsToStandardTitleAbove: "По умолчанию стандартный заголовок выше",
    linkToAbsoluteBannerPng: "Ссылка на абсолютный баннер PNG",
    defaultsToStandardDescription: "По умолчанию стандартное описание",
    secureConverter: "БЕЗОПАСНЫЙ КОНВЕРТЕР",
    convertHtmlToPristinePdf: "Преобразовать HTML в безупречный PDF",
    enterContent: "Введите содержимое",
    helloWorld: "Привет, мир",
    letterPaperSize: "Letter",
  },

  // 13. Japanese (ja)
  ja: {
    defaultsToStandardTitleAbove: "上記の標準タイトルをデフォルト適用",
    linkToAbsoluteBannerPng: "絶対レイアウトバナーPNGへのリンク",
    defaultsToStandardDescription: "標準の説明文をデフォルト適用",
    secureConverter: "セキュア変換エンジン",
    convertHtmlToPristinePdf: "HTMLを高品位PDFに変換",
    enterContent: "コンテンツを入力",
    helloWorld: "こんにちは世界",
    letterPaperSize: "レター",
  },

  // 14. Korean (ko)
  ko: {
    defaultsToStandardTitleAbove: "위의 기본 제목으로 설정됨",
    linkToAbsoluteBannerPng: "절대 레이아웃 배너 PNG 링크",
    defaultsToStandardDescription: "표준 설명으로 기본 설정됨",
    secureConverter: "보안 변환기",
    convertHtmlToPristinePdf: "HTML을 고품질 PDF로 변환",
    enterContent: "내용 입력",
    helloWorld: "헬로 월드",
    letterPaperSize: "레터",
  },

  // 15. Arabic (ar)
  ar: {
    defaultsToStandardTitleAbove: "افتراضيًا العنوان القياسي أعلاه",
    linkToAbsoluteBannerPng: "رابط لصورة الشعار PNG المطلقة",
    defaultsToStandardDescription: "افتراضيًا الوصف القياسي",
    secureConverter: "محول آمن",
    convertHtmlToPristinePdf: "تحويل HTML إلى PDF نقي",
    enterContent: "أدخل المحتوى",
    helloWorld: "مرحبًا بالعالم",
    letterPaperSize: "رسالة",
  },
};
