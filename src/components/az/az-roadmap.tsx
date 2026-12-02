"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cx } from "@/components/ui";

interface Phase {
  readonly code: string;
  readonly weeks: readonly [number, number];
  readonly title: string;
  readonly body: string;
  readonly output: string;
}

const grads = ["grad-fire", "grad-ember", "grad-copper", "grad-dusk"] as const;

/**
 * Lộ trình 90 ngày — 4 thẻ xếp chồng khi cuộn (CSS `position: sticky`, chạy cả
 * khi không có JS). JS chỉ thêm: thẻ phía dưới bị đẩy lùi (thu nhỏ, mờ) khi
 * thẻ kế tiếp trượt lên phủ lên nó.
 */
export default function AzRoadmap({ phases }: { phases: readonly Phase[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".az-stack-card", list);
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        // Thẻ luôn đặc (không giảm opacity cả thẻ, nếu không chữ thẻ bên dưới sẽ
        // lộ qua) — chỉ thu nhỏ và phủ dần một lớp tối lên thẻ bị che.
        const inner = card.querySelector(".az-stack-inner");
        const shade = card.querySelector(".az-stack-shade");
        const st = {
          trigger: next,
          start: "top 88%",
          end: () => `top ${parseFloat(getComputedStyle(next).top) || 120}px`,
          scrub: true,
          invalidateOnRefresh: true,
        };
        gsap.to(inner, { scale: 0.92, ease: "none", scrollTrigger: st });
        gsap.to(shade, { opacity: 0.6, ease: "none", scrollTrigger: { ...st } });
      });
    }, list);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={ref} className="relative flex flex-col gap-6 pb-[8vh]">
      {phases.map((p, i) => (
        <li key={p.code} className="az-stack-card" style={{ ["--i" as string]: i }}>
          <article
            className={cx(
              "az-stack-inner grain relative isolate origin-top overflow-hidden rounded-hero p-7 text-white shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.9)] sm:p-10",
              grads[i % grads.length],
            )}
          >
            <span className="az-stack-shade pointer-events-none absolute inset-0 z-20 bg-ink opacity-0" aria-hidden />
            <div className="relative z-10 flex items-start justify-between gap-4">
              <p className="az-serif whitespace-nowrap text-[clamp(2.4rem,5vw,4.2rem)] leading-none">{p.code}</p>
              <span className="t-label mt-2 whitespace-nowrap text-white/75">
                Giai đoạn {i + 1}/{phases.length}
              </span>
            </div>
            <h3 className="t-display relative z-10 mt-6">{p.title}</h3>
            <p className="relative z-10 mt-4 max-w-xl text-[16px] leading-relaxed text-white/85">{p.body}</p>
            <div className="relative z-10 mt-8 rounded-2xl border border-white/20 bg-black/20 p-4 backdrop-blur-sm sm:p-5">
              <p className="t-label text-white/70">Đầu ra</p>
              <p className="mt-1.5 font-semibold">{p.output}</p>
            </div>
            <div className="relative z-10 mt-8">
              <div className="grid grid-cols-12 gap-1.5" role="img" aria-label={`Tuần ${p.weeks[0]} đến tuần ${p.weeks[1]} trong 12 tuần`}>
                {Array.from({ length: 12 }, (_, w) => (
                  <span key={w} className="az-week" data-on={w + 1 >= p.weeks[0] && w + 1 <= p.weeks[1]} />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[11px] text-white/60" aria-hidden>
                <span>Tuần 1</span>
                <span>Tuần 12</span>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
