import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Heading, Label, Subheading } from "@/components/ui/typography";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Icon } from "@/components/ui/icon";

// The data collaboration programme: what a licensing organisation gets,
// and what taking part requires.
const programme = [
  {
    title: "Demand intelligence with DIA",
    description: "See which organisations have published a need for data like yours, and which of those needs your dataset meets.",
    href: "/platform/dia",
  },
  {
    title: "No hosting by BCONZ",
    description: "BCONZ does not buy or host your data. You decide what is licensed, to whom and on what terms.",
  },
  {
    title: "Licence income for your data",
    description: "You earn licence income each time your data is licensed, under the terms of your partnership agreement. Where we refer a buyer to you, our fee is paid only after the buyer pays you.",
  },
  {
    title: "Pricing and negotiation",
    description: "We quote above your floor price, report every offer to you and protect your base price.",
  },
];

// Data curation services for hospitals and laboratories; READi covers the live ones so far.
const curation = [
  {
    title: "Data readiness assessment",
    description: "READi runs inside your systems. It first shows what your data can support, then de-identifies it under your own approval before anything is shared.",
    href: "/platform/readi",
    available: true,
  },
  {
    title: "De-identification",
    description: "READi removes or replaces identifiers in records, clinical notes, HL7, FHIR, DICOM images and PDFs inside your network, and your approver signs off each release.",
    href: "/platform/readi",
    available: true,
  },
  {
    title: "Harmonisation to a common data model",
    description: "Mapping to models such as OMOP, so researchers can analyse your data alongside other sources.",
    available: false,
  },
  {
    title: "Quality review",
    description: "Completeness, consistency and image–report matching checked, with a report your governance team can use.",
    available: false,
  },
];

const requirements = [
  "A registered organisation (a hospital, health system, imaging or diagnostic provider, laboratory, biobank or research institute) with the legal right to license its data for de-identified research and commercial use.",
  "Data that meets BCONZ's quality requirements for its type: for example, clinical records with demographics, diagnoses and free-text notes; medical images with the radiologist's report; or molecular results with the raw files. We assess this with you first.",
  "Where your data grows over time, regular updates, delivered under each licence. Longitudinal data is what researchers value most.",
  "Approval through your own governance or ethics process for the uses you agree to.",
];

const partners = [
  {
    title: "Hospitals",
    icon: "clinical" as const,
    description: "Support responsible research collaboration across health system networks and academic medical centers.",
    opportunities: ["Clinical program development", "Cohort validation", "Outcome research"],
  },
  {
    title: "Cancer Centers",
    icon: "trust" as const,
    description: "Participate in oncology research through structured data partnerships and tumor registry alignment.",
    opportunities: ["Biomarker studies", "Clinical trial matching", "Translational oncology"],
  },
  {
    title: "Diagnostic Laboratories",
    icon: "data" as const,
    description: "Work with BCONZ to connect laboratory insights with clinical research programs and study design.",
    opportunities: ["Lab-based research", "Diagnostic validation", "Result-driven cohorts"],
  },
  {
    title: "Genomics Laboratories",
    icon: "genomics" as const,
    description: "Enable molecular research collaborations that pair genomic findings with healthcare outcomes.",
    opportunities: ["Genomic discovery", "Variant research", "Precision study support"],
  },
  {
    title: "Biobanks",
    icon: "biospecimen" as const,
    description: "Align specimen resources with research programs while preserving provenance and oversight.",
    opportunities: ["Sample-based studies", "Biomarker research", "Translational partnerships"],
  },
  {
    title: "Research Institutes",
    icon: "research" as const,
    description: "Advance scientific collaboration by connecting institutional research with trusted healthcare data partners.",
    opportunities: ["Collaborative research", "Study design", "Publication support"],
  },
  {
    title: "Academic Medical Centers",
    icon: "partnership" as const,
    description: "Partner on institution-led research programs that integrate clinical and translational science.",
    opportunities: ["Grant-supported studies", "Clinical insights", "Interdisciplinary research"],
  },
  {
    title: "Healthcare Networks",
    icon: "governance" as const,
    description: "Build collaborative research programs across connected provider organizations and systems.",
    opportunities: ["Network studies", "Population health research", "Data stewardship"],
  },
];

