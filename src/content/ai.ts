/**
 * NỘI DUNG — AI AGENT, ĐỖ MI, PHÒNG BAN AI, DIARY ONE, HÀNH TRÌNH SẢN PHẨM.
 *
 * Nguyên tắc: chỉ mô tả là "đang chạy" những gì có bằng chứng (DIARY ONE
 * README, cập nhật 23/11/2026, app.diarymedia.online). Danh mục nhân sự AI là
 * GIẢI PHÁP CÓ THỂ TRIỂN KHAI theo từng doanh nghiệp, không phải sản phẩm đóng
 * gói đã bán thương mại.
 */

import type { FeatureStatus } from "./status";

/* ---------------------------------------------------------------- AI Agent */

export const aiProblems: readonly string[] = [
  "Nhân sự quá tải, việc dồn vào vài người chủ chốt.",
  "Quá nhiều việc lặp lại: trả lời câu hỏi giống nhau, tổng hợp số liệu, soạn báo cáo.",
  "Chi phí vận hành tăng nhưng năng suất không tăng theo.",
  "Khách nhắn ngoài giờ không được chăm sóc kịp thời.",
  "Dữ liệu nằm rải rác: Zalo riêng, Excel riêng, sổ tay riêng.",
  "Thiếu hệ thống tìm kiếm và theo dõi khách hàng tiềm năng.",
  "Dùng nhiều công cụ AI nhưng chưa nối thành một quy trình.",
];

/** Luồng làm việc của một AI Agent. */
export const agentFlow: readonly { title: string; body: string }[] = [
  { title: "Tiếp nhận nhiệm vụ", body: "Từ người quản lý, khách hàng hoặc lịch định kỳ." },
  { title: "Hiểu bối cảnh", body: "Đọc kho tri thức và dữ liệu được cấp quyền." },
  { title: "Lập kế hoạch", body: "Chia nhiệm vụ thành các bước cụ thể." },
  { title: "Dùng công cụ được cấp quyền", body: "CRM, kho tài liệu, kênh nhắn tin — chỉ trong phạm vi cho phép." },
  { title: "Thực hiện", body: "Việc nhạy cảm dừng lại chờ người duyệt." },
  { title: "Báo cáo", body: "Ghi lại đã làm gì, kết quả ra sao." },
  { title: "Phản hồi & cải thiện", body: "Người quản lý góp ý, Agent làm tốt hơn lần sau." },
];

export const aiTypes: readonly { name: string; analogy: string; body: string }[] = [
  {
    name: "AI Chatbot",
    analogy: "Như quầy lễ tân trả lời theo kịch bản",
    body: "Trả lời câu hỏi theo kịch bản hoặc tài liệu. Không tự làm việc thay bạn.",
  },
  {
    name: "AI Assistant",
    analogy: "Như một trợ lý ngồi cạnh bạn",
    body: "Giúp một người làm nhanh hơn khi được hỏi: soạn văn bản, tóm tắt, gợi ý.",
  },
  {
    name: "AI Agent",
    analogy: "Như một nhân sự được giao việc",
    body: "Nhận nhiệm vụ, tự lập kế hoạch, dùng công cụ được cấp quyền để làm và báo cáo lại.",
  },
  {
    name: "Multi-Agent",
    analogy: "Như một phòng ban phối hợp",
    body: "Nhiều Agent chuyên môn chuyền việc cho nhau, có người quản lý điều phối và duyệt.",
  },
];

export interface AiStaff {
  readonly id: string;
  readonly name: string;
  readonly tasks: readonly string[];
}

