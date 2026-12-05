import SpotlightCard from "./SpotlightCard";
import type { Project } from "@/data/content";

function LinkButton({ href, label, primary }: { href: string; label: string; primary?: boolean }) {
  const base = "inline-flex min-h-11 items-center rounded-full px-5 text-sm font-medium";
  if (!href) return null;
  return <a href={href} target="_blank" rel="noreferrer" className={`${base} ${primary ? "bg-teal-300 text-slate-950 hover:bg-teal-200" : "border border-white/20 hover:bg-white/10"}`}>{label} ↗</a>;
}

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <SpotlightCard className="grid gap-8 p-5 sm:p-8 md:grid-cols-2">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-widest text-teal-300">{p.status}</p>
        <h3 className="font-display mt-2 text-2xl font-semibold">{p.title}</h3>
        <p className="mt-3 text-slate-300">{p.summary}</p>
        <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((s, i) => <li key={i} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{s}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton href={p.demo} label="Live demo" primary />
          <LinkButton href={p.code} label="Source code" />
        </div>
        {p.demoNote && <p className="mt-3 text-sm text-slate-400">{p.demoNote}</p>}
      </div>
      <div className="min-w-0">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" className="aspect-[1.97] w-full rounded-xl border border-white/10 object-cover" />
        ) : (
          <div aria-hidden className="font-display grid aspect-video place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-teal-400/20 to-indigo-500/25 px-4 text-center text-3xl font-semibold text-white/80">{p.title}</div>
        )}
        <details className="mt-4 rounded-xl border border-white/10 p-4" open>
          <summary className="cursor-pointer font-medium">Case study</summary>
          <div className="mt-3 text-sm text-slate-300">
            <p>{p.problem}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-teal-300">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
        </details>
      </div>
    </SpotlightCard>
  );
}
