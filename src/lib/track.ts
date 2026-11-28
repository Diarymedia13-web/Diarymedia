/**
 * Đo lường hành vi trên website — gửi sự kiện tới Google tag (gtag),
 * Google Tag Manager (dataLayer) và Meta Pixel (fbq) NẾU chúng đã được nạp.
 * Không có công cụ nào thì không làm gì, không báo lỗi.
 *
 * QUY TẮC RIÊNG TƯ: chỉ gửi tên sự kiện + tham số mô tả hành vi (gói nào,
 * trang nào, nguồn UTM). Tuyệt đối không truyền tên, số điện thoại, email,
 * nội dung khách nhập vào form.
 */

export type TrackEvent =
  | "cta_click"
  | "pricing_view"
  | "package_select"
  | "demo_request"
  | "form_submit"
  | "zalo_contact";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

const PII_KEYS = /name|ten|phone|dien|email|mail|message|noi.?dung/i;

export function track(event: TrackEvent, params: Params = {}): void {
  if (typeof window === "undefined") return;
  const clean: Params = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || PII_KEYS.test(k)) continue;
    clean[k] = typeof v === "string" ? v.slice(0, 100) : v;
  }
  try {
    window.gtag?.("event", event, clean);
    window.dataLayer?.push({ event, ...clean });
    if (event === "form_submit") window.fbq?.("track", "Lead", clean);
  } catch {
    // Đo lường không bao giờ được làm hỏng trải nghiệm.
  }
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const UTM_STORE = "dm_utm";

/** Lưu UTM của lượt vào đầu tiên trong phiên để gắn vào lead (nguồn khách). */
export function captureUtm(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) found[k] = v.slice(0, 100);
    }
    if (Object.keys(found).length > 0) {
      sessionStorage.setItem(UTM_STORE, JSON.stringify({ ...found, landing: window.location.pathname }));
    } else if (!sessionStorage.getItem(UTM_STORE)) {
      const ref = document.referrer ? new URL(document.referrer).hostname : "truc-tiep";
      sessionStorage.setItem(UTM_STORE, JSON.stringify({ referrer: ref, landing: window.location.pathname }));
    }
  } catch {
    // sessionStorage có thể bị chặn (trình duyệt riêng tư) — bỏ qua.
  }
}

export function readUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem(UTM_STORE) ?? "{}") as Record<string, string>;
  } catch {
    return {};
  }
}
