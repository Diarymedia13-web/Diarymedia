/**
 * VẬN HÀNH TRUYỀN THÔNG A–Z — "Full-Service Brand Operations"
 * Nội dung trang /van-hanh-truyen-thong/ (mọi thứ trừ GIÁ — giá ở `pricing.ts`).
 *
 * NGUỒN: DIARY_MEDIA_BAO_GIA_TONG_HOP_2026_V2.pdf — "Hồ sơ giải pháp & chính sách
 * dịch vụ Diary Media" (khung báo giá 21.10.2026), sếp gửi 02/12/2026.
 * Chép đúng câu chữ tài liệu. KHÔNG đưa lên web:
 *   - trang 02, dòng "Các gói giá dưới đây là cấu trúc đề xuất…" (ghi chú nội bộ);
 *   - trang 19 "Cơ sở tham chiếu giá thị trường" (nêu tên và giá của đơn vị khác).
 */

import {
  azPackages,
  digitalPackages,
  packagingPackages,
  productionPackages,
  socialPackages,
  type CompareRow,
  type PricingPackage,
  type ProductLine,
} from "./pricing";

/* ------------------------------------------------------------ Định danh */

export const fullService = {
  path: "/van-hanh-truyen-thong/",
  /** Tên tiếng Anh của dịch vụ — "Full-Service" là chữ chính tài liệu dùng (trang 04: FULL SERVICE / 90 DAYS). */
  en: "Full-Service Brand Operations",
  name: "Vận hành truyền thông A–Z",
  promise: "Một đối tác. Nhiều năng lực.",
  intro: "Một hệ thống thống nhất giúp doanh nghiệp đi từ giá trị sản phẩm đến kênh bán và dữ liệu tăng trưởng.",
  motto: "Hình ảnh kể câu chuyện. AI vận hành hệ thống.",
  mindset:
    "Không dừng ở sản phẩm đẹp: mỗi dự án có mục tiêu, đầu ra, đầu mối phụ trách và thước đo để tối ưu theo từng chu kỳ.",
} as const;

/* ------------------------------------------------------- 4 năng lực (tr.02) */

export const capabilities: readonly { no: string; en: string; title: string; body: string }[] = [
  { no: "01", en: "Brand", title: "Chiến lược thương hiệu", body: "Định vị, thông điệp, hình ảnh, bao bì và câu chuyện sản phẩm." },
  { no: "02", en: "Studio", title: "Sản xuất sáng tạo", body: "TVC, phim doanh nghiệp, phim tài liệu thương hiệu, ảnh thương mại." },
  { no: "03", en: "Growth", title: "Truyền thông & quảng cáo", body: "Vận hành fanpage, video ngắn, chiến dịch đa kênh và chuyển đổi." },
  { no: "04", en: "Digital", title: "Hạ tầng số & AI", body: "Website, CRM, dữ liệu khách hàng, tự động hóa và AI nội bộ." },
];

/* ------------------------------------------------------- 5 nhóm dịch vụ */

export interface NoteBlock {
  readonly title: string;
  readonly body?: string;
  /** Hai cột danh sách (vd. "Bao gồm" / "Không mặc định"). */
  readonly columns?: readonly { readonly title: string; readonly items: readonly string[] }[];
  /** Khối nhấn mạnh (nền đậm), như ô ENTERPRISE trong tài liệu. */
  readonly emphasis?: boolean;
}

export interface ServiceGroup {
  /** Dùng cho neo URL (#bang-gia-<slug>) — không đổi sau khi công bố. */
  readonly slug: string;
  readonly line: ProductLine;
  readonly no: string;
  /** Nhãn tiếng Anh trong tài liệu. */
  readonly en: string;
  readonly name: string;
  /** Mô tả một dòng ở danh mục (trang 03). */
  readonly summary: string;
  /** Đơn vị tính ở danh mục (trang 03). */
  readonly unitNote: string;
  readonly title: string;
  readonly lead: string;
  readonly packages: readonly PricingPackage[];
  /** Ô "theo yêu cầu" đặt cạnh 3 gói (nếu tài liệu có). */
  readonly enterprise?: { readonly title: string; readonly body: string };
  readonly matrixTitle: string;
  readonly matrixLead: string;
  readonly matrix: readonly CompareRow[];
  readonly notes: readonly NoteBlock[];
  /** Ảnh ĐỖ MI minh hoạ cho thẻ nhóm dịch vụ. */
  readonly image: { readonly src: string; readonly alt: string; readonly position?: string };
  /** Mã phân loại lead (leads.ts). */
  readonly category: string;
}

