import Image from "next/image";
import SpotlightCard from "./SpotlightCard";
import type { Project } from "@/data/content";

function ProjectLink({ href, label, primary }: { href: string; label: string; primary?: boolean }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`project-link ${primary ? "project-link-primary" : ""}`}
    >
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <SpotlightCard className="project-card">
      <div className="project-topline">
        <span className="project-number">0{index + 1} / SELECTED PROJECT</span>
        <span>ENGINEERING CASE STUDY</span>
      </div>
      <div className="project-layout">
        <a
          className="project-visual"
          href={p.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${p.title} live demo`}
        >
          <Image
            src={p.image}
            alt={`Screenshot of ${p.title}`}
            width={1400}
            height={710}
            sizes="(max-width: 800px) 100vw, 55vw"
            className={`project-image-${p.imageFit ?? "cover"}`}
            unoptimized
          />
        </a>
        <div className="project-content">
          <span className="project-status">{p.status}</span>
          <h3>{p.title}</h3>
          <p className="project-summary">{p.summary}</p>
          <p className="project-problem"><strong>Challenge</strong><br />{p.problem}</p>
          <ul className="project-highlights" aria-label="Engineering highlights">
            {p.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
          <ul className="project-stack" aria-label="Technology stack">
            {p.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="project-actions">
            <ProjectLink href={p.demo} label="Live demo" primary />
            <ProjectLink href={p.code} label="Source code" />
          </div>
          {p.demoNote && <p className="project-note">{p.demoNote}</p>}
        </div>
      </div>
    </SpotlightCard>
  );
}
