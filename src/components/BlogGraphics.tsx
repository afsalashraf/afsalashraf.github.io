import { motion } from 'framer-motion'

/** Soft orbital diagram for blog hero headers */
export function BlogOrbitGraphic({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <svg
        className="absolute right-[-6%] top-1/2 h-[130%] w-[min(560px,75vw)] -translate-y-1/2 opacity-95"
        viewBox="0 0 420 420"
        fill="none"
      >
        <defs>
          <linearGradient id="blogRing" x1="40" y1="40" x2="380" y2="380" gradientUnits="userSpaceOnUse">
            <stop stopColor="#64d2ff" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="#0071e3" stopOpacity="0.35" />
            <stop offset="1" stopColor="#bf5af2" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="blogCore" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(210 210) scale(100)">
            <stop stopColor="#64d2ff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#64d2ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="210" cy="210" r="100" fill="url(#blogCore)" />

        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '210px 210px' }}
        >
          <circle cx="210" cy="210" r="150" stroke="url(#blogRing)" strokeWidth="1.25" strokeDasharray="4 9" />
          <circle cx="210" cy="60" r="5" fill="#64d2ff" />
          <circle cx="360" cy="210" r="4" fill="#bf5af2" />
          <circle cx="210" cy="360" r="4.5" fill="#00c7be" />
        </motion.g>

        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '210px 210px' }}
        >
          <circle cx="210" cy="210" r="105" stroke="#0071e3" strokeOpacity="0.25" strokeWidth="1.2" />
          {[0, 72, 144, 216, 288].map((deg) => {
            const r = 105
            const rad = (deg * Math.PI) / 180
            return (
              <circle
                key={deg}
                cx={210 + r * Math.cos(rad)}
                cy={210 + r * Math.sin(rad)}
                r="3.5"
                fill="white"
                stroke="#0071e3"
                strokeOpacity="0.4"
              />
            )
          })}
        </motion.g>

        <rect x="48" y="88" width="70" height="42" rx="12" fill="white" fillOpacity="0.75" stroke="#64d2ff" strokeOpacity="0.35" />
        <rect x="58" y="100" width="28" height="5" rx="2.5" fill="#0071e3" fillOpacity="0.35" />
        <rect x="58" y="112" width="42" height="5" rx="2.5" fill="#00c7be" fillOpacity="0.4" />

        <rect x="300" y="280" width="64" height="64" rx="16" fill="white" fillOpacity="0.72" stroke="#bf5af2" strokeOpacity="0.35" />
        <path d="M322 302 L332 324 L312 324 Z" fill="#bf5af2" fillOpacity="0.55" />
      </svg>

      <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/10 to-transparent" />
    </div>
  )
}

/** Compact node cluster used as post card accent */
export function BlogCardMark({ seed = 0 }: { seed?: number }) {
  const hues = [
    ['#0071e3', '#64d2ff'],
    ['#bf5af2', '#0071e3'],
    ['#00c7be', '#64d2ff'],
    ['#ff9f0a', '#0071e3'],
  ][seed % 4]
  const gid = `bm-${seed}`

  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden className="shrink-0">
      <rect width="56" height="56" rx="14" fill={`url(#${gid})`} />
      <circle cx="28" cy="28" r="10" stroke="white" strokeOpacity="0.55" strokeWidth="1.2" />
      <circle cx="28" cy="28" r="3.5" fill="white" />
      <circle cx="28" cy="12" r="2.5" fill="white" fillOpacity="0.85" />
      <circle cx="42" cy="28" r="2.5" fill="white" fillOpacity="0.7" />
      <circle cx="28" cy="44" r="2.5" fill="white" fillOpacity="0.7" />
      <defs>
        <linearGradient id={gid} x1="6" y1="6" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor={hues[0]} />
          <stop offset="1" stopColor={hues[1]} />
        </linearGradient>
      </defs>
    </svg>
  )
}
