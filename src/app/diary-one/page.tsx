import type { Metadata } from "next";
import { site } from "@/lib/site";
import { diaryOneModules } from "@/content/ai";
import { featureStatusMeta, type FeatureStatus } from "@/content/status";
import { consultHref } from "@/content/leads";
import { ButtonLink } from "@/components/ui";
import { DualCta, JsonLd, LandingHero, Section, StatusBadge } from "@/components/v2/sections";
import { ConnectionChain, DashboardPreview } from "@/components/v2/diagrams";

const description =
  "DIARY ONE — hệ điều hành doanh nghiệp do Diary Media nghiên cứu và phát triển: tập trung AI, dữ liệu, nhân sự và quy trình vào một hệ thống. Đang vận hành nội bộ tại Diary Media; trạng thái từng phân hệ được ghi rõ.";

export const metadata: Metadata = {
  title: "DIARY ONE — Hệ điều hành vận hành doanh nghiệp",
  description,
  alternates: { canonical: "/diary-one/" },
  openGraph: { title: `DIARY ONE — ${site.name}`, description, url: `${site.url}/diary-one/` },
};

const order: FeatureStatus[] = ["live", "pilot", "building", "on-request"];

export default function DiaryOnePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "DIARY ONE",
          applicationCategory: "BusinessApplication",
          description,
          creator: { "@type": "Organization", name: site.legalName, url: site.url },
        }}
      />
      <LandingHero
        label="DIARY ONE · Hệ điều hành doanh nghiệp"
        title={
          <>
            Một hệ thống.
            <br />
            <span className="text-brand-light">Kết nối toàn bộ vận hành.</span>
          </>
        }
        lead="DIARY ONE là nền tảng Diary Media nghiên cứu và phát triển để đưa AI, dữ liệu, nhân sự và quy trình vào một nơi. Hiện đang vận hành thật cho chính Diary Media; triển khai cho khách hàng theo từng dự án."
        breadcrumbs={[{ href: "/diary-one/", label: "DIARY ONE" }]}
        aside={<DashboardPreview />}
        gradient="grad-fire"
      >
        <ButtonLink href={consultHref("chuyen-doi-so")} variant="primary" track="DIARY ONE · Tư vấn">
          Tư vấn hệ thống vận hành
        </ButtonLink>
      </LandingHero>

      <Section id="ket-noi" label="Sơ đồ kết nối" title="Mọi thứ chạy chung một dòng dữ liệu">
        <ConnectionChain nodes={["DIARY ONE", "ĐỖ MI", "AI Agent", "Đội ngũ Marketing", "Dữ liệu doanh nghiệp"]} />
      </Section>

      <Section
        id="phan-he"
        label="Các phân hệ"
        title="Trạng thái thật của từng phân hệ"
        lead="“Đã triển khai” nghĩa là đang chạy trong vận hành nội bộ của Diary Media — không có nghĩa là sản phẩm đóng gói đã bán cho khách."
      >
        <div className="mb-6 flex flex-wrap gap-3">
          {order.map((s) => (
            <span key={s} className="flex items-center gap-2 text-xs text-fg-dim">
              <StatusBadge status={s} /> {featureStatusMeta[s].note}
            </span>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...diaryOneModules]
            .sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status))
            .map((m) => (
              <article key={m.name} className="flex flex-col rounded-card border border-line bg-ink-2/60 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold" style={{ fontFamily: "var(--font-display)" }}>
                    {m.name}
                  </h3>
                  <StatusBadge status={m.status} className="shrink-0" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{m.body}</p>
              </article>
            ))}
        </div>
        <p className="mt-6 text-xs text-fg-dim">Nguồn: tài liệu vận hành DIARY ONE, cập nhật 23/11/2026. Ảnh giao diện trên trang là bản minh hoạ, không chứa dữ liệu khách hàng.</p>
      </Section>

      <DualCta
        title="Đưa vận hành doanh nghiệp về một nơi"
        lead="Bắt đầu từ phần đau nhất — hộp thư rời rạc, việc không ai theo dõi, số liệu quảng cáo không khớp khách thật."
        primary={{ href: consultHref("chuyen-doi-so"), label: "Tư vấn chuyển đổi số" }}
        secondary={{ href: "/ai-agent/", label: "Xem AI Agent" }}
      />
    </>
  );
}