/** Danh mục giải pháp — cấu hình riêng cho từng doanh nghiệp. */
export const aiDepartment: readonly AiStaff[] = [
  {
    id: "executive",
    name: "AI Executive Assistant",
    tasks: ["Tổng hợp thông tin", "Hỗ trợ quản lý công việc", "Theo dõi lịch trình", "Báo cáo tiến độ", "Hỗ trợ ra quyết định"],
  },
  {
    id: "sales",
    name: "AI Sales Agent",
    tasks: ["Nghiên cứu khách hàng", "Phân tích nhu cầu", "Hỗ trợ tìm kiếm lead", "Soạn nội dung tiếp cận", "Quản lý dữ liệu CRM"],
  },
  {
    id: "marketing",
    name: "AI Marketing Agent",
    tasks: ["Nghiên cứu thị trường", "Phân tích đối thủ", "Lập kế hoạch Marketing", "Phân tích chỉ số quảng cáo", "Đề xuất tối ưu"],
  },
  {
    id: "content",
    name: "AI Content Agent",
    tasks: ["Nghiên cứu chủ đề", "Xây dựng tuyến nội dung", "Viết nội dung", "Phát triển kịch bản", "Sản xuất nội dung liên tục"],
  },
  {
    id: "creative",
    name: "AI Creative Agent",
    tasks: ["Phát triển concept", "Hỗ trợ thiết kế hình ảnh", "Hình ảnh sản phẩm", "Hỗ trợ video AI", "Kiểm soát nhận diện thương hiệu"],
  },
  {
    id: "cs",
    name: "AI Customer Service",
    tasks: ["Tra cứu sản phẩm", "Hỗ trợ tư vấn", "Tiếp nhận nhu cầu", "Chăm sóc sau bán", "Chuyển tiếp cho nhân sự phụ trách"],
  },
  {
    id: "operations",
    name: "AI Operations Agent",
    tasks: ["Theo dõi tiến độ", "Quản lý nhiệm vụ", "Hỗ trợ xây dựng SOP", "Tổng hợp báo cáo", "Phát hiện điểm nghẽn"],
  },
  {
    id: "knowledge",
    name: "AI Knowledge Agent",
    tasks: ["Quản lý kho tri thức", "Tra cứu tài liệu nội bộ", "Hỗ trợ đào tạo", "Chuẩn hoá thông tin", "Trả lời dựa trên dữ liệu được cấp quyền"],
  },
];

/** Nguyên tắc quản trị — mô tả là YÊU CẦU THIẾT KẾ của mọi Agent Diary Media dựng. */
export const governance: readonly { title: string; body: string }[] = [
  { title: "Human-in-the-loop", body: "Việc chi tiền, cam kết thương mại, gửi thông tin nhạy cảm phải có người duyệt." },
  { title: "Phân quyền theo vai trò", body: "Mỗi Agent chỉ thấy dữ liệu và công cụ của vai trò mình." },
  { title: "Quyền truy cập tri thức", body: "Agent trả lời trong phạm vi tài liệu được cấp, ngoài phạm vi thì chuyển người." },
  { title: "Nhật ký hoạt động", body: "Ghi lại Agent đã làm gì, khi nào, theo yêu cầu của ai." },
  { title: "Quy trình phê duyệt", body: "Hành động ra bên ngoài đi qua hàng chờ duyệt." },
  { title: "Kiểm soát chi phí", body: "Theo dõi chi phí AI theo từng Agent và từng tháng." },
  { title: "Bảo mật dữ liệu", body: "Khoá API và dữ liệu khách không bao giờ hiển thị công khai." },
  { title: "Xử lý lỗi", body: "Agent không chắc chắn thì dừng và báo người phụ trách." },
];

/* ------------------------------------------------------------------ ĐỖ MI */

