import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { agentFlow, aiAdsResearch, aiDepartment, aiProblems, aiTypes, doMi, governance, productJourney } from "@/content/ai";
import { aiAgentPackages } from "@/content/pricing";
import { aiFaqs } from "@/content/faqs";
import { consultHref } from "@/content/leads";
import { ButtonLink, Container, SectionLabel } from "@/components/ui";
import { DraftBanner, DualCta, FaqList, FlowSteps, JsonLd, LandingHero, PricingCards, Section } from "@/components/v2/sections";

const description =
  "Diary Media xây dựng AI Agent cho doanh nghiệp: nhân sự AI nhận nhiệm vụ, hiểu bối cảnh, dùng công cụ được cấp quyền và báo cáo lại — phối hợp cùng đội ngũ, có người duyệt mọi việc nhạy cảm.";

export const metadata: Metadata = {
  title: "AI Agent cho doanh nghiệp — Xây dựng đội ngũ AI",
  description,
  alternates: { canonical: "/ai-agent/" },
  openGraph: { title: `AI Agent cho doanh nghiệp — ${site.name}`, description, url: `${site.url}/ai-agent/`, images: [{ url: doMi.images.glasses.src }] },
};

export default function AiAgentPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "AI Agent cho doanh nghiệp",
          serviceType: "Xây dựng AI Agent, nhân sự AI, AI Automation",
          provider: { "@type": "Organization", name: site.legalName, url: site.url },
          areaServed: "VN",
          description,
        }}
      />

      <LandingHero
        label="AI Agent cho doanh nghiệp"
        title={
          <>
            Xây dựng đội ngũ AI
            <br />
            <span className="text-brand-light">cho doanh nghiệp của bạn.</span>
          </>
        }
        lead="Không chỉ là chatbot trả lời câu hỏi. Diary Media phát triển các giải pháp AI Agent có khả năng hỗ trợ thực hiện nhiệm vụ, kết nối dữ liệu và phối hợp cùng đội ngũ doanh nghiệp."
        breadcrumbs={[{ href: "/ai-agent/", label: "AI Agent" }]}
        image={doMi.images.glasses.src}
        imageAlt={doMi.images.glasses.alt}
        gradient="grad-dusk"
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={consultHref("ai-agent")} variant="primary" track="AI Hero · Xây dựng đội ngũ AI">
            Xây dựng đội ngũ AI
          </ButtonLink>
          <ButtonLink href="/do-mi/" variant="outline" track="AI Hero · Khám phá ĐỖ MI">
            Khám phá ĐỖ MI
          </ButtonLink>
        </div>
      </LandingHero>

      <DraftBanner />

      <Section id="bai-toan" label="Bài toán" title="Doanh nghiệp không thiếu việc. Doanh nghiệp thiếu người làm kịp.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {aiProblems.map((p) => (
            <li key={p} data-reveal data-reveal-group="ai-pain" className="rounded-card border border-line bg-ink-2/50 p-5 text-[15px] leading-relaxed text-fg-muted">
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="cach-lam-viec"
        label="AI Agent làm việc thế nào"
        title="Như một nhân sự được giao việc"
        lead="Agent chỉ dùng công cụ và dữ liệu được cấp quyền. Việc nào có rủi ro — chi tiền, cam kết, gửi ra ngoài — luôn dừng lại chờ người duyệt."
      >
        <FlowSteps steps={agentFlow} />
      </Section>

      <Section id="phan-biet" label="Phân biệt" title="Chatbot, Assistant, Agent, Multi-Agent">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aiTypes.map((t, i) => (
            <article
              key={t.name}
              className={
                i === 2
                  ? "grain relative isolate overflow-hidden rounded-block grad-copper p-6 text-white"
                  : "rounded-block border border-line bg-ink-2/60 p-6"
              }
            >
              <h3 className="t-h3">{t.name}</h3>
              <p className={i === 2 ? "mt-2 text-sm font-semibold text-white/90" : "mt-2 text-sm font-semibold text-brand-light"}>{t.analogy}</p>
              <p className={i === 2 ? "mt-4 text-sm leading-relaxed text-white/85" : "mt-4 text-sm leading-relaxed text-fg-muted"}>{t.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* ---------- ĐỖ MI ---------- */}
      <Container className="mt-24 sm:mt-32">
        <div className="grid items-center gap-10 overflow-hidden rounded-hero border border-line bg-ink-2/60 p-6 sm:p-10 lg:grid-cols-12">
          <div className="relative aspect-square overflow-hidden rounded-block lg:col-span-5">
            <Image src={doMi.images.portrait.src} alt={doMi.images.portrait.alt} fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
          </div>
          <div className="lg:col-span-7">
            <SectionLabel className="mb-4">Nhân sự AI đại diện</SectionLabel>
            <h2 className="t-h2">ĐỖ MI — AI Agent</h2>
            <p className="t-lead mt-4">{doMi.tagline}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {doMi.traits.map((t) => (
                <li key={t} className="rounded-full border border-brand/40 px-3 py-1 text-sm text-brand-light">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/do-mi/" variant="solid" track="AI · Gặp ĐỖ MI">
                Gặp ĐỖ MI
              </ButtonLink>
              <ButtonLink href="/ai-agent/demo/" variant="outline-ink" track="AI · Xem demo">
                Xem hội thoại demo
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>

      <Section
        id="phong-ban-ai"
        label="Hệ sinh thái phòng ban AI"
        title="Tám nhân sự AI chuyên môn"
        lead="Danh mục giải pháp cấu hình riêng cho từng doanh nghiệp, theo dữ liệu và hệ thống của bạn — không phải phần mềm đóng gói sẵn."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aiDepartment.map((a) => (
            <article key={a.id} data-reveal data-reveal-group="dept" className="rounded-card border border-line bg-ink-2/60 p-5">
              <h3 className="text-[17px] font-bold" style={{ fontFamily: "var(--font-display)" }}>
                {a.name}
              </h3>
              <ul className="mt-3 flex flex-col gap-1.5 text-sm text-fg-muted">
                {a.tasks.slice(0, 4).map((t) => (
                  <li key={t}>· {t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink href="/ai-agent/giai-phap-doanh-nghiep/" variant="outline-ink" track="AI · Xem phòng ban AI">
            Xem giải pháp theo phòng ban và ngành nghề
          </ButtonLink>
        </div>
      </Section>

      <Section
        id="quan-tri"
        label="Quản trị & bảo mật"
        title="AI có quyền hạn rõ ràng"
        lead="Đây là yêu cầu thiết kế bắt buộc cho mọi Agent do Diary Media xây dựng. Phạm vi bảo mật cụ thể được ghi trong hợp đồng triển khai."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {governance.map((g) => (
            <div key={g.title} className="rounded-card border border-line bg-ink-2/50 p-5">
              <p className="font-semibold">{g.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{g.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="hanh-trinh" label="Hành trình sản phẩm" title="Bắt đầu ở cấp độ phù hợp" lead="Không bắt buộc đi theo thứ tự. Bạn có thể bắt đầu ở bất kỳ cấp độ nào và mở rộng khi cần.">
        <div className="grid gap-4 lg:grid-cols-3">
          {productJourney.map((j, i) => (
            <Link
              key={j.title}
              href={j.href}
              className="group relative flex flex-col rounded-block border border-line bg-ink-2/60 p-7 transition-colors hover:border-brand/50"
            >
              <p className="t-label text-brand">{j.level}</p>
              <h3 className="t-h3 mt-3">{j.title}</h3>
              <p className="mt-3 text-sm font-semibold text-fg">{j.who}</p>
              <p className="mt-2 flex-1 text-sm text-fg-muted">{j.body}</p>
              <ArrowUpRight className="mt-6 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={20} aria-hidden />
              {i < productJourney.length - 1 && <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-brand/50 lg:block" aria-hidden />}
            </Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-fg-dim">AI Agent → AI hỗ trợ Marketing → Đội ngũ Marketing thuê ngoài → Hệ sinh thái vận hành doanh nghiệp.</p>
      </Section>

      <Section id="bang-gia" label="Bảng giá AI Agent" title="Chọn đúng mức đầu tư" lead="Ba gói triển khai theo phạm vi thống nhất — không tự động là phí thuê bao tháng. Phí API, quảng cáo và nền tảng ngoài được báo riêng.">
        <PricingCards packages={aiAgentPackages} category="ai-agent" />
        <div className="mt-8">
          <ButtonLink href="/ai-agent/bang-gia/" variant="outline-ink" track="AI · Xem bảng giá chi tiết">
            Xem bảng giá và điều khoản
          </ButtonLink>
        </div>
      </Section>

      <Section
        id="ai-ads"
        label="Nghiên cứu & phát triển"
        title="AI Ads & AI Acquisition"
        lead="Diary Media đang nghiên cứu cách khách hàng tìm kiếm qua công cụ AI và cách AI hỗ trợ quảng cáo, tìm khách. Đây là năng lực nghiên cứu, chưa phải dịch vụ thương mại đóng gói."
      >
        <ul className="flex flex-wrap gap-2">
          {aiAdsResearch.topics.map((t) => (
            <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-fg-muted">
              {t}
            </li>
          ))}
        </ul>
        <ol className="mt-8 flex flex-wrap items-center gap-2 text-sm">
          {aiAdsResearch.pipeline.map((p, i) => (
            <li key={p} className="flex items-center gap-2">
              <span className="rounded-lg border border-brand/40 bg-brand/10 px-3 py-1.5 font-semibold text-brand-light">{p}</span>
              {i < aiAdsResearch.pipeline.length - 1 && <span className="text-fg-dim">→</span>}
            </li>
          ))}
        </ol>
        <p className="mt-6 text-xs text-fg-dim">
          Diary Media không phải đối tác chính thức của OpenAI, Meta, Google hay Zalo. Khả năng chạy quảng cáo trên các nền tảng AI tại Việt Nam phụ thuộc
          điều kiện thực tế của từng nền tảng và chưa được xác minh.
        </p>
      </Section>

      <Section id="cau-hoi" label="Câu hỏi thường gặp" title="Về AI Agent">
        <FaqList faqs={aiFaqs} />
      </Section>

      <DualCta
        title="Bắt đầu đội ngũ AI của bạn"
        lead="Một buổi khảo sát để xác định việc nào nên giao cho AI, việc nào giữ cho người — và chi phí thật sự."
        primary={{ href: consultHref("ai-agent"), label: "Xây dựng nhân sự AI" }}
        secondary={{ href: "/ai-agent/demo/", label: "Trải nghiệm demo ĐỖ MI" }}
      />
    </>
  );
}
