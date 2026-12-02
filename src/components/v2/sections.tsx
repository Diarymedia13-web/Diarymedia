/**
 * Bộ thành phần dùng chung cho các trang sản phẩm mới (Marketing thuê ngoài,
 * AI Agent, ĐỖ MI, DIARY ONE, Hệ sinh thái). Toàn bộ là server component —
 * đo lường gắn qua thuộc tính data-* (xem ClickTracker).
 */

import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Info } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { costSeparation, type CompareRow, type PricingPackage } from "@/content/pricing";
import { featureStatusMeta, formatVnd, isVisible, SHOW_DRAFT, type FeatureStatus } from "@/content/status";
import type { Faq } from "@/content/faqs";
import { consultHref } from "@/content/leads";
import { ButtonLink, Container, SectionLabel, cx } from "@/components/ui";

/* ------------------------------------------------------------------ JSON-LD */

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/* ------------------------------------------------------------ Breadcrumb */

export function Breadcrumbs({ items }: { items: readonly { href: string; label: string }[] }) {
  const all = [{ href: "/", label: "Trang chủ" }, ...items];
  return (
    <>
      <nav aria-label="Đường dẫn" className="t-label flex flex-wrap items-center gap-1.5 text-white/70">
        {all.map((it, i) => (
          <span key={it.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={12} aria-hidden />}
            {i === all.length - 1 ? (
              <span aria-current="page" className="text-white">
                {it.label}
              </span>
            ) : (
              <Link href={it.href} className="hover:text-white">
                {it.label}
              </Link>
            )}
          </span>
        ))}
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.label,
            item: `${site.url}${it.href}`,
          })),
        }}
      />
    </>
  );
}

/* ------------------------------------------------------------- Badges */

export function StatusBadge({ status, className }: { status: FeatureStatus; className?: string }) {
  const meta = featureStatusMeta[status];
  return (
    <span
      title={meta.note}
      className={cx("inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold", meta.tone, className)}
    >
      {meta.label}
    </span>
  );
}

/** Nhãn "Cần xác nhận" — chỉ xuất hiện trên bản xem trước (NEXT_PUBLIC_SHOW_DRAFT=1). */
export function DraftBadge({ className }: { className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-full border border-amber-300/60 bg-amber-300/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200",
        className,
      )}
    >
      Cần xác nhận
    </span>
  );
}

