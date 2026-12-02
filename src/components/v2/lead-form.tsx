"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle, ArrowUpRight, Loader2 } from "lucide-react";
import { site } from "@/lib/site";
import { sendLeadToReach } from "@/lib/reach";
import { readUtm, track } from "@/lib/track";
import { companySizes, leadBudgets, leadCategories } from "@/content/leads";
import { allPackages, productLineCategory, productLineLabel, type ProductLine } from "@/content/pricing";
import { cx } from "@/components/ui";

/**
 * Form tư vấn dùng chung cho mọi nhóm dịch vụ.
 *
 * - Đọc `?dich-vu=` và `?goi=` trên URL để điền sẵn (khách bấm từ bảng giá).
 * - Gửi qua Web3Forms → email (cùng kênh với form liên hệ cũ), rồi Reach.
 * - Chưa cấu hình NEXT_PUBLIC_WEB3FORMS_KEY → báo lỗi rõ ràng, KHÔNG giả lập
 *   trạng thái gửi thành công.
 * - Đo lường chỉ gửi loại dịch vụ / gói, không gửi thông tin cá nhân.
 */

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

const lineOf: Record<string, ProductLine | undefined> = {
  "marketing-thue-ngoai": "marketing",
  "ai-agent": "ai-agent",
  "do-mi": "ai-agent",
  "van-hanh-a-z": "az",
  "thiet-ke-bao-bi": "packaging",
  "san-xuat-media": "production",
  "truyen-thong-fanpage": "social",
  "chuyen-doi-so": "digital",
};

type Status = "idle" | "sending" | "error";

