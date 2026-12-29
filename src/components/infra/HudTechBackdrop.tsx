function hexPoints(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30)
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
  }).join(' ')
}

const GPU_TILES = [
  [0, 0],
  [1, 0],
  [2, 0],
  [3, 0],
  [0, 1],
  [1, 1],
  [2, 1],
  [3, 1],
] as const

const K8S_NODES = [
  { x: 1248, y: 248, r: 34, label: 'CTRL' },
  { x: 1168, y: 332, r: 26, label: 'AKS' },
  { x: 1328, y: 332, r: 26, label: 'GKE' },
  { x: 1128, y: 424, r: 22, label: 'GPU' },
  { x: 1248, y: 438, r: 22, label: 'NIM' },
  { x: 1368, y: 424, r: 22, label: 'OPS' },
] as const

const PIPELINE = ['CUDA', 'TENSORRT', 'TRITON', 'NIM', 'GATEWAY'] as const

export function HudTechBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden>
      <div className="hud-orb hud-orb-a absolute left-[6%] top-[10%] h-56 w-56 rounded-full bg-[#4CC9F0]/12 blur-3xl" />
      <div className="hud-orb hud-orb-b absolute right-[4%] top-[24%] h-72 w-72 rounded-full bg-[#76B900]/11 blur-3xl" />
      <div className="hud-orb hud-orb-c absolute bottom-[8%] left-[28%] h-64 w-64 rounded-full bg-[#FF8A4C]/9 blur-3xl" />
      <div className="hud-sweep absolute inset-y-0 left-[-20%] w-[28%] bg-gradient-to-r from-transparent via-cyan-200/8 to-transparent" />

      <svg className="hud-tech-svg absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="hudNvlink" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#76B900" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#4CC9F0" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="hudCloud" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4CC9F0" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#7B93FF" stopOpacity="0.35" />
          </linearGradient>
          <filter id="hudSoftGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="hud-tech-side" opacity="0.42">
          <text x="48" y="548" className="hud-tech-kicker">
            NVIDIA AI FACTORY
          </text>
          <g transform="translate(44 566)">
            {GPU_TILES.map(([cx, cy], i) => (
              <g key={`gpu-${cx}-${cy}`}>
                <rect
                  x={cx * 52}
                  y={cy * 58}
                  width="44"
                  height="48"
                  rx="6"
                  fill="rgba(118,185,0,0.08)"
                  stroke="rgba(168,224,90,0.45)"
                  strokeWidth="1.2"
                />
                <rect x={cx * 52 + 8} y={cy * 58 + 10} width="28" height="8" rx="2" fill="rgba(118,185,0,0.28)" />
                <rect x={cx * 52 + 8} y={cy * 58 + 24} width="18" height="4" rx="1" fill="rgba(76,201,240,0.35)" />
                <text x={cx * 52 + 22} y={cy * 58 + 42} textAnchor="middle" className="hud-tech-micro">
                  H100
                </text>
                {i < GPU_TILES.length - 1 && cx < 3 && (
                  <path
                    d={`M${cx * 52 + 44} ${cy * 58 + 24} H${(cx + 1) * 52}`}
                    stroke="url(#hudNvlink)"
                    strokeWidth="1.4"
                  />
                )}
              </g>
            ))}
            <path d="M22 48 V58" stroke="rgba(118,185,0,0.35)" />
            <path d="M74 48 V58" stroke="rgba(118,185,0,0.35)" />
            <path d="M126 48 V58" stroke="rgba(118,185,0,0.35)" />
            <path d="M178 48 V58" stroke="rgba(118,185,0,0.35)" />
          </g>
          <text x="48" y="706" className="hud-tech-micro">
            NVLINK 8X MESH · 900 GB/S
          </text>
        </g>

        <g className="hud-tech-side" opacity="0.58">
          <text x="1108" y="188" className="hud-tech-kicker">
            KUBERNETES FABRIC
          </text>
          {K8S_NODES.slice(1).map((node) => (
            <line
              key={`link-${node.label}`}
              x1={1248}
              y1={248}
              x2={node.x}
              y2={node.y}
              stroke="rgba(123,147,255,0.35)"
              strokeWidth="1.2"
            />
          ))}
          {K8S_NODES.map((node) => (
            <g key={node.label} filter="url(#hudSoftGlow)">
              <polygon
                points={hexPoints(node.x, node.y, node.r)}
                fill="rgba(13,19,34,0.35)"
                stroke={node.label === 'CTRL' ? 'rgba(123,147,255,0.7)' : 'rgba(76,201,240,0.45)'}
                strokeWidth="1.3"
              />
              <text x={node.x} y={node.y + 4} textAnchor="middle" className="hud-tech-micro">
                {node.label}
              </text>
            </g>
          ))}
        </g>

        <g className="hud-tech-side" opacity="0.7">
          <text x="1048" y="742" className="hud-tech-kicker">
            LANDING ZONE
          </text>
          <path
            d="M1062 792 L1102 768 L1142 792 L1102 816 Z"
            fill="rgba(76,201,240,0.08)"
            stroke="url(#hudCloud)"
            strokeWidth="1.3"
          />
          <text x="1102" y="796" textAnchor="middle" className="hud-tech-micro">
            AZURE
          </text>
          <path
            d="M1172 792 L1212 768 L1252 792 L1212 816 Z"
            fill="rgba(123,147,255,0.08)"
            stroke="rgba(123,147,255,0.5)"
            strokeWidth="1.3"
          />
          <text x="1212" y="796" textAnchor="middle" className="hud-tech-micro">
            GCP
          </text>
          <path d="M1142 792 H1172" stroke="rgba(76,201,240,0.4)" />
          <rect x="1280" y="772" width="34" height="18" rx="3" fill="rgba(123,147,255,0.12)" stroke="rgba(167,139,250,0.45)" />
          <rect x="1318" y="772" width="34" height="18" rx="3" fill="rgba(123,147,255,0.08)" stroke="rgba(167,139,250,0.35)" />
          <rect x="1280" y="796" width="34" height="18" rx="3" fill="rgba(123,147,255,0.08)" stroke="rgba(167,139,250,0.35)" />
          <text x="1280" y="834" className="hud-tech-micro">
            TERRAFORM MODULES
          </text>
        </g>

        <g opacity="0.55">
          <path
            id="hudPipeA"
            className="hud-trace"
            d="M80 470 C 260 430, 380 520, 560 490 S 860 430, 1080 500"
          />
          <path
            id="hudPipeB"
            className="hud-trace hud-trace-rev"
            d="M120 620 C 340 670, 520 560, 740 610 S 1080 680, 1320 600"
          />
          <path
            id="hudPipeC"
            className="hud-trace hud-trace-gold"
            d="M90 300 C 280 250, 430 340, 640 290 S 980 230, 1280 310"
          />
          <circle r="3.2" fill="#4CC9F0" className="hud-packet">
            <animateMotion dur="9s" repeatCount="indefinite" path="M80 470 C 260 430, 380 520, 560 490 S 860 430, 1080 500" />
          </circle>
          <circle r="3" fill="#76B900" className="hud-packet">
            <animateMotion dur="11s" repeatCount="indefinite" path="M120 620 C 340 670, 520 560, 740 610 S 1080 680, 1320 600" />
          </circle>
          <circle r="2.8" fill="#E4C36A" className="hud-packet">
            <animateMotion dur="13s" repeatCount="indefinite" path="M90 300 C 280 250, 430 340, 640 290 S 980 230, 1280 310" />
          </circle>
        </g>

        <g className="hud-tech-pipeline" opacity="0.78">
          {PIPELINE.map((step, i) => {
            const x = 430 + i * 118
            return (
              <g key={step}>
                {i < PIPELINE.length - 1 && (
                  <path d={`M${x + 78} 848 H${x + 110}`} stroke="rgba(76,201,240,0.35)" strokeWidth="1.2" />
                )}
                <rect
                  x={x}
                  y="834"
                  width="78"
                  height="28"
                  rx="6"
                  fill="rgba(10,14,23,0.35)"
                  stroke="rgba(76,201,240,0.28)"
                />
                <text x={x + 39} y="852" textAnchor="middle" className="hud-tech-micro">
                  {step}
                </text>
              </g>
            )
          })}
        </g>
      </svg>

      <div className="hud-rail absolute left-[12%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-[#4CC9F0]/25 to-transparent md:block" />
      <div className="hud-rail hud-rail-rev absolute right-[16%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-[#76B900]/22 to-transparent md:block" />
    </div>
  )
}
