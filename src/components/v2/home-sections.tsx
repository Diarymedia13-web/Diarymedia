/**
 * Các khối mới của trang chủ (định vị 11/2026). Mỗi khối chỉ là lời giới thiệu
 * ngắn + đường dẫn sang landing page tương ứng — không lặp lại toàn bộ nội dung.
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pillars } from "@/content/ecosystem";
import { diaryOneModules, doMi, productJourney } from "@/content/ai";
import { marketingSpecialties } from "@/content/marketing";
import { aiAgentPackages, confirmedFromPrice, marketingPackages, type PricingPackage } from "@/content/pricing";
import { fullService, serviceGroups } from "@/content/full-service";
import { azSerif } from "@/lib/fonts-az";
import AzMotes from "@/components/az/az-motes";
import { consultHref } from "@/content/leads";
import { formatMillions, formatVnd, isVisible } from "@/content/status";
import { ButtonLink, Container, SectionHead, SectionLabel, cx } from "@/components/ui";
import { EcosystemMap, HumanAiModel } from "./diagrams";
import { StatusBadge } from "./sections";
import LeadForm from "./lead-form";

/* 02 — Creative · Technology · Business */
export function HomePillars() {
  return (
    <Container className="mt-16 sm:mt-24">
      <SectionHead
        label="Creative · Technology · Business"
        title={
          <>
            Không chỉ xây dựng hình ảnh.
            <br />
            Xây năng lực tăng trưởng.
          </>
        }
        lead="Diary Media kết hợp năng lực sản xuất sáng tạo, công nghệ AI và vận hành kinh doanh — từ chiến lược truyền thông đến hệ thống vận hành doanh nghiệp."
        group="pillars"
      />
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {pillars.map((p, i) => (
          <article
            key={p.key}
            data-reveal
            data-reveal-group="pillars-cards"
            className={cx(
              "grain relative isolate overflow-hidden rounded-block p-7 sm:p-8",
              i === 0 ? "grad-copper text-white" : i === 1 ? "grad-dusk text-white" : "border border-line bg-ink-2/60",
            )}
          >
            <p className={cx("t-label", i < 2 ? "text-white/75" : "text-brand")}>{p.en}</p>
            <h3 className="t-display mt-3">{p.title}</h3>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {p.items.map((it) => (
                <li
                  key={it}
                  className={cx("rounded-full border px-3 py-1 text-[13px]", i < 2 ? "border-white/25 bg-white/10 text-white" : "border-line text-fg-muted")}
                >
                  {it}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Container>
  );
}

/* 02b — Vận hành truyền thông A–Z (Full-Service Brand Operations) */
export function HomeFullService() {
  const prices = (g: (typeof serviceGroups)[number]) => g.packages.map((p) => p.price ?? 0).filter(Boolean);
  const az = serviceGroups[0];
  return (
    <Container className={cx("mt-24 sm:mt-32", azSerif.variable)}>
      <div className="grain relative isolate overflow-hidden rounded-hero border border-brand/25 bg-[radial-gradient(120%_90%_at_85%_10%,rgba(243,154,98,0.22),transparent_60%),linear-gradient(150deg,#3a1710_0%,#1f0e0a_60%,#160b08_100%)]">
        <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
          <div className="p-7 sm:p-12 lg:col-span-7 lg:pr-0">
            <p className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold text-brand-ink">Mới</span>
              <span className="t-label text-brand">{fullService.en}</span>
            </p>
            <h2 className="mt-5 font-extrabold leading-[1.02] tracking-[-0.035em]" style={{ fontFamily: "var(--font-display)" }}>
              <span className="block text-[clamp(2rem,4vw,3.3rem)]">Vận hành truyền thông</span>
              <span className="az-serif text-gradient-brand block pr-2 text-[clamp(3.6rem,8vw,6.6rem)] leading-[0.95]">A–Z</span>
            </h2>
            <p className="t-lead mt-5 max-w-xl">
              {fullService.promise} Chiến lược thương hiệu, bao bì, sản xuất hình ảnh, Fanpage, chuyển đổi số và AI trong một hệ thống — gói trọn{" "}
              {az.unitNote.split(" / ")[0]} chỉ từ {formatMillions(Math.min(...prices(az)))} triệu.
            </p>
            <ul className="mt-7 grid gap-2 sm:grid-cols-2">
              {serviceGroups.map((g) => {
                const ps = prices(g);
                return (
                  <li key={g.slug}>
                    <Link
                      href={`${fullService.path}#bang-gia-${g.slug}`}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-ink/40 px-4 py-3 text-sm transition-colors hover:border-brand/50"
                    >
                      <span>
                        <span className="mr-2 font-mono text-[11px] text-brand">{g.no}</span>
                        <span className="font-semibold">{g.name}</span>
                      </span>
                      <span className="shrink-0 text-xs text-fg-muted group-hover:text-brand-light">
                        {formatMillions(Math.min(...ps))}–{formatMillions(Math.max(...ps))} tr
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={fullService.path} variant="solid" track="Home · Khám phá Vận hành A–Z">
                Khám phá Vận hành A–Z
              </ButtonLink>
              <ButtonLink href={`${fullService.path}#bang-gia`} variant="outline-ink" track="Home · Bảng giá Vận hành A–Z">
                Xem bảng giá 5 nhóm
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] px-6 pb-0 lg:col-span-5 lg:max-w-none lg:px-0 lg:pr-8" aria-hidden>
            <div className="relative aspect-[4/4.4] w-full">
              <span className="absolute left-1/2 top-[4%] -translate-x-1/2 az-serif text-[clamp(6rem,14vw,11rem)] leading-none text-brand/15">A–Z</span>
              <div className="az-arch" style={{ bottom: 0, height: "72%", width: "70%" }} />
              <span className="az-gem" style={{ left: "calc(50% - 9px)", top: "calc(28% - 9px)" }} />
              <Image
                src="/images/van-hanh-a-z/domi-hero.webp"
                alt="ĐỖ MI — nhân sự AI của Diary Media"
                width={1014}
                height={988}
                sizes="(max-width: 1024px) 90vw, 440px"
                className="absolute bottom-0 left-1/2 w-[96%] max-w-none -translate-x-1/2 [mask-image:linear-gradient(to_bottom,#000_84%,transparent)]"
              />
              <AzMotes count={14} seed={9} />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

/* 03 — Phòng Marketing thuê ngoài */
export function HomeMarketing() {
  const from = confirmedFromPrice("marketing");
  return (
    <Container className="mt-24 sm:mt-32">
      <div className="grid overflow-hidden rounded-hero border border-line bg-ink-2/60 lg:grid-cols-12">
        <div className="relative min-h-[320px] lg:col-span-5">
          <Image src="/images/team-01.webp" alt="Đội ngũ Diary Media" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
          {from && (
            <p className="absolute bottom-5 left-5 rounded-full bg-brand px-5 py-2.5 text-brand-ink shadow-lg">
              <span className="text-xs font-semibold">Chỉ từ </span>
              <span className="text-xl font-extrabold" style={{ fontFamily: "var(--font-display)" }}>
                {formatVnd(from)}
              </span>
              <span className="text-xs font-semibold">/tháng</span>
            </p>
          )}
        </div>
        <div className="p-7 sm:p-12 lg:col-span-7">
          <SectionLabel className="mb-4">Sản phẩm 01 · Phòng Marketing thuê ngoài</SectionLabel>
          <h2 className="t-h2">
            Cả phòng Marketing.
            <br />
            <span className="text-gradient-brand">Không cần tuyển cả phòng.</span>
          </h2>
          <p className="t-lead mt-5">
            Đủ chiến lược. Đủ người làm. Đủ đo lường. Đội ngũ Marketing thật, đa chuyên môn, làm việc qua một đầu mối phụ trách — có lịch triển khai và báo cáo nghiệm thu rõ ràng.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {marketingSpecialties.map((s) => (
              <li key={s.no} className="rounded-full border border-line px-3 py-1 text-[13px] text-fg-muted">
                {s.title}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/marketing-thue-ngoai/" variant="solid" track="Home · Phòng Marketing thuê ngoài">
              Thuê phòng Marketing
            </ButtonLink>
            <ButtonLink href="/marketing-thue-ngoai/bang-gia/" variant="outline-ink" track="Home · Bảng giá Marketing">
              Xem bảng giá
            </ButtonLink>
          </div>
        </div>
      </div>
    </Container>
  );
}

/* 04 — ĐỖ MI */
export function HomeDoMi() {
  return (
    <Container className="mt-24 sm:mt-32">
      <div className="grid items-center gap-10 overflow-hidden rounded-hero bg-[#efe6d8] text-[#2a1710] lg:grid-cols-12">
        <div className="px-7 py-10 sm:px-12 lg:col-span-6">
          <p className="t-label text-[#9a4a26]">Nhân sự AI · Ra mắt</p>
          <h2 className="mt-4 text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]" style={{ fontFamily: "var(--font-display)" }}>
            ĐỖ MI
          </h2>
          <p className="mt-2 text-lg font-bold text-[#9a4a26]">AI Agent — Digital Employee</p>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-[#2a1710]/80">{doMi.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/do-mi/"
              data-track="cta_click"
              data-track-label="Home · Gặp ĐỖ MI"
              className="inline-flex items-center gap-2 rounded-full bg-[#2a1710] px-6 py-3 text-sm font-semibold text-[#f5e9dc] hover:bg-[#4a2a1a]"
            >
              Gặp ĐỖ MI <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Link
              href="/ai-agent/demo/"
              data-track="demo_request"
              data-track-label="Home · Demo ĐỖ MI"
              className="inline-flex items-center rounded-full border border-[#2a1710]/30 px-6 py-3 text-sm font-semibold hover:border-[#2a1710]"
            >
              Xem demo
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 p-2 lg:col-span-6">
          {[doMi.images.portrait, doMi.images.glasses, doMi.images.profile, doMi.images.full].map((img) => (
            <div key={img.src} className="relative aspect-square overflow-hidden rounded-card">
              <Image src={img.src} alt={img.alt} fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}

/* 05 + 06 — AI Agent & mô hình người × AI */
export function HomeAiAgent() {
  return (
    <Container className="mt-24 sm:mt-32">
      <SectionHead
        label="Sản phẩm 02 · AI Agent cho doanh nghiệp"
        title={
          <>
            AI không thay thế đội ngũ.
            <br />
            AI giúp đội ngũ làm được nhiều hơn.
          </>
        }
        lead="Diary Media xây nhân sự AI nhận nhiệm vụ, hiểu bối cảnh, dùng công cụ được cấp quyền và báo cáo lại. Con người dẫn dắt. AI tăng tốc. Hệ thống kiểm soát."
        cta={
          <ButtonLink href="/ai-agent/" variant="solid" track="Home · AI Agent">
            Xây dựng nhân sự AI
          </ButtonLink>
        }
        group="ai"
      />
      <div className="mt-12">
        <HumanAiModel />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {productJourney.map((j) => (
          <Link key={j.title} href={j.href} className="group rounded-card border border-line bg-ink-2/50 p-5 transition-colors hover:border-brand/50">
            <p className="t-label text-brand">{j.level}</p>
            <p className="mt-2 font-bold" style={{ fontFamily: "var(--font-display)" }}>
              {j.title}
            </p>
            <p className="mt-1 text-sm text-fg-muted">{j.who}</p>
          </Link>
        ))}
      </div>
    </Container>
  );
}

/* 07 — DIARY ONE */
export function HomeDiaryOne() {
  const live = diaryOneModules.filter((m) => m.status === "live").slice(0, 6);
  return (
    <Container className="mt-24 sm:mt-32">
      <div className="grain relative isolate overflow-hidden rounded-hero grad-fire p-7 text-white sm:p-12">
        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionLabel tone="light" className="mb-4">
              DIARY ONE · Hệ điều hành doanh nghiệp
            </SectionLabel>
            <h2 className="t-h2">Một hệ thống. Kết nối toàn bộ vận hành.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/85">
              Nền tảng Diary Media phát triển và đang dùng để vận hành chính mình: khách hàng, hộp thư, công việc, duyệt việc, AI và số liệu quảng cáo ở cùng một nơi.
            </p>
            <div className="mt-7">
              <ButtonLink href="/diary-one/" variant="primary" track="Home · DIARY ONE">
                Tìm hiểu DIARY ONE
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-6">
            {live.map((m) => (
              <li key={m.name} className="flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-black/20 px-4 py-3 backdrop-blur">
                <span className="text-sm font-semibold">{m.name}</span>
                <StatusBadge status={m.status} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}

/* 08 — Hệ sinh thái */
export function HomeEcosystem() {
  return (
    <Container className="mt-24 sm:mt-32">
      <SectionHead
        label="Hệ sinh thái DIARY MEDIA"
        title={
          <>
            Một hệ sinh thái.
            <br />
            Từ thương hiệu tới tăng trưởng.
          </>
        }
        cta={
          <ButtonLink href="/he-sinh-thai/" variant="outline-ink" track="Home · Hệ sinh thái">
            Khám phá hệ sinh thái
          </ButtonLink>
        }
        group="eco"
      />
      <div className="mt-12">
        <EcosystemMap />
      </div>
    </Container>
  );
}

/* 10 — Tổng quan bảng giá */
function PriceLine({ pkg }: { pkg: PricingPackage }) {
  const show = pkg.price !== null && isVisible(pkg.priceStatus);
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-0">
      <span className="text-[15px]">
        Gói {pkg.no} · {pkg.name}
      </span>
      <span className="text-right font-bold">
        {show ? `${pkg.prefix ? `${pkg.prefix} ` : ""}${formatVnd(pkg.price as number)}${pkg.unit}` : "Theo phạm vi"}
        {show && pkg.priceStatus === "draft" && <span className="ml-2 text-[10px] font-semibold uppercase text-amber-200">cần xác nhận</span>}
      </span>
    </li>
  );
}

export function HomePricing() {
  const lines = [
    { title: "Phòng Marketing thuê ngoài", packages: marketingPackages, href: "/marketing-thue-ngoai/bang-gia/", line: "marketing" },
    { title: "AI Agent", packages: aiAgentPackages, href: "/ai-agent/bang-gia/", line: "ai-agent" },
  ];
  return (
    <Container className="mt-24 sm:mt-32">
      <SectionHead label="Tổng quan bảng giá" title="Hai dòng sản phẩm, một cách tính minh bạch" lead="Phí dịch vụ tách bạch với ngân sách quảng cáo, sản xuất thực tế và thuế VAT." group="price" />
      <div className="mt-12 grid gap-5 lg:grid-cols-2" data-track-view="pricing_view" data-track-line="home">
        {lines.map((l) => (
          <div key={l.title} className="rounded-block border border-line bg-ink-2/60 p-7">
            <h3 className="t-h3">{l.title}</h3>
            <ul className="mt-5">
              {l.packages.map((p) => (
                <PriceLine key={p.id} pkg={p} />
              ))}
            </ul>
            <div className="mt-6">
              <ButtonLink href={l.href} variant="ghost" track={`Home · Bảng giá ${l.title}`}>
                Xem chi tiết
              </ButtonLink>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

/* 12 — Đăng ký tư vấn */
export function HomeLead() {
  return (
    <Container className="mt-24 sm:mt-32">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel className="mb-5">Đăng ký tư vấn</SectionLabel>
          <h2 className="t-h2">Bắt đầu từ bài toán của bạn</h2>
          <p className="t-lead mt-5">Thuê phòng Marketing, xây nhân sự AI hay sản xuất một chiến dịch — gửi thông tin, chúng tôi liên hệ trong ngày làm việc.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={consultHref("marketing-thue-ngoai")} variant="solid" track="Home lead · Thuê phòng Marketing">
              Thuê phòng Marketing
            </ButtonLink>
            <ButtonLink href={consultHref("ai-agent")} variant="outline-ink" track="Home lead · Xây nhân sự AI">
              Xây dựng nhân sự AI
            </ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-7">
          <LeadForm />
        </div>
      </div>
    </Container>
  );
}