export const doMi = {
  name: "ĐỖ MI",
  title: "AI Agent – Digital Employee",
  role: "Gương mặt đại diện AI của Diary Media · AI Business Companion",
  tagline: "Không chỉ là AI. Là một cộng sự số dành cho doanh nghiệp.",
  profile: [
    { label: "Họ tên", value: "ĐỖ MI" },
    { label: "Vị trí", value: "AI Agent – Digital Employee" },
    { label: "Đơn vị phát triển", value: "Diary Media" },
    { label: "Vai trò", value: "Cộng sự AI cho doanh nghiệp" },
    { label: "Năng lực", value: "Tuỳ chỉnh theo dữ liệu và phạm vi triển khai" },
    { label: "Quản lý", value: "Con người và hệ thống phân quyền" },
  ],
  traits: ["Chuyên nghiệp", "Gần gũi", "Thông minh", "Chủ động"],
  images: {
    portrait: { src: "/images/do-mi/do-mi-chan-dung.webp", alt: "ĐỖ MI — chân dung chính diện, kính gọng đỏ, áo len nâu" },
    glasses: { src: "/images/do-mi/do-mi-chinh-kinh.webp", alt: "ĐỖ MI chỉnh kính, mỉm cười" },
    profile: { src: "/images/do-mi/do-mi-nghieng.webp", alt: "ĐỖ MI — góc nghiêng" },
    full: { src: "/images/do-mi/do-mi-toan-than.webp", alt: "ĐỖ MI — toàn thân, áo len nâu, chân váy nâu, túi da" },
  },
  /** Nhiệm vụ CÓ THỂ cấu hình — phụ thuộc dữ liệu và tích hợp của từng doanh nghiệp. */
  tasks: [
    "Tiếp nhận và phân loại yêu cầu",
    "Trả lời khách dựa trên kho tri thức được duyệt",
    "Soạn nháp nội dung, báo giá, email",
    "Tổng hợp số liệu và báo cáo định kỳ",
    "Nhắc việc, theo dõi tiến độ",
    "Chuyển việc cho đúng người phụ trách",
  ],
  connections: [
    { name: "Website", status: "on-request" as FeatureStatus },
    { name: "Zalo OA", status: "on-request" as FeatureStatus },
    { name: "CRM / DIARY ONE", status: "on-request" as FeatureStatus },
    { name: "Kho tài liệu nội bộ", status: "on-request" as FeatureStatus },
    { name: "Email", status: "on-request" as FeatureStatus },
  ],
  withHumans: [
    { who: "Con người", does: "Giao việc, duyệt, ra quyết định" },
    { who: "ĐỖ MI", does: "Chuẩn bị, thực hiện phần lặp lại, báo cáo" },
    { who: "Hệ thống", does: "Phân quyền, ghi nhật ký, kiểm soát chi phí" },
  ],
  scenarios: [
    {
      title: "Cửa hàng F&B",
      body: "Khách hỏi menu, giờ mở cửa, đặt bàn ngoài giờ — ĐỖ MI trả lời từ thông tin được duyệt, đơn đặt chuyển cho quản lý xác nhận.",
    },
    {
      title: "Nhà phân phối",
      body: "Đại lý hỏi giá sỉ, tồn kho, chính sách — ĐỖ MI tra tài liệu, câu hỏi về giá đặc biệt chuyển sales phụ trách.",
    },
    {
      title: "Phòng Marketing",
      body: "Mỗi sáng tổng hợp số liệu quảng cáo, soạn nháp lịch nội dung tuần để trưởng nhóm duyệt.",
    },
  ],
} as const;

/* -------------------------------------------------------------- DIARY ONE */

export interface DiaryOneModule {
  readonly name: string;
  readonly body: string;
  readonly status: FeatureStatus;
}

/**
 * Trạng thái theo DIARY ONE README (23/11/2026): app quản trị NỘI BỘ của Diary
 * Media / DAY Agency, chạy thật tại app.diarymedia.online. "Đã triển khai" =
 * đang chạy trong vận hành nội bộ, không có nghĩa đã bán cho khách.
 */
