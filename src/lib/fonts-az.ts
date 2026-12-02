import { Playfair_Display } from "next/font/google";

/**
 * Chữ có chân nghiêng cho điểm nhấn biên tập của "Vận hành truyền thông A–Z"
 * (chữ A–Z, số thứ tự, giai đoạn). Gắn `azSerif.variable` lên khối bao ngoài
 * rồi dùng lớp `.az-serif` (globals.css). Chỉ nạp ở trang nào dùng tới.
 */
export const azSerif = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
  style: ["italic"],
  variable: "--font-serif-az",
  display: "swap",
});
