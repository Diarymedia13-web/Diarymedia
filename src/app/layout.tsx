import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/site";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import FloatingCta from "@/components/floating-cta";
import ChatWidget from "@/components/chat-widget";
import DimoAssistant from "@/components/dimo/dimo-assistant";
import MotionProvider from "@/components/motion-provider";
import AmbientBackground from "@/components/ambient-background";
import ClickTracker from "@/components/v2/click-tracker";
import SiteAnalytics from "@/components/v2/site-analytics";
import "./globals.css";

/* Cả ba font đều nạp subset `vietnamese` để dấu tiếng Việt hiển thị đúng,
   không bị rơi về font hệ thống ở các chữ có dấu. */
const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const isDemo = process.env.NEXT_PUBLIC_DEMO === "1";

/* Tiêu đề & mô tả trang chủ cho Google: đặt dịch vụ cốt lõi + địa phương lên đầu.
   Mô tả giữ dưới ~160 ký tự để không bị cắt trên trang kết quả. */
const homeTitle = `${site.name} — Sản xuất TVC, phim doanh nghiệp tại Đà Nẵng`;
const homeDescription =
  "Diary Media sản xuất TVC, phim doanh nghiệp, quay sự kiện, livestream tại Đà Nẵng và vận hành truyền thông A–Z, ứng dụng AI cho doanh nghiệp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s — ${site.name}`,
  },
  description: homeDescription,
  keywords: [
    "giải pháp truyền thông",
    "agency truyền thông",
    "chiến lược truyền thông",
    "sản xuất TVC",
    "sản xuất phim doanh nghiệp Đà Nẵng",
    "quay TVC Đà Nẵng",
    "quay phim sự kiện Đà Nẵng",
    "thiết kế website doanh nghiệp",
    "chạy quảng cáo",
    "AI cho doanh nghiệp",
    "phòng Marketing thuê ngoài",
    "AI Agent cho doanh nghiệp",
    "nhân sự AI",
    "ĐỖ MI AI Agent",
    "DIARY ONE",
    "Diary Media",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: homeTitle,
    description: homeDescription,
    images: [{ url: "/images/brand/diary-cover.jpg", width: 2048, height: 780, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/images/brand/diary-cover.jpg"],
  },
  // Bản demo (build với NEXT_PUBLIC_DEMO=1) bị chặn lập chỉ mục, tránh Google
  // coi link demo là bản sao trùng nội dung với tên miền chính sau này.
  robots: isDemo ? { index: false, follow: false } : { index: true, follow: true },
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/images/brand/diary-mark.png", type: "image/png" }],
    apple: [{ url: "/images/brand/diary-mark.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#160b08",
  width: "device-width",
  initialScale: 1,
  // Không đặt maximumScale — người dùng phải luôn phóng to được trang.
};

/* Dữ liệu có cấu trúc: giúp Google và các công cụ AI nhận đúng Diary Media là
   ai, ở đâu, làm gì. Chỉ ghi thông tin đã có trong site.ts — không thêm số liệu. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "Organization"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      taxID: site.legalId,
      slogan: site.tagline,
      description: site.description,
      url: site.url,
      logo: `${site.url}/images/brand/diary-mark.png`,
      image: `${site.url}/images/brand/diary-cover.jpg`,
      telephone: site.contact.phoneIntl,
      email: site.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.contact.streetAddress,
        addressLocality: site.contact.addressLocality,
        addressRegion: site.contact.addressRegion,
        addressCountry: "VN",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
      sameAs: [site.contact.facebook, site.contact.zalo],
      founder: {
        "@type": "Person",
        name: site.founder.name,
        jobTitle: site.founder.role,
      },
      areaServed: [
        { "@type": "City", name: "Đà Nẵng" },
        { "@type": "Country", name: "Việt Nam" },
      ],
      knowsAbout: [
        "Sản xuất TVC",
        "Phim doanh nghiệp",
        "Brand film",
        "Quay phim sự kiện",
        "Livestream",
        "Chụp ảnh sản phẩm",
        "Chiến lược truyền thông",
        "Marketing thuê ngoài",
        "AI Agent cho doanh nghiệp",
      ],
      priceRange: "$$",
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "vi-VN",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: trang /van-hanh-truyen-thong/ gắn lớp `az-js` lên <html>
    // bằng script nội tuyến trước khi React chạy (ẩn sớm hiệu ứng mở màn).
    <html lang="vi" className={`${beVietnam.variable} ${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-brand-ink"
        >
          Bỏ qua điều hướng, tới nội dung chính
        </a>
        <AmbientBackground />
        <MotionProvider />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <FloatingCta />
        <ChatWidget />
        <DimoAssistant />
        <ClickTracker />
        <SiteAnalytics />
      </body>
    </html>
  );
}
