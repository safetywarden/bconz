import Link from "next/link";
import type { ReactNode } from "react";

export const inlineLinkClass = "font-semibold text-slate-950 underline underline-offset-4";

/** Renders [text](href) links and **bold** inside content text; other text is plain. */
export function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(m[3]
      ? <strong key={m.index} className="text-slate-950">{m[3]}</strong>
      : <Link key={m.index} href={m[2]} className={inlineLinkClass}>{m[1]}</Link>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
