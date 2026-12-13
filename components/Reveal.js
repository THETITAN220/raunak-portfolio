'use client'
import { useEffect, useRef } from 'react'
export default function Reveal({ children, className = '' }) {
  const r = useRef()
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { r.current.classList.add('in'); o.disconnect() } }, { threshold: 0.12 })
    o.observe(r.current)
    return () => o.disconnect()
  }, [])
  return <div ref={r} className={`rv ${className}`}>{children}</div>
}
