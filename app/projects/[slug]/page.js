import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/lib/data'

export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }))

export const generateMetadata = ({ params }) => {
  const project = projects.find((p) => p.slug === params.slug)
  return {
    title: project ? `${project.title} · Raunak Rose` : 'Project · Raunak Rose',
    description: project?.blurb,
  }
}

export default function Project({ params }) {
  const index = projects.findIndex((p) => p.slug === params.slug)
  if (index < 0) notFound()

  const p = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary hover:text-accent"
      >
        ← All projects
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="chip">{p.category}</span>
        {p.highlight && (
          <span className="chip-neutral">{p.highlight}</span>
        )}
      </div>

      <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        {p.title}
      </h1>
      <p className="mt-1.5 text-lg font-semibold text-primary">{p.subtitle}</p>
      <p className="mt-4 text-base leading-relaxed text-muted">{p.blurb}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            {p.githubLabel || 'GitHub'} ↗
          </a>
        )}
        {p.demo && (
          <a
            href={p.demo}
            target="_blank"
            rel="noreferrer"
            className="btn-o"
          >
            Live Demo ↗
          </a>
        )}
      </div>

      {p.images?.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {p.images.map((im, k) => (
            <img
              key={im}
              src={im}
              alt={`${p.title} screenshot ${k + 1}`}
              className="rounded-xl border border-border"
            />
          ))}
        </div>
      )}

      <div className="card mt-10 p-6 sm:p-8">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
          Architecture &amp; Key Contributions
        </h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-ink">
          {p.points.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>

        <h3 className="mt-8 font-mono text-xs font-bold uppercase tracking-wider text-primary">
          Tech Stack
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="chip-neutral">
              {s}
            </span>
          ))}
        </div>
      </div>

      <Link
        href={`/projects/${next.slug}`}
        className="card lift mt-10 block p-6"
      >
        <span className="font-mono text-xs font-semibold text-accent">
          Next project →
        </span>
        <p className="mt-1 text-xl font-bold text-ink">{next.title}</p>
        <p className="mt-1 text-sm text-muted">{next.subtitle}</p>
      </Link>
    </article>
  )
}
