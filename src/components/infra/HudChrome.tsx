import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { HudTechBackdrop } from './HudTechBackdrop'

const NAV = [
  { href: '/#architecture', label: 'ARCHITECTURE' },
  { href: '/#telemetry', label: 'TELEMETRY' },
  { href: '/#nodes', label: 'NODES' },
  { href: '/#pipelines', label: 'PIPELINES' },
  { href: '/#nvidia', label: 'NVIDIA' },
  { href: '/#certs', label: 'CREDENTIALS' },
  { href: '/#contact', label: 'UPLINK' },
  { href: '/blog', label: 'LABS' },
] as const

export function HudBackground() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[#0A0E17]" />
      <div className="hud-glow pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(76,201,240,0.12),transparent_46%),radial-gradient(ellipse_at_80%_90%,rgba(255,138,76,0.08),transparent_40%),radial-gradient(ellipse_at_12%_78%,rgba(118,185,0,0.07),transparent_36%),radial-gradient(ellipse_at_88%_18%,rgba(123,147,255,0.08),transparent_32%)]" />
      <div className="hud-grid-drift pointer-events-none fixed inset-0 z-0 opacity-35 [background-image:linear-gradient(rgba(76,201,240,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(123,147,255,0.05)_1px,transparent_1px)] [background-size:42px_42px]" />
      <HudTechBackdrop />
      <div className="hud-scan pointer-events-none fixed inset-0 z-[1]" />
    </>
  )
}

export function HudScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 36 })
  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[90] h-[2px] origin-left bg-gradient-to-r from-[#4CC9F0] via-[#76B900] to-[#FF8A4C]"
      style={{ scaleX }}
    />
  )
}

export function HudHeader() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const [open, setOpen] = useState(false)

  const hrefFor = (href: string) => {
    if (href.startsWith('/blog')) return href
    return onHome ? href.replace('/', '') : href
  }

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-300/10 bg-[#0A0E17]/85 backdrop-blur-xl">
      <HudScrollProgress />
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="font-display text-sm font-semibold tracking-[0.22em] text-white" data-cursor="VIEW">
          AFSALASHRAF
        </Link>
        <nav className="hidden items-center gap-5 text-[11px] tracking-[0.18em] text-cyan-100/60 lg:flex">
          {NAV.map((item) =>
            item.href.startsWith('/blog') ? (
              <Link
                key={item.label}
                to={item.href}
                className={pathname.startsWith('/blog') ? 'text-cyan-200' : 'hover:text-cyan-200'}
                data-cursor="VIEW"
              >
                {item.label}
              </Link>
            ) : (
              <a key={item.label} href={hrefFor(item.href)} className="hover:text-cyan-200" data-cursor="VIEW">
                {item.label}
              </a>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <div className="whitespace-nowrap rounded-full border border-[#00FF66]/40 bg-[#00FF66]/10 px-3 py-1 text-[9px] font-medium tracking-[0.12em] text-[#00FF66] shadow-[0_0_24px_rgba(0,255,102,0.25)] sm:text-[10px]">
            <span className="sm:hidden">● LIVE</span>
            <span className="hidden sm:inline">● LIVE // PORTFOLIO ONLINE // 99.98% HEALTH</span>
          </div>
          <button
            type="button"
            className="rounded-md border border-cyan-200/20 px-2 py-1 text-[10px] tracking-[0.16em] text-cyan-100 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            {open ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </div>
      {open && (
        <nav className="grid gap-2 border-t border-cyan-300/10 px-4 py-3 text-[11px] tracking-[0.16em] text-cyan-100/75 lg:hidden">
          {NAV.map((item) =>
            item.href.startsWith('/blog') ? (
              <Link key={item.label} to={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ) : (
              <a key={item.label} href={hrefFor(item.href)} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ),
          )}
        </nav>
      )}
    </header>
  )
}

export function sparkPath(seed: number, t: number, height = 36) {
  const mid = height / 2
  const amp = height * 0.22
  const pts = Array.from({ length: 18 }, (_, i) => {
    const x = (i / 17) * 100
    const y = mid + Math.sin(i * 0.7 + t * 1.6 + seed) * amp + Math.sin(i * 1.7 + seed) * (amp * 0.45)
    return `${x.toFixed(1)},${y.toFixed(1)}`
  })
  return `M ${pts.join(' L ')}`
}

export function sparkArea(seed: number, t: number, height = 28) {
  return `${sparkPath(seed, t, height)} L 100,${height} L 0,${height} Z`
}
