import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { unboxLogs } from '../../data/portfolio'
import { NvidiaLogo } from '../logos/BrandLogos'

type Props = {
  reducedMotion: boolean
  compact?: boolean
  quiet?: boolean
}

export function ClusterHudOverlay({ reducedMotion, compact = false, quiet = false }: Props) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reducedMotion) return
    const id = window.setInterval(() => setStep((n) => n + 1), 1400)
    return () => window.clearInterval(id)
  }, [reducedMotion])

  return (
    <div className="pointer-events-none absolute inset-0 z-[6]">
      {!quiet && (
        <>
          <motion.div
            className={`absolute hidden md:block ${compact ? 'left-[22%] top-[18%]' : 'right-[18%] top-[14%]'}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <UnboxCard log={unboxLogs[0]} step={step} />
          </motion.div>
          <motion.div
            className={`absolute ${compact ? 'right-3 top-[22%] w-[190px]' : 'left-[6%] top-[46%] hidden lg:block'}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            <UnboxCard log={unboxLogs[1]} step={step + 2} nvidia />
          </motion.div>

          <div className="absolute right-4 top-[36%] hidden xl:flex flex-col gap-2">
            {['CUDA', 'NIM', 'TRITON', 'NVLINK'].map((label, i) => (
              <motion.div
                key={label}
                className="hud-float rounded-md border border-[#76b900]/35 bg-[#0D1322]/80 px-2 py-1 text-[10px] tracking-[0.16em] text-[#b6f26a] backdrop-blur-md"
                style={{ animationDelay: `${i * 0.25}s` }}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
              >
                {label}
              </motion.div>
            ))}
          </div>
        </>
      )}

      <motion.div
        className={`absolute hidden items-center gap-2 rounded-full border border-[#76b900]/30 bg-[#0D1322]/75 px-3 py-1.5 xl:flex ${
          quiet ? 'right-[14%] top-[22%]' : 'right-[16%] top-[28%]'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <NvidiaLogo size={18} />
        <span className="text-[10px] tracking-[0.18em] text-[#b6f26a]">NVIDIA AI ENTERPRISE</span>
      </motion.div>
    </div>
  )
}

function UnboxCard({
  log,
  step,
  nvidia = false,
}: {
  log: (typeof unboxLogs)[number]
  step: number
  nvidia?: boolean
}) {
  const visible = Math.min(log.lines.length, 2 + (step % (log.lines.length + 1)))
  return (
    <div
      className={`w-[230px] rounded-xl border bg-[#0D1322]/82 p-3 shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl ${
        nvidia ? 'border-[#76b900]/35' : 'border-cyan-300/20'
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <p className={`text-[10px] tracking-[0.16em] ${nvidia ? 'text-[#b6f26a]' : 'text-cyan-100/70'}`}>{log.title}</p>
        <span className="hud-pulse h-1.5 w-1.5 rounded-full bg-[#00FF66]" />
      </div>
      <div className="space-y-1 font-mono text-[10px] leading-relaxed text-cyan-100/70">
        {log.lines.slice(0, visible).map((line) => (
          <p key={line} className={line.startsWith('[ok]') ? 'text-[#00FF66]/85' : ''}>
            {line}
          </p>
        ))}
        <p className="hud-blink text-[#00F0FF]">_</p>
      </div>
    </div>
  )
}
