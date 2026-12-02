import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { inline } from "@/components/content/inline";
import { postBySlug } from "@/content/posts";
import { createMetadata } from "@/lib/metadata";
import { getPageSeo } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webPageJsonLd } from "@/lib/seo/json-ld";

const path = "/platform/readi/dicom-de-identification" as const;

export const metadata = createMetadata(getPageSeo(path));

/*
 * Content rule: every capability below must match the READi Phase 4 docs
 * (DICOM handler). Do not add claims the software doesn't support today.
 */

const fileSteps = [
  "**Header.** The Basic Application Level Confidentiality Profile from DICOM PS3.15 Annex E is applied to about 120 identifying attributes (patient, visit, providers, institution, equipment and study descriptions), including inside nested sequences.",
  "**Attributes the profile doesn't list.** Person names, free text and dates are still caught and cleaned by type.",
  "**Private tags, overlays and curves** are removed. Manufacturers' private tags can hold anything, including names.",
  "**UIDs.** Study, series and instance UIDs are replaced with keyed values, so the same study stays linked across files and runs without linking back to your systems.",
  "**Dates** are kept to the year only (HIPAA Safe Harbor), or shifted by a fixed offset per patient so the intervals between scans survive. Ages of 90 and over are top-coded.",
  "**File and folder names** are rebuilt from the new UIDs. Original file names often contain patient names, so they are never reused.",
  "**Audit trail.** Each file records that patient identity was removed and which de-identification methods were applied, and each job produces a report and an audit-log entry.",
];

const networkPoints = [
  "READi runs on your own computers, with network use blocked in the tool itself.",
  "Nothing leaves until an approver at your hospital signs off the release.",
  "It is designed to support HIPAA and India's DPDP Act. It is not a legal certification: the method used, and who checked it, are recorded for each release.",
];

const dicomFaqs = [
  {
    q: "What is DICOM de-identification?",
    a: "Removing or replacing the information in a DICOM file that could identify a patient, in the header, the pixels and any linked report, so the image can be used for research or AI development.",
  },
  {
    q: "Is removing the DICOM header enough?",
    a: "No. Names and dates can also be burned into the pixels, sit in private tags or appear in the report. [Why removing the DICOM header isn't enough](/insights/de-identifying-medical-images).",
  },
  {
    q: "Do the images leave our hospital?",
    a: "Not during de-identification. READi runs inside your network, and only de-identified files that your approver has signed off are released.",
  },
  {
    q: "Can de-identified studies still be linked over time?",
    a: "Yes. Replacement identifiers are consistent, and dates are shifted by the same offset for each patient, so one patient's studies stay linked and in order.",
  },
];

const stripLinks = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const relatedPosts = ["de-identifying-medical-images", "licensing-medical-imaging-data-checklist"] as const;

const linkClass = "font-semibold text-slate-950 underline underline-offset-4";

export default function Page() {
  const related = relatedPosts.map(postBySlug).filter((p) => p !== undefined);
  return (
    <>
      <JsonLd id="ld-dicom-page" data={webPageJsonLd(path)} />
      <JsonLd id="ld-dicom-breadcrumb" data={breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Platform", path: "/platform" },
        { name: "READi", path: "/platform/readi" }, { name: "DICOM de-identification", path }])} />
      <JsonLd id="ld-dicom-service" data={serviceJsonLd(path, "READi — DICOM de-identification",
        "DICOM de-identification", "Hospitals, imaging centres and healthcare data partners")} />
      <JsonLd id="ld-dicom-faq" data={faqJsonLd(dicomFaqs.map((f) => ({ q: f.q, a: stripLinks(f.a) })))} />
      <main>
        <Section className="bg-slate-50">
          <Container>
            <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
              <Link href="/" className="underline-offset-4 hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/platform" className="underline-offset-4 hover:underline">Platform</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/platform/readi" className="underline-offset-4 hover:underline">READi</Link>
              <span aria-hidden="true"> / </span>
              <span className="text-slate-950">DICOM de-identification</span>
            </nav>
            <div className="mt-8 max-w-3xl space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600">READi · DICOM</p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                DICOM de-identification inside your hospital&apos;s network
              </h1>
              <p className="text-lg leading-8 text-slate-700">
                READi de-identifies DICOM images on your own systems before anything is shared. It cleans the header with
                the DICOM standard&apos;s confidentiality profile, keeps studies linked through consistent replacement
                identifiers, and removes text burned into the pixels. Any image it can&apos;t verify as clean is held back
                rather than exported.
              </p>
              <p className="text-base leading-7 text-slate-700">
                It&apos;s the same software that de-identifies your records, clinical notes, HL7, FHIR and PDFs, so a scan
                and its report are de-identified the same way. An approver at your hospital signs off each release.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button variant="primary" size="large" as="a" href="/contact?interest=readi-demo#contact-form">Request a demo</Button>
                <Button variant="secondary" size="large" as="a" href="/platform/readi">How READi works</Button>
              </div>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="mx-auto max-w-3xl space-y-12">
              <section className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">What READi does to each DICOM file</h2>
                <ul className="list-disc space-y-3 pl-6 text-base leading-7 text-slate-700">
                  {fileSteps.map((s) => <li key={s}>{inline(s)}</li>)}
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Text burned into the pixels</h2>
                <p className="text-base leading-8 text-slate-700">
                  Cleaning the header doesn&apos;t touch text that is part of the image itself. It is common on ultrasound
                  and echo screens, angiography and fluoroscopy, and secondary captures and screenshots.
                </p>
                <p className="text-base leading-8 text-slate-700">
                  READi treats an image as suspect when it is flagged as carrying burned-in annotation, or when its
                  modality usually does. Text recognition (OCR), running locally, finds the text regions and blacks them
                  out in the pixel data.
                </p>
                <p className="text-base leading-8 text-slate-700">
                  If READi can&apos;t check an image, for example because OCR isn&apos;t installed or the pixel data is
                  compressed, the file is withheld and flagged, not exported. Before release, a reviewer at your hospital
                  can compare each cleaned image with its original and mark anything still readable.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Reports and the rest of the record</h2>
                <p className="text-base leading-8 text-slate-700">
                  A radiology or cardiology report can name the patient, the referring doctor or the hospital, and header
                  tools never see it. READi de-identifies reports, notes, HL7, FHIR and PDFs in the same run, with the same
                  per-patient date shift, so each report still matches its scan.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Runs inside your network</h2>
                <ul className="list-disc space-y-3 pl-6 text-base leading-7 text-slate-700">
                  {networkPoints.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </section>
            </div>
          </Container>
        </Section>

        <Section className="bg-slate-50">
          <Container>
            <div className="mx-auto max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">DICOM de-identification: common questions</h2>
              <div className="mt-8 space-y-4">
                {dicomFaqs.map((f) => (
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
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Related reading</h2>
              <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-slate-700">
                {related.map((p) => (
                  <li key={p.slug}><Link href={`/insights/${p.slug}`} className={linkClass}>{p.title}</Link></li>
                ))}
                <li><Link href="/data/imaging" className={linkClass}>Medical imaging datasets with reports</Link></li>
              </ul>
            </div>
          </Container>
        </Section>
      </main>
    </>
  );
}
