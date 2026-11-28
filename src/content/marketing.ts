/**
 * NỘI DUNG — PHÒNG MARKETING THUÊ NGOÀI (/marketing-thue-ngoai/).
 * Giá và quyền lợi gói nằm ở `pricing.ts`, không lặp lại ở đây.
 */

export const marketingPains: readonly string[] = [
  "Tuyển một nhân sự Marketing nhưng bắt họ gánh quá nhiều đầu việc.",
  "Có người viết content nhưng không có người thiết kế.",
  "Có người thiết kế nhưng không có ai làm chiến lược.",
  "Có video đẹp nhưng không tạo ra chuyển đổi.",
  "Chạy quảng cáo nhưng thiếu hệ thống nội dung phía sau.",
  "Mỗi bộ phận làm một kiểu, rời rạc, không chung mục tiêu.",
  "Chủ doanh nghiệp phải tự quản từng đầu việc nhỏ.",
  "Chi phí tuyển, đào tạo và thay người ngày càng lớn.",
  "Không có hệ thống báo cáo và đo lường rõ ràng.",
  "Sản phẩm tốt nhưng chưa biết cách phát triển thị trường số.",
];

export interface Specialty {
  readonly no: string;
  readonly title: string;
  readonly en: string;
  readonly items: readonly string[];
}

export const marketingSpecialties: readonly Specialty[] = [
  {
    no: "01",
    title: "Content Marketing",
    en: "Nội dung",
    items: [
      "Nghiên cứu khách hàng",
      "Xây dựng tuyến nội dung",
      "Lập kế hoạch nội dung",
      "Viết bài truyền thông",
      "Viết nội dung bán hàng",
      "Xây dựng kịch bản video",
      "Quản lý thông điệp thương hiệu",
    ],
  },
  {
    no: "02",
    title: "SEO & Digital",
    en: "Hiện diện số",
    items: [
      "Nghiên cứu từ khoá",
      "Tối ưu nội dung website",
      "Phát triển nội dung SEO",
      "Tối ưu hiện diện thương hiệu trên môi trường số",
      "Nghiên cứu khả năng hiển thị trên công cụ tìm kiếm AI",
      "Theo dõi hiệu quả theo phạm vi triển khai",
    ],
  },
  {
    no: "03",
    title: "Graphic Design",
    en: "Thiết kế",
    items: [
      "Thiết kế hình ảnh truyền thông",
      "Thiết kế nội dung bán hàng",
      "Banner, poster, carousel",
      "Đồng bộ nhận diện thương hiệu",
      "Ứng dụng AI hỗ trợ sản xuất hình ảnh",
    ],
  },
  {
    no: "04",
    title: "Video & Editor",
    en: "Video",
    items: [
      "Phát triển ý tưởng và kịch bản",
      "Dựng video ngắn, Reels, TikTok",
      "Biên tập video quảng cáo",
      "Sản xuất video AI khi phù hợp",
      "Kết hợp quay dựng thực tế theo phạm vi hợp đồng",
    ],
  },
  {
    no: "05",
    title: "Performance & Ads",
    en: "Quảng cáo",
    items: [
      "Xây dựng kế hoạch quảng cáo",
      "Nghiên cứu tệp khách hàng",
      "Thiết lập chiến dịch theo phạm vi được giao",
      "Theo dõi, phân tích dữ liệu",
      "Đề xuất tối ưu",
      "Báo cáo chi phí và chuyển đổi",
    ],
  },
];

/** Vị trí hỗ trợ — KHÔNG mặc định có trong mọi gói. */
export const supportRoles: readonly string[] = [
  "Marketing Strategist",
  "Project Manager",
  "Account Manager",
  "AI Operations",
  "Creative Director",
  "E-commerce Specialist",
];

export const humanRole: readonly string[] = [
  "Chiến lược",
  "Định hướng sáng tạo",
  "Hiểu bối cảnh kinh doanh",
  "Quan hệ khách hàng",
  "Kiểm duyệt nội dung",
  "Sản xuất thực tế",
  "Ra quyết định",
  "Quản lý chất lượng",
];

export const aiRole: readonly string[] = [
  "Nghiên cứu thị trường",
  "Phân tích khách hàng",
  "Tìm kiếm ý tưởng",
  "Hỗ trợ sản xuất nội dung",
  "Phát triển hình ảnh",
  "Tổng hợp dữ liệu",
  "Phân tích chỉ số quảng cáo",
  "Báo cáo, theo dõi quy trình",
  "Tự động hoá việc lặp lại",
];

/** Sơ đồ mô hình vận hành. */
export const operatingModel: readonly { title: string; body: string }[] = [
  { title: "Doanh nghiệp", body: "Mục tiêu kinh doanh, sản phẩm, khách hàng." },
  { title: "Đầu mối phụ trách", body: "Một người của Diary Media chịu trách nhiệm triển khai theo phạm vi ký kết." },
  { title: "Đội ngũ chuyên môn", body: "Content, SEO, thiết kế, video, quảng cáo." },
  { title: "Công cụ AI của đội ngũ", body: "Giúp nghiên cứu, tổng hợp và làm nháp nhanh hơn." },
  { title: "Báo cáo & tối ưu", body: "Số liệu định kỳ, đề xuất cải thiện." },
];

