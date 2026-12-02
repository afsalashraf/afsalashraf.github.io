import { useReducedMotion, motion } from 'framer-motion'

type Node = {
  x: string
  y: string
  size: number
  color: string
  duration: number
  delay: number
  driftX: number
  driftY: number
}

const NODES: Node[] = [
  { x: '8%', y: '18%', size: 6, color: '#64d2ff', duration: 14, delay: 0, driftX: 18, driftY: -22 },
  { x: '18%', y: '62%', size: 4, color: '#bf5af2', duration: 17, delay: 1.2, driftX: -14, driftY: 18 },
  { x: '28%', y: '32%', size: 5, color: '#00c7be', duration: 15, delay: 0.6, driftX: 12, driftY: 16 },
  { x: '42%', y: '78%', size: 3.5, color: '#ff9f0a', duration: 19, delay: 2.1, driftX: -20, driftY: -12 },
  { x: '58%', y: '22%', size: 5, color: '#64d2ff', duration: 16, delay: 0.4, driftX: 16, driftY: 20 },
  { x: '68%', y: '55%', size: 4, color: '#bf5af2', duration: 18, delay: 1.5, driftX: -18, driftY: -16 },
  { x: '78%', y: '38%', size: 6, color: '#00c7be', duration: 13, delay: 0.9, driftX: 10, driftY: -18 },
  { x: '88%', y: '72%', size: 4.5, color: '#ff9f0a', duration: 20, delay: 1.8, driftX: -12, driftY: 14 },
  { x: '12%', y: '88%', size: 3, color: '#64d2ff', duration: 15, delay: 2.4, driftX: 22, driftY: -10 },
  { x: '92%', y: '14%', size: 3.5, color: '#bf5af2', duration: 16, delay: 0.2, driftX: -16, driftY: 22 },
]

const LINKS: Array<[number, number]> = [
  [0, 2],
  [2, 4],
  [4, 6],
  [1, 2],
  [5, 6],
  [3, 5],
  [7, 5],
  [8, 1],
]

/** Soft drifting constellation — ambient motion behind content */
export function FloatingNodes() {
  const reduce = useReducedMotion()

  if (reduce) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden>
      <svg className="absolute inset-0 h-full w-full opacity-40 dark:opacity-50" viewBox="0 0 100 100" preserveAspectRatio="none">
        {LINKS.map(([a, b], i) => {
          const n1 = NODES[a]
          const n2 = NODES[b]
          return (
            <motion.line
              key={i}
              x1={parseFloat(n1.x)}
              y1={parseFloat(n1.y)}
              x2={parseFloat(n2.x)}
              y2={parseFloat(n2.y)}
              stroke="currentColor"
              strokeWidth="0.08"
              className="text-mac-blue/40 dark:text-white/25"
              initial={{ opacity: 0.15 }}
              animate={{ opacity: [0.12, 0.35, 0.12] }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
            />
          )
        })}
      </svg>

      {NODES.map((node, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: node.x,
            top: node.y,
            width: node.size,
            height: node.size,
            background: node.color,
            boxShadow: `0 0 16px ${node.color}88`,
          }}
          animate={{
            x: [0, node.driftX, 0, -node.driftX * 0.6, 0],
            y: [0, node.driftY, 0, -node.driftY * 0.5, 0],
            opacity: [0.35, 0.85, 0.5, 0.9, 0.35],
            scale: [1, 1.25, 0.95, 1.15, 1],
          }}
          transition={{
            duration: node.duration,
            delay: node.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
