import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { inline } from "@/components/content/inline";
import { createMetadata } from "@/lib/metadata";
import { getPageSeo } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webPageJsonLd } from "@/lib/seo/json-ld";

const path = "/data-partners/sell-medical-images-ai-training" as const;

export const metadata = createMetadata(getPageSeo(path));

/*
 * Content rule: programme terms (screening, floor price, no hosting, payment)
 * must match DataPartnersPage.tsx, and de-identification claims must match the
 * READi Phase 4 docs. READi's assessment reads CSV/Excel exports, not images.
 */

const partnerTypes = [
  "Hospitals and health systems",
  "Imaging and diagnostic centres",
  "Cancer centres and academic medical centres",
  "Research institutes and biobanks",
];

const features = [
  ["Original DICOM files", "Keep the full resolution and scan details that exported pictures lose"],
  ["Radiologist reports", "Give each image a clinical description that can be used to create labels"],
  ["Follow-up scans", "Show how a condition changes over time"],
  ["Linked diagnoses or records", "Let teams select the right patients"],
  ["A mix of scanners and sites", "Helps test whether a model works beyond one hospital"],
  ["Under-represented populations", "Fill gaps in public datasets, where data from India and much of Asia is scarce"],
];

const steps = [
  "**We assess your archive.** We look at image types, reports, follow-up and quality. Our [READi tool](/platform/readi) can check an exported study list inside your network, and only aggregate counts are written for review.",
  "**We check the buyer.** We screen their identity, ownership, intended use, budget and country, then register them with you in writing.",
  "**You approve a sample.** The buyer signs evaluation terms first. Samples can’t be used to train models and must be deleted within 90 days.",
  "**We agree the price.** We quote above the floor price you set and report every offer to you.",
  "**You approve the licence.** Nothing is licensed until you approve the buyer. The de-identified images are then delivered.",
];

const protections = [
  "**File headers:** identifying DICOM fields and private tags are removed or replaced.",
  "**Image pixels:** text burned into the image is found and blacked out. Images that can’t be confirmed clean are withheld.",
  "**Reports:** names, dates and other identifiers are treated in a separate pass.",
  "**Sign-off:** your own approver signs off each release.",
];

const payment = [
  ["Who signs with the buyer", "You", "BCONZ, on your behalf"],
  ["How money flows", "The buyer pays you, then you pay BCONZ a fee", "The buyer pays BCONZ, and we pay you a share"],
];

const faqs = [
  {
    q: "Can a hospital legally sell medical images?",
    a: "It depends on your country, your patients’ consent and your right to the data. In the US, health information that meets the HIPAA de-identification standard is [no longer covered by the Privacy Rule](https://privacyruleandresearch.nih.gov/pr_08.asp). Other laws and contracts may still apply. In India, the Digital Personal Data Protection Act 2023 is relevant. Take legal advice before you license.",
  },
  {
    q: "How much are medical images worth?",
    a: "There is no standard price. Value depends on the condition, image type, linked reports, follow-up, rarity and permitted use. You set a floor price, and we report every offer.",
  },
  {
    q: "Do we have to send you our images?",
    a: "Not to be assessed. The readiness check and de-identification run inside your network. BCONZ does not buy or host partner data.",
  },
  {
    q: "Can we refuse a buyer?",
    a: "Yes. You approve every buyer before a licence is signed.",
  },
  {
    q: "Do our images need to be annotated?",
    a: "No. Images paired with radiologist reports are useful, because labels can be created from the report text.",
  },
];

const stripLinks = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const h2Class = "text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl";
const pClass = "text-base leading-8 text-slate-700";
const listClass = "space-y-3 pl-6 text-base leading-7 text-slate-700";
const tableClass = "w-full min-w-[32rem] border-collapse text-left text-base leading-7 text-slate-700";
const thClass = "border-b border-slate-300 py-3 pr-6 align-top font-semibold text-slate-950";
const tdClass = "border-b border-slate-200 py-3 pr-6 align-top";
const rowHeadClass = "border-b border-slate-200 py-3 pr-6 align-top font-semibold text-slate-950";

