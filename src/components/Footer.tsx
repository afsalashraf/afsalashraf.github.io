import { Link, useLocation } from 'react-router-dom'
import { Github, Mail, MapPin } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import { AfsalLogo } from './AfsalLogo'

function resolveHref(href: string, pathname: string) {
  if (href.startsWith('/')) return href
  if (pathname === '/') return href
  return `/${href}`
}

export function Footer() {
  const year = new Date().getFullYear()
  const { pathname } = useLocation()

  return (
    <footer className="relative z-10 border-t border-white/60 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-black/55">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.75fr] gap-8 lg:gap-10 items-start">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block hover:opacity-80 transition-opacity">
              <AfsalLogo size="sm" />
            </Link>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed line-clamp-3">
              {profile.tagline}
            </p>
            <p className="mt-2.5 text-xs text-ink-tertiary inline-flex items-center gap-1.5">
              <MapPin size={12} className="text-ink-muted shrink-0" />
              {profile.location}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary mb-3">
              Navigate
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => {
                const href = resolveHref(link.href, pathname)
                return (
                  <li key={link.href}>
                    {href.startsWith('/') ? (
                      <Link
                        to={href}
                        className="text-sm text-ink-secondary hover:text-ink transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        className="text-sm text-ink-secondary hover:text-ink transition-colors"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary mb-3">
              Resources
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-apple-blue transition-colors"
                >
                  <Mail size={14} className="shrink-0 opacity-60" />
                  <span className="truncate">{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-apple-blue transition-colors"
                >
                  <Github size={14} className="shrink-0 opacity-60" />
                  github.com/afsalashraf
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-black/[0.06] dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-tertiary">
          <p>
            © {year} {profile.name}
          </p>
          <div className="flex items-center gap-3">
            {profile.available && (
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-300">
                <span className="status-pill-dot" />
                Available
              </span>
            )}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-secondary hover:text-ink transition-colors"
            >
              github.com/afsalashraf
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
