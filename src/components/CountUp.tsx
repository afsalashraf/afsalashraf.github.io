import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/** Parses values like 14+, 15+, 10K+, $2M+, Top 3%, 5 */
function parseStat(value: string) {
  const prefix = value.match(/^[^\d]*/)?.[0] ?? ''
  const suffix = value.match(/[^\d.]*$/)?.[0] ?? ''
  const numMatch = value.replace(prefix, '').replace(suffix, '')
  const numeric = Number.parseFloat(numMatch)
  return {
    prefix,
    suffix,
    target: Number.isFinite(numeric) ? numeric : null,
    raw: value,
  }
}

export function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const parsed = parseStat(value)
  const [display, setDisplay] = useState(reduce || parsed.target === null ? value : `${parsed.prefix}0${parsed.suffix}`)

  useEffect(() => {
    if (!inView || reduce || parsed.target === null) {
      setDisplay(value)
      return
    }

    const duration = 1100
    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = parsed.target! * eased
      const rounded = parsed.target! >= 10 ? Math.round(current) : Math.round(current * 10) / 10
      setDisplay(`${parsed.prefix}${rounded}${parsed.suffix}`)
      if (t < 1) frame = requestAnimationFrame(tick)
      else setDisplay(value)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduce, parsed.prefix, parsed.suffix, parsed.target, value])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
