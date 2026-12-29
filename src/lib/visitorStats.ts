/**
 * Persistent visitor stats via Cloudflare Worker (fallback: Abacus).
 */

import { API_BASE } from './apiBase'

const NAMESPACE = 'afsalashraf-com'
const TOTAL_KEY = 'visits'
const ABACUS = 'https://abacus.jasoncameron.dev'
const CACHE_KEY = 'afsal_visitor_stats_v2'
const SESSION_KEY = 'afsal_visitor_hit_v1'
const KNOWN_KEY = 'afsal_visitor_countries_v1'

const WORKER_URL = API_BASE

const WATCH_COUNTRIES = [
  'AE', 'IN', 'US', 'GB', 'DE', 'SG', 'SA', 'QA', 'KW', 'BH', 'OM', 'PK', 'BD',
  'PH', 'EG', 'CA', 'AU', 'NL', 'FR', 'SE', 'CH', 'IE', 'JP', 'KR', 'CN', 'BR',
  'NG', 'ZA', 'TR', 'ID', 'MY', 'TH', 'VN', 'LK', 'NP', 'KE', 'IT', 'ES', 'PL',
  'RU', 'MX', 'AR', 'NZ', 'HK', 'TW', 'IL', 'AT', 'BE', 'DK', 'NO', 'FI', 'PT',
]

const COUNTRY_NAMES: Record<string, string> = {
  AE: 'United Arab Emirates', IN: 'India', US: 'United States', GB: 'United Kingdom',
  DE: 'Germany', SG: 'Singapore', SA: 'Saudi Arabia', QA: 'Qatar', KW: 'Kuwait',
  BH: 'Bahrain', OM: 'Oman', PK: 'Pakistan', BD: 'Bangladesh', PH: 'Philippines',
  EG: 'Egypt', CA: 'Canada', AU: 'Australia', NL: 'Netherlands', FR: 'France',
  SE: 'Sweden', CH: 'Switzerland', IE: 'Ireland', JP: 'Japan', KR: 'South Korea',
  CN: 'China', BR: 'Brazil', NG: 'Nigeria', ZA: 'South Africa', TR: 'Turkey',
  ID: 'Indonesia', MY: 'Malaysia', TH: 'Thailand', VN: 'Vietnam', LK: 'Sri Lanka',
  NP: 'Nepal', KE: 'Kenya', IT: 'Italy', ES: 'Spain', PL: 'Poland', RU: 'Russia',
  MX: 'Mexico', AR: 'Argentina', NZ: 'New Zealand', HK: 'Hong Kong', TW: 'Taiwan',
  IL: 'Israel', AT: 'Austria', BE: 'Belgium', DK: 'Denmark', NO: 'Norway',
  FI: 'Finland', PT: 'Portugal',
}

export type CountryStat = {
  code: string
  name: string
  flag: string
  count: number
}

export type RecentVisit = {
  at: string
  country: string
  countryName: string
  flag: string
  region: string
  regionCode: string
  city: string
  isp: string
}

export type VisitorStats = {
  total: number
  countries: CountryStat[]
  recent: RecentVisit[]
  updatedAt: number
}

type DetectedPlace = {
  country: string
  region: string
  regionCode: string
  city: string
  isp: string
}

export function flagEmoji(code: string) {
  const cc = code.toUpperCase()
  if (!/^[A-Z]{2}$/.test(cc)) return '🌐'
  return [...cc].map((c) => String.fromCodePoint(127397 + c.charCodeAt(0))).join('')
}

export function countryName(code: string) {
  const cc = code.toUpperCase()
  if (COUNTRY_NAMES[cc]) return COUNTRY_NAMES[cc]
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(cc) ?? cc
  } catch {
    return cc
  }
}

export function formatVisitPlace(visit: RecentVisit) {
  if (visit.country === 'US') {
    return [visit.city, visit.region || visit.regionCode].filter(Boolean).join(', ') || visit.countryName
  }
  return [visit.city, visit.region].filter((part, i, arr) => part && arr.indexOf(part) === i).join(', ') || visit.countryName
}

function isLocalHost() {
  const h = window.location.hostname
  return h === 'localhost' || h === '127.0.0.1' || h === '0.0.0.0'
}

function readCache(): VisitorStats | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as VisitorStats
    return { ...parsed, recent: parsed.recent ?? [] }
  } catch {
    return null
  }
}

