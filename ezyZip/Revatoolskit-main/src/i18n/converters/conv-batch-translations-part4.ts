import type { LocalizedToolMeta } from "../seo/pilot-translations";

// ==========================================
// VIETNAMESE (VI) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_VI: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "Công Cụ Chuyển Đổi YAML sang JSON & JSON sang YAML",
    description: "Chuyển đổi tệp và cấu trúc dữ liệu YAML sang JSON và ngược lại ngay lập tức với tính năng kiểm tra cú pháp chính xác.",
    seoTitle: "Chuyển Đổi YAML sang JSON Online Miễn Phí - Đổi JSON sang YAML",
    metaDescription: "Chuyển đổi YAML sang JSON và ngược lại trực tuyến. Kiểm tra thụt lề, tải xuống tệp và xử lý hoàn toàn an toàn trên trình duyệt.",
    h1Heading: "Công Cụ Chuyển Đổi YAML sang JSON / JSON sang YAML Online",
    shortIntro: "Chuyển đổi tệp cấu hình giữa định dạng YAML và JSON với khả năng tự động nhận diện cú pháp và định dạng rõ ràng.",
    features: ["Chuyển đổi hai chiều tức thì (YAML <-> JSON)", "Kiểm tra cú pháp nghiêm ngặt trong thời gian thực", "Bảo toàn đầy đủ các kiểu dữ liệu gốc (mảng, boolean, số)", "Xử lý 100% phía trình duyệt bảo vệ quyền riêng tư"],
    howToUseSteps: ["Dán mã YAML hoặc JSON vào ô nhập liệu", "Chọn chiều chuyển đổi bạn mong muốn", "Kiểm tra cấu trúc đã chuyển đổi ở khung kết quả", "Sao chép mã hoặc tải xuống tệp tin"]
  },
  "json-to-excel-converter": {
    name: "Công Cụ Chuyển Đổi JSON sang Excel và CSV",
    description: "Chuyển đổi mảng và đối tượng JSON thành bảng tính Microsoft Excel (.xlsx) và tệp CSV chỉ trong vài giây.",
    seoTitle: "Chuyển Đổi JSON sang Excel Online - Đổi JSON sang XLSX và CSV",
    metaDescription: "Biến đổi dữ liệu JSON phức tạp thành tệp Excel (.xlsx) tải về được và bảng CSV có cấu trúc miễn phí.",
    h1Heading: "Chuyển Đổi JSON sang Excel / CSV Trực Tuyến",
    shortIntro: "Xuất phản hồi API và các đối tượng JSON lồng nhau sang bảng tính Excel sẵn sàng cho việc phân tích dữ liệu.",
    features: ["Tự động làm phẳng các cấu trúc JSON lồng nhau", "Xuất trực tiếp sang định dạng Microsoft Excel (.xlsx)", "Tùy chọn tải xuống dạng bảng CSV tiện lợi", "Xem trước bảng dữ liệu tương tác trước khi tải"],
    howToUseSteps: ["Dán mảng hoặc dữ liệu JSON vào trình biên tập", "Xem trước bảng tính được tạo tự động", "Chọn định dạng xuất là Excel (.xlsx) hoặc CSV", "Tải tệp bảng tính về máy của bạn"]
  },
  "curl-to-fetch-converter": {
    name: "Công Cụ Chuyển Đổi cURL sang Fetch (JavaScript)",
    description: "Chuyển đổi lệnh terminal cURL thành mã JavaScript fetch() hiện đại sẵn sàng nhúng vào ứng dụng web của bạn.",
    seoTitle: "Chuyển Đổi cURL sang Fetch Online - Đổi cURL sang JS Fetch",
    metaDescription: "Chuyển đổi các câu lệnh cURL thành mã JavaScript fetch() nguyên bản hoặc hàm async/await tức thì.",
    h1Heading: "Công Cụ Chuyển Đổi cURL sang JavaScript Fetch Online",
    shortIntro: "Dán lệnh cURL từ Postman hoặc terminal để nhận ngay đoạn mã JavaScript fetch chuẩn xác với headers và body.",
    features: ["Hỗ trợ đầy đủ các phương thức HTTP (GET, POST, PUT, DELETE, PATCH)", "Tự động ánh xạ tiêu đề headers và token xác thực", "Tạo mã async/await hiện đại và dễ đọc", "Tương thích hoàn toàn với payload JSON và form-data"],
    howToUseSteps: ["Dán lệnh cURL đã sao chép vào ô văn bản", "Mã JavaScript fetch() sẽ được tạo tự động ngay lập tức", "Chọn kiểu mã mong muốn (Promises hoặc async/await)", "Sao chép đoạn mã vào dự án của bạn"]
  },
  "diff-checker": {
    name: "Công Cụ So Sánh Văn Bản & Mã Nguồn (Diff Checker)",
    description: "So sánh hai văn bản hoặc tệp mã từng dòng để làm nổi bật các phần thêm vào, xóa bỏ và thay đổi bằng màu sắc trực quan.",
    seoTitle: "So Sánh Văn Bản & Mã Nguồn Online - Diff Checker",
    metaDescription: "So sánh hai đoạn văn bản hoặc tệp mã song song. Đánh dấu màu rõ ràng cho các dòng sửa đổi, đã xóa và mới thêm.",
    h1Heading: "So Sánh Văn Bản và Mã Nguồn Online (Diff Checker)",
    shortIntro: "Tìm ra điểm khác biệt chính xác giữa hai phiên bản tài liệu hoặc mã nguồn một cách nhanh chóng và rõ ràng.",
    features: ["So sánh chi tiết từng dòng và từng từ", "Chế độ xem chia đôi (Split) và hợp nhất (Unified)", "Màu sắc trực quan: xanh lá (thêm mới), đỏ (xóa bỏ)", "Thống kê chi tiết các thay đổi được phát hiện"],
    howToUseSteps: ["Dán văn bản gốc vào khung bên trái", "Dán văn bản đã sửa đổi vào khung bên phải", "Nhấp vào nút So sánh Văn bản", "Xem các điểm khác biệt được tô màu trên màn hình"]
  },
  "html-to-markdown": {
    name: "Công Cụ Chuyển Đổi HTML sang Markdown",
    description: "Chuyển đổi mã HTML có định dạng thành cú pháp Markdown (.md) sạch sẽ, giữ nguyên bảng, danh sách, liên kết và tiêu đề.",
    seoTitle: "Chuyển Đổi HTML sang Markdown Online - Đổi HTML sang MD",
    metaDescription: "Chuyển đổi mã HTML thành văn bản Markdown chuẩn. Hỗ trợ bảng biểu, trích dẫn, khối mã và hình ảnh.",
    h1Heading: "Công Cụ Chuyển Đổi HTML sang Markdown Online",
    shortIntro: "Chuyển đổi nội dung trang web hoặc thẻ HTML thành tài liệu Markdown chuẩn cho blog và tài liệu kỹ thuật.",
    features: ["Tự động loại bỏ các thẻ HTML thừa thãi", "Hỗ trợ đầy đủ cú pháp GitHub Flavored Markdown (GFM)", "Giữ nguyên các khối mã kèm tên ngôn ngữ", "Sao chép nhanh hoặc tải xuống tệp .md"],
    howToUseSteps: ["Dán đoạn mã HTML vào ô nhập liệu", "Quá trình chuyển sang Markdown diễn ra theo thời gian thực", "Kiểm tra bản xem trước hiển thị", "Sao chép văn bản Markdown thu được"]
  },
  "markdown-to-html": {
    name: "Công Cụ Chuyển Đổi Markdown sang HTML",
    description: "Chuyển đổi văn bản Markdown (.md) thành mã HTML chuẩn ngữ nghĩa với bản xem trước trực tiếp theo thời gian thực.",
    seoTitle: "Chuyển Đổi Markdown sang HTML Online - Render MD sang HTML",
    metaDescription: "Chuyển đổi tệp Markdown thành mã HTML ngữ nghĩa. Cấu trúc chuẩn cho blog, website và tài liệu hướng dẫn.",
    h1Heading: "Công Cụ Chuyển Đổi Markdown sang HTML Online",
    shortIntro: "Soạn thảo hoặc dán văn bản Markdown để nhận ngay mã HTML tương ứng với bản xem trước trực quan.",
    features: ["Tương thích hoàn toàn với GitHub Flavored Markdown (GFM)", "Tạo mã HTML5 ngữ nghĩa và gọn gàng", "Xem trước trực tiếp sống động trong khi nhập", "Tùy chọn sao chép mã HTML định dạng hoặc nén"],
    howToUseSteps: ["Nhập hoặc dán văn bản Markdown vào trình soạn thảo", "Xem bản hiển thị trực quan và mã HTML được tạo ra", "Điều chỉnh các tùy chọn định dạng nếu cần", "Sao chép mã HTML đã tạo"]
  },
  "css-clamp-calculator": {
    name: "Máy Tính CSS Clamp (Typography Co Giãn Linh Hoạt)",
    description: "Tính toán hàm CSS clamp() để tạo cỡ chữ và khoảng cách co giãn mượt mà, phản hồi tốt trên mọi kích thước màn hình.",
    seoTitle: "Máy Tính CSS Clamp Online - Typography & Khoảng Cách Linh Hoạt",
    metaDescription: "Tạo hàm CSS clamp(min, val, max) cho cỡ chữ và lề co giãn mượt mà từ thiết bị di động đến màn hình lớn.",
    h1Heading: "Máy Tính Typography Co Giãn CSS Clamp",
    shortIntro: "Xây dựng giao diện phản hồi hiện đại với phông chữ co giãn liên tục mà không cần viết hàng loạt media query tĩnh.",
    features: ["Tự động tính toán độ dốc (slope) và điểm cắt theo rem/vw", "Biểu đồ co giãn tương tác theo thời gian thực", "Tùy chỉnh linh hoạt độ rộng màn hình tối thiểu và tối đa", "Đoạn mã thuộc tính CSS sẵn sàng sao chép"],
    howToUseSteps: ["Nhập kích thước phông chữ nhỏ nhất và lớn nhất theo px hoặc rem", "Thiết lập độ rộng màn hình (viewport) bắt đầu và kết thúc", "Xem đồ thị biểu diễn đường cong tỷ lệ", "Sao chép hàm CSS clamp() đã tạo"]
  },
  "words-to-time-calculator": {
    name: "Tính Thời Gian Đọc & Thuyết Trình Theo Số Từ",
    description: "Tính toán thời gian ước tính để đọc thầm hoặc phát biểu thuyết trình dựa trên số lượng từ hoặc văn bản nhập vào.",
    seoTitle: "Tính Thời Gian Đọc & Nói Theo Số Từ - Công Cụ Trực Tuyến",
    metaDescription: "Tính toán mất bao nhiêu phút để đọc hoặc phát biểu một văn bản. Tùy chỉnh tốc độ từ mỗi phút (WPM) cho bài phát biểu và video.",
    h1Heading: "Công Cụ Tính Thời Gian Đọc và Thuyết Trình Theo Số Từ",
    shortIntro: "Ước tính chính xác thời lượng của các bài thuyết trình, phát biểu, bài viết blog và kịch bản video từ số từ.",
    features: ["Các chế độ tốc độ: đọc thầm, nói chậm, bình thường và nhanh", "Tính toán thời gian thực theo phút và giây", "Đếm đồng thời số từ, ký tự và đoạn văn", "Công cụ không thể thiếu cho diễn giả, podcaster và biên kịch"],
    howToUseSteps: ["Dán văn bản hoặc kịch bản vào vùng nhập", "Chọn tốc độ đọc hoặc nói mong muốn (WPM)", "Xem ngay thời lượng ước tính chính xác", "Điều chỉnh tốc độ cho phù hợp với phong cách của bạn"]
  }
};

