import type { Metadata } from "next";
import { site } from "@/lib/site";
import { confirmedFromPrice, marketingClientRole, marketingCompare, marketingPackages, marketingTerms } from "@/content/pricing";
import { marketingFaqs } from "@/content/faqs";
import { consultHref } from "@/content/leads";
import { formatVnd } from "@/content/status";
import { ButtonLink } from "@/components/ui";
import {
  CostSeparation,
  DraftBanner,
  DualCta,
  FaqList,
  LandingHero,
  CompareTable,
  PricingCards,
  Section,
} from "@/components/v2/sections";

const from = confirmedFromPrice("marketing");
const description = `Bảng giá Phòng Marketing thuê ngoài của ${site.name}${from ? `: chỉ từ ${formatVnd(from)}/tháng` : ""}. So sánh quyền lợi ba gói Cơ bản, Tăng trưởng, Đồng hành và các khoản chi phí tách bạch.`;

export const metadata: Metadata = {
  title: "Bảng giá Phòng Marketing thuê ngoài",
  description,
  alternates: { canonical: "/marketing-thue-ngoai/bang-gia/" },
  openGraph: { title: `Bảng giá Phòng Marketing thuê ngoài — ${site.name}`, description, url: `${site.url}/marketing-thue-ngoai/bang-gia/` },
};

export default function MarketingPricingPage() {
  return (
    <>
      <LandingHero
        label="Bảng giá · Phòng Marketing thuê ngoài"
        title={
          <>
            Chi phí rõ ràng.
            <br />
            <span className="text-brand-light">Đầu ra rõ ràng.</span>
          </>
        }
        lead={
          from ? (
            <>Chỉ từ {formatVnd(from)}/tháng. Mỗi gói ghi rõ số lượng đầu ra và phạm vi vận hành; ngân sách quảng cáo và sản xuất thực tế tách riêng.</>
          ) : (
            "Mỗi gói ghi rõ số lượng đầu ra và phạm vi vận hành; ngân sách quảng cáo và sản xuất thực tế tách riêng."
          )
        }
        breadcrumbs={[
          { href: "/marketing-thue-ngoai/", label: "Marketing thuê ngoài" },
          { href: "/marketing-thue-ngoai/bang-gia/", label: "Bảng giá" },
        ]}
        gradient="grad-copper"
        aside={
          <div className="rounded-block border border-white/20 bg-black/20 p-7 text-white backdrop-blur">
            <p className="t-label text-white/75">Giá đã gồm</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/85">Phí vận hành Marketing của đội ngũ theo phạm vi gói.</p>
            <p className="t-label mt-6 text-white/75">Giá chưa gồm</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/85">Ngân sách quảng cáo, quay chụp thực tế có ekip, chi phí nền tảng bên thứ ba, thuế VAT.</p>
          </div>
        }
      >
        <ButtonLink href={consultHref("marketing-thue-ngoai")} variant="primary" track="Bảng giá MKT · Nhận tư vấn chọn gói">
          Nhận tư vấn chọn gói
        </ButtonLink>
      </LandingHero>

      <DraftBanner />

      <Section id="cac-goi" label="Ba gói dịch vụ" title="Chọn gói theo giai đoạn của doanh nghiệp">
        <PricingCards packages={marketingPackages} category="marketing-thue-ngoai" />
      </Section>

      <Section id="so-sanh-goi" label="So sánh" title="So sánh quyền lợi giữa các gói">
        <CompareTable packages={marketingPackages} rows={marketingCompare} />
        <p className="mt-4 text-sm text-fg-dim">
          Khối lượng là tổng mỗi tháng, không nhân theo số kênh. Phạm vi cuối cùng được ghi trong hợp đồng.
        </p>
      </Section>

      <Section id="quy-uoc" label="Quy ước thực thi" title="Rõ người phụ trách. Rõ việc được bàn giao.">
        <ul className="grid gap-3 sm:grid-cols-2">
          {marketingTerms.map((t) => (
            <li key={t} className="rounded-card border border-line bg-ink-2/50 p-5 text-sm leading-relaxed text-fg-muted">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-fg-dim">
          <span className="font-semibold text-fg-muted">Vai trò doanh nghiệp · </span>
          {marketingClientRole}
        </p>
      </Section>

      <Section id="chi-phi" label="Minh bạch chi phí" title="Những khoản nằm ngoài phí dịch vụ">
        <CostSeparation />
        <p className="mt-6 text-sm text-fg-dim">Báo giá tham khảo ngày 26/11/2026. Website không công bố ưu đãi, giảm giá hay cam kết doanh thu.</p>
      </Section>

      <Section id="cau-hoi" label="Câu hỏi thường gặp" title="Về chi phí và phạm vi">
        <FaqList faqs={marketingFaqs} />
      </Section>

      <DualCta
        title="Chưa chắc gói nào hợp?"
        lead="Kể cho chúng tôi nghe mục tiêu và nguồn lực hiện có. Chúng tôi đề xuất gói và phạm vi phù hợp."
        primary={{ href: consultHref("marketing-thue-ngoai"), label: "Nhận tư vấn chọn gói" }}
        secondary={{ href: "/marketing-thue-ngoai/#tinh-chi-phi", label: "Tính chi phí phòng Marketing" }}
      />
    </>
  );
}
