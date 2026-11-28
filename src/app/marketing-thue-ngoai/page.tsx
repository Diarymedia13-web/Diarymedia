import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import {
  inhouseComparison,
  managementSystem,
  marketingMetrics,
  marketingPains,
  marketingProcess,
  marketingSpecialties,
  conversionFunnel,
  measurementMindset,
  operatingModel,
  supportRoles,
} from "@/content/marketing";
import { confirmedFromPrice, marketingClientRole, marketingPackages } from "@/content/pricing";
import { marketingFaqs } from "@/content/faqs";
import { consultHref } from "@/content/leads";
import { formatVnd } from "@/content/status";
import { ButtonLink, Container, SectionLabel } from "@/components/ui";
import {
  CheckList,
  CostSeparation,
  DraftBanner,
  DualCta,
  FaqList,
  FlowSteps,
  JsonLd,
  LandingHero,
  PricingCards,
  Section,
} from "@/components/v2/sections";
import { HumanAiModel } from "@/components/v2/diagrams";
import CostCalculator from "@/components/v2/cost-calculator";
import LeadForm from "@/components/v2/lead-form";

const from = confirmedFromPrice("marketing");
const title = "Phòng Marketing thuê ngoài cho doanh nghiệp";
const description = `Sở hữu đội ngũ Marketing đa chuyên môn — chiến lược, nội dung, thiết kế, video, quảng cáo và đo lường — qua một đầu mối quản lý${from ? `, chỉ từ ${formatVnd(from)}/tháng` : ""}. Con người dẫn dắt, AI Agent tăng tốc.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/marketing-thue-ngoai/" },
  openGraph: { title: `${title} — ${site.name}`, description, url: `${site.url}/marketing-thue-ngoai/`, images: [{ url: "/images/team-01.webp" }] },
};

export default function MarketingOutsourcePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Phòng Marketing thuê ngoài",
          serviceType: "Dịch vụ Marketing thuê ngoài",
          provider: { "@type": "Organization", name: site.legalName, url: site.url },
          areaServed: "VN",
          description,
          ...(from ? { offers: { "@type": "Offer", priceCurrency: "VND", price: from, description: "Giá khởi điểm mỗi tháng, gói Cơ bản" } } : {}),
        }}
      />

      <LandingHero
        label="Phòng Marketing thuê ngoài · Diary Media"
        title={
          <>
            Cả phòng Marketing.
            <br />
            <span className="text-brand-light">Không cần tuyển cả phòng.</span>
          </>
        }
        lead={
          <>
            Sở hữu đội ngũ Marketing đa chuyên môn, từ chiến lược, nội dung, thiết kế, video đến quảng cáo và đo lường hiệu quả, với chi phí chỉ
            từ một nhân sự.
          </>
        }
        breadcrumbs={[{ href: "/marketing-thue-ngoai/", label: "Marketing thuê ngoài" }]}
        image="/images/team-01.webp"
        imageAlt="Đội ngũ Diary Media tại một buổi ghi hình"
      >
        {from && (
          <p className="mb-6 inline-flex items-baseline gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-white backdrop-blur">
            <span className="text-sm">Chỉ từ</span>
            <span className="text-2xl font-extrabold" style={{ fontFamily: "var(--font-display)" }}>
              {formatVnd(from)}
            </span>
            <span className="text-sm">/tháng</span>
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={consultHref("marketing-thue-ngoai")} variant="primary" track="Hero · Xây dựng phòng Marketing">
            Xây dựng phòng Marketing của bạn
          </ButtonLink>
          <ButtonLink href="/marketing-thue-ngoai/bang-gia/" variant="outline" track="Hero · Xem bảng giá Marketing">
            Xem bảng giá và quyền lợi
          </ButtonLink>
        </div>
        <p className="mt-5 text-xs text-white/70">Đội ngũ thật làm việc · Một đầu mối phụ trách · Báo cáo nghiệm thu rõ ràng</p>
      </LandingHero>

      <DraftBanner />

      {/* ---------- Nỗi đau ---------- */}
      <Section
        id="van-de"
        label="Bạn có đang gặp"
        title={
          <>
            Một người không thể
            <br />
            gánh cả phòng Marketing
          </>
        }
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          {marketingPains.map((p, i) => (
            <li key={p} data-reveal data-reveal-group="pain" className="flex gap-4 rounded-card border border-line bg-ink-2/50 p-5">
              <span className="t-label pt-1 text-brand">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[15px] leading-relaxed text-fg-muted">{p}</span>
            </li>
          ))}
        </ul>
        <p
          className="mt-10 max-w-3xl text-[clamp(1.4rem,2.6vw,2rem)] font-bold leading-snug tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
          data-reveal
        >
          Doanh nghiệp không nhất thiết phải tuyển thêm người.{" "}
          <span className="text-gradient-brand">Doanh nghiệp cần một hệ thống Marketing hoạt động hiệu quả.</span>
        </p>
      </Section>

      {/* ---------- Mô hình ---------- */}
      <Section
        id="mo-hinh"
        label="Mô hình vận hành"
        title="Một đầu mối. Một chiến lược. Một mục tiêu tăng trưởng."
        lead="Bạn làm việc với một người quản lý dự án. Phía sau là đội ngũ chuyên môn và AI Agent, vận hành theo kế hoạch chung và báo cáo bằng số liệu."
      >
        <FlowSteps steps={operatingModel} />
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-fg-dim">
          <span className="font-semibold text-fg-muted">Vai trò doanh nghiệp · </span>
          {marketingClientRole}
        </p>
      </Section>

      {/* ---------- Phễu chuyển đổi ---------- */}
      <Section
        id="chuyen-doi"
        label="Từ nhận biết đến khách hàng"
        title={
          <>
            Không chỉ làm cho đẹp.
            <br />
            <span className="text-gradient-brand">Làm để khách đi tiếp.</span>
          </>
        }
        lead="Một kế hoạch marketing tốt cần điểm nối giữa nội dung, quảng cáo, hội thoại và dữ liệu bán hàng."
      >
        <FlowSteps steps={conversionFunnel} />
        <p className="mt-6 max-w-3xl rounded-card border border-line bg-ink-2/50 p-5 text-sm leading-relaxed text-fg-muted">
          <span className="font-semibold text-fg">Tư duy đo lường · </span>
          {measurementMindset}
        </p>
      </Section>

      {/* ---------- 5 chuyên môn ---------- */}
      <Section id="chuyen-mon" label="Năm chuyên môn cốt lõi" title="Đủ chuyên môn của một phòng Marketing">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {marketingSpecialties.map((s, i) => (
            <article
              key={s.no}
              data-reveal
              data-reveal-group="spec"
              className={i === 0 ? "grain relative isolate overflow-hidden rounded-block grad-copper p-7 text-white lg:row-span-2" : "rounded-block border border-line bg-ink-2/60 p-7"}
            >
              <p className={i === 0 ? "t-label text-white/80" : "t-label text-brand"}>
                {s.no} · {s.en}
              </p>
              <h3 className="t-h3 mt-3">{s.title}</h3>
              <CheckList items={s.items} className="mt-5" tone={i === 0 ? "light" : "brand"} />
            </article>
          ))}
          <article className="rounded-block border border-dashed border-line p-7">
            <p className="t-label text-fg-dim">Hỗ trợ khi phạm vi cần</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {supportRoles.map((r) => (
                <li key={r} className="rounded-full border border-line px-3 py-1 text-[13px] text-fg-muted">
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-fg-dim">
              Không phải gói nào cũng có đủ các vị trí này. Nhân sự và đầu ra được ghi rõ trong bảng báo giá của từng gói.
            </p>
          </article>
        </div>
      </Section>

      {/* ---------- Người × AI ---------- */}
      <Section
        id="ket-hop-ai"
        label="Human Creativity × AI Intelligence"
        title={
          <>
            Con người dẫn dắt. AI tăng tốc.
            <br />
            Hệ thống kiểm soát.
          </>
        }
        lead="AI không thay thế đội ngũ — AI giúp đội ngũ làm được nhiều hơn. Mọi nội dung vẫn do người chịu trách nhiệm duyệt trước khi ra ngoài. Nếu doanh nghiệp cần AI Agent riêng (tự động hoá tư vấn), giải pháp được tư vấn bổ sung theo báo giá riêng."
      >
        <HumanAiModel />
      </Section>

      {/* ---------- So sánh ---------- */}
      <Section
        id="so-sanh"
        label="Nội bộ hay thuê ngoài"
        title="Mỗi mô hình hợp với một giai đoạn"
        lead="Phòng Marketing nội bộ có lợi thế lớn về hiểu doanh nghiệp. Thuê ngoài có lợi thế về chuyên môn và tốc độ. Nhiều doanh nghiệp kết hợp cả hai."
      >
        <div className="overflow-x-auto rounded-block border border-line">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="sr-only">So sánh phòng Marketing nội bộ và thuê ngoài</caption>
            <thead>
              <tr className="bg-surface/70">
                <th scope="col" className="p-4 text-fg-muted">
                  Tiêu chí
                </th>
                <th scope="col" className="p-4">
                  Phòng Marketing nội bộ
                </th>
                <th scope="col" className="p-4 text-brand-light">
                  Phòng Marketing thuê ngoài
                </th>
              </tr>
            </thead>
            <tbody>
              {inhouseComparison.map((r) => (
                <tr key={r.criterion} className="border-t border-line align-top">
                  <th scope="row" className="p-4 font-semibold">
                    {r.criterion}
                  </th>
                  <td className="p-4 text-fg-muted">{r.inhouse}</td>
                  <td className="p-4 text-fg-muted">{r.outsource}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ---------- Máy tính chi phí ---------- */}
      <Section
        id="tinh-chi-phi"
        label="Công cụ"
        title="Tính chi phí phòng Marketing của bạn"
        lead="Nhập chi phí thực tế của đội ngũ hiện tại để so sánh với phí dịch vụ. Chúng tôi không điền sẵn con số nào thay bạn."
      >
        <CostCalculator />
      </Section>

      {/* ---------- Quy trình ---------- */}
      <Section id="quy-trinh" label="Quy trình vận hành" title="Sáu bước, lặp lại mỗi chu kỳ">
        <FlowSteps steps={marketingProcess} numbered={false} />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-block border border-line bg-ink-2/60 p-7">
            <SectionLabel className="mb-4">Hệ thống quản lý</SectionLabel>
            <CheckList items={managementSystem} className="sm:columns-2 sm:block [&>li]:mb-2.5" />
          </div>
          <div className="rounded-block border border-line bg-ink-2/60 p-7">
            <SectionLabel className="mb-4">Chỉ số có thể theo dõi</SectionLabel>
            <ul className="flex flex-wrap gap-2">
              {marketingMetrics.map((m) => (
                <li key={m} className="rounded-full border border-line px-3 py-1 text-[13px] text-fg-muted">
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-fg-dim">
              Chỉ số được chọn theo mục tiêu và phạm vi từng gói. Diary Media không cam kết kết quả kinh doanh nằm ngoài phạm vi kiểm soát của dịch vụ.
            </p>
          </div>
        </div>
      </Section>

      {/* ---------- Bảng giá ---------- */}
      <Section
        id="bang-gia"
        label="Bảng giá"
        title="Ba gói, mở rộng theo nhu cầu"
        lead="Chọn gói phù hợp giai đoạn hiện tại. Nâng gói khi doanh nghiệp cần thêm đầu ra."
      >
        <PricingCards packages={marketingPackages} category="marketing-thue-ngoai" />
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink href="/marketing-thue-ngoai/bang-gia/" variant="outline-ink" track="Xem so sánh chi tiết gói Marketing">
            Xem so sánh chi tiết và chi phí
          </ButtonLink>
        </div>
      </Section>

      <Section id="chi-phi" label="Minh bạch chi phí" title="Phí dịch vụ tách bạch với các khoản khác">
        <CostSeparation />
      </Section>

      <Section id="cau-hoi" label="Câu hỏi thường gặp" title="Trước khi thuê phòng Marketing">
        <FaqList faqs={marketingFaqs} />
      </Section>

      <Container className="mt-24 sm:mt-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel className="mb-5">Bắt đầu</SectionLabel>
            <h2 className="t-h2">Xây dựng phòng Marketing của bạn</h2>
            <p className="t-lead mt-5">
              Gửi thông tin, chúng tôi liên hệ trong ngày làm việc để khảo sát hiện trạng và đề xuất gói phù hợp.
            </p>
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-block border border-line lg:block">
              <Image src="/images/bts/bts-21.webp" alt="Ekip Diary Media làm việc tại văn phòng khách hàng" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <LeadForm defaultCategory="marketing-thue-ngoai" />
          </div>
        </div>
      </Container>

      <DualCta
        title="Thuê phòng Marketing, hay bắt đầu với AI Agent?"
        lead="Hai hướng có thể dùng độc lập hoặc kết hợp. Chúng tôi giúp bạn chọn đúng điểm bắt đầu."
        primary={{ href: consultHref("marketing-thue-ngoai"), label: "Thuê phòng Marketing" }}
        secondary={{ href: "/ai-agent/", label: "Khám phá AI Agent" }}
      />
    </>
  );
}
