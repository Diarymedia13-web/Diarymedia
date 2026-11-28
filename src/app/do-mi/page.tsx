import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { doMi, doMiLaunchVideo } from "@/content/ai";
import { consultHref } from "@/content/leads";
import { ButtonLink, Container, SectionLabel } from "@/components/ui";
import { CheckList, DualCta, JsonLd, Section, StatusBadge, Breadcrumbs } from "@/components/v2/sections";
import DoMiDemo from "@/components/v2/do-mi-demo";
import LeadForm from "@/components/v2/lead-form";
import VideoFacade from "@/components/v2/video-facade";

const description = `${doMi.name} — AI Agent, Digital Employee do ${site.name} phát triển. ${doMi.tagline} Năng lực tuỳ chỉnh theo dữ liệu và phạm vi triển khai, quản lý bởi con người và hệ thống phân quyền.`;

export const metadata: Metadata = {
  title: "ĐỖ MI — AI Agent, cộng sự số cho doanh nghiệp",
  description,
  alternates: { canonical: "/do-mi/" },
  openGraph: {
    title: `ĐỖ MI — AI Agent · ${site.name}`,
    description,
    url: `${site.url}/do-mi/`,
    images: [{ url: doMi.images.portrait.src, alt: doMi.images.portrait.alt }],
  },
};

