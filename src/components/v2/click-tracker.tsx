"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureUtm, track, type TrackEvent } from "@/lib/track";

/**
 * Một bộ lắng nghe duy nhất cho toàn site, thay vì gắn onClick vào từng nút:
 *   - Phần tử có `data-track="cta_click"` (+ `data-track-label`, `data-track-package`)
 *     → gửi sự kiện khi bấm.
 *   - Link tới Zalo → `zalo_contact`.
 *   - Phần tử có `data-track-view="pricing_view"` → gửi một lần khi lọt vào màn hình.
 * Server component chỉ cần thêm thuộc tính data-*, không phải chuyển thành client.
 */
export default function ClickTracker() {
  const pathname = usePathname();

  useEffect(() => {
    captureUtm();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button, [data-track]");
      if (!el) return;
      const event = el.dataset.track as TrackEvent | undefined;
      const href = el.getAttribute("href") ?? "";
      if (event) {
        track(event, {
          label: el.dataset.trackLabel ?? el.textContent?.trim().slice(0, 60),
          package_id: el.dataset.trackPackage,
          page: pathname,
        });
      }
      if (href.includes("zalo.me")) track("zalo_contact", { page: pathname });
    };
    document.addEventListener("click", onClick);

    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || seen.has(entry.target)) continue;
          seen.add(entry.target);
          const el = entry.target as HTMLElement;
          track(el.dataset.trackView as TrackEvent, { line: el.dataset.trackLine, page: pathname });
        }
      },
      { threshold: 0.35 },
    );
    document.querySelectorAll("[data-track-view]").forEach((el) => io.observe(el));

    return () => {
      document.removeEventListener("click", onClick);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
