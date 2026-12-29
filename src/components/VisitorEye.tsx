import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Eye, EyeOff, X } from 'lucide-react'
import { VisitorWorldMap } from './VisitorWorldMap'
import {
  countryName,
  formatVisitPlace,
  getCachedVisitorStats,
  refreshVisitorStats,
  trackAndLoadVisitorStats,
  type VisitorStats,
} from '../lib/visitorStats'

function formatCount(n: number) {
  return new Intl.NumberFormat('en', { notation: n >= 10000 ? 'compact' : 'standard' }).format(n)
}

function formatWhen(iso: string) {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function VisitorEye() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<VisitorStats | null>(() => getCachedVisitorStats())
  const [selected, setSelected] = useState<string | null>(null)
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
      if (e.key !== 'Escape') return
      if (selected) setSelected(null)
      else setOpen(false)
    }
    const onPointer = (e: MouseEvent) => {
      if (!panelRef.current) return
      if (panelRef.current.contains(e.target as Node)) return
      setOpen(false)
      setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onPointer)
    }
  }, [open, selected])

  const total = stats?.total ?? 0
  const countries = stats?.countries ?? []
  const recent = stats?.recent ?? []
  const selectedName = selected ? countryName(selected) : null
  const selectedCount = selected ? countries.find((c) => c.code === selected)?.count ?? 0 : 0
  const visits = useMemo(() => {
    const list = selected ? recent.filter((v) => v.country === selected) : recent
    return list.slice(0, 10)
  }, [recent, selected])

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Site viewers world map"
          className="w-[min(26rem,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-cyan-300/20 bg-[#0D1322] shadow-[0_18px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-3 border-b border-cyan-300/10 px-4 pb-3 pt-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-100/60">
                Site viewers
              </p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-white">
                {loading && !stats ? '—' : formatCount(total)}
              </p>
              <p className="mt-0.5 text-xs text-cyan-100/50">
                {selectedName ? `${selectedName} · last visits` : 'Hover a country, click to filter last visits'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                setSelected(null)
              }}
              className="rounded-lg p-1.5 text-cyan-100/50 transition-colors hover:bg-cyan-300/10 hover:text-cyan-100"
              aria-label="Close viewers"
              data-cursor="VIEW"
            >
              <X size={14} />
            </button>
          </div>

          <div className="px-2 pt-2">
            <VisitorWorldMap countries={countries} selected={selected} onSelect={setSelected} />
          </div>

          <div className="max-h-56 overflow-y-auto border-t border-cyan-300/10 px-3 py-2">
            <div className="mb-2 flex items-center justify-between gap-2">
              {selected ? (
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-1 text-[11px] tracking-[0.14em] text-cyan-100/60 hover:text-cyan-100"
                  data-cursor="VIEW"
                >
                  <ArrowLeft size={12} />
                  ALL
                </button>
              ) : (
                <p className="text-[11px] tracking-[0.14em] text-cyan-100/55">LAST 10 VISITS</p>
              )}
              <p className="text-[11px] tracking-[0.12em] text-[#4CC9F0]">
                {selected ? `${selectedName} · ${formatCount(selectedCount)}` : `${visits.length} shown`}
              </p>
            </div>
            {visits.length === 0 ? (
              <p className="px-1 py-3 text-center text-xs leading-relaxed text-cyan-100/55">
                {selected
                  ? 'No detailed visits for this country yet. Earlier totals stay on the map.'
                  : 'Last visit locations with city, state, and ISP appear here after new visits are recorded.'}
              </p>
            ) : (
              <ul className="space-y-1">
                {visits.map((visit, i) => (
                  <li
                    key={`${visit.at}-${visit.city}-${i}`}
                    className="rounded-lg px-2 py-2 hover:bg-cyan-300/10"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm text-[#d7f7ff]">
                        {visit.flag} {formatVisitPlace(visit)}
                      </p>
                      <span className="shrink-0 text-[10px] text-cyan-100/40">{formatWhen(visit.at)}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-cyan-100/50">
                      {visit.countryName}
                      {visit.isp ? ` · ${visit.isp}` : ' · ISP unavailable'}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() =>
          setOpen((v) => {
            if (v) setSelected(null)
            return !v
          })
        }
        className="group flex items-center gap-2 rounded-2xl border border-cyan-300/20 bg-[#0D1322]/85 py-2.5 pl-3 pr-3.5 text-cyan-100 shadow-[0_12px_28px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-colors hover:border-[#4CC9F0]/45"
        aria-expanded={open}
        aria-label={open ? 'Hide site viewers' : 'Show site viewers'}
        data-cursor="VIEW"
      >
        {open ? (
          <EyeOff size={16} className="text-[#4CC9F0]" />
        ) : (
          <Eye size={16} className="text-[#4CC9F0]" />
        )}
        <span className="text-xs tabular-nums text-cyan-100/70 group-hover:text-cyan-50">
          {loading && !stats ? '…' : formatCount(total)}
        </span>
      </button>
    </div>
  )
}
