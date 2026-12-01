import { LocalizedToolMeta } from "./pilot-translations";

// ==========================================
// VIETNAMESE (VI) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_VI: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "Công cụ tạo Sitemap XML",
    description: "Tạo sơ đồ trang web XML chuẩn theo yêu cầu của Google, Bing với cấu hình ngày cập nhật, tần suất và độ ưu tiên.",
    seoTitle: "Tạo Sitemap XML Online Miễn Phí - Tối Ưu Hóa SEO Cho Website",
    metaDescription: "Tạo file sitemap.xml hợp lệ chỉ trong vài giây. Hỗ trợ đầy đủ các thẻ lastmod, changefreq và priority giúp bot lập chỉ mục nhanh chóng.",
    h1Heading: "Công cụ tạo Sitemap XML Online",
    shortIntro: "Tạo file sơ đồ trang web sitemap.xml chuẩn xác để giúp các công cụ tìm kiếm thu thập và lập chỉ mục toàn bộ nội dung website.",
    features: ["Tuân thủ nghiêm ngặt giao thức sitemaps.org", "Tùy chỉnh changefreq, priority và lastmod", "Nhập danh sách nhiều liên kết cùng lúc", "Tải xuống file .xml trực tiếp với một cú nhấp chuột"],
    howToUseSteps: ["Nhập hoặc dán danh sách URL của trang web", "Cấu hình tần suất cập nhật và mức độ ưu tiên", "Kiểm tra cấu trúc XML được tạo trong thời gian thực", "Sao chép mã hoặc tải file sitemap.xml về máy"]
  },
  "robots-txt": {
    name: "Công cụ tạo Robots.txt",
    description: "Tạo tập tin robots.txt tối ưu hóa để hướng dẫn bot Googlebot, Bingbot thu thập dữ liệu và bảo vệ các thư mục riêng tư.",
    seoTitle: "Tạo Robots.txt Online - Kiểm Soát Thu Thập Dữ Liệu & SEO",
    metaDescription: "Tạo file robots.txt nhanh chóng giúp điều hướng bot tìm kiếm, chặn truy cập khu vực nhạy cảm và tối ưu ngân sách thu thập thông tin.",
    h1Heading: "Công cụ tạo Robots.txt Online",
    shortIntro: "Thiết lập các chỉ thị Allow, Disallow và vị trí Sitemap rõ ràng để hướng dẫn bot tìm kiếm thu thập dữ liệu an toàn, hiệu quả.",
    features: ["Hỗ trợ cấu hình riêng cho từng bot (Googlebot, Bingbot)", "Quy tắc Allow, Disallow và Crawl-delay", "Tự động tích hợp liên kết Sitemap", "Kiểm tra cú pháp chuẩn trong thời gian thực"],
    howToUseSteps: ["Chọn loại bot tìm kiếm bạn muốn cấu hình", "Thêm đường dẫn cần cho phép hoặc chặn", "Nhập địa chỉ URL của sitemap.xml", "Tải xuống hoặc sao chép tập tin robots.txt"]
  },
  "meta-tag": {
    name: "Công cụ tạo Thẻ Meta SEO",
    description: "Tạo đầy đủ các thẻ meta HTML, Open Graph và Twitter Cards để tăng tỷ lệ nhấp chuột (CTR) và cải thiện hiển thị mạng xã hội.",
    seoTitle: "Tạo Thẻ Meta SEO Online - Open Graph & Twitter Cards",
    metaDescription: "Tạo thẻ meta chuẩn SEO cho công cụ tìm kiếm và mạng xã hội. Xem trước giao diện hiển thị kết quả tìm kiếm Google trực quan.",
    h1Heading: "Công cụ tạo Thẻ Meta SEO & Open Graph",
    shortIntro: "Tạo tiêu đề hấp dẫn, mô tả cuốn hút và thẻ xã hội chuẩn xác để nâng cao thứ hạng và chia sẻ trên mạng xã hội.",
    features: ["Tạo thẻ Title, Description và Keywords", "Đầy đủ thẻ Open Graph cho Facebook và LinkedIn", "Twitter Cards (summary và summary_large_image)", "Bộ đếm ký tự hiển thị giới hạn đề xuất"],
    howToUseSteps: ["Nhập tiêu đề, mô tả và đường dẫn trang web", "Thêm liên kết ảnh đại diện chia sẻ mạng xã hội", "Kiểm tra độ dài ký tự theo khuyến nghị SEO", "Sao chép các thẻ HTML dán vào phần <head>"]
  },
  "meta-analyzer": {
    name: "Công cụ phân tích Thẻ Meta",
    description: "Kiểm tra mã nguồn HTML và thẻ meta của trang web để phát hiện lỗi SEO, thiếu thẻ tiêu đề hoặc quá giới hạn ký tự.",
    seoTitle: "Phân Tích Thẻ Meta Online - Kiểm Tra On-Page SEO",
    metaDescription: "Dán mã HTML trang web để kiểm tra thẻ tiêu đề bị thiếu, mô tả trùng lặp và các lỗi thu thập dữ liệu tiềm ẩn.",
    h1Heading: "Phân Tích Thẻ Meta SEO Online",
    shortIntro: "Kiểm tra phần <head> website để nhận cảnh báo về độ dài tiêu đề, thiếu thẻ canonical hoặc lỗi chỉ thị lập chỉ mục.",
    features: ["Phát hiện thẻ Title, Description và Canonical", "Phân tích giới hạn ký tự theo tiêu chuẩn vàng", "Kiểm tra các thẻ Open Graph và robots", "Báo cáo đề xuất khắc phục tức thì"],
    howToUseSteps: ["Dán mã HTML của phần <head> vào ô nhập", "Nhấn nút Phân Tích Thẻ Meta", "Xem chi tiết cảnh báo và điểm số SEO", "Áp dụng các đề xuất chỉnh sửa cho website"]
  },
  "keyword-density": {
    name: "Kiểm tra mật độ từ khóa",
    description: "Phân tích tần suất và tỷ lệ phần trăm từ khóa trong văn bản để tránh bị phạt lỗi nhồi nhét từ khóa (keyword stuffing).",
    seoTitle: "Kiểm Tra Mật Độ Từ Khóa Online - Phân Tích Nội Dung SEO",
    metaDescription: "Tính toán tỷ lệ xuất hiện của các từ đơn và cụm từ khóa trong bài viết để tối ưu hóa nội dung tự nhiên và chuẩn SEO.",
    h1Heading: "Kiểm tra mật độ từ khóa trong bài viết",
    shortIntro: "Dán bản nháp bài viết để đánh giá mức độ phân bổ từ khóa chính và giữ tỷ lệ mật độ ở mức lý tưởng.",
    features: ["Phân tích từ đơn và cụm 2-3 từ khóa", "Tự động lọc các hư từ và từ dừng (stop words)", "Tính tỷ lệ phần trăm mật độ chính xác", "Cảnh báo khi từ khóa vượt ngưỡng an toàn"],
    howToUseSteps: ["Dán nội dung bài viết vào khung kiểm tra", "Đặt độ dài tối thiểu của từ cần phân tích", "Xem bảng thống kê tần suất và tỷ lệ phần trăm", "Chỉnh sửa bài viết về mức lý tưởng (1-2.5%)"]
  },
  "canonical-generator": {
    name: "Công cụ tạo thẻ Canonical URL",
    description: "Tạo thẻ rel='canonical' chuẩn xác để tập trung sức mạnh xếp hạng và loại bỏ nguy cơ trùng lặp nội dung trên Google.",
    seoTitle: "Tạo Thẻ Canonical URL rel='canonical' Online",
    metaDescription: "Tạo thẻ rel='canonical' giúp công cụ tìm kiếm nhận biết trang gốc chính thức, tránh bị phạt nội dung trùng lặp.",
    h1Heading: "Công cụ tạo thẻ Canonical rel='canonical'",
    shortIntro: "Tạo đoạn mã HTML thẻ canonical chuẩn để bảo vệ thứ hạng trang web chính khỏi các biến thể đường dẫn có tham số.",
    features: ["Định dạng chuẩn rel='canonical'", "Hỗ trợ chuẩn xác HTTP/HTTPS và dấu gạch chéo cuối", "Xử lý trực tiếp trên trình duyệt", "Sao chép mã HTML nhanh chóng"],
    howToUseSteps: ["Nhập địa chỉ URL chính thức của trang", "Kiểm tra giao thức và cấu trúc đường dẫn", "Xem thẻ HTML được tạo tự động", "Dán thẻ vào phần <head> của trang web"]
  },
  "hreflang-generator": {
    name: "Công cụ tạo thẻ Hreflang",
    description: "Tạo các thẻ hreflang liên kết chéo cho website đa ngôn ngữ và nhắm mục tiêu địa lý quốc tế chuẩn xác.",
    seoTitle: "Tạo Thẻ Hreflang Online - Tối Ưu SEO Quốc Tế & Đa Ngôn Ngữ",
    metaDescription: "Tạo thẻ rel='alternate' hreflang với mã ngôn ngữ ISO 639-1 và mã quốc gia ISO 3166-1 chuẩn cho trang web toàn cầu.",
    h1Heading: "Công cụ tạo thẻ Hreflang cho web đa ngôn ngữ",
    shortIntro: "Giúp Google hiển thị đúng phiên bản ngôn ngữ và quốc gia tương ứng cho từng người dùng trên toàn thế giới.",
    features: ["Hỗ trợ đầy đủ mã ngôn ngữ và quốc gia theo chuẩn ISO", "Bao gồm chỉ thị x-default cho trang mặc định", "Tạo liên kết chéo hai chiều chuẩn xác", "Xuất ra định dạng HTML hoặc Sitemap XML"],
    howToUseSteps: ["Thêm URL cho từng ngôn ngữ và khu vực hỗ trợ", "Chọn mã ngôn ngữ và mã quốc gia tương ứng", "Cài đặt phiên bản mặc định x-default", "Sao chép thẻ vào phần <head> của mỗi trang"]
  },
  "text-to-slug-generator": {
    name: "Công cụ tạo URL Slug",
    description: "Chuyển đổi tiêu đề bài viết và chuỗi văn bản thành các đường dẫn slug thân thiện với người dùng và chuẩn SEO.",
    seoTitle: "Tạo URL Slug Thân Thiện SEO Online - Tối Ưu Đường Dẫn",
    metaDescription: "Biến tiêu đề thành URL slug ngắn gọn và dễ đọc. Tự động loại bỏ dấu tiếng Việt, ký tự đặc biệt và dấu cách nhanh chóng.",
    h1Heading: "Công cụ tạo URL Slug chuẩn SEO",
    shortIntro: "Tạo đường dẫn web rõ ràng, đẹp mắt từ tiêu đề bài viết hay tên sản phẩm để tăng trải nghiệm người dùng và điểm SEO.",
    features: ["Tự động chuyển đổi tiếng Việt có dấu thành không dấu", "Tùy chọn dấu gạch nối hoặc gạch dưới", "Tùy chọn loại bỏ các hư từ không cần thiết", "Tự động chuyển thành chữ thường"],
    howToUseSteps: ["Nhập hoặc dán tiêu đề bài viết", "Chọn ký tự phân cách mong muốn", "Xem slug thân thiện được tạo tức thì", "Sao chép đường dẫn sử dụng cho bài viết"]
  }
};

