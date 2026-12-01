import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { createMetadata } from "@/lib/metadata";
import { getPageSeo } from "@/lib/seo";
import { webPageJsonLd } from "@/lib/seo/json-ld";

/**
 * The READi hub, served at readi.bconz.com (the proxy rewrites that host's root here) and at www.bconz.com/readi.
 * Information only: no downloads, no uploads, no patient data. The installer is sent privately to each hospital.
 */
const path = "/readi" as const;

// noindex, follow: the hub would compete with /platform/readi (the indexed READi page) for the same searches.
export const metadata = createMetadata({
  ...getPageSeo(path),
  robots: { index: false, follow: true },
});

const steps: Array<{ icon: IconName; title: string; text: string }> = [
  {
    icon: "data",
    title: "Assess",
    text: "See what your data can support: patients, follow-up, coding and identifiers. Only counts leave, never patient values.",
  },
  {
    icon: "governance",
    title: "De-identify",
    text: "Remove or replace identifiers in records, notes, HL7, FHIR, DICOM and PDFs, on your own computer.",
  },
  {
    icon: "trust",
    title: "Release under your approval",
    text: "Your approver signs off every release, to buyers BCONZ has certified for your hospital.",
  },
];

const existing = [
  { label: "Request the installer", text: "Sent privately to your IT team, with its fingerprint." },
  { label: "Renew your licence", text: "A new licence file for your hospital." },
  { label: "Add a buyer", text: "A buyer certificate for an agreed partner." },
];

export default function Page() {
  return (
    <>
      <JsonLd id="ld-readi-hub" data={webPageJsonLd(path)} />
      <main>
        <Section className="bg-slate-50">
          <Container>
            <div className="max-w-3xl space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600">READi by BCONZ</p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Data readiness and de-identification, inside your hospital.
              </h1>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button variant="primary" size="large" as="a" href="/contact?interest=readi-demo#contact-form">Request a demo</Button>
                <Button variant="secondary" size="large" as="a" href="/platform/readi">How READi works</Button>
              </div>
              <p className="text-sm leading-6 text-slate-600">BCONZ runs a guided demo for you, on synthetic data.</p>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="grid gap-6 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-lg font-semibold text-slate-950">{s.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{s.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-[2rem] bg-slate-950 p-8 text-white sm:p-10">
              <h2 className="text-2xl font-semibold tracking-tight">Your data stays with you.</h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-slate-200">
                READi runs offline inside your network. BCONZ never receives identifiable data.
              </p>
            </div>
          </Container>
        </Section>

        <Section className="bg-slate-50">
          <Container>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Already using READi?</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {existing.map((e) => (
                <Link key={e.label} href="/contact?interest=readi-support#contact-form"
                      className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
                  <p className="text-base font-semibold text-slate-950">{e.label} →</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{e.text}</p>
                </Link>
              ))}
            </div>
            <p className="mt-10 text-sm leading-6 text-slate-600">
              READi is designed to support DPDP and HIPAA compliance. It is not a legal certification.
            </p>
          </Container>
        </Section>
      </main>
    </>
  );
}
