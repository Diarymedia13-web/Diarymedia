/**
 * ĐIỀU HƯỚNG — menu chính (mega menu), menu di động và chân trang đọc chung.
 */

export interface NavLink {
  readonly href: string;
  readonly label: string;
  readonly desc?: string;
  /** Nhãn nhỏ cạnh tên mục, vd. "Mới". */
  readonly badge?: string;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly children?: readonly NavLink[];
  /** Mục nổi bật: một trong hai sản phẩm kinh doanh trọng điểm. */
  readonly highlight?: boolean;
}

export const mainNav: readonly NavItem[] = [
  {
    label: "Giải pháp",
    href: "/giai-phap/",
    children: [
      {
        href: "/van-hanh-truyen-thong/",
        label: "Vận hành truyền thông A–Z",
        desc: "Full-service 90 ngày · bảng giá 5 nhóm dịch vụ",
        badge: "Mới",
      },
      { href: "/giai-phap/#giai-phap-doanh-nghiep", label: "Giải pháp doanh nghiệp", desc: "Chiến lược, chuyển đổi số, website, quảng cáo" },
      { href: "/giai-phap/#san-xuat-sang-tao", label: "Sản xuất sáng tạo", desc: "TVC, video, sự kiện, livestream, nhiếp ảnh" },
      { href: "/ai-agent/giai-phap-doanh-nghiep/#theo-nganh", label: "Giải pháp theo ngành", desc: "SME, F&B, đặc sản, phân phối…" },
      { href: "/diary-one/", label: "DIARY ONE", desc: "Hệ điều hành vận hành doanh nghiệp" },
    ],
  },
  {
    label: "Marketing thuê ngoài",
    href: "/marketing-thue-ngoai/",
    highlight: true,
    children: [
      { href: "/marketing-thue-ngoai/", label: "Phòng Marketing thuê ngoài", desc: "Cả phòng Marketing, không cần tuyển cả phòng" },
      { href: "/marketing-thue-ngoai/bang-gia/", label: "Bảng giá & quyền lợi", desc: "Ba gói, so sánh chi tiết" },
      { href: "/marketing-thue-ngoai/#tinh-chi-phi", label: "Tính chi phí phòng Marketing", desc: "So sánh với đội ngũ nội bộ" },
    ],
  },
  {
    label: "AI Agent",
    href: "/ai-agent/",
    highlight: true,
    children: [
      { href: "/ai-agent/", label: "AI Agent cho doanh nghiệp", desc: "Xây dựng đội ngũ AI của bạn" },
      { href: "/do-mi/", label: "ĐỖ MI — AI Agent", desc: "Cộng sự số của Diary Media" },
      { href: "/ai-agent/giai-phap-doanh-nghiep/", label: "Phòng ban AI", desc: "8 nhân sự AI chuyên môn" },
      { href: "/ai-agent/bang-gia/", label: "Bảng giá AI Agent", desc: "Gói và điều khoản" },
      { href: "/ai-agent/demo/", label: "Trải nghiệm demo", desc: "Hội thoại mô phỏng với ĐỖ MI" },
    ],
  },
  { label: "Dự án", href: "/du-an/" },
  { label: "Hệ sinh thái", href: "/he-sinh-thai/" },
  { label: "Về chúng tôi", href: "/ve-chung-toi/" },
];

export const footerColumns: readonly { title: string; links: readonly NavLink[] }[] = [
  {
    title: "Sản phẩm",
    links: [
      { href: "/van-hanh-truyen-thong/", label: "Vận hành truyền thông A–Z" },
      { href: "/marketing-thue-ngoai/", label: "Phòng Marketing thuê ngoài" },
      { href: "/marketing-thue-ngoai/bang-gia/", label: "Bảng giá Marketing" },
      { href: "/ai-agent/", label: "AI Agent cho doanh nghiệp" },
      { href: "/do-mi/", label: "ĐỖ MI — AI Agent" },
      { href: "/ai-agent/bang-gia/", label: "Bảng giá AI Agent" },
      { href: "/diary-one/", label: "DIARY ONE" },
    ],
  },
  {
    title: "Giải pháp",
    links: [
      { href: "/giai-phap/#giai-phap-doanh-nghiep", label: "Giải pháp doanh nghiệp" },
      { href: "/giai-phap/#san-xuat-sang-tao", label: "Sản xuất sáng tạo" },
      { href: "/ai-agent/giai-phap-doanh-nghiep/#theo-nganh", label: "Giải pháp theo ngành" },
      { href: "/giai-phap/#cau-hoi-thuong-gap", label: "Câu hỏi thường gặp" },
    ],
  },
  {
    title: "Công ty",
    links: [
      { href: "/ve-chung-toi/", label: "Về Diary Media" },
      { href: "/du-an/", label: "Dự án tiêu biểu" },
      { href: "/he-sinh-thai/", label: "Hệ sinh thái DIARY" },
      { href: "/lien-he/", label: "Liên hệ hợp tác" },
      { href: "/chinh-sach-bao-mat/", label: "Chính sách bảo mật" },
    ],
  },
];
