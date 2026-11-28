/**
 * GIẢI PHÁP THEO NGÀNH — mô tả hướng triển khai, KHÔNG phải kết quả đã đạt.
 * "Kết quả kỳ vọng" là mục tiêu định tính, không cam kết số liệu.
 */

export interface Industry {
  readonly id: string;
  readonly name: string;
  readonly problem: string;
  readonly marketing: string;
  readonly ai: string;
  readonly process: string;
  readonly services: readonly string[];
  readonly expected: string;
  /** Nhóm có sản phẩm, nguồn hàng, giá trị truyền thống nhưng chưa có hệ thống thị trường số. */
  readonly traditional?: boolean;
}

export const industries: readonly Industry[] = [
  {
    id: "sme",
    name: "Doanh nghiệp SME",
    problem: "Một người kiêm nhiều việc Marketing, không có kế hoạch dài hơi.",
    marketing: "Kế hoạch nội dung tháng, vận hành Fanpage, báo cáo định kỳ.",
    ai: "AI tổng hợp số liệu, soạn nháp nội dung, nhắc lịch đăng.",
    process: "Lên kế hoạch → duyệt → đăng → báo cáo",
    services: ["Phòng Marketing thuê ngoài", "AI Agent"],
    expected: "Kênh hoạt động đều, chủ doanh nghiệp bớt phải tự quản từng đầu việc.",
  },
  {
    id: "san-xuat",
    name: "Sản xuất truyền thống",
    problem: "Sản phẩm tốt, bán qua đại lý quen, gần như vắng mặt trên môi trường số.",
    marketing: "Kể câu chuyện nhà máy, nghề, con người; hồ sơ năng lực số.",
    ai: "AI Knowledge Agent tra cứu quy cách, tài liệu kỹ thuật cho đại lý.",
    process: "Chuẩn hoá thông tin sản phẩm → nội dung → kênh tìm đối tác",
    services: ["Chiến lược truyền thông", "Sản xuất hình ảnh", "AI Agent"],
    expected: "Có hiện diện số đủ tin cậy để đối tác mới tìm thấy và liên hệ.",
    traditional: true,
  },
  {
    id: "nong-nghiep",
    name: "Nông nghiệp",
    problem: "Giá trị nằm ở vùng trồng và quy trình, nhưng khách chỉ thấy giá.",
    marketing: "Nội dung vùng nguyên liệu, mùa vụ, truy xuất nguồn gốc.",
    ai: "AI hỗ trợ trả lời đại lý, tổng hợp đơn hỏi hàng.",
    process: "Ghi hình vùng trồng → nội dung theo mùa → kênh bán",
    services: ["Sản xuất hình ảnh", "Phòng Marketing thuê ngoài"],
    expected: "Khách hiểu vì sao sản phẩm đáng giá hơn, không chỉ so giá.",
    traditional: true,
  },
  {
    id: "thuc-pham",
    name: "Thực phẩm",
    problem: "Bao bì và hình ảnh chưa đủ để lên kệ hiện đại và sàn TMĐT.",
    marketing: "Ảnh sản phẩm chuẩn sàn, nội dung công dụng, livestream.",
    ai: "AI Customer Service trả lời thành phần, cách dùng, chính sách.",
    process: "Hình ảnh → gian hàng → nội dung → chăm sóc khách",
    services: ["Chụp ảnh sản phẩm", "Livestream", "AI Agent"],
    expected: "Gian hàng chuyên nghiệp, khách được trả lời nhanh và đúng.",
    traditional: true,
  },
  {
    id: "dac-san",
    name: "Đặc sản địa phương",
    problem: "Có câu chuyện riêng nhưng nằm lẫn giữa hàng chục sản phẩm na ná.",
    marketing: "Tái định vị, bao bì kể chuyện, quà tặng, kênh bán đa sàn.",
    ai: "AI soạn nội dung theo mùa lễ, hỗ trợ tư vấn quà tặng.",
    process: "Tìm điểm khác biệt → nhận diện → kênh bán",
    services: ["Chiến lược thương hiệu", "Thiết kế bao bì", "Thương mại điện tử"],
    expected: "Sản phẩm có lý do riêng để được chọn làm quà.",
    traditional: true,
  },
  {
    id: "fnb",
    name: "Nhà hàng & F&B",
    problem: "Món ngon nhưng hình ảnh không hấp dẫn, khách nhắn hỏi không ai trả lời kịp.",
    marketing: "Ảnh món, menu, video ngắn, nội dung ưu đãi theo mùa.",
    ai: "ĐỖ MI trả lời menu, giờ mở cửa, nhận đặt bàn để quản lý xác nhận.",
    process: "Hình ảnh → nội dung → nhận tin nhắn → đặt bàn",
    services: ["Chụp ảnh ẩm thực", "Phòng Marketing thuê ngoài", "AI Agent"],
    expected: "Fanpage hấp dẫn hơn, ít bỏ lỡ tin nhắn đặt bàn.",
  },
  {
    id: "phan-phoi",
    name: "Nhà phân phối",
    problem: "Đại lý hỏi giá, tồn kho, chính sách liên tục; sales trả lời thủ công.",
    marketing: "Nội dung tuyển đại lý, tài liệu bán hàng chuẩn.",
    ai: "AI Sales Agent tra cứu chính sách, quản lý dữ liệu đại lý trong CRM.",
    process: "Chuẩn hoá chính sách → kho tri thức → trả lời đại lý",
    services: ["AI Agent", "DIARY ONE", "Chiến lược kinh doanh"],
    expected: "Sales dành thời gian chốt đơn thay vì trả lời câu hỏi lặp lại.",
  },
  {
    id: "dai-ly",
    name: "Đại lý",
    problem: "Bán sản phẩm của hãng nhưng không có nội dung riêng để thu hút khách địa phương.",
    marketing: "Nội dung địa phương, quảng cáo khu vực, chương trình bán hàng.",
    ai: "AI soạn nháp nội dung theo chương trình của hãng.",
    process: "Lịch chương trình → nội dung → quảng cáo khu vực",
    services: ["Phòng Marketing thuê ngoài", "Quảng cáo đa nền tảng"],
    expected: "Khách quanh khu vực biết đến và ghé điểm bán.",
  },
  {
    id: "tmdt",
    name: "Thương mại điện tử",
    problem: "Nhiều sàn, nhiều tin nhắn, nội dung không theo kịp tốc độ ra sản phẩm.",
    marketing: "Ảnh sản phẩm, video ngắn, livestream, tối ưu gian hàng.",
    ai: "AI Content và Creative Agent hỗ trợ sản xuất nội dung liên tục.",
    process: "Sản phẩm mới → hình ảnh → nội dung → livestream",
    services: ["Thương mại điện tử", "Livestream", "AI Agent"],
    expected: "Nội dung theo kịp nhịp ra sản phẩm.",
  },
  {
    id: "noi-that",
    name: "Nội thất & thi công",
    problem: "Công trình đẹp nhưng không được ghi lại đúng cách để bán dự án tiếp theo.",
    marketing: "Ảnh, video công trình, hồ sơ dự án, nội dung trước–sau.",
    ai: "AI tổng hợp hồ sơ dự án, soạn nháp báo giá theo mẫu.",
    process: "Ghi hình công trình → hồ sơ → nội dung → lead",
    services: ["Chụp ảnh nội thất", "Phòng Marketing thuê ngoài"],
    expected: "Mỗi công trình thành một tài sản bán hàng.",
  },
  {
    id: "qua-tang",
    name: "Quà tặng doanh nghiệp",
    problem: "Mùa cao điểm ngắn, đơn số lượng lớn cần báo giá nhanh.",
    marketing: "Catalogue quà, nội dung theo dịp lễ, chăm sóc khách doanh nghiệp.",
    ai: "AI hỗ trợ tư vấn mẫu quà và soạn nháp báo giá để sales duyệt.",
    process: "Catalogue → tiếp nhận yêu cầu → báo giá → chăm sóc",
    services: ["Thiết kế", "AI Agent", "Phòng Marketing thuê ngoài"],
    expected: "Phản hồi khách doanh nghiệp nhanh hơn vào mùa cao điểm.",
    traditional: true,
  },
  {
    id: "dich-vu",
    name: "Doanh nghiệp dịch vụ",
    problem: "Khó cho khách thấy chất lượng dịch vụ trước khi mua.",
    marketing: "Case study, nội dung chuyên môn, đánh giá khách hàng thật.",
    ai: "AI Knowledge Agent trả lời câu hỏi thường gặp, đặt lịch tư vấn.",
    process: "Chuyên môn → nội dung → tư vấn → chăm sóc",
    services: ["Phòng Marketing thuê ngoài", "AI Agent", "Website"],
    expected: "Khách tin hơn trước khi gặp trực tiếp.",
  },
];