export default function LeadForm({ defaultCategory = "" }: { defaultCategory?: string }) {
  const [category, setCategory] = useState(defaultCategory);
  const [pkg, setPkg] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const c = params.get("dich-vu");
    const g = params.get("goi");
    if (c && leadCategories.some((x) => x.id === c)) setCategory(c);
    if (g && allPackages.some((p) => p.id === g)) {
      setPkg(g);
      const p = allPackages.find((x) => x.id === g);
      if (!c && p) setCategory(productLineCategory[p.line]);
      track("package_select", { package_id: g });
    }
  }, []);

  const packageOptions = useMemo(() => {
    const line = lineOf[category];
    return line ? allPackages.filter((p) => p.line === line) : [];
  }, [category]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!ACCESS_KEY) {
      setStatus("error");
      setMessage(
        `Form chưa được kết nối. Vui lòng gọi ${site.contact.phoneDisplay}, nhắn Zalo hoặc email ${site.contact.email} — chúng tôi phản hồi trong ngày làm việc.`,
      );
      return;
    }

    setStatus("sending");
    setMessage("");
    const categoryLabel = leadCategories.find((c) => c.id === category)?.label ?? "Chưa chọn";
    const pkgObj = allPackages.find((p) => p.id === pkg);
    const utm = readUtm();

    data.append("access_key", ACCESS_KEY);
    data.append("subject", `[${site.name}] Lead mới · ${categoryLabel}${pkgObj ? ` · Gói ${pkgObj.name}` : ""}`);
    data.append("from_name", `Website ${site.name}`);
    data.append("Phân loại lead", categoryLabel);
    data.append("Gói quan tâm", pkgObj ? `${productLineLabel[pkgObj.line]} · Gói ${pkgObj.no} ${pkgObj.name}` : "Chưa chọn");
    data.append("Trang gửi", window.location.pathname);
    data.append("Nguồn khách", Object.entries(utm).map(([k, v]) => `${k}=${v}`).join(" · ") || "Không rõ");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = (await res.json()) as { success?: boolean; message?: string };
      if (!json.success) throw new Error(json.message || "Gửi không thành công");

      track("form_submit", { category, package_id: pkg || undefined, source: utm.utm_source ?? utm.referrer });
      await sendLeadToReach({
        email: String(data.get("Email") ?? ""),
        name: String(data.get("Họ và tên") ?? ""),
        phone: String(data.get("Số điện thoại") ?? ""),
        group: category || "lien-he",
        note: `${categoryLabel}${pkgObj ? ` · ${pkgObj.name}` : ""}`.slice(0, 75),
      });
      form.reset();
      window.location.assign("/thank-you/");
    } catch {
      setStatus("error");
      setMessage(`Không gửi được yêu cầu. Vui lòng thử lại hoặc gọi ${site.contact.phoneDisplay}.`);
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-ink px-4 py-3.5 text-[15px] text-fg placeholder:text-fg-dim transition-colors hover:border-white/20 focus:border-brand focus:outline-none";
  const labelCls = "mb-2 block text-sm font-medium text-fg";

  return (
    <form id="form-tu-van" onSubmit={handleSubmit} className="scroll-mt-28 rounded-block border border-line bg-ink-2 p-6 sm:p-9">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <fieldset>
        <legend className={labelCls}>Bạn quan tâm dịch vụ nào?</legend>
        <div className="flex flex-wrap gap-2">
          {leadCategories.map((c) => (
            <label
              key={c.id}
              className={cx(
                "cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors",
                category === c.id ? "border-brand bg-brand/12 text-brand-light" : "border-line text-fg-muted hover:border-brand/50 hover:text-fg",
              )}
            >
              <input
                type="radio"
                name="Dịch vụ quan tâm"
                value={c.label}
                checked={category === c.id}
                onChange={() => {
                  setCategory(c.id);
                  setPkg("");
                }}
                className="sr-only"
              />
              {c.label}
            </label>
          ))}
        </div>
      </fieldset>

      {packageOptions.length > 0 && (
        <div className="mt-6">
          <label htmlFor="lf-package" className={labelCls}>
            Gói quan tâm
          </label>
          <select id="lf-package" value={pkg} onChange={(e) => setPkg(e.target.value)} className={cx(field, "cursor-pointer")}>
            <option value="">Chưa chọn — cần tư vấn</option>
            {packageOptions.map((p) => (
              <option key={p.id} value={p.id}>
                Gói {p.no} · {p.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lf-name" className={labelCls}>
            Họ và tên <span className="text-brand">*</span>
          </label>
          <input id="lf-name" name="Họ và tên" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="lf-company" className={labelCls}>
            Tên doanh nghiệp
          </label>
          <input id="lf-company" name="Doanh nghiệp" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="lf-phone" className={labelCls}>
            Số điện thoại <span className="text-brand">*</span>
          </label>
          <input id="lf-phone" name="Số điện thoại" type="tel" required inputMode="tel" autoComplete="tel" placeholder="09xx xxx xxx" className={field} />
        </div>
        <div>
          <label htmlFor="lf-email" className={labelCls}>
            Email
          </label>
          <input id="lf-email" name="Email" type="email" autoComplete="email" placeholder="ban@congty.com" className={field} />
        </div>
        <div>
          <label htmlFor="lf-industry" className={labelCls}>
            Ngành nghề
          </label>
          <input id="lf-industry" name="Ngành nghề" placeholder="VD: F&B, nhà phân phối, đặc sản…" className={field} />
        </div>
        <div>
          <label htmlFor="lf-size" className={labelCls}>
            Quy mô doanh nghiệp
          </label>
          <select id="lf-size" name="Quy mô" defaultValue="" className={cx(field, "cursor-pointer")}>
            <option value="">Chọn quy mô</option>
            {companySizes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="lf-budget" className={labelCls}>
            Ngân sách dự kiến
          </label>
          <select id="lf-budget" name="Ngân sách dự kiến" defaultValue="" className={cx(field, "cursor-pointer")}>
            <option value="">Chọn khoảng ngân sách</option>
            {leadBudgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="lf-need" className={labelCls}>
          Nhu cầu và vấn đề đang gặp
        </label>
        <textarea
          id="lf-need"
          name="Nhu cầu và vấn đề"
          rows={4}
          placeholder="Bạn đang muốn đạt điều gì, đang vướng ở đâu, kênh nào đang chạy…"
          className={cx(field, "resize-y")}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="mt-6 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/[0.08] px-4 py-3 text-sm text-red-300">
          <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden />
          {message}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-brand py-1.5 pl-6 pr-1.5 text-sm font-semibold text-brand-ink transition-all hover:bg-brand-light disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Đang gửi…" : "Gửi yêu cầu tư vấn"}
          <span className="flex size-9 items-center justify-center rounded-full bg-brand-ink/85 text-brand-light transition-transform group-hover:rotate-45">
            {status === "sending" ? <Loader2 size={17} className="animate-spin" aria-hidden /> : <ArrowUpRight size={17} strokeWidth={2.4} aria-hidden />}
          </span>
        </button>
        <a href={site.contact.zalo} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-brand underline-offset-4 hover:underline">
          Hoặc nhắn Zalo {site.contact.phoneDisplay}
        </a>
      </div>
      <p className="mt-5 text-xs text-fg-dim">
        Thông tin chỉ dùng để Diary Media liên hệ tư vấn. Xem{" "}
        <a href="/chinh-sach-bao-mat/" className="underline">
          chính sách bảo mật
        </a>
        .
      </p>
    </form>
  );
}
