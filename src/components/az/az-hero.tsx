"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import AzMotes from "./az-motes";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* Điện thoại: nhãn nằm ở vùng áo (không che mặt); máy tính: bay quanh cổng vòm. */
const chips = [
  { no: "01", label: "Brand · Chiến lược", pos: "left-0 top-[60%] lg:left-[1%] lg:top-[31%]", delay: "0s" },
  { no: "02", label: "Studio · Sản xuất", pos: "right-0 top-[68%] lg:right-[0%] lg:top-[40%]", delay: "-1.6s" },
  { no: "03", label: "Growth · Kênh", pos: "left-0 top-[77%] lg:left-[0%] lg:top-[60%]", delay: "-3.1s" },
  { no: "04", label: "Digital & AI", pos: "right-0 top-[85%] lg:right-[3%] lg:top-[71%]", delay: "-4.4s" },
];

/**
 * Hero nhiều lớp chiều sâu. Mỗi lớp có 3 tầng bọc để các chuyển động không
 * giành nhau thuộc tính transform:
 *   [data-depth]  → trôi theo cuộn trang (ScrollTrigger, scrub)
 *   [data-tilt]   → lệch theo con trỏ chuột (chỉ máy có chuột)
 *   .az-pop       → hiệu ứng mở màn
 * Cột chữ bên trái được dựng ở máy chủ và truyền vào qua `children`.
 */