const domiAlt = "ĐỖ MI — nhân vật AI của Diary Media (hình ảnh tạo bằng AI)";

export const serviceGroups: readonly ServiceGroup[] = [
  {
    slug: "van-hanh-a-z",
    line: "az",
    no: "01",
    en: "Full service / 90 days",
    name: "Vận hành A–Z",
    summary: "Chiến lược + nội dung + kênh + chuyển đổi",
    unitNote: "90 ngày / dự án",
    title: "Từ nền móng đến tăng trưởng",
    lead: "Chu kỳ chuẩn hóa 90 ngày: chiến lược, sản xuất nội dung, vận hành kênh, đo lường và cải tiến.",
    packages: azPackages,
    enterprise: {
      title: "Enterprise / Theo yêu cầu",
      body: "Dành cho chuỗi, tổ chức đa địa điểm hoặc chiến dịch quy mô lớn. Khảo sát – thiết kế tổ chức vận hành – ngân sách riêng. Mức đầu tư được chốt theo SLA, nhân sự, sản lượng và hạ tầng tích hợp.",
    },
    matrixTitle: "Ma trận phạm vi bàn giao",
    matrixLead: "Số lượng là đầu ra tối đa trong chu kỳ 90 ngày, tính trên 01 thương hiệu / 01 thị trường chính.",
    matrix: [
      { label: "Nghiên cứu & chiến lược", values: ["Audit + kế hoạch 90 ngày", "Audit + insight + plan", "Audit + chiến lược tăng trưởng"] },
      { label: "Kênh vận hành", values: ["02 kênh; 01 chính", "02 kênh chính", "03 kênh chính"] },
      { label: "Bài nội dung gốc / tháng", values: ["12 bài", "16 bài", "24 bài"] },
      { label: "Video ngắn / toàn dự án", values: ["06 video", "12 video", "20 video"] },
      { label: "Ảnh chỉnh màu / toàn dự án", values: ["25 ảnh", "45 ảnh", "80 ảnh"] },
      { label: "Ngày quay chụp", values: ["01 ngày", "02 ngày", "04 ngày"] },
      { label: "Phim thương hiệu", values: ["Không gồm", "Không gồm", "01 phim 60–90 giây"] },
      { label: "Hạ tầng chuyển đổi", values: ["01 landing + tracking", "Landing + 01 gian hàng", "Landing + TMĐT nâng cao"] },
      { label: "CRM & quy trình lead", values: ["01 pipeline cơ bản", "01 pipeline + dashboard", "CRM + 03 automation"] },
      { label: "Quảng cáo (quản trị)", values: ["01 nền tảng", "02 nền tảng", "Tối đa 03 nền tảng"] },
      { label: "Báo cáo & họp", values: ["Báo cáo 2 tuần/lần", "Tuần + họp tháng", "Tuần + họp 2 tuần/lần"] },
    ],
    notes: [
      {
        title: "Bao gồm điều phối triển khai",
        body: "Giá trị gói là phí dịch vụ trọn dự án trong 90 ngày; nội dung được phân bổ theo kế hoạch và có thể tái sử dụng cho nhiều nền tảng. Không cộng dồn toàn bộ số lượng nếu ghép thêm gói lẻ.",
      },
      {
        title: "Giới hạn kỹ thuật",
        body: "Landing theo mẫu tùy biến; TMĐT ưu tiên 01 sàn, số SKU và chức năng theo phụ lục. Quảng cáo gồm thiết lập / tối ưu, không gồm chi phí nạp nền tảng.",
      },
    ],
    image: { src: "/images/van-hanh-a-z/domi-chien-luoc.webp", alt: `${domiAlt}, đang duyệt bộ ảnh tư liệu cho chiến lược thương hiệu`, position: "60% 40%" },
    category: "van-hanh-a-z",
  },
  {
    slug: "thiet-ke-bao-bi",
    line: "packaging",
    no: "02",
    en: "Visual branding",
    name: "Thiết kế bao bì",
    summary: "Nhận diện sản phẩm, mockup, file in",
    unitNote: "Dự án / một lần",
    title: "Một bao bì. Một câu chuyện.",
    lead: "Từ định hướng nhận diện đến bộ thiết kế đủ điều kiện chuyển qua nhà in / đối tác sản xuất.",
    packages: packagingPackages,
    matrixTitle: "Quyền lợi, tiến độ & nghiệm thu",
    matrixLead: "Mỗi gói có đơn vị tính rõ, nhằm tránh tranh chấp về số mẫu và file bàn giao.",
    matrix: [
      { label: "Khảo sát sản phẩm", values: ["Brief nhanh", "Brief + định vị", "Audit + nghiên cứu"] },
      { label: "Hướng thiết kế đề xuất", values: ["01", "02", "02"] },
      { label: "Quy mô sản phẩm", values: ["01 SKU", "Tối đa 03 SKU", "Tối đa 06 SKU"] },
      { label: "Quy cách bao bì", values: ["01 định dạng", "01 định dạng", "Tối đa 02 định dạng"] },
      { label: "Mockup trình bày", values: ["02 góc dựng", "04 góc dựng", "06 góc dựng"] },
      { label: "Họa tiết minh họa riêng", values: ["Tùy biến cơ bản", "01 hệ key visual", "01 hệ minh họa cao cấp"] },
      { label: "Hướng dẫn nhận diện", values: ["Không gồm", "01 trang hướng dẫn", "Mini guideline 8–12 trang"] },
      { label: "Vòng chỉnh sửa", values: ["02", "03", "04"] },
      { label: "Thời gian dự kiến", values: ["7–10 ngày làm việc", "15–20 ngày làm việc", "25–35 ngày làm việc"] },
      { label: "File bàn giao", values: ["PDF in + file nguồn", "PDF in + file nguồn", "PDF in + file nguồn + guideline"] },
    ],
    notes: [
      {
        title: "Ứng dụng phù hợp",
        columns: [
          {
            title: "Đặc sản & OCOP",
            items: ["Hộp quà đặc sản vùng miền; bộ quà tết.", "Tem nhãn, hộp thực phẩm, bao bì retail.", "Dòng sản phẩm nhiều hương vị / SKU."],
          },
          {
            title: "Brand collection",
            items: ["Gift Collection theo chủ đề.", "Bao bì đồng thương hiệu doanh nghiệp.", "Phiên bản cao cấp / ra mắt mới."],
          },
        ],
      },
      {
        title: "Không bao gồm",
        body: "Chi phí in, khuôn bế, chứng nhận, pháp lý nhãn hàng, barcode, chụp ảnh sản phẩm và minh họa phát sinh vượt phạm vi đã chốt. Thông tin pháp lý do khách hàng xác nhận.",
      },
      {
        title: "Điều kiện bắt đầu",
        body: "Khách hàng cung cấp nội dung thành phần, khối lượng, xuất xứ, công bố sản phẩm và bản khuôn bế đúng kích thước. File in chỉ chốt sau khi nhà in xác nhận thông số kỹ thuật.",
      },
    ],
    image: { src: "/images/van-hanh-a-z/domi-bao-bi.webp", alt: `${domiAlt}, đang dựng góc chụp mẫu sản phẩm`, position: "55% 35%" },
    category: "thiet-ke-bao-bi",
  },
  {
    slug: "san-xuat-hinh-anh",
    line: "production",
    no: "03",
    en: "Production studio",
    name: "Sản xuất hình ảnh",
    summary: "Ảnh thương mại, video, phim thương hiệu",
    unitNote: "Dự án / một lần",
    title: "Sản xuất hình ảnh có chiều sâu",
    lead: "Năng lực trọng tâm: phim doanh nghiệp, phim tài liệu thương hiệu, TVC, video và nhiếp ảnh thương mại.",
    packages: productionPackages,
    matrixTitle: "Ma trận sản lượng & chất lượng",
    matrixLead: "Quy đổi khối lượng theo sản phẩm được duyệt, không tính footage thô là sản phẩm hoàn thiện.",
    matrix: [
      { label: "Ngày sản xuất", values: ["01 buổi tối đa 8h", "02 ngày", "03–04 ngày"] },
      { label: "Nhân sự chủ lực", values: ["Producer kiêm điều phối + ekip gọn", "Đạo diễn nội dung + ekip", "Đạo diễn + DOP + ekip mở rộng"] },
      { label: "Ảnh hoàn thiện", values: ["15", "40", "80"] },
      { label: "Video ngắn", values: ["03 x 15–30s", "08 x 15–45s", "12 x 15–60s"] },
      { label: "Phim thương hiệu", values: ["Không gồm", "01 x 60–90s", "01 phim 3–5 phút"] },
      { label: "Kịch bản", values: ["Idea + shotlist", "Concept + storyboard", "Research + treatment + kịch bản"] },
      { label: "Phỏng vấn chuyên sâu", values: ["Không gồm", "01 nhân vật nếu cần", "Tối đa 03 nhân vật"] },
      { label: "Phụ đề / định dạng", values: ["01 khung hình chính", "02 tỷ lệ xuất", "02 tỷ lệ xuất + cutdown"] },
      { label: "Vòng hậu kỳ chỉnh sửa", values: ["02", "03", "03"] },
      { label: "Thời gian dự kiến", values: ["7–10 ngày làm việc", "20–30 ngày làm việc", "35–50 ngày làm việc"] },
    ],
    notes: [
      {
        title: "Năng lực khác theo dự án",
        body: "TVC nhiều bối cảnh, sự kiện, livestream đa máy, fashion film, KOL/KOC, drone, motion graphics nâng cao và phim dài: dựng dự toán dựa trên kịch bản, số ngày đoàn phim, thiết bị và quyền khai thác.",
      },
      {
        title: "Lưu ý tổ chức sản xuất",
        body: "Giá áp dụng tại 01 địa bàn triển khai được xác định trong hợp đồng. Di chuyển xa, lưu trú, talent, thuê bối cảnh, đạo cụ đặc thù, giấy phép và nhạc bản quyền có thể phát sinh.",
      },
      {
        title: "Nguyên tắc sản xuất",
        body: "Tiến độ tính sau ngày chốt brief, lịch quay, tư liệu đầu vào và người duyệt. Các dự án phim dài không áp dụng cam kết giao nhanh 12–48 giờ dành cho một số hạng mục ngắn.",
      },
    ],
    image: { src: "/images/van-hanh-a-z/domi-san-xuat.webp", alt: `${domiAlt}, đang duyệt storyboard và timeline dựng phim`, position: "60% 40%" },
    category: "san-xuat-media",
  },
  {
    slug: "truyen-thong-fanpage",
    line: "social",
    no: "04",
    en: "Social operations",
    name: "Truyền thông Fanpage",
    summary: "Chiến lược, sản xuất, quản trị, đo lường",
    unitNote: "Tháng / hợp đồng tối thiểu 3 tháng",
    title: "Vận hành truyền thông thực chiến",
    lead: "Không bán riêng “bài đăng”: tích hợp định vị, sản xuất, quản trị, phân phối và tối ưu kết quả.",
    packages: socialPackages,
    matrixTitle: "Phạm vi quản trị & SLA",
    matrixLead: "Fanpage là điểm chạm; mục tiêu cuối cùng là lead chất lượng và trải nghiệm khách hàng nhất quán.",
    matrix: [
      { label: "Nội dung gốc / tháng", values: ["16", "24", "30"] },
      { label: "Bộ visual / tháng", values: ["16", "24", "30"] },
      { label: "Video ngắn / tháng", values: ["04 (dựng footage có sẵn)", "08", "12"] },
      { label: "Buổi quay chụp", values: ["01 buổi 4h", "01 ngày", "02 ngày"] },
      { label: "Số kênh quản trị", values: ["01 chính + 01 tái đăng", "02 kênh chính", "03 kênh chính"] },
      { label: "Kế hoạch & nội dung", values: ["Tháng", "Tháng + trụ cột tuần", "Tháng + tuần + chiến dịch"] },
      { label: "Quản lý ads", values: ["01 tài khoản", "Tối đa 02 nền tảng", "Tối đa 03 nền tảng"] },
      { label: "Báo cáo hiệu suất", values: ["2 tuần/lần", "Hàng tuần", "Hàng tuần + dashboard"] },
      { label: "Quy trình inbox", values: ["Kịch bản và hướng dẫn", "Phân loại lead cơ bản", "Phân loại + đẩy CRM"] },
      { label: "Đầu mối phản hồi", values: ["Trong giờ làm việc", "Trong giờ làm việc", "Theo SLA hợp đồng"] },
    ],
    notes: [
      {
        title: "Phạm vi vận hành",
        columns: [
          {
            title: "Bao gồm",
            items: [
              "Lịch nội dung & khâu duyệt mỗi tháng.",
              "Cập nhật hồ sơ Page, CTA, album, mini landing khi nằm trong scope.",
              "Theo dõi dữ liệu, đề xuất thử nghiệm.",
            ],
          },
          {
            title: "Không mặc định",
            items: ["Trực inbox 24/7 hoặc chốt sale thay khách.", "Ngân sách quảng cáo / phí nền tảng.", "Chi phí KOL, livestream, sự kiện đặc thù."],
          },
        ],
      },
      {
        title: "Điều kiện hợp tác",
        body: "Giá theo tháng, khuyến nghị hợp đồng từ 03 tháng để có đủ chu kỳ thử nghiệm và cải tiến. Video tính trên video hoàn thiện; kênh tái đăng dùng lại nội dung phù hợp nền tảng.",
      },
      {
        title: "SLA và vai trò bán hàng",
        body: "Lượt tiếp nhận inbox / comment chỉ thực hiện theo số giờ và phân quyền chốt trong phụ lục. Các hoạt động chăm sóc khách hàng, xác nhận đơn và xử lý khiếu nại cuối cùng do doanh nghiệp chịu trách nhiệm nếu chưa ký phạm vi CSKH riêng.",
      },
    ],
    image: { src: "/images/van-hanh-a-z/domi-fanpage.webp", alt: `${domiAlt}, đang quay video ngắn bằng gimbal`, position: "62% 40%" },
    category: "truyen-thong-fanpage",
  },
  {
    slug: "chuyen-doi-so",
    line: "digital",
    no: "05",
    en: "Digital & AI",
    name: "Chuyển đổi số",
    summary: "Website, CRM, tự động hóa, AI",
    unitNote: "Dự án / một lần",
    title: "Số hóa để tăng năng lực bán hàng",
    lead: "Triển khai từ hạ tầng đo lường đến CRM, dữ liệu hợp nhất và tự động hóa có kiểm soát.",
    packages: digitalPackages,
    enterprise: {
      title: "Giải pháp Enterprise / Báo giá theo kiến trúc",
      body: "Tích hợp API riêng, đa thương hiệu / đa chi nhánh, dữ liệu lịch sử lớn, bảo mật phức tạp, trợ lý AI chuyên biệt, phân quyền nhiều lớp: khảo sát hệ thống trước khi dự toán.",
    },
    matrixTitle: "Ma trận triển khai & phân quyền",
    matrixLead: "Mọi kết nối chỉ được kích hoạt khi doanh nghiệp cấp quyền hợp lệ và API / chính sách nền tảng cho phép.",
    matrix: [
      { label: "Thời gian triển khai", values: ["3–4 tuần", "6–8 tuần", "10–14 tuần"] },
      { label: "Website / landing", values: ["01 landing theo mẫu", "Website tối đa 05 trang", "Website tối đa 08 trang"] },
      { label: "CRM người dùng cấu hình", values: ["Tối đa 03", "Tối đa 10", "Tối đa 20"] },
      { label: "Phễu bán hàng", values: ["01 pipeline", "Tối đa 02 pipeline", "Tối đa 03 pipeline"] },
      { label: "Tích hợp hệ thống", values: ["Form + tracking", "Tối đa 03 kết nối", "Tối đa 06 kết nối"] },
      { label: "Workflow tự động", values: ["01", "05", "10"] },
      { label: "Báo cáo dữ liệu", values: ["01 dashboard cơ bản", "01 dashboard 3 nhóm KPI", "01 dashboard nâng cao"] },
      { label: "AI trợ lý / chatbot", values: ["Không gồm", "Tư vấn khả thi", "01 FAQ bot giới hạn phạm vi"] },
      { label: "Đào tạo", values: ["01 buổi", "02 buổi", "04 buổi"] },
      { label: "Bảo hành lỗi cấu hình", values: ["30 ngày", "45 ngày", "60 ngày"] },
    ],
    notes: [
      {
        title: "Điểm quan trọng",
        body: "Phí này là triển khai, cấu hình và đào tạo; không phải phí license phần mềm. Website, CRM, Zalo OA/API, AI và hosting có thể có phí thuê bao riêng do nhà cung cấp quy định.",
      },
      {
        title: "An toàn dữ liệu",
        body: "Khách hàng sở hữu tài khoản và dữ liệu; không dùng mật khẩu/token trong tài liệu công khai. Tích hợp Zalo/Meta/AI theo quyền truy cập thực tế, không cam kết các API bị hạn chế hoặc chưa được cấp.",
      },
    ],
    image: { src: "/images/van-hanh-a-z/domi-so-hoa.webp", alt: `${domiAlt}, đang xem bảng điều khiển dữ liệu khách hàng`, position: "58% 40%" },
    category: "chuyen-doi-so",
  },
];

