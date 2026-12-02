"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import type { ServiceGroup } from "@/content/full-service";
import { consultHref } from "@/content/leads";
import { formatMillions } from "@/content/status";
import { track } from "@/lib/track";
import { ButtonLink, cx } from "@/components/ui";
import AzMotes from "./az-motes";

interface Goal {
  readonly id: string;
  readonly label: string;
  readonly group?: string;
  readonly reply: string;
  readonly link?: { readonly href: string; readonly label: string };
}

function Bubble({ from, children }: { from: "domi" | "user"; children: ReactNode }) {
  if (from === "user") {
    return (
      <div className="az-msg-in flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-[15px] font-semibold text-brand-ink">{children}</p>
      </div>
    );
  }
  return (
    <div className="az-msg-in flex items-end gap-3">
      <Image
        src="/images/do-mi/do-mi-chan-dung.webp"
        alt=""
        width={72}
        height={72}
        sizes="36px"
        className="size-9 shrink-0 rounded-full border border-brand/50 object-cover object-top"
      />
      <div className="max-w-[88%] rounded-2xl rounded-bl-md border border-line bg-surface/90 px-4 py-3 text-[15px] leading-relaxed text-fg">{children}</div>
    </div>
  );
}

/**
 * ĐỖ MI gợi ý nhóm dịch vụ theo "mục tiêu ưu tiên" — câu hỏi số 02 trong bộ câu
 * hỏi khảo sát của hồ sơ. Lời gợi ý soạn sẵn từ nội dung báo giá (không gọi AI,
 * không hứa kết quả). Nút cuối dẫn về bảng giá hoặc form tư vấn đã chọn sẵn nhóm.
 */
export default function AzDomiGuide({ goals, groups }: { goals: readonly Goal[]; groups: readonly ServiceGroup[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [typing, setTyping] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const goal = goals.find((g) => g.id === picked);
  const group = goal?.group ? groups.find((g) => g.slug === goal.group) : undefined;

  const pick = (id: string) => {
    setPicked(id);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.clearTimeout(timer.current);
    if (reduced) {
      setTyping(false);
    } else {
      setTyping(true);
      timer.current = window.setTimeout(() => setTyping(false), 750);
    }
    track("cta_click", { label: `ĐỖ MI gợi ý · ${id}` });
  };

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-12">
      {/* ĐỖ MI trong cổng vòm */}
      <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none" aria-hidden>
        <div className="relative aspect-[4/5] w-full">
          <div className="az-arch" style={{ bottom: 0, height: "86%", width: "84%" }} />
          <span className="az-gem" style={{ left: "calc(50% - 9px)", top: "calc(14% - 9px)" }} />
          <Image
            src="/images/van-hanh-a-z/domi-chan-dung.webp"
            alt=""
            width={1010}
            height={986}
            sizes="(max-width: 1024px) 90vw, 460px"
            className="absolute bottom-0 left-1/2 w-[100%] max-w-none -translate-x-1/2 [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]"
          />
          <AzMotes count={12} seed={5} />
          <div className="az-speech absolute -bottom-3 right-0 px-4 py-3 sm:right-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-light">ĐỖ MI</p>
            <p className="text-[13px] text-fg">AI Agent của Diary Media</p>
          </div>
        </div>
      </div>

      {/* Hội thoại */}
      <div className="flex flex-col lg:col-span-7">
        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-label="Hội thoại gợi ý dịch vụ với ĐỖ MI"
          className="flex flex-1 flex-col gap-4 rounded-block border border-line bg-ink-2/75 p-5 backdrop-blur-sm sm:p-7"
        >
          <Bubble from="domi">
            Chào anh/chị, em là ĐỖ MI. Mục tiêu ưu tiên của doanh nghiệp mình lúc này là gì ạ? Em gợi ý nhóm dịch vụ hợp nhất để mình xem
            trước.
          </Bubble>

          <div className="flex flex-wrap gap-2 pl-12" role="group" aria-label="Chọn mục tiêu ưu tiên">
            {goals.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={picked === g.id}
                onClick={() => pick(g.id)}
                className={cx(
                  "min-h-11 cursor-pointer rounded-full border px-4 py-2 text-left text-sm transition-colors duration-200",
                  picked === g.id ? "border-brand bg-brand/15 text-brand-light" : "border-line text-fg-muted hover:border-brand/50 hover:text-fg",
                )}
              >
                {g.label}
              </button>
            ))}
          </div>

          {goal && <Bubble from="user">{goal.label}</Bubble>}

          {goal && typing && (
            <Bubble from="domi">
              <span className="az-typing inline-flex h-5 items-center" aria-label="ĐỖ MI đang trả lời">
                <span />
                <span />
                <span />
              </span>
            </Bubble>
          )}

          {goal && !typing && (
            <Bubble from="domi">
              <p>{goal.reply}</p>
              {group && (
                <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line bg-ink/60">
                  {group.packages.map((p) => (
                    <li key={p.id} className="flex items-baseline justify-between gap-3 px-4 py-2.5 text-sm">
                      <span className="font-semibold">
                        {p.name}
                        <span className="ml-2 text-xs font-normal text-fg-dim">{p.tagline}</span>
                      </span>
                      {p.price !== null && (
                        <span className="shrink-0 font-bold text-brand-light">
                          {formatMillions(p.price)} triệu <span className="text-xs font-normal text-fg-dim">{p.unit}</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group && (
                  <>
                    <ButtonLink href={`#bang-gia-${group.slug}`} variant="solid" track={`ĐỖ MI · Xem gói ${group.name}`}>
                      Xem chi tiết 3 gói
                    </ButtonLink>
                    <ButtonLink href={consultHref(group.category)} variant="outline-ink" track={`ĐỖ MI · Gửi brief ${group.name}`}>
                      Gửi brief cho đội ngũ
                    </ButtonLink>
                  </>
                )}
                {goal.link && (
                  <ButtonLink href={goal.link.href} variant="solid" track={`ĐỖ MI · ${goal.link.label}`}>
                    {goal.link.label}
                  </ButtonLink>
                )}
              </div>
            </Bubble>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
          <p className="max-w-xl text-xs leading-relaxed text-fg-dim">
            ĐỖ MI là AI Agent của Diary Media; hình ảnh nhân vật được tạo bằng AI. Gợi ý chỉ để tham khảo — báo giá chính thức được gửi sau
            buổi khảo sát phạm vi.
          </p>
          {goal && (
            <button
              type="button"
              onClick={() => {
                setPicked(null);
                setTyping(false);
              }}
              className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-fg-muted hover:text-brand"
            >
              <RotateCcw size={14} aria-hidden />
              Hỏi lại
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