export default function AzHero({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      html.classList.remove("az-js");
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);
    let split: SplitText | undefined;
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const enter = q(".az-enter");
      const title = el.querySelector<HTMLElement>(".az-split");

      // Trạng thái ban đầu — đặt TRƯỚC khi gỡ lớp ẩn sớm để không nháy hình.
      gsap.set(enter, { opacity: 0, y: 24 });
      gsap.set(q(".az-title"), { opacity: 1 });
      // Không dùng mặt nạ cắt chữ: dấu tiếng Việt (dấu mũ, dấu nặng) dễ bị cắt cụt.
      if (title) {
        split = SplitText.create(title, { type: "words" });
        gsap.set(split.words, { opacity: 0, yPercent: 55, rotateX: -50, transformPerspective: 600, transformOrigin: "50% 100%" });
      }
      gsap.set(q(".az-title-az"), { opacity: 0, y: 30 });
      gsap.set(q(".az-pop-arch"), { opacity: 0, scale: 0.88, y: 40 });
      gsap.set(q(".az-pop-domi"), { opacity: 0, y: 70 });
      gsap.set(q(".az-pop-giant"), { opacity: 0, scale: 0.92 });
      gsap.set(q(".az-pop-orb"), { opacity: 0, scale: 0.8 });
      gsap.set(q(".az-pop-chip"), { opacity: 0, scale: 0.6 });
      gsap.set(q(".az-pop-speech"), { opacity: 0, y: 24 });
      html.classList.remove("az-js");

      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.05 });
      tl.to(q(".az-pop-orb"), { opacity: 1, scale: 1, duration: 1.8 }, 0)
        .to(q(".az-pop-giant"), { opacity: 1, scale: 1, duration: 1.6 }, 0.1)
        .to(q(".az-pop-arch"), { opacity: 1, scale: 1, y: 0, duration: 1.4 }, 0.15)
        .to(q(".az-pop-domi"), { opacity: 1, y: 0, duration: 1.5 }, 0.3)
        .to(split ? split.words : [], { opacity: 1, yPercent: 0, rotateX: 0, duration: 1.1, stagger: 0.08 }, 0.15)
        .to(q(".az-title-az"), { opacity: 1, y: 0, duration: 1.1 }, 0.45)
        .to(enter, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, clearProps: "transform" }, 0.55)
        .to(q(".az-pop-chip"), { opacity: 1, scale: 1, duration: 0.9, stagger: 0.12, ease: "back.out(1.8)" }, 0.8)
        .to(q(".az-pop-speech"), { opacity: 1, y: 0, duration: 0.9 }, 1.15);

      // Cuộn trang: lớp càng gần càng trôi nhanh — cảm giác chiều sâu.
      q("[data-depth]").forEach((layer) => {
        const d = Number((layer as HTMLElement).dataset.depth) || 0;
        gsap.to(layer, {
          yPercent: -d * 34,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      });
      gsap.to(q(".az-giant-scroll"), {
        scale: 1.16,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    }, el);

    // Lệch theo con trỏ — chỉ máy có chuột, màn hình rộng.
    if (window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) {
      const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-tilt]")).map((node) => ({
        x: gsap.quickTo(node, "x", { duration: 0.9, ease: "power3" }),
        y: gsap.quickTo(node, "y", { duration: 0.9, ease: "power3" }),
        d: Number(node.dataset.tilt) || 0,
      }));
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        for (const l of layers) {
          l.x(nx * l.d * 46);
          l.y(ny * l.d * 30);
        }
      };
      const onLeave = () => layers.forEach((l) => (l.x(0), l.y(0)));
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      split?.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative isolate overflow-hidden pb-10 sm:pb-16" aria-labelledby="az-hero-title">
      <div className="az-hero-bg" aria-hidden />
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-5 pt-24 sm:px-8 sm:pt-28 lg:grid-cols-12 lg:gap-10 lg:pt-32">
        <div className="relative z-10 lg:col-span-6">{children}</div>

        {/* Điện thoại: ĐỖ MI lên trước, chữ xuống sau — mở trang là thấy nhân vật */}
        <div className="relative order-first -mt-2 lg:order-none lg:col-span-6 lg:mt-0">
          <div className="az-stage max-w-[440px] lg:max-w-[640px]" aria-hidden>
            {/* Lớp 1 — vòng tròn kẻ chéo */}
            <div className="az-layer" data-depth="0.1">
              <div data-tilt="0.12">
                <div className="az-pop az-pop-orb absolute inset-0">
                  <div className="az-orb" />
                </div>
              </div>
            </div>

            {/* Lớp 2 — chữ A–Z khổng lồ phía sau ĐỖ MI */}
            <div className="az-layer" data-depth="0.32">
              <div data-tilt="0.28">
                <div className="az-giant-scroll absolute inset-0">
                  <div className="az-pop az-pop-giant absolute inset-0">
                    <span className="az-giant">A–Z</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Lớp 3 — cổng vòm khung đồng */}
            <div className="az-layer" data-depth="0.2">
              <div data-tilt="0.36">
                <div className="az-pop az-pop-arch absolute inset-0">
                  <div className="az-floor" />
                  <div className="az-arch" />
                  <span className="az-gem" style={{ left: "calc(50% - 9px)", top: "calc(23% - 9px)" }} />
                </div>
              </div>
            </div>

            {/* Lớp 4 — ĐỖ MI */}
            <div className="az-layer" data-depth="0.42">
              <div data-tilt="0.55">
                <div className="az-pop az-pop-domi absolute inset-0">
                  <Image
                    src="/images/van-hanh-a-z/domi-hero.webp"
                    alt="ĐỖ MI — nhân sự AI của Diary Media"
                    width={1014}
                    height={988}
                    priority
                    sizes="(max-width: 1024px) 88vw, 560px"
                    className="az-domi-img"
                  />
                </div>
              </div>
            </div>

            {/* Lớp 5 — đốm sáng */}
            <div className="az-layer" data-depth="0.6">
              <div data-tilt="0.75">
                <AzMotes count={20} seed={23} />
              </div>
            </div>

            {/* Lớp 6 — nhãn 4 năng lực */}
            <div className="az-layer" data-depth="0.78">
              <div data-tilt="0.95">
                {chips.map((c) => (
                  <div key={c.no} className={`az-pop az-pop-chip absolute ${c.pos} h-fit w-fit`}>
                    <span className="az-chip relative" style={{ animationDelay: c.delay }}>
                      <span className="az-chip-no">{c.no}</span>
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Lớp 7 — lời chào của ĐỖ MI */}
            <div className="az-layer" data-depth="0.95">
              <div data-tilt="1.1">
                <div className="az-pop az-pop-speech absolute bottom-[1%] left-[1%] hidden h-fit w-[min(270px,62%)] sm:block">
                  <div className="az-speech flex items-start gap-3 p-3.5 pr-4">
                    <Image
                      src="/images/do-mi/do-mi-chan-dung.webp"
                      alt=""
                      width={80}
                      height={80}
                      sizes="40px"
                      className="size-10 shrink-0 rounded-full border border-brand/50 object-cover object-top"
                    />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-light">ĐỖ MI · AI Agent</p>
                      <p className="mt-1 text-[13px] leading-snug text-fg">Em dẫn anh/chị đi qua 5 nhóm dịch vụ và lộ trình 90 ngày nhé.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