export function findGroup(slug: string | null | undefined): ServiceGroup | undefined {
  return serviceGroups.find((g) => g.slug === slug);
}

/* ------------------------------------------------- Lộ trình 90 ngày (tr.06) */

export const roadmap = {
  title: "Lộ trình 90 ngày có kiểm soát",
  lead: "Mỗi giai đoạn đều có một cổng duyệt, một đầu ra và người phụ trách chịu trách nhiệm.",
  phases: [
    {
      code: "W01–02",
      weeks: [1, 2] as const,
      title: "Chẩn đoán",
      body: "Phỏng vấn – rà soát tài sản, khách hàng, kênh – thống nhất KPI và concept.",
      output: "Biên bản hiện trạng + chiến lược + lịch 90 ngày.",
    },
    {
      code: "W03–04",
      weeks: [3, 4] as const,
      title: "Dựng nền",
      body: "Thiết kế nội dung chủ đạo, website/landing, gắn tracking và dữ liệu khách hàng.",
      output: "Key visual + landing + lịch đăng + dashboard.",
    },
    {
      code: "W05–08",
      weeks: [5, 8] as const,
      title: "Phân phối",
      body: "Sản xuất, đăng tải, quảng cáo, kiểm tra nội dung và tối ưu phễu.",
      output: "Bộ nội dung đã xuất bản + báo cáo kết quả.",
    },
    {
      code: "W09–12",
      weeks: [9, 12] as const,
      title: "Tối ưu & bàn giao",
      body: "A/B testing, chuẩn hóa quy trình, đào tạo người tiếp quản, kế hoạch vòng kế.",
      output: "Báo cáo nghiệm thu + tài sản + khuyến nghị 90 ngày tiếp.",
    },
  ],
  after: {
    title: "Phương án sau 90 ngày",
    body: "Gia hạn vận hành theo tháng hoặc nâng cấp hạng mục theo KPI thật; không mặc định tái ký. Đợt khảo sát mới được dùng để xác nhận phạm vi và ngân sách chu kỳ tiếp theo.",
  },
} as const;

