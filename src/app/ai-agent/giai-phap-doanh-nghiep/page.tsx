import type { Metadata } from "next";
import { site } from "@/lib/site";
import { aiDepartment } from "@/content/ai";
import { industries } from "@/content/industries";
import { consultHref } from "@/content/leads";
import { ButtonLink, Container, SectionLabel, cx } from "@/components/ui";
import { CheckList, DualCta, LandingHero, Section } from "@/components/v2/sections";
import { DashboardPreview } from "@/components/v2/diagrams";

const description =
  "Giải pháp AI Agent và Marketing theo phòng ban và theo ngành: SME, sản xuất truyền thống, nông nghiệp, thực phẩm, đặc sản, F&B, nhà phân phối, đại lý, thương mại điện tử, nội thất, quà tặng doanh nghiệp, dịch vụ.";

export const metadata: Metadata = {
  title: "Giải pháp AI cho doanh nghiệp — Phòng ban AI & theo ngành",
  description,
  alternates: { canonical: "/ai-agent/giai-phap-doanh-nghiep/" },
  openGraph: { title: `Giải pháp AI cho doanh nghiệp — ${site.name}`, description, url: `${site.url}/ai-agent/giai-phap-doanh-nghiep/` },
};

export default function AiSolutionsPage() {
  return (
    <>
      <LandingHero
        label="Giải pháp doanh nghiệp"
        title={
          <>
            Mỗi phòng ban
            <br />
            <span className="text-brand-light">có thêm một cộng sự AI.</span>
          </>
        }
        lead="Chọn nhân sự AI theo phòng ban, hoặc bắt đầu từ bài toán của ngành bạn. Mọi giải pháp được cấu hình theo dữ liệu và hệ thống của từng doanh nghiệp."
        breadcrumbs={[
          { href: "/ai-agent/", label: "AI Agent" },
          { href: "/ai-agent/giai-phap-doanh-nghiep/", label: "Giải pháp doanh nghiệp" },
        ]}
        aside={<DashboardPreview />}
      >
        <ButtonLink href={consultHref("ai-agent")} variant="primary" track="Giải pháp DN · Tư vấn">
          Tư vấn giải pháp cho doanh nghiệp
        </ButtonLink>
      </LandingHero>

      <Section
        id="phong-ban"
        label="Hệ sinh thái phòng ban AI"
        title="Tám nhân sự AI chuyên môn"
        lead="Đây là danh mục giải pháp có thể triển khai theo từng doanh nghiệp. Không phải nhân sự AI nào cũng sẵn sàng như một sản phẩm đóng gói — phạm vi được khảo sát và xác nhận trước khi triển khai."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {aiDepartment.map((a, i) => (
            <article key={a.id} id={a.id} className="scroll-mt-28 rounded-block border border-line bg-ink-2/60 p-7">
              <p className="t-label text-brand">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="t-h3 mt-2">{a.name}</h3>
              <CheckList items={a.tasks} className="mt-5" />
              <p className="mt-5 text-xs text-fg-dim">Trạng thái: triển khai theo yêu cầu, cấu hình riêng cho từng doanh nghiệp.</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="theo-nganh"
        label="Giải pháp theo ngành"
        title="Bắt đầu từ bài toán của ngành bạn"
        lead="Đặc biệt dành cho doanh nghiệp có sản phẩm, nguồn hàng và giá trị truyền thống nhưng chưa có hệ thống phát triển thị trường số."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {industries.map((ind) => (
            <article
              key={ind.id}
              id={`nganh-${ind.id}`}
              className={cx(
                "flex scroll-mt-28 flex-col rounded-block border p-7",
                ind.traditional ? "border-brand/40 bg-surface/70" : "border-line bg-ink-2/60",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="t-h3">{ind.name}</h3>
                {ind.traditional && <span className="rounded-full bg-brand/15 px-2.5 py-1 text-[11px] font-semibold text-brand-light">Giá trị truyền thống</span>}
              </div>
              <dl className="mt-5 grid gap-3 text-sm">
                {[
                  ["Vấn đề", ind.problem],
                  ["Marketing", ind.marketing],
                  ["Ứng dụng AI", ind.ai],
                  ["Quy trình cải thiện", ind.process],
                  ["Kết quả kỳ vọng", ind.expected],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-1 sm:grid-cols-[150px_1fr]">
                    <dt className="font-semibold text-fg">{k}</dt>
                    <dd className="text-fg-muted">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <ul className="flex flex-wrap gap-1.5">
                  {ind.services.map((s) => (
                    <li key={s} className="rounded-full border border-line px-2.5 py-1 text-xs text-fg-muted">
                      {s}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={consultHref("giai-phap-tong-the")} variant="ghost" track={`Ngành ${ind.name} · Tư vấn`}>
                  Đăng ký tư vấn
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-fg-dim">Kết quả kỳ vọng là mục tiêu định hướng, không phải cam kết số liệu.</p>
      </Section>

      <Container className="mt-24 sm:mt-32">
        <div className="rounded-block border border-line bg-ink-2/60 p-7 sm:p-10">
          <SectionLabel className="mb-4">AI Marketing Operation</SectionLabel>
          <h2 className="t-h2 max-w-3xl">Khi AI cần thêm một đội ngũ thực thi</h2>
          <p className="t-lead mt-4 max-w-3xl">
            Nếu doanh nghiệp chưa có người vận hành Marketing, nhân sự AI phát huy tốt nhất khi đi cùng Phòng Marketing thuê ngoài của Diary Media.
          </p>
          <div className="mt-7">
            <ButtonLink href="/marketing-thue-ngoai/" variant="solid" track="Giải pháp DN → Marketing thuê ngoài">
              Xem Phòng Marketing thuê ngoài
            </ButtonLink>
          </div>
        </div>
      </Container>

      <DualCta
        title="Không thấy ngành của bạn?"
        lead="Bài toán vận hành thường giống nhau hơn ta nghĩ. Kể cho chúng tôi nghe, chúng tôi đề xuất hướng phù hợp."
        primary={{ href: consultHref("giai-phap-tong-the"), label: "Nhận tư vấn giải pháp" }}
        secondary={{ href: "/ai-agent/demo/", label: "Xem demo ĐỖ MI" }}
      />
    </>
  );
}
