import type { LocalizedToolMeta } from "../seo/pilot-translations";

// ==========================================
// VIETNAMESE (VI) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_VI: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "Kiểm Tra Độ Mạnh Mật Khẩu",
    description: "Phân tích độ an toàn, entropy và khả năng chống bẻ khóa của mật khẩu theo thời gian thực với tính bảo mật tuyệt đối.",
    seoTitle: "Kiểm Tra Độ Mạnh Mật Khẩu Online - Đánh Giá An Toàn Mật Khẩu",
    metaDescription: "Kiểm tra độ bảo mật mật khẩu trực tiếp trên trình duyệt mà không gửi dữ liệu về máy chủ. Tính toán entropy và thời gian bẻ khóa.",
    h1Heading: "Công Cụ Kiểm Tra Độ Mạnh Mật Khẩu Online",
    shortIntro: "Đánh giá khả năng chống lại các cuộc tấn công dò mật khẩu một cách an toàn và riêng tư.",
    features: ["Tính toán entropy tính theo bit và thang điểm an toàn", "Ước tính thời gian bẻ khóa brute-force", "Phát hiện các mẫu lặp và ký tự thông dụng", "Xử lý 100% tại máy khách"],
    howToUseSteps: ["Nhập mật khẩu vào ô văn bản", "Xem chỉ số đo độ an toàn và các lời khuyên", "Cải thiện mật khẩu để đạt mức an toàn cao"]
  },
  "hash-generator": {
    name: "Tạo Mã Hash Mã Hóa (MD5, SHA-256, SHA-512)",
    description: "Tạo các mã hash mã hóa an toàn MD5, SHA-1, SHA-256, SHA-512 tức thì từ văn bản.",
    seoTitle: "Tạo Mã Hash Online - Tính MD5, SHA-1, SHA-256, SHA-512",
    metaDescription: "Tính toán mã băm kiểm tra tính toàn vẹn dữ liệu trực tuyến với hỗ trợ đầy đủ các thuật toán MD5, SHA-256, SHA-512.",
    h1Heading: "Công Cụ Tạo Mã Hash Mã Hóa Online",
    shortIntro: "Tạo dấu vân tay kỹ thuật số cho chuỗi văn bản để xác thực dữ liệu nhanh chóng.",
    features: ["Hỗ trợ MD5, SHA-1, SHA-256, SHA-512", "Tính toán thời gian thực khi gõ phím", "Sao chép nhanh bằng một cú nhấp chuột", "Bảo mật tuyệt đối không tải dữ liệu lên máy chủ"],
    howToUseSteps: ["Nhập văn bản cần băm", "Chọn thuật toán mã hóa mong muốn", "Sao chép mã hash được tạo"]
  },
  "jwt-decoder": {
    name: "Giải Mã Token JWT (JSON Web Token)",
    description: "Giải mã và kiểm tra phần header, payload của token JWT kèm kiểm tra thời hạn hết hạn an toàn trên trình duyệt.",
    seoTitle: "Giải Mã JWT Online Miễn Phí - Phân Tích JSON Web Token",
    metaDescription: "Kiểm tra cấu trúc token JWT an toàn trong trình duyệt. Xem claims, ngày hết hạn và chữ ký mà không làm lộ dữ liệu mật.",
    h1Heading: "Công Cụ Giải Mã Token JWT Online",
    shortIntro: "Xem và kiểm tra nội dung dữ liệu của JSON Web Token dễ dàng và an toàn.",
    features: ["Giải mã riêng biệt Header, Payload và Signature", "Chuyển đổi dấu thời gian UNIX sang ngày giờ dễ đọc", "Cảnh báo token đã hết hạn sử dụng", "Không lưu trữ hoặc truyền token ra ngoài"],
    howToUseSteps: ["Dán chuỗi token JWT vào ô nhập liệu", "Xem dữ liệu JSON đã được giải mã", "Kiểm tra quyền hạn và thời hạn token"]
  },
  "base64-converter": {
    name: "Bộ Chuyển Đổi Base64 (Mã Hóa & Giải Mã)",
    description: "Mã hóa văn bản sang Base64 và giải mã chuỗi Base64 về văn bản gốc với hỗ trợ đầy đủ UTF-8 Tiếng Việt.",
    seoTitle: "Mã Hóa và Giải Mã Base64 Online - Chuyển Đổi Văn Bản",
    metaDescription: "Công cụ trực tuyến miễn phí giúp mã hóa văn bản thành Base64 và giải mã ngược lại nhanh chóng, chính xác.",
    h1Heading: "Công Cụ Mã Hóa & Giải Mã Base64 Online",
    shortIntro: "Chuyển đổi dữ liệu sang định dạng Base64 và ngược lại an toàn, tiện lợi.",
    features: ["Chuyển đổi hai chiều theo thời gian thực", "Hỗ trợ đầy đủ tiếng Việt có dấu UTF-8", "Tự động phát hiện định dạng", "Sao chép kết quả nhanh"],
    howToUseSteps: ["Nhập văn bản hoặc chuỗi Base64", "Chọn Mã hóa hoặc Giải mã", "Sao chép kết quả thu được"]
  },
  "uuid-generator": {
    name: "Tạo Mã UUID / GUID (v4 & v1)",
    description: "Tạo định danh duy nhất toàn cầu (UUID v4) riêng lẻ hoặc hàng loạt với các tùy chọn định dạng linh hoạt.",
    seoTitle: "Tạo UUID v4 Online Miễn Phí - Sinh Mã GUID Duy Nhất",
    metaDescription: "Tạo mã UUID v4 ngẫu nhiên đạt chuẩn RFC 4122 số lượng lớn. Tùy chỉnh chữ hoa/thường và dấu gạch nối.",
    h1Heading: "Công Cụ Tạo Mã UUID / GUID Online",
    shortIntro: "Sinh các mã định danh duy nhất cho cơ sở dữ liệu, khóa chính và API.",
    features: ["Tạo hàng loạt lên đến 1000 mã UUID một lúc", "Tùy chọn chữ hoa/thường và dấu gạch nối", "Giá trị ngẫu nhiên an toàn mã hóa", "Xuất dữ liệu thuận tiện"],
    howToUseSteps: ["Chọn số lượng UUID cần tạo", "Tùy chỉnh định dạng theo nhu cầu", "Sao chép các mã UUID vừa tạo"]
  },
  "rsa-key-generator": {
    name: "Tạo Cặp Khóa RSA (Khóa Công Khai & Riêng Tư)",
    description: "Tạo cặp khóa mã hóa bất đối xứng RSA (2048 & 4096 bit) định dạng PEM cục bộ ngay trên trình duyệt.",
    seoTitle: "Tạo Khóa RSA Online - Cặp Khóa Công Khai & Bí Mật PEM",
    metaDescription: "Tạo cặp khóa RSA 2048 hoặc 4096 bit an toàn định dạng PEM sử dụng Web Crypto API trực tiếp trong trình duyệt.",
    h1Heading: "Công Cụ Tạo Cặp Khóa RSA Online",
    shortIntro: "Tạo cặp khóa công khai và bí mật phục vụ xác thực SSH, chứng chỉ SSL và mã hóa dữ liệu.",
    features: ["Tùy chọn độ dài khóa: 1024, 2048 và 4096 bit", "Định dạng PEM tiêu chuẩn (PKCS#1 & PKCS#8)", "Xử lý an toàn 100% trong trình duyệt", "Tải tệp khóa về máy tức thì"],
    howToUseSteps: ["Chọn kích thước khóa theo bit", "Nhấp vào nút Tạo Cặp Khóa", "Tải xuống hoặc sao chép các khóa được tạo"]
  },
  "sql-formatter": {
    name: "Định Dạng & Làm Đẹp Câu Lệnh SQL",
    description: "Định dạng và thụt lề các truy vấn SQL phức tạp cho MySQL, PostgreSQL, SQLite và Oracle.",
    seoTitle: "Định Dạng SQL Online Miễn Phí - Làm Đẹp Mã Truy Vấn SQL",
    metaDescription: "Biến các câu lệnh SQL lộn xộn thành mã nguồn rõ ràng, có cấu trúc và dễ đọc với tính năng tự động thụt dòng.",
    h1Heading: "Công Cụ Định Dạng & Làm Đẹp SQL",
    shortIntro: "Tối ưu hóa và làm đẹp câu truy vấn SQL chỉ với một cú nhấp chuột.",
    features: ["Hỗ trợ các hệ quản trị CSDL phổ biến", "Tự động viết hoa các từ khóa SQL", "Tùy chỉnh khoảng cách thụt dòng", "Tô sáng cú pháp trực quan"],
    howToUseSteps: ["Dán câu lệnh SQL chưa định dạng vào ô", "Chọn hệ quản trị CSDL tương ứng", "Nhấp Định dạng và sao chép kết quả"]
  },
  "cron-expression-generator": {
    name: "Tạo & Kiểm Tra Biểu Thức Cron",
    description: "Tạo và kiểm tra biểu thức Cron trực quan với lời giải thích bằng ngôn ngữ tự nhiên và lịch thực thi tiếp theo.",
    seoTitle: "Tạo Biểu Thức Cron Online - Lập Lịch Tác Vụ Crontab",
    metaDescription: "Tạo biểu thức Cron cho crontab Linux dễ dàng bằng giao diện đồ họa. Xem lịch chạy chi tiết tiếp theo.",
    h1Heading: "Công Cụ Tạo Biểu Thức Cron Online",
    shortIntro: "Xây dựng lịch tác vụ tự động crontab một cách chính xác mà không sợ sai cú pháp.",
    features: ["Trình chỉnh sửa trực quan theo phút, giờ, ngày", "Diễn giải lịch chạy dễ hiểu", "Hiển thị 5 thời điểm thực thi tiếp theo", "Chuẩn cú pháp Linux crontab"],
    howToUseSteps: ["Chọn tần suất lặp lại mong muốn", "Điều chỉnh thời gian và ngày thực thi", "Sao chép biểu thức Cron đã tạo"]
  }
};

