import { MetadataRoute } from "next";
import { metadataBase } from "@/lib/site";
import { sitemapRoutes, type PublicRoute } from "@/lib/seo";
import { areas } from "@/content/datasets";
import { posts } from "@/content/posts";

const sitemapConfig: Record<
  PublicRoute,
  {
    changeFrequency: "weekly" | "monthly" | "yearly";
    priority: number;
  }
> = {
  "/": { changeFrequency: "weekly", priority: 1 },
  "/data": { changeFrequency: "monthly", priority: 0.9 },
  "/request-data": { changeFrequency: "monthly", priority: 0.9 },
  "/data-partners": { changeFrequency: "monthly", priority: 0.9 },
  "/solutions": { changeFrequency: "monthly", priority: 0.8 },
  "/platform": { changeFrequency: "monthly", priority: 0.9 },
  "/platform/readi": { changeFrequency: "monthly", priority: 0.8 },
  "/platform/pia": { changeFrequency: "monthly", priority: 0.8 },
  "/platform/dia": { changeFrequency: "monthly", priority: 0.8 },
  "/readi": { changeFrequency: "monthly", priority: 0.8 },
  "/insights": { changeFrequency: "monthly", priority: 0.7 },
  "/about": { changeFrequency: "monthly", priority: 0.7 },
  "/contact": { changeFrequency: "monthly", priority: 0.7 },
  "/privacy": { changeFrequency: "yearly", priority: 0.3 },
  "/terms": { changeFrequency: "yearly", priority: 0.3 },
  "/responsible-data-governance": { changeFrequency: "monthly", priority: 0.6 },
  "/responsible-ai-principles": { changeFrequency: "monthly", priority: 0.6 },
  ...(Object.fromEntries(areas.map((a) => [`/data/${a.slug}`, { changeFrequency: "monthly", priority: 0.8 }])) as
    Record<`/data/${(typeof areas)[number]["slug"]}`, { changeFrequency: "monthly"; priority: number }>),
  ...(Object.fromEntries(posts.map((p) => [`/insights/${p.slug}`, { changeFrequency: "monthly", priority: 0.7 }])) as
    Record<`/insights/${(typeof posts)[number]["slug"]}`, { changeFrequency: "monthly"; priority: number }>),
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...sitemapRoutes.map((route) => {
      const config = sitemapConfig[route.path];

      return {
        url: new URL(route.path, metadataBase).toString(),
        lastModified,
        changeFrequency: config.changeFrequency,
        priority: config.priority,
      };
    }),
  ];
}
