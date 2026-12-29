import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function HudCursor() {
  const [cursorOn, setCursorOn] = useState(false)
  const [cursorHot, setCursorHot] = useState(false)
  const mx = useMotionValue(-80)
  const my = useMotionValue(-80)
  const cx = useSpring(mx, { stiffness: 420, damping: 32, mass: 0.4 })
  const cy = useSpring(my, { stiffness: 420, damping: 32, mass: 0.4 })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = window.matchMedia('(pointer: coarse)')
    const sync = () => setCursorOn(!coarse.matches && !mq.matches)
    sync()
    mq.addEventListener('change', sync)
    coarse.addEventListener('change', sync)
    return () => {
      mq.removeEventListener('change', sync)
      coarse.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!cursorOn) return
    document.body.classList.add('landing-hide-cursor')
    const move = (e: PointerEvent) => {
      mx.set(e.clientX)
      my.set(e.clientY)
    }
    const over = (e: PointerEvent) => {
      setCursorHot(Boolean((e.target as HTMLElement | null)?.closest('[data-cursor], a, button')))
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over)
    return () => {
      document.body.classList.remove('landing-hide-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
    }
  }, [cursorOn, mx, my])

  if (!cursorOn) return null

  return (
    <motion.div
      className="hud-cursor pointer-events-none fixed left-0 top-0 z-[80]"
      style={{ x: cx, y: cy, translateX: '-50%', translateY: '-50%' }}
    >
      <motion.div
        animate={{ width: cursorHot ? 54 : 12, height: cursorHot ? 54 : 12 }}
        className={`rounded-full border border-[#00F0FF] bg-[#00F0FF]/20 shadow-[0_0_18px_rgba(0,240,255,0.55)] ${
          cursorHot ? 'h-[54px] w-[54px]' : 'h-3 w-3'
        }`}
      />
    </motion.div>
  )
}