// ==========================================
// KOREAN (KO) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_KO: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "비밀번호 보안 강도 측정기",
    description: "비밀번호의 안전성, 엔트로피, 해킹 취약성을 브라우저 내에서 완벽한 비공개로 실시간 진단합니다.",
    seoTitle: "비밀번호 강도 검사기 온라인 무료 - 안전성 및 해킹 시간 테스트",
    metaDescription: "서버 전송 없이 브라우저에서 안전하게 비밀번호 강도를 테스트하세요. 엔트로피 계산 및 무차별 대입 공격 해독 시간 예측.",
    h1Heading: "온라인 비밀번호 보안 강도 검사기",
    shortIntro: "비밀번호가 무차별 대입 공격에 얼마나 안전한지 비공개 환경에서 빠르고 안전하게 측정하세요.",
    features: ["비트 단위 엔트로피 계산 및 보안 점수", "무차별 대입(Brute-force) 해독 소요 시간 추정", "흔한 패턴 및 반복 문자 감지", "100% 클라이언트 측 안전 처리"],
    howToUseSteps: ["입력창에 비밀번호를 입력합니다", "강도 점수 및 추천 개선 사항을 확인합니다", "더 강력하고 안전한 비밀번호로 보완합니다"]
  },
  "hash-generator": {
    name: "암호화 해시 생성기 (MD5, SHA-256, SHA-512)",
    description: "MD5, SHA-1, SHA-256, SHA-512 등 다양한 암호화 해시값을 텍스트 입력 즉시 생성합니다.",
    seoTitle: "해시 생성기 온라인 무료 - MD5, SHA-1, SHA-256 해시값 계산",
    metaDescription: "텍스트에 대한 암호화 해시 및 체크섬을 온라인에서 즉시 계산하세요. MD5, SHA-256, SHA-512 완벽 지원.",
    h1Heading: "온라인 암호화 해시 생성기",
    shortIntro: "데이터 무결성 검증을 위한 디지털 지문(해시값)을 빠르고 안전하게 생성합니다.",
    features: ["MD5, SHA-1, SHA-256, SHA-512 알고리즘 지원", "입력과 동시에 이루어지는 실시간 계산", "원클릭 클립보드 복사", "서버 업로드 없는 완전한 개인정보 보호"],
    howToUseSteps: ["해시를 생성할 텍스트를 입력합니다", "원하는 해시 알고리즘을 선택합니다", "생성된 해시값을 복사합니다"]
  },
  "jwt-decoder": {
    name: "JWT 토큰 디코더 (JSON Web Token)",
    description: "JSON Web Token의 헤더와 페이로드를 디코딩하여 만료 일자 및 클레임 데이터를 안전하게 검사합니다.",
    seoTitle: "JWT 디코더 온라인 무료 - JSON Web Token 해석 및 검증",
    metaDescription: "브라우저에서 안전하게 JWT 토큰을 디코딩하세요. 비밀 키 유출 위험 없이 페이로드 및 만료 일자 확인.",
    h1Heading: "온라인 JWT 토큰 디코더 & 분석기",
    shortIntro: "JSON Web Token의 구성 요소와 데이터를 손쉽고 안전하게 검증하세요.",
    features: ["Header, Payload, Signature 분리 디코딩", "UNIX 타임스탬프의 가독성 높은 날짜 자동 변환", "만료된 토큰에 대한 시각적 경고", "외부 서버로 토큰 미전송"],
    howToUseSteps: ["JWT 토큰을 입력창에 붙여넣습니다", "디코딩된 JSON 데이터를 확인합니다", "유효 기간과 클레임 권한을 검사합니다"]
  },
  "base64-converter": {
    name: "Base64 인코더 & 디코더 (상호 변환)",
    description: "텍스트와 데이터를 Base64 형식으로 인코딩하거나 원본 텍스트로 디코딩합니다 (UTF-8 한글 완벽 지원).",
    seoTitle: "Base64 변환기 온라인 무료 - 텍스트 인코딩 및 디코딩",
    metaDescription: "텍스트를 Base64로 인코딩하거나 Base64 문자열을 원본 텍스트로 디코딩하는 무료 온라인 도구.",
    h1Heading: "온라인 Base64 인코더 및 디코더",
    shortIntro: "문자열과 Base64 간의 양방향 변환을 안전하고 신속하게 수행하세요.",
    features: ["실시간 양방향 인코딩 및 디코딩", "한글 UTF-8 문자 완벽 지원", "입력 데이터 형식 자동 감지", "원클릭 빠른 복사"],
    howToUseSteps: ["텍스트 또는 Base64 문자열을 입력합니다", "인코딩 또는 디코딩을 선택합니다", "변환 결과를 복사합니다"]
  },
  "uuid-generator": {
    name: "UUID / GUID 생성기 (v4 및 v1)",
    description: "범용 고유 식별자(UUID v4)를 대소문자 및 하이픈 옵션과 함께 단일 또는 대량으로 즉시 생성합니다.",
    seoTitle: "UUID v4 생성기 온라인 무료 - GUID 대량 생성 도구",
    metaDescription: "RFC 4122 표준을 준수하는 UUID v4 고유 식별자를 생성하세요. 대소문자 및 하이픈 포함 옵션 제공.",
    h1Heading: "온라인 UUID / GUID 생성기",
    shortIntro: "데이터베이스와 API의 기본 키에 사용할 고유 식별자를 신속하게 생성하세요.",
    features: ["한 번에 최대 1000개의 UUID 대량 생성", "대소문자 및 하이픈 유무 커스텀 설정", "암호학적으로 안전한 난수 기반 생성", "간편한 내보내기"],
    howToUseSteps: ["생성할 UUID 개수를 지정합니다", "서식 옵션을 설정합니다", "생성된 UUID 목록을 복사합니다"]
  },
  "rsa-key-generator": {
    name: "RSA 키 쌍 생성기 (공개키 및 개인키)",
    description: "2048비트 및 4096비트 RSA 비대칭 암호화 키 쌍(PEM 형식)을 브라우저 내에서 안전하게 로컬 생성합니다.",
    seoTitle: "RSA 키 생성기 온라인 무료 - 공개키 및 비밀키 PEM 생성",
    metaDescription: "Web Crypto API를 사용하여 브라우저 내에서 2048 또는 4096비트 RSA 키 쌍을 안전하게 생성하세요.",
    h1Heading: "온라인 RSA 키 쌍 생성기",
    shortIntro: "SSH 인증, SSL 인증서 및 비대칭 암호화에 사용할 안전한 공개키/개인키 쌍을 생성합니다.",
    features: ["1024, 2048, 4096비트 키 크기 지원", "표준 PEM 형식 (PKCS#1 & PKCS#8)", "브라우저 내 100% 로컬 생성으로 높은 보안성", "키 파일 즉시 다운로드"],
    howToUseSteps: ["키 비트 크기를 선택합니다", "키 쌍 생성 버튼을 클릭합니다", "공개키와 개인키를 다운로드하거나 복사합니다"]
  },
  "sql-formatter": {
    name: "SQL 쿼리 포매터 & 코드 정렬기",
    description: "MySQL, PostgreSQL, SQLite, Oracle 등 복잡한 SQL 쿼리를 깔끔하게 들여쓰기하고 정리합니다.",
    seoTitle: "SQL 포매터 온라인 무료 - SQL 쿼리 가독성 정렬 및 정리",
    metaDescription: "복잡하고 읽기 힘든 SQL 쿼리를 자동 들여쓰기와 예약어 대문자 변환으로 깔끔하게 정리하세요.",
    h1Heading: "온라인 SQL 포매터 & 쿼리 정리기",
    shortIntro: "난잡한 SQL 코드를 원클릭으로 표준적이고 읽기 쉬운 형태로 변환하세요.",
    features: ["주요 SQL 방언(MySQL, Postgres, Oracle 등) 지원", "SQL 예약어 자동 대문자 변환", "사용자 정의 가능한 들여쓰기", "실시간 구문 강조"],
    howToUseSteps: ["정리할 SQL 쿼리를 붙여넣습니다", "해당 데이터베이스 종류를 선택합니다", "포맷팅 버튼을 누르고 결과를 복사합니다"]
  },
  "cron-expression-generator": {
    name: "Cron 표현식 생성기 & 유효성 검사기",
    description: "Cron 스케줄 표현식을 시각적으로 작성하고, 자연어 해석 및 향후 실행 일정을 미리 확인합니다.",
    seoTitle: "Cron 표현식 생성기 온라인 무료 - Crontab 작업 스케줄러",
    metaDescription: "리눅스 crontab 작업을 위한 Cron 표현식을 시각적으로 손쉽게 생성하세요. 다음 실행 예정 일시 제공.",
    h1Heading: "온라인 Cron 표현식 생성기",
    shortIntro: "문법 오류 없이 직관적인 UI로 정기 실행 크론 스케줄을 작성하세요.",
    features: ["분, 시, 일, 요일별 시각적 편집기", "한국어 자연어 해석 실시간 제공", "다음 5회 실행 예정 일시 자동 계산", "표준 리눅스 crontab 문법 준수"],
    howToUseSteps: ["원하는 반복 주기를 선택합니다", "실행 시간과 요일을 설정합니다", "완성된 Cron 표현식을 복사합니다"]
  }
};