/* ------------------------------------------------- Đo lường (tr.17) */

export const kpiLayers: readonly { no: string; title: string; metrics: string }[] = [
  { no: "1", title: "Nhận diện", metrics: "Lượt tiếp cận, tần suất, lượt xem đủ điều kiện, nhận biết thương hiệu" },
  { no: "2", title: "Nội dung", metrics: "Retention 3 giây, tỷ lệ xem hết, CTR, tương tác hữu ích, lượt lưu" },
  { no: "3", title: "Chuyển đổi", metrics: "Lead hợp lệ, CPL, tỉ lệ đặt lịch, tỉ lệ tư vấn, tỉ lệ chốt theo CRM" },
  { no: "4", title: "Kinh doanh", metrics: "Doanh thu ghi nhận, AOV, chi phí marketing / doanh thu, khách quay lại" },
  { no: "5", title: "Vận hành số", metrics: "Tỷ lệ lead có chủ sở hữu, SLA, thời gian phản hồi, số quy trình tự động" },
];

export const kpiIntro = {
  title: "Đo lường bằng dữ liệu thật",
  lead: "Mục tiêu được chốt từ đầu cùng khách hàng, có mốc trước / sau và phân định phần agency kiểm soát.",
  disclaimerTitle: "Không cam kết doanh thu tuyệt đối",
  disclaimer:
    "Diary Media đồng hành xây dựng, đo lường và cải tiến chỉ số kinh doanh. Kết quả còn phụ thuộc giá bán, năng lực bán hàng, chất lượng sản phẩm, mùa vụ, nguồn dữ liệu và ngân sách truyền thông.",
} as const;

