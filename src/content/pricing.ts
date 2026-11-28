/**
 * BẢNG GIÁ — NGUỒN DỮ LIỆU DUY NHẤT cho hai dòng sản phẩm:
 *   01. Phòng Marketing thuê ngoài   (`marketingPackages`)
 *   02. AI Agent cho doanh nghiệp    (`aiAgentPackages`)
 *
 * Mọi trang (landing, trang bảng giá, trang chủ, form tư vấn) đọc từ file này.
 * Đổi giá / quyền lợi → chỉ sửa ở đây. Xem cơ chế "draft" ở `status.ts`.
 *
 * NGUỒN (sếp cung cấp 28/11/2026, đã xác nhận):
 *   - DIARY_MEDIA_PHONG_MARKETING_THUE_NGOAI_BAO_GIA_2026.pdf (26/11/2026)
 *   - DIARY_MEDIA_AI_AGENT_BAO_GIA_SME_PREMIUM_2026.pdf
 * Chép đúng câu chữ tài liệu; không thêm quyền lợi ngoài tài liệu.
 */

import type { ContentStatus } from "./status";

export type ProductLine = "marketing" | "ai-agent";

export interface PackageFeature {
  readonly text: string;
  readonly status: ContentStatus;
}

export interface PricingPackage {
  /** Mã dùng cho form tư vấn (?goi=...) và tracking. Không đổi sau khi công bố. */
  readonly id: string;
  readonly line: ProductLine;
  readonly no: string;
  /** Mã gói trong báo giá: BASE / GROW / PARTNER, START / GROW / PRO. */
  readonly code: string;
  readonly name: string;
  /** Một dòng định vị gói, lấy từ báo giá. */
  readonly tagline: string;
  /** null = chưa có giá → hiển thị "Báo giá theo phạm vi". */
  readonly price: number | null;
  readonly priceStatus: ContentStatus;
  /** Đơn vị hiển thị sau giá. */
  readonly unit: string;
  readonly prefix?: string;
  /** Phù hợp với ai. */
  readonly audience: string;
  readonly features: readonly PackageFeature[];
  /** Lưu ý phạm vi riêng của gói (nếu báo giá có). */
  readonly scopeNote?: string;
  readonly cta: string;
  readonly featured?: boolean;
  readonly featuredLabel?: string;
}

const c = (text: string): PackageFeature => ({ text, status: "confirmed" });

/* ------------------------------------------------ Phòng Marketing thuê ngoài */