export default function DoMiPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "ĐỖ MI — AI Agent",
          applicationCategory: "BusinessApplication",
          description,
          creator: { "@type": "Organization", name: site.legalName, url: site.url },
          image: `${site.url}${doMi.images.portrait.src}`,
        }}
      />

      {/* ---------- Hero chân dung ---------- */}
      <Container size="wide" className="pt-24 sm:pt-28">
        <div className="relative overflow-hidden rounded-hero border border-line bg-[#efe6d8] text-[#2a1710]">
          <div className="grid lg:grid-cols-12">
            <div className="relative order-2 flex flex-col justify-center px-7 py-12 sm:px-12 lg:order-1 lg:col-span-6 lg:py-20">
              <div className="[&_a]:text-[#2a1710]/70 [&_nav]:text-[#2a1710]/60 [&_span[aria-current]]:text-[#2a1710]">
                <Breadcrumbs items={[{ href: "/do-mi/", label: "ĐỖ MI" }]} />
              </div>
              <p className="t-label mt-8 text-[#9a4a26]">Nhân sự AI · Diary Media</p>
              <h1 className="mt-4 text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em]" style={{ fontFamily: "var(--font-display)" }}>
                ĐỖ MI
              </h1>
              <p className="mt-3 text-xl font-bold text-[#9a4a26]" style={{ fontFamily: "var(--font-display)" }}>
                AI Agent — Digital Employee
              </p>
              <p className="mt-1 text-sm text-[#2a1710]/70">{doMi.role}</p>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#2a1710]/80">{doMi.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#trai-nghiem"
                  data-track="demo_request"
                  data-track-label="ĐỖ MI hero · Trải nghiệm"
                  className="inline-flex items-center rounded-full bg-[#2a1710] px-6 py-3 text-sm font-semibold text-[#f5e9dc] hover:bg-[#4a2a1a]"
                >
                  Trải nghiệm ĐỖ MI
                </a>
                <a
                  href={consultHref("ai-agent")}
                  data-track="cta_click"
                  data-track-label="ĐỖ MI hero · Nhân sự AI riêng"
                  className="inline-flex items-center rounded-full border border-[#2a1710]/30 px-6 py-3 text-sm font-semibold hover:border-[#2a1710]"
                >
                  Xây nhân sự AI riêng
                </a>
              </div>
            </div>
            <div className="relative order-1 aspect-square lg:order-2 lg:col-span-6 lg:aspect-auto lg:min-h-[640px]">
              <Image src={doMi.images.glasses.src} alt={doMi.images.glasses.alt} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-top" />
            </div>
          </div>
        </div>
      </Container>

      {/* ---------- Hồ sơ ---------- */}
      <Section id="ho-so" label="Hồ sơ nhân sự AI" title="ĐỖ MI là ai">
        <div className="grid gap-6 lg:grid-cols-12">
          <dl className="grid gap-px overflow-hidden rounded-block border border-line bg-line lg:col-span-7">
            {doMi.profile.map((p) => (
              <div key={p.label} className="grid gap-1 bg-ink-2 p-5 sm:grid-cols-[180px_1fr]">
                <dt className="t-label pt-0.5 text-fg-dim">{p.label}</dt>
                <dd className="font-semibold">{p.value}</dd>
              </div>
            ))}
          </dl>
          <div className="grid grid-cols-3 gap-3 lg:col-span-5">
            {[doMi.images.portrait, doMi.images.profile, doMi.images.full].map((img) => (
              <div key={img.src} className="relative aspect-[3/4] overflow-hidden rounded-card border border-line">
                <Image src={img.src} alt={img.alt} fill sizes="(max-width:1024px) 33vw, 14vw" className="object-cover" />
              </div>
            ))}
            <p className="col-span-3 text-sm leading-relaxed text-fg-muted">
              Tính cách: {doMi.traits.join(" · ").toLowerCase()}. ĐỖ MI là nhân sự AI — khác với DIMO, linh vật thương hiệu của Diary Media.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="nhiem-vu"
        label="Vai trò trong doanh nghiệp"
        title="Những việc ĐỖ MI có thể đảm nhận"
        lead="Nhiệm vụ được cấu hình theo dữ liệu và phạm vi triển khai của từng doanh nghiệp. ĐỖ MI chỉ làm trong phạm vi được cấp quyền."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-block border border-line bg-ink-2/60 p-7">
            <SectionLabel className="mb-4">Nhiệm vụ có thể cấu hình</SectionLabel>
            <CheckList items={doMi.tasks} />
          </div>
          <div className="rounded-block border border-line bg-ink-2/60 p-7">
            <SectionLabel className="mb-4">Khả năng kết nối hệ thống</SectionLabel>
            <ul className="flex flex-col gap-3">
              {doMi.connections.map((c) => (
                <li key={c.name} className="flex items-center justify-between gap-3 border-b border-line pb-3 last:border-0">
                  <span className="text-[15px]">{c.name}</span>
                  <StatusBadge status={c.status} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="phoi-hop" label="Phối hợp với con người" title="ĐỖ MI không làm một mình">
        <div className="grid gap-4 sm:grid-cols-3">
          {doMi.withHumans.map((w, i) => (
            <div key={w.who} className={i === 1 ? "grain relative isolate overflow-hidden rounded-block grad-copper p-7 text-white" : "rounded-block border border-line bg-ink-2/60 p-7"}>
              <p className={i === 1 ? "t-label text-white/80" : "t-label text-brand"}>{w.who}</p>
              <p className="mt-3 text-lg font-semibold leading-snug">{w.does}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="tinh-huong" label="Tình huống ứng dụng" title="ĐỖ MI trong một ngày làm việc">
        <div className="grid gap-4 lg:grid-cols-3">
          {doMi.scenarios.map((s) => (
            <article key={s.title} className="rounded-block border border-line bg-ink-2/60 p-7">
              <h3 className="t-h3">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{s.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="video" label="Video ra mắt" title="Gặp ĐỖ MI" lead="ĐỖ MI là hình tượng trợ lý AI đồng hành cùng doanh nghiệp trong tư vấn khách hàng, chuẩn hoá thông tin và hỗ trợ hoạt động bán hàng.">
        <VideoFacade embed={doMiLaunchVideo.embed} url={doMiLaunchVideo.url} poster={doMi.images.glasses.src} title="Video ra mắt ĐỖ MI" />
      </Section>

      <Container className="mt-24 scroll-mt-28 sm:mt-32" >
        <section id="trai-nghiem" className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel className="mb-5">Trải nghiệm</SectionLabel>
            <h2 className="t-h2">Hội thoại demo</h2>
            <p className="t-lead mb-8 mt-4">Kịch bản minh hoạ — xem cách ĐỖ MI tiếp nhận và chuyển việc.</p>
            <DoMiDemo />
          </div>
          <div className="lg:col-span-6">
            <SectionLabel className="mb-5">Đăng ký</SectionLabel>
            <h2 className="t-h2">Trải nghiệm thật hoặc xây nhân sự AI riêng</h2>
            <div className="mt-8">
              <LeadForm defaultCategory="do-mi" />
            </div>
          </div>
        </section>
      </Container>

      <DualCta
        title="Một cộng sự số cho đội ngũ của bạn"
        lead="ĐỖ MI là bước đầu. Nhân sự AI của doanh nghiệp bạn có thể mang tên, giọng và dữ liệu riêng."
        primary={{ href: consultHref("ai-agent"), label: "Xây dựng nhân sự AI" }}
        secondary={{ href: "/ai-agent/", label: "Tìm hiểu AI Agent" }}
      />
    </>
  );
}