// ==========================================
// KOREAN (KO) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_KO: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "YAML JSON 상호 변환기",
    description: "YAML과 JSON 파일 및 데이터 구조를 정확한 구문 검증과 함께 실시간으로 상호 변환합니다.",
    seoTitle: "YAML JSON 변환기 온라인 무료 - JSON을 YAML로 변환",
    metaDescription: "YAML을 JSON으로, JSON을 YAML로 온라인에서 즉시 변환하세요. 들여쓰기 검사, 파일 다운로드 및 안전한 브라우저 처리 지원.",
    h1Heading: "온라인 YAML JSON 상호 변환기",
    shortIntro: "자동 구문 인식과 깔끔한 서식 유지를 통해 설정 파일을 YAML과 JSON 간에 신속하게 변환합니다.",
    features: ["YAML과 JSON 간의 양방향 실시간 변환", "엄격한 실시간 구문 오류 감지 및 자동 포맷팅", "배열, 불리언, 숫자 등 원본 데이터 타입 완벽 보존", "서버 전송 없는 100% 안전한 브라우저 클라이언트 처리"],
    howToUseSteps: ["입력창에 YAML 또는 JSON 코드를 붙여넣습니다", "원하는 변환 방향을 선택합니다", "출력창에서 변환된 구조를 확인합니다", "결과를 복사하거나 파일로 다운로드합니다"]
  },
  "json-to-excel-converter": {
    name: "JSON Excel/CSV 변환기",
    description: "JSON 배열과 객체를 몇 초 만에 Microsoft Excel(.xlsx) 스프레드시트 및 CSV 표 파일로 변환합니다.",
    seoTitle: "JSON Excel 변환기 온라인 - JSON을 XLSX 및 CSV로 변환",
    metaDescription: "복잡한 JSON 데이터를 다운로드 가능한 엑셀 파일(.xlsx) 및 정돈된 CSV 표로 무료 변환하세요.",
    h1Heading: "온라인 JSON to Excel / CSV 변환기",
    shortIntro: "API 응답 데이터와 중첩된 JSON 객체를 분석에 바로 활용할 수 있는 엑셀 시트로 내보냅니다.",
    features: ["중첩된 JSON 구조의 자동 평탄화(Flatten)", "Microsoft Excel(.xlsx) 형식으로 직접 내보내기", "편리한 CSV 형식 다운로드 옵션", "다운로드 전 인터랙티브 테이블 미리보기 제공"],
    howToUseSteps: ["에디터에 JSON 배열이나 데이터를 붙여넣습니다", "자동 생성된 표 미리보기를 확인합니다", "Excel(.xlsx) 또는 CSV 형식을 선택합니다", "스프레드시트 파일을 즉시 다운로드합니다"]
  },
  "curl-to-fetch-converter": {
    name: "cURL Fetch (JavaScript) 변환기",
    description: "터미널의 cURL 명령어를 웹 앱에서 바로 사용할 수 있는 최신 JavaScript fetch() 코드로 변환합니다.",
    seoTitle: "cURL Fetch 변환기 온라인 - cURL을 JavaScript Fetch로 변환",
    metaDescription: "cURL 터미널 명령어를 표준 JavaScript fetch() 호출이나 async/await 함수로 즉시 변환하세요.",
    h1Heading: "온라인 cURL to JavaScript Fetch 변환기",
    shortIntro: "Postman이나 터미널에서 복사한 cURL 명령어를 헤더와 바디가 포함된 깔끔한 JS fetch 코드로 변환합니다.",
    features: ["모든 주요 HTTP 메서드(GET, POST, PUT, DELETE, PATCH) 지원", "헤더 및 인증 토큰 자동 매핑", "가독성 높은 최신 async/await 코드 생성", "JSON 페이로드 및 폼 데이터 완벽 호환"],
    howToUseSteps: ["복사한 cURL 명령어를 입력창에 붙여넣습니다", "JavaScript fetch() 코드가 실시간으로 자동 생성됩니다", "Promises 또는 async/await 코드 스타일을 선택합니다", "코드 스니펫을 프로젝트에 복사하여 사용합니다"]
  },
  "diff-checker": {
    name: "텍스트 및 코드 차이점 비교기 (Diff Checker)",
    description: "두 개의 텍스트나 소스 코드 파일을 줄 단위로 비교하여 추가, 삭제, 변경된 부분을 색상으로 강조 표시합니다.",
    seoTitle: "텍스트 및 코드 비교기 온라인 - Diff Checker 텍스트 차이점 검사",
    metaDescription: "두 텍스트나 코드 파일을 나란히 비교하세요. 변경, 삭제, 추가된 라인을 직관적인 색상으로 하이라이트합니다.",
    h1Heading: "온라인 텍스트 및 코드 비교기 (Diff Checker)",
    shortIntro: "문서나 프로그램 소스 코드의 두 버전 간의 정확한 차이점을 한눈에 파악할 수 있는 시각적 비교 도구입니다.",
    features: ["정밀한 줄 단위 및 단어 단위 차이점 비교", "좌우 분할(Split) 및 단일 통합(Unified) 뷰 모드", "직관적인 색상 강조: 녹색(추가), 빨간색(삭제)", "발견된 변경 사항에 대한 통계 요약 제공"],
    howToUseSteps: ["왼쪽 영역에 원본 텍스트를 붙여넣습니다", "오른쪽 영역에 수정된 텍스트를 붙여넣습니다", "텍스트 비교 버튼을 클릭합니다", "색상으로 강조된 차이점을 확인합니다"]
  },
  "html-to-markdown": {
    name: "HTML Markdown 변환기",
    description: "서식이 적용된 HTML 코드를 표, 목록, 링크, 제목을 보존하면서 깔끔한 Markdown(.md) 구문으로 변환합니다.",
    seoTitle: "HTML Markdown 변환기 온라인 - HTML을 MD로 변환",
    metaDescription: "HTML 코드를 깔끔한 마크다운 텍스트로 변환하세요. 표, 인용구, 코드 블록, 이미지 형식을 지원합니다.",
    h1Heading: "온라인 HTML to Markdown 변환기",
    shortIntro: "웹페이지 내용이나 HTML 태그를 블로그 및 기술 문서 작성용 표준 마크다운 문서로 신속하게 변환합니다.",
    features: ["불필요한 HTML 태그 자동 정리", "GitHub Flavored Markdown(GFM) 완벽 지원", "언어 태그가 포함된 코드 블록 구조 유지", "원클릭 복사 및 .md 파일 다운로드"],
    howToUseSteps: ["입력창에 HTML 코드를 붙여넣습니다", "실시간으로 마크다운 문서로 변환됩니다", "렌더링된 결과 미리보기를 확인합니다", "생성된 마크다운 텍스트를 복사합니다"]
  },
  "markdown-to-html": {
    name: "Markdown HTML 변환기",
    description: "Markdown(.md) 텍스트를 실시간 렌더링 미리보기와 함께 시맨틱 HTML 코드로 변환합니다.",
    seoTitle: "Markdown HTML 변환기 온라인 - MD를 HTML로 렌더링",
    metaDescription: "마크다운 파일을 시맨틱 HTML 코드로 변환하세요. 블로그, 웹사이트, 개발 문서에 적합한 깔끔한 마크업 생성.",
    h1Heading: "온라인 Markdown to HTML 변환기",
    shortIntro: "마크다운 텍스트를 작성하거나 붙여넣으면 시각적 미리보기와 함께 서식화된 HTML 코드를 즉시 얻을 수 있습니다.",
    features: ["GitHub Flavored Markdown(GFM)과의 완벽한 호환성", "깔끔하고 의미 있는 시맨틱 HTML5 코드 생성", "입력과 동시에 표시되는 실시간 라이브 뷰", "서식 유지 또는 압축 HTML 복사 옵션"],
    howToUseSteps: ["에디터에 마크다운 텍스트를 입력하거나 붙여넣습니다", "라이브 뷰와 생성된 HTML 코드를 확인합니다", "필요에 따라 출력 서식 옵션을 설정합니다", "생성된 HTML 코드를 복사합니다"]
  },
  "css-clamp-calculator": {
    name: "CSS Clamp 계산기 (반응형 유동 타이포그래피)",
    description: "화면 너비에 따라 매끄럽게 조절되는 반응형 폰트 크기 및 여백을 위한 CSS clamp() 함수 값을 계산합니다.",
    seoTitle: "CSS Clamp 계산기 온라인 - 반응형 유동 폰트 및 여백 계산",
    metaDescription: "모바일에서 대형 모니터까지 부드럽게 크기가 변하는 CSS clamp(min, val, max) 반응형 폰트 수치를 생성하세요.",
    h1Heading: "유동 타이포그래피 CSS Clamp 계산기",
    shortIntro: "수많은 미디어 쿼리를 작성할 필요 없이 자연스럽게 크기가 조절되는 현대적 반응형 디자인을 완성하세요.",
    features: ["기울기(slope) 및 절편(rem/vw 단위) 자동 산출", "실시간 반응형 스케일링 그래프 제공", "최소 및 최대 화면 너비 자유 설정", "즉시 복사 가능한 CSS 속성 코드 출력"],
    howToUseSteps: ["최소 및 최대 폰트 크기를 px 또는 rem 단위로 입력합니다", "시작 및 종료 화면 너비(viewport)를 지정합니다", "계산된 스케일 곡선 그래프를 확인합니다", "생성된 CSS clamp() 함수를 복사합니다"]
  },
  "words-to-time-calculator": {
    name: "단어/글자수 읽기 및 스피치 소요 시간 계산기",
    description: "단어 수나 입력된 텍스트를 기반으로 묵독 및 낭독(발표)에 걸리는 예상 시간을 분과 초 단위로 계산합니다.",
    seoTitle: "단어수 읽기 및 스피치 시간 계산기 - 온라인 도구",
    metaDescription: "원고를 읽거나 발표하는 데 몇 분이 걸리는지 계산하세요. 발표, 팟캐스트, 영상 대본에 맞춰 WPM 속도를 조절할 수 있습니다.",
    h1Heading: "단어수 기준 읽기 및 발표 시간 계산기",
    shortIntro: "원고 분량으로부터 프레젠테이션, 강연, 블로그 글, 영상 대본의 정확한 소요 시간을 사전에 예측하세요.",
    features: ["묵독, 느린 말, 보통 말, 빠른 스피치 템포 프리셋 제공", "분 및 초 단위의 실시간 소요 시간 산출", "단어 수, 글자 수, 문단 수 동시 집계", "연사, 유튜버, 팟캐스터 및 작가에게 필수적인 도구"],
    howToUseSteps: ["원고나 텍스트를 입력창에 붙여넣습니다", "원하는 읽기 또는 발표 속도(WPM)를 선택합니다", "계산된 예상 소요 시간을 즉시 확인합니다", "자신의 발표 스타일에 맞춰 속도를 미세 조정합니다"]
  }
};

