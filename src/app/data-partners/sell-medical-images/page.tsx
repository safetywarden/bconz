import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { inline } from "@/components/content/inline";
import { postBySlug } from "@/content/posts";
import { createMetadata } from "@/lib/metadata";
import { getPageSeo } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo/json-ld";

const path = "/data-partners/sell-medical-images" as const;

export const metadata = createMetadata(getPageSeo(path));

/*
 * Content rule: programme terms here (screening, floor price, no hosting,
 * non-exclusive) must match DataPartnersPage.tsx.
 */

const buyersLookFor = [
  "Original DICOM files, not screenshots or compressed copies",
  "The radiologist's report for each study",
  "Clear counts of patients and studies, by modality and year",
  "Details such as scanner make, body area, age band and sex",
  "Follow-up studies or linked clinical records, where you have them",
  "A documented legal right to license the data",
];

const steps = [
  "**Assess.** We review what you hold and what it can support.",
  "**De-identify.** READi works inside your network on image headers, burned-in text and reports. Your approver signs off each release. [How READi de-identifies DICOM images](/platform/readi/dicom-de-identification).",
  "**Match.** We screen each buyer's identity, intended use and country before you are named.",
  "**Evaluate.** The buyer reviews a small sample you approve, under evaluation terms that ban training and re-identification.",
  "**License.** We quote above your floor price and report every offer to you. You decide whether to accept.",
];

const needFirst = [
  "The legal right to license the data for research and commercial use",
  "Approval through your own governance or ethics process",
  "A check of patient consent and local data protection law",
];

const faqs = [
  {
    q: "Can a hospital legally sell medical images?",
    a: "It depends on your country, your patients' consent and how the images are de-identified. Take legal advice before you share anything.",
  },
  {
    q: "Do the images leave our hospital?",
    a: "Not during de-identification. Only files your approver has signed off are delivered under a licence. BCONZ doesn't host your data.",
  },
  {
    q: "Can we refuse a buyer?",
    a: "Yes. You decide who can license your data and for what purpose.",
  },
  {
    q: "Is the arrangement exclusive?",
    a: "No. Partnerships are non-exclusive.",
  },
];

const relatedPosts = ["hospital-data-licensing-guide", "de-identifying-medical-images"] as const;

const linkClass = "font-semibold text-slate-950 underline underline-offset-4";
const h2Class = "text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl";
const listClass = "space-y-3 pl-6 text-base leading-7 text-slate-700";

export default function Page() {
  const related = relatedPosts.map(postBySlug).filter((p) => p !== undefined);
  return (
    <>
      <JsonLd id="ld-sell-images-page" data={webPageJsonLd(path)} />
      <JsonLd id="ld-sell-images-breadcrumb" data={breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Data Partners", path: "/data-partners" },
        { name: "Sell or license medical images", path }])} />
      <JsonLd id="ld-sell-images-faq" data={faqJsonLd(faqs)} />
      <main>
        <Section className="bg-slate-50">
          <Container>
            <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
              <Link href="/" className="underline-offset-4 hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/data-partners" className="underline-offset-4 hover:underline">Data Partners</Link>
              <span aria-hidden="true"> / </span>
              <span className="text-slate-950">Sell or license medical images</span>
            </nav>
            <div className="mt-8 max-w-3xl space-y-6">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Sell or license medical images for AI training
              </h1>
              <p className="text-lg leading-8 text-slate-700">
                AI developers need medical images from more hospitals, scanners and populations. If you hold an imaging
                archive, BCONZ can help you license it, de-identified and on your terms.
              </p>
              <Button variant="primary" size="large" as="a" href="/contact">Talk to us about your archive</Button>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="mx-auto max-w-3xl space-y-12">
              <section className="space-y-4">
                <h2 className={h2Class}>Selling or licensing: what&apos;s the difference?</h2>
                <p className="text-base leading-8 text-slate-700">
                  People often say &quot;sell&quot;, but most arrangements are licences. You keep ownership, and the buyer
                  gets permission to use a de-identified copy for a defined purpose and period. You can license the same
                  archive to more than one buyer.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className={h2Class}>What buyers look for</h2>
                <ul className={`list-disc ${listClass}`}>
                  {buyersLookFor.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className={h2Class}>How it works</h2>
                <ol className={`list-decimal ${listClass}`}>
                  {steps.map((s) => <li key={s}>{inline(s)}</li>)}
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className={h2Class}>What you earn</h2>
                <p className="text-base leading-8 text-slate-700">
                  You earn licence income each time your data is licensed. The amount depends on demand, rarity, report
                  quality, volume and licence terms, so we don&apos;t quote a figure before seeing what you hold.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className={h2Class}>What you need first</h2>
                <ul className={`list-disc ${listClass}`}>
                  {needFirst.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </section>
            </div>
          </Container>
        </Section>

        <Section className="bg-slate-50">
          <Container>
            <div className="mx-auto max-w-3xl">
              <h2 className={h2Class}>Questions</h2>
              <div className="mt-8 space-y-4">
                {faqs.map((f) => (
                  <details key={f.q} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <summary className="cursor-pointer text-base font-semibold text-slate-950 outline-none">{f.q}</summary>
                    <p className="mt-4 text-sm leading-7 text-slate-600">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="mx-auto max-w-3xl space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Related reading</h2>
              <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-slate-700">
                {related.map((p) => (
                  <li key={p.slug}><Link href={`/insights/${p.slug}`} className={linkClass}>{p.title}</Link></li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>
      </main>
    </>
  );
}
