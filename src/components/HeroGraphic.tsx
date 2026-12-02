import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Soft pastel platform graphic — light rings, mint/lilac accents, airy chips.
 * Adds subtle pointer parallax when motion is allowed.
 */
export function HeroGraphic({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (reduce) return
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18
      const ny = (e.clientY / window.innerHeight - 0.5) * 14
      setOffset({ x: nx, y: ny })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { x: offset.x, y: offset.y }}
        transition={{ type: 'spring', stiffness: 60, damping: 18, mass: 0.6 }}
      >
        <svg
          className="absolute left-1/2 top-1/2 h-[min(920px,95vw)] w-[min(920px,95vw)] -translate-x-1/2 -translate-y-[46%]"
          viewBox="0 0 800 800"
          fill="none"
        >
          <defs>
            <linearGradient id="ringA" x1="120" y1="80" x2="680" y2="720" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7dd3fc" stopOpacity="0.7" />
              <stop offset="0.45" stopColor="#5eead4" stopOpacity="0.5" />
              <stop offset="1" stopColor="#c4b5fd" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="ringB" x1="200" y1="640" x2="620" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fda4af" stopOpacity="0.45" />
              <stop offset="1" stopColor="#4da3ff" stopOpacity="0.35" />
            </linearGradient>
            <radialGradient
              id="coreGlow"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(400 400) rotate(90) scale(200)"
            >
              <stop stopColor="#7dd3fc" stopOpacity="0.4" />
              <stop offset="0.55" stopColor="#c4b5fd" stopOpacity="0.18" />
              <stop offset="1" stopColor="#7dd3fc" stopOpacity="0" />
            </radialGradient>
            <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="7" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '400px 400px' }}
          >
            <circle cx="400" cy="400" r="310" stroke="url(#ringA)" strokeWidth="1.4" strokeDasharray="5 12" opacity="0.85" />
            <circle cx="400" cy="90" r="8" fill="#7dd3fc" filter="url(#softGlow)" />
            <circle cx="710" cy="400" r="6" fill="#5eead4" />
            <circle cx="400" cy="710" r="7" fill="#c4b5fd" opacity="0.9" />
            <circle cx="90" cy="400" r="5.5" fill="#fdba74" opacity="0.95" />
          </motion.g>

          <motion.g
            animate={{ rotate: -360 }}
            transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '400px 400px' }}
          >
            <circle cx="400" cy="400" r="230" stroke="url(#ringB)" strokeWidth="1.6" opacity="0.75" />
            <circle cx="400" cy="400" r="230" stroke="#7dd3fc" strokeWidth="20" strokeDasharray="2 50" opacity="0.12" />
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const r = 230
              const rad = (deg * Math.PI) / 180
              const x = 400 + r * Math.cos(rad)
              const y = 400 + r * Math.sin(rad)
              return (
                <g key={deg} transform={`translate(${x} ${y})`}>
                  <polygon
                    points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7"
                    fill="white"
                    fillOpacity="0.9"
                    stroke="#7dd3fc"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                </g>
              )
            })}
          </motion.g>

          <path d="M220 320 C280 200, 520 200, 580 320" stroke="#7dd3fc" strokeOpacity="0.35" strokeWidth="1.6" fill="none" />
          <path d="M240 500 C320 620, 480 620, 560 500" stroke="#5eead4" strokeOpacity="0.4" strokeWidth="1.6" fill="none" />
          <path d="M260 280 C340 360, 460 440, 560 480" stroke="#c4b5fd" strokeOpacity="0.32" strokeWidth="1.4" fill="none" />

          <circle cx="400" cy="400" r="190" fill="url(#coreGlow)" />

          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '400px 400px' }}
          >
            <circle cx="400" cy="400" r="118" stroke="#4da3ff" strokeOpacity="0.12" strokeWidth="1" />
            {[0, 45, 90, 135].map((deg) => (
              <line
                key={deg}
                x1="400"
                y1="400"
                x2={400 + 118 * Math.cos((deg * Math.PI) / 180)}
                y2={400 + 118 * Math.sin((deg * Math.PI) / 180)}
                stroke="#4da3ff"
                strokeOpacity="0.1"
                strokeWidth="1"
              />
            ))}
          </motion.g>

          <motion.circle
            cx="400"
            cy="400"
            r="44"
            fill="white"
            fillOpacity="0.85"
            stroke="#7dd3fc"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '400px 400px' }}
          />
          <circle cx="400" cy="400" r="24" fill="#7dd3fc" fillOpacity="0.2" />
          <motion.circle
            cx="400"
            cy="400"
            r="9"
            fill="#4da3ff"
            filter="url(#softGlow)"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.g animate={{ y: [0, -10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}>
            <rect x="148" y="210" width="86" height="54" rx="16" fill="white" fillOpacity="0.92" stroke="#7dd3fc" strokeOpacity="0.35" />
            <rect x="160" y="226" width="36" height="6" rx="3" fill="#7dd3fc" fillOpacity="0.55" />
            <rect x="160" y="240" width="52" height="6" rx="3" fill="#5eead4" fillOpacity="0.55" />
          </motion.g>

          <motion.g animate={{ y: [0, 12, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}>
            <rect x="560" y="520" width="96" height="58" rx="16" fill="white" fillOpacity="0.92" stroke="#5eead4" strokeOpacity="0.4" />
            <circle cx="586" cy="549" r="10" fill="#5eead4" fillOpacity="0.55" />
            <rect x="608" y="542" width="32" height="5" rx="2.5" fill="#4da3ff" fillOpacity="0.25" />
            <rect x="608" y="554" width="24" height="5" rx="2.5" fill="#c4b5fd" fillOpacity="0.35" />
          </motion.g>

          <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}>
            <rect x="560" y="180" width="72" height="72" rx="20" fill="white" fillOpacity="0.9" stroke="#c4b5fd" strokeOpacity="0.45" />
            <path d="M584 204 L596 228 L572 228 Z" fill="#c4b5fd" fillOpacity="0.7" />
          </motion.g>

          <motion.g animate={{ y: [0, 9, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}>
            <rect x="120" y="520" width="64" height="64" rx="18" fill="white" fillOpacity="0.9" stroke="#fda4af" strokeOpacity="0.4" />
            <circle cx="152" cy="552" r="12" fill="#fda4af" fillOpacity="0.45" />
          </motion.g>
        </svg>
      </motion.div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,252,254,0.08)_0%,rgba(251,252,254,0.35)_50%,rgba(248,251,255,0.72)_100%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.28)_55%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  )
}
