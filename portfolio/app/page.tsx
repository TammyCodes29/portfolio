import ProjectCard from "@/components/ProjectCard";
import { profile, projects, skills } from "@/data/content";

const btn = "inline-flex min-h-11 items-center rounded-full px-6 text-sm font-medium";
const h2 = "font-display mb-8 text-3xl font-semibold";
const wrap = "mx-auto max-w-5xl px-4 sm:px-6";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:bg-teal-300 focus:p-3 focus:text-slate-950">Skip to content</a>
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[#070b14]/80 backdrop-blur">
        <nav aria-label="Main" className={`${wrap} flex flex-wrap items-center justify-between gap-x-4`}>
          <a href="#main" className="font-display py-3 font-semibold">{profile.name}</a>
          <div className="flex gap-5 text-sm text-slate-300">
            {["Projects", "Skills", "Contact"].map((s) => <a key={s} href={`#${s.toLowerCase()}`} className="py-3 hover:text-white">{s}</a>)}
          </div>
        </nav>
      </header>
      <main id="main">
        <section className="aurora">
          <div className={`${wrap} rise py-20 sm:py-32`}>
            <p className="text-teal-300">{profile.name} · {profile.role}</p>
            <h1 className="font-display mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">{profile.headline}</h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={`${btn} bg-teal-300 text-slate-950 hover:bg-teal-200`}>View projects</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className={`${btn} border border-white/20 hover:bg-white/10`}>GitHub ↗</a>
              {profile.resume && <a href={profile.resume} className={`${btn} border border-white/20 hover:bg-white/10`}>Résumé</a>}
            </div>
          </div>
        </section>
        <section id="projects" className={`${wrap} py-16`}>
          <h2 className={h2}>Selected projects</h2>
          <div className="space-y-6">{projects.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
        </section>
        <section id="skills" className={`${wrap} py-16`}>
          <h2 className={h2}>Skills</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group} className="rounded-2xl border border-white/10 p-6">
                <h3 className="font-display font-semibold text-teal-300">{s.group}</h3>
                <ul className="mt-3 space-y-1 text-slate-300">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
        <section id="contact" className={`${wrap} py-20`}>
          <div className="aurora rounded-3xl border border-white/10 p-6 sm:p-12">
            <h2 className="font-display text-3xl font-semibold">Let&apos;s work together</h2>
            <p className="mt-3 text-slate-300">I&apos;m open to remote JavaScript and full-stack developer roles.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className={`${btn} bg-teal-300 text-slate-950`}>Email me</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={`${btn} border border-white/20`}>LinkedIn ↗</a>
            </div>
          </div>
        </section>
      </main>
      <footer className={`${wrap} border-t border-white/10 py-8 text-sm text-slate-400`}>© 2026 {profile.name}</footer>
    </>
  );
}
