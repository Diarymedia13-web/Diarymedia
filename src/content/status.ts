/**
 * TRẠNG THÁI NỘI DUNG — cơ chế chống công bố nhầm.
 *
 * Mọi con số giá, quyền lợi gói và tính năng sản phẩm trong `src/content/`
 * đều mang một trạng thái:
 *
 *   "confirmed" — sếp đã xác nhận, được hiển thị công khai.
 *   "draft"     — đề xuất, CHƯA được xác nhận. Website thật (build mặc định)
 *                 tự ẩn và thay bằng "Báo giá theo phạm vi". Chỉ hiện khi build
 *                 bản xem trước với NEXT_PUBLIC_SHOW_DRAFT=1, kèm nhãn
 *                 "Cần xác nhận" để sếp duyệt.
 *
 * Sếp xác nhận một mục → đổi `status: "draft"` thành `status: "confirmed"`
 * ngay trong file dữ liệu. Không phải sửa giao diện.
 */

export type ContentStatus = "confirmed" | "draft";

export const SHOW_DRAFT = process.env.NEXT_PUBLIC_SHOW_DRAFT === "1";

/** Mục này có được hiển thị trên bản build hiện tại không. */
export function isVisible(status: ContentStatus): boolean {
  return status === "confirmed" || SHOW_DRAFT;
}

/**
 * Trạng thái của một tính năng / phân hệ sản phẩm. Website phải phân biệt rõ
 * thứ đang chạy thật với thứ đang làm — không biến prototype thành sản phẩm.
 */
export type FeatureStatus = "live" | "pilot" | "building" | "on-request";

export const featureStatusMeta: Record<FeatureStatus, { label: string; tone: string; note: string }> = {
  live: {
    label: "Đã triển khai",
    tone: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
    note: "Đang chạy thật trong vận hành của Diary Media.",
  },
  pilot: {
    label: "Đang thử nghiệm",
    tone: "border-brand/45 bg-brand/12 text-brand-light",
    note: "Đã có phiên bản chạy được, đang thử trong phạm vi hẹp.",
  },
  building: {
    label: "Đang phát triển",
    tone: "border-white/20 bg-white/5 text-fg-muted",
    note: "Nằm trong lộ trình, chưa cung cấp cho khách hàng.",
  },
  "on-request": {
    label: "Tích hợp theo yêu cầu",
    tone: "border-sky-300/35 bg-sky-300/10 text-sky-100",
    note: "Triển khai riêng theo hệ thống và quyền truy cập của từng doanh nghiệp.",
  },
};

export function formatVnd(value: number): string {
  return `${value.toLocaleString("vi-VN").replace(/,/g, ".")}đ`;
}

/** 100_000_000 → "100" — dùng khi đơn vị "triệu" ghi riêng bên cạnh. */
export function formatMillions(value: number): string {
  return (value / 1_000_000).toLocaleString("vi-VN");
}