export const marketingPackages: readonly PricingPackage[] = [
  {
    id: "mkt-co-ban",
    line: "marketing",
    no: "01",
    code: "BASE",
    name: "Cơ bản",
    tagline: "Thiết lập nhịp marketing ổn định.",
    price: 5_200_000,
    priceStatus: "confirmed",
    unit: "/tháng",
    audience: "SME cần hiện diện chuyên nghiệp, nhất quán nhưng chưa cần quay dựng hoặc vận hành quảng cáo thường xuyên.",
    features: [
      c("01 kênh: Facebook Fanpage"),
      c("08 nội dung hoàn chỉnh / tháng"),
      c("06 thiết kế ảnh tĩnh cơ bản theo mẫu"),
      c("01 kế hoạch nội dung 04 tuần"),
      c("Đăng bài đã duyệt & kiểm tra hiển thị"),
      c("01 báo cáo + 01 buổi tư vấn"),
    ],
    scopeNote:
      "Không gồm quay chụp, dựng video, trực inbox, chạy Ads hoặc chi phí media. Ảnh và dữ liệu sản phẩm do khách cung cấp để biên tập.",
    cta: "Bắt đầu phòng Marketing",
  },
  {
    id: "mkt-tang-truong",
    line: "marketing",
    no: "02",
    code: "GROW",
    name: "Tăng trưởng",
    tagline: "Nội dung + video + Ads có hệ thống.",
    price: 14_900_000,
    priceStatus: "confirmed",
    unit: "/tháng",
    audience: "Doanh nghiệp cần hình ảnh đều, video ngắn liên tục và người phụ trách kết nối nội dung với hiệu quả quảng cáo.",
    features: [
      c("02 kênh: Facebook + 01 kênh bổ trợ"),
      c("12 nội dung / tháng"),
      c("10 thiết kế hình ảnh"),
      c("04 video ngắn / tháng (15–45 giây)"),
      c("01 buổi quay tối đa 1/2 ngày"),
      c("Quản trị tối đa 02 chiến dịch Meta Ads"),
      c("01 phân tích tệp khách hàng mục tiêu"),
      c("Báo cáo nhanh giữa tháng + báo cáo tổng cuối tháng"),
    ],
    scopeNote: "Hai kênh triển khai theo kế hoạch; nội dung có thể tái sử dụng, không nhân đôi sản lượng.",
    cta: "Tăng trưởng cùng DIARY",
    featured: true,
    featuredLabel: "Gói đề xuất",
  },
  {
    id: "mkt-dong-hanh",
    line: "marketing",
    no: "03",
    code: "PARTNER",
    name: "Đồng hành",
    tagline: "Đội ngũ marketing vận hành sâu.",
    price: 29_900_000,
    priceStatus: "confirmed",
    unit: "/tháng",
    audience:
      "Doanh nghiệp muốn duy trì một tổ marketing thuê ngoài có nhịp sản xuất, thử nghiệm nội dung và theo dõi hiệu quả định kỳ.",
    features: [
      c("03 kênh triển khai"),
      c("16 nội dung / tháng"),
      c("16 thiết kế, gồm 04 key visual chất lượng cao"),
      c("08 video ngắn / tháng"),
      c("01 ngày quay/chụp tư liệu mỗi tháng"),
      c("Quản trị tối đa 04 chiến dịch Ads"),
      c("Dashboard theo dõi hiệu suất"),
      c("Họp rà soát hàng tuần + 01 phiên chiến lược mỗi tháng"),
    ],
    cta: "Xây dựng phòng Marketing chuyên sâu",
  },
];

/** Quy ước thực thi — trang 09 báo giá Phòng Marketing. */
export const marketingTerms: readonly string[] = [
  "Giá theo tháng. Khối lượng là tổng mỗi tháng, không nhân theo số kênh.",
  "Sản lượng tính theo từng tháng, không cộng dồn sang tháng sau.",
  "02 vòng điều chỉnh cho từng đầu ra theo brief đã duyệt.",
  "Chưa gồm ngân sách Ads, booking KOL/KOC, diễn viên, địa điểm, đạo cụ, công tác phí ngoài địa bàn và công cụ trả phí.",
  "Bàn giao file thành phẩm và báo cáo; file thiết kế nguồn, quyền truy cập phần mềm và tài sản đặc thù xác định trong hợp đồng.",
  "Giá chưa gồm VAT (nếu áp dụng). Thanh toán 50% trước khi triển khai, 50% theo mốc giữa kỳ / nghiệm thu thoả thuận.",
];

/** Vai trò doanh nghiệp — trang 03 báo giá Phòng Marketing. */
export const marketingClientRole =
  "Doanh nghiệp cung cấp dữ liệu sản phẩm, phản hồi đúng hẹn, duyệt nội dung và xử lý chốt sales. Diary Media chịu trách nhiệm triển khai theo phạm vi ký kết.";

/* ----------------------------------------------------------------- AI Agent */

/**
 * Giá AI Agent là GÓI TRIỂN KHAI theo phạm vi thống nhất, KHÔNG tự động là phí
 * thuê bao tháng (trang 09 báo giá AI Agent).
 */
