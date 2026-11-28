/**
 * HỆ SINH THÁI DIARY MEDIA (định vị mới 11/2026).
 * Các tên DIARY CREATIVE / MARKETING / ... là NHÓM NĂNG LỰC, không phải công
 * ty con hay pháp nhân độc lập.
 */

export const pillars: readonly { key: string; en: string; title: string; items: readonly string[] }[] = [
  {
    key: "creative",
    en: "Creative",
    title: "Sáng tạo",
    items: ["Chiến lược thương hiệu", "Thiết kế nhận diện", "Sản xuất hình ảnh", "Sản xuất video", "TVC & phim doanh nghiệp", "Sáng tạo nội dung", "Creative Studio"],
  },
  {
    key: "technology",
    en: "Technology",
    title: "Công nghệ",
    items: ["AI Agent", "Nhân sự AI ĐỖ MI", "DIARY ONE", "AI Automation", "Multi-Agent System", "Website & nền tảng số", "Dữ liệu & kho tri thức", "Chuyển đổi số doanh nghiệp"],
  },
  {
    key: "business",
    en: "Business",
    title: "Kinh doanh",
    items: ["Phòng Marketing thuê ngoài", "Digital Marketing", "Phát triển thị trường", "Quảng cáo đa nền tảng", "Thương mại điện tử", "Tìm kiếm khách hàng", "Tối ưu chuyển đổi", "Thương mại hoá sản phẩm"],
  },
];

export const ecosystemGroups: readonly { name: string; tagline: string; items: readonly string[]; href: string }[] = [
  {
    name: "DIARY CREATIVE",
    tagline: "Hình ảnh kể câu chuyện",
    items: ["Chiến lược thương hiệu", "Thiết kế", "Sản xuất nội dung", "Hình ảnh", "Video", "TVC", "Creative Studio"],
    href: "/giai-phap/#san-xuat-sang-tao",
  },
  {
    name: "DIARY MARKETING",
    tagline: "Cả phòng Marketing, một đầu mối",
    items: ["Phòng Marketing thuê ngoài", "Content", "SEO", "Design", "Video & Editor", "Performance Marketing", "Quản lý & vận hành kênh"],
    href: "/marketing-thue-ngoai/",
  },
  {
    name: "DIARY TECHNOLOGY",
    tagline: "AI vận hành hệ thống",
    items: ["AI Agent", "ĐỖ MI", "DIARY ONE", "AI Automation", "Website", "Kho tri thức", "Chuyển đổi số"],
    href: "/ai-agent/",
  },
  {
    name: "DIARY GROWTH",
    tagline: "Tìm khách, đo được, tối ưu được",
    items: ["Phát triển thị trường", "Tìm kiếm khách hàng", "Quảng cáo đa nền tảng", "Phân tích dữ liệu", "Tối ưu chuyển đổi", "Nghiên cứu AI Ads"],
    href: "/he-sinh-thai/#ai-ads",
  },
  {
    name: "DIARY COMMERCE",
    tagline: "Đưa sản phẩm ra thị trường",
    items: ["Thương mại hoá sản phẩm", "Thương mại điện tử", "Livestream Commerce", "Phát triển kênh bán hàng", "Nội dung bán hàng", "Vận hành sàn"],
    href: "/giai-phap/#livestream",
  },
];
