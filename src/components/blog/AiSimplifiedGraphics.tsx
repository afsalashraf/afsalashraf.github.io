import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

function Panel({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="not-prose my-8 overflow-hidden rounded-2xl border border-black/[0.08] bg-gradient-to-b from-white to-[#f5f8fc] p-4 sm:p-6 shadow-soft dark:border-white/10 dark:from-[#1c1c1e] dark:to-[#121214]">
      <figcaption className="mb-5 text-[14px] text-ink-secondary leading-relaxed max-w-2xl">
        {caption}
      </figcaption>
      {children}
    </figure>
  )
}

function Box({
  title,
  sub,
  tone = 'blue',
  className = '',
}: {
  title: string
  sub?: string
  tone?: 'blue' | 'violet' | 'mint' | 'orange' | 'green' | 'gray'
  className?: string
}) {
  const tones = {
    blue: 'border-mac-blue/30 bg-[#0071e3]/[0.08] text-ink',
    violet: 'border-[#bf5af2]/30 bg-[#bf5af2]/10 text-ink',
    mint: 'border-[#00c7be]/30 bg-[#00c7be]/10 text-ink',
    orange: 'border-[#ff9f0a]/35 bg-[#ff9f0a]/10 text-ink',
    green: 'border-[#34c759]/35 bg-[#34c759]/10 text-ink',
    gray: 'border-black/10 bg-white/80 text-ink dark:border-white/15 dark:bg-white/[0.06]',
  }
  return (
    <div
      className={`rounded-xl border px-3 py-2.5 text-center min-w-[7rem] ${tones[tone]} ${className}`}
    >
      <p className="text-[13px] font-semibold leading-snug">{title}</p>
      {sub && <p className="mt-1 text-[11px] text-ink-secondary leading-snug">{sub}</p>}
    </div>
  )
}

function Arrow({ horizontal = true }: { horizontal?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className="text-mac-blue/70 font-semibold text-sm px-1"
      animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
      transition={{ duration: 1.4, repeat: Infinity }}
      aria-hidden
    >
      {horizontal ? '→' : '↓'}
    </motion.span>
  )
}