export const aiAgentPackages: readonly PricingPackage[] = [
  {
    id: "ai-khoi-dong",
    line: "ai-agent",
    no: "01",
    code: "START",
    name: "Khởi đầu",
    tagline: "Khởi động AI bán hàng.",
    price: 2_900_000,
    priceStatus: "confirmed",
    unit: "/gói triển khai",
    audience: "Cửa hàng, doanh nghiệp nhỏ muốn triển khai thử.",
    features: [
      c("01 AI Agent tư vấn cơ bản"),
      c("01 kênh tương tác đủ điều kiện"),
      c("Bộ FAQ & thông tin dịch vụ"),
      c("Luồng trả lời theo kịch bản"),
      c("01 đợt tinh chỉnh & bàn giao"),
    ],
    cta: "Bắt đầu với AI",
  },
  {
    id: "ai-marketing",
    line: "ai-agent",
    no: "02",
    code: "GROW",
    name: "Tăng trưởng",
    tagline: "AI + nội dung + insight.",
    price: 5_900_000,
    priceStatus: "confirmed",
    unit: "/gói triển khai",
    audience: "Đơn vị đang bán online, cần hình ảnh và hiểu khách hơn.",
    features: [
      c("Toàn bộ nền tảng gói Khởi đầu"),
      c("06 hình ảnh AI + hậu kỳ cơ bản"),
      c("01 phân tích chân dung khách hàng mục tiêu"),
      c("01 bản đánh giá quảng cáo cơ bản (dữ liệu được cấp quyền)"),
      c("02 đợt tinh chỉnh hội thoại"),
    ],
    cta: "Xây dựng đội ngũ AI",
    featured: true,
    featuredLabel: "Phổ biến",
  },
  {
    id: "ai-chuyen-sau",
    line: "ai-agent",
    no: "03",
    code: "PRO",
    name: "Chuyên sâu",
    tagline: "Hệ sinh thái bán hàng.",
    price: 15_000_000,
    priceStatus: "confirmed",
    unit: "/gói triển khai",
    audience: "Doanh nghiệp muốn đầu tư mạnh về thương hiệu và vận hành.",
    features: [
      c("AI Agent đa tình huống"),
      c("10 hình ảnh AI phong cách studio"),
      c("Trợ lý Zalo riêng khi đủ điều kiện"),
      c("Phân nhóm khách & kịch bản chăm sóc"),
      c("Báo cáo tổng hợp + bàn giao"),
    ],
    scopeNote: "Zalo và tích hợp bên thứ ba chỉ triển khai khi tài khoản, quyền API và chính sách nền tảng cho phép.",
    cta: "Thiết kế giải pháp chuyên sâu",
  },
];

/** Thông tin cần làm rõ trước khi ký — trang 06 & 09 báo giá AI Agent. */
export const aiAgentPricingTerms: readonly { label: string; value: string; status: ContentStatus }[] = [
  {
    label: "Hình thức giá",
    value: "Gói triển khai theo phạm vi thống nhất, không tự động là phí thuê bao tháng.",
    status: "confirmed",
  },
  {
    label: "Chưa gồm",
    value: "Phí API/AI, quảng cáo, lưu trữ, nền tảng và tài khoản bên thứ ba, vận hành định kỳ và phát sinh — báo riêng.",
    status: "confirmed",
  },
  { label: "Phạm vi cuối cùng", value: "Chốt theo brief và khả năng kết nối của từng doanh nghiệp.", status: "confirmed" },
  {
    label: "Hiệu quả",
    value: "Doanh thu, tỷ lệ chuyển đổi và tính khả dụng Zalo phụ thuộc dữ liệu, quyền truy cập và vận hành thực tế. Không cam kết doanh thu.",
    status: "confirmed",
  },
];

/** Quy trình triển khai & nghiệm thu — trang 09 báo giá AI Agent. */
export const aiDeployProcess: readonly { title: string; body: string }[] = [
  { title: "Khảo sát", body: "Kênh bán, dữ liệu, mục tiêu, điểm nghẽn." },
  { title: "Thiết kế", body: "Kiến thức, kịch bản, quy tắc chuyển nhân viên." },
  { title: "Cấu hình & kiểm thử", body: "Demo, test câu hỏi thật, rà soát lỗi phản hồi." },
  { title: "Bàn giao", body: "Hướng dẫn sử dụng, nghiệm thu, đề xuất tiếp theo." },
];

