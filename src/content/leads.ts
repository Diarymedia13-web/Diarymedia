/**
 * PHÂN LOẠI LEAD cho form tư vấn dùng chung (`LeadForm`).
 * `id` xuất hiện trên URL (?dich-vu=...) và trong tag Reach — không đổi tuỳ tiện.
 */

export const leadCategories: readonly { id: string; label: string }[] = [
  { id: "van-hanh-a-z", label: "Vận hành truyền thông A–Z" },
  { id: "marketing-thue-ngoai", label: "Phòng Marketing thuê ngoài" },
  { id: "ai-agent", label: "AI Agent" },
  { id: "do-mi", label: "ĐỖ MI" },
  { id: "website", label: "Website" },
  { id: "thiet-ke-bao-bi", label: "Thiết kế bao bì" },
  { id: "san-xuat-media", label: "Sản xuất Media" },
  { id: "truyen-thong-fanpage", label: "Truyền thông Fanpage" },
  { id: "chuyen-doi-so", label: "Chuyển đổi số" },
  { id: "thuong-mai-dien-tu", label: "Thương mại điện tử" },
  { id: "giai-phap-tong-the", label: "Giải pháp tổng thể" },
];

export const companySizes: readonly string[] = [
  "1 – 10 người",
  "11 – 50 người",
  "51 – 200 người",
  "Trên 200 người",
];

export const leadBudgets: readonly string[] = [
  "Dưới 10 triệu/tháng",
  "10 – 20 triệu/tháng",
  "20 – 50 triệu/tháng",
  "Trên 50 triệu/tháng",
  "Theo dự án",
  "Chưa xác định",
];

/** Link tới form tư vấn với dịch vụ / gói đã chọn sẵn. */
export function consultHref(category?: string, packageId?: string): string {
  const params = new URLSearchParams();
  if (category) params.set("dich-vu", category);
  if (packageId) params.set("goi", packageId);
  const q = params.toString();
  return `/lien-he/${q ? `?${q}` : ""}#form-tu-van`;
}
