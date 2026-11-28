# Nâng cấp website Diary Media V2 (28/11/2026)

Nhánh: `nang-cap-v2` (chưa commit, chưa đẩy lên GitHub — website thật chưa đổi).

## Trang mới

| Đường dẫn | Nội dung |
|---|---|
| `/marketing-thue-ngoai/` | Landing Phòng Marketing thuê ngoài, máy tính chi phí, so sánh nội bộ/thuê ngoài |
| `/marketing-thue-ngoai/bang-gia/` | Bảng giá + so sánh quyền lợi |
| `/ai-agent/` | Landing AI Agent |
| `/ai-agent/bang-gia/` | Bảng giá + điều khoản báo giá AI Agent |
| `/ai-agent/giai-phap-doanh-nghiep/` | 8 nhân sự AI + 12 ngành |
| `/ai-agent/demo/` | Hội thoại mô phỏng ĐỖ MI (ghi rõ DEMO) |
| `/do-mi/` | Trang ĐỖ MI |
| `/diary-one/` | DIARY ONE, trạng thái từng phân hệ |
| `/he-sinh-thai/` | Hệ sinh thái 5 nhóm năng lực (viết lại) |
| `/du-an/hop-tac-htx-que-huong-xanh/` | Nội dung Hệ sinh thái cũ (HTX Quê Hương Xanh) giữ làm tư liệu |

Trang cập nhật: trang chủ, menu (mega menu), chân trang, `/lien-he/` (form tư vấn mới), sitemap, tên miền chuẩn `diarymedia.online`.

## Cập nhật giá & nội dung — chỉ sửa file dữ liệu

| Muốn đổi | Sửa file |
|---|---|
| Giá, quyền lợi gói | `src/content/pricing.ts` |
| Nội dung Marketing thuê ngoài | `src/content/marketing.ts` |
| AI Agent, ĐỖ MI, DIARY ONE, phòng ban AI | `src/content/ai.ts` |
| Hệ sinh thái | `src/content/ecosystem.ts` |
| Ngành nghề | `src/content/industries.ts` |
| Câu hỏi thường gặp | `src/content/faqs.ts` |
| Menu, chân trang | `src/content/navigation.ts` |
| Nhóm lead, ngân sách, quy mô | `src/content/leads.ts` |

**Cơ chế "Cần xác nhận":** mục có `status: "draft"` tự ẩn trên website thật
(thay bằng "Báo giá theo phạm vi"). Sếp xác nhận → đổi thành `"confirmed"`.
Xem bản nháp: build với `NEXT_PUBLIC_SHOW_DRAFT=1`.

## Đưa lên website thật

1. Sếp duyệt bản xem trước, xác nhận giá.
2. Commit nhánh `nang-cap-v2`, mở pull request vào `main`.
3. Merge vào `main` → Hostinger tự build và đăng.

## Quay lại bản cũ

Website thật vẫn là `main` (commit `51fafc9`). Nếu đã merge mà lỗi: revert
commit merge trên `main` rồi đẩy lại — Hostinger tự đăng bản trước.

## Nguồn giá (đã xác nhận 28/11/2026)

- `DIARY_MEDIA_PHONG_MARKETING_THUE_NGOAI_BAO_GIA_2026.pdf` — Cơ bản 5.200.000đ, Tăng trưởng 14.900.000đ, Đồng hành 29.900.000đ /tháng.
- `DIARY_MEDIA_AI_AGENT_BAO_GIA_SME_PREMIUM_2026.pdf` — Khởi đầu 2.900.000đ, Tăng trưởng 5.900.000đ, Chuyên sâu 15.000.000đ /gói triển khai (không phải thuê bao tháng).
- Bảng gói cũ không ghi giá trên `/giai-phap/` ("20–30 nội dung/tháng") đã bỏ, thay bằng tổng quan hai bảng giá chính thức.
- Video ra mắt ĐỖ MI: Reel Facebook `1811728576755253`, nhúng kiểu bấm mới tải trên `/do-mi/`.

## Còn thiếu

- `NEXT_PUBLIC_WEB3FORMS_KEY` trên môi trường build (form gửi lead).
- Google Analytics / Tag Manager cho toàn site (hiện chỉ gắn ở `/audit`). Sự kiện đã gắn sẵn: `cta_click`, `pricing_view`, `package_select`, `demo_request`, `form_submit`, `zalo_contact`.
- ESLint chưa được cấu hình trong dự án (`npm run lint` hỏi cấu hình).