function writeCache(stats: VisitorStats) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(stats))
  } catch {
    /* ignore */
  }
}

function readKnownCountries(): string[] {
  try {
    const raw = localStorage.getItem(KNOWN_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as string[]
    return Array.isArray(parsed) ? parsed.map((c) => c.toUpperCase()) : []
  } catch {
    return []
  }
}

function rememberCountry(code: string) {
  const cc = code.toUpperCase()
  if (!/^[A-Z]{2}$/.test(cc)) return
  const next = Array.from(new Set([...readKnownCountries(), cc]))
  try {
    localStorage.setItem(KNOWN_KEY, JSON.stringify(next))
  } catch {
    /* ignore */
  }
}

function toCountryStat(code: string, count: number): CountryStat {
  const cc = code.toUpperCase()
  return {
    code: cc,
    name: countryName(cc),
    flag: flagEmoji(cc),
    count,
  }
}

function toRecentVisit(raw: {
  at?: string
  country?: string
  region?: string
  regionCode?: string
  city?: string
  isp?: string
}): RecentVisit | null {
  const country = String(raw.country || 'XX').toUpperCase()
  if (!/^[A-Z]{2}$/.test(country) || country === 'XX') return null
  return {
    at: raw.at || '',
    country,
    countryName: countryName(country),
    flag: flagEmoji(country),
    region: String(raw.region || ''),
    regionCode: String(raw.regionCode || ''),
    city: String(raw.city || ''),
    isp: String(raw.isp || ''),
  }
}

function normalizeWorkerStats(data: {
  total?: number
  countries?: Array<{ code: string; count: number }>
  recent?: Array<{
    at?: string
    country?: string
    region?: string
    regionCode?: string
    city?: string
    isp?: string
  }>
}): VisitorStats {
  const countries = (data.countries ?? [])
    .map((c) => toCountryStat(c.code, Number(c.count) || 0))
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count)
  const recent = (data.recent ?? []).map(toRecentVisit).filter((v): v is RecentVisit => Boolean(v))
  return {
    total: Number(data.total) || 0,
    countries,
    recent,
    updatedAt: Date.now(),
  }
}

async function detectPlace(): Promise<DetectedPlace> {
  const empty = { country: 'XX', region: '', regionCode: '', city: '', isp: '' }
  try {
    const res = await fetch('https://ipwho.is/', { mode: 'cors', cache: 'no-store' })
    if (!res.ok) return empty
    const data = (await res.json()) as {
      success?: boolean
      country_code?: string
      region?: string
      region_code?: string
      city?: string
      connection?: { isp?: string; org?: string }
    }
    if (!data.success || !data.country_code) return empty
    return {
      country: data.country_code.toUpperCase(),
      region: data.region || '',
      regionCode: data.region_code || '',
      city: data.city || '',
      isp: data.connection?.isp || data.connection?.org || '',
    }
  } catch {
    return empty
  }
}

/* ── Cloudflare Worker backend ─────────────────────────────────────── */

async function workerGetStats(): Promise<VisitorStats> {
  const res = await fetch(`${WORKER_URL}/stats`, { mode: 'cors', cache: 'no-store' })
  if (!res.ok) throw new Error('worker stats failed')
  return normalizeWorkerStats(await res.json())
}

async function workerHit(place: DetectedPlace): Promise<VisitorStats> {
  const res = await fetch(`${WORKER_URL}/hit`, {
    method: 'POST',
    mode: 'cors',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      country: place.country === 'XX' ? undefined : place.country,
      region: place.region || undefined,
      regionCode: place.regionCode || undefined,
      city: place.city || undefined,
      isp: place.isp || undefined,
    }),
  })
  if (!res.ok) throw new Error('worker hit failed')
  return normalizeWorkerStats(await res.json())
}

/* ── Abacus fallback ───────────────────────────────────────────────── */

async function abacusGet(key: string): Promise<number> {
  const res = await fetch(`${ABACUS}/get/${NAMESPACE}/${key}`, {
    mode: 'cors',
    cache: 'no-store',
  })
  if (res.status === 404) return 0
  if (!res.ok) throw new Error(`get ${key} failed`)
  const data = (await res.json()) as { value?: number }
  return typeof data.value === 'number' ? data.value : 0
}

