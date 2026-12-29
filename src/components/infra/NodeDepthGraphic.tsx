type Props = {
  accent?: string
  label: string
}

export function NodeDepthGraphic({ accent = '#00F0FF', label }: Props) {
  const layers = [0, 1, 2]
  return (
    <div className="relative h-[168px] w-full overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#081018]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(0,240,255,0.18),transparent_58%)]" />
      <svg viewBox="0 0 260 180" className="relative z-10 h-full w-full" role="img" aria-label={`Node ${label}`}>
        <polygon points="46,132 130,162 214,132 130,102" fill="#0b1624" stroke={accent} strokeOpacity="0.4" />
        {layers.map((i) => {
          const y = 108 - i * 20
          return (
            <g key={i}>
              <polygon points={`78,${y} 130,${y + 18} 182,${y} 130,${y - 18}`} fill="#15283c" stroke={accent} strokeOpacity="0.75" />
              <polygon points={`78,${y} 78,${y - 12} 130,${y + 6} 130,${y + 18}`} fill="#0e1c2c" stroke={accent} strokeOpacity="0.3" />
              <polygon points={`182,${y} 182,${y - 12} 130,${y + 6} 130,${y + 18}`} fill="#1a3148" stroke={accent} strokeOpacity="0.3" />
              <rect x="118" y={y - 8} width="24" height="3.5" rx="1" fill={accent} opacity="0.9" />
            </g>
          )
        })}
        <circle cx="24" cy="22" r="4.5" fill="#00FF66">
          <animate attributeName="opacity" values="0.35;1;0.35" dur="1.8s" repeatCount="indefinite" />
        </circle>
        <text x="36" y="26" fill="#9be7ff" fontSize="11" letterSpacing="1.2" fontFamily="ui-monospace, SFMono-Regular, monospace">
          NODE // {label.toUpperCase()}
        </text>
      </svg>
    </div>
  )
}
