export default function Ghost() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-[0.35] dark:opacity-[0.18]"
      style={{
        backgroundImage:
          'radial-gradient(rgb(var(--border)) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    />
  )
}
