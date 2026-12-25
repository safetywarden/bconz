import Link from "next/link";
import { areas } from "@/content/datasets";
import { posts } from "@/content/posts";
import { formatDate } from "@/components/insights/ArticlePage";

const linkClass = "font-semibold text-slate-950 underline underline-offset-4";

const paths = [
  {
    title: "Licensing data for research or AI",
    steps: [
      "Tell us your research question and the cohort you need.",
      "We confirm feasibility: whether a suitable cohort exists, its size, follow-up and data types.",
      "A data use agreement defines the permitted purpose and term.",
      "The de-identified dataset is quality-reviewed and delivered securely.",
    ],
    href: "/request-data",
    link: "Request research data",
  },
  {
    title: "Making your hospital's data available",
    steps: [
      "A readiness assessment shows what your data can support, inside your own network.",
      "READi de-identifies records, notes and images before anything is shared.",
      "You approve every buyer before a licence is signed.",
      "BCONZ handles licensing and shares the revenue with you.",
    ],
    href: "/data-partners",
    link: "See the Data Collaboration Programme",
    guide: { before: "New to this? Read our guide to ", text: "healthcare data licensing", href: "/insights/hospital-data-licensing-guide" },
  },
];

export const homeFaqs = [
  {
    q: "What does BCONZ do?",
    a: "BCONZ connects healthcare data with the research that needs it. Life sciences and AI teams license governed, de-identified real-world data through BCONZ, and hospitals, labs and imaging centres work with BCONZ to make their data available for research under their own control.",
  },
  {
    q: "Which data is available?",
    a: "Longitudinal US EHR data in ophthalmology, neurology, nephrology, respiratory, metabolic liver disease and inflammatory bowel disease, and medical imaging with clinical reports from partner networks in the United States and India. The cohort for each study is confirmed during feasibility.",
  },
  {
    q: "Is the data a free download?",
    a: "No. Each dataset is licensed for a defined research or development purpose under a data use agreement, after a feasibility review confirms it fits your study.",
  },
  {
    q: "Does BCONZ host patient data?",
    a: "No. Data stays with the organisation that owns it until a de-identified release is approved and delivered under a licence. BCONZ never receives identifiable patient data.",
  },
];

/** Home-page guide below the platform section: data areas, ways to work with BCONZ, latest insights and FAQs. */
export function HomeGuideSection() {
  const latest = [...posts].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 3);
  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600">Research data</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Real-world data by disease area</h2>
            <p className="mt-4 text-base leading-7 text-slate-700">
              Governed, de-identified datasets with longitudinal follow-up, licensed for research, real-world evidence and AI.
              Each is licensed for a defined purpose after a feasibility review, not downloaded.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => (
              <Link key={a.slug} href={`/data/${a.slug}`}
                    className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
                <p className="text-base font-semibold text-slate-950">{a.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{a.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600">How it works</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Two ways to work with BCONZ</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {paths.map((p) => (
              <div key={p.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-950">{p.title}</h3>
                <ol className="mt-5 list-decimal space-y-3 pl-5 text-base leading-7 text-slate-700">
                  {p.steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
                {p.guide && (
                  <p className="mt-5 text-base leading-7 text-slate-700">
                    {p.guide.before}<Link href={p.guide.href} className={linkClass}>{p.guide.text}</Link>.
                  </p>
                )}
                <Link href={p.href} className={`mt-6 inline-block ${linkClass}`}>{p.link} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600">Insights</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Latest guides on healthcare data</h2>
            </div>
            <Link href="/insights" className={linkClass}>All insights →</Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {latest.map((p) => (
              <Link key={p.slug} href={`/insights/${p.slug}`}
                    className="flex flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">{p.category}</p>
                <p className="mt-3 text-lg font-semibold leading-7 text-slate-950">{p.title}</p>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{p.description}</p>
                <p className="mt-4 text-xs text-slate-500">{formatDate(p.published)} · {p.readingTime}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600">Questions</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Common questions about BCONZ</h2>
          <div className="mt-10 space-y-4">
            {homeFaqs.map((f) => (
              <details key={f.q} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <summary className="cursor-pointer text-base font-semibold text-slate-950 outline-none">{f.q}</summary>
                <p className="mt-4 text-sm leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
