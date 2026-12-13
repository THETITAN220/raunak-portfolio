'use client'
import { useState } from 'react'
import { links, profile } from '@/lib/data'

export default function ContactActions() {
  const [copied, setCopied] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = links.email
    }
  }

  return (
    <div className="space-y-6">
      <div className="card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h3 className="text-2xl font-bold text-ink">
              Let&apos;s connect
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              Currently based in {profile.location} and open to Software
              Engineering, Backend, and AI Engineering internships. Fastest way
              to reach me is email or LinkedIn.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
              <span>{profile.email}</span>
              <span>·</span>
              <span>{profile.phone}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={copyEmail} className="btn">
              {copied ? 'Email Copied ✓' : 'Copy Email'}
            </button>
            <a href={links.email} className="btn-o">
              Send Email ↗
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border pt-6">
          {Object.entries(links)
            .filter(([k]) => k !== 'email')
            .map(([k, v]) => (
              <a
                key={k}
                href={v}
                target="_blank"
                rel="noreferrer"
                className="btn-o px-4 py-2 text-xs font-semibold capitalize"
              >
                {k} ↗
              </a>
            ))}
        </div>
      </div>

      <div className="card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-ink">Resume</h3>
            <p className="mt-1 text-sm text-muted">
              Single-page PDF covering Kroolo internship, distributed &amp; AI
              systems, and education.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/resume.pdf" download className="btn">
              Download PDF
            </a>
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="btn-o"
            >
              {showPreview ? 'Hide Preview' : 'Preview Inline'}
            </button>
          </div>
        </div>

        {showPreview && (
          <div className="mt-6 overflow-hidden rounded-xl border border-border bg-surface">
            <iframe
              src="/resume.pdf"
              title="Raunak Rose Resume"
              className="h-[75vh] w-full"
            />
          </div>
        )}
      </div>
    </div>
  )
}