/* ------------------------------------------- Nguyên tắc thương mại (tr.18) */

export const commercialTerms: readonly { no: string; title: string; body: string }[] = [
  { no: "01", title: "Đơn giá & thuế", body: "Giá là phí dịch vụ, chưa gồm VAT. Thuế suất và nghĩa vụ thuế theo quy định tại thời điểm xuất hóa đơn." },
  {
    no: "02",
    title: "Cọc trước 50%",
    body: "Thanh toán trước 50% khi ký / xác nhận triển khai. 50% còn lại theo mốc bàn giao / nghiệm thu; dự án 90 ngày có thể chia 30% tại mốc giữa, 20% khi nghiệm thu.",
  },
  {
    no: "03",
    title: "Chi phí ngoài gói",
    body: "Media budget, KOL/KOC, in ấn, mẫu vật, thuê bối cảnh, đi lại xa, hosting, domain, CRM license, AI API và phí nhà cung cấp là ngân sách riêng.",
  },
  {
    no: "04",
    title: "Phạm vi và thay đổi",
    body: "Mọi thay đổi vượt số lượng SKU, video, ngày quay, số nền tảng, tích hợp hoặc vòng sửa phải được hai bên duyệt phát sinh trước khi triển khai.",
  },
  {
    no: "05",
    title: "Bàn giao & sở hữu",
    body: "File thành phẩm, file nguồn do Diary Media tạo và tài khoản / dữ liệu của khách được bàn giao theo phụ lục sau khi thanh toán đủ. Quyền với tài sản bên thứ ba theo license.",
  },
  {
    no: "06",
    title: "Nghiệm thu & thời gian",
    body: "Khách cung cấp đầu vào, duyệt nội dung và phản hồi đúng hạn. Tạm dừng do thiếu dữ liệu / quyền truy cập làm điều chỉnh lịch theo biên bản.",
  },
  {
    no: "07",
    title: "Chính sách dữ liệu",
    body: "Không dùng dữ liệu khách hàng ngoài phạm vi dự án; mọi kết nối OA, CRM, quảng cáo cần tài khoản chính chủ và phân quyền hợp lệ.",
  },
];

