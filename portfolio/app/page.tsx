import ProjectCard from "@/components/ProjectCard";
import { profile, projects, skills } from "@/data/content";

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const sectionLabel = "eyebrow";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <nav aria-label="Main navigation" className={`${container} nav-inner`}>
          <a href="#main" className="brand" aria-label={`${profile.name}, home`}>
            <span className="brand-mark" aria-hidden="true">LJ</span>
            <span>{profile.name}</span>
          </a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#about">Approach</a>
            <a href="#skills">Toolkit</a>
            <a href="#contact" className="nav-contact">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className={`${container} hero-wrap`}>
          <div className="hero-panel">
            <div className="hero-copy">
              <p className="availability"><span aria-hidden="true" /> Open to remote opportunities</p>
              <p className="hero-role">{profile.role} <span aria-hidden="true">/</span> React · TypeScript · Node.js</p>
              <h1>{profile.headline}</h1>
              <p className="hero-intro">{profile.intro}</p>
              <div className="hero-actions">
                <a className="button button-light" href="#work">Explore selected work <span aria-hidden="true">↓</span></a>
                <a className="button button-outline" href={`mailto:${profile.email}`}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
              </div>
              <nav className="hero-socials" aria-label="Professional profiles">
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                {profile.resume && <a href={profile.resume}>Résumé <span aria-hidden="true">↓</span></a>}
              </nav>
            </div>

            <aside className="hero-aside" aria-label="Engineering focus">
              <div className="aside-topline">
                <span>ENGINEERING FOCUS</span>
                <span aria-hidden="true">01 — 03</span>
              </div>
              <p className="aside-heading">From interface<br />to infrastructure.</p>
              <div className="focus-list">
                <div><span className="focus-index">01</span><span>Product-minded frontend</span><span aria-hidden="true">↗</span></div>
                <div><span className="focus-index">02</span><span>Reliable APIs &amp; data</span><span aria-hidden="true">↗</span></div>
                <div><span className="focus-index">03</span><span>Real-time experiences</span><span aria-hidden="true">↗</span></div>
              </div>
              <p className="aside-footnote">Thoughtful details. Practical engineering. Useful software.</p>
            </aside>
          </div>
          <div className="hero-caption">
            <span>Product-minded engineering · Remote opportunities</span>
            <a href="#work">Scroll to explore <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section id="work" className={`${container} section work-section`}>
          <div className="section-heading">
            <div>
              <p className={sectionLabel}>A selection of things I&apos;ve built</p>
              <h2>Selected work<span className="heading-period">.</span></h2>
            </div>
            <p className="section-intro">Real products, real constraints, and the engineering decisions behind them.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => <ProjectCard key={project.title} p={project} index={index} />)}
          </div>
        </section>

        <section id="about" className={`${container} section approach-section`}>
          <div className="section-heading">
            <div>
              <p className={sectionLabel}>How I think about building</p>
              <h2>Good engineering is felt<span className="heading-period">.</span></h2>
            </div>
            <p className="section-intro">The best implementation is more than code that works. It makes the whole product clearer, safer, and easier to keep improving.</p>
          </div>
          <div className="principle-grid">
            <article className="principle-card">
              <span className="principle-number">01 / PRODUCT</span>
              <h3>Start with the user&apos;s job.</h3>
              <p>Understand the friction first, then shape a focused experience around what people actually need to do.</p>
            </article>
            <article className="principle-card">
              <span className="principle-number">02 / SYSTEMS</span>
              <h3>Think across boundaries.</h3>
              <p>Connect accessible interfaces to well-defined APIs, authentication, and data models that make sense together.</p>
            </article>
            <article className="principle-card">
              <span className="principle-number">03 / CRAFT</span>
              <h3>Make the details dependable.</h3>
              <p>Account for responsive layouts, real-time updates, form validation, and the less obvious states in between.</p>
            </article>
          </div>
        </section>

        <section id="skills" className={`${container} section toolkit-section`}>
          <div className="section-heading">
            <div>
              <p className={sectionLabel}>Tools I use to get the job done</p>
              <h2>My toolkit<span className="heading-period">.</span></h2>
            </div>
            <p className="section-intro">A practical stack for shipping polished web products end to end.</p>
          </div>
          <div className="toolkit-grid">
            {skills.map((group, index) => (
              <article className="toolkit-card" key={group.group}>
                <div className="toolkit-card-top">
                  <span className="toolkit-index">0{index + 1}</span>
                  <span className="toolkit-arrow" aria-hidden="true">↗</span>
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
              <p className="eyebrow">Have a good one in mind?</p>
              <h2>Let&apos;s build something<br />people love to use<span className="heading-period">.</span></h2>
              <p>I&apos;m open to remote software engineering opportunities and thoughtful collaborations.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-light" href={`mailto:${profile.email}`}>Email me <span aria-hidden="true">↗</span></a>
              <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${container} site-footer`}>
        <a href="#main" className="footer-brand">{profile.name}<span className="heading-period">.</span></a>
        <p>Designed and built with care · © {new Date().getFullYear()} {profile.name}</p>
        <a href="#main">Back to top ↑</a>
      </footer>
    </>
  );
}