const reasons = [
  {
    title: "Research Collaboration",
    description: "Participate in scientific research projects with life sciences organizations.",
  },
  {
    title: "Institutional Visibility",
    description: "Increase participation in national and international research initiatives.",
  },
  {
    title: "Research Readiness",
    description: "Improve understanding of available clinical and molecular data assets.",
  },
  {
    title: "Responsible Governance",
    description: "Project-specific governance and institutional oversight remain central to every engagement.",
  },
  {
    title: "Knowledge Sharing",
    description: "Collaborate with researchers, clinicians and data scientists across disciplines.",
  },
  {
    title: "Long-Term Value",
    description: "Support sustainable research collaborations that benefit institutions, researchers and future patients.",
  },
];

const dealSteps = [
  { title: "Qualify", description: "We screen the buyer's need, use case, budget and country." },
  { title: "Register", description: "We register the buyer with you by email before you are named." },
  { title: "Evaluate", description: "NDA and evaluation terms, with a free sample you approve." },
  { title: "Price", description: "We quote above your floor price and report every offer to you." },
  { title: "License", description: "The licence is signed, directly with you or through BCONZ as your agreement sets out, and the data is delivered." },
];

const readiness = [
  "Clinical Data",
  "Genomics",
  "Multi-omics",
  "Imaging",
  "Digital Pathology",
  "Biospecimens",
  "Real World Data",
  "Metadata & Cohort Discovery",
];

const compliance = [
  {
    title: "Territory",
    description: "No licences to countries of concern under the US DOJ bulk sensitive data rule (28 CFR Part 202), including China, Russia, Iran, North Korea, Cuba and Venezuela, or to sanctioned countries.",
  },
  {
    title: "Buyer screening",
    description: "Identity, ownership, intended use and hosting country are checked before you are named. No buyers 50% or more owned or controlled from restricted countries.",
  },
  {
    title: "De-identification",
    description: "To HIPAA Safe Harbor, or a stricter standard your governance requires.",
  },
  {
    title: "Evaluation terms",
    description: "Samples for evaluation only: no training, no re-identification, deletion within 90 days.",
  },
  {
    title: "Licence protections",
    description: "No onward transfer, no re-identification and no access from restricted countries.",
  },
  {
    title: "Non-circumvention",
    description: "Every introduction is registered in writing and protected.",
  },
];

const benefits = [
  "Earn Licensing Revenue",
  "Advance Research",
  "Support Precision Medicine",
  "Expand Scientific Collaboration",
  "Increase Research Visibility",
  "Strengthen Institutional Capability",
  "Enable Multi-Institution Studies",
];

export const dataPartnerFaqs = [
  {
    question: "How do data partners benefit financially?",
    answer:
      "You earn licence income each time your de-identified data is licensed. Depending on your agreement, you either license directly to the buyer and pay BCONZ a fee only after the buyer pays you, or BCONZ licenses on your behalf and pays you a share of the revenue.",
  },
  {
    question: "What kinds of data can we contribute?",
    answer:
      "Clinical and EHR data, medical imaging with reports, laboratory and molecular data, and biospecimen-linked data. Requirements differ by type; a READi readiness assessment shows what your data can support.",
  },
  {
    question: "Do we have to buy anything from BCONZ to take part?",
    answer:
      "No. Taking part in the data collaboration programme does not require your organisation to buy any BCONZ product or service.",
  },
  {
    question: "Who can become a BCONZ Data Partner?",
    answer:
      "Hospitals, cancer centers, laboratories, biobanks, research institutes and healthcare networks can partner with BCONZ through institution-led collaboration.",
  },
  {
    question: "Can multiple hospitals participate?",
    answer:
      "Yes. BCONZ supports multi-institution studies that preserve each partner's governance and research priorities.",
  },
  {
    question: "Does BCONZ require exclusive partnerships?",
    answer:
      "No. Partnerships are non-exclusive.",
  },
  {
    question: "How are research projects evaluated?",
    answer:
      "Projects are reviewed for scientific fit, institutional governance, and available data assets before collaboration begins.",
  },
  {
    question: "How is governance maintained?",
    answer:
      "Governance is maintained through collaborative planning, project-specific oversight and transparent engagement practices.",
  },
  {
    question: "Can institutions decide which projects to support?",
    answer:
      "Yes. Institutions retain decision-making authority over the projects they choose to support and the research scope.",
  },
];

