"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { site } from "@/lib/site";
import { mainNav, type NavItem } from "@/content/navigation";
import { ButtonLink, cx } from "./ui";

// Landing page chiến dịch (/audit) dùng nav rút gọn, chỉ neo trong cùng
// trang — không dẫn khách sang trang khác khiến traffic quảng cáo thoát funnel.
const auditNav = [
  { href: "#cach-tiep-can", label: "Giải pháp" },
  { href: "#growth-system", label: "Quy trình" },
  { href: "#audit-scope", label: "Audit" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  // Landing chiến dịch: /audit dùng nav rút gọn; /thank-you đi theo luôn vì
  // là điểm đến cuối của cùng funnel, không cần nav đầy đủ của site chính.
  const isAudit = pathname.startsWith("/audit") || pathname.startsWith("/thank-you");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Đóng menu khi đổi trang thật. Bấm mục neo (#id, dùng ở nav /audit)
  // KHÔNG đổi pathname nên effect này không chạy — phải đóng menu thủ công
  // ở onClick của từng mục trong menu di động (xem bên dưới), nếu không
  // menu che kín màn hình sẽ không tự tắt sau khi bấm.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled ? "border-line/60 bg-ink/80 backdrop-blur-xl" : "border-transparent",
      )}
    >
      <div
        className={cx(
          "mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 transition-all duration-500 sm:px-8",
          scrolled ? "py-3" : "py-5",
        )}
      >
        <Link
          href="/"
          className="relative z-10 flex shrink-0 items-center"
          aria-label={`${site.name} — về trang chủ`}
        >
          <Image
            src="/images/brand/diary-logo.png"
            alt={site.name}
            width={1000}
            height={353}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        {/* Điều hướng desktop — viên thuốc kính mờ nổi trên nội dung */}
        <nav
          aria-label="Điều hướng chính"
          className={cx(
            "hidden items-center gap-1 rounded-full border px-1.5 py-1.5 backdrop-blur-xl transition-colors duration-500 lg:flex",
            scrolled ? "border-line bg-surface/85" : "border-line/70 bg-surface/60",
          )}
        >
          {isAudit
            ? auditNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-fg-muted transition-colors duration-300 hover:bg-ink-2/70 hover:text-fg"
                >
                  {item.label}
                </Link>
              ))
            : mainNav.map((item) => <DesktopItem key={item.href} item={item} active={isActive(item.href)} />)}
        </nav>

        <div className="flex items-center gap-2.5">
          {!isAudit && (
            <a
              href={`tel:${site.contact.phoneIntl}`}
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-medium text-fg-muted transition-colors duration-300 hover:border-brand/50 hover:text-fg xl:inline-flex"
            >
              <Phone size={15} strokeWidth={2.2} aria-hidden />
              {site.contact.phoneDisplay}
            </a>
          )}

          <span className="hidden md:block">
            <ButtonLink href={isAudit ? "#dang-ky-audit" : "/lien-he/"} variant="primary">
              {isAudit ? "Đăng ký Audit" : "Nhận tư vấn"}
            </ButtonLink>
          </span>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            className="relative z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/85 text-fg backdrop-blur-xl transition-colors hover:border-brand/50 lg:hidden"
          >
            {open ? <X size={19} aria-hidden /> : <Menu size={19} aria-hidden />}
          </button>
        </div>
      </div>

      {/* Menu di động toàn màn hình */}
      <div
        id="mobile-nav"
        hidden={!open}
        // z-45: dưới header (z-50, vẫn bấm được nút đóng) nhưng trên mọi
        // thanh CTA dính cuối trang trong nội dung (vd. sticky CTA ở /audit,
        // z-40) — nếu không, menu mở ra vẫn thấy thanh CTA đè lên trên.
        className="fixed inset-0 z-[45] bg-ink/97 backdrop-blur-2xl lg:hidden"
      >
        <nav aria-label="Điều hướng di động" className="flex h-full flex-col overflow-y-auto px-7 pb-10 pt-28">
          {isAudit
            ? auditNav.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex cursor-pointer items-baseline gap-4 border-b border-line py-5 text-3xl font-bold tracking-tight text-fg transition-colors hover:text-brand"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span className="t-label text-fg-dim">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              ))
            : mainNav.map((item, i) => (
                <MobileItem key={item.href} item={item} index={i} active={isActive(item.href)} onNavigate={() => setOpen(false)} />
              ))}

          <div className="mt-10 flex flex-col gap-3">
            <ButtonLink
              href={isAudit ? "#dang-ky-audit" : "/lien-he/"}
              variant="solid"
              className="w-fit"
              onClick={() => setOpen(false)}
            >
              {isAudit ? "Đăng ký Audit miễn phí" : "Nhận tư vấn miễn phí"}
            </ButtonLink>
            <a
              href={`tel:${site.contact.phoneIntl}`}
              className="t-label cursor-pointer text-fg-muted"
            >
              Hotline · {site.contact.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

/* --------------------------------------------------------------------------
   Mega menu desktop: mở khi rê chuột hoặc khi focus bằng bàn phím
   (focus-within), bấm lần nữa để đóng trên màn hình cảm ứng.
   -------------------------------------------------------------------------- */
function DesktopItem({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  const base = cx(
    "flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 xl:px-4",
    active ? "bg-ink-2 text-fg" : "text-fg-muted hover:bg-ink-2/70 hover:text-fg",
  );
  const dot = item.highlight ? <span className="size-1.5 rounded-full bg-brand" aria-hidden /> : null;

  if (!item.children) {
    return (
      <Link href={item.href} aria-current={active ? "page" : undefined} className={base}>
        {dot}
        {item.label}
      </Link>
    );
  }

  return (
    <div
      className="group relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} onFocus={() => setOpen(true)} className={base}>
        {dot}
        {item.label}
        <ChevronDown size={14} aria-hidden className={cx("transition-transform", open && "rotate-180")} />
      </button>
      <div className={cx("absolute left-1/2 top-full z-50 w-[420px] -translate-x-1/2 pt-3", open ? "block" : "hidden")}>
        <div className="rounded-block border border-line bg-ink-2/97 p-3 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
          {item.children.map((c) => (
            <Link key={c.href} href={c.href} className="block rounded-2xl px-4 py-3 transition-colors hover:bg-surface">
              <span className="flex items-center gap-2 text-sm font-semibold text-fg">
                {c.label}
                {c.badge && <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-brand-ink">{c.badge}</span>}
              </span>
              {c.desc && <span className="mt-0.5 block text-xs text-fg-dim">{c.desc}</span>}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileItem({
  item,
  index,
  active,
  onNavigate,
}: {
  item: NavItem;
  index: number;
  active: boolean;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const label = (
    <>
      <span className="t-label text-fg-dim">{String(index + 1).padStart(2, "0")}</span>
      {item.label}
      {item.highlight && <span className="size-2 self-center rounded-full bg-brand" aria-hidden />}
    </>
  );
  const cls = cx(
    "flex w-full cursor-pointer items-baseline gap-4 py-4 text-left text-[1.7rem] font-bold tracking-tight transition-colors sm:text-4xl",
    active ? "text-brand" : "text-fg hover:text-brand",
  );
  if (!item.children) {
    return (
      <div className="border-b border-line">
        <Link href={item.href} onClick={onNavigate} className={cls} style={{ fontFamily: "var(--font-display)" }}>
          {label}
        </Link>
      </div>
    );
  }
  return (
    <div className="border-b border-line">
      <button type="button" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)} className={cls} style={{ fontFamily: "var(--font-display)" }}>
        {label}
        <ChevronDown size={20} aria-hidden className={cx("ml-auto self-center transition-transform", expanded && "rotate-180")} />
      </button>
      {expanded && (
        <ul className="flex flex-col gap-1 pb-4 pl-9">
          {item.children.map((c) => (
            <li key={c.href}>
              <Link href={c.href} onClick={onNavigate} className="flex items-center gap-2 py-2 text-[15px] text-fg-muted hover:text-brand">
                {c.label}
                {c.badge && <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-brand-ink">{c.badge}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
