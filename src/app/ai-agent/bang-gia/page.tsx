import type { Metadata } from "next";
import { site } from "@/lib/site";
import { aiAgentCompare, aiAgentPackages, aiAgentPricingTerms, aiDeployProcess } from "@/content/pricing";
import { aiMetrics } from "@/content/ai";
import { aiFaqs } from "@/content/faqs";
import { consultHref } from "@/content/leads";
import { isVisible } from "@/content/status";
import { ButtonLink } from "@/components/ui";
import { CostSeparation, DraftBanner, DualCta, FaqList, FlowSteps, LandingHero, CompareTable, PricingCards, Section } from "@/components/v2/sections";

const description = `Bảng giá AI Agent của ${site.name}: ba gói triển khai Khởi đầu 2.900.000đ, Tăng trưởng 5.900.000đ, Chuyên sâu 15.000.000đ — kèm quy trình triển khai và các khoản báo riêng.`;

export const metadata: Metadata = {
  title: "Bảng giá AI Agent cho doanh nghiệp",
  description,
  alternates: { canonical: "/ai-agent/bang-gia/" },
  openGraph: { title: `Bảng giá AI Agent — ${site.name}`, description, url: `${site.url}/ai-agent/bang-gia/` },
};

export default function AiPricingPage() {
  const terms = aiAgentPricingTerms.filter((t) => isVisible(t.status));
  return (
    <>
      <LandingHero
        label="Bảng giá · AI Agent"
        title={
          <>
            Trả cho đúng việc
            <br />
            <span className="text-brand-light">AI làm được.</span>
          </>
        }
        lead="Ba gói triển khai từ 2.900.000đ. Giá là gói triển khai theo phạm vi thống nhất, không tự động là phí thuê bao tháng; phí API, quảng cáo và nền tảng ngoài được báo riêng."
        breadcrumbs={[
          { href: "/ai-agent/", label: "AI Agent" },
          { href: "/ai-agent/bang-gia/", label: "Bảng giá" },
        ]}
        gradient="grad-dusk"
        aside={
          <div className="rounded-block border border-white/20 bg-black/25 p-7 text-white backdrop-blur">
            <p className="t-label text-white/75">Khác với Phòng Marketing thuê ngoài</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/85">
              AI Agent là nhân sự AI hỗ trợ đội ngũ của bạn. Phòng Marketing thuê ngoài là đội ngũ người thật làm Marketing cho bạn. Có thể dùng riêng hoặc kết hợp.
            </p>
          </div>
        }
      >
        <ButtonLink href={consultHref("ai-agent")} variant="primary" track="Bảng giá AI · Nhận báo giá">
          Nhận báo giá AI Agent
        </ButtonLink>
      </LandingHero>

      <DraftBanner />

      <Section id="cac-goi" label="Ba hướng triển khai" title="Từ khởi động tới chuyên sâu">
        <PricingCards packages={aiAgentPackages} category="ai-agent" />
      </Section>

      <Section id="so-sanh-goi" label="So sánh" title="So sánh quyền lợi giữa các gói">
        <CompareTable packages={aiAgentPackages} rows={aiAgentCompare} />
      </Section>

      <Section id="trien-khai" label="Triển khai & nghiệm thu" title="Rõ đầu việc, rõ người phụ trách." lead="Mỗi giai đoạn có kết quả cần xác nhận trước khi chuyển bước, hạn chế kỳ vọng sai về năng lực AI và phạm vi công việc.">
        <FlowSteps steps={aiDeployProcess} />
        <div className="mt-8 rounded-block border border-line bg-ink-2/60 p-6">
          <p className="font-semibold">Điều cần đo trong thực tế</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-4">
            {aiMetrics.map((m) => (
              <li key={m} className="rounded-xl border border-line px-4 py-3 text-sm text-fg-muted">
                {m}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-fg-dim">Mục tiêu của AI Agent: giảm đứt gãy trong tư vấn và theo dõi khách — không cam kết doanh thu.</p>
        </div>
      </Section>

      <Section id="dieu-khoan" label="Trước khi ký" title="Thông tin cần làm rõ">
        <dl className="grid gap-3 sm:grid-cols-2">
          {terms.map((t) => (
            <div key={t.label} className="flex flex-col gap-1 rounded-card border border-line bg-ink-2/50 p-5">
              <dt className="font-semibold">{t.label}</dt>
              <dd className="text-sm text-fg-muted">{t.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="chi-phi" label="Minh bạch chi phí" title="Những khoản nằm ngoài phí dịch vụ">
        <CostSeparation />
      </Section>

      <Section id="cau-hoi" label="Câu hỏi thường gặp" title="Về chi phí AI Agent">
        <FaqList faqs={aiFaqs} />
      </Section>

      <DualCta
        title="Biết chính xác chi phí cho doanh nghiệp của bạn"
        lead="Khảo sát nhanh việc nào nên giao cho AI, chúng tôi gửi báo giá ghi rõ từng khoản."
        primary={{ href: consultHref("ai-agent"), label: "Nhận báo giá AI Agent" }}
        secondary={{ href: "/marketing-thue-ngoai/bang-gia/", label: "Xem bảng giá Marketing" }}
      />
    </>
  );
}
