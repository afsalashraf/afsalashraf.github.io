import { useMemo, useState } from 'react'
import { WORLD_COUNTRIES, WORLD_MAP_VIEWBOX } from '../data/worldMap'
import { countryName, type CountryStat } from '../lib/visitorStats'

const FALLBACK_MARKERS: Record<string, { lon: number; lat: number }> = {
  SG: { lon: 103.82, lat: 1.35 },
  HK: { lon: 114.17, lat: 22.32 },
  BH: { lon: 50.55, lat: 26.07 },
  MT: { lon: 14.4, lat: 35.9 },
}

function project(lon: number, lat: number) {
  return {
    x: ((lon + 180) / 360) * 800,
    y: ((84 - lat) / 142) * 400,
  }
}

function heatFill(count: number, max: number, active: boolean) {
  if (count <= 0) return active ? 'rgba(76,201,240,0.16)' : 'rgba(76,201,240,0.08)'
  const t = Math.min(1, count / Math.max(max, 1))
  const alpha = 0.42 + t * 0.5
  return `rgba(118,185,0,${alpha.toFixed(2)})`
}

function CountBadge({ x, y, count }: { x: number; y: number; count: number }) {
  const label = String(count)
  const width = Math.max(16, label.length * 8 + 8)
  return (
    <g className="pointer-events-none">
      <rect
        x={x - width / 2}
        y={y - 8}
        width={width}
        height={15}
        rx="3.5"
        fill="#0A0E17"
        stroke="#E4C36A"
        strokeWidth="1"
      />
      <text
        x={x}
        y={y + 0.5}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#E4C36A"
        style={{ fontSize: 11, fontWeight: 800 }}
      >
        {label}
      </text>
    </g>
  )
}

export function VisitorWorldMap({
  countries,
  selected,
  onSelect,
}: {
  countries: CountryStat[]
  selected: string | null
  onSelect: (code: string) => void
}) {
  const [hover, setHover] = useState<string | null>(null)
  const counts = useMemo(() => {
    const map = new Map<string, number>()
    for (const c of countries) map.set(c.code, c.count)
    return map
  }, [countries])
  const max = Math.max(1, ...countries.map((c) => c.count), 1)
  const known = useMemo(() => new Set(WORLD_COUNTRIES.map((c) => c.code)), [])
  const markers = countries
    .filter((c) => !known.has(c.code) && FALLBACK_MARKERS[c.code])
    .map((c) => ({ ...c, ...project(FALLBACK_MARKERS[c.code].lon, FALLBACK_MARKERS[c.code].lat) }))

  const hoverName = hover ? countryName(hover) : null
  const hoverCount = hover ? counts.get(hover) ?? 0 : 0

  return (
    <div className="relative">
      <svg
        viewBox={WORLD_MAP_VIEWBOX}
        className="h-auto w-full"
        role="img"
        aria-label="World map of site visits"
      >
        <rect width="800" height="400" fill="rgba(10,14,23,0.35)" />
        {WORLD_COUNTRIES.map((country) => {
          const count = counts.get(country.code) ?? 0
          const active = hover === country.code || selected === country.code
          return (
            <path
              key={country.code}
              d={country.d}
              fill={heatFill(count, max, active)}
              stroke={active ? '#4CC9F0' : 'rgba(76,201,240,0.28)'}
              strokeWidth={active ? 1.4 : 0.6}
              className="cursor-pointer"
              data-cursor="VIEW"
              onMouseEnter={() => setHover(country.code)}
              onMouseLeave={() => setHover((cur) => (cur === country.code ? null : cur))}
              onClick={() => onSelect(country.code)}
            >
              <title>
                {country.name}
                {count ? ` · ${count}` : ''}
              </title>
            </path>
          )
        })}
        {WORLD_COUNTRIES.map((country) => {
          const count = counts.get(country.code) ?? 0
          if (!count) return null
          return <CountBadge key={`n-${country.code}`} x={country.cx} y={country.cy} count={count} />
        })}
        {markers.map((marker) => (
          <g key={marker.code}>
            <circle
              cx={marker.x}
              cy={marker.y}
              r={hover === marker.code || selected === marker.code ? 7 : 5.5}
              fill={heatFill(marker.count, max, true)}
              stroke="#4CC9F0"
              strokeWidth="1.2"
              className="cursor-pointer"
              data-cursor="VIEW"
              onMouseEnter={() => setHover(marker.code)}
              onMouseLeave={() => setHover((cur) => (cur === marker.code ? null : cur))}
              onClick={() => onSelect(marker.code)}
            >
              <title>
                {marker.name} · {marker.count}
              </title>
            </circle>
            <CountBadge x={marker.x} y={marker.y - 12} count={marker.count} />
          </g>
        ))}
      </svg>
      <div className="pointer-events-none absolute left-2 top-2 rounded-md border border-cyan-300/20 bg-[#0A0E17]/85 px-2 py-1 text-[11px] text-cyan-50">
        {hoverName ? (
          <>
            {hoverName}
            {hoverCount ? <span className="ml-1 tabular-nums text-[#4CC9F0]">{hoverCount}</span> : null}
          </>
        ) : (
          <span className="text-cyan-100/55">Hover a country</span>
        )}
      </div>
    </div>
  )
}
