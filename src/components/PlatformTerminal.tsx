import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Radio, Server } from 'lucide-react'

const statusLines = [
  { c: 'text-[#64d2ff]', t: '$ afsalctl status --env production' },
  { c: 'text-[#34c759]', t: '✓ azure landing-zone   healthy' },
  { c: 'text-[#34c759]', t: '✓ foundry agents       5 live' },
  { c: 'text-[#34c759]', t: '✓ k8s paas             scaled' },
  { c: 'text-[#ffd60a]', t: '→ inference: UAE · Core42 · OpenAI' },
  { c: 'text-[#bf5af2]', t: '→ stack: terraform · aks · rag · mlops' },
]

const nvidiaLines = [
  { c: 'text-[#76b900]', t: '$ nvidia-smi --query-gpu=name,utilization.gpu,memory.used,memory.total,temperature.gpu --format=csv' },
  { c: 'text-[#8b949e]', t: 'name, utilization.gpu [%], memory.used [MiB], memory.total [MiB], temperature.gpu' },
  { c: 'text-[#e6edf3]', t: 'NVIDIA H100 80GB HBM3, 72 %, 39168 MiB, 81559 MiB, 64' },
  { c: 'text-[#e6edf3]', t: 'NVIDIA H100 80GB HBM3, 68 %, 36420 MiB, 81559 MiB, 61' },
  { c: 'text-[#34c759]', t: '✓ NIM · NeMo · Triton   inference ready' },
]

type GpuStat = { label: string; value: number; display: string; color: string }

function GpuMeter({ label, value, display, color, active }: GpuStat & { active: boolean }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[10px] text-[#8b949e] uppercase tracking-wider">{label}</p>
        <span className="font-mono text-[10px] text-[#76b900]">GPU</span>
      </div>
      <p className="font-display text-lg font-bold text-white mt-0.5 tabular-nums">{display}</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: active ? `${Math.min(100, value)}%` : 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

export function PlatformTerminal() {
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<'status' | 'nvidia' | 'live'>('status')
  const [visibleStatus, setVisibleStatus] = useState(reduceMotion ? statusLines.length : 0)
  const [visibleNvidia, setVisibleNvidia] = useState(reduceMotion ? nvidiaLines.length : 0)
  const [gpu, setGpu] = useState({ util: 72, mem: 48, temp: 64 })

  useEffect(() => {
    if (reduceMotion) {
      setVisibleStatus(statusLines.length)
      setVisibleNvidia(nvidiaLines.length)
      setPhase('live')
      return
    }

    setVisibleStatus(0)
    setVisibleNvidia(0)
    setPhase('status')

    let i = 0
    const statusTimer = window.setInterval(() => {
      i += 1
      setVisibleStatus(i)
      if (i >= statusLines.length) {
        window.clearInterval(statusTimer)
        window.setTimeout(() => setPhase('nvidia'), 380)
      }
    }, 380)

    return () => window.clearInterval(statusTimer)
  }, [reduceMotion])

  useEffect(() => {
    if (phase !== 'nvidia' || reduceMotion) return

    let i = 0
    const nvidiaTimer = window.setInterval(() => {
      i += 1
      setVisibleNvidia(i)
      if (i >= nvidiaLines.length) {
        window.clearInterval(nvidiaTimer)
        window.setTimeout(() => setPhase('live'), 280)
      }
    }, 360)

    return () => window.clearInterval(nvidiaTimer)
  }, [phase, reduceMotion])

  useEffect(() => {
    if (phase !== 'live' || reduceMotion) return

    const tick = window.setInterval(() => {
      setGpu((prev) => ({
        util: Math.max(58, Math.min(92, prev.util + (Math.random() * 10 - 5))),
        mem: Math.max(40, Math.min(62, prev.mem + (Math.random() * 4 - 2))),
        temp: Math.max(58, Math.min(76, prev.temp + (Math.random() * 3 - 1.5))),
      }))
    }, 1400)

    return () => window.clearInterval(tick)
  }, [phase, reduceMotion])

  const showNvidia = phase === 'nvidia' || phase === 'live'
  const showLive = phase === 'live'
  const util = Math.round(gpu.util)
  const memGb = (gpu.mem / 100) * 80
  const temp = Math.round(gpu.temp)

  return (
    <div className="relative bg-[#0d1117] text-left overflow-hidden h-full">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(100,210,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(100,210,255,0.35) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Soft NVIDIA green wash */}
      <div className="pointer-events-none absolute -right-16 top-8 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(118,185,0,0.22),transparent_70%)] blur-2xl" />

      <div className="relative p-5 sm:p-6 h-full flex flex-col min-h-[min(560px,70vh)] lg:min-h-0">
        <div className="flex items-center justify-between mb-4 gap-2">
          <p className="font-mono text-[11px] text-[#8b949e]">zsh — platform-ops</p>
          <div className="flex flex-wrap justify-end gap-2">
            <span className="hud-chip !bg-white/5 !border-white/10">
              <Radio size={10} className="text-[#34c759]" />
              sync
            </span>
            <span className="hud-chip !bg-[#76b900]/10 !border-[#76b900]/25 !text-[#76b900]">
              NVIDIA · H100
            </span>
            <span className="hud-chip !bg-white/5 !border-white/10">
              <Server size={10} />
              3 regions
            </span>
          </div>
        </div>

        <div className="font-mono text-[11px] sm:text-[12px] leading-relaxed space-y-1.5 flex-1 overflow-hidden">
          {statusLines.slice(0, visibleStatus).map((line, idx) => (
            <motion.p
              key={line.t}
              className={line.c}
              initial={reduceMotion ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
            >
              {line.t}
              {!showNvidia && idx === visibleStatus - 1 && visibleStatus < statusLines.length && (
                <span className="inline-block w-1.5 h-3 ml-1 bg-[#64d2ff]/80 align-middle animate-blink" />
              )}
            </motion.p>
          ))}

          {showNvidia && (
            <>
              <div className="h-2" />
              {nvidiaLines.slice(0, visibleNvidia).map((line, idx) => (
                <motion.p
                  key={line.t}
                  className={`${line.c} break-all sm:break-normal`}
                  initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {line.t}
                  {!showLive && idx === visibleNvidia - 1 && visibleNvidia < nvidiaLines.length && (
                    <span className="inline-block w-1.5 h-3 ml-1 bg-[#76b900]/80 align-middle animate-blink" />
                  )}
                </motion.p>
              ))}
            </>
          )}

          {showLive && (
            <p className="text-[#e6edf3] pt-1">
              $<span className="inline-block w-2 h-3.5 ml-1 bg-[#76b900] align-middle animate-blink" />
            </p>
          )}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <GpuMeter
            label="Util"
            value={util}
            display={`${util}%`}
            color="linear-gradient(90deg,#76b900,#a8e010)"
            active={showLive || reduceMotion === true}
          />
          <GpuMeter
            label="Memory"
            value={gpu.mem}
            display={`${memGb.toFixed(0)}/80G`}
            color="linear-gradient(90deg,#0071e3,#64d2ff)"
            active={showLive || reduceMotion === true}
          />
          <GpuMeter
            label="Temp"
            value={(temp / 90) * 100}
            display={`${temp}°C`}
            color="linear-gradient(90deg,#ff9f0a,#ff453a)"
            active={showLive || reduceMotion === true}
          />
        </div>
      </div>
    </div>
  )
}
