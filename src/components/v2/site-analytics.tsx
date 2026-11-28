import Script from "next/script";
import { site } from "@/lib/site";

/**
 * Google tag (qua Google Tag Manager) cho TOÀN BỘ website — mã sếp cung cấp
 * 28/11/2026 từ Google Analytics. Giữ nguyên snippet chính thức của Google.
 *
 * Sự kiện hành vi (cta_click, pricing_view, package_select, demo_request,
 * form_submit, zalo_contact) được bắn qua `track()` trong src/lib/track.ts —
 * không chứa dữ liệu cá nhân.
 */
export default function SiteAnalytics() {
  const id = site.analytics.gtmId;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${id}`} strategy="afterInteractive" />
      <Script id="site-google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`}
      </Script>
    </>
  );
}