/** Dải cảnh báo đầu trang trên bản xem trước — website thật không có. */
export function DraftBanner() {
  if (!SHOW_DRAFT) return null;
  return (
    <div className="mx-auto mt-4 max-w-[1240px] px-5 sm:px-8">
      <p className="flex items-start gap-2 rounded-xl border border-amber-300/50 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">
        <Info size={16} className="mt-0.5 shrink-0" aria-hidden />
        Bản xem trước nội bộ: các mục gắn nhãn “Cần xác nhận” chưa được công bố trên website thật cho tới khi sếp
        xác nhận trong <code className="font-mono text-xs">src/content/pricing.ts</code>.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------- Hero */

export function LandingHero({
  label,
  title,
  lead,
  breadcrumbs,
  image,
  imageAlt,
  aside,
  children,
  gradient = "grad-ember",
}: {
  label: string;
  title: ReactNode;
  lead: ReactNode;
  breadcrumbs: readonly { href: string; label: string }[];
  image?: string;
  imageAlt?: string;
  /** Nội dung cột phải thay cho ảnh (vd. sơ đồ). */
  aside?: ReactNode;
  children?: ReactNode;
  gradient?: "grad-fire" | "grad-ember" | "grad-copper" | "grad-dusk";
}) {
  return (
    <Container size="wide" className="pt-24 sm:pt-28">
      <div className={cx("grain relative isolate overflow-hidden rounded-hero", gradient)}>
        <div className="relative z-10 grid gap-10 px-6 pb-12 pt-10 sm:px-12 sm:pb-16 sm:pt-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs items={breadcrumbs} />
            <SectionLabel tone="light" className="mb-5 mt-8">
              {label}
            </SectionLabel>
            <h1
              className="text-[clamp(2.3rem,5.2vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {title}
            </h1>
            <div className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/85">{lead}</div>
            {children && <div className="mt-8">{children}</div>}
          </div>
          <div className="lg:col-span-5">
            {aside}
            {!aside && image && (
              <div className="relative aspect-[4/5] overflow-hidden rounded-block border border-white/15 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
                <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              </div>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}

/* ------------------------------------------------------------- Section */

export function Section({
  id,
  label,
  title,
  lead,
  children,
  className,
}: {
  id?: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Container className={cx("mt-24 scroll-mt-28 sm:mt-32", className)}>
      <section id={id} aria-labelledby={id ? `${id}-title` : undefined}>
        <div className="max-w-3xl">
          <SectionLabel className="mb-5" data-reveal>
            {label}
          </SectionLabel>
          <h2 id={id ? `${id}-title` : undefined} className="t-h2" data-reveal>
            {title}
          </h2>
          {lead && (
            <p className="t-lead mt-5" data-reveal>
              {lead}
            </p>
          )}
        </div>
        <div className="mt-12">{children}</div>
      </section>
    </Container>
  );
}

/* ------------------------------------------------------- Quy trình / luồng */

export function FlowSteps({
  steps,
  numbered = true,
  className,
}: {
  steps: readonly { title: string; body: string; en?: string }[];
  numbered?: boolean;
  className?: string;
}) {
  return (
    <ol className={cx("flow-steps grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]", className)}>
      {steps.map((s, i) => (
        <li
          key={s.title}
          data-reveal
          data-reveal-group="flow"
          className="flow-step relative rounded-card border border-line bg-ink-2/60 p-6"
          style={{ ["--i" as string]: i }}
        >
          {numbered && <span className="t-label text-brand">{String(i + 1).padStart(2, "0")}</span>}
          {s.en && <p className="t-label mt-1 text-fg-dim">{s.en}</p>}
          <h3 className="mt-3 text-lg font-bold leading-snug" style={{ fontFamily: "var(--font-display)" }}>
            {s.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------- Danh sách */

export function CheckList({ items, className, tone = "brand" }: { items: readonly string[]; className?: string; tone?: "brand" | "light" }) {
  return (
    <ul className={cx("flex flex-col gap-2.5", className)}>
      {items.map((it) => (
        <li key={it} className={cx("flex items-start gap-2.5 text-[15px]", tone === "light" ? "text-white/85" : "text-fg-muted")}>
          <Check size={16} strokeWidth={2.6} className={cx("mt-1 shrink-0", tone === "light" ? "text-white" : "text-brand")} aria-hidden />
          {it}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------- Bảng giá */

function PriceTag({ pkg }: { pkg: PricingPackage }) {
  const show = pkg.price !== null && isVisible(pkg.priceStatus);
  if (!show) {
    return (
      <p className="text-2xl font-extrabold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
        Báo giá theo phạm vi
      </p>
    );
  }
  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-2">
        {pkg.prefix && <span className="text-sm font-semibold text-fg-muted">{pkg.prefix}</span>}
        <span className="text-[clamp(2rem,3.4vw,2.6rem)] font-extrabold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
          {formatVnd(pkg.price as number)}
        </span>
        {pkg.unit && <span className="text-sm text-fg-muted">{pkg.unit}</span>}
      </p>
      {pkg.priceStatus === "draft" && <DraftBadge className="mt-2" />}
    </div>
  );
}

export function PricingCards({ packages, category }: { packages: readonly PricingPackage[]; category: string }) {
  return (
    <div
      className="grid gap-5 lg:grid-cols-3"
      data-track-view="pricing_view"
      data-track-line={packages[0]?.line}
    >
      {packages.map((pkg) => {
        const features = pkg.features.filter((f) => isVisible(f.status));
        return (
          <article
            key={pkg.id}
            id={pkg.id}
            className={cx(
              "relative flex scroll-mt-28 flex-col rounded-block border p-7 sm:p-8",
              pkg.featured ? "border-brand/60 bg-surface shadow-[0_30px_70px_-40px_rgba(243,154,98,0.55)]" : "border-line bg-ink-2/60",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="t-label text-brand">
                  Gói {pkg.no} · {pkg.code}
                </p>
                <h3 className="t-h3 mt-2">{pkg.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-light">{pkg.tagline}</p>
              </div>
              {pkg.featured && pkg.featuredLabel && (
                <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-brand-ink">{pkg.featuredLabel}</span>
              )}
            </div>
            <div className="mt-6">
              <PriceTag pkg={pkg} />
            </div>
            {pkg.audience && <p className="mt-5 text-[15px] leading-relaxed text-fg-muted">{pkg.audience}</p>}
            <div className="mt-6 flex-1 border-t border-line pt-6">
              {features.length > 0 ? (
                <ul className="flex flex-col gap-2.5">
                  {features.map((f) => (
                    <li key={f.text} className="flex items-start gap-2.5 text-sm text-fg-muted">
                      <Check size={15} strokeWidth={2.6} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                      <span>
                        {f.text}
                        {f.status === "draft" && <DraftBadge className="ml-2 align-middle" />}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-fg-dim">Quyền lợi chi tiết được gửi kèm báo giá sau buổi khảo sát nhu cầu.</p>
              )}
              {pkg.scopeNote && (
                <p className="mt-5 rounded-xl border border-line bg-ink/50 p-3 text-xs leading-relaxed text-fg-dim">
                  <span className="font-semibold text-fg-muted">Lưu ý phạm vi: </span>
                  {pkg.scopeNote}
                </p>
              )}
            </div>
            <div className="mt-8">
              <ButtonLink
                href={consultHref(category, pkg.id)}
                variant={pkg.featured ? "solid" : "outline-ink"}
                className="w-full justify-between"
                track={`Chọn gói ${pkg.name}`}
                trackPackage={pkg.id}
              >
                {pkg.cta}
              </ButtonLink>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/** Bảng so sánh quyền lợi — gom mọi quyền lợi của các gói thành hàng. */
export function PackageComparison({ packages }: { packages: readonly PricingPackage[] }) {
  const rows: string[] = [];
  for (const p of packages) for (const f of p.features) if (isVisible(f.status) && !rows.includes(f.text)) rows.push(f.text);
  if (rows.length === 0) return null;
  return (
    <div className="overflow-x-auto rounded-block border border-line">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">So sánh quyền lợi giữa các gói</caption>
        <thead>
          <tr className="bg-surface/70">
            <th scope="col" className="p-4 font-semibold text-fg-muted">
              Quyền lợi
            </th>
            {packages.map((p) => (
              <th key={p.id} scope="col" className="p-4 font-bold">
                Gói {p.no} · {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row} className="border-t border-line">
              <th scope="row" className="p-4 font-normal text-fg-muted">
                {row}
              </th>
              {packages.map((p) => {
                const has = p.features.some((f) => f.text === row && isVisible(f.status));
                return (
                  <td key={p.id} className="p-4">
                    {has ? (
                      <Check size={17} strokeWidth={2.6} className="text-brand" aria-label="Có" />
                    ) : (
                      <span className="text-fg-dim" aria-label="Không có trong gói">
                        —
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Bảng so sánh theo tiêu chí — đọc từ `marketingCompare` / `aiAgentCompare`. */
export function CompareTable({ packages, rows }: { packages: readonly PricingPackage[]; rows: readonly CompareRow[] }) {
  return (
    <div className="overflow-x-auto rounded-block border border-line">
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <caption className="sr-only">So sánh quyền lợi giữa các gói</caption>
        <thead>
          <tr className="bg-surface/70">
            <th scope="col" className="w-[22%] p-4 font-semibold text-fg-muted">
              Tiêu chí
            </th>
            {packages.map((p) => (
              <th key={p.id} scope="col" className={cx("p-4", p.featured && "text-brand-light")}>
                <span className="block font-bold">Gói {p.no} · {p.name}</span>
                {p.price !== null && isVisible(p.priceStatus) && (
                  <span className="mt-0.5 block text-xs font-medium text-fg-dim">
                    {formatVnd(p.price)}
                    {p.unit}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-line align-top">
              <th scope="row" className="p-4 font-semibold">
                {r.label}
              </th>
              {r.values.map((v, i) => (
                <td key={i} className={cx("p-4", v === "—" ? "text-fg-dim" : "text-fg-muted", packages[i]?.featured && "bg-brand/[0.04]")}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CostSeparation() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {costSeparation.map((c) => (
        <div key={c.title} className="rounded-card border border-line bg-ink-2/50 p-5">
          <p className="font-semibold">{c.title}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{c.body}</p>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------- FAQ */

export function FaqList({ faqs }: { faqs: readonly Faq[] }) {
  return (
    <>
      <div className="divide-y divide-line overflow-hidden rounded-block border border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group bg-ink-2/40 open:bg-surface/50">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-[17px] font-semibold">
              {f.q}
              <span className="text-brand transition-transform duration-300 group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="px-6 pb-6 text-[15px] leading-relaxed text-fg-muted">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}

/* ------------------------------------------------------- CTA cuối trang */

export function DualCta({
  title,
  lead,
  primary,
  secondary,
}: {
  title: ReactNode;
  lead: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
}) {
  return (
    <Container className="mt-24 sm:mt-32">
      <div className="grain relative isolate overflow-hidden rounded-hero grad-ember px-7 py-16 sm:px-14 sm:py-20">
        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2
            className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight text-white lg:col-span-7"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title}
          </h2>
          <div className="flex flex-col items-start gap-6 lg:col-span-5">
            <p className="text-[17px] leading-relaxed text-white/85">{lead}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={primary.href} variant="primary" track={primary.label}>
                {primary.label}
              </ButtonLink>
              <ButtonLink href={secondary.href} variant="outline" track={secondary.label}>
                {secondary.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