/* ------------------------------------------- Bắt đầu dự án (tr.20) */

export const intake = {
  title: "Từ mục tiêu đến đề xuất phù hợp",
  lead: "Bộ câu hỏi ngắn phục vụ tư vấn và báo giá chi tiết. Không cần cung cấp mật khẩu hay thông tin đăng nhập.",
  items: [
    { no: "01", title: "Doanh nghiệp / nhãn hàng", body: "Tên thương hiệu, nhóm sản phẩm, địa bàn vận hành." },
    { no: "02", title: "Mục tiêu ưu tiên", body: "Ra mắt sản phẩm, tạo nội dung, tăng lead, xây CRM hay vận hành A–Z?" },
    { no: "03", title: "Tài sản đang có", body: "Logo, guideline, website, fanpage, sản phẩm, data, thiết bị / tư liệu có sẵn." },
    { no: "04", title: "Nguồn lực và thời hạn", body: "Ngân sách dự kiến, mốc ra mắt, người duyệt, đội sale tiếp nhận lead." },
    { no: "05", title: "Kỳ vọng đo lường", body: "Điểm xuất phát hiện tại, KPI chấp nhận được, cách ghi nhận doanh thu / lead." },
  ],
} as const;

/* ------------------------------------------- Ứng dụng thực tế (tr.15–16) */