// ==========================================
// ARABIC (AR) - BATCH 8.2: CODE & SECURITY
// ==========================================
export const CODE_SEC_TOOLS_8_2_AR: Record<string, Partial<LocalizedToolMeta>> = {
  "password-strength-checker": {
    name: "فاحص قوة وأمان كلمات المرور",
    description: "حلل مدى قوة وحصانة كلمات المرور الخاصة بك في الوقت الفعلي مع الحفاظ التام على خصوصيتك وأمان بياناتك.",
    seoTitle: "فاحص قوة كلمة المرور أونلاين مجاناً - اختبار أمان وكسر كلمة السر",
    metaDescription: "اختبر مدى صعوبة اختراق كلمة مرورك داخل متصفحك مباشرة دون إرسال البيانات لأي خادم. حساب الإنتروبيا والوقت المقدر للكسر.",
    h1Heading: "فاحص قوة كلمة المرور والأمان أونلاين",
    shortIntro: "اكتشف مدى مناعة كلمة سرك ضد هجمات القوة الغاشمة بأسلوب آمن وسري تماماً.",
    features: ["حساب الإنتروبيا بالبت ودرجة الأمان الإجمالية", "تقدير الوقت اللازم لكسر كلمة المرور بالهجوم الغاشم", "اكتشاف الأنماط والتكرارات الشائعة", "معالجة محلية 100% داخل المتصفح"],
    howToUseSteps: ["اكتب كلمة المرور في حقل الإدخال", "راجع مؤشر القوة والنصائح المقترحة", "قم بتحسين كلمة المرور لتصبح فائقة الأمان"]
  },
  "hash-generator": {
    name: "مولد الهاش المشفر (MD5, SHA-256, SHA-512)",
    description: "قم بإنشاء بصمات رقمية وتجزئات مشفرة آمنة مثل MD5 و SHA-1 و SHA-256 و SHA-512 فورياً.",
    seoTitle: "مولد الهاش المشفر أونلاين - حساب MD5 و SHA-256 و SHA-512",
    metaDescription: "احسب قيم التجزئة المشفرة للنصوص وسلاسل البيانات أونلاين بدقة مع دعم كامل لخوارزميات MD5 و SHA-256.",
    h1Heading: "مولد الهاش والتجزئة المشفرة أونلاين",
    shortIntro: "أنشئ بصمات رقمية مؤمنة للتحقق من سلامة وصحة البيانات والنصوص.",
    features: ["دعم خوارزميات MD5 و SHA-1 و SHA-256 و SHA-512", "حساب فوري متزامن أثناء الكتابة", "نسخ سريع بضغطة زر واحدة", "أمان تام وخصوصية كاملة دون رفع بيانات"],
    howToUseSteps: ["أدخل النص المراد تشفيره", "اختر خوارزمية الهاش المطلوبة", "انسخ الهاش الناتج بسهولة"]
  },
  "jwt-decoder": {
    name: "محلل ومفكك رموز JWT (JSON Web Token)",
    description: "فك شفرة وفحص ترويسة وبيانات رموز JWT مع التحقق من تواريخ الصلاحية والانتهاء بأمان.",
    seoTitle: "محلل رموز JWT أونلاين مجاناً - فحص رموز JSON Web Token",
    metaDescription: "افحص واقرأ محتويات رموز JWT بأمان في متصفحك. استعرض البيانات والصلاحيات وتاريخ الانتهاء دون كشف المفاتيح.",
    h1Heading: "محلل وفاحص رموز JWT أونلاين",
    shortIntro: "استعرض محتويات وبيانات JSON Web Token وتحقق من صلاحيتها بسرعة وموثوقية.",
    features: ["فك تشفير منفصل للترويسة (Header) والحمولة (Payload) والتوقيع", "تحويل الطوابع الزمنية UNIX إلى تواريخ مقروءة", "تنبيه بصري فوري عند انتهاء صلاحية الرمز", "معالجة آمنة دون إرسال الرموز إلى خوادم خارجية"],
    howToUseSteps: ["الصق رمز JWT في المساحة المخصصة", "استعرض بيانات JSON المفككة", "تحقق من الصلاحيات وتاريخ الانتهاء"]
  },
  "base64-converter": {
    name: "محول Base64 (تشفير وفك تشفير)",
    description: "قم بتحويل النصوص والبيانات إلى صيغة Base64 وفك شفرتها للنص الأصلي مع دعم كامل للغة العربية UTF-8.",
    seoTitle: "محول Base64 أونلاين مجاناً - تشفير وفك تشفير النصوص",
    metaDescription: "أداة مجانية لتحويل النصوص إلى ترميز Base64 وفك تشفيرها بسهولة مع دعم مثالي للحروف العربية والرموز.",
    h1Heading: "محول ترميز Base64 أونلاين",
    shortIntro: "حول نصوصك وبياناتك من وإلى تنسيق Base64 بطريقة فورية وموثوقة.",
    features: ["تحويل فوري ثنائي الاتجاه", "دعم كامل للأحرف العربية ونظام UTF-8", "كشف تلقائي لنوع التنسيق المدخل", "نسخ سريع إلى الحافظة"],
    howToUseSteps: ["أدخل النص أو سلسلة Base64", "اختر تشفير أو فك تشفير", "انسخ النتيجة النهائية"]
  },
  "uuid-generator": {
    name: "مولد المعرفات الفريدة UUID / GUID (v4 و v1)",
    description: "أنشئ معرفات فريدة عالمياً (UUID v4) فردياً أو مجمّعاً مع خيارات تنسيق متعددة للأحرف والشرطات.",
    seoTitle: "مولد UUID v4 أونلاين مجاناً - إنشاء معرفات GUID الفريدة",
    metaDescription: "أنشئ معرفات UUID عشوائية متوافقة مع معيار RFC 4122. خيارات للأحرف الكبيرة والصغيرة والشرطات.",
    h1Heading: "مولد المعرفات الفريدة UUID / GUID أونلاين",
    shortIntro: "أنشئ معرفات عشوائية فريدة لاستخدامها في قواعد البيانات والمفاتيح الأساسية للواجهات البرمجية.",
    features: ["توليد حتى 1000 معرف دفعة واحدة", "خيارات تخصيص الأحرف الكبيرة وإدراج الشرطات", "قيم عشوائية آمنة تشفيرياً", "تصدير ونسخ سهل وسريع"],
    howToUseSteps: ["حدد عدد المعرفات المطلوب توليدها", "اضبط خيارات التنسيق المفضلة", "انسخ المعرفات الناتجة"]
  },
  "rsa-key-generator": {
    name: "مولد أزواج مفاتيح RSA (مفتاح عام وخاص)",
    description: "أنشئ أزواج مفاتيح تشفير غير متماثلة RSA (2048 و 4096 بت) بصيغة PEM محلياً في متصفحك.",
    seoTitle: "مولد مفاتيح RSA أونلاين - توليد المفتاح العام والخاص PEM",
    metaDescription: "أنشئ مفاتيح RSA مشفرة وآمنة بأطوال 2048 أو 4096 بت بصيغة PEM عبر Web Crypto API محلياً وبسرية تامة.",
    h1Heading: "مولد أزواج مفاتيح RSA المشفرة أونلاين",
    shortIntro: "أنشئ أزواج المفاتيح العامة والخاصة للمصادقة عبر SSH وشهادات SSL والتشفير اللاتماثلي.",
    features: ["أحجام مفاتيح متعددة: 1024 و 2048 و 4096 بت", "صيغة PEM القياسية (PKCS#1 و PKCS#8)", "توليد محلي فائق الأمان داخل المتصفح", "تحميل ملفات المفاتيح مباشرة بضغطة زر"],
    howToUseSteps: ["اختر طول المفتاح بالبت", "انقر على زر توليد زوج المفاتيح", "قم بتحميل أو نسخ المفتاح العام والخاص"]
  },
  "sql-formatter": {
    name: "منسق ومجمّل استعلامات SQL",
    description: "قم بتنسيق وإعادة ضبط المسافات البادئة لاستعلامات SQL المعقدة لـ MySQL و PostgreSQL و SQLite و Oracle.",
    seoTitle: "منسق SQL أونلاين مجاناً - تجميل وترتيب كود استعلامات SQL",
    metaDescription: "حوّل أوامر SQL المعقدة وغير المنظمة إلى كود منظم ومقروء مع المحاذاة التلقائية وتكبير الكلمات المفتاحية.",
    h1Heading: "منسق ومجمّل كود SQL أونلاين",
    shortIntro: "رتّب استعلامات SQL غير المنسقة إلى كود نظيف واحترافي بنقرة واحدة فقط.",
    features: ["دعم مختلف لهجات SQL الشهيرة", "تحويل الكلمات المفتاحية تلقائياً إلى حروف كبيرة", "مسافات بادئة قابلة للتخصيص", "تمييز دقيق لبنية الكود اللغوية"],
    howToUseSteps: ["الصق استعلام SQL غير المنسق", "اختر نوع قاعدة البيانات", "انقر على تنسيق وانسخ الكود المنظم"]
  },
  "cron-expression-generator": {
    name: "مولد وفاحص تعبيرات Cron للجدولة",
    description: "أنشئ وتحقق من تعبيرات Cron للجدولة بواجهة بصرية مع شرح باللغة الطبيعية ومواعيد التشغيل القادمة.",
    seoTitle: "مولد تعبيرات Cron أونلاين - جدولة مهام Crontab",
    metaDescription: "أنشئ تعبيرات Cron لمهام خوادم Linux crontab بأسلوب مرئي سهل وتعرف على أوقات التشغيل المستقبلية.",
    h1Heading: "مولد ومحلل تعبيرات Cron أونلاين",
    shortIntro: "صمم جداول المهام التلقائية لـ crontab دون القلق من أخطاء الصيغة البرمجية.",
    features: ["محرر مرئي للدقائق والساعات والأيام", "شرح وتفسير فوري باللغة العربية", "عرض أوقات التشغيل الخمسة القادمة", "صيغة قياسية متوافقة تماماً مع Linux"],
    howToUseSteps: ["اختر وتيرة التكرار المرغوبة", "اضبط الساعات والأيام بدقة", "انسخ تعبير Cron النهائي"]
  }
};
