import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { projects } from "@/lib/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", priority: 1 },
    { path: "/van-hanh-truyen-thong/", priority: 0.95 },
    { path: "/marketing-thue-ngoai/", priority: 0.95 },
    { path: "/marketing-thue-ngoai/bang-gia/", priority: 0.9 },
    { path: "/ai-agent/", priority: 0.95 },
    { path: "/ai-agent/bang-gia/", priority: 0.9 },
    { path: "/ai-agent/giai-phap-doanh-nghiep/", priority: 0.8 },
    { path: "/ai-agent/demo/", priority: 0.6 },
    { path: "/do-mi/", priority: 0.85 },
    { path: "/diary-one/", priority: 0.7 },
    { path: "/giai-phap/", priority: 0.9 },
    { path: "/du-an/", priority: 0.8 },
    { path: "/ve-chung-toi/", priority: 0.7 },
    { path: "/lien-he/", priority: 0.8 },
    { path: "/he-sinh-thai/", priority: 0.8 },
    { path: "/du-an/hop-tac-htx-que-huong-xanh/", priority: 0.4 },
    { path: "/chinh-sach-bao-mat/", priority: 0.3 },
    { path: "/xoa-du-lieu/", priority: 0.2 },
  ];

  const projectRoutes = projects.map((p) => ({ path: `/du-an/${p.slug}/`, priority: 0.6 }));

  return [...routes, ...projectRoutes].map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority,
  }));
}
