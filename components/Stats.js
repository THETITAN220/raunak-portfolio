'use client'
import { useEffect, useState } from 'react'
import { handles, links } from '@/lib/data'

export default function Stats() {
  const [cf, setCf] = useState(null)

  useEffect(() => {
    if (!handles.codeforces) return
    fetch(`https://codeforces.com/api/user.info?handles=${handles.codeforces}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.status === 'OK' && d.result?.[0]) setCf(d.result[0])
      })
      .catch(() => {})
  }, [])

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <a
        href={links.github}
        target="_blank"
        rel="noreferrer"
        className="card lift p-6 md:col-span-2"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="chip">GitHub Activity</span>
            <span className="font-mono text-xs text-muted">
              @{handles.github}
            </span>
          </div>
          <span className="text-xs font-semibold text-primary">
            View Repositories ↗
          </span>
        </div>
        <img
          alt="GitHub contribution graph"
          className="w-full rounded-lg dark:hidden"
          src={`https://ghchart.rshah.org/284b63/${handles.github}`}
        />
        <img
          alt="GitHub contribution graph"
          className="hidden w-full rounded-lg dark:block"
          src={`https://ghchart.rshah.org/76babe/${handles.github}`}
        />
      </a>

      <a
        href={links.leetcode}
        target="_blank"
        rel="noreferrer"
        className="card lift flex flex-col justify-between p-6"
      >
        <div className="flex items-center justify-between">
          <span className="chip">LeetCode</span>
          <span className="font-mono text-xs text-muted">
            @{handles.leetcode}
          </span>
        </div>
        <div className="mt-4">
          <p className="text-2xl font-bold text-ink">DSA &amp; Problem Solving</p>
          <p className="mt-1 text-sm text-muted">
            Algorithms, graphs, dynamic programming &amp; system coding
          </p>
        </div>
        <p className="mt-4 text-sm font-semibold text-primary">
          Open LeetCode Profile ↗
        </p>
      </a>

      <a
        href={links.codeforces}
        target="_blank"
        rel="noreferrer"
        className="card lift flex flex-col justify-between p-6"
      >
        <div className="flex items-center justify-between">
          <span className="chip">Codeforces</span>
          <span className="font-mono text-xs text-muted">
            @{handles.codeforces}
          </span>
        </div>
        <div className="mt-4">
          <p className="text-2xl font-bold text-ink">
            {cf?.rating ? `${cf.rating} Rating` : 'Competitive Programming'}
          </p>
          <p className="mt-1 text-sm text-muted">
            {cf
              ? `${cf.rank ? `${cf.rank} · ` : ''}Max rating ${cf.maxRating}`
              : 'Live contests & algorithmic problem solving'}
          </p>
        </div>
        <p className="mt-4 text-sm font-semibold text-primary">
          Open Codeforces Profile ↗
        </p>
      </a>
    </div>
  )
}
