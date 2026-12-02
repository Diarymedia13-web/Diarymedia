"use client";

import { useEffect, useState } from "react";
import { cx } from "@/components/ui";

/**
 * Mục lục dính của trang dài (chỉ máy tính). Hiện ra sau khi qua phần mở đầu,
 * tô sáng mục đang xem.
 */
export default function AzSubnav({ items }: { items: readonly { id: string; label: string }[] }) {
  const [active, setActive] = useState<string>("");
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const it of items) {
      const el = document.getElementById(it.id);
      if (el) io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [items]);

  return (
    <nav
      aria-label="Mục lục trang Vận hành A–Z"
      className={cx(
        "pointer-events-none fixed inset-x-0 top-[76px] z-40 hidden justify-center px-5 transition-all duration-500 lg:flex",
        shown ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0",
      )}
    >
      <ul
        className={cx(
          "flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-ink-2/85 p-1 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl",
          shown && "pointer-events-auto",
        )}
      >
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              tabIndex={shown ? 0 : -1}
              aria-current={active === it.id ? "true" : undefined}
              className={cx(
                "block whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-300",
                active === it.id ? "bg-brand text-brand-ink" : "text-fg-muted hover:bg-surface hover:text-fg",
              )}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
