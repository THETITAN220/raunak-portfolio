'use client'
import { useState } from 'react'
import Link from 'next/link'
import { projectCategories, projects } from '@/lib/data'

export default function ProjectsGrid() {
  const [category, setCategory] = useState('All')

  const filtered =
    category === 'All'
      ? projects
      : projects.filter((p) => p.category === category)

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {projectCategories.map((cat) => {
          const active = category === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-[#284b63] text-white shadow-sm'
                  : 'border border-border bg-card text-muted hover:border-accent hover:text-ink'
              }`}
            >
              {cat}
            </button>
          )
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((p) => (
          <article
            key={p.slug}
            className="card lift flex h-full flex-col justify-between p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="chip">{p.category}</span>
                {p.highlight && (
                  <span className="font-mono text-xs font-medium text-primary">
                    {p.highlight}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-xl font-bold text-ink">
                <Link
                  href={`/projects/${p.slug}`}
                  className="hover:text-primary"
                >
                  {p.title}
                </Link>
              </h3>
              <p className="mt-0.5 text-sm font-medium text-accent">
                {p.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {p.blurb}
              </p>
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap gap-1.5">
                {p.stack.slice(0, 6).map((s) => (
                  <span key={s} className="chip-neutral">
                    {s}
                  </span>
                ))}
                {p.stack.length > 6 && (
                  <span className="chip-neutral">+{p.stack.length - 6}</span>
                )}
              </div>

              <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm font-semibold">
                <Link
                  href={`/projects/${p.slug}`}
                  className="text-primary hover:text-accent"
                >
                  Architecture &amp; Details →
                </Link>
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto font-mono text-xs font-medium text-muted hover:text-ink"
                  >
                    {p.githubLabel || 'GitHub'} ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