export const packagingCase = {
  title: "Khi bao bì kể câu chuyện sản phẩm",
  lead: "Một ví dụ minh họa phương pháp thiết kế: kết nối nguồn gốc, trải nghiệm quà tặng và hình ảnh bán hàng.",
  shots: [
    { src: "/images/work/bienhaiquan-02.webp", w: 1800, h: 1164, label: "01 / Tem nhãn: kể câu chuyện nguồn gốc – vùng miền", alt: "Thiết kế tem nhãn Muối Tiêu Dưỡng Sinh Phú Quốc của Biên Hải Quán" },
    { src: "/images/work/bienhaiquan-04.webp", w: 1448, h: 1086, label: "02 / Hộp quà: hệ nhận diện quà tặng đồng bộ", alt: "Hộp quà bốn hũ gia vị Biên Hải Quán mở nắp" },
    { src: "/images/work/bienhaiquan-06.webp", w: 1122, h: 1402, label: "03 / Hình ảnh sản phẩm", alt: "Hũ Tiêu Phú Quốc đặt trên bàn gỗ ngoài vườn cạnh tách cà phê" },
    { src: "/images/work/bienhaiquan-05.webp", w: 1122, h: 1402, label: "04 / Ứng dụng lifestyle", alt: "Tay cầm hũ Muối Tiêu Dưỡng Sinh Phú Quốc giữa vườn cây xanh" },
  ],
  disclaimer:
    "Minh họa ý tưởng tem nhãn và hộp quà cho sản phẩm Biên Hải Quán. Đây là hình ảnh concept, không phải xác nhận sản phẩm đã in hoặc sản xuất.",
  goal: "Bộ hình nhận diện đồng bộ, dễ nhận biết trên kệ hàng, website, sàn thương mại điện tử và các chiến dịch quảng cáo đa kênh.",
} as const;

/* ------------------------------------------- ĐỖ MI gợi ý nhóm dịch vụ */

/**
 * Câu hỏi "Mục tiêu ưu tiên" (tr.20) → nhóm dịch vụ phù hợp. Lời ĐỖ MI chỉ
 * diễn đạt lại đúng định vị từng gói trong tài liệu, không hứa kết quả.
 */
