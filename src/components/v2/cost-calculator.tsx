"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { calculatorRoles } from "@/content/marketing";
import { marketingPackages } from "@/content/pricing";
import { formatVnd, isVisible } from "@/content/status";
import { consultHref } from "@/content/leads";
import { track } from "@/lib/track";

/**
 * Máy tính chi phí phòng Marketing nội bộ.
 *
 * NGUYÊN TẮC: không có số mặc định. Mọi con số phía nội bộ do khách tự nhập;
 * phía Diary Media chỉ dùng giá trong bảng giá đang được phép hiển thị. Không
 * ước tính "tiết kiệm %" hay chi phí ẩn nào khách không tự nhập.
 */

interface Row {
  id: number;
  role: string;
  salary: string;
}

const toNumber = (v: string) => {
  const n = Number(v.replace(/[^\d]/g, ""));
  return Number.isFinite(n) ? n : 0;
};
const pretty = (v: string) => {
  const n = toNumber(v);
  return n ? n.toLocaleString("vi-VN") : "";
};

export default function CostCalculator() {
  const [rows, setRows] = useState<Row[]>(calculatorRoles.map((role, i) => ({ id: i, role, salary: "" })));
  const [tools, setTools] = useState("");
  const [management, setManagement] = useState("");
  const [extra, setExtra] = useState("");
  const options = marketingPackages.filter((p) => p.price !== null && isVisible(p.priceStatus));
  const [pkgId, setPkgId] = useState(options[0]?.id ?? "");
  const [touched, setTouched] = useState(false);

  const inhouse = useMemo(
    () => rows.reduce((s, r) => s + toNumber(r.salary), 0) + toNumber(tools) + toNumber(management) + toNumber(extra),
    [rows, tools, management, extra],
  );
  const pkg = options.find((p) => p.id === pkgId);
  const diary = pkg?.price ?? 0;
  const diff = inhouse - diary;

  const mark = () => {
    if (!touched) {
      setTouched(true);
      track("cta_click", { label: "Dùng máy tính chi phí" });
    }
  };

  const field =
    "w-full rounded-xl border border-line bg-ink px-4 py-3 text-[15px] text-fg placeholder:text-fg-dim focus:border-brand focus:outline-none";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-block border border-line bg-ink-2/60 p-6 sm:p-8 lg:col-span-7">
        <p className="font-semibold">1. Phòng Marketing nội bộ của bạn (chi phí mỗi tháng)</p>
        <p className="mt-1 text-sm text-fg-dim">Nhập tổng chi phí mỗi vị trí (lương, bảo hiểm, phụ cấp). Để trống nếu không có.</p>
        <div className="mt-5 flex flex-col gap-3">
          {rows.map((r) => (
            <div key={r.id} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
              <input
                aria-label="Tên vị trí"
                value={r.role}
                onChange={(e) => setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, role: e.target.value } : x)))}
                className={field}
              />
              <input
                aria-label={`Chi phí mỗi tháng cho vị trí ${r.role}`}
                inputMode="numeric"
                placeholder="VNĐ/tháng"
                value={pretty(r.salary)}
                onFocus={mark}
                onChange={(e) => setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, salary: e.target.value } : x)))}
                className={field}
              />
              <button
                type="button"
                aria-label={`Xoá vị trí ${r.role}`}
                onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))}
                className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-line text-fg-dim hover:border-brand/50 hover:text-fg"
              >
                <Trash2 size={16} aria-hidden />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setRows((rs) => [...rs, { id: Date.now(), role: "Vị trí khác", salary: "" }])}
            className="inline-flex w-fit cursor-pointer items-center gap-2 text-sm font-semibold text-brand"
          >
            <Plus size={16} aria-hidden /> Thêm vị trí
          </button>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { label: "Công cụ, phần mềm", v: tools, set: setTools },
            { label: "Chi phí quản lý", v: management, set: setManagement },
            { label: "Thuê ngoài bổ sung", v: extra, set: setExtra },
          ].map((f) => (
            <label key={f.label} className="text-sm">
              <span className="mb-1.5 block text-fg-muted">{f.label}</span>
              <input inputMode="numeric" placeholder="VNĐ/tháng" value={pretty(f.v)} onFocus={mark} onChange={(e) => f.set(e.target.value)} className={field} />
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col rounded-block border border-brand/40 bg-surface p-6 sm:p-8 lg:col-span-5" aria-live="polite">
        <p className="font-semibold">2. So sánh</p>
        {options.length > 1 && (
          <label className="mt-4 block text-sm">
            <span className="mb-1.5 block text-fg-muted">Gói Diary Media</span>
            <select value={pkgId} onChange={(e) => setPkgId(e.target.value)} className={field}>
              {options.map((p) => (
                <option key={p.id} value={p.id}>
                  Gói {p.no} · {p.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <dl className="mt-6 flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <dt className="text-fg-muted">Nội bộ (bạn nhập)</dt>
            <dd className="text-2xl font-bold">{formatVnd(inhouse)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <dt className="text-fg-muted">
              Diary Media · {pkg ? `Gói ${pkg.name}` : "—"}
              {pkg?.priceStatus === "draft" && <span className="ml-2 text-[11px] text-amber-200">(giá cần xác nhận)</span>}
            </dt>
            <dd className="text-2xl font-bold">{pkg ? `${formatVnd(diary)}` : "—"}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-fg-muted">Chênh lệch mỗi tháng</dt>
            <dd className={diff > 0 ? "text-2xl font-extrabold text-brand" : "text-2xl font-extrabold"}>
              {inhouse === 0 ? "—" : `${diff > 0 ? "" : "−"}${formatVnd(Math.abs(diff))}`}
            </dd>
          </div>
        </dl>
        <p className="mt-6 text-xs leading-relaxed text-fg-dim">
          Kết quả chỉ dựa trên số bạn nhập và phí dịch vụ của gói đã chọn. Phí gói chưa gồm ngân sách quảng cáo, sản xuất quay chụp thực tế và VAT.
          Phạm vi công việc của từng gói khác với phạm vi một phòng nội bộ — hãy trao đổi để so sánh đúng đầu ra.
        </p>
        <a
          href={consultHref("marketing-thue-ngoai", pkg?.id)}
          data-track="cta_click"
          data-track-label="Máy tính chi phí → tư vấn"
          data-track-package={pkg?.id}
          className="mt-6 inline-flex w-fit items-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-ink hover:bg-brand-light"
        >
          Nhận phương án cho doanh nghiệp của bạn
        </a>
      </div>
    </div>
  );
}
