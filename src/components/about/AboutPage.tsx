import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Heading, Label, Subheading } from "@/components/ui/typography";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

const linkClass = "font-semibold text-slate-950 underline underline-offset-4";

const audiences = [
  {
    title: "For research and AI teams",
    text: "Pharmaceutical and biotech companies, CROs, healthcare AI developers and academic groups come to BCONZ for the real-world data their studies and models need: longitudinal EHR data in six disease areas and medical imaging with reports. Each dataset is licensed for a defined purpose after a feasibility review confirms it fits.",
    href: "/data",
    link: "Browse research data",
  },
  {
    title: "For hospitals, labs and imaging centres",
    text: "Healthcare organisations work with BCONZ to make their data useful for research without giving up control. We assess what the data can support, help de-identify it inside their own systems, find vetted buyers, handle licensing and share the revenue with them.",
    href: "/data-partners",
    link: "See the Data Collaboration Programme",
  },
];

const products = [
  {
    name: "READi",
    text: "Data readiness and de-identification software that runs inside a hospital's own network. It shows what the data can support, then removes or replaces identifiers in records, notes, HL7, FHIR, DICOM images and PDFs before anything is shared.",
    href: "/platform/readi",
  },
  {
    name: "DIA",
    text: "The Demand Intelligence Agent. It reads published research, grants and clinical trials to find organisations that have stated a need for specific data, with the evidence for each. Our analysis of 1,959 papers that state a data gap came from DIA.",
    href: "/platform/dia",
  },
  {
    name: "PIA",
    text: "Evidence-led clinical trial site selection and data partner identification, from public trial and publication records, with unknowns reported as unknown.",
    href: "/platform/pia",
  },
];

const principles = [
  { title: "We don't host your data", text: "Data stays with the organisation that owns it until it is released under a licence. BCONZ never receives identifiable patient data." },
  { title: "De-identified before release", text: "Identifiers are removed or replaced in structured records, free text and images, and each release is signed off by the data owner." },
  { title: "Licensed for a stated purpose", text: "Every licence names the permitted use and term, with no onward transfer and no re-identification." },
  { title: "Feasibility before promises", text: "We confirm what a dataset can support, from cohort size to follow-up and data types, before any agreement, and we report gaps rather than hide them." },
  { title: "Data owners decide", text: "Hospitals and labs approve every buyer before a licence is signed, and can decline any request." },
];

const offices = [
  { place: "Bangalore, India", detail: "Manipal County Road, Bangalore 560068" },
  { place: "Singapore", detail: "60 Paya Lebar Road, #06-53 Paya Lebar Square, Singapore 409051" },
];

export function AboutPage() {
  return (
    <main>
      <Section className="bg-slate-50">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-2xl space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600">About BCONZ</p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Building Trusted Healthcare Data Partnerships for Scientific Discovery
              </h1>
              <p className="text-lg leading-8 text-slate-700">
                BCONZ brings together healthcare organizations, life sciences companies and researchers through responsible healthcare data partnerships that support scientific discovery and innovation.
              </p>
              <p className="text-base leading-7 text-slate-700">
                Our work connects <Link href="/data-partners" className={linkClass}>healthcare data partners</Link> with <Link href="/solutions" className={linkClass}>research and life sciences teams</Link> through purpose-specific collaboration.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button variant="primary" size="large" as="a" href="/contact">
                  Contact BCONZ
                </Button>
                <Button variant="secondary" size="large" as="a" href="/data-partners">
                  Become a Data Partner
                </Button>
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <div className="space-y-6">
                <div className="rounded-[1.75rem] bg-slate-950 p-6 text-white">
                  <p className="text-sm uppercase tracking-[0.24em] text-teal-300">Our perspective</p>
                  <p className="mt-4 text-base leading-7">
                    We help institutions steward healthcare data in ways that center governance, research purpose and long-term collaboration.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Card className="p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-600">Scientific focus</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Support research programs with high-integrity healthcare data and a collaborative partnership approach.
                    </p>
                  </Card>
                  <Card className="p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-600">Institutional trust</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Build partnerships that preserve institutional governance and patient privacy.
                    </p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>What we do</Label>
            <Heading>Connecting healthcare data with the research that needs it</Heading>
            <Subheading>
              Most healthcare data never reaches research. Researchers say in print what their data lacked, while hospitals hold years of records and images that sit unused. BCONZ works on both sides of that gap.
            </Subheading>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {audiences.map((a) => (
              <Card key={a.title} className="p-8">
                <h2 className="text-xl font-semibold text-slate-950">{a.title}</h2>
                <p className="mt-4 text-base leading-7 text-slate-600">{a.text}</p>
                <Link href={a.href} className={`mt-5 inline-block ${linkClass}`}>{a.link} →</Link>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>Our platform</Label>
            <Heading>Three products behind every partnership</Heading>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {products.map((p) => (
              <Card key={p.name} className="p-6">
                <h3 className="text-xl font-semibold text-slate-950">{p.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{p.text}</p>
                <Link href={p.href} className={`mt-4 inline-block text-sm ${linkClass}`}>How {p.name} works →</Link>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>How we work</Label>
            <Heading>The rules every partnership follows</Heading>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <Card key={p.title} className="p-6">
                <h3 className="text-lg font-semibold text-slate-950">{p.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{p.text}</p>
              </Card>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-slate-600">
            Read our <Link href="/responsible-data-governance" className={linkClass}>responsible data and governance</Link> commitments and our <Link href="/responsible-ai-principles" className={linkClass}>responsible AI principles</Link>.
          </p>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <div className="mx-auto max-w-4xl space-y-6">
            <Label>Where we work</Label>
            <Heading>Offices in India and Singapore, partners in the United States and India</Heading>
            <p className="text-base leading-7 text-slate-700">
              BCONZ is the trading name of Bconz International (OPC) Pvt Ltd. We work with data partners in the United States and India, and with research and AI teams wherever their studies are. Data from India and much of Asia is scarce in the datasets most research and AI is built on, and widening that coverage is part of why we exist.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {offices.map((o) => (
                <Card key={o.place} className="p-6">
                  <h3 className="text-lg font-semibold text-slate-950">{o.place}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{o.detail}</p>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-4xl space-y-6">
            <Label>What we write</Label>
            <Heading>Practical guides from our work</Heading>
            <p className="text-base leading-7 text-slate-700">
              We publish what we learn about licensing, de-identifying and validating healthcare data, such as <Link href="/insights/what-research-papers-say-about-missing-data" className={linkClass}>what 1,959 research papers say about missing healthcare data</Link>, a <Link href="/insights/hospital-data-licensing-guide" className={linkClass}>guide to licensing hospital data for research</Link> and <Link href="/insights/de-identifying-medical-images" className={linkClass}>why removing the DICOM header isn&apos;t enough</Link>. See all <Link href="/insights" className={linkClass}>insights</Link>.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-teal-600">Our Commitment</p>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              Every partnership begins with listening, understanding institutional priorities and building relationships based on trust, transparency and scientific purpose.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-slate-950 p-10 text-center text-white shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-300">Ready to Start a Conversation?</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Button variant="primary" size="large" as="a" href="/contact">
                Contact BCONZ
              </Button>
              <Button variant="secondary" size="large" as="a" href="/data-partners">
                Become a Data Partner
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
