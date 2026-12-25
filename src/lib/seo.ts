import { metadataBase, siteDescription, siteName } from "@/lib/site";
import { seoSiteConfig } from "@/lib/seo/site-config";
import { areas, type AreaSlug } from "@/content/datasets";
import { posts, type PostSlug } from "@/content/posts";

export type PublicRoute =
  | "/"
  | "/about"
  | "/data"
  | "/request-data"
  | "/data-partners"
  | "/contact"
  | "/privacy"
  | "/terms"
  | "/responsible-data-governance"
  | "/responsible-ai-principles"
  | "/solutions"
  | "/platform"
  | "/platform/readi"
  | "/platform/readi/dicom-de-identification"
  | "/data-partners/sell-medical-images-ai-training"
  | "/platform/pia"
  | "/platform/dia"
  | "/readi"
  | `/data/${AreaSlug}`
  | "/insights"
  | `/insights/${PostSlug}`;

export type PageSeo = {
  path: PublicRoute;
  title: string;
  description: string;
  keywords: string[];
};

export const defaultOgImage = seoSiteConfig.defaultOpenGraphImage;

export const pageSeo: Record<PublicRoute, PageSeo> = {
  "/": {
    path: "/",
    title: "Healthcare Data Partnerships for AI and Life Sciences",
    description:
      "BCONZ enables trusted healthcare data partnerships for clinical, genomic, imaging and longitudinal research datasets for life sciences and AI.",
    keywords: [
      "healthcare data partnerships",
      "clinical research data",
      "AI-ready clinical data",
      "real world data",
      "precision medicine data",
    ],
  },
  "/about": {
    path: "/about",
    title: "About Healthcare Data Partnerships",
    description:
      "Learn how BCONZ supports responsible healthcare data collaboration for hospitals, research institutes, life sciences and healthcare AI teams.",
    keywords: [
      "healthcare data expertise",
      "life sciences data partnerships",
      "responsible healthcare data",
      "clinical research collaboration",
    ],
  },
  "/data": {
    path: "/data",
    title: "Licensed Clinical Data for Research: EHR and Imaging",
    description:
      "BCONZ licenses de-identified clinical data for research and AI: longitudinal US EHR records and medical imaging with reports, under a data use agreement.",
    keywords: [
      "ehr datasets",
      "de-identified ehr data",
      "real world data ehr",
      "longitudinal patient data",
      "medical imaging datasets",
      "buy medical data",
    ],
  },
  ...(Object.fromEntries(areas.map((a) => [`/data/${a.slug}`, {
    path: `/data/${a.slug}` as PublicRoute,
    title: a.title,
    description: a.description,
    keywords: a.keywords,
  }])) as Record<`/data/${AreaSlug}`, PageSeo>),
  "/request-data": {
    path: "/request-data",
    title: "Request Healthcare Data for Research and AI",
    description:
      "Request healthcare research data for clinical studies, real-world evidence, precision medicine, AI development and life sciences programs.",
    keywords: [
      "request clinical research data",
      "medical research data",
      "AI healthcare datasets",
      "real world evidence data",
    ],
  },
  "/data-partners": {
    path: "/data-partners",
    title: "Data Collaboration Programme for Hospitals and Labs",
    description:
      "License de-identified healthcare data to vetted research and AI teams. Buyer screening, pricing and compliance handled. BCONZ never hosts your data.",
    keywords: [
      "healthcare data partnership program",
      "monetize healthcare data",
      "real world data collaboration",
      "contribute data for research",
      "hospital data partnerships",
      "genomics data partnerships",
      "federated healthcare data",
      "healthcare data collaboration",
    ],
  },
  "/contact": {
    path: "/contact",
    title: "Contact Healthcare Data Collaboration Team",
    description:
      "Contact BCONZ to discuss healthcare data partnerships, clinical research data, AI-ready datasets, responsible data governance and enterprise collaboration.",
    keywords: [
      "contact healthcare data platform",
      "healthcare data collaboration",
      "clinical research partnership",
      "life sciences data partnership",
    ],
  },
  "/privacy": {
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "Review how BCONZ handles website and business enquiry information for healthcare data partnership discussions.",
    keywords: [
      "healthcare data privacy",
      "data governance",
      "research data privacy",
      "enterprise healthcare privacy",
    ],
  },
  "/terms": {
    path: "/terms",
    title: "Terms of Use",
    description:
      "Review the terms that apply when using the BCONZ website and public business enquiry pathways.",
    keywords: [
      "BCONZ terms",
      "healthcare data website terms",
      "enterprise research website",
    ],
  },
  "/responsible-data-governance": {
    path: "/responsible-data-governance",
    title: "Responsible Data and Governance",
    description:
      "Review BCONZ principles for responsible healthcare data use, institutional ownership, privacy, governance and long-term collaboration.",
    keywords: [
      "responsible healthcare data",
      "healthcare data governance",
      "institution-led data partnerships",
      "de-identification principles",
    ],
  },
  "/responsible-ai-principles": {
    path: "/responsible-ai-principles",
    title: "Responsible AI Principles",
    description:
      "Review BCONZ principles for human-centred, privacy-conscious and scientifically rigorous healthcare AI collaboration.",
    keywords: [
      "responsible healthcare AI",
      "healthcare AI principles",
      "clinical AI governance",
      "bias-aware AI research",
    ],
  },
  "/solutions": {
    path: "/solutions",
    title: "Healthcare Data Solutions for Life Sciences and AI",
    description:
      "See how BCONZ supports pharmaceutical, biotechnology, CRO, healthcare AI and research organizations with trusted healthcare data collaboration.",
    keywords: [
      "healthcare data solutions",
      "healthcare AI research",
      "life sciences data",
      "clinical research data platform",
    ],
  },
  "/platform": {
    path: "/platform",
    title: "Real-World Data Platform for Research and AI",
    description:
      "Real-world data partnerships built on evidence: assess data readiness (READi), select sites and partners (PIA) and match datasets to research demand (DIA).",
    keywords: [
      "real world data platform",
      "real world data companies",
      "real world data sources",
      "healthcare data for AI",
      "healthcare data partnerships",
    ],
  },
  "/readi": {
    path: "/readi",
    title: "READi: Data Readiness and De-identification",
    description:
      "READi by BCONZ assesses and de-identifies hospital data inside your own network. Only de-identified data leaves, under your approval.",
    keywords: [
      "healthcare data de-identification",
      "hospital data readiness",
      "de-identification software for hospitals",
      "DPDP health data",
    ],
  },
  "/platform/readi": {
    path: "/platform/readi",
    title: "Healthcare Data Readiness: Is Your Data Ready for AI?",
    description:
      "A healthcare data readiness assessment checks patients, follow-up, coding and identifiers before research or AI use. READi runs read-only inside your network.",
    keywords: [
      "data readiness assessment",
      "data readiness assessment for AI",
      "healthcare data readiness",
      "data readiness checklist",
      "data governance readiness assessment",
    ],
  },
  "/data-partners/sell-medical-images-ai-training": {
    path: "/data-partners/sell-medical-images-ai-training",
    title: "Sell or License Medical Images for AI Training",
    description:
      "Hospitals and imaging centres can license de-identified X-ray, CT, MRI and ultrasound for AI training. You approve every buyer and keep your data.",
    keywords: [
      "sell medical images for ai training",
      "sell medical imaging data",
      "license medical images",
      "license dicom data for ai",
    ],
  },
  "/platform/readi/dicom-de-identification": {
    path: "/platform/readi/dicom-de-identification",
    title: "DICOM De-identification Software for Hospitals",
    description:
      "De-identify DICOM inside your network: Annex E header profile, consistent UIDs, date shifting and burned-in text removal, each release approved by you.",
    keywords: [
      "dicom de-identification",
      "dicom deidentification software",
      "dicom de-identification solution",
      "dicom anonymization",
      "burned-in annotation removal",
      "de-identify dicom images",
    ],
  },
  "/platform/pia": {
    path: "/platform/pia",
    title: "Clinical Trial Site Selection & Data Partners",
    description:
      "Evidence-led clinical trial site selection and data partner identification from public trial and publication evidence, with unknowns reported as unknown.",
    keywords: [
      "clinical trial site selection",
      "site selection criteria for clinical trials",
      "clinical trial feasibility assessment",
      "patient cohort identification",
      "clinical trial site networks",
    ],
  },
  "/platform/dia": {
    path: "/platform/dia",
    title: "Healthcare Data Monetization for Data Partners",
    description:
      "Healthcare data monetization: see who has published a need for data like yours and which needs your dataset meets, from papers, grants and trials.",
    keywords: [
      "healthcare data monetization",
      "who buys healthcare data",
      "sell medical data",
      "healthcare data marketplace",
      "real world evidence data sources",
    ],
  },
  "/insights": {
    path: "/insights",
    title: "Healthcare Data and AI Insights",
    description:
      "Practical guides to licensing, de-identifying and validating healthcare data for research and AI, and what researchers say they need.",
    keywords: [
      "healthcare data insights",
      "real world evidence strategy",
      "healthcare AI insights",
      "clinical data governance",
    ],
  },
  ...(Object.fromEntries(posts.map((p) => [`/insights/${p.slug}`, {
    path: `/insights/${p.slug}` as PublicRoute,
    title: p.seoTitle,
    description: p.description,
    keywords: p.keywords,
  }])) as Record<`/insights/${PostSlug}`, PageSeo>),
};

export const sitemapRoutes = Object.values(pageSeo);

export function absoluteUrl(path: string) {
  return new URL(path, metadataBase).toString();
}

export function getPageSeo(path: PublicRoute) {
  return pageSeo[path] ?? {
    path,
    title: siteName,
    description: siteDescription,
    keywords: [],
  };
}