export function DataPartnersPage() {
  return (
    <main>
      <Section className="bg-slate-50">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-2xl space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600">Healthcare Organizations</p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Partner with BCONZ to Advance Scientific Discovery
              </h1>
              <p className="text-lg leading-8 text-slate-700">
                BCONZ collaborates with hospitals, laboratories and research institutions to support responsible healthcare data partnerships that accelerate scientific research while respecting institutional governance and patient privacy.
              </p>
              <p className="text-base leading-7 text-slate-700">
                Institutions can understand research readiness across <Link href="/data" className="font-semibold text-slate-950 underline underline-offset-4">clinical, genomic, imaging and real-world data</Link>, then explore how BCONZ supports <Link href="/solutions" className="font-semibold text-slate-950 underline underline-offset-4">life sciences and healthcare AI collaborations</Link>.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button variant="primary" size="large" as="a" href="/contact">
                  Become a Data Partner
                </Button>
                <Button variant="secondary" size="large" as="a" href="/contact">
                  Contact BCONZ
                </Button>
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <div className="space-y-6">
                <div className="rounded-[1.75rem] bg-slate-950 p-6 text-white shadow-sm">
                  <p className="text-sm uppercase tracking-[0.24em] text-teal-300">Institution-led partnerships</p>
                  <p className="mt-4 text-base leading-7">
                    Collaborations are built around scientific goals and governance: de-identified data is licensed only for defined, approved purposes, and partners share in the value it creates.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Card className="p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-600">Respectful collaboration</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Research partnerships designed to align with institutional policies and priorities.
                    </p>
                  </Card>
                  <Card className="p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-600">Scientific focus</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Support for research programs that advance healthcare knowledge and patient-centered science.
                    </p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="data-collaboration">
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>Data Collaboration Programme</Label>
            <Heading>Put your real-world data to work for research, and share in the value it creates</Heading>
            <Subheading>
              Every record, image and test result holds lessons that could help the next patient. BCONZ works with
              organisations that hold real-world data to make it available, de-identified and under governance, to
              academic, life sciences and healthcare AI teams. You decide what is shared and for what purpose; we do the
              work of making it research-ready and finding the teams who need it.
            </Subheading>
            <p className="mt-4 text-base leading-7 text-slate-700">
              Our guide to <Link href="/insights/hospital-data-licensing-guide" className="font-semibold text-slate-950 underline underline-offset-4">healthcare data licensing</Link> explains the steps, from governance to revenue.
              Hold an imaging archive? See how to <Link href="/data-partners/sell-medical-images-ai-training" className="font-semibold text-slate-950 underline underline-offset-4">sell or license medical images</Link> for AI training.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {programme.map((item) => (
              <Card key={item.title} className="p-6">
                <p className="text-lg font-semibold text-slate-950">{item.title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                {item.href ? (
                  <Link href={item.href} className="mt-4 inline-flex text-sm font-semibold text-slate-950 underline underline-offset-4">
                    Learn more
                  </Link>
                ) : null}
              </Card>
            ))}
          </div>

          <div className="mt-10 rounded-[2rem] border border-slate-200 bg-slate-50 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-600">Who can take part</p>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-700">
              {requirements.map((r) => <li key={r}>{r}</li>)}
            </ul>
            <p className="mt-5 text-xs leading-6 text-slate-500">
              Taking part does not require your organisation to buy any BCONZ product or service.
            </p>
            <div className="mt-6">
              <Button variant="primary" size="large" as="a" href="/contact">
                Discuss a data collaboration
              </Button>
            </div>
          </div>

          <div id="data-curation" className="mt-20 scroll-mt-24">
            <div className="mx-auto max-w-4xl space-y-6 text-center">
              <Label>Data Curation Services</Label>
              <Heading>Make your data research-ready, whether or not you license it</Heading>
              <Subheading>
                BCONZ is adding data curation services for hospitals and laboratories. You choose where the work happens:
                inside your own systems, or in an approved cloud environment where data is processed and then deleted.
                BCONZ does not host your data.
              </Subheading>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {curation.map((item) => (
                <Card key={item.title} className="p-6">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.available ? "bg-teal-50 text-teal-700" : "bg-slate-100 text-slate-600"}`}>
                    {item.available ? "Available now" : "Coming soon"}
                  </span>
                  <p className="mt-4 text-lg font-semibold text-slate-950">{item.title}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                  {item.href ? (
                    <Link href={item.href} className="mt-4 inline-flex text-sm font-semibold text-slate-950 underline underline-offset-4">
                      Learn more
                    </Link>
                  ) : null}
                </Card>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center gap-4 text-center">
              <p className="text-sm leading-6 text-slate-600">
                Curation is a separate service. You don&apos;t need it to license your data through BCONZ.
              </p>
              <Button variant="secondary" size="large" as="a" href="/contact">
                Register interest
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>Who Can Partner</Label>
            <Heading>Trusted healthcare organizations that collaborate with BCONZ</Heading>
            <Subheading>
              BCONZ works with hospitals, laboratories, biobanks and research institutes through governance-first partnership models.
            </Subheading>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((partner) => (
              <Card key={partner.title} className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-50 text-slate-950">
                  <Icon name={partner.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-slate-950">{partner.title}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-600">{partner.description}</p>
                <div className="mt-5 space-y-2 text-sm leading-6 text-slate-600">
                  <p className="font-semibold text-slate-900">Collaboration opportunities</p>
                  <ul className="list-disc space-y-1 pl-5">
                    {partner.opportunities.map((opportunity) => (
                      <li key={opportunity}>{opportunity}</li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>Why Partner with BCONZ</Label>
            <Heading>Building Long-Term Scientific Partnerships</Heading>
            <Subheading>
              Purposeful engagement for healthcare organizations that want to support collaborative research with trusted governance.
            </Subheading>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => (
              <Card key={reason.title} className="p-6">
                <p className="text-lg font-semibold text-slate-950">{reason.title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{reason.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>How a Deal Runs</Label>
            <Heading>How a deal runs, step by step</Heading>
            <Subheading>
              You approve every buyer before a licence is signed.
            </Subheading>
          </div>

          <div className="mt-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {dealSteps.map((step, index) => (
                <div key={step.title} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-950 text-white text-lg font-semibold">
                    {index + 1}
                  </div>
                  <p className="mt-4 text-lg font-semibold text-slate-950">{step.title}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>Data Readiness</Label>
            <Heading>Preparing Research-Ready Healthcare Data</Heading>
            <Subheading>
              BCONZ helps institutions understand and organize available data assets without implying that data must leave the institution.
            </Subheading>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {readiness.map((item) => (
              <Card key={item} className="p-6">
                <p className="text-lg font-semibold text-slate-950">{item}</p>
              </Card>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-600">READi readiness assessment</p>
              <p className="mt-3 text-xl font-semibold text-slate-950">Know what your data can support — without it leaving your systems</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                READi runs read-only inside your environment and reports patients, longitudinal follow-up, coding
                and identifier columns. It blocks network use and writes only aggregate counts, which you review
                before deciding whether to share.
              </p>
              <a href="/platform/readi" className="mt-5 inline-flex text-sm font-semibold text-slate-950 underline underline-offset-4">Healthcare data readiness assessment</a>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-600">DIA demand intelligence</p>
              <p className="mt-3 text-xl font-semibold text-slate-950">See who has published a need for data like yours</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                DIA matches your dataset&apos;s profile against the data gaps research teams state in their own papers,
                grants and trials, and shows which of their needs your data meets — and which it does not.
              </p>
              <a href="/platform/dia" className="mt-5 inline-flex text-sm font-semibold text-slate-950 underline underline-offset-4">Healthcare data monetization with DIA</a>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>Compliance</Label>
            <Heading>Compliance is part of every deal</Heading>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {compliance.map((item) => (
              <Card key={item.title} className="p-6">
                <p className="text-lg font-semibold text-slate-950">{item.title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>Partnership Benefits</Label>
            <Heading>Benefits for institutional research partners</Heading>
            <Subheading>
              Research collaboration, visibility and a share of the value your data creates.
            </Subheading>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item) => (
              <Card key={item} className="p-6">
                <p className="text-lg font-semibold text-slate-950">{item}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <Label>Frequently Asked Questions</Label>
            <Heading>Questions institutions ask about partnership</Heading>
            <Subheading>
              Clear answers to governance, collaboration and research evaluation questions.
            </Subheading>
          </div>

          <div className="mt-12 space-y-4">
            {dataPartnerFaqs.map((item) => (
              <details key={item.question} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm" tabIndex={0}>
                <summary className="cursor-pointer text-base font-semibold text-slate-950 outline-none transition hover:text-slate-900">
                  {item.question}
                </summary>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-950 text-white">
        <Container>
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-slate-800 bg-slate-900/95 p-10 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-300">
              Let&apos;s Build the Future of Healthcare Research Together
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Button variant="primary" size="large" as="a" href="/contact">
                Become a Data Partner
              </Button>
              <Button variant="secondary" size="large" as="a" href="/contact">
                Contact BCONZ
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
