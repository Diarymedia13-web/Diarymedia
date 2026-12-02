"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Clapperboard, Cpu, Megaphone, Package, Workflow } from "lucide-react";
import type { ServiceGroup } from "@/content/full-service";
import { consultHref } from "@/content/leads";
import { formatMillions as millions } from "@/content/status";
import { ButtonLink, cx } from "@/components/ui";

const icons = {
  az: Workflow,
  packaging: Package,
  production: Clapperboard,
  social: Megaphone,
  digital: Cpu,
} as const;


/**
 * Bảng giá 5 nhóm dịch vụ dạng tab.
 *  - Mọi tab đều nằm sẵn trong HTML (Google đọc được), tab không chọn bị `hidden`.
 *  - Neo URL #bang-gia-<slug> (thẻ ở khối "5 nhóm dịch vụ" dẫn tới) mở đúng tab.
 *  - Bàn phím: ← → / Home / End chuyển tab.
 */
export default function AzPricing({ groups, note }: { groups: readonly ServiceGroup[]; note: string }) {
  const [active, setActive] = useState(groups[0].slug);
  const [col, setCol] = useState<Record<string, number>>({});
  const tablist = useRef<HTMLDivElement>(null);

  const openFromHash = useCallback((hash: string = window.location.hash) => {
    const m = /^#bang-gia-(.+)$/.exec(hash);
    if (!m) return;
    const g = groups.find((x) => x.slug === decodeURIComponent(m[1]));
    if (!g) return;
    setActive(g.slug);
    const tab = document.getElementById(`bang-gia-${g.slug}`);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => tab?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start", inline: "nearest" }));
  }, [groups]);

  useEffect(() => {
    openFromHash();
    const onHash = () => openFromHash();
    // Link của Next.js đổi neo bằng history.pushState — KHÔNG phát sự kiện
    // hashchange — nên bắt thêm cú bấm vào mọi liên kết trỏ tới #bang-gia-*.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href*="#bang-gia-"]');
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname) return;
      window.setTimeout(() => openFromHash(url.hash), 0);
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [openFromHash]);

  const select = (slug: string, focus = false) => {
    setActive(slug);
    if (focus) document.getElementById(`bang-gia-${slug}`)?.focus();
    // Cập nhật neo URL để chia sẻ đúng tab, không nhảy trang.
    history.replaceState(null, "", `#bang-gia-${slug}`);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = groups.length - 1;
    const to = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (to < 0) return;
    e.preventDefault();
    select(groups[to].slug, true);
  };

  return (
    <div>
      <div ref={tablist} role="tablist" aria-label="Năm nhóm dịch vụ" className="az-tabs">
        {groups.map((g, i) => {
          const Icon = icons[g.line as keyof typeof icons] ?? Workflow;
          const selected = g.slug === active;
          return (
            <button
              key={g.slug}
              id={`bang-gia-${g.slug}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${g.slug}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(g.slug)}
              onKeyDown={(e) => onKey(e, i)}
              className="az-tab"
            >
              <Icon size={16} strokeWidth={2.2} aria-hidden />
              <span className="font-mono text-[11px] opacity-70">{g.no}</span>
              {g.name}
            </button>
          );
        })}
      </div>

      {groups.map((g) => {
        const selected = g.slug === active;
        const colIdx = col[g.slug] ?? 1;
        return (
          <div
            key={g.slug}
            id={`panel-${g.slug}`}
            role="tabpanel"
            aria-labelledby={`bang-gia-${g.slug}`}
            hidden={!selected}
            tabIndex={0}
            className={cx("mt-10 focus-visible:outline-offset-8", selected && "az-panel-in")}
          >
            {/* Đầu tab */}
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="t-label text-brand">
                  {g.no} / {g.en}
                </p>
                <h3 className="t-h2 mt-3">{g.title}</h3>
              </div>
              <p className="t-lead lg:col-span-5">{g.lead}</p>
            </div>

            {/* Ba gói */}
            <div className={cx("mt-10 grid gap-5", g.enterprise ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3")}>
              {g.packages.map((p) => (
                <article
                  key={p.id}
                  id={p.id}
                  className={cx(
                    "az-spot flex scroll-mt-32 flex-col rounded-block border p-6 sm:p-7",
                    p.featured ? "az-glow-border border-transparent bg-surface shadow-[0_30px_70px_-40px_rgba(243,154,98,0.6)]" : "border-line bg-ink-2/70",
                  )}
                >
                  <p className="t-label text-brand">
                    Gói {p.no} · {p.code}
                  </p>
                  <h4 className="mt-3 text-[1.6rem] font-extrabold leading-tight tracking-[-0.02em]" style={{ fontFamily: "var(--font-display)" }}>
                    {p.name}
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-brand-light">{p.tagline}</p>
                  {p.price !== null && (
                    <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                      <span className="text-[clamp(2.4rem,3.6vw,3rem)] font-extrabold leading-none tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                        {millions(p.price)}
                      </span>
                      <span className="text-base font-bold">triệu</span>
                      <span className="text-sm text-fg-muted">{p.unit}</span>
                    </p>
                  )}
                  <ul className="mt-6 flex flex-1 flex-col gap-2.5 border-t border-line pt-6">
                    {p.features.map((f) => (
                      <li key={f.text} className="flex items-start gap-2.5 text-sm text-fg-muted">
                        <Check size={15} strokeWidth={2.6} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                        {f.text}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <ButtonLink
                      href={consultHref(g.category, p.id)}
                      variant={p.featured ? "solid" : "outline-ink"}
                      className="w-full justify-between"
                      track={`A–Z · ${p.cta}`}
                      trackPackage={p.id}
                    >
                      {p.cta}
                    </ButtonLink>
                  </div>
                </article>
              ))}

              {g.enterprise && (
                <article className="grain relative isolate flex flex-col overflow-hidden rounded-block grad-fire p-6 text-white sm:p-7">
                  <p className="t-label text-white/75">Enterprise</p>
                  <h4 className="mt-3 text-[1.45rem] font-extrabold leading-tight tracking-[-0.02em]" style={{ fontFamily: "var(--font-display)" }}>
                    {g.enterprise.title}
                  </h4>
                  <p className="mt-6 text-[clamp(1.6rem,2.4vw,2rem)] font-extrabold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                    Theo phạm vi
                  </p>
                  <p className="mt-5 flex-1 text-sm leading-relaxed text-white/85">{g.enterprise.body}</p>
                  <div className="mt-7">
                    <ButtonLink href={consultHref(g.category)} variant="primary" className="w-full justify-between" track={`A–Z · Enterprise ${g.name}`}>
                      Đặt lịch khảo sát
                    </ButtonLink>
                  </div>
                </article>
              )}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-fg-dim">{note}</p>

            {/* Ma trận chi tiết */}
            <div className="mt-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h4 className="t-h3">{g.matrixTitle}</h4>
                  <p className="mt-2 max-w-2xl text-sm text-fg-muted">{g.matrixLead}</p>
                </div>
                {/* Điện thoại: chọn một gói để xem cột của gói đó */}
                <div className="flex gap-1 rounded-full border border-line bg-ink-2/70 p-1 md:hidden" role="group" aria-label="Chọn gói để xem">
                  {g.packages.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={colIdx === i}
                      onClick={() => setCol((s) => ({ ...s, [g.slug]: i }))}
                      className={cx(
                        "min-h-11 rounded-full px-3.5 text-xs font-semibold transition-colors",
                        colIdx === i ? "bg-brand text-brand-ink" : "text-fg-muted",
                      )}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Máy tính: bảng đầy đủ */}
              <div className="mt-6 hidden overflow-hidden rounded-block border border-line md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">
                    {g.matrixTitle} — nhóm {g.name}
                  </caption>
                  <thead>
                    <tr className="bg-surface/70">
                      <th scope="col" className="w-[26%] p-4 font-semibold text-fg-muted">
                        Hạng mục
                      </th>
                      {g.packages.map((p) => (
                        <th key={p.id} scope="col" className={cx("p-4", p.featured && "text-brand-light")}>
                          <span className="block font-bold">
                            {p.price !== null ? `${millions(p.price)} triệu` : p.name}
                          </span>
                          <span className="mt-0.5 block text-xs font-medium text-fg-dim">
                            Gói {p.no} · {p.name}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {g.matrix.map((r) => (
                      <tr key={r.label} className="border-t border-line align-top transition-colors hover:bg-surface/40">
                        <th scope="row" className="p-4 font-semibold">
                          {r.label}
                        </th>
                        {r.values.map((v, i) => (
                          <td
                            key={i}
                            className={cx("p-4", v === "Không gồm" ? "text-fg-dim" : "text-fg-muted", g.packages[i]?.featured && "bg-brand/[0.05]")}
                          >
                            {v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Điện thoại: danh sách theo gói đang chọn */}
              <dl className="mt-5 divide-y divide-line overflow-hidden rounded-block border border-line bg-ink-2/50 md:hidden">
                {g.matrix.map((r) => (
                  <div key={r.label} className="flex items-start justify-between gap-4 px-4 py-3.5">
                    <dt className="text-[13px] font-semibold">{r.label}</dt>
                    <dd className={cx("text-right text-[13px]", r.values[colIdx] === "Không gồm" ? "text-fg-dim" : "text-fg-muted")}>
                      {r.values[colIdx]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Ghi chú phạm vi */}
            {g.notes.length > 0 && (
              <div className={cx("mt-10 grid gap-4", g.notes.length >= 3 ? "lg:grid-cols-3" : "md:grid-cols-2")}>
                {g.notes.map((n) => (
                  <div key={n.title} className="rounded-card border border-line bg-ink-2/50 p-5 sm:p-6">
                    <p className="t-label text-brand">{n.title}</p>
                    {n.body && <p className="mt-3 text-sm leading-relaxed text-fg-muted">{n.body}</p>}
                    {n.columns && (
                      <div className="mt-3 grid gap-4 sm:grid-cols-2">
                        {n.columns.map((colm) => (
                          <div key={colm.title}>
                            <p className="text-sm font-semibold">{colm.title}</p>
                            <ul className="mt-2 flex flex-col gap-1.5">
                              {colm.items.map((it) => (
                                <li key={it} className="flex gap-2 text-[13px] leading-relaxed text-fg-muted">
                                  <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" aria-hidden />
                                  {it}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
