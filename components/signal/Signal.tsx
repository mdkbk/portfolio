import "@fontsource-variable/bricolage-grotesque/standard.css";
import { site } from "@/content/site";
import ContactForm from "@/components/ContactForm";
import ParticleName from "./ParticleName";
import ProjectIndex from "./ProjectIndex";
import Logo from "./Logo";
import s from "./Signal.module.css";

const resume = site.links.find((l) => l.label === "Resume");

/** Your name as a live point cloud, on cream paper. */
export default function Signal() {
  return (
    <div className={s.page} id="top">
      <header className={s.top}>
        <Logo name={site.name} />
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          {resume && <a href={resume.href} download="Maldika-Resume.pdf" className={s.resume} aria-label="Download resume (PDF)">
              Resume
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
              </svg>
            </a>}
        </nav>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="h-name">
          <h1 id="h-name" className="sr-only">{site.name}</h1>
          <ParticleName text={site.name} className={s.canvas} />
          <div className={s.heroFoot}>
            <p className={s.role}>{site.role}</p>
            <p className={s.intro}>{site.intro}</p>
            <p className={s.hint} aria-hidden="true">
              <span className={s.hintFine}>Run your cursor through the name.</span>
              <span className={s.hintTouch}>Tap or drag across the name.</span>
            </p>
          </div>
        </section>

        <section id="work" className={s.band} aria-labelledby="h-work">
          <h2 id="h-work" className={s.h2}>Work</h2>
          <ProjectIndex projects={site.projects} />
        </section>

        <section id="about" className={s.band} aria-labelledby="h-about">
          <h2 id="h-about" className={s.h2}>About</h2>
          <div className={s.about}>
            <p className={s.big}>{site.now}</p>
            <p>{site.story}</p>
            <p>{site.offDuty}</p>
          </div>
        </section>

        <section id="contact" className={s.band} aria-labelledby="h-contact">
          <h2 id="h-contact" className={s.h2}>Contact</h2>
          <div className={s.contact}>
            <p className={s.big}>Got a problem that needs AI pointed at it? Tell me about it.</p>
            <ContactForm c={{ form: s.form, field: s.field, label: s.label, input: s.input, textarea: s.input, button: s.button, status: s.status, error: s.error }} />
          </div>
        </section>
      </main>

      <footer className={s.foot}>
        <a href="#contact">Send me a message</a>
        {site.links.filter((l) => l.label !== "Resume").map((l) => (
          <a key={l.label} href={l.href} rel="noopener noreferrer" target={l.href.startsWith("http") || l.href.endsWith(".pdf") ? "_blank" : undefined}>{l.label}</a>
        ))}
      </footer>
    </div>
  );
}
