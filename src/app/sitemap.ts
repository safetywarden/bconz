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
  "/platform/readi/dicom-de-identification": { changeFrequency: "monthly", priority: 0.8 },
  "/data-partners/sell-medical-images-ai-training": { changeFrequency: "monthly", priority: 0.8 },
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

// Pages left out of the sitemap: /readi is the readi.bconz.com hub (noindex); /platform/readi is the indexed READi page.
const excluded = new Set<PublicRoute>(["/readi"]);

// Real publish dates only. A lastmod of "now" on every request teaches Google to ignore lastmod,
// so pages without a known date omit it.
const lastModifiedByPath = new Map<string, Date>(
  posts.map((p) => [`/insights/${p.slug}`, new Date(p.published)]),
);
const latestPost = posts.reduce<Date | undefined>((latest, p) => {
  const d = new Date(p.published);
  return !latest || d > latest ? d : latest;
}, undefined);
if (latestPost) lastModifiedByPath.set("/insights", latestPost);

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes
    .filter((route) => !excluded.has(route.path))
    .map((route) => {
      const config = sitemapConfig[route.path];
      const lastModified = lastModifiedByPath.get(route.path);

      return {
        url: new URL(route.path, metadataBase).toString(),
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: config.changeFrequency,
        priority: config.priority,
      };
    });
}