// ==========================================
// KOREAN (KO) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_KO: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "XML 사이트맵 생성기",
    description: "Google, Bing 및 주요 검색 엔진 표준에 맞춘 우선순위 및 업데이트 주기 설정 기능의 XML 사이트맵 생성 도구입니다.",
    seoTitle: "무료 XML 사이트맵 생성기 온라인 - 검색 엔진 최적화(SEO)",
    metaDescription: "몇 초 만에 웹사이트용 유효한 sitemap.xml 파일을 생성하세요. 수정 날짜, 우선순위 및 변경 주기를 설정하여 빠른 색인을 지원합니다.",
    h1Heading: "온라인 XML 사이트맵 생성기",
    shortIntro: "검색 엔진 로봇이 웹사이트의 모든 페이지를 효율적으로 크롤링하고 색인할 수 있도록 표준 sitemap.xml 파일을 생성합니다.",
    features: ["sitemaps.org 표준 프로토콜 완벽 지원", "changefreq, priority, lastmod 태그 설정", "다중 URL 일괄 입력 및 생성", "원클릭 sitemap.xml 파일 다운로드"],
    howToUseSteps: ["웹사이트의 URL 목록을 입력하거나 붙여넣기합니다", "업데이트 주기와 크롤링 우선순위를 설정합니다", "실시간으로 생성된 XML 구조를 확인합니다", "코드를 복사하거나 sitemap.xml 파일을 다운로드합니다"]
  },
  "robots-txt": {
    name: "Robots.txt 생성기",
    description: "Googlebot, Bingbot 등의 검색 로봇 크롤링을 제어하고 비공개 디렉터리를 보호하는 최적화된 robots.txt 파일을 생성합니다.",
    seoTitle: "Robots.txt 파일 생성기 온라인 - 크롤링 및 색인 제어",
    metaDescription: "검색 엔진 봇을 안내하고 불필요한 크롤링을 차단하며 사이트맵 위치를 지정하는 robots.txt 파일을 손쉽게 만드세요.",
    h1Heading: "온라인 Robots.txt 생성기",
    shortIntro: "Allow, Disallow 규칙과 사이트맵 주소를 명확히 정의하여 검색 엔진 크롤링 예산을 최적화하세요.",
    features: ["특정 User-agent 봇별 규칙 설정 지원", "Allow, Disallow, Crawl-delay 지시어", "사이트맵 URL 자동 연결", "실시간 문법 검증"],
    howToUseSteps: ["규칙을 적용할 검색 로봇을 선택합니다", "허용하거나 차단할 디렉터리 경로를 입력합니다", "sitemap.xml 주소를 입력합니다", "완성된 robots.txt 파일을 다운로드하거나 복사합니다"]
  },
  "meta-tag": {
    name: "메타 태그 생성기",
    description: "클릭률(CTR)과 소셜 미디어 공유 효과를 극대화하는 표준 HTML 메타 태그, 오픈 그래프(OG) 및 트위터 카드를 생성합니다.",
    seoTitle: "SEO 메타 태그 생성기 온라인 - 오픈 그래프 & 트위터 카드",
    metaDescription: "검색 엔진과 소셜 플랫폼에 최적화된 메타 태그를 생성하세요. 구글 검색 결과 및 SNS 카드 실시간 미리보기를 제공합니다.",
    h1Heading: "SEO 메타 태그 & 오픈 그래프 생성기",
    shortIntro: "검색 순위 상승과 소셜 바이럴을 위해 매력적인 제목, 메타 설명 및 소셜 태그를 손쉽게 작성하세요.",
    features: ["Title, Description, Keywords 태그 생성", "Facebook 및 LinkedIn용 전체 오픈 그래프 태그", "Twitter Cards(요약 및 대형 이미지)", "글자 수 계산기 및 권장 길이 안내"],
    howToUseSteps: ["페이지 제목, 설명 및 URL을 입력합니다", "소셜 미디어 공유용 이미지 링크를 추가합니다", "권장 글자 수 범위에 맞는지 확인합니다", "생성된 HTML 코드를 복사하여 <head> 섹션에 붙여넣습니다"]
  },
  "meta-analyzer": {
    name: "메타 태그 분석기",
    description: "웹페이지의 HTML 헤더와 메타 태그를 검사하여 SEO 문제점, 제목 누락, 글자 수 초과 등을 진단합니다.",
    seoTitle: "메타 태그 분석기 온라인 - 온페이지 SEO 진단 도구",
    metaDescription: "웹페이지 HTML 코드를 붙여넣어 누락된 제목, 중복 설명, 색인 지시어 오류를 즉시 분석하세요.",
    h1Heading: "SEO 메타 태그 분석 및 진단기",
    shortIntro: "페이지의 <head> 영역을 검사하여 제목 길이 경고, 캐노니컬 태그 누락, 크롤링 차단 요소를 식별합니다.",
    features: ["Title, Description, Canonical 태그 자동 감지", "SEO 권장 길이에 따른 글자 수 분석", "오픈 그래프 및 robots 태그 유효성 검사", "즉각적인 개선 권장 사항 리포트"],
    howToUseSteps: ["페이지 <head> 섹션의 HTML 코드를 붙여넣습니다", "메타 태그 분석 버튼을 클릭합니다", "경고 항목과 SEO 점수를 확인합니다", "제안된 개선 사항을 웹사이트에 반영합니다"]
  },
  "keyword-density": {
    name: "키워드 밀도 분석기",
    description: "본문 내 주요 단어의 등장 빈도와 비율을 분석하여 검색 엔진의 과도한 키워드 반복(Keyword Stuffing) 페널티를 방지합니다.",
    seoTitle: "키워드 밀도 계산기 온라인 - SEO 텍스트 분석 도구",
    metaDescription: "작성한 글의 키워드 및 구문 비율을 계산하여 자연스럽고 검색에 최적화된 콘텐츠를 완성하세요.",
    h1Heading: "키워드 밀도 및 출현 빈도 분석기",
    shortIntro: "원고를 붙여넣어 주요 단어의 분포를 확인하고 이상적인 키워드 밀도 비율을 유지하세요.",
    features: ["단일 단어 및 2~3단어 조합 구문 분석", "불용어(Stop words) 자동 필터링", "정확한 백분율 밀도 계산", "과도한 키워드 밀도 경고 알림"],
    howToUseSteps: ["분석할 글이나 본문 내용을 붙여넣습니다", "필터링할 최소 단어 길이를 지정합니다", "빈도수 및 백분율 통계표를 확인합니다", "이상적인 밀도 범위(1~2.5%)에 맞춰 글을 다듬습니다"]
  },
  "canonical-generator": {
    name: "캐노니컬 URL 태그 생성기",
    description: "페이지 권위를 통합하고 구글 중복 콘텐츠 페널티를 방지하기 위한 정확한 rel='canonical' 태그를 생성합니다.",
    seoTitle: "캐노니컬 URL 생성기 rel='canonical' 온라인",
    metaDescription: "검색 엔진에 대표 공식 URL을 명시하여 매개변수나 중복 주소로 인한 순위 하락을 방지하는 캐노니컬 태그를 만드세요.",
    h1Heading: "rel='canonical' 대표 주소 태그 생성기",
    shortIntro: "URL 매개변수나 여러 접속 경로 속에서 대표 페이지의 검색 순위를 보호하기 위한 표준 HTML 코드를 생성합니다.",
    features: ["표준 규격의 rel='canonical' 형식", "HTTP/HTTPS 프로토콜 및 슬래시 정규화 지원", "브라우저 기반 실시간 코드 생성", "원클릭 HTML 태그 복사"],
    howToUseSteps: ["페이지의 대표 공식 URL 주소를 입력합니다", "프로토콜과 주소 형식이 올바른지 검토합니다", "생성된 HTML 코드를 확인합니다", "웹페이지 <head> 영역에 코드를 삽입합니다"]
  },
  "hreflang-generator": {
    name: "Hreflang 태그 생성기",
    description: "다국어 웹사이트 및 국가별 타겟팅을 위한 상호 교차 참조 hreflang 태그를 생성합니다.",
    seoTitle: "Hreflang 태그 생성기 온라인 - 다국어 & 글로벌 SEO",
    metaDescription: "ISO 639-1 언어 코드와 ISO 3166-1 국가 코드를 적용한 표준 rel='alternate' hreflang 태그를 간편하게 생성하세요.",
    h1Heading: "다국어 사이트용 Hreflang 태그 생성기",
    shortIntro: "Google이 각 국가 및 언어 사용자에게 알맞은 버전의 웹페이지를 정확하게 노출하도록 돕습니다.",
    features: ["공식 ISO 언어 및 국가 코드 지원", "기본 페이지를 위한 x-default 지시어 포함", "완벽한 상호 링크 관계 생성", "HTML 태그 또는 XML 사이트맵 형식 지원"],
    howToUseSteps: ["지원하는 모든 언어 및 국가별 URL을 추가합니다", "해당하는 언어 및 지역 코드를 선택합니다", "기본 x-default 대표 URL을 지정합니다", "생성된 태그를 각 페이지의 <head>에 추가합니다"]
  },
  "text-to-slug-generator": {
    name: "URL 슬러그(Slug) 생성기",
    description: "게시물 제목이나 텍스트를 검색 엔진 친화적이고 깔끔한 URL 주소 형식(슬러그)으로 변환합니다.",
    seoTitle: "URL 슬러그 생성기 온라인 - 깔끔한 SEO 친화적 영구 링크",
    metaDescription: "텍스트를 읽기 쉬운 URL 슬러그로 변환하세요. 특수문자, 공백 및 불필요한 기호를 자동으로 정제합니다.",
    h1Heading: "SEO 친화적 URL 슬러그 생성기",
    shortIntro: "블로그 제목이나 상품명을 검색 엔진과 사용자가 이해하기 쉬운 직관적인 웹 주소로 변환합니다.",
    features: ["특수기호 및 문장부호 자동 정제", "구분 기호 선택(하이픈, 언더스코어)", "불필요한 단어 제거 옵션", "자동 소문자 변환 지원"],
    howToUseSteps: ["변환할 글 제목이나 텍스트를 입력합니다", "원하는 단어 구분 기호를 선택합니다", "실시간으로 생성된 슬러그를 확인합니다", "생성된 URL을 CMS 또는 웹사이트에 적용합니다"]
  }
};

