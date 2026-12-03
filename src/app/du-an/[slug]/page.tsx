import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { Container } from "@/components/ui";
import { CtaBlock } from "@/components/blocks";

/**
 * Trang riêng cho từng dự án — để Google và các công cụ AI có một địa chỉ cố định
 * để lập chỉ mục và trích dẫn (hộp chi tiết trên /du-an/ không có URL riêng).
 * Nội dung lấy nguyên từ src/lib/projects.ts: muốn sửa dự án chỉ sửa file đó.
 */

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

function findProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

function shortSummary(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};
  const title = `${project.title} — ${project.client}`;
  const description = shortSummary(project.summary);
  return {
    title,
    description,
    alternates: { canonical: `/du-an/${project.slug}/` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `${site.url}/du-an/${project.slug}/`,
      images: [{ url: project.cover, alt: project.title }],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter((p) => p.category === project.category && p.slug !== project.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        url: `${site.url}/du-an/${project.slug}/`,
        image: project.gallery.map((src) => `${site.url}${src}`),
        genre: project.category,
        dateCreated: project.year,
        ...(project.location ? { locationCreated: { "@type": "Place", name: project.location } } : {}),
        sourceOrganization: { "@id": `${site.url}/#organization` },
        creator: { "@id": `${site.url}/#organization` },
        about: project.client,
        inLanguage: "vi-VN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Trang chủ", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Dự án", item: `${site.url}/du-an/` },
          { "@type": "ListItem", position: 3, name: project.title, item: `${site.url}/du-an/${project.slug}/` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Container size="wide" className="pt-24 sm:pt-28">
        <nav aria-label="Đường dẫn" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-fg-dim">
          <Link href="/" className="hover:text-fg">Trang chủ</Link>
          <span aria-hidden>/</span>
          <Link href="/du-an/" className="hover:text-fg">Dự án</Link>
          <span aria-hidden>/</span>
          <span className="text-fg-muted">{project.title}</span>
        </nav>

        <div className="relative aspect-[16/9] overflow-hidden rounded-hero border border-line">
          <Image
            src={project.cover}
            alt={`${project.title} — ${project.client}`}
            fill
            priority
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
      </Container>

      <Container className="mt-12 sm:mt-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="t-label text-brand">{project.category}</span>
              <span className="t-label text-fg-dim">{project.year}</span>
              {project.location && <span className="t-label text-fg-dim">{project.location}</span>}
            </div>
            <h1 className="t-h2 mt-4">{project.title}</h1>
            <p className="mt-3 text-base font-semibold text-fg-muted">Khách hàng · {project.client}</p>
            <p className="t-lead mt-8">{project.summary}</p>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="t-label mb-4 text-fg-dim">Hạng mục Diary Media thực hiện</h2>
            <ul className="flex flex-col gap-2.5">
              {project.scope.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-[15px] text-fg-muted">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {project.facts && (
          <dl className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {project.facts.map((f) => (
              <div key={f.label} className="bg-ink-2 px-5 py-6">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span
                    className="block text-3xl font-extrabold tracking-tight text-gradient-brand"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {f.value}
                  </span>
                  <span className="mt-1 block text-sm text-fg-muted">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}

        {project.before && (
          <section className="mt-16" aria-labelledby="before-after">
            <h2 id="before-after" className="t-h3">Trước và sau khi định vị lại</h2>
            <div className="mt-6 grid gap-3 lg:grid-cols-12">
              <figure className="lg:col-span-5">
                <figcaption className="t-label mb-3 text-fg-dim">Trước</figcaption>
                <div className="grid grid-cols-2 gap-2">
                  {project.before.map((src, i) => (
                    <div key={src} className="relative aspect-[3/4] overflow-hidden rounded-xl">
                      <Image
                        src={src}
                        alt={`${project.client} — hình ảnh trước khi định vị, hình ${i + 1}`}
                        fill
                        sizes="(max-width: 1024px) 50vw, 20vw"
                        className="object-cover saturate-[0.7]"
                      />
                    </div>
                  ))}
                </div>
              </figure>
              <figure className="lg:col-span-7">
                <figcaption className="t-label mb-3 text-brand">Sau · Diary Media định vị lại</figcaption>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={project.cover}
                    alt={`${project.client} — hình ảnh sau khi định vị`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </figure>
            </div>
          </section>
        )}

        {project.gallery.length > 1 && (
          <section className="mt-16" aria-labelledby="gallery">
            <h2 id="gallery" className="t-h3">Hình ảnh dự án</h2>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {project.gallery.slice(1).map((src, i) => (
                <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={src}
                    alt={`${project.title} — ${project.client}, hình ${i + 2}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-20" aria-labelledby="related">
            <h2 id="related" className="t-h3">Dự án cùng hạng mục {project.category}</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/du-an/${p.slug}/`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
                      <Image
                        src={p.cover}
                        alt={p.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 font-semibold text-fg group-hover:text-brand-light">{p.title}</p>
                    <p className="text-sm text-fg-dim">{p.client}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <Link href="/du-an/" className="inline-flex items-center gap-2 text-sm font-semibold text-fg-muted hover:text-fg">
            <ArrowLeft size={16} aria-hidden /> Tất cả dự án
          </Link>
          <Link
            href={`/du-an/${next.slug}/`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-light"
          >
            Dự án sau: {next.title} <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </Container>

      <CtaBlock
        label="Dự án tiếp theo"
        title={
          <>
            Thương hiệu của bạn
            <br />
            xứng đáng có mặt ở đây
          </>
        }
        lead="Kể cho chúng tôi nghe điều bạn đang muốn xây. Buổi trao đổi đầu tiên luôn miễn phí và không ràng buộc."
      />
    </>
  );
}
