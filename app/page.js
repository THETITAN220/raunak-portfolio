import Reveal from '@/components/Reveal'
import Stats from '@/components/Stats'
import ProjectsGrid from '@/components/ProjectsGrid'
import ContactActions from '@/components/ContactActions'
import {
  profile,
  highlights,
  links,
  experience,
  education,
  skills,
  hackathons,
} from '@/lib/data'

const Section = ({ id, num, title, subtitle, children }) => (
  <section id={id} className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
    <Reveal>
      <div className="mb-8 border-b border-border pb-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          {num} / {title}
        </p>
        {subtitle && (
          <p className="mt-1.5 text-sm text-muted">{subtitle}</p>
        )}
      </div>
    </Reveal>
    {children}
  </section>
)

export default function Home() {
  return (
    <>
      <section
        id="hero"
        className="mx-auto max-w-5xl px-6 pb-16 pt-14 sm:pb-24 sm:pt-20"
      >
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            {profile.availability}
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-6xl">
            {profile.name}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-2 text-lg font-semibold text-primary sm:text-xl">
            {profile.role} · {profile.location}
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">
            {profile.tagline}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn">
              Explore Projects
            </a>
            <a href="/resume.pdf" download className="btn-o">
              Download Resume
            </a>
            <a href="#contact" className="btn-o">
              Contact Me
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-muted">
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary"
            >
              GitHub ↗
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary"
            >
              LinkedIn ↗
            </a>
            <a
              href={links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary"
            >
              LeetCode ↗
            </a>
            <a
              href={links.codeforces}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary"
            >
              Codeforces ↗
            </a>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.label} className="surface-box p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  {h.label}
                </p>
                <p className="mt-1.5 text-base font-bold text-ink">{h.value}</p>
                <p className="mt-0.5 text-xs text-muted">{h.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <Section
        id="experience"
        num="01"
        title="Experience & Education"
        subtitle="Industry internship impact and computer science academic background."
      >
        <div className="space-y-6">
          {experience.map((e) => (
            <Reveal key={e.org}>
              <div className="card p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-ink">{e.role}</h3>
                    <p className="mt-0.5 text-base font-semibold text-primary">
                      {e.org}
                    </p>
                  </div>
                  <div className="text-left font-mono text-xs text-muted sm:text-right">
                    <p className="font-semibold text-ink">{e.when}</p>
                    <p className="mt-0.5">{e.where}</p>
                  </div>
                </div>

                <ul className="mt-5 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-ink">
                  {e.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {e.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <div className="surface-box flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Education
                </p>
                <h3 className="mt-1 text-lg font-bold text-ink">
                  {education.degree}
                </h3>
                <p className="text-sm font-medium text-muted">
                  {education.institution} · {education.where}
                </p>
              </div>
              <div className="text-left font-mono text-xs sm:text-right">
                <p className="text-base font-bold text-primary">
                  CGPA {education.cgpa}
                </p>
                <p className="mt-0.5 text-muted">{education.when}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        id="work"
        num="02"
        title="Projects"
        subtitle="Selected distributed systems, AI & security tools, and low-level engineering projects."
      >
        <Reveal>
          <ProjectsGrid />
        </Reveal>
      </Section>

      <Section
        id="skills"
        num="03"
        title="Technical Skills"
        subtitle="Languages, backend frameworks, databases, and infrastructure tools I build with."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(skills).map(([group, items]) => (
            <Reveal key={group}>
              <div className="card h-full p-5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                  {group}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <span key={skill} className="chip-neutral">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="proof"
        num="04"
        title="Hackathons & Coding Profiles"
        subtitle="Competitive programming profiles, GitHub contributions, and hackathon recognitions."
      >
        <div className="mb-6 grid gap-4 md:grid-cols-2">
          {hackathons.map((h) => (
            <Reveal key={h.name}>
              <div className="card h-full p-6">
                <span className="chip">{h.result}</span>
                <h3 className="mt-3 text-lg font-bold text-ink">{h.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {h.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <Stats />
        </Reveal>
      </Section>

      <Section
        id="contact"
        num="05"
        title="Contact & Resume"
        subtitle="Reach out directly or grab my latest resume."
      >
        <Reveal>
          <ContactActions />
        </Reveal>
      </Section>

      <footer className="border-t border-border bg-surface py-8 text-center font-mono text-xs text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name} · Built with Next.js &amp;
          Tailwind CSS
        </p>
        <p className="mt-1.5 opacity-80">
          Tip: press <kbd className="rounded border border-border px-1.5 py-0.5">`</kbd> for terminal or{' '}
          <kbd className="rounded border border-border px-1.5 py-0.5">Ctrl K</kbd> for command palette
        </p>
      </footer>
    </>
  )
}
