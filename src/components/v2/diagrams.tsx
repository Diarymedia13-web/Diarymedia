/**
 * Sơ đồ trực quan (server component, CSS thuần, chuyển động nhẹ ở globals.css
 * — tự tắt khi người dùng bật "giảm chuyển động").
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ecosystemGroups } from "@/content/ecosystem";
import { aiRole, humanRole } from "@/content/marketing";
import { cx } from "@/components/ui";

/* ------------------------------------------------- Hệ sinh thái (hub) */

export function EcosystemMap() {
  return (
    <div className="eco-map relative">
      {/* Desktop: 5 vệ tinh quanh tâm. Di động: lưới dọc. */}
      <div className="relative mx-auto hidden aspect-square max-w-[760px] lg:block" aria-hidden>
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
          <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeDasharray="0.6 1.4" className="text-brand" />
          {ecosystemGroups.map((_, i) => {
            const a = (-90 + i * 72) * (Math.PI / 180);
            return (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={50 + 34 * Math.cos(a)}
                y2={50 + 34 * Math.sin(a)}
                stroke="currentColor"
                strokeOpacity="0.35"
                strokeWidth="0.25"
                className="eco-line text-brand"
              />
            );
          })}
        </svg>
      </div>
      <div className="lg:absolute lg:inset-0 lg:mx-auto lg:max-w-[760px]">
        <div className="mb-5 flex justify-center lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:-translate-x-1/2 lg:-translate-y-1/2">
          <div className="pulse-ring flex size-36 flex-col items-center justify-center rounded-full border border-brand/60 bg-surface text-center shadow-[0_0_60px_-10px_rgba(243,154,98,0.6)] sm:size-40">
            <Image src="/images/brand/diary-mark.png" alt="" width={44} height={44} className="h-10 w-auto" />
            <p className="mt-2 text-sm font-extrabold tracking-wide" style={{ fontFamily: "var(--font-display)" }}>
              DIARY MEDIA
            </p>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:contents">
          {ecosystemGroups.map((g, i) => {
            const a = (-90 + i * 72) * (Math.PI / 180);
            const left = 50 + 34 * Math.cos(a);
            const top = 50 + 34 * Math.sin(a);
            return (
              <li
                key={g.name}
                className="eco-node lg:absolute lg:w-[210px] lg:-translate-x-1/2 lg:-translate-y-1/2"
                style={{ ["--x" as string]: `${left}%`, ["--y" as string]: `${top}%` }}
              >
                <Link
                  href={g.href}
                  className="group block rounded-card border border-line bg-ink-2/90 p-4 backdrop-blur-md transition-colors hover:border-brand/60"
                >
                  <p className="text-[13px] font-extrabold tracking-wide text-brand-light" style={{ fontFamily: "var(--font-display)" }}>
                    {g.name}
                  </p>
                  <p className="mt-1 text-xs text-fg-muted">{g.tagline}</p>
                  <p className="mt-2 line-clamp-2 text-[11px] text-fg-dim">{g.items.join(" · ")}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* -------------------------------------- Con người × AI × Hệ thống */

export function HumanAiModel() {
  const cols = [
    { label: "Con người dẫn dắt", title: "Nhân sự thật", items: humanRole, tone: "grad-copper text-white" },
    { label: "AI tăng tốc", title: "Nhân sự AI", items: aiRole, tone: "bg-surface" },
    {
      label: "Hệ thống kiểm soát",
      title: "DIARY ONE",
      items: ["Con người", "AI Agent", "Công việc", "Dữ liệu", "Khách hàng", "Tiến độ", "Phê duyệt", "Báo cáo"],
      tone: "bg-ink-2 border border-brand/40",
    },
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {cols.map((c, i) => (
        <div key={c.title} className={cx("grain relative isolate flex flex-col overflow-hidden rounded-block p-7", c.tone)} data-reveal data-reveal-group="hai">
          <p className={cx("t-label", i === 0 ? "text-white/80" : "text-brand")}>{c.label}</p>
          <h3 className="t-h3 mt-3">{c.title}</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {c.items.map((it) => (
              <li
                key={it}
                className={cx(
                  "rounded-full border px-3 py-1 text-[13px]",
                  i === 0 ? "border-white/30 bg-white/10 text-white" : "border-line text-fg-muted",
                )}
              >
                {it}
              </li>
            ))}
          </ul>
          {i === 2 && (
            <p className="mt-5 text-xs text-fg-dim">
              DIARY ONE đang vận hành nội bộ tại Diary Media. Kết nối với hệ thống của khách hàng được khảo sát và triển khai theo từng dự án.
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------- Chuỗi kết nối DIARY ONE */

export function ConnectionChain({ nodes }: { nodes: readonly string[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
      {nodes.map((n, i) => (
        <li key={n} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
          <span
            className={cx(
              "w-full rounded-card border px-4 py-4 text-center text-sm font-bold",
              i === 0 ? "border-brand bg-brand text-brand-ink" : "border-line bg-ink-2",
            )}
            style={{ fontFamily: "var(--font-display)" }}
          >
            {n}
          </span>
          {i < nodes.length - 1 && (
            <span className="data-link text-brand" aria-hidden>
              <ArrowRight size={18} className="rotate-90 lg:rotate-0" />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

/* ---------------------------------- Giao diện minh hoạ (không phải ảnh thật) */

export function DashboardPreview() {
  const cols = [
    { t: "Chờ duyệt", items: ["Nháp bài tuần 48", "Báo giá đại lý Đà Nẵng"] },
    { t: "Đang làm", items: ["Lịch nội dung tháng 12", "Tổng hợp số liệu Ads"] },
    { t: "Hoàn thành", items: ["Ảnh sản phẩm bộ quà Tết", "Báo cáo tuần 47"] },
  ];
  return (
    <figure className="overflow-hidden rounded-block border border-line bg-ink-2 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-2 border-b border-line bg-surface/70 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-fg-dim">DIARY ONE · Không gian dự án</span>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        {cols.map((c) => (
          <div key={c.t} className="rounded-xl border border-line bg-ink/60 p-3">
            <p className="t-label text-fg-dim">{c.t}</p>
            <ul className="mt-3 flex flex-col gap-2">
              {c.items.map((it, j) => (
                <li key={it} className="rounded-lg border border-line bg-surface/60 p-2.5 text-xs">
                  {it}
                  <span className="mt-1.5 flex items-center gap-1.5 text-[10px] text-fg-dim">
                    <span className={cx("size-1.5 rounded-full", j === 0 ? "bg-brand" : "bg-emerald-400")} />
                    {j === 0 ? "AI Agent soạn · người duyệt" : "Nhân sự phụ trách"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="border-t border-line px-4 py-2.5 text-[11px] text-fg-dim">
        Giao diện minh hoạ, dữ liệu giả định — không phải ảnh chụp hệ thống của khách hàng.
      </figcaption>
    </figure>
  );
}
