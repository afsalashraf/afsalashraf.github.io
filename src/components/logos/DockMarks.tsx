/**
 * Official brand icons for the Mac Dock.
 * Sources: Wikimedia Commons + companieslogo.com (ADCB symbol).
 */

const dockIcons: Record<
  string,
  { src: string; fit?: 'cover' | 'contain'; pad?: boolean }
> = {
  // Official ADCB logo on white
  adcb: { src: '/logos/dock/adcb-icon.svg', fit: 'cover' },
  // Official Walmart 2025 app icon (Wikimedia)
  walmart: { src: '/logos/dock/walmart-icon.svg', fit: 'cover' },
  // Official Tech Mahindra wordmark
  techm: { src: '/logos/dock/techm-icon.svg', fit: 'contain', pad: true },
  // Official Xerox X — white on brand red
  xerox: { src: '/logos/dock/xerox-icon.svg', fit: 'cover' },
  // Official Atos wordmark
  syntel: { src: '/logos/dock/atos-icon.svg', fit: 'contain', pad: true },
}

export function CompanyDockMark({
  id,
  size = 52,
  className = '',
}: {
  id: string
  size?: number
  className?: string
}) {
  const icon = dockIcons[id]
  if (!icon) return null

  const fit = icon.fit === 'contain' ? 'object-contain' : 'object-cover'
  const pad = icon.pad ? 'p-[18%]' : ''

  return (
    <img
      src={icon.src}
      alt=""
      width={size}
      height={size}
      className={`block h-full w-full ${fit} ${pad} ${className}`}
      draggable={false}
      aria-hidden
    />
  )
}
