'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { profile, projects, skills } from '@/lib/data'

export default function Terminal() {
  const [open, setOpen] = useState(false)
  const [log, setLog] = useState(['type help'])
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const box = useRef()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '`' && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    const onOpen = () => setOpen(true)
    addEventListener('keydown', onKey)
    addEventListener('open-term', onOpen)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('open-term', onOpen)
    }
  }, [])

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight
  }, [log])

  const run = (raw) => {
    const [c, ...a] = raw.trim().split(/\s+/)
    if (c === 'clear') return setLog([])
    if (c === 'exit') return setOpen(false)
    const cmd = {
      help: () => 'whoami · ls · skills · open <project> · theme · clear · exit',
      whoami: () => `${profile.name} — ${profile.role} (${profile.location})`,
      ls: () => projects.map((p) => p.slug).join('  '),
      skills: () => Object.values(skills).flat().join(' · '),
      theme: () => {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
        return 'theme toggled'
      },
      open: () => {
        const p = projects.find((item) => item.slug === a[0])
        if (!p) return `usage: open <project> (${projects.map((x) => x.slug).join(', ')})`
        router.push(`/projects/${p.slug}`)
        setOpen(false)
        return `opening ${p.title}...`
      },
    }[c]
    setLog((l) => [
      ...l,
      `$ ${raw}`,
      cmd ? cmd() : c ? `command not found: ${c}` : '',
    ])
  }

  if (!open) return null

  return (
    <div className="card fixed bottom-4 right-4 z-50 w-[min(94vw,520px)] overflow-hidden font-mono text-sm shadow-xl">
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2 text-xs text-muted">
        <span>terminal — bash</span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="font-semibold text-ink hover:text-accent"
        >
          esc
        </button>
      </div>
      <div ref={box} className="max-h-60 overflow-auto p-4 text-ink">
        {log.map((line, i) => (
          <p key={i} className="whitespace-pre-wrap leading-relaxed">
            {line}
          </p>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const v = e.target.cmd.value
          e.target.reset()
          run(v)
        }}
        className="flex gap-2 border-t border-border bg-surface px-4 py-2.5"
      >
        <span className="font-bold text-accent">$</span>
        <input
          name="cmd"
          autoFocus
          autoComplete="off"
          className="flex-1 bg-transparent text-ink outline-none"
        />
      </form>
    </div>
  )
}
