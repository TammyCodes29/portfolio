import type { ReactNode } from "react";
import ProjectCard from "@/components/ProjectCard";
import { profile, projects, skills } from "@/data/content";

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

type IconName = "home" | "work" | "about" | "stack" | "contact";

function NavigationIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></>,
    work: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" /></>,
    about: <><circle cx="12" cy="8" r="3.5" /><path d="M5 21c.7-4 3-6 7-6s6.3 2 7 6" /></>,
    stack: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    contact: <><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-5 3V7a2 2 0 0 1 1-2Z" /><path d="m6 9 6 4 6-4" /></>,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

const navigation: { href: string; label: string; icon: IconName }[] = [
  { href: "#main", label: "Home", icon: "home" },
  { href: "#work", label: "Projects", icon: "work" },
  { href: "#about", label: "About", icon: "about" },
  { href: "#skills", label: "Stack", icon: "stack" },
  { href: "#contact", label: "Contact", icon: "contact" },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="floating-header">
        <nav className="floating-nav" aria-label="Main navigation">
          <a href="#main" className="nav-monogram" aria-label={`${profile.name}, home`}>
            <img src="/love-portrait.jpeg" alt="" />
          </a>
          <span className="nav-divider" aria-hidden="true" />
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="nav-icon-link" aria-label={item.label} title={item.label}>
              <NavigationIcon name={item.icon} />
              <span className="nav-tooltip" aria-hidden="true">{item.label}</span>
            </a>
          ))}
          <span className="nav-divider nav-divider-end" aria-hidden="true" />
          <a className="nav-cta" href={`mailto:${profile.email}`}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main">
        <section className={`${container} hero-section`}>
          <div className="hero-content">
            <p className="hero-role"><span className="role-dot" /> FULL-STACK SOFTWARE ENGINEER</p>
            <h1>Building thoughtful<br className="desktop-break" /> products, end to end.</h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
              {profile.resume && <a className="button button-outline" href={profile.resume}>Download résumé <span aria-hidden="true">↗</span></a>}
            </div>
            <div className="hero-socials" aria-label="Professional profiles">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">GitHub <span aria-hidden="true">↗</span></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href={`mailto:${profile.email}`} aria-label="Email">Get in touch <span aria-hidden="true">↗</span></a>
            </div>
            <ul className="hero-tech" aria-label="Core technologies">
              {["React", "Next.js", "TypeScript", "Node.js"].map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="hero-bottomline">
            <span>PRODUCT-MINDED ENGINEERING</span>
            <span>INTERFACE <span aria-hidden="true">/</span> SYSTEMS <span aria-hidden="true">/</span> DELIVERY</span>
          </div>
        </section>

        <section id="work" className={`${container} section work-section`}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">A few things I&apos;ve been building</p>
              <h2>Selected projects<span className="accent-dot">.</span></h2>
            </div>
            <p className="section-intro">Useful products, considered details, and the engineering behind each one.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => <ProjectCard key={project.title} p={project} index={index} />)}
          </div>
        </section>

        <section id="about" className={`${container} section about-section`}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Beyond the UI</p>
              <h2>Product thinking meets<br />practical engineering<span className="accent-dot">.</span></h2>
            </div>
            <p className="section-intro">I enjoy owning a feature across the product: understanding what users need, shaping the experience, and connecting it to dependable data and services.</p>
          </div>
          <div className="approach-grid">
            <article className="approach-card">
              <span className="approach-index">01 / PRODUCT</span>
              <h3>Make the useful thing clear.</h3>
              <p>Start from the user&apos;s task, keep the flow focused, and make important information easy to act on.</p>
            </article>
            <article className="approach-card">
              <span className="approach-index">02 / SYSTEMS</span>
              <h3>Connect the pieces well.</h3>
              <p>Build typed interfaces around APIs, auth, persistence, and third-party services that work together.</p>
            </article>
            <article className="approach-card">
              <span className="approach-index">03 / QUALITY</span>
              <h3>Respect the edge cases.</h3>
              <p>Design for loading, empty, and error states, validate inputs, and keep key interactions accessible.</p>
            </article>
          </div>
        </section>

        <section id="skills" className={`${container} section toolkit-section`}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Tools I reach for</p>
              <h2>Technical toolkit<span className="accent-dot">.</span></h2>
            </div>
            <p className="section-intro">A modern stack for building across the frontend, backend, and integrations.</p>
          </div>
          <div className="toolkit-grid">
            {skills.map((group, index) => (
              <article className="toolkit-card" key={group.group}>
                <div className="toolkit-card-top">
                  <span className="toolkit-index">0{index + 1}</span>
                  <span aria-hidden="true">↗</span>
                </div>
                <h3>{group.group}</h3>
                <ul className="tool-tags">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className={`${container} contact-wrap`}>
          <div className="contact-panel">
            <div>
              <p className="eyebrow">Have a product to build?</p>
              <h2>Let&apos;s make something<br />people love to use<span className="accent-dot">.</span></h2>
              <p>I&apos;m open to remote software engineering opportunities and thoughtful collaborations.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>Email me <span aria-hidden="true">↗</span></a>
              <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${container} site-footer`}>
        <a href="#main" className="footer-brand">LOVE JINADU-PAUL<span className="accent-dot">.</span></a>
        <p>Designed and built with care · © {new Date().getFullYear()}</p>
        <a href="#main">Back to top ↑</a>
      </footer>
    </>
  );
}