async function abacusHit(key: string): Promise<number> {
  const res = await fetch(`${ABACUS}/hit/${NAMESPACE}/${key}`, {
    mode: 'cors',
    cache: 'no-store',
  })
  if (res.status === 404) return 0
  if (!res.ok) throw new Error(`hit ${key} failed`)
  const data = (await res.json()) as { value?: number }
  return typeof data.value === 'number' ? data.value : 0
}

async function sleep(ms: number) {
  await new Promise((r) => setTimeout(r, ms))
}

async function fetchCountryCountsBatched(codes: string[]): Promise<CountryStat[]> {
  const unique = Array.from(
    new Set(codes.map((c) => c.toUpperCase()).filter((c) => /^[A-Z]{2}$/.test(c))),
  )
  const out: CountryStat[] = []
  const batchSize = 12

  for (let i = 0; i < unique.length; i += batchSize) {
    const batch = unique.slice(i, i + batchSize)
    const part = await Promise.all(
      batch.map(async (code) => {
        try {
          const count = await abacusGet(`cc-${code.toLowerCase()}`)
          return toCountryStat(code, count)
        } catch {
          return toCountryStat(code, 0)
        }
      }),
    )
    out.push(...part)
    if (i + batchSize < unique.length) await sleep(1100)
  }

  return out.filter((c) => c.count > 0).sort((a, b) => b.count - a.count)
}

async function abacusTrackAndLoad(skipHit: boolean, country: string): Promise<VisitorStats> {
  const cached = readCache()
  let total = cached?.total ?? 0

  if (skipHit) {
    total = await abacusGet(TOTAL_KEY)
  } else {
    total = await abacusHit(TOTAL_KEY)
    if (country !== 'XX') {
      await abacusHit(`cc-${country.toLowerCase()}`)
      rememberCountry(country)
    }
  }

  const codes = Array.from(
    new Set([...WATCH_COUNTRIES, ...readKnownCountries(), country].filter((c) => c !== 'XX')),
  )
  const countries = await fetchCountryCountsBatched(codes)
  return { total, countries, recent: cached?.recent ?? [], updatedAt: Date.now() }
}

async function abacusRefresh(): Promise<VisitorStats> {
  const cached = readCache()
  let total = cached?.total ?? 0
  try {
    total = await abacusGet(TOTAL_KEY)
  } catch {
    /* keep */
  }
  const codes = Array.from(new Set([...WATCH_COUNTRIES, ...readKnownCountries()]))
  let countries = cached?.countries ?? []
  try {
    countries = await fetchCountryCountsBatched(codes)
  } catch {
    /* keep */
  }
  return { total, countries, recent: cached?.recent ?? [], updatedAt: Date.now() }
}

/* ── Public API ────────────────────────────────────────────────────── */

export function getCachedVisitorStats(): VisitorStats | null {
  return readCache()
}

export async function trackAndLoadVisitorStats(): Promise<VisitorStats> {
  const cached = readCache()
  const alreadyHit = sessionStorage.getItem(SESSION_KEY) === '1'
  const skipHit = isLocalHost() || alreadyHit

  let place: DetectedPlace = { country: 'XX', region: '', regionCode: '', city: '', isp: '' }
  try {
    place = await detectPlace()
    if (place.country !== 'XX') rememberCountry(place.country)
  } catch {
    /* optional */
  }

  try {
    if (WORKER_URL) {
      const stats = skipHit ? await workerGetStats() : await workerHit(place)
      if (!skipHit) sessionStorage.setItem(SESSION_KEY, '1')
      writeCache(stats)
      return stats
    }

    const stats = await abacusTrackAndLoad(skipHit, place.country)
    if (!skipHit) sessionStorage.setItem(SESSION_KEY, '1')
    writeCache(stats)
    return stats
  } catch {
    return cached ?? { total: 0, countries: [], recent: [], updatedAt: Date.now() }
  }
}

export async function refreshVisitorStats(): Promise<VisitorStats> {
  const cached = readCache()
  try {
    if (WORKER_URL) {
      const stats = await workerGetStats()
      writeCache(stats)
      return stats
    }
    const stats = await abacusRefresh()
    writeCache(stats)
    return stats
  } catch {
    return cached ?? { total: 0, countries: [], recent: [], updatedAt: Date.now() }
  }
}
