"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { doMi } from "@/content/ai";
import { track } from "@/lib/track";
import { cx } from "@/components/ui";

/**
 * HỘI THOẠI MÔ PHỎNG — không có AI thật phía sau. Website là bản xuất tĩnh,
 * không có backend cho ĐỖ MI, nên mọi câu trả lời là kịch bản viết sẵn và giao
 * diện LUÔN ghi rõ "DEMO". Khi có backend thật, thay `scenarios` bằng API.
 */

interface Turn {
  from: "user" | "mi";
  text: string;
}

const scenarios: { id: string; label: string; turns: Turn[] }[] = [
  {
    id: "fnb",
    label: "Khách hỏi đặt bàn (F&B)",
    turns: [
      { from: "user", text: "Tối nay 7h quán còn bàn cho 6 người không em?" },
      { from: "mi", text: "Dạ, em ghi nhận yêu cầu đặt bàn 6 người lúc 19:00 tối nay. Anh/chị cho em xin tên và số điện thoại nhé." },
      { from: "user", text: "Anh Minh, 09xx xxx xxx." },
      {
        from: "mi",
        text: "Em đã chuyển yêu cầu cho quản lý ca tối xác nhận chỗ ngồi. Quán sẽ nhắn lại anh trong ít phút. Anh cần em gửi menu trước không ạ?",
      },
    ],
  },
  {
    id: "npp",
    label: "Đại lý hỏi chính sách (phân phối)",
    turns: [
      { from: "user", text: "Bên em nhập 50 thùng thì chiết khấu bao nhiêu?" },
      {
        from: "mi",
        text: "Theo chính sách đại lý hiện hành em được cấp quyền tra cứu, mức chiết khấu phụ thuộc cấp đại lý và sản phẩm. Với đơn từ 50 thùng, em chuyển anh sang chị Lan — sales phụ trách khu vực — để báo giá chính xác nhé.",
      },
      { from: "user", text: "Ok em." },
      { from: "mi", text: "Em đã tạo yêu cầu trong CRM và gán cho chị Lan, kèm lịch sử trò chuyện để chị không phải hỏi lại." },
    ],
  },
  {
    id: "mkt",
    label: "Trưởng nhóm Marketing giao việc",
    turns: [
      { from: "user", text: "Mi tổng hợp giúp chị số liệu quảng cáo tuần này và gợi ý lịch nội dung tuần sau." },
      {
        from: "mi",
        text: "Dạ chị. Em đã tổng hợp chi phí, số khách nhắn tin và chi phí mỗi khách của 3 chiến dịch đang chạy. Lịch nội dung tuần sau em soạn nháp 8 bài theo các chủ đề khách hỏi nhiều nhất tuần này.",
      },
      { from: "mi", text: "Bản nháp đang chờ chị duyệt — em chưa đăng bài nào." },
    ],
  },
];

export default function DoMiDemo() {
  const [active, setActive] = useState(scenarios[0].id);
  const [shown, setShown] = useState(1);
  const scenario = scenarios.find((s) => s.id === active) ?? scenarios[0];
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShown(1);
  }, [active]);

  useEffect(() => {
    if (shown >= scenario.turns.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setShown((n) => n + 1), reduce ? 0 : 1100);
    return () => clearTimeout(t);
  }, [shown, scenario]);

  useEffect(() => {
    boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: "smooth" });
  }, [shown]);

  return (
    <div className="overflow-hidden rounded-block border border-line bg-ink-2">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface/70 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="relative size-10 overflow-hidden rounded-full border border-brand/50">
            <Image src={doMi.images.portrait.src} alt="" fill sizes="40px" className="object-cover object-top" />
          </span>
          <div>
            <p className="text-sm font-bold">ĐỖ MI</p>
            <p className="text-xs text-fg-dim">AI Agent · Diary Media</p>
          </div>
        </div>
        <span className="rounded-full border border-amber-300/60 bg-amber-300/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
          Demo · hội thoại mô phỏng
        </span>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-line px-5 py-3">
        {scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setActive(s.id);
              track("demo_request", { label: s.id });
            }}
            aria-pressed={active === s.id}
            className={cx(
              "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
              active === s.id ? "border-brand bg-brand/15 text-brand-light" : "border-line text-fg-muted hover:text-fg",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div ref={boxRef} className="flex h-[340px] flex-col gap-3 overflow-y-auto px-5 py-5" aria-live="polite">
        {scenario.turns.slice(0, shown).map((t, i) => (
          <p
            key={`${active}-${i}`}
            className={cx(
              "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
              t.from === "user" ? "self-end rounded-br-md bg-brand text-brand-ink" : "self-start rounded-bl-md border border-line bg-surface text-fg",
            )}
          >
            {t.text}
          </p>
        ))}
        {shown < scenario.turns.length && (
          <span className="self-start text-xs text-fg-dim" aria-hidden>
            ĐỖ MI đang soạn…
          </span>
        )}
      </div>
      <p className="border-t border-line px-5 py-3 text-xs text-fg-dim">
        Kịch bản minh hoạ, không kết nối AI thật. Tên người và số liệu trong demo là giả định.
      </p>
    </div>
  );
}
