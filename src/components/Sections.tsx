import { profile } from "@/data/profile";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import { Arrow, Download, GitHub, LinkedIn, Mail, Phone } from "./Icons";

export function Background() {
  return (
    <div className="bg" aria-hidden>
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="blob blob-4" />
    </div>
  );
}

export function Hero() {
  return (
    <header className="hero" id="top">
      <div className="container">
        <Reveal>
          <div className="hero-card glass">
            <div className="photo-band">
              {profile.photo ? (
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
              ) : (
                <div className="initials" aria-label={profile.name}>{profile.initials}</div>
              )}
            </div>
            <div className="hero-text">
              <span className="badge glass">
                <span className="dot" />
                {profile.status}
              </span>
              <h1>{profile.name}</h1>
              <p className="role">{profile.title}</p>
              <p className="focus">{profile.focus}</p>
              <div className="actions">
                <a className="btn btn-primary" href={profile.resume} download="Sreelesh_C_Resume.pdf">
                  <Download /> Download Resume
                </a>
                <a className="btn btn-glass glass" href="#contact">Get in touch</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </header>
  );
}

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
    </Reveal>
  );
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Heading eyebrow="About" title="Building practical AI." />
        <Reveal>
          <div className="about-card glass">
            <div className="about-cols">
              {profile.about.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <p className="about-meta">Languages: {profile.languages}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <Heading eyebrow="Experience" title="Where I've worked." />
        <div className="timeline">
          {profile.experience.map((job, i) => (
            <Reveal key={job.role} delay={i * 80}>
              <article className="job glass">
                <div className="job-head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="org">{job.org} · {job.place}</p>
                  </div>
                  <span className="period">{job.period}</span>
                </div>
                <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Heading eyebrow="Projects" title="Things I've built." />
        <div className="grid-2">
          {profile.projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 100} className="card-wrap">
              <article className="card glass" style={{ height: "100%" }}>
                <div className="card-top">
                  <span className="tag">{p.tag}</span>
                  <span className="period">{p.period}</span>
                </div>
                <h3>{p.name}</h3>
                <p className="sub">{p.subtitle}</p>
                <p>{p.summary}</p>
                <div className="chips">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                <a className="card-link" href={p.link} target="_blank" rel="noreferrer">
                  View on GitHub <Arrow />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Heading eyebrow="Skills" title="Tools of the trade." />
        <Reveal>
          <div className="skills glass">
            {profile.skills.map((s) => (
              <div className="skill-row" key={s.group}>
                <h4>{s.group}</h4>
                <div className="chips">{s.items.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type Item = { name: string; by: string; year: string; note?: string };
function ListCard({ title, items }: { title: string; items: Item[] }) {
  return (
    <div className="list-card glass">
      <h3>{title}</h3>
      {items.map((it) => (
        <div className="row" key={it.name}>
          <div>
            <h4>{it.name}</h4>
            <p className="by">{it.by}</p>
            {it.note && <p className="note">{it.note}</p>}
          </div>
          <span className="period">{it.year}</span>
        </div>
      ))}
    </div>
  );
}

export function Education() {
  const e = profile.education;
  return (
    <section className="section" id="education">
      <div className="container">
        <Heading eyebrow="Education & Recognition" title="Learning, always." />
        <div className="stack">
          <Reveal>
            <ListCard title="Education" items={[{ name: e.degree, by: e.school, year: e.period, note: e.detail }]} />
          </Reveal>
          <Reveal>
            <ListCard title="Certifications" items={profile.certifications} />
          </Reveal>
          <Reveal>
            <ListCard title="Hackathons" items={profile.achievements} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const l = profile.links;
  return (
    <section className="section" id="contact">
      <div className="container">
        <Heading eyebrow="Contact" title="Let's talk." />
        <Reveal>
          <div className="contact-card glass">
            <div>
              <p className="lead">
                I'm looking for entry-level AI/ML engineering roles in the UAE, and I'm also open to data scientist and data analyst roles. Whether it's an opportunity or a question about my work,
                I'd love to hear from you.
              </p>
              <div className="contact-links">
                <a href={`mailto:${l.email}`}><Mail /> {l.email}</a>
                <a href={`tel:${l.phone.replace(/\s/g, "")}`}><Phone /> {l.phone}</a>
                <a href={l.linkedin} target="_blank" rel="noreferrer"><LinkedIn /> linkedin.com/in/sreelesh-c</a>
                <a href={l.github} target="_blank" rel="noreferrer"><GitHub /> github.com/Sreelesh-C</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">© {new Date().getFullYear()} {profile.name}. Designed &amp; built with Next.js.</div>
    </footer>
  );
}