// ==========================================
// ARABIC (AR) - BATCH 8.1: SEO & CRAWLER UTILITIES
// ==========================================
export const SEO_TOOLS_8_1_AR: Record<string, Partial<LocalizedToolMeta>> = {
  "xml-sitemap": {
    name: "مولد خريطة الموقع XML",
    description: "قم بإنشاء خرائط مواقع XML متوافقة تماماً مع معايير Google وBing ومحركات البحث مع تحديد الأولويات وتكرار التحديث.",
    seoTitle: "مولد خريطة الموقع XML المجاني عبر الإنترنت - تحسين محركات البحث SEO",
    metaDescription: "أنشئ ملفات sitemap.xml صالحة لموقعك في ثوانٍ. حدد تواريخ التعديل والأولويات وتكرار الزحف لتحسين الفهرسة.",
    h1Heading: "مولد خريطة الموقع XML عبر الإنترنت",
    shortIntro: "أنشئ ملف sitemap.xml احترافي لمساعدة عناكب محركات البحث على زحف وفهرسة جميع صفحات موقعك بكفاءة عالية.",
    features: ["متوافق تماماً مع بروتوكول sitemaps.org", "تخصيص changefreq وpriority وlastmod", "إدخال وإنشاء روابط متعددة دفعة واحدة", "تحميل ملف XML بنقرة واحدة"],
    howToUseSteps: ["أدخل أو الصق قائمة روابط موقعك الإلكتروني", "حدد تكرار التحديث وأولوية الزحف لكل صفحة", "راجع بنية XML المولدة في الوقت الفعلي", "انسخ الكود أو حمّل ملف sitemap.xml مباشرة"]
  },
  "robots-txt": {
    name: "مولد ملف Robots.txt",
    description: "أنشئ توجيهات robots.txt مخصصة ومحسنة لتوجيه عناكب البحث Googlebot وBingbot وحماية المجلدات الخاصة.",
    seoTitle: "مولد ملف Robots.txt عبر الإنترنت - التحكم في الزحف والفهرسة SEO",
    metaDescription: "قم بإنشاء ملف robots.txt مخصص لتوجيه عناكب محركات البحث، وحظر البوتات غير المرغوبة، وحماية البيانات الحساسة.",
    h1Heading: "مولد ملف Robots.txt عبر الإنترنت",
    shortIntro: "حدد قواعد واضحة للسماح (Allow) والمنع (Disallow) ورابط خريطة الموقع لتحسين ميزانية الزحف لموقعك.",
    features: ["تخصيص القواعد لكل وكيل مستخدم (Googlebot, Bingbot)", "أوامر Allow وDisallow وCrawl-delay", "إدراج رابط ملف خريطة الموقع تلقائياً", "التحقق من صحة القواعد برمجياً"],
    howToUseSteps: ["اختر روبوتات البحث المستهدفة", "أضف المسارات المراد السماح بها أو حظرها", "أدخل رابط ملف خريطة الموقع sitemap.xml", "حمّل أو انسخ ملف robots.txt الناتج"]
  },
  "meta-tag": {
    name: "مولد وسوم الميتا SEO",
    description: "صمم وسوم ميتا HTML كاملة وبطاقات Open Graph وTwitter Cards لزيادة نسبة النقر إلى الظهور (CTR) وتحسين المشاركة الاجتماعية.",
    seoTitle: "مولد وسوم الميتا SEO عبر الإنترنت - بطاقات Open Graph وTwitter",
    metaDescription: "أنشئ وسوم ميتا مخصصة لمحركات البحث ومنصات التواصل الاجتماعي مع معاينة حية ومباشرة لنتائج بحث Google.",
    h1Heading: "مولد وسوم الميتا وبطاقات التواصل الاجتماعي",
    shortIntro: "اكتب عناوين جذابة وأوصافاً دقيقة ووسوماً اجتماعية لتعزيز تصدر موقعك لنتائج البحث ومشاركته عبر الإنترنت.",
    features: ["توليد وسوم العنوان والوصف والكلمات المفتاحية", "وسوم Open Graph كاملة لفيسبوك ولينكدإن", "بطاقات تويتر بمختلف أحجام الصور", "عداد أحرف مدمج مع الحدود الموصى بها"],
    howToUseSteps: ["أدخل عنوان الصفحة والوصف والرابط", "أضف رابط الصورة المخصصة للمشاركة الاجتماعية", "تحقق من مطابقة عدد الأحرف للحدود الموصى بها", "انسخ وسوم HTML والصقها في قسم <head> لموقعك"]
  },
  "meta-analyzer": {
    name: "محلل وسوم الميتا SEO",
    description: "افحص كود HTML ورأس الصفحة لاكتشاف أخطاء السيو ونقص العناوين وتجاوز حدود الأحرف الموصى بها.",
    seoTitle: "محلل وسوم الميتا عبر الإنترنت - فحص السيو الداخلي On-Page SEO",
    metaDescription: "الصق كود HTML لصفحتك للتحقق من وجود العناوين والأوصاف المكررة وأخطاء الفهرسة والتوجيه.",
    h1Heading: "محلل وفاحص وسوم الميتا SEO",
    shortIntro: "افحص قسم <head> في موقعك للكشف عن تحذيرات طول العنوان وغياب الوسوم الكنسية ومشاكل الفهرسة.",
    features: ["الكشف التلقائي عن وسوم Title وDescription وCanonical", "تحليل عدد الأحرف وفق معايير أفضل الممارسات", "التحقق من وسوم Open Graph وتوجيهات الروبوتات", "تقرير فوري بالتوصيات والإصلاحات"],
    howToUseSteps: ["الصق كود HTML الخاص بقسم <head>", "انقر على زر تحليل وسوم الميتا", "راجع التنبيهات ونقاط السيو المكتشفة", "طبّق التعديلات المقترحة في موقعك"]
  },
  "keyword-density": {
    name: "فاحص كثافة الكلمات المفتاحية",
    description: "حلل تكرار ونسبة الكلمات في النص لتجنب عقوبات حشو الكلمات المفتاحية (Keyword Stuffing) في محركات البحث.",
    seoTitle: "فاحص كثافة الكلمات المفتاحية عبر الإنترنت - تحليل محتوى SEO",
    metaDescription: "احسب النسبة المئوية لتكرار الكلمات والعبارات في مقالاتك لضمان محتوى طبيعي ومتوافق مع قواعد السيو.",
    h1Heading: "فاحص كثافة وتكرار الكلمات المفتاحية",
    shortIntro: "الصق مسودة مقالك لتقييم توزيع الكلمات الرئيسية والحفاظ على نسبة كثافة مثالية وطبيعية للقارئ.",
    features: ["تحليل الكلمات الفردية والعبارات المكونة من 2-3 كلمات", "تصفية تلقائية لكلمات التوقف الشائعة", "حساب النسبة المئوية للكثافة بدقة", "تنبيهات فورية عند تجاوز الحد الآمن للكثافة"],
    howToUseSteps: ["الصق نص المقال أو محتوى الصفحة في المربع", "حدد الحد الأدنى لطول الكلمات المراد فحصها", "راجع جدول التكرارات والنسب المئوية", "عدّل النص للوصول إلى النسبة المثالية (1-2.5%)"]
  },
  "canonical-generator": {
    name: "مولد الرابط الكنسي Canonical URL",
    description: "أنشئ وسوم rel='canonical' دقيقة لتوحيد قوة الصفحة وتجنب عقوبات المحتوى المكرر في محرك بحث Google.",
    seoTitle: "مولد وسوم الرابط الكنسي rel='canonical' عبر الإنترنت",
    metaDescription: "أنشئ وسم canonical لتحديد النسخة الأصلية والرسمية لصفحتك لدى محركات البحث ومنع تشتت الترتيب.",
    h1Heading: "مولد وسم الرابط الكنسي rel='canonical'",
    shortIntro: "احصل على كود HTML الدقيق للرابط الكنسي لحماية قوة ترتيب موقعك في ظل تعدد المتغيرات والروابط.",
    features: ["صيغة قياسية مطابقة لمعايير rel='canonical'", "دعم بروتوكولات HTTP/HTTPS والشرطات المائلة", "معالجة فورية وسريعة داخل المتصفح", "نسخ كود HTML بنقرة واحدة"],
    howToUseSteps: ["أدخل الرابط الرسمي والأساسي للصفحة", "تأكد من صحة البروتوكول والمسار", "راجع كود HTML المولد تلقائياً", "الصق الكود في قسم <head> من صفحتك"]
  },
  "hreflang-generator": {
    name: "مولد وسوم Hreflang للمواقع متعددة اللغات",
    description: "أنشئ وسوم hreflang المتبادلة للمواقع متعددة اللغات والاستهداف الجغرافي والدولي بدقة عالية.",
    seoTitle: "مولد وسوم Hreflang عبر الإنترنت - سيو المواقع متعددة اللغات",
    metaDescription: "قم بإنشاء وسوم rel='alternate' hreflang مع رموز اللغات ISO 639-1 ورموز الدول ISO 3166-1 للمواقع العالمية.",
    h1Heading: "مولد وسوم Hreflang للمواقع العالمية متعددة اللغات",
    shortIntro: "ساعد Google في توجيه الزوار تلقائياً إلى النسخة اللغوية والإقليمية الصحيحة والمناسبة لهم.",
    features: ["دعم كامل لرموز اللغات والدول القياسية ISO", "إدراج توجيه x-default للصفحة الافتراضية", "توليد الروابط البديلة المتبادلة بشكل صحيح", "تصدير بصيغة وسوم HTML أو خريطة موقع XML"],
    howToUseSteps: ["أضف روابط الصفحات لكل لغة ومنطقة تدعمها", "حدد رمز اللغة ورمز الدولة المناسبين", "عيّن الصفحة الافتراضية x-default", "انسخ الوسوم وضعها في قسم <head> لكل نسخة"]
  },
  "text-to-slug-generator": {
    name: "مولد الرابط الدائم (URL Slug)",
    description: "حوّل عناوين المقالات والنصوص إلى روابط URL نظيفة وسهلة القراءة وصديقة لمحركات البحث.",
    seoTitle: "مولد الروابط الدائمة URL Slug عبر الإنترنت - روابط نظيفة ومحسنة للسيو",
    metaDescription: "حول العناوين إلى روابط slug متوافقة مع السيو. ينظف الحروف الخاصة والمسافات والرموز تلقائياً.",
    h1Heading: "مولد الروابط الدائمة (URL Slug) المحسنة للسيو",
    shortIntro: "أنشئ عناوين روابط ويب واضحة وجذابة من عناوين مقالاتك أو منتجاتك لتسهيل فهرستها وتجربة المستخدم.",
    features: ["تنظيف تلقائي للرموز الخاصة وعلامات الترقيم", "اختيار الفاصل المناسب (شرطة أو شرطة سفلية)", "خيار لإزالة الكلمات الزائدة وغير المفيدة", "تحويل تلقائي إلى أحرف صغيرة"],
    howToUseSteps: ["أدخل أو الصق عنوان المقال أو الصفحة", "اختر الرمز الفاصل المفضل بين الكلمات", "شاهد الرابط النظيف المتولد في الوقت الفعلي", "انسخ الرابط واستخدمه في نظام إدارة المحتوى"]
  }
};
