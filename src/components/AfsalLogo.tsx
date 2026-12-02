type LogoProps = {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  className?: string
}

const sizes = { sm: 22, md: 28, lg: 36 }

/** Compact Apple-style mark for menu bar */
export function AfsalLogoMark({ size = 22, className = '' }: { size?: number; className?: string }) {
  const id = `lm-${size}`

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden className={className}>
      <rect width="48" height="48" rx="12" fill="url(#bg)" />
      <path
        d="M 33.5 35 C 41 33.5 44 23 39 14.5 C 35 8 26 6.5 17.5 11"
        stroke={`url(#${id})`}
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M 14.5 35.5 L 24 12.5 L 33.5 35.5"
        stroke={`url(#${id})`}
        strokeWidth="3.4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 17.5 27.5 H 30.5" stroke={`url(#${id})`} strokeWidth="3.4" strokeLinecap="round" />
      <defs>
        <linearGradient id="bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0a84ff" />
          <stop offset="1" stopColor="#0071e3" />
        </linearGradient>
        <linearGradient id={id} x1="14" y1="10" x2="40" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#dbeafe" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function AfsalLogo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const s = sizes[size]

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <AfsalLogoMark size={s} />
      {showText && (
        <span className="font-display font-semibold text-[13px] text-ink tracking-tight">
          Afsal
        </span>
      )}
    </div>
  )
}
