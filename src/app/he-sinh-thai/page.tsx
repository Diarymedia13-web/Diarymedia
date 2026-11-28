import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { ecosystemGroups, pillars } from "@/content/ecosystem";
import { aiAdsResearch } from "@/content/ai";
import { consultHref } from "@/content/leads";
import { ButtonLink, Container, SectionLabel } from "@/components/ui";
import { CheckList, DualCta, JsonLd, LandingHero, Section } from "@/components/v2/sections";
import { EcosystemMap } from "@/components/v2/diagrams";

const description =
  "Hệ sinh thái Diary Media: DIARY CREATIVE, DIARY MARKETING, DIARY TECHNOLOGY, DIARY GROWTH và DIARY COMMERCE — từ xây dựng thương hiệu đến vận hành và tăng trưởng doanh nghiệp.";

export const metadata: Metadata = {
  title: "Hệ sinh thái DIARY — Creative · Technology · Business",
  description,
  alternates: { canonical: "/he-sinh-thai/" },
  openGraph: { title: `Hệ sinh thái DIARY — ${site.name}`, description, url: `${site.url}/he-sinh-thai/` },
};

export default function EcosystemPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Hệ sinh thái DIARY",
          url: `${site.url}/he-sinh-thai/`,
          description,
          inLanguage: "vi-VN",
          isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
        }}
      />

      <LandingHero
        label="Hệ sinh thái DIARY · Creative · Technology · Business"
        title={
          <>
            Một hệ sinh thái.
            <br />
            <span className="text-brand-light">Từ thương hiệu tới tăng trưởng.</span>
          </>
        }
        lead="Không chỉ xây dựng hình ảnh, chúng tôi xây dựng năng lực tăng trưởng cho doanh nghiệp — từ chiến lược truyền thông đến hệ thống vận hành."
        breadcrumbs={[{ href: "/he-sinh-thai/", label: "Hệ sinh thái" }]}
        gradient="grad-fire"
        aside={
          <ul className="grid gap-3">
            {pillars.map((p) => (
              <li key={p.key} className="rounded-card border border-white/20 bg-black/20 p-5 text-white backdrop-blur">
                <p className="t-label text-white/70">{p.en}</p>
                <p className="mt-1 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                  {p.title}
                </p>
              </li>
            ))}
          </ul>
        }
      >
        <ButtonLink href={consultHref("giai-phap-tong-the")} variant="primary" track="Hệ sinh thái · Tư vấn tổng thể">
          Tư vấn giải pháp tổng thể
        </ButtonLink>
      </LandingHero>

      <Section
        id="so-do"
        label="Sơ đồ hệ sinh thái"
        title="Năm nhóm năng lực quanh một trung tâm"
        lead="Các tên dưới đây là nhóm năng lực của Diary Media, không phải công ty con hay pháp nhân độc lập. Doanh nghiệp có thể dùng một nhóm hoặc kết hợp nhiều nhóm."
      >
        <EcosystemMap />
      </Section>

      <Section id="nang-luc" label="Chi tiết năng lực" title="Mỗi nhóm làm gì">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ecosystemGroups.map((g) => (
            <Link key={g.name} href={g.href} className="group flex flex-col rounded-block border border-line bg-ink-2/60 p-7 transition-colors hover:border-brand/50">
              <p className="text-sm font-extrabold tracking-wide text-brand-light" style={{ fontFamily: "var(--font-display)" }}>
                {g.name}
              </p>
              <h3 className="t-h3 mt-2">{g.tagline}</h3>
              <CheckList items={g.items} className="mt-5 flex-1" />
              <ArrowUpRight size={20} className="mt-6 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          ))}
        </div>
      </Section>

      <Section
        id="ai-ads"
        label="DIARY GROWTH · Nghiên cứu"
        title="AI Ads & AI Acquisition"
        lead="Năng lực nghiên cứu và phát triển — tách biệt với các dịch vụ đang vận hành thương mại."
      >
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          {aiAdsResearch.pipeline.map((p, i) => (
            <li key={p} className="flex items-center gap-2">
              <span className="rounded-lg border border-brand/40 bg-brand/10 px-3 py-1.5 font-semibold text-brand-light">{p}</span>
              {i < aiAdsResearch.pipeline.length - 1 && <span className="text-fg-dim">→</span>}
            </li>
          ))}
        </ol>
      </Section>

      <Container className="mt-24 sm:mt-32">
        <div className="rounded-block border border-line bg-ink-2/50 p-7 sm:p-9">
          <SectionLabel className="mb-3">Tư liệu dự án</SectionLabel>
          <p className="max-w-3xl text-[15px] leading-relaxed text-fg-muted">
            Mô hình hợp tác trước đây giữa Diary Media và HTX Quê Hương Xanh được lưu lại tại khu vực dự án.
          </p>
          <div className="mt-5">
            <ButtonLink href="/du-an/hop-tac-htx-que-huong-xanh/" variant="ghost">
              Xem tư liệu dự án
            </ButtonLink>
          </div>
        </div>
      </Container>

      <DualCta
        title="Bắt đầu từ nhóm năng lực bạn cần nhất"
        lead="Thuê phòng Marketing, xây nhân sự AI, hay sản xuất một chiến dịch — chúng tôi giúp bạn chọn đúng điểm bắt đầu."
        primary={{ href: consultHref("marketing-thue-ngoai"), label: "Thuê phòng Marketing" }}
        secondary={{ href: consultHref("ai-agent"), label: "Xây dựng nhân sự AI" }}
      />
    </>
  );
}