export const domiGoals: readonly {
  id: string;
  label: string;
  /** Nhóm dịch vụ trong trang này; bỏ trống = dẫn sang trang khác. */
  group?: string;
  reply: string;
  link?: { href: string; label: string };
}[] = [
  {
    id: "ra-mat",
    label: "Ra mắt sản phẩm, làm mới bao bì",
    group: "thiet-ke-bao-bi",
    reply:
      "Anh/chị xem nhóm Thiết kế bao bì nhé: Standard để làm mới một mẫu chủ lực, Signature khi cần concept có chiều sâu cho tối đa 03 SKU, Collection cho cả bộ sưu tập tới 06 SKU. Cần thêm ảnh bán hàng thì ghép gói Sản xuất hình ảnh.",
  },
  {
    id: "noi-dung",
    label: "Có bộ ảnh, video, phim thương hiệu",
    group: "san-xuat-hinh-anh",
    reply:
      "Nhóm Sản xuất hình ảnh hợp nhất ạ: Content Start là bộ hình ảnh khởi động trong 01 buổi, Brand Story có thêm brand film 60–90 giây, Cinematic dành cho phim tài liệu thương hiệu 3–5 phút.",
  },
  {
    id: "lead",
    label: "Kênh Fanpage đều đặn, ra lead",
    group: "truyen-thong-fanpage",
    reply:
      "Nhóm Truyền thông Fanpage vận hành theo tháng: Channel Care nâng cấp và giữ nhịp kênh, Content Growth thêm quay chụp hằng tháng và quản trị ads, Omnichannel như một phòng nội dung thuê ngoài tới 03 kênh.",
  },
  {
    id: "crm",
    label: "Website, CRM, tự động hóa, AI",
    group: "chuyen-doi-so",
    reply:
      "Nhóm Chuyển đổi số là phí triển khai, cấu hình và đào tạo: Digital Start chuẩn hóa điểm chạm số, Connected liên kết dữ liệu và quy trình, AI Enabled có thêm chatbot FAQ từ kho nội dung của doanh nghiệp.",
  },
  {
    id: "a-z",
    label: "Vận hành trọn gói, chiến lược tới chuyển đổi",
    group: "van-hanh-a-z",
    reply:
      "Vận hành A–Z gom chiến lược, nội dung, kênh và chuyển đổi vào một chu kỳ 90 ngày, giai đoạn nào cũng có cổng duyệt. Foundation để dựng nền, Growth để tăng tốc nội dung và chuyển đổi, Scale để xây hệ truyền thông đồng bộ.",
  },
  {
    id: "gon-nhe",
    label: "Doanh nghiệp nhỏ, cần nhịp đăng gọn nhẹ",
    reply:
      "Nếu mình cần một nhịp marketing ổn định với chi phí gọn hơn, anh/chị xem Phòng Marketing thuê ngoài của Diary Media — đội ngũ đa chuyên môn làm việc qua một đầu mối, tính theo tháng.",
    link: { href: "/marketing-thue-ngoai/bang-gia/", label: "Xem bảng giá Marketing thuê ngoài" },
  },
];

/* ------------------------------------------- Câu hỏi thường gặp */

export const fullServiceFaqs: readonly { q: string; a: string }[] = [
  {
    q: "Giá trên bảng đã gồm VAT và ngân sách quảng cáo chưa?",
    a: "Chưa. Đơn giá ghi bằng VNĐ, chưa bao gồm VAT, ngân sách quảng cáo và các chi phí bên thứ ba. Khách hàng được báo giá chính thức sau buổi khảo sát phạm vi.",
  },
  {
    q: "Thanh toán như thế nào?",
    a: "Thanh toán trước 50% khi ký / xác nhận triển khai. 50% còn lại theo mốc bàn giao / nghiệm thu; dự án 90 ngày có thể chia 30% tại mốc giữa, 20% khi nghiệm thu.",
  },
  {
    q: "Ghép gói Vận hành A–Z với gói lẻ thì số lượng có cộng dồn không?",
    a: "Giá trị gói Vận hành A–Z là phí dịch vụ trọn dự án trong 90 ngày; nội dung được phân bổ theo kế hoạch và có thể tái sử dụng cho nhiều nền tảng. Không cộng dồn toàn bộ số lượng nếu ghép thêm gói lẻ.",
  },
  {
    q: "Hết 90 ngày thì sao?",
    a: "Gia hạn vận hành theo tháng hoặc nâng cấp hạng mục theo KPI thật; không mặc định tái ký. Đợt khảo sát mới được dùng để xác nhận phạm vi và ngân sách chu kỳ tiếp theo.",
  },
  {
    q: "Diary Media có cam kết doanh thu không?",
    a: "Không cam kết doanh thu tuyệt đối. Diary Media đồng hành xây dựng, đo lường và cải tiến chỉ số kinh doanh; kết quả còn phụ thuộc giá bán, năng lực bán hàng, chất lượng sản phẩm, mùa vụ, nguồn dữ liệu và ngân sách truyền thông.",
  },
  {
    q: "Có cần đưa mật khẩu tài khoản để được tư vấn không?",
    a: "Không cần cung cấp mật khẩu hay thông tin đăng nhập. Khi triển khai, mọi kết nối OA, CRM, quảng cáo cần tài khoản chính chủ và phân quyền hợp lệ; khách hàng sở hữu tài khoản và dữ liệu.",
  },
];
