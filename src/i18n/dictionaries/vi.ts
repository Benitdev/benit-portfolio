import type { Dictionary } from "../types";

// Vietnamese translation. Must mirror the English dictionary shape exactly —
// `satisfies Dictionary` enforces it at compile time.
export const vi = {
  languageSwitcher: {
    label: "Ngôn ngữ",
  },
  nav: {
    links: ["Dự án", "Giới thiệu", "Công nghệ", "Phương pháp", "Kinh nghiệm", "Bài viết"],
    contact: "Liên hệ",
    role: "Kỹ sư phần mềm",
    menuIndex: "Mục lục điều hướng",
    toggleMenu: "Mở menu",
    home: "Phan Van Thien — trang chủ",
  },
  hero: {
    availability: "Đang nhận các vị trí chọn lọc",
    location: "Đà Nẵng, Việt Nam",
    kicker: "Kỹ sư phần mềm / 2026",
    focusEyebrow: "Trọng tâm kỹ thuật",
    statement: "Giao diện nhanh cho những sản phẩm không thể chậm.",
    systemsEyebrow: "Hệ thống vận hành",
    subhead:
      "Tôi biến những yêu cầu phức tạp thành hệ thống số rõ ràng, đo lường được và sẵn sàng cho vận hành.",
    techTags: ["React / Next.js", "WebGL", "Dịch vụ kiểu tĩnh"],
    primaryCta: "Xem dự án tiêu biểu",
    secondaryCta: "Liên hệ",
    selectedWork: "Dự án tiêu biểu",
    selectedWorkNote: "Hệ thống vận hành và kết quả đo lường được",
    specialties: ["Kiến trúc giao diện", "Hệ thống WebGL", "Tối ưu hiệu năng"],
    artifactLabel: "Hiện vật hệ thống 01",
    artifactNote: "Phản hồi con trỏ / 60 fps",
    identityRole: "Kỹ sư Frontend & Full-stack",
    identityStack: "React · Next.js · WebGL · 3+ năm, doanh nghiệp",
  },
  proof: {
    badge: "Bằng chứng từ vận hành",
    title: "Kết quả đứng vững với người dùng thật.",
    subhead:
      "Hiệu năng được đo lường, nền tảng dùng chung và kinh nghiệm bàn giao từ phần mềm dùng trong vận hành hằng ngày.",
    stats: [
      {
        label: "Năm xây dựng phần mềm vận hành",
        eyebrow: "Thâm niên vận hành",
        note: "Tài chính doanh nghiệp và thương mại B2B",
      },
      {
        label: "Mức cải thiện độ phản hồi giao diện trên nền tảng doanh nghiệp",
        eyebrow: "Cải thiện đo được",
        note: "Độ phản hồi của luồng công việc cốt lõi",
      },
      {
        label: "Kỹ sư trong đội Agile lớn nhất",
        eyebrow: "Quy mô bàn giao",
        note: "Cộng tác Agile liên chức năng",
      },
    ],
    deltaBaseline: "Ban đầu",
    deltaOptimized: "Tối ưu",
    timelineNow: "NAY",
    squadTopology: "Cấu trúc đội",
    squadDisciplines: "4 lĩnh vực",
    capabilityEyebrow: "Bản đồ năng lực",
    capabilityNote: "Công cụ thì hữu ích. Cách chúng kết nối mới là kỹ năng thực sự.",
    capabilityGroups: ["Hệ thống giao diện", "Dịch vụ & dữ liệu", "Kỹ năng bàn giao"],
  },
  about: {
    title: "Kỹ thuật vận hành với lợi thế hiệu năng",
    subhead:
      "Tôi thiết kế và phát hành ứng dụng web, nền tảng giao diện dùng chung và tính năng full-stack, nơi độ phản hồi, khả năng bảo trì và kết quả đo lường được là quan trọng.",
    roleLine: "Kỹ sư phần mềm Frontend & Full-stack",
    bio: "Ba năm làm phần mềm vận hành, từ nền tảng kế toán cho Deloitte đến thương mại B2B tại KOZOCOM, song song với việc xây dựng BenCode — không gian làm việc native vẽ bằng GPU trên macOS bằng Rust và GPUI. Phần lớn công việc của tôi nằm ở giao điểm giữa kiến trúc giao diện, hiệu năng kết xuất và kỹ thuật hệ thống.",
    focusLabel: "Trọng tâm hiện tại",
    focusAreas: [
      "Công cụ desktop native tăng tốc GPU với Rust và GPUI",
      "Giao diện trình duyệt thời gian thực với WebGL và GLSL",
      "Hệ thống thiết kế các đội khác áp dụng dễ dàng",
      "Tối ưu hiệu năng dựa trên dữ liệu đo, không phải phỏng đoán",
    ],
    signalLabels: ["Họ tên", "Đang ở", "Frontend", "Backend"],
  },
  projects: {
    title: "Sản phẩm đã đến tay người dùng thật",
    subhead:
      "Ứng dụng desktop native viết bằng Rust, tài chính doanh nghiệp, thương mại B2B, kiến trúc giao diện dùng chung và các chương trình tối ưu hiệu năng — mỗi dự án đều được xây dựng và duy trì cho người dùng thật.",
    featuredLabel: "Dự án nổi bật",
    caseStudy: "Case study",
    constraint: "Ràng buộc",
    contributionLabel: "Đóng góp của tôi",
    outcome: "Kết quả",
    visitSite: "Trang chủ",
    viewSource: "GitHub",
    items: [
      {
        title: "BenCode",
        client: "Ứng dụng desktop mã nguồn mở · macOS",
        year: "2026",
        role: "Tác giả · Rust & GPUI · Hệ thống & Giao diện",
        description:
          "Trạm điều khiển native trên macOS cho các coding-agent CLI — chạy song song Claude Code, Codex, Antigravity, Grok Build và OpenCode cùng trình soạn thảo native, đồ thị git, terminal bền vững và màn hình review diff theo từng lượt trong một cửa sổ vẽ bằng GPU. Xây dựng bằng Rust và GPUI, không dùng Electron.",
        challenge:
          "Chạy nhiều coding agent trên các tab terminal rời rạc làm phân mảnh ngữ cảnh, khó review diff, duyệt quyền và quản lý git — trong khi ứng dụng Electron tiêu tốn nhiều RAM.",
        contribution:
          "Thiết kế kiến trúc đa crate bằng Rust + GPUI điều khiển agent CLI qua stdio, giao diện tăng tốc Metal, PTY host bền vững trên Alacritty và luồng review thay đổi theo từng lượt.",
        impact: "Ứng dụng macOS native ~22 MB, vận hành song song 5 coding agent",
        signal: "Kết xuất native",
      },
      {
        title: "Nền tảng kế toán doanh nghiệp",
        client: "Deloitte, qua KOZOCOM",
        year: "2023 - Hiện tại",
        role: "Sở hữu frontend · hiệu năng · giao diện dùng chung",
        description:
          "Các đội kiểm toán và tài chính dùng nền tảng này hằng ngày cho khối lượng dữ liệu lớn. Tôi sở hữu các giao diện React phức tạp trên dịch vụ Golang, xây dựng nền tảng component dùng chung và dẫn dắt các đợt refactor giúp luồng công việc cốt lõi nhanh hơn rõ rệt.",
        challenge:
          "Các luồng tài chính dày đặc có tương tác chậm và mẫu giao diện thiếu nhất quán giữa các đội tính năng.",
        contribution:
          "Phân tích đường kết xuất, refactor các màn hình tốn kém và xây dựng các primitive giao diện tái sử dụng.",
        impact: "Phản hồi giao diện nhanh hơn ~30%",
        signal: "Thời gian phản hồi",
      },
      {
        title: "Hệ thống thương mại B2B Vegekul",
        client: "KOZOCOM",
        year: "2023",
        role: "Frontend sản phẩm · luồng quản trị",
        description:
          "Nền tảng đặt hàng kết nối nhà cung cấp nông sản tươi với nhà hàng. Tôi xây dựng luồng đặt hàng cho khách và công cụ quản trị nội bộ bằng React và PHP trong đội Agile 16 người, phát hành theo từng bước mà không làm gián đoạn vận hành.",
        challenge:
          "Nhà cung cấp và nhà hàng cần luồng đặt hàng đáng tin cậy trên các vai trò vận hành khác nhau.",
        contribution:
          "Xây dựng hành trình khách hàng và công cụ quản trị, đồng thời phối hợp bàn giao trong đội 16 người.",
        impact: "Luồng thương mại vận hành thật với đội 16 người",
        signal: "Đội bàn giao",
      },
      {
        title: "Kiến trúc component tái sử dụng",
        client: "Nền tảng nội bộ",
        year: "2023 - 2024",
        role: "Kiến trúc design system · trải nghiệm lập trình viên",
        description:
          "Một design system dựa trên Storybook thay thế các giao diện làm rời rạc giữa các đội tính năng. Tài liệu hóa mẫu thiết kế, mặc định về khả năng tiếp cận và lộ trình di chuyển để màn hình mới ra nhanh hơn với ít lỗi hồi quy hơn.",
        challenge:
          "Component làm rời rạc lặp lại gây lệch giao diện, review chậm và lỗi hồi quy không đáng có.",
        contribution:
          "Thiết kế primitive dùng chung, tài liệu hóa cách dùng và tạo lộ trình di chuyển để các đội áp dụng dần.",
        impact: "Được áp dụng bởi nhiều đội tính năng",
        signal: "Primitive dùng chung",
      },
      {
        title: "Chương trình tối ưu hiệu năng frontend",
        client: "Nền tảng doanh nghiệp",
        year: "2024",
        role: "Phân tích · kết xuất · bàn giao",
        description:
          "Một đợt rà soát các hành trình người dùng chậm nhất: phân tích đường kết xuất, siết chặt việc lấy dữ liệu và giảm dung lượng bundle. Các thay đổi nhắm vào những luồng mà sản phẩm và QA cho là khó chịu, không phải các chỉ số phù phiếm.",
        challenge:
          "Các luồng cốt lõi cảm thấy chậm dưới dữ liệu quy mô thật dù điểm tổng hợp vẫn ở mức chấp nhận được.",
        contribution:
          "Kết nối bằng chứng từ profiler với phản ánh của người dùng, rồi phát hành các bản sửa kết xuất và dữ liệu có mục tiêu.",
        impact: "Độ trễ thấp hơn trên các luồng cốt lõi",
        signal: "Ngân sách kết xuất",
      },
    ],
  },
  toolkit: {
    eyebrow: "Công nghệ",
    title: "Bộ công cụ vận hành tôi dùng hằng ngày",
    subhead:
      "React và Next.js có kiểu tĩnh ở lớp giao diện, dịch vụ và dữ liệu đáng tin cậy bên dưới, cùng những thói quen bàn giao giúp việc phát hành luôn dự đoán được.",
    groups: [
      {
        title: "Frontend & WebGL",
        summary:
          "Giao diện sản phẩm dễ tiếp cận, đồ họa trình duyệt thời gian thực, và công cụ giữ cho cả hai dễ bảo trì.",
      },
      {
        title: "Kiến trúc & backend",
        summary:
          "Dịch vụ có kiểu tĩnh, ranh giới dữ liệu rõ ràng và API ổn định khi tính năng mở rộng.",
      },
      {
        title: "Tay nghề & bàn giao",
        summary:
          "Chuẩn giao diện dùng chung, ngân sách hiệu năng và quy trình phát hành giúp giảm làm lại giữa các đội.",
      },
    ],
  },
  approach: {
    title: "Cách tôi làm việc",
    subhead:
      "Ba nguyên tắc tôi dùng khi phân tích, xây dựng và review phần mềm. Chúng giữ cho dự án tiến lên mà không hy sinh chất lượng sau khi ra mắt.",
    principleLabel: "Nguyên tắc",
    principles: [
      {
        title: "Tốc độ là một phần của sản phẩm",
        text: "Người dùng quyết định phần mềm có đáng tin hay không ngay trong giây tương tác đầu tiên. Tôi đặt ngân sách hiệu năng từ sớm, đo trước khi phỏng đoán, và xử lý hồi quy với mức độ khẩn cấp như lỗi chức năng.",
      },
      {
        title: "Xây dựng cho kỹ sư kế tiếp",
        text: "Cấu trúc dễ đọc, ranh giới có kiểu tĩnh và những trừu tượng hợp lý là quan trọng, vì sáu tháng nữa sẽ có người khác mở rộng mã. Tôi tối ưu cho sự rõ ràng còn lại sau bàn giao, không phải bản demo gây ấn tượng được một tuần.",
      },
      {
        title: "Phát hành theo từng bước đã kiểm chứng",
        text: "Tôi chia việc thành các lát có thể review, thống nhất phạm vi với sản phẩm từ sớm, và giữ vận hành ổn định trong khi lặp. Bàn giao dự đoán được thắng những bản phát hành lớn bị kẹt ở QA.",
      },
    ],
  },
  experience: {
    title: "Kinh nghiệm",
    subhead:
      "Một lộ trình thẳng từ nền tảng frontend đến bàn giao cấp doanh nghiệp tại KOZOCOM, với việc sở hữu ổn định những tính năng các đội dựa vào mỗi ngày.",
    items: [
      {
        period: "Th3 2023 - Hiện tại",
        role: "Kỹ sư phần mềm · KOZOCOM",
        summary:
          "Xây dựng và duy trì phần mềm doanh nghiệp cho khách hàng kiểm toán, tài chính và thương mại. Đã phát hành nền tảng kế toán cho Deloitte và hệ thống đặt hàng B2B với React, Golang và PHP, cùng kiến trúc giao diện dùng chung và công việc tối ưu giúp độ phản hồi tốt hơn khoảng 30%.",
      },
      {
        period: "Th9 2022 - Th1 2023",
        role: "Thực tập sinh Frontend · Safehorizons Software Service",
        summary:
          "Phát triển giao diện responsive bằng HTML, CSS, JavaScript và React. Sửa lỗi vận hành, siết hiệu năng trang, và học cách viết mã frontend trụ được với người dùng thật và deadline thật.",
      },
      {
        period: "Th9 2019 - Th6 2023",
        role: "Kỹ sư CNTT · Trường Đại học Sư phạm Kỹ thuật Đà Nẵng",
        summary:
          "Học kỹ thuật phần mềm, thuật toán, cơ sở dữ liệu và phát triển web. Những nền tảng đó vẫn định hình cách tôi nghĩ về luồng dữ liệu, ranh giới hệ thống và đánh đổi trong mã vận hành.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Nhận xét",
    title: "Đồng nghiệp nói gì",
    subhead:
      "Vài lời từ những người đã cùng tôi phát hành phần mềm vận hành.",
    items: [],
  },
  contact: {
    title: "Bắt đầu trao đổi",
    subhead:
      "Sẵn sàng cho các vị trí frontend, WebGL và full-stack, cùng một số công việc hợp đồng chọn lọc. Hãy chia sẻ điều bạn đang xây dựng và tôi sẽ phản hồi trong hai ngày làm việc.",
    nameLabel: "Tên",
    emailLabel: "Email",
    messageLabel: "Nội dung",
    namePlaceholder: "Nguyễn Văn A",
    emailPlaceholder: "ban@congty.com",
    messagePlaceholder:
      "Bạn đang xây dựng gì? Tiến độ, quy mô đội và nơi bạn cần hỗ trợ là những thông tin hữu ích.",
    submitIdle: "Gửi tin nhắn",
    submitSending: "Đang gửi…",
    submitNotice: "Đang gửi tin nhắn của bạn…",
    submitSuccess: "Đã gửi tin nhắn. Tôi sẽ phản hồi trong hai ngày làm việc.",
    submitError: "Đã có lỗi xảy ra. Vui lòng email trực tiếp cho tôi tại benitdev@gmail.com.",
    valueTitle: "Nơi tôi hỗ trợ tốt nhất",
    valueBody:
      "Ứng dụng React và Next.js làm mới, giao diện nặng WebGL, nền tảng design system, tính năng full-stack có kiểu tĩnh, và các bản sửa hiệu năng dựa trên số liệu thật.",
  },
  socialLabels: ["GitHub", "Email", "Vị trí"],
  blogPreview: {
    title: "Viết về xây dựng phần mềm",
    subhead:
      "Ghi chép về kết xuất, thiết kế API, hiệu năng frontend và vận hành cloud từ những dự án tôi đã phát hành, đo lường hoặc gỡ lỗi.",
    cta: "Tất cả bài viết",
  },
  footer: {
    headline: "Có sản phẩm đáng để phát hành?",
    subhead:
      "Tôi đồng hành cùng các đội về giao diện nhanh, tính năng full-stack đáng tin cậy, và WebGL sống động khi trải nghiệm cần đến.",
    cta: "Liên hệ",
    role: "Kỹ sư phần mềm · Đà Nẵng, Việt Nam",
    credit: "Xây dựng bằng Next.js, React Three Fiber và Tailwind.",
  },
} satisfies Dictionary;
