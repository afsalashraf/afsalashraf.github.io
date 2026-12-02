import { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff, X } from 'lucide-react'
import {
  getCachedVisitorStats,
  refreshVisitorStats,
  trackAndLoadVisitorStats,
  type VisitorStats,
} from '../lib/visitorStats'

function formatCount(n: number) {
  return new Intl.NumberFormat('en', { notation: n >= 10000 ? 'compact' : 'standard' }).format(n)
}

export function VisitorEye() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<VisitorStats | null>(() => getCachedVisitorStats())
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      try {
        const next = await trackAndLoadVisitorStats()
        if (!cancelled) setStats(next)
      } catch {
        /* keep cache */
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!open) return
    let cancelled = false
    ;(async () => {
      try {
        const next = await refreshVisitorStats()
        if (!cancelled) setStats(next)
      } catch {
        /* ignore */
      }
    })()
    return () => {
      cancelled = true
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointer = (e: MouseEvent) => {
      if (!panelRef.current) return
      if (panelRef.current.contains(e.target as Node)) return
      setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onPointer)
    }
  }, [open])

  const total = stats?.total ?? 0
  const countries = stats?.countries ?? []

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Site viewers by country"
          className="w-[min(20.5rem,calc(100vw-2.5rem))] rounded-2xl border border-black/[0.08] bg-white/95 backdrop-blur-xl shadow-lift overflow-hidden dark:border-white/10 dark:bg-[#1c1c1e]/95"
        >
          <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-3 border-b border-black/[0.06]">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary">
                Site viewers
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink tabular-nums">
                {loading && !stats ? '—' : formatCount(total)}
              </p>
              <p className="mt-0.5 text-xs text-ink-secondary">Total visits so far</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-soft transition-colors"
              aria-label="Close viewers"
            >
              <X size={14} />
            </button>
          </div>

          <div className="max-h-64 overflow-y-auto px-2 py-2">
            {countries.length === 0 ? (
              <p className="px-2 py-4 text-sm text-ink-secondary text-center">
                {loading ? 'Loading countries…' : 'No country data yet — check back soon.'}
              </p>
            ) : (
              <ul className="space-y-0.5">
                {countries.map((c) => (
                  <li
                    key={c.code}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-soft"
                  >
                    <span className="text-base leading-none" aria-hidden>
                      {c.flag}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-ink truncate">{c.name}</p>
                      <p className="text-[10px] text-ink-tertiary">{c.code}</p>
                    </div>
                    <span className="text-sm text-apple-blue tabular-nums">{formatCount(c.count)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group flex items-center gap-2 rounded-2xl border border-white/60 bg-white/45 backdrop-blur-[28px] pl-3 pr-3.5 py-2.5 text-ink shadow-dock hover:border-mac-blue/30 transition-colors dark:border-white/12 dark:bg-white/[0.08] dark:hover:border-mac-blue/40"
        aria-expanded={open}
        aria-label={open ? 'Hide site viewers' : 'Show site viewers'}
      >
        {open ? (
          <EyeOff size={16} className="text-apple-blue" />
        ) : (
          <Eye size={16} className="text-apple-blue" />
        )}
        <span className="text-xs tabular-nums text-ink-secondary group-hover:text-ink">
          {loading && !stats ? '…' : formatCount(total)}
        </span>
      </button>
    </div>
  )
}