function FlowDot() {
  const reduce = useReducedMotion()
  return (
    <div className="relative h-1.5 flex-1 rounded-full bg-black/[0.06] overflow-hidden dark:bg-white/10">
      <motion.span
        className="absolute top-0 h-full w-8 rounded-full bg-gradient-to-r from-transparent via-mac-blue to-transparent"
        animate={reduce ? undefined : { left: ['-20%', '110%'] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

/** ByteByteGo-style: full request → response */
export function RequestResponseGraphic() {
  const reduce = useReducedMotion()
  const stages = [
    { t: '1. Prompt', s: 'You send text', tone: 'gray' as const },
    { t: '2. Tokens', s: 'Cut + tag pieces', tone: 'blue' as const },
    { t: '3. Model', s: 'Weights + layers', tone: 'violet' as const },
    { t: '4. Next token', s: 'Score + pick', tone: 'orange' as const },
    { t: '5. Reply', s: 'Decode to words', tone: 'green' as const },
  ]

  return (
    <Panel caption="The quiet path: your ask → small pieces → model memory → next word → full reply.">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {stages.map((st, i) => (
            <div key={st.t} className="flex items-center gap-2">
              <motion.div
                animate={reduce ? undefined : { y: [0, -3, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
              >
                <Box title={st.t} sub={st.s} tone={st.tone} />
              </motion.div>
              {i < stages.length - 1 && <Arrow />}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 px-2">
          <span className="text-[11px] font-mono text-ink-secondary shrink-0">data flow</span>
          <FlowDot />
        </div>
        <p className="text-center text-[12px] text-ink-secondary">
          Steps 3–4 repeat many times until the answer is complete
        </p>
      </div>
    </Panel>
  )
}

export function LlmPipelineGraphic() {
  return <RequestResponseGraphic />
}

export function TokenFlowGraphic() {
  const reduce = useReducedMotion()
  const tokens = [
    { text: 'Book', id: '11' },
    { text: 'a', id: '24' },
    { text: 'cab', id: '88' },
    { text: 'to', id: '31' },
    { text: 'airport', id: '902' },
  ]

  return (
    <Panel caption="Tokenizer: one sentence becomes tagged tokens.">
      <div className="space-y-4">
        <Box title="Prompt" sub={`"Book a cab to the airport"`} tone="gray" className="w-full !min-w-0" />
        <div className="flex justify-center">
          <Arrow horizontal={false} />
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {tokens.map((t, i) => (
            <motion.div
              key={t.id}
              animate={reduce ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.12, ease: 'easeInOut' }}
            >
              <Box title={t.text} sub={`token #${t.id}`} tone="blue" />
            </motion.div>
          ))}
        </div>
      </div>
    </Panel>
  )
}

/** Learned memory constellation — weights as stars */
export function WeightsGraphic() {
  const reduce = useReducedMotion()
  const stars = [
    { x: 18, y: 28, r: 3.2 },
    { x: 34, y: 18, r: 2.4 },
    { x: 48, y: 36, r: 3.6 },
    { x: 62, y: 16, r: 2.8 },
    { x: 76, y: 30, r: 3.1 },
    { x: 28, y: 52, r: 2.6 },
    { x: 44, y: 58, r: 3.4 },
    { x: 60, y: 48, r: 2.5 },
    { x: 74, y: 56, r: 3.0 },
    { x: 88, y: 42, r: 2.7 },
    { x: 22, y: 72, r: 2.3 },
    { x: 40, y: 78, r: 3.2 },
    { x: 58, y: 74, r: 2.6 },
    { x: 78, y: 78, r: 3.5 },
    { x: 90, y: 64, r: 2.4 },
  ]
  const links = [
    [0, 2],
    [1, 2],
    [2, 4],
    [2, 6],
    [3, 4],
    [5, 6],
    [6, 7],
    [7, 8],
    [4, 9],
    [6, 11],
    [10, 11],
    [11, 12],
    [12, 13],
    [8, 13],
    [9, 14],
  ]

  return (
    <Panel caption="Weights / parameters are tiny remembered settings — like stars in a sky the model learned during practice.">
      <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-4 items-stretch">
        <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-br from-[#0b1b33] via-[#132a4a] to-[#1a1430] p-3 min-h-[220px] dark:border-white/10">
          <p className="absolute left-3 top-3 z-10 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
            Learned memory
          </p>
          <svg viewBox="0 0 100 100" className="h-full w-full min-h-[200px]" aria-hidden>
            <defs>
              <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#64d2ff" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#64d2ff" stopOpacity="0" />
              </radialGradient>
            </defs>
            {links.map(([a, b], i) => (
              <motion.line
                key={`l-${i}`}
                x1={stars[a].x}
                y1={stars[a].y}
                x2={stars[b].x}
                y2={stars[b].y}
                stroke="rgba(100,210,255,0.28)"
                strokeWidth="0.4"
                initial={reduce ? false : { opacity: 0.15 }}
                animate={reduce ? undefined : { opacity: [0.15, 0.45, 0.15] }}
                transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.08 }}
              />
            ))}
            {stars.map((s, i) => (
              <g key={`s-${i}`}>
                <circle cx={s.x} cy={s.y} r={s.r * 2.2} fill="url(#starGlow)" opacity="0.35" />
                <motion.circle
                  cx={s.x}
                  cy={s.y}
                  r={s.r}
                  fill={i % 3 === 0 ? '#bf5af2' : i % 3 === 1 ? '#64d2ff' : '#ffffff'}
                  animate={reduce ? undefined : { opacity: [0.55, 1, 0.55], r: [s.r, s.r * 1.15, s.r] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.09, ease: 'easeInOut' }}
                />
              </g>
            ))}
          </svg>
          <p className="absolute bottom-3 left-3 right-3 text-center text-[12px] text-white/70">
            Each glow = one weight · billions of them in a big model
          </p>
        </div>

        <div className="grid gap-2 content-center">
          <Box title="Weights" sub="Saved memory settings" tone="violet" className="!min-w-0" />
          <Box title="Live numbers" sub="Signal from your question" tone="blue" className="!min-w-0" />
          <Box title="Chat sticky notes" sub="Short memory for this chat" tone="mint" className="!min-w-0" />
        </div>
      </div>
    </Panel>
  )
}

/** Stamp / filter picture — how weights reshape live numbers */
export function ParamsInsideGraphic() {
  const reduce = useReducedMotion()

  return (
    <Panel caption="Inside: your live numbers pass through saved memory patterns and become clearer new numbers.">
      <div className="space-y-5">
        <div className="rounded-2xl border border-black/10 bg-white/80 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-4 text-center">
            One pass through memory
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4">
            <motion.div
              className="w-full max-w-[12rem] rounded-2xl border border-mac-blue/25 bg-mac-blue/[0.08] p-4 text-center"
              animate={reduce ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="mx-auto mb-3 grid grid-cols-3 gap-1 w-14">
                {Array.from({ length: 9 }).map((_, i) => (
                  <motion.span
                    key={i}
                    className="h-3 w-3 rounded-sm bg-mac-blue/35"
                    animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
                    transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.05 }}
                  />
                ))}
              </div>
              <p className="text-[14px] font-semibold text-ink">Live numbers</p>
              <p className="mt-1 text-[12px] text-ink-secondary leading-snug">From your text right now</p>
            </motion.div>

            <Arrow />

            <motion.div
              className="w-full max-w-[14rem] rounded-2xl border border-[#bf5af2]/30 bg-gradient-to-b from-[#bf5af2]/15 to-mac-blue/10 p-4 text-center"
              animate={
                reduce
                  ? undefined
                  : {
                      boxShadow: [
                        '0 0 0 0 rgba(191,90,242,0)',
                        '0 0 0 8px rgba(191,90,242,0.10)',
                        '0 0 0 0 rgba(191,90,242,0)',
                      ],
                    }
              }
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              <svg viewBox="0 0 80 48" className="mx-auto mb-2 h-12 w-24" aria-hidden>
                <rect x="8" y="8" width="64" height="32" rx="8" fill="none" stroke="#bf5af2" strokeOpacity="0.55" strokeWidth="1.5" />
                <circle cx="28" cy="24" r="4" fill="#64d2ff" />
                <circle cx="40" cy="18" r="3" fill="#bf5af2" />
                <circle cx="52" cy="26" r="3.5" fill="#ffffff" fillOpacity="0.85" />
                <path d="M28 24 L40 18 L52 26" stroke="#64d2ff" strokeOpacity="0.5" strokeWidth="1" fill="none" />
              </svg>
              <p className="text-[14px] font-semibold text-ink">Saved memory pattern</p>
              <p className="mt-1 text-[12px] text-ink-secondary">Weights stay fixed while you chat</p>
            </motion.div>

            <Arrow />

            <motion.div
              className="w-full max-w-[12rem] rounded-2xl border border-[#34c759]/30 bg-[#34c759]/10 p-4 text-center"
              animate={reduce ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
            >
              <div className="mx-auto mb-3 grid grid-cols-3 gap-1 w-14">
                {Array.from({ length: 9 }).map((_, i) => (
                  <motion.span
                    key={i}
                    className="h-3 w-3 rounded-sm bg-[#34c759]/55"
                    animate={reduce ? undefined : { opacity: [0.45, 1, 0.45] }}
                    transition={{ duration: 1.6, repeat: Infinity, delay: 0.4 + i * 0.05 }}
                  />
                ))}
              </div>
              <p className="text-[14px] font-semibold text-ink">New numbers</p>
              <p className="mt-1 text-[12px] text-ink-secondary leading-snug">Clearer signal for next step</p>
            </motion.div>
          </div>

          <p className="mt-4 text-center text-[13px] text-ink-secondary">
            live numbers + saved memory → new numbers
          </p>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white/80 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-4 text-center">
            One floor (layer) has two rooms
          </p>
          <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
            <motion.div
              className="rounded-2xl border border-mac-blue/25 bg-mac-blue/[0.07] p-4"
              animate={reduce ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <p className="text-[14px] font-semibold text-ink">Room 1 · Attention</p>
              <p className="mt-2 text-[13px] text-ink-secondary leading-relaxed">
                “Which words should I listen to?”
              </p>
              <p className="mt-3 text-[12px] text-mac-blue font-medium">Uses its own memory settings</p>
            </motion.div>
            <motion.div
              className="rounded-2xl border border-[#bf5af2]/25 bg-[#bf5af2]/10 p-4"
              animate={reduce ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
            >
              <p className="text-[14px] font-semibold text-ink">Room 2 · Feed-forward</p>
              <p className="mt-2 text-[13px] text-ink-secondary leading-relaxed">
                “Update my notes for this word.”
              </p>
              <p className="mt-3 text-[12px] text-[#bf5af2] font-medium">Uses more memory settings</p>
            </motion.div>
          </div>
          <div className="mt-4 flex flex-col items-center gap-1">
            <Box title="Enter floor" sub="live numbers in" tone="gray" className="!min-w-0" />
            <Arrow horizontal={false} />
            <p className="text-[12px] text-ink-secondary">Room 1 → Room 2</p>
            <Arrow horizontal={false} />
            <Box title="Leave floor" sub="new numbers out" tone="green" className="!min-w-0" />
          </div>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white/80 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-4 text-center">
            The whole model is a tall building
          </p>
          <div className="mx-auto max-w-sm space-y-2">
            {[
              { t: 'Top · Pick next word', s: 'turn final numbers into a word choice', tone: 'green' as const },
              { t: 'Upper floors', s: 'bigger meaning', tone: 'violet' as const },
              { t: 'Middle floors', s: 'more memory passes', tone: 'violet' as const },
              { t: 'Lower floors', s: 'simple patterns', tone: 'blue' as const },
              { t: 'Ground · Start', s: 'your text pieces enter here', tone: 'gray' as const },
            ].map((row, i) => (
              <motion.div
                key={row.t}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, ease }}
              >
                <Box title={row.t} sub={row.s} tone={row.tone} className="w-full !min-w-0" />
              </motion.div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-[11px] text-ink-secondary shrink-0">signal goes up</span>
            <FlowDot />
          </div>
        </div>
      </div>
    </Panel>
  )
}

export function AttentionGraphic() {
  const reduce = useReducedMotion()
  const items = [
    { w: 'shop', hot: true },
    { w: 'open', hot: true },
    { w: 'on', hot: false },
    { w: 'Sunday', hot: true },
  ]

  return (
    <Panel caption="Attention: spotlight on tokens that matter for the next word.">
      <div className="flex flex-col items-center gap-4">
        <Box title="Prompt" sub={`"Is the shop open on Sunday?"`} tone="gray" className="!min-w-0" />
        <Arrow horizontal={false} />
        <div className="flex flex-wrap justify-center gap-2">
          {items.map((item, i) => (
            <motion.div
              key={item.w}
              animate={reduce ? undefined : { scale: item.hot ? [1, 1.06, 1] : 1 }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
            >
              <div
                className="rounded-xl border px-3.5 py-2.5 text-sm font-semibold"
                style={{
                  backgroundColor: item.hot ? 'rgba(0,113,227,0.22)' : 'rgba(0,0,0,0.03)',
                  borderColor: item.hot ? 'rgba(0,113,227,0.45)' : 'rgba(0,0,0,0.08)',
                  opacity: item.hot ? 1 : 0.55,
                }}
              >
                {item.w}
                <p className="mt-1 text-[10px] font-mono font-normal text-ink-secondary">
                  {item.hot ? 'high' : 'low'}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Panel>
  )
}

export function BuildAnatomyGraphic() {
  const reduce = useReducedMotion()
  const rows = [
    { title: 'Tokenizer', sub: 'text → token IDs', tone: 'gray' as const },
    { title: 'Embedding + position', sub: 'IDs → vectors', tone: 'blue' as const },
    { title: 'Transformer layers × N', sub: 'attention + FFN + weights', tone: 'violet' as const },
    { title: 'LM head + Softmax', sub: 'vectors → next-token chances', tone: 'green' as const },
  ]

  return (
    <Panel caption="Model anatomy: from tokens to next-token chances.">
      <div className="mx-auto max-w-md space-y-2">
        {rows.map((r, i) => (
          <div key={r.title} className="flex flex-col items-center gap-1">
            <motion.div
              className="w-full"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, ease }}
            >
              <Box title={r.title} sub={r.sub} tone={r.tone} className="w-full !min-w-0" />
            </motion.div>
            {i < rows.length - 1 && <Arrow horizontal={false} />}
          </div>
        ))}
      </div>
    </Panel>
  )
}

/** Autoregressive generate loop */
export function GenerateLoopGraphic() {
  const reduce = useReducedMotion()
  const words = ['The', 'capital', 'is', 'Paris', '.']

  return (
    <Panel caption="Response generation: score → pick token → append → repeat.">
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Box title="Context so far" sub="prompt + words so far" tone="gray" />
          <Arrow />
          <Box title="Model + weights" sub="forward pass" tone="violet" />
          <Arrow />
          <Box title="Logits" sub="score each token" tone="orange" />
          <Arrow />
          <Box title="Softmax + pick" sub="choose next token" tone="green" />
        </div>

        <div className="rounded-xl border border-black/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.05]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-3">
            Building: Capital of France?
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {words.map((w, i) => (
              <div key={w + i} className="flex items-center gap-2">
                <motion.span
                  className="rounded-lg border border-mac-blue/25 bg-mac-blue/10 px-2.5 py-1.5 text-sm font-semibold text-ink"
                  animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.35 }}
                >
                  {w}
                </motion.span>
                {i < words.length - 1 && <span className="text-ink-secondary text-xs">then</span>}
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-[11px] font-mono text-ink-secondary shrink-0">loop</span>
            <FlowDot />
          </div>
        </div>
      </div>
    </Panel>
  )
}

export function TrainInferGraphic() {
  const reduce = useReducedMotion()

  return (
    <Panel caption="Training sets weights. Inference uses fixed weights to answer.">
      <div className="grid sm:grid-cols-2 gap-3">
        <motion.div
          animate={reduce ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="h-full rounded-xl border border-[#bf5af2]/30 bg-[#bf5af2]/10 p-4">
            <p className="text-[12px] font-semibold text-[#bf5af2]">Training</p>
            <p className="mt-2 text-sm font-semibold text-ink">Weights move</p>
            <p className="mt-2 text-[13px] text-ink-secondary leading-relaxed">
              Practice on examples. Shape memory. Save a model file.
            </p>
          </div>
        </motion.div>
        <motion.div
          animate={reduce ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        >
          <div className="h-full rounded-xl border border-mac-blue/30 bg-mac-blue/10 p-4">
            <p className="text-[12px] font-semibold text-mac-blue">Inference</p>
            <p className="mt-2 text-sm font-semibold text-ink">Weights fixed</p>
            <p className="mt-2 text-[13px] text-ink-secondary leading-relaxed">
              Run forward passes. Emit tokens. This is chat time.
            </p>
          </div>
        </motion.div>
      </div>
    </Panel>
  )
}

export function GradientNudgeGraphic() {
  const reduce = useReducedMotion()
  const steps = [
    { t: 'Predict', s: 'guess next token' },
    { t: 'Loss', s: 'measure error' },
    { t: 'Learn', s: 'which memory to adjust' },
    { t: 'Update', s: 'shape the weights a little' },
  ]

  return (
    <Panel caption="Training loop: predict → measure error → update memory → repeat.">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {steps.map((s, i) => (
          <div key={s.t} className="flex items-center gap-2">
            <motion.div
              animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            >
              <Box title={`${i + 1}. ${s.t}`} sub={s.s} tone={i === 3 ? 'green' : 'violet'} />
            </motion.div>
            {i < steps.length - 1 && <Arrow />}
          </div>
        ))}
      </div>
    </Panel>
  )
}

export function AiStackGraphic() {
  const reduce = useReducedMotion()
  const layers = [
    { name: 'Chat UI', detail: 'what users see', tone: 'green' as const },
    { name: 'Docs · tools · safety', detail: 'truth + guardrails', tone: 'mint' as const },
    { name: 'Serving runtime', detail: 'runs many requests', tone: 'blue' as const },
    { name: 'Model weights', detail: 'parameters file', tone: 'violet' as const },
    { name: 'GPU computers', detail: 'hardware', tone: 'orange' as const },
  ]

  return (
    <Panel caption="Product stack around the LLM.">
      <div className="mx-auto max-w-lg space-y-2">
        {layers.map((layer, i) => (
          <motion.div
            key={layer.name}
            initial={reduce ? false : { opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, ease }}
          >
            <Box title={layer.name} sub={layer.detail} tone={layer.tone} className="w-full !min-w-0" />
          </motion.div>
        ))}
      </div>
    </Panel>
  )
}

export function ContextDeskGraphic() {
  const reduce = useReducedMotion()
  const pages = [
    { t: 'System notes', s: 'how to behave', tone: 'gray' as const },
    { t: 'Earlier chat', s: 'past turns', tone: 'blue' as const },
    { t: 'Your ask', s: 'new question', tone: 'violet' as const },
    { t: 'Reply space', s: 'room to write', tone: 'green' as const },
  ]

  return (
    <Panel caption="Context window = desk size. Only what fits on the desk can be used for this answer.">
      <div className="rounded-2xl border border-dashed border-black/15 bg-gradient-to-b from-[#f7f1e8] to-[#efe6d8] p-4 dark:from-white/[0.06] dark:to-white/[0.03] dark:border-white/15">
        <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary">
          The desk
        </p>
        <div className="grid sm:grid-cols-2 gap-2 max-w-lg mx-auto">
          {pages.map((p, i) => (
            <motion.div
              key={p.t}
              animate={reduce ? undefined : { y: [0, -2, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
            >
              <Box title={p.t} sub={p.s} tone={p.tone} className="w-full !min-w-0" />
            </motion.div>
          ))}
        </div>
        <p className="mt-4 text-center text-[12px] text-ink-secondary">
          Desk full → older pages may fall off
        </p>
      </div>
    </Panel>
  )
}

export function TemperatureGraphic() {
  const reduce = useReducedMotion()

  return (
    <Panel caption="Safer picks vs more creative picks when choosing the next word.">
      <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
        <motion.div
          className="rounded-2xl border border-mac-blue/25 bg-mac-blue/[0.08] p-4"
          animate={reduce ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <p className="text-[13px] font-semibold text-mac-blue">Safer / colder</p>
          <p className="mt-2 text-[14px] font-semibold text-ink">More predictable</p>
          <p className="mt-2 text-[13px] text-ink-secondary leading-relaxed">
            Good for facts, policies, and careful answers.
          </p>
        </motion.div>
        <motion.div
          className="rounded-2xl border border-[#ff9f0a]/30 bg-[#ff9f0a]/10 p-4"
          animate={reduce ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
        >
          <p className="text-[13px] font-semibold text-[#c77800]">Warmer / creative</p>
          <p className="mt-2 text-[14px] font-semibold text-ink">More surprise</p>
          <p className="mt-2 text-[13px] text-ink-secondary leading-relaxed">
            Good for brainstorming and first drafts.
          </p>
        </motion.div>
      </div>
    </Panel>
  )
}

export function MixupsGraphic() {
  const reduce = useReducedMotion()
  const rows = [
    { myth: 'Live web search', truth: 'Pattern + desk contents' },
    { myth: 'Perfect fact cabinet', truth: 'Remembered patterns' },
    { myth: 'Infinite chat memory', truth: 'Limited desk size' },
  ]

  return (
    <Panel caption="Three easy mix-ups, cleared up.">
      <div className="space-y-2 max-w-xl mx-auto">
        {rows.map((r, i) => (
          <motion.div
            key={r.myth}
            className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl border border-black/10 bg-white/80 px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.05]"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, ease }}
          >
            <p className="text-[12px] text-ink-secondary line-through decoration-black/20">{r.myth}</p>
            <span className="text-mac-blue text-sm">→</span>
            <p className="text-[13px] font-semibold text-ink">{r.truth}</p>
          </motion.div>
        ))}
      </div>
    </Panel>
  )
}

export const aiSimplifiedGraphics: Record<string, () => JSX.Element> = {
  'request-response': RequestResponseGraphic,
  'llm-pipeline': LlmPipelineGraphic,
  'token-flow': TokenFlowGraphic,
  attention: AttentionGraphic,
  'train-infer': TrainInferGraphic,
  'ai-stack': AiStackGraphic,
  weights: WeightsGraphic,
  'params-inside': ParamsInsideGraphic,
  'gradient-nudge': GradientNudgeGraphic,
  'build-anatomy': BuildAnatomyGraphic,
  'generate-loop': GenerateLoopGraphic,
  'context-desk': ContextDeskGraphic,
  temperature: TemperatureGraphic,
  mixups: MixupsGraphic,
}
