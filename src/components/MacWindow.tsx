import type { ReactNode } from 'react'

type MacWindowProps = {
  title?: string
  children: ReactNode
  className?: string
  toolbar?: ReactNode
  glow?: 'blue' | 'mint' | 'multi'
}

const glowMap = {
  blue: 'shadow-[0_25px_80px_rgba(10,132,255,0.22)] dark:shadow-[0_25px_80px_rgba(10,132,255,0.18)]',
  mint: 'shadow-[0_25px_80px_rgba(52,199,89,0.18)] dark:shadow-[0_25px_80px_rgba(52,199,89,0.14)]',
  multi:
    'shadow-[0_30px_90px_rgba(10,132,255,0.18),0_10px_40px_rgba(175,82,222,0.12)] dark:shadow-[0_30px_90px_rgba(10,132,255,0.16),0_10px_40px_rgba(175,82,222,0.1)]',
}

export function TrafficLights({ className = '' }: { className?: string }) {
  return (
    <div className={`group/lights flex items-center gap-2 ${className}`} aria-hidden>
      <span className="relative flex h-3 w-3 items-center justify-center rounded-full bg-[#ff5f57] shadow-[inset_0_-0.5px_1px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
        <span className="pointer-events-none absolute text-[8px] font-bold leading-none text-black/55 opacity-0 transition-opacity group-hover/lights:opacity-100">
          ×
        </span>
      </span>
      <span className="relative flex h-3 w-3 items-center justify-center rounded-full bg-[#febc2e] shadow-[inset_0_-0.5px_1px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
        <span className="pointer-events-none absolute text-[9px] font-bold leading-none text-black/50 opacity-0 transition-opacity group-hover/lights:opacity-100">
          −
        </span>
      </span>
      <span className="relative flex h-3 w-3 items-center justify-center rounded-full bg-[#28c840] shadow-[inset_0_-0.5px_1px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
        <span className="pointer-events-none absolute text-[7px] font-bold leading-none text-black/45 opacity-0 transition-opacity group-hover/lights:opacity-100">
          +
        </span>
      </span>
    </div>
  )
}

export function MacWindow({
  title = 'Untitled',
  children,
  className = '',
  toolbar,
  glow = 'multi',
}: MacWindowProps) {
  return (
    <div className={`mac-window ${glowMap[glow]} ${className}`}>
      <div className="mac-window-chrome">
        <TrafficLights />
        <p className="pointer-events-none absolute inset-x-12 sm:inset-x-16 truncate text-center text-[12px] sm:text-[13px] font-medium text-ink/65 tracking-tight">
          {title}
        </p>
        {toolbar && <div className="ml-auto flex items-center gap-2">{toolbar}</div>}
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}
