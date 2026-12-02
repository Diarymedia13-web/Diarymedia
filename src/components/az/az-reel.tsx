"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface ReelCard {
  slug: string;
  no: string;
  en: string;
  name: string;
  summary: string;
  unitNote: string;
  /** Dải giá đã định dạng sẵn, vd. "100 / 150 / 250". */
  range: string;
  image: { src: string; alt: string; position?: string };
}

/**
 * 5 thẻ "triệu hồi" khung đồng — mỗi thẻ một nhóm dịch vụ, ĐỖ MI trong vai.
 *  - Desktop (có JS, không giảm chuyển động): khối dính màn hình, cuộn dọc →
 *    thẻ trượt ngang; thẻ ở giữa nổi lên, thẻ hai bên nghiêng và mờ đi.
 *  - Điện thoại / không JS: dải thẻ vuốt ngang bình thường (scroll-snap).
 * Bấm thẻ → nhảy tới tab bảng giá của nhóm đó (#bang-gia-<slug>).
 */
export default function AzReel({ cards, children }: { cards: readonly ReelCard[]; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const pinnedRef = useRef<ScrollTrigger | null>(null);

  const setIdx = (i: number) => {
    const idx = Math.max(0, Math.min(cards.length - 1, i));
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActive(idx);
    }
  };

  useEffect(() => {
    const section = root.current;
    const tr = track.current;
    if (!section || !tr) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      section.classList.add("is-pinned");
      const inners = gsap.utils.toArray<HTMLElement>(".az-card-tilt", tr);
      const n = inners.length;
      const setters = inners.map((node) => ({
        scale: gsap.quickSetter(node, "scale"),
        opacity: gsap.quickSetter(node, "opacity"),
        rot: gsap.quickSetter(node, "rotationY", "deg"),
      }));
      gsap.set(inners, { transformPerspective: 1100 });

      // Độ lệch của thẻ i so với tâm màn hình, tính theo đơn vị "một thẻ".
      const focus = (p: number) => {
        setters.forEach((s, i) => {
          const o = i - p * (n - 1);
          const a = Math.min(Math.abs(o), 1.2);
          s.scale(1 - 0.17 * Math.min(a, 1));
          s.opacity(1 - 0.55 * Math.min(a, 1));
          s.rot(Math.max(-24, Math.min(24, -o * 20)));
        });
      };

      const tween = gsap.to(tr, {
        x: () => -(tr.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (st) => {
            focus(st.progress);
            setIdx(Math.round(st.progress * (n - 1)));
          },
        },
      });
      pinnedRef.current = tween.scrollTrigger ?? null;
      focus(0);
      ScrollTrigger.refresh();

      return () => {
        pinnedRef.current = null;
        section.classList.remove("is-pinned");
        gsap.set(tr, { clearProps: "transform" });
        gsap.set(inners, { clearProps: "all" });
      };
    });

    // Không ghim: đọc vị trí cuộn ngang của dải thẻ.
    const onScroll = () => {
      if (section.classList.contains("is-pinned")) return;
      const first = tr.firstElementChild as HTMLElement | null;
      if (!first) return;
      const gap = parseFloat(getComputedStyle(tr).columnGap) || 0;
      setIdx(Math.round(tr.scrollLeft / (first.offsetWidth + gap)));
    };
    tr.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      tr.removeEventListener("scroll", onScroll);
      mm.revert();
    };
  }, []);

  // Dùng bàn phím (Tab) tới một thẻ đang nằm ngoài màn hình → cuộn trang tới đúng thẻ đó.
  const onCardFocus = (i: number) => {
    const st = pinnedRef.current;
    if (!st) return;
    const target = st.start + ((st.end - st.start) * i) / Math.max(1, cards.length - 1);
    window.scrollTo({ top: target, behavior: "auto" });
  };

  return (
    <section ref={root} id="nhom-dich-vu" aria-labelledby="nhom-dich-vu-title" className="az-reel mt-20 scroll-mt-24 sm:mt-28">
      <div className="az-reel-sticky">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">{children}</div>
          <div className="flex items-center gap-4" aria-hidden>
            <span className="az-serif text-3xl text-brand-light tabular-nums">{String(active + 1).padStart(2, "0")}</span>
            <span className="relative h-px w-28 bg-line">
              <span
                className="absolute inset-y-0 left-0 bg-brand transition-[width] duration-500"
                style={{ width: `${((active + 1) / cards.length) * 100}%`, height: 2, top: -0.5 }}
              />
            </span>
            <span className="t-label text-fg-dim">{String(cards.length).padStart(2, "0")}</span>
          </div>
        </div>

        <div ref={track} className="az-reel-track" role="list">
          {cards.map((c, i) => (
            <article key={c.slug} role="listitem" className="az-card" data-active={i === active}>
              <a
                href={`#bang-gia-${c.slug}`}
                onFocus={() => onCardFocus(i)}
                className="az-card-tilt group block rounded-[28px] focus-visible:outline-offset-4"
                aria-label={`${c.no} · ${c.name}: ${c.summary}. Giá ${c.range} triệu, ${c.unitNote}. Xem 3 gói`}
              >
                <div className="az-card-frame">
                  <div className="az-card-inner aspect-[3/4.15]">
                    <Image
                      src={c.image.src}
                      alt={c.image.alt}
                      fill
                      sizes="(max-width: 1024px) 78vw, 372px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      style={{ objectPosition: c.image.position ?? "center" }}
                    />
                    <div className="az-card-shade" />
                    <span className="az-card-gem" style={{ left: "calc(50% - 5.5px)", top: 3.5 }} aria-hidden />
                    <span className="az-card-gem" style={{ left: "calc(50% - 5.5px)", bottom: 3.5 }} aria-hidden />

                    <div className="absolute inset-x-0 top-0 z-[3] flex items-start justify-between p-5">
                      <span className="az-serif text-[2.4rem] leading-none text-brand-light drop-shadow">{c.no}</span>
                      <span className="t-label mt-2 whitespace-nowrap rounded-full border border-white/25 bg-black/30 px-2.5 py-1 !text-[9px] !tracking-[0.1em] text-white/85 backdrop-blur-sm sm:!text-[10px] sm:!tracking-[0.16em]">
                        {c.en}
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 z-[3] p-5 pb-6">
                      <h3 className="text-[1.45rem] font-extrabold leading-tight tracking-[-0.02em] text-white" style={{ fontFamily: "var(--font-display)" }}>
                        {c.name}
                      </h3>
                      <p className="mt-1 text-[13px] leading-snug text-white/75">{c.summary}</p>
                      <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/15 pt-4">
                        <p className="leading-none">
                          <span className="text-[1.35rem] font-extrabold tracking-tight text-brand-light" style={{ fontFamily: "var(--font-display)" }}>
                            {c.range}
                          </span>
                          <span className="ml-1 text-xs font-semibold text-white/80">triệu</span>
                          <span className="mt-1.5 block text-[11px] text-white/60">{c.unitNote}</span>
                        </p>
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-brand-ink transition-transform duration-300 group-hover:rotate-45">
                          <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
