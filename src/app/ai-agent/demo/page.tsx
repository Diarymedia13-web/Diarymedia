import type { Metadata } from "next";
import { site } from "@/lib/site";
import { consultHref } from "@/content/leads";
import { ButtonLink, Container, SectionLabel } from "@/components/ui";
import { DualCta, LandingHero } from "@/components/v2/sections";
import DoMiDemo from "@/components/v2/do-mi-demo";
import LeadForm from "@/components/v2/lead-form";

const description = "Xem hội thoại mô phỏng giữa ĐỖ MI — AI Agent của Diary Media — với khách hàng và đội ngũ doanh nghiệp. Đăng ký trải nghiệm bản cấu hình theo dữ liệu thật của bạn.";

export const metadata: Metadata = {
  title: "Demo ĐỖ MI — Hội thoại mô phỏng AI Agent",
  description,
  alternates: { canonical: "/ai-agent/demo/" },
  openGraph: { title: `Demo ĐỖ MI — ${site.name}`, description, url: `${site.url}/ai-agent/demo/` },
};

export default function AiDemoPage() {
  return (
    <>
      <LandingHero
        label="Trải nghiệm · Demo"
        title={
          <>
            Xem ĐỖ MI
            <br />
            <span className="text-brand-light">làm việc.</span>
          </>
        }
        lead="Ba tình huống mô phỏng cách một AI Agent tiếp nhận yêu cầu, chuyển việc cho người phụ trách và chờ duyệt trước khi hành động."
        breadcrumbs={[
          { href: "/ai-agent/", label: "AI Agent" },
          { href: "/ai-agent/demo/", label: "Demo" },
        ]}
        aside={<DoMiDemo />}
        gradient="grad-dusk"
      >
        <p className="rounded-xl border border-white/25 bg-black/20 px-4 py-3 text-sm text-white/85">
          Đây là kịch bản minh hoạ chạy trên trình duyệt, chưa kết nối AI thật. Bản trải nghiệm thật được cấu hình theo dữ liệu của doanh nghiệp bạn.
        </p>
      </LandingHero>

      <Container className="mt-24 sm:mt-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel className="mb-5">Đăng ký trải nghiệm</SectionLabel>
            <h2 className="t-h2">Trải nghiệm ĐỖ MI với dữ liệu của bạn</h2>
            <p className="t-lead mt-5">Chọn một quy trình bạn muốn thử — trả lời khách, tổng hợp báo cáo, soạn nội dung. Chúng tôi dựng bản trải nghiệm và hẹn lịch demo.</p>
            <div className="mt-6">
              <ButtonLink href="/do-mi/" variant="outline-ink" track="Demo → hồ sơ ĐỖ MI">
                Xem hồ sơ ĐỖ MI
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <LeadForm defaultCategory="do-mi" />
          </div>
        </div>
      </Container>

      <DualCta
        title="Muốn nhân sự AI riêng cho doanh nghiệp?"
        lead="ĐỖ MI là nhân sự AI của Diary Media. Chúng tôi cũng xây nhân sự AI mang tên, giọng và dữ liệu của chính doanh nghiệp bạn."
        primary={{ href: consultHref("ai-agent"), label: "Xây dựng nhân sự AI riêng" }}
        secondary={{ href: "/ai-agent/bang-gia/", label: "Xem bảng giá AI Agent" }}
      />
    </>
  );
}
