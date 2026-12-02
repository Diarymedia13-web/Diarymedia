import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Clapperboard, Compass, Cpu, Mail, Megaphone, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { azSerif } from "@/lib/fonts-az";
import {
  capabilities,
  commercialTerms,
  domiGoals,
  fullService,
  fullServiceFaqs,
  intake,
  kpiIntro,
  kpiLayers,
  packagingCase,
  roadmap,
  serviceGroups,
} from "@/content/full-service";
import { azPackages, fullServicePricingNote } from "@/content/pricing";
import { consultHref } from "@/content/leads";
import { formatMillions } from "@/content/status";
import { ButtonLink, Container, SectionLabel, cx } from "@/components/ui";
import { Breadcrumbs, FaqList, JsonLd } from "@/components/v2/sections";
import LeadForm from "@/components/v2/lead-form";
import AzHero from "@/components/az/az-hero";
import AzManifesto from "@/components/az/az-manifesto";
import AzReel, { type ReelCard } from "@/components/az/az-reel";
import AzPricing from "@/components/az/az-pricing";
import AzRoadmap from "@/components/az/az-roadmap";
import AzDomiGuide from "@/components/az/az-domi-guide";
import AzSpotlight from "@/components/az/az-spotlight";
import AzSubnav from "@/components/az/az-subnav";
import AzMotes from "@/components/az/az-motes";


