'use client'
import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { profile, sections } from '@/lib/data'

export default function Nav() {
  const [active, setActive] = useState('hero')
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const isDark = mounted && resolvedTheme === 'dark'

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="/#hero"
          className="flex items-center gap-2 font-bold tracking-tight text-ink hover:text-primary"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#284b63] font-mono text-xs text-white">
            RR
          </span>
          <span>{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {sections.slice(1).map((s) => (
            <a
              key={s.id}
              href={`/#${s.id}`}
              className={`text-sm font-medium transition-colors ${
                active === s.id
                  ? 'text-primary underline decoration-accent decoration-2 underline-offset-8'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/resume.pdf"
            download
            className="hidden rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent sm:inline-flex"
          >
            Resume PDF
          </a>
          <button
            type="button"
            onClick={() => dispatchEvent(new Event('open-palette'))}
            className="hidden rounded-lg border border-border bg-card px-2.5 py-1.5 font-mono text-xs text-muted transition hover:border-accent hover:text-ink sm:inline-flex"
            title="Command palette (Ctrl+K)"
          >
            Ctrl K
          </button>
          <button
            type="button"
            aria-label="Toggle color theme"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="rounded-lg border border-border bg-card px-2.5 py-1.5 font-mono text-xs font-medium text-ink transition hover:border-accent hover:text-accent"
          >
            {mounted ? (isDark ? 'Light' : 'Dark') : 'Theme'}
          </button>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-ink md:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-border bg-bg px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`/#${s.id}`}
                onClick={() => setMenuOpen(false)}
                className={`text-sm font-medium ${
                  active === s.id ? 'text-primary' : 'text-muted'
                }`}
              >
                {s.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download
              className="btn mt-2 w-full text-center"
            >
              Download Resume PDF
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
