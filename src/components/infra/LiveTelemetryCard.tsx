import { motion } from 'framer-motion'
import { sparkArea, sparkPath } from './HudChrome'

type Props = {
  tick: number
  gpu: number
  fabric: number
  latency: number
}

export function LiveTelemetryCard({ tick, gpu, fabric, latency }: Props) {
  const channels = [
    { id: 'gpu', label: 'GPU UTIL', value: `${gpu.toFixed(1)}%`, color: '#4CC9F0', seed: 0.2 },
    { id: 'fabric', label: 'NVLINK', value: `${fabric.toFixed(1)} GB/s`, color: '#76B900', seed: 1.5 },
    { id: 'lat', label: 'LATENCY', value: `${latency.toFixed(1)} ms`, color: '#FF8A4C', seed: 2.7 },
  ]

  return (
    <motion.aside
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="rounded-2xl border border-cyan-300/15 bg-[#0D1322]/82 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[10px] tracking-[0.2em] text-cyan-100/70">LIVE TELEMETRY</p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00FF66]/35 bg-[#00FF66]/10 px-2 py-0.5 text-[9px] tracking-[0.16em] text-[#00FF66]">
          <span className="hud-pulse h-1.5 w-1.5 rounded-full bg-[#00FF66]" />
          STREAMING
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {channels.map((channel) => (
          <div key={channel.id} className="rounded-xl border border-cyan-300/10 bg-[#0A0E17]/55 p-2.5">
            <p className="text-[9px] tracking-[0.16em] text-cyan-100/50">{channel.label}</p>
            <p className="mt-1 font-display text-base leading-none text-white sm:text-lg">{channel.value}</p>
            <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="mt-2 h-8 w-full">
              <defs>
                <linearGradient id={`tel-${channel.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={channel.color} stopOpacity="0.4" />
                  <stop offset="100%" stopColor={channel.color} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={sparkArea(channel.seed, tick)} fill={`url(#tel-${channel.id})`} />
              <path d={sparkPath(channel.seed, tick, 28)} fill="none" stroke={channel.color} strokeWidth="1.6" />
            </svg>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {[
          { k: 'NODES', v: '8 / 8' },
          { k: 'FABRIC', v: 'HEALTHY' },
          { k: 'QUEUE', v: 'IDLE' },
        ].map((item) => (
          <span key={item.k} className="rounded-full border border-cyan-300/10 bg-[#0A0E17]/55 px-2.5 py-1 text-[10px] tracking-[0.12em] text-cyan-100/60">
            {item.k} <span className="text-[#00FF66]">{item.v}</span>
          </span>
        ))}
      </div>
    </motion.aside>
  )
}