// ==========================================
// ARABIC (AR) - BATCH 8.3: DATA TRANSFORM & CONVERTERS
// ==========================================
export const CONV_TOOLS_8_3_AR: Record<string, Partial<LocalizedToolMeta>> = {
  "yaml-json-converter": {
    name: "محول YAML إلى JSON و JSON إلى YAML",
    description: "تحويل ملفات وهياكل YAML إلى JSON والعكس بشكل فوري مع التحقق الدقيق من صحة القواعد النحوية.",
    seoTitle: "محول YAML إلى JSON مجاناً أونلاين - تحويل JSON إلى YAML",
    metaDescription: "حول YAML إلى JSON و JSON إلى YAML عبر الإنترنت. التحقق من المسافات البادئة وتنزيل الملفات ومعالجة آمنة في المتصفح.",
    h1Heading: "محول YAML إلى JSON و JSON إلى YAML أونلاين",
    shortIntro: "حول ملفات الإعدادات بين تنسيقي YAML و JSON مع التعرف التلقائي على البنية والتنسيق النظيف.",
    features: ["تحويل فوري ثنائي الاتجاه (YAML <-> JSON)", "تحقق صارم من الأخطاء في الوقت الفعلي", "الحفاظ الكامل على أنواع البيانات (المصفوفات، القيم المنطقية، الأرقام)", "معالجة كاملة 100% داخل المتصفح لخصوصية تامة"],
    howToUseSteps: ["الصق كود YAML أو JSON في حقل الإدخال", "اختر اتجاه التحويل المطلوب", "راجع الهيكل المحول في لوحة المخرجات", "انسخ النتيجة أو قم بتنزيل الملف"]
  },
  "json-to-excel-converter": {
    name: "محول JSON إلى Excel و CSV",
    description: "تحويل مصفوفات وكائنات JSON إلى جداول Microsoft Excel (.xlsx) وملفات CSV منظمة في ثوانٍ معدودة.",
    seoTitle: "محول JSON إلى Excel أونلاين - تحويل JSON إلى XLSX و CSV",
    metaDescription: "حول بيانات JSON المعقدة إلى جداول إكسيل (.xlsx) قابلة للتنزيل وجداول CSV مجاناً وبكل سهولة.",
    h1Heading: "محول JSON إلى Excel / CSV أونلاين",
    shortIntro: "تصدير استجابات واجهات برمجة التطبيقات وكائنات JSON المتداخلة إلى جداول بيانات جاهزة للتحليل.",
    features: ["تسطيح الهياكل المتداخلة تلقائياً", "تصدير مباشر بصيغة Microsoft Excel (.xlsx)", "خيار تنزيل بديل بصيغة CSV", "معاينة تفاعلية للجدول قبل التنزيل"],
    howToUseSteps: ["الصق مصفوفة أو كائن JSON في المحرر", "شاهد معاينة الجدول المنشأ تلقائياً", "اختر صيغة التصدير Excel (.xlsx) أو CSV", "قم بتنزيل ملف جدول البيانات فوراً"]
  },
  "curl-to-fetch-converter": {
    name: "محول cURL إلى Fetch (JavaScript)",
    description: "تحويل أوامر cURL الطرفية إلى كود JavaScript fetch() حديث وجاهز للاستخدام المباشر في تطبيقات الويب.",
    seoTitle: "محول cURL إلى Fetch أونلاين - تحويل cURL إلى JavaScript Fetch",
    metaDescription: "حول أوامر cURL الطرفية إلى استدعاءات JavaScript fetch() أصلية أو دوال async/await على الفور.",
    h1Heading: "محول cURL إلى JavaScript Fetch أونلاين",
    shortIntro: "الصق أوامر cURL من الطرفية أو Postman للحصول على كود JavaScript fetch نظيف مع الترويسات والبيانات.",
    features: ["دعم كافة طرق HTTP (GET, POST, PUT, DELETE, PATCH)", "ربط تلقائي للترويسات وتوكينات المصادقة", "توليد كود async/await حديث وسهل القراءة", "متوافق مع نصوص JSON وبيانات النماذج"],
    howToUseSteps: ["الصق أمر cURL المنسوخ في حقل النص", "سيتم إنشاء كود JavaScript fetch() فوراً", "اختر نمط الكود (Promises أو async/await)", "انسخ الكود البرمجي واستخدمه في مشروعك"]
  },
  "diff-checker": {
    name: "أداة مقارنة النصوص والأكواد (Diff Checker)",
    description: "مقارنة نصين أو ملفين برمجين سطراً بسطر لتسليط الضوء على الإضافات والحذف والتعديلات بألوان واضحة.",
    seoTitle: "مقارنة النصوص والأكواد أونلاين - Diff Checker لفحص الفروقات",
    metaDescription: "قارن بين نصين أو ملفين جنباً إلى جنب. تمييز لوني واضح للسطور المعدلة والمحذوفة والمضافة.",
    h1Heading: "أداة فحص ومقارنة الفروقات بين النصوص والأكواد",
    shortIntro: "اكتشف الاختلافات الدقيقة بين نسختين من مستند أو ملف كود من خلال عرض مقارنة مرئي ومميز.",
    features: ["مقارنة دقيقة سطراً بسطر وكلمة بكلمة", "عرض مقسم جنباً إلى جنب (Split) وعرض مدمج (Unified)", "ترميز لوني بديهي: أخضر (مضاف)، أحمر (محذوف)", "إحصائيات مفصلة لعدد الفروقات المكتشفة"],
    howToUseSteps: ["الصق النص الأصلي في اللوحة اليسرى", "الصق النص المعدل في اللوحة اليمنى", "انقر على زر مقارنة النصوص", "راجع التغييرات الموضحة بالألوان على الشاشة"]
  },
  "html-to-markdown": {
    name: "محول HTML إلى Markdown",
    description: "تحويل كود HTML المنسق إلى صيغة Markdown (.md) نظيفة مع الحفاظ على الجداول والقوائم والروابط والعناوين.",
    seoTitle: "محول HTML إلى Markdown أونلاين - تحويل HTML إلى MD",
    metaDescription: "حول كود HTML إلى نص Markdown نظيف. يدعم الجداول والاقتباسات والكتل البرمجية والصور.",
    h1Heading: "محول HTML إلى Markdown أونلاين",
    shortIntro: "حول محتوى صفحات الويب أو وسوم HTML بسرعة إلى مستندات Markdown قياسية للمدونات والتوثيق البرمجي.",
    features: ["إزالة تلقائية لوسوم HTML غير الضرورية", "دعم كامل لصيغة GitHub Flavored Markdown (GFM)", "الحفاظ على الكتل البرمجية مع تحديد اللغة", "نسخ سريع بنقرة واحدة أو تنزيل ملف .md"],
    howToUseSteps: ["الصق كود HTML في مساحة الإدخال", "يتم التحويل إلى Markdown في الوقت الفعلي", "راجع المعاينة التفاعلية للنتيجة", "انسخ نص Markdown الناتج"]
  },
  "markdown-to-html": {
    name: "محول Markdown إلى HTML",
    description: "تحويل نصوص Markdown (.md) إلى كود HTML دلالي مع معاينة بصرية حية للنتيجة في الوقت الفعلي.",
    seoTitle: "محول Markdown إلى HTML أونلاين - تصيير MD إلى HTML",
    metaDescription: "حول ملفات Markdown إلى كود HTML دلالي ومنسق. بنية نظيفة للمدونات والمواقع الإلكترونية والتوثيق.",
    h1Heading: "محول Markdown إلى HTML أونلاين",
    shortIntro: "اكتب أو الصق نص Markdown للحصول فوراً على كود HTML المقابل مع معاينة بصرية مباشرة.",
    features: ["توافق كامل مع صيغة GitHub Flavored Markdown (GFM)", "إنشاء كود HTML5 دلالي ومنظم", "معاينة بصرية مباشرة أثناء الكتابة", "خيارات لنسخ HTML منسق أو مضغوط"],
    howToUseSteps: ["اكتب أو الصق نص Markdown في المحرر", "شاهد المعاينة المباشرة وكود HTML المنشأ", "اضبط خيارات التنسيق حسب الحاجة", "انسخ كود HTML الناتج"]
  },
  "css-clamp-calculator": {
    name: "حاسبة CSS Clamp (الطباعة المرنة والخطوط التكيفية)",
    description: "حساب قيم دالة CSS clamp() لإنشاء أحجام خطوط ومسافات متجاوبة وسلسة تتكيف تلقائياً عبر أحجام الشاشات.",
    seoTitle: "حاسبة CSS Clamp أونلاين - خطوط ومسافات متجاوبة وانسيابية",
    metaDescription: "أنشئ دوال CSS clamp(min, val, max) لأحجام خطوط وهوامش تتغير بنعومة وانسيابية من الهاتف إلى الشاشات الكبيرة.",
    h1Heading: "حاسبة الطباعة المتجاوبة CSS Clamp",
    shortIntro: "أنشئ تصاميم عصرية متجاوبة بخطوط انسيابية دون الحاجة لكتابة العشرات من استعلامات الوسائط (Media Queries).",
    features: ["حساب تلقائي للميل (slope) ونقطة التقاطع بوحدات rem/vw", "رسم بياني تفاعلي لمنحنى التدرج اللوني والقياس", "تخصيص كامل للحد الأدنى والأقصى لعرض الشاشة", "كود خاصية CSS جاهز للنسخ المباشر"],
    howToUseSteps: ["أدخل الحد الأدنى والأقصى لحجم الخط بوحدة px أو rem", "حدد عرض الشاشة الابتدائي والنهائي (viewport)", "راجع منحنى التحجيم المحسوب بيانيًا", "انسخ دالة CSS clamp() الناتجة واستخدمها في CSS"]
  },
  "words-to-time-calculator": {
    name: "حاسبة وقت القراءة والإلقاء الصوتي بعدد الكلمات",
    description: "حساب الوقت التقديري للقراءة الصامتة أو الإلقاء والخطابة بناءً على عدد الكلمات أو النص المدخل بالدقائق والثواني.",
    seoTitle: "حاسبة وقت القراءة والإلقاء بعدد الكلمات - أداة مجانية أونلاين",
    metaDescription: "احسب كم دقيقة يستغرق قراءة أو إلقاء نصك. سرعة كلمات في الدقيقة (WPM) قابلة للتعديل للخطابات والفيديوهات والبودكاست.",
    h1Heading: "حاسبة وقت القراءة والحديث بعدد الكلمات",
    shortIntro: "تقدير دقيق للمدة الزمنية للعروض التقديمية والخطابات ومقالات المدونات ونصوص الفيديو من خلال حجم الكلمات.",
    features: ["أوضاع سرعة متعددة: قراءة صامتة، حديث بطيء، طبيعي وسريع", "حساب فوري بالدقائق والثواني في الوقت الفعلي", "إحصاء متزامن لعدد الكلمات والحروف والفقرات", "أداة أساسية للمتحدثين وصناع المحتوى والكتّاب"],
    howToUseSteps: ["الصق النص أو السيناريو في حقل الإدخال", "اختر سرعة القراءة أو الإلقاء المطلوبة (WPM)", "شاهد الوقت التقديري المستغرق على الفور", "عدل السرعة لتناسب أسلوب تقديمك الخاص"]
  }
};
