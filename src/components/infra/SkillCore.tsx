import { useState } from 'react'
import { motion } from 'framer-motion'
import { clusterNodes, genericTech } from '../../data/portfolio'
import { BrandLogo } from '../logos/BrandLogos'

type IconItem = { id: string; label: string; logo: string }

type Props = {
  reducedMotion: boolean
  variant?: 'home' | 'lab'
}

function IconChip({
  item,
  hot,
  setHot,
  size = 20,
  accent = '#4CC9F0',
}: {
  item: IconItem
  hot: string | null
  setHot: (id: string | null) => void
  size?: number
  accent?: string
}) {
  const active = hot === item.id
  return (
    <button
      type="button"
      aria-label={item.label}
      className="relative flex h-9 w-9 items-center justify-center rounded-lg border bg-[#0A0E17]/92 backdrop-blur-md"
      style={{
        borderColor: `${accent}55`,
        boxShadow: `0 0 16px ${accent}33`,
      }}
      onMouseEnter={() => setHot(item.id)}
      onMouseLeave={() => setHot(null)}
      onFocus={() => setHot(item.id)}
      onBlur={() => setHot(null)}
    >
      <BrandLogo name={item.logo} size={size} className={item.logo === 'github' ? 'text-cyan-100' : ''} />
      {active && (
        <span
          className="absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md border bg-[#0A0E17]/95 px-2 py-1 text-[10px] tracking-[0.14em] text-cyan-100 shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
          style={{ borderColor: `${accent}55` }}
        >
          {item.label}
        </span>
      )}
    </button>
  )
}

export function SkillCore({ reducedMotion, variant = 'home' }: Props) {
  const [hot, setHot] = useState<string | null>(null)
  const lab = variant === 'lab'

  return (
    <div className="pointer-events-none absolute inset-0 z-[18] hidden md:block">
      {clusterNodes.map((node, i) => (
        <motion.div
          key={node.id}
          className={`pointer-events-auto absolute ${lab ? node.labPlace : node.place} -translate-x-1/2 -translate-y-1/2`}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 + i * 0.08, duration: 0.4 }}
        >
          <div
            className="rounded-xl border bg-[#0D1322]/82 px-2.5 py-2 backdrop-blur-xl"
            style={{
              borderColor: `${node.accent}66`,
              boxShadow: `0 12px 28px rgba(0,0,0,0.32), 0 0 22px ${node.accent}22`,
            }}
          >
            <p className="text-[8px] tracking-[0.16em]" style={{ color: node.accent }}>
              {node.kicker}
            </p>
            <p className="mt-0.5 text-[10px] tracking-[0.08em] text-white">{node.label}</p>
            <div className="mt-2 flex items-center gap-1.5">
              {node.icons.map((item) => (
                <IconChip key={item.id} item={item} hot={hot} setHot={setHot} accent={node.accent} />
              ))}
            </div>
          </div>
        </motion.div>
      ))}

      <motion.div
        className={`pointer-events-auto absolute flex -translate-x-1/2 items-center gap-2 ${
          lab ? 'left-[50%] top-[40%]' : 'left-[52%] top-[24%]'
        }`}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.4 }}
      >
        {genericTech.map((item, i) => (
          <IconChip
            key={item.id}
            item={item}
            hot={hot}
            setHot={setHot}
            size={18}
            accent={['#2DD4BF', '#7B93FF', '#4CC9F0'][i]}
          />
        ))}
      </motion.div>
    </div>
  )
}

export function SkillCoreMobile() {
  const [hot, setHot] = useState<string | null>(null)

  return (
    <div className="mt-4 space-y-2 md:hidden">
      {clusterNodes.map((node) => (
        <div
          key={node.id}
          className="rounded-xl border bg-[#0D1322]/75 px-3 py-2"
          style={{ borderColor: `${node.accent}40` }}
        >
          <p className="text-[9px] tracking-[0.16em]" style={{ color: node.accent }}>
            {node.label}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {node.icons.map((item) => (
              <IconChip key={item.id} item={item} hot={hot} setHot={setHot} size={18} accent={node.accent} />
            ))}
          </div>
        </div>
      ))}
      <div className="flex flex-wrap justify-center gap-2 pt-1">
        {genericTech.map((item, i) => (
          <IconChip
            key={item.id}
            item={item}
            hot={hot}
            setHot={setHot}
            size={18}
            accent={['#2DD4BF', '#7B93FF', '#4CC9F0'][i]}
          />
        ))}
      </div>
    </div>
  )
}