/** So sánh khách quan — mỗi mô hình hợp với một giai đoạn. */
export const inhouseComparison: readonly { criterion: string; inhouse: string; outsource: string }[] = [
  {
    criterion: "Chi phí tuyển dụng",
    inhouse: "Tốn thời gian và chi phí cho từng vị trí.",
    outsource: "Không phải tuyển; nhận đội ngũ đã vận hành.",
  },
  {
    criterion: "Chi phí đào tạo",
    inhouse: "Doanh nghiệp tự đào tạo, tự giữ chân người.",
    outsource: "Diary Media đào tạo và thay thế nhân sự.",
  },
  {
    criterion: "Số lượng chuyên môn",
    inhouse: "Bằng số người tuyển được.",
    outsource: "Nhiều chuyên môn theo phạm vi gói.",
  },
  {
    criterion: "Thời gian triển khai",
    inhouse: "Phụ thuộc thời gian tuyển và làm quen.",
    outsource: "Bắt đầu sau khảo sát và chốt kế hoạch.",
  },
  {
    criterion: "Khả năng mở rộng",
    inhouse: "Mở rộng bằng tuyển thêm người.",
    outsource: "Nâng gói hoặc bổ sung hạng mục.",
  },
  {
    criterion: "Năng lực sản xuất",
    inhouse: "Giới hạn ở thiết bị và kỹ năng nội bộ.",
    outsource: "Có studio, ekip quay dựng khi cần (báo giá riêng).",
  },
  {
    criterion: "Hiểu doanh nghiệp từ bên trong",
    inhouse: "Lợi thế lớn: ngồi cùng văn hoá, sản phẩm mỗi ngày.",
    outsource: "Cần thời gian khảo sát và một đầu mối phối hợp.",
  },
  {
    criterion: "Ứng dụng AI",
    inhouse: "Tuỳ kỹ năng từng người.",
    outsource: "Đội ngũ ứng dụng AI trong quy trình; AI Agent riêng cho doanh nghiệp báo giá riêng.",
  },
  {
    criterion: "Quản lý công việc",
    inhouse: "Chủ doanh nghiệp hoặc trưởng phòng quản.",
    outsource: "Một đầu mối quản lý dự án chịu trách nhiệm.",
  },
  {
    criterion: "Theo dõi và báo cáo",
    inhouse: "Tuỳ hệ thống sẵn có.",
    outsource: "Báo cáo định kỳ theo phạm vi dịch vụ.",
  },
];

export const marketingProcess: readonly { no: string; en: string; title: string; body: string }[] = [
  { no: "01", en: "Business Audit", title: "Khảo sát hiện trạng", body: "Sản phẩm, khách hàng, kênh đang chạy, nguồn lực hiện có." },
  { no: "02", en: "Marketing Strategy", title: "Mục tiêu & chiến lược", body: "Chốt mục tiêu, thông điệp, kênh ưu tiên và chỉ số theo dõi." },
  { no: "03", en: "Planning", title: "Lập kế hoạch", body: "Kế hoạch tháng, lịch nội dung, phân công đầu việc." },
  { no: "04", en: "Production", title: "Sản xuất", body: "Nội dung, hình ảnh, video theo kế hoạch và quy trình duyệt." },
  { no: "05", en: "Distribution", title: "Phân phối", body: "Vận hành kênh và quảng cáo theo phạm vi được giao." },
  { no: "06", en: "Optimization", title: "Đo lường & cải thiện", body: "Báo cáo, phân tích và đề xuất cho chu kỳ tiếp theo." },
];

export const managementSystem: readonly string[] = [
  "Kế hoạch theo tháng",
  "Tiến độ theo tuần",
  "Đầu mối quản lý dự án",
  "Quy trình duyệt nội dung",
  "Nghiệm thu đầu ra",
  "Quản lý KPI",
  "Báo cáo Marketing",
  "Đề xuất cải tiến",
];

export const marketingMetrics: readonly string[] = [
  "Số lượng nội dung",
  "Reach",
  "Engagement",
  "CTR",
  "CPC",
  "CPL",
  "Qualified Lead",
  "Conversion Rate",
  "Doanh thu từ kênh Marketing (khi có dữ liệu phù hợp)",
];

/** Vị trí mặc định của máy tính chi phí — chỉ là NHÃN, không có lương mẫu. */
export const calculatorRoles: readonly string[] = [
  "Content Marketing",
  "Thiết kế đồ hoạ",
  "Video Editor",
  "Chạy quảng cáo",
  "Trưởng nhóm / quản lý Marketing",
];

/** Hệ thống nội dung & chuyển đổi — trang 04 báo giá Phòng Marketing. */
export const conversionFunnel: readonly { title: string; body: string }[] = [
  { title: "Thu hút", body: "Nội dung phù hợp nhóm khách và nhu cầu." },
  { title: "Thuyết phục", body: "Hình ảnh, video và bằng chứng tạo niềm tin." },
  { title: "Chuyển đổi", body: "CTA rõ ràng; tối ưu trang đích hoặc luồng inbox." },
  { title: "Đo & sửa", body: "Theo dõi tín hiệu để điều chỉnh tháng tiếp theo." },
];

export const measurementMindset =
  "Từ tiếp cận → tương tác → lượt nhắn tin → khách đủ điều kiện → đơn hàng (khi dữ liệu được chia sẻ). Báo cáo tập trung vào điều gì nên tiếp tục, điều gì cần thay đổi.";