export default function Page() {
  return (
    <>
      <JsonLd id="ld-sell-images-page" data={webPageJsonLd(path)} />
      <JsonLd id="ld-sell-images-breadcrumb" data={breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Data Partners", path: "/data-partners" },
        { name: "Sell or license medical images", path }])} />
      <JsonLd id="ld-sell-images-service" data={serviceJsonLd(path, "Medical image licensing for AI training",
        "Medical imaging data licensing", "Hospitals and imaging centres")} />
      <JsonLd id="ld-sell-images-faq" data={faqJsonLd(faqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })))} />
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
                Hospitals and imaging centres can earn income from de-identified medical images by licensing them to AI
                and life sciences teams. BCONZ finds and checks the buyers. You keep your data, approve every buyer and
                decide the terms.
              </p>
              <Button variant="primary" size="large" as="a" href="/contact">Discuss your imaging archive</Button>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="mx-auto max-w-3xl space-y-12">
              <section className="space-y-4">
                <h2 className={h2Class}>Selling and licensing are different</h2>
                <p className={pClass}>
                  Most organisations that want to “sell” medical images are better served by a licence. A sale can hand
                  over the images for good. A licence lets a named buyer use a de-identified copy for an agreed purpose,
                  on terms you set.
                </p>
                <p className={pClass}>
                  With BCONZ, you license. Our partnerships are non-exclusive, so you can license the same archive again
                  or use it for your own research.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className={h2Class}>Who can license medical images</h2>
                <p className={pClass}>
                  You can take part if you hold the images and have the legal right to license them for de-identified
                  research and commercial use. Partners can include:
                </p>
                <ul className={`list-disc ${listClass}`}>
                  {partnerTypes.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <p className={pClass}>Your own governance or ethics process must also approve the use.</p>
              </section>

              <section className="space-y-4">
                <h2 className={h2Class}>What AI teams look for in imaging data</h2>
                <p className={pClass}>
                  The number of scans matters less than what comes with them. These features make an archive more useful:
                </p>
                <div className="overflow-x-auto">
                  <table className={tableClass}>
                    <thead>
                      <tr><th scope="col" className={thClass}>Feature</th><th scope="col" className={thClass}>Why it matters</th></tr>
                    </thead>
                    <tbody>
                      {features.map(([feature, why]) => (
                        <tr key={feature}><th scope="row" className={rowHeadClass}>{feature}</th><td className={tdClass}>{why}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className={pClass}>
                  We work with X-ray, CT, MRI, ultrasound and echocardiography. You don’t need a perfectly organised
                  archive to start a conversation.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className={h2Class}>How licensing works with BCONZ</h2>
                <ol className={`list-decimal ${listClass}`}>
                  {steps.map((s) => <li key={s}>{inline(s)}</li>)}
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className={h2Class}>How patient identity is protected</h2>
                <p className={pClass}>
                  Images are de-identified inside your network before release. Removing the patient’s name from the file
                  header is not enough, because identifiers can also appear in the image itself and in the report.
                </p>
                <ul className={`list-disc ${listClass}`}>
                  {protections.map((s) => <li key={s}>{inline(s)}</li>)}
                </ul>
                <p className={pClass}>{inline("See [how READi de-identifies DICOM images](/platform/readi/dicom-de-identification).")}</p>
                <p className={pClass}>
                  Licences also ban re-identification and passing the data on. We don’t license to sanctioned countries
                  or to countries of concern under the US bulk sensitive data rule.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className={h2Class}>How you are paid</h2>
                <p className={pClass}>
                  You earn licence income each time your data is licensed. There are two ways to set this up:
                </p>
                <div className="overflow-x-auto">
                  <table className={tableClass}>
                    <thead>
                      <tr>
                        <td className={thClass} />
                        <th scope="col" className={thClass}>You license directly</th>
                        <th scope="col" className={thClass}>BCONZ licenses for you</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payment.map(([label, direct, viaBconz]) => (
                        <tr key={label}>
                          <th scope="row" className={rowHeadClass}>{label}</th>
                          <td className={tdClass}>{direct}</td>
                          <td className={tdClass}>{viaBconz}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className={pClass}>
                  You don’t have to buy any BCONZ product to take part. Income depends on demand for your specific data,
                  so we don’t promise a figure upfront.
                </p>
              </section>
            </div>
          </Container>
        </Section>

        <Section className="bg-slate-50">
          <Container>
            <div className="mx-auto max-w-3xl">
              <h2 className={h2Class}>Common questions</h2>
              <div className="mt-8 space-y-4">
                {faqs.map((f) => (
                  <details key={f.q} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <summary className="cursor-pointer text-base font-semibold text-slate-950 outline-none">{f.q}</summary>
                    <p className="mt-4 text-sm leading-7 text-slate-600">{inline(f.a)}</p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="mx-auto max-w-3xl space-y-4">
              <h2 className={h2Class}>Talk to us about your imaging archive</h2>
              <p className={pClass}>
                Tell us which image types you hold, roughly how many studies, the years they cover and whether reports are
                linked. Please don’t send patient data.
              </p>
              <p className={pClass}>{inline("[Contact BCONZ](/contact) or read our [guide to hospital data licensing](/insights/hospital-data-licensing-guide).")}</p>
              <p className={pClass}>{inline("Looking for images to train a model? See our [medical imaging datasets](/data/imaging).")}</p>
            </div>
          </Container>
        </Section>
      </main>
    </>
  );
}
