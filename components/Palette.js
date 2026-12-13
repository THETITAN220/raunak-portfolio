'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { sections, projects, links } from '@/lib/data'

export default function Palette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    const onOpen = () => setOpen(true)
    addEventListener('keydown', onKey)
    addEventListener('open-palette', onOpen)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('open-palette', onOpen)
    }
  }, [])

  const cmds = [
    ...sections.map((s) => ({
      name: `Go to ${s.label}`,
      run: () => router.push(`/#${s.id}`),
    })),
    ...projects.map((p) => ({
      name: `Project: ${p.title}`,
      run: () => router.push(`/projects/${p.slug}`),
    })),
    ...Object.entries(links).map(([k, v]) => ({
      name: `Open ${k}`,
      run: () => window.open(v, '_blank', 'noreferrer'),
    })),
    {
      name: 'Toggle Light / Dark theme',
      run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
    },
    {
      name: 'Open interactive terminal',
      run: () => dispatchEvent(new Event('open-term')),
    },
  ].filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))

  const exec = (cmd) => {
    setOpen(false)
    setQuery('')
    cmd.run()
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-[18vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="card w-[min(92vw,520px)] overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && cmds[0] && exec(cmds[0])}
          placeholder="Type a command or project..."
          className="w-full bg-transparent px-4 py-3.5 font-mono text-sm text-ink placeholder:text-muted outline-none"
        />
        <ul className="max-h-72 overflow-auto border-t border-border">
          {cmds.length ? (
            cmds.map((c) => (
              <li key={c.name}>
                <button
                  type="button"
                  onClick={() => exec(c)}
                  className="w-full px-4 py-2.5 text-left text-sm font-medium text-ink transition hover:bg-surface hover:text-primary"
                >
                  {c.name}
                </button>
              </li>
            ))
          ) : (
            <li className="px-4 py-3 text-sm text-muted">No matches found</li>
          )}
        </ul>
      </div>
    </div>
  )
}