/** Các khoản KHÔNG nằm trong phí dịch vụ — hiển thị ở mọi bảng giá. */
export const costSeparation: readonly { title: string; body: string }[] = [
  { title: "Ngân sách quảng cáo", body: "Doanh nghiệp trả trực tiếp cho nền tảng, tách khỏi phí dịch vụ." },
  { title: "Sản xuất ngoài gói", body: "Booking KOL/KOC, diễn viên, địa điểm, đạo cụ, công tác phí ngoài địa bàn." },
  { title: "Nền tảng & bên thứ ba", body: "Phí API/AI, lưu trữ, phần mềm và công cụ trả phí." },
  { title: "Thuế VAT", body: "Giá chưa gồm VAT (nếu áp dụng)." },
  { title: "Phát sinh ngoài phạm vi", body: "Được hai bên xác nhận trước khi thực hiện." },
  { title: "Thanh toán (Marketing)", body: "50% trước khi triển khai, 50% theo mốc giữa kỳ / nghiệm thu thoả thuận." },
];

export const allPackages: readonly PricingPackage[] = [...marketingPackages, ...aiAgentPackages];

export function findPackage(id: string | null | undefined): PricingPackage | undefined {
  return allPackages.find((p) => p.id === id);
}

/** Giá thấp nhất ĐÃ XÁC NHẬN của một dòng sản phẩm — dùng cho câu "Chỉ từ…". */
export function confirmedFromPrice(line: ProductLine): number | undefined {
  const prices = allPackages
    .filter((p) => p.line === line && p.priceStatus === "confirmed" && p.price !== null)
    .map((p) => p.price as number);
  return prices.length > 0 ? Math.min(...prices) : undefined;
}

/**
 * Bảng so sánh theo tiêu chí (mỗi hàng một tiêu chí, mỗi cột một gói theo thứ
 * tự gói). Số liệu chép từ báo giá chính thức; "—" = không có trong gói.
 */
export interface CompareRow {
  readonly label: string;
  readonly values: readonly string[];
}

export const marketingCompare: readonly CompareRow[] = [
  { label: "Kênh triển khai", values: ["01 · Facebook Fanpage", "02 · Facebook + 01 kênh bổ trợ", "03 kênh"] },
  { label: "Nội dung / tháng", values: ["08", "12", "16"] },
  { label: "Thiết kế hình ảnh", values: ["06 ảnh tĩnh cơ bản", "10", "16, gồm 04 key visual"] },
  { label: "Video ngắn / tháng", values: ["—", "04 (15–45 giây)", "08"] },
  { label: "Sản xuất tư liệu", values: ["—", "01 buổi quay tối đa 1/2 ngày", "01 ngày quay/chụp"] },
  { label: "Quảng cáo", values: ["—", "Tối đa 02 chiến dịch Meta Ads", "Tối đa 04 chiến dịch Ads"] },
  { label: "Kế hoạch & chiến lược", values: ["01 kế hoạch 04 tuần", "Lịch đăng theo chiến dịch + phân tích tệp khách", "01 phiên chiến lược / tháng"] },
  { label: "Báo cáo", values: ["01 báo cáo + 01 buổi tư vấn", "Giữa tháng + cuối tháng", "Dashboard + họp rà soát hàng tuần"] },
];

export const aiAgentCompare: readonly CompareRow[] = [
  { label: "AI Agent", values: ["01 Agent tư vấn cơ bản", "01 Agent tư vấn cơ bản", "AI Agent đa tình huống"] },
  { label: "Kênh tương tác", values: ["01 kênh đủ điều kiện", "01 kênh đủ điều kiện", "Gồm trợ lý Zalo riêng khi đủ điều kiện"] },
  { label: "Bộ FAQ & kịch bản trả lời", values: ["Bộ FAQ + luồng theo kịch bản", "Như gói Khởi đầu", "Kịch bản đa tình huống"] },
  { label: "Hình ảnh AI", values: ["—", "06 hình + hậu kỳ cơ bản", "10 hình phong cách studio"] },
  { label: "Hiểu khách hàng", values: ["—", "01 phân tích chân dung khách", "Phân nhóm khách & kịch bản chăm sóc"] },
  { label: "Quảng cáo", values: ["—", "01 bản đánh giá cơ bản", "—"] },
  { label: "Tinh chỉnh", values: ["01 đợt + bàn giao", "02 đợt tinh chỉnh hội thoại", "Báo cáo tổng hợp + bàn giao"] },
];