const fromPrice = Math.min(...azPackages.map((p) => p.price ?? Infinity));
const title = "Vận hành truyền thông A–Z cho doanh nghiệp";
const description = `${fullService.en}: một đối tác cho cả hành trình — chiến lược thương hiệu, thiết kế bao bì, sản xuất hình ảnh, vận hành Fanpage, chuyển đổi số và AI. Gói Vận hành A–Z 90 ngày từ ${formatMillions(fromPrice)} triệu, bảng giá 5 nhóm dịch vụ minh bạch.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: fullService.path },
  keywords: [
    "vận hành truyền thông",
    "dịch vụ truyền thông trọn gói",
    "full-service agency",
    "brand operations",
    "thiết kế bao bì",
    "sản xuất hình ảnh thương hiệu",
    "chăm sóc fanpage doanh nghiệp",
    "chuyển đổi số doanh nghiệp",
    "Diary Media",
  ],
  openGraph: {
    title: `${title} — ${site.name}`,
    description,
    url: `${site.url}${fullService.path}`,
    images: [{ url: "/images/van-hanh-a-z/og-van-hanh-a-z.jpg", width: 1200, height: 630, alt: "Vận hành truyền thông A–Z — Diary Media, cùng ĐỖ MI" }],
  },
};

const reelCards: ReelCard[] = serviceGroups.map((g) => ({
  slug: g.slug,
  no: g.no,
  en: g.en,
  name: g.name,
  summary: g.summary,
  unitNote: g.unitNote,
  range: g.packages.map((p) => (p.price !== null ? formatMillions(p.price) : "—")).join(" / "),
  image: g.image,
}));

const capIcons = [Compass, Clapperboard, Megaphone, Cpu];

const subnav = [
  { id: "nhom-dich-vu", label: "5 nhóm dịch vụ" },
  { id: "bang-gia", label: "Bảng giá" },
  { id: "lo-trinh", label: "Lộ trình 90 ngày" },
  { id: "ung-dung", label: "Ứng dụng thực tế" },
  { id: "do-luong", label: "Đo lường" },
  { id: "hoi-do-mi", label: "Hỏi ĐỖ MI" },
  { id: "dieu-khoan", label: "Điều khoản" },
  { id: "lien-he", label: "Nhận tư vấn" },
];

/* Gắn lớp ẩn sớm cho hiệu ứng mở màn — chạy ngay khi trình duyệt đọc tới, trước
   khi vẽ phần hero. Người dùng giảm chuyển động thì không gắn. */
const earlyScript = `try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('az-js')}catch(e){}`;

export default function FullServicePage() {
  return (
    <div className={azSerif.variable}>
      <script dangerouslySetInnerHTML={{ __html: earlyScript }} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${fullService.name} — ${fullService.en}`,
          serviceType: "Dịch vụ vận hành truyền thông trọn gói",
          provider: { "@type": "Organization", name: site.legalName, url: site.url, taxID: site.legalId },
          areaServed: "VN",
          description,
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Bảng giá 5 nhóm dịch vụ Diary Media",
            itemListElement: serviceGroups.map((g) => ({
              "@type": "OfferCatalog",
              name: g.name,
              itemListElement: g.packages
                .filter((p) => p.price !== null)
                .map((p) => ({
                  "@type": "Offer",
                  name: `${g.name} · ${p.name}`,
                  priceCurrency: "VND",
                  price: p.price,
                  description: `${p.tagline}. Giá ${p.unit.replace("/ ", "")}, chưa gồm VAT.`,
                })),
            })),
          },
        }}
      />
      <AzSpotlight />
      <AzSubnav items={subnav} />

      {/* ============================== HERO ============================== */}
      <AzHero>
        <Breadcrumbs items={[{ href: fullService.path, label: "Vận hành A–Z" }]} />
        <p className="az-enter t-label mt-8 text-brand">{fullService.en} · Diary Media</p>
        <h1 id="az-hero-title" className="az-title mt-5 font-extrabold tracking-[-0.04em]" style={{ fontFamily: "var(--font-display)" }}>
          <span className="az-split block text-[clamp(2.6rem,6.2vw,5.4rem)] leading-[1.02]">Vận hành truyền thông</span>
          <span className="az-title-az mt-2 flex items-center gap-4 sm:gap-6">
            <span className="az-serif text-gradient-brand pr-2 text-[clamp(4.4rem,10.5vw,8.8rem)] leading-[0.95]">A–Z</span>
            <span className="text-[clamp(1.05rem,2vw,1.6rem)] font-bold leading-tight text-fg-muted">
              cho
              <br />
              doanh nghiệp
            </span>
          </span>
        </h1>
        <p className="az-enter t-lead mt-7 max-w-xl">
          <strong className="font-semibold text-fg">{fullService.promise}</strong> {fullService.intro} Từ chiến lược thương hiệu, bao bì và sản xuất
          hình ảnh đến vận hành kênh, chuyển đổi số và AI.
        </p>
        <div className="az-enter mt-8 flex flex-wrap items-center gap-3">
          <ButtonLink href={consultHref("van-hanh-a-z")} variant="solid" track="A–Z hero · Nhận tư vấn lộ trình">
            Nhận tư vấn lộ trình 90 ngày
          </ButtonLink>
          <ButtonLink href="#bang-gia" variant="outline" track="A–Z hero · Xem bảng giá">
            Xem bảng giá 5 nhóm
          </ButtonLink>
        </div>
        <dl className="az-enter mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6">
          <div>
            <dt className="t-label text-fg-dim">Trọn gói</dt>
            <dd className="mt-1.5 text-lg font-bold">90 ngày</dd>
          </div>
          <div>
            <dt className="t-label text-fg-dim">Chỉ từ</dt>
            <dd className="mt-1.5 text-lg font-bold">
              {formatMillions(fromPrice)} <span className="text-sm font-semibold text-fg-muted">triệu</span>
            </dd>
          </div>
          <div>
            <dt className="t-label text-fg-dim">Cổng duyệt</dt>
            <dd className="mt-1.5 text-lg font-bold">4 giai đoạn</dd>
          </div>
        </dl>
      </AzHero>

      {/* ========================== DẢI CHỮ CHẠY ========================== */}
      <div className="relative overflow-hidden border-y border-line py-6 sm:py-8" aria-hidden>
        <div className="marquee-track flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="az-band flex shrink-0 items-center gap-10 pr-10">
              <span>Brand</span>
              <span className="az-band-fill">✦</span>
              <span>Studio</span>
              <span className="az-band-fill">✦</span>
              <span>Growth</span>
              <span className="az-band-fill">✦</span>
              <span>Digital &amp; AI</span>
              <span className="az-band-fill">✦</span>
              <span className="az-band-fill az-serif">Full-Service</span>
              <span className="az-band-fill">✦</span>
              <span>90 ngày</span>
              <span className="az-band-fill">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ======================= TUYÊN NGÔN + 4 NĂNG LỰC ======================= */}
      <Container className="mt-24 sm:mt-32">
        <section aria-labelledby="nang-luc-title" id="nang-luc" className="scroll-mt-36">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionLabel className="mb-6" data-reveal>
                Tư duy triển khai
              </SectionLabel>
              <AzManifesto accent={`“${fullService.motto}”`} text={fullService.mindset} />
            </div>
          </div>

          <h2 id="nang-luc-title" className="t-h2 mt-20" data-reveal>
            {fullService.promise}
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c, i) => {
              const Icon = capIcons[i];
              return (
                <article
                  key={c.no}
                  data-reveal
                  data-reveal-group="az-cap"
                  className="az-spot group flex flex-col rounded-block border border-line bg-ink-2/60 p-6 transition-colors duration-300 hover:border-brand/40 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl border border-brand/30 bg-brand/10 text-brand-light">
                      <Icon size={22} strokeWidth={1.8} aria-hidden />
                    </span>
                    <span className="t-label text-fg-dim">
                      {c.no} / {c.en}
                    </span>
                  </div>
                  <h3 className="t-h3 mt-8">{c.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{c.body}</p>
                  <span className="mt-6 h-px w-full origin-left bg-gradient-to-r from-brand/70 to-transparent" data-line aria-hidden />
                </article>
              );
            })}
          </div>
        </section>
      </Container>

      {/* ======================= 5 NHÓM DỊCH VỤ (thẻ trượt ngang) ======================= */}
      <AzReel cards={reelCards}>
        <SectionLabel className="mb-4">Danh mục · 5 nhóm dịch vụ chủ lực</SectionLabel>
        <h2 id="nhom-dich-vu-title" className="t-h2">
          Gói độc lập, <span className="az-serif text-brand-light">ghép được</span> theo hành trình
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fg-muted">
          Gói độc lập có thể được kết hợp theo hành trình phát triển của mỗi thương hiệu. Bấm vào thẻ để xem chi tiết 3 gói.
        </p>
      </AzReel>

      {/* ============================== BẢNG GIÁ ============================== */}
      <Container className="mt-24 sm:mt-28">
        <section id="bang-gia" aria-labelledby="bang-gia-title" className="scroll-mt-36">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionLabel className="mb-5" data-reveal>
                Bảng giá · Hồ sơ giải pháp Diary Media
              </SectionLabel>
              <h2 id="bang-gia-title" className="t-h2" data-reveal>
                Minh bạch từng gói,
                <br />
                rõ từng đầu ra
              </h2>
            </div>
            <p className="t-lead lg:col-span-5" data-reveal>
              Mỗi gói có đơn vị tính, số lượng bàn giao và giới hạn phạm vi rõ ràng. Chọn nhóm dịch vụ để xem 3 gói và ma trận chi tiết.
            </p>
          </div>
          <div className="mt-12">
            <AzPricing groups={serviceGroups} note={fullServicePricingNote} />
          </div>
        </section>
      </Container>

      {/* ============================== LỘ TRÌNH 90 NGÀY ============================== */}
      <Container className="mt-24 sm:mt-32">
        <section id="lo-trinh" aria-labelledby="lo-trinh-title" className="scroll-mt-36">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-36">
                <SectionLabel className="mb-5" data-reveal>
                  Operating roadmap · Vận hành A–Z
                </SectionLabel>
                <h2 id="lo-trinh-title" className="t-h2" data-reveal>
                  {roadmap.title}
                </h2>
                <p className="t-lead mt-5" data-reveal>
                  {roadmap.lead}
                </p>

                <div className="relative mt-10 hidden h-[340px] lg:block" aria-hidden>
                  <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(243,154,98,0.28),transparent_65%)]" />
                  <Image
                    src="/images/van-hanh-a-z/domi-nghieng.webp"
                    alt=""
                    width={700}
                    height={980}
                    sizes="240px"
                    className="absolute bottom-0 left-6 h-[340px] w-auto [mask-image:linear-gradient(to_bottom,#000_80%,transparent)]"
                  />
                  <div className="az-speech absolute left-[230px] top-10 w-[230px] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-light">ĐỖ MI ghi chú</p>
                    <p className="mt-1.5 text-[13px] leading-snug">
                      Giai đoạn nào cũng có cổng duyệt, đầu ra và người phụ trách — anh/chị luôn biết dự án đang ở đâu.
                    </p>
                  </div>
                </div>

                <div className="mt-8 rounded-card border border-line bg-ink-2/60 p-5" data-reveal>
                  <p className="t-label text-brand">{roadmap.after.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{roadmap.after.body}</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <AzRoadmap phases={roadmap.phases} />
            </div>
          </div>
        </section>
      </Container>

      {/* ============================== ỨNG DỤNG THỰC TẾ ============================== */}
      <Container className="mt-20 sm:mt-28">
        <section id="ung-dung" aria-labelledby="ung-dung-title" className="scroll-mt-36">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionLabel className="mb-5" data-reveal>
                Ứng dụng thực tế · Biên Hải Quán
              </SectionLabel>
              <h2 id="ung-dung-title" className="t-h2" data-reveal>
                {packagingCase.title}
              </h2>
            </div>
            <p className="t-lead lg:col-span-5" data-reveal>
              {packagingCase.lead}
            </p>
          </div>

          {/* Hàng 1: tem nhãn (ảnh ngang) + hộp quà; hàng 2: hai ảnh dọc + mục tiêu triển khai */}
          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            {packagingCase.shots.map((s, i) => (
              <figure
                key={s.src}
                data-reveal
                data-reveal-group={i < 2 ? "az-case-1" : "az-case-2"}
                className={cx(
                  "group relative overflow-hidden rounded-block border border-line bg-ink-2",
                  i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5" : "lg:col-span-4",
                )}
              >
                <div className={cx("relative overflow-hidden", i === 0 ? "aspect-[1800/1164] lg:aspect-auto lg:h-[440px]" : i === 1 ? "aspect-[4/3] lg:aspect-auto lg:h-[440px]" : "aspect-[4/5]")}>
                  <div className="absolute inset-[-6%]" data-parallax="8">
                    <Image
                      src={s.src}
                      alt={s.alt}
                      fill
                      sizes={i === 0 ? "(max-width: 1024px) 100vw, 58vw" : i === 1 ? "(max-width: 1024px) 100vw, 42vw" : "(max-width: 1024px) 100vw, 33vw"}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-black/45 px-4 py-2.5 text-[13px] font-semibold text-white backdrop-blur-md">
                  {s.label}
                </figcaption>
              </figure>
            ))}
            <div
              data-reveal
              data-reveal-group="az-case-2"
              className="flex flex-col justify-between gap-6 rounded-block border border-line bg-ink-2/60 p-7 sm:p-8 lg:col-span-4"
            >
              <div>
                <p className="t-label text-brand">Mục tiêu triển khai</p>
                <p className="mt-4 text-[clamp(1.2rem,1.7vw,1.45rem)] font-bold leading-snug" style={{ fontFamily: "var(--font-display)" }}>
                  {packagingCase.goal}
                </p>
              </div>
              <div className="flex flex-col items-start gap-5">
                <p className="text-xs leading-relaxed text-fg-dim">{packagingCase.disclaimer}</p>
                <ButtonLink href="#bang-gia-thiet-ke-bao-bi" variant="outline-ink" track="A–Z · Case bao bì → bảng giá">
                  Xem gói thiết kế bao bì
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </Container>

      {/* ============================== ĐO LƯỜNG ============================== */}
      <Container className="mt-24 sm:mt-32">
        <section id="do-luong" aria-labelledby="do-luong-title" className="scroll-mt-36">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel className="mb-5" data-reveal>
                Measurement & KPI
              </SectionLabel>
              <h2 id="do-luong-title" className="t-h2" data-reveal>
                {kpiIntro.title}
              </h2>
              <p className="t-lead mt-5" data-reveal>
                {kpiIntro.lead}
              </p>
              <div className="mt-8 rounded-card border border-brand/30 bg-brand/[0.06] p-5" data-reveal>
                <p className="flex items-center gap-2 font-semibold text-brand-light">
                  <ShieldCheck size={18} aria-hidden />
                  {kpiIntro.disclaimerTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{kpiIntro.disclaimer}</p>
              </div>
            </div>
            <ol className="flex flex-col gap-3 lg:col-span-7">
              {kpiLayers.map((k, i) => (
                <li
                  key={k.no}
                  data-reveal
                  data-reveal-group="az-kpi"
                  className="az-spot relative overflow-hidden rounded-card border border-line bg-ink-2/60 p-5 sm:p-6"
                  style={{ marginRight: `${i * 4}%` }}
                >
                  <span
                    className="absolute inset-y-0 left-0 origin-left bg-gradient-to-r from-brand/25 via-brand/10 to-transparent"
                    style={{ width: `${100 - i * 12}%` }}
                    data-line
                    aria-hidden
                  />
                  <div className="relative flex items-start gap-5">
                    <span className="az-serif w-8 shrink-0 text-[2rem] leading-none text-brand-light">{k.no}</span>
                    <div>
                      <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
                        {k.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-fg-muted">{k.metrics}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Container>

      {/* ============================== HỎI ĐỖ MI ============================== */}
      <Container className="mt-24 sm:mt-32">
        <section id="hoi-do-mi" aria-labelledby="hoi-do-mi-title" className="scroll-mt-36">
          <div className="max-w-3xl">
            <SectionLabel className="mb-5" data-reveal>
              ĐỖ MI · Chọn nhóm dịch vụ
            </SectionLabel>
            <h2 id="hoi-do-mi-title" className="t-h2" data-reveal>
              Chưa biết bắt đầu từ đâu? <span className="az-serif text-brand-light">Hỏi ĐỖ MI.</span>
            </h2>
            <p className="t-lead mt-5" data-reveal>
              Chọn mục tiêu ưu tiên — ĐỖ MI chỉ ra nhóm dịch vụ phù hợp và 3 gói để anh/chị so sánh trước buổi khảo sát.
            </p>
          </div>
          <div className="mt-12">
            <AzDomiGuide goals={domiGoals} groups={serviceGroups} />
          </div>
        </section>
      </Container>

      {/* ============================== ĐIỀU KHOẢN ============================== */}
      <Container className="mt-24 sm:mt-32">
        <section id="dieu-khoan" aria-labelledby="dieu-khoan-title" className="scroll-mt-36">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionLabel className="mb-5" data-reveal>
                Commercial terms
              </SectionLabel>
              <h2 id="dieu-khoan-title" className="t-h2" data-reveal>
                Nguyên tắc thương mại minh bạch
              </h2>
            </div>
            <p className="t-lead lg:col-span-5" data-reveal>
              Chung cho tất cả dịch vụ, trừ khi báo giá và hợp đồng dự án quy định khác.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {commercialTerms.map((t, i) => (
              <article
                key={t.no}
                data-reveal
                data-reveal-group="az-terms"
                className={cx(
                  "az-spot rounded-card border border-line bg-ink-2/60 p-6",
                  i === 0 && "lg:col-span-2",
                )}
              >
                <span className="az-serif text-[1.9rem] leading-none text-brand-light">{t.no}</span>
                <h3 className="mt-4 text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
                  {t.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 max-w-4xl">
            <h3 className="t-h3" data-reveal>
              Câu hỏi thường gặp
            </h3>
            <div className="mt-6">
              <FaqList faqs={fullServiceFaqs} />
            </div>
          </div>
        </section>
      </Container>

      {/* ============================== NHẬN TƯ VẤN ============================== */}
      <Container className="mt-24 sm:mt-32">
        <section id="lien-he" aria-labelledby="lien-he-title" className="scroll-mt-36">
          <div className="grain relative isolate overflow-hidden rounded-hero grad-fire px-6 py-12 sm:px-12 sm:py-16">
            <AzMotes count={16} seed={41} />
            <div className="relative z-10 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionLabel tone="light" className="mb-5">
                  Project intake · Bắt đầu dự án
                </SectionLabel>
                <h2 id="lien-he-title" className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight text-white" style={{ fontFamily: "var(--font-display)" }}>
                  {intake.title}
                </h2>
                <p className="mt-5 text-[16px] leading-relaxed text-white/85">{intake.lead}</p>
                <ol className="mt-8 flex flex-col gap-3">
                  {intake.items.map((it) => (
                    <li key={it.no} className="flex gap-4 rounded-2xl border border-white/15 bg-black/15 p-4 backdrop-blur-sm">
                      <span className="az-serif text-xl leading-none text-white/90">{it.no}</span>
                      <div>
                        <p className="font-semibold text-white">{it.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-white/75">{it.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 flex flex-col gap-2.5 text-sm text-white/90">
                  <a href={`tel:${site.contact.phoneIntl}`} className="inline-flex items-center gap-2.5 hover:text-white">
                    <Phone size={16} aria-hidden /> Hotline {site.contact.phoneDisplay}
                  </a>
                  <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2.5 hover:text-white">
                    <Mail size={16} aria-hidden /> {site.contact.email}
                  </a>
                  <p className="inline-flex items-center gap-2.5 text-white/70">
                    <BadgeCheck size={16} aria-hidden /> {site.legalName.toUpperCase()} · MST {site.legalId}
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <LeadForm defaultCategory="van-hanh-a-z" />
              </div>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
