import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Battery, Wifi } from 'lucide-react'
import { navLinks } from '../data/portfolio'
import { AfsalLogo } from './AfsalLogo'
import { NavTechTicker } from './NavTechTicker'

const SECTION_IDS = ['architecture', 'telemetry', 'nodes', 'pipelines', 'contact'] as const

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 36 })
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left bg-gradient-to-r from-mac-blue via-[#64d2ff] to-[#bf5af2]"
      style={{ scaleX }}
    />
  )
}

function resolveHref(href: string, pathname: string) {
  if (href.startsWith('/')) return href
  if (pathname === '/') return href
  return `/${href}`
}

function clockLabel() {
  return new Date().toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [time, setTime] = useState(clockLabel)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const { pathname } = useLocation()
  const onBlog = pathname.startsWith('/blog')
  const onHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => setTime(clockLabel()), 30_000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (!onHome) {
      setActiveSection(null)
      return
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.08, 0.2, 0.4] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [onHome])

  return (
    <motion.nav
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? 'mac-menubar shadow-soft' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-11 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Link to="/" className="shrink-0 hover:opacity-80 transition-opacity">
            <AfsalLogo size="sm" />
          </Link>
          <div className="hidden md:flex items-center gap-4">
            {navLinks.map((link) => {
              const href = resolveHref(link.href, pathname)
              const sectionId = link.href.startsWith('#') ? link.href.slice(1) : null
              const active =
                (link.href === '/blog' && onBlog) ||
                (onHome && sectionId !== null && activeSection === sectionId)
              const className = `relative text-[13px] font-medium transition-colors ${
                active ? 'nav-link-active' : 'text-ink/75 hover:text-ink'
              }`
              return href.startsWith('/') ? (
                <Link key={link.href} to={href} className={className}>
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} href={href} className={className}>
                  {link.label}
                </a>
              )
            })}
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-ink/70 shrink-0">
          <NavTechTicker />
          <Wifi size={14} strokeWidth={2} className="opacity-70" />
          <Battery size={15} strokeWidth={2} className="opacity-70" />
          <span className="text-[12px] font-medium tabular-nums tracking-tight text-ink/80">{time}</span>
        </div>

        <button
          className="md:hidden p-1.5 text-ink"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mac-menubar border-t border-black/[0.06] px-6 py-3 space-y-2">
          {navLinks.map((link) => {
            const href = resolveHref(link.href, pathname)
            return href.startsWith('/') ? (
              <Link
                key={link.href}
                to={href}
                onClick={() => setMenuOpen(false)}
                className="block text-[14px] text-ink/80 hover:text-ink py-1"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block text-[14px] text-ink/80 hover:text-ink py-1"
              >
                {link.label}
              </a>
            )
          })}
        </div>
      )}
    </motion.nav>
  )
}