export const diaryOneModules: readonly DiaryOneModule[] = [
  { name: "CRM", body: "Công ty, liên hệ, cơ hội, báo giá, nhập CRM từ file.", status: "live" },
  { name: "Unified Inbox", body: "Hộp thư hợp nhất: Zalo OA, Zalo cá nhân, nhóm Zalo, Telegram.", status: "live" },
  { name: "Project Management", body: "Dự án, chuyển hội thoại thành cơ hội thành dự án.", status: "live" },
  { name: "Task Management", body: "Công việc Kanban, bình luận, mission, nhắc việc.", status: "live" },
  { name: "Approval System", body: "Duyệt việc trước khi hành động ra bên ngoài.", status: "live" },
  { name: "Phân quyền", body: "Đăng nhập bảo mật, phân quyền theo workspace và vai trò.", status: "live" },
  { name: "AI Department", body: "Phòng ban AI nội bộ, trợ lý, ngân sách AI.", status: "live" },
  { name: "Knowledge Base", body: "Thư viện kiến thức nội bộ cho AI và nhân sự.", status: "live" },
  { name: "Creative Workspace", body: "Creative Lab và không gian hình ảnh.", status: "live" },
  { name: "Marketing & Performance", body: "Số liệu Meta Ads (chỉ đọc), khách thật từ quảng cáo, chi phí trên mỗi khách.", status: "live" },
  { name: "Báo cáo quản trị", body: "Bảng điều khiển, mức sử dụng app, chi phí AI.", status: "live" },
  { name: "AI Workforce cho khách hàng", body: "Thuê nhân sự AI có thẻ KPI, duyệt hành động, báo cáo chi phí thật.", status: "building" },
  { name: "Automation", body: "Tự động hoá quy trình lặp lại giữa các phân hệ.", status: "pilot" },
  { name: "Tích hợp đa nền tảng", body: "Kết nối thêm hệ thống của doanh nghiệp khi có API và quyền phù hợp.", status: "on-request" },
];

/* --------------------------------------------------- Hành trình sản phẩm */

export const productJourney: readonly { level: string; title: string; who: string; body: string; href: string }[] = [
  {
    level: "Cấp độ 01",
    title: "AI Agent",
    who: "Doanh nghiệp đã có nhân sự, muốn bổ sung năng lực AI.",
    body: "Diary Media dựng nhân sự AI hỗ trợ đội ngũ hiện tại.",
    href: "/ai-agent/",
  },
  {
    level: "Cấp độ 02",
    title: "AI Marketing Operation",
    who: "Doanh nghiệp muốn kết hợp AI với đội ngũ thực thi Marketing.",
    body: "Nối AI Agent, con người, nội dung và quy trình vận hành.",
    href: "/ai-agent/giai-phap-doanh-nghiep/",
  },
  {
    level: "Cấp độ 03",
    title: "Phòng Marketing thuê ngoài",
    who: "Doanh nghiệp cần một đội ngũ đồng hành từ chiến lược tới thực thi.",
    body: "Chiến lược, sản xuất, vận hành và tối ưu trong một đầu mối.",
    href: "/marketing-thue-ngoai/",
  },
];

/* ------------------------------------------------- AI Ads & Acquisition */

export const aiAdsResearch = {
  topics: [
    "AI Search & AI Search Visibility",
    "Conversational Acquisition",
    "AI Intent Mapping",
    "Contextual Advertising",
    "AI hỗ trợ phân tích khách hàng",
    "AI hỗ trợ tối ưu quảng cáo",
    "CRM và đo lường chuyển đổi",
    "Nghiên cứu nền tảng quảng cáo AI",
  ],
  pipeline: ["AI Intent Library", "Landing Page", "Tracking", "Campaign Pilot", "CRM", "Qualified Lead", "Case Study"],
} as const;

/** Điều cần đo trong thực tế — trang 03 báo giá AI Agent. */
export const aiMetrics: readonly string[] = [
  "Thời gian phản hồi đầu tiên",
  "Tỷ lệ lead đủ thông tin",
  "Tỷ lệ chuyển nhân sự",
  "Tỷ lệ chốt đơn",
];

/** Reel ra mắt ĐỖ MI trên Fanpage Diary Media. */
export const doMiLaunchVideo = {
  url: "https://www.facebook.com/reel/1811728576755253",
  embed:
    "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1811728576755253&show_text=false&width=360",
} as const;
