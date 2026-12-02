"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Câu tuyên ngôn sáng dần theo từng chữ khi cuộn (scrub). Không có JS hoặc
 * người dùng giảm chuyển động → chữ hiển thị đầy đủ như văn bản thường.
 */
export default function AzManifesto({ text, accent }: { text: string; accent: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const ws = el.querySelectorAll(".az-word");
      gsap.fromTo(
        ws,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 42%", scrub: 0.4 },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div>
      <p className="az-serif text-[clamp(1.25rem,2.2vw,1.75rem)] text-brand-light" data-reveal>
        {accent}
      </p>
      <p
        ref={ref}
        className="mt-6 text-[clamp(1.75rem,4.2vw,3.6rem)] font-extrabold leading-[1.12] tracking-[-0.03em]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {words.map((w, i) => (
          <span key={i} className="az-word">
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
    </div>
  );
}
