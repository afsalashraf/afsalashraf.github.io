import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { ClusterScene } from '../components/infra/ClusterScene'
import { ClusterHudOverlay } from '../components/infra/ClusterHudOverlay'
import { SkillCore, SkillCoreMobile } from '../components/infra/SkillCore'
import { LiveTelemetryCard } from '../components/infra/LiveTelemetryCard'
import { NodeDepthGraphic } from '../components/infra/NodeDepthGraphic'
import { HudBackground, HudHeader } from '../components/infra/HudChrome'
import { CountUp } from '../components/CountUp'
import { CompanyLogo, isWideCompanyLogo, NvidiaLogo } from '../components/logos/BrandLogos'
import {
  about,
  certifications,
  cloudPlatformNotes,
  education,
  experience,
  nvidiaFactory,
  nvidiaStack,
  profile,
  skillGroups,
  splitHero,
  stats,
} from '../data/portfolio'

const reveal = {
  hidden: { opacity: 0, y: 36, filter: 'blur(14px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}
const stagger = (gap = 0.08) => ({ hidden: {}, show: { transition: { staggerChildren: gap } } })

export function HomePage() {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [tick, setTick] = useState(0)
  const [activeJob, setActiveJob] = useState(experience[0].id)
  const [spot, setSpot] = useState({ x: 50, y: 40 })
  const [gpu, setGpu] = useState(89.4)
  const [fabric, setFabric] = useState(4.8)
  const [latency, setLatency] = useState(12.4)
  const job = experience.find((e) => e.id === activeJob) ?? experience[0]
  const location = useLocation()

  useEffect(() => {
    const go = () => {
      const hash = window.location.hash || location.hash
      if (!hash) return
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    }
    go()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [location.hash, reducedMotion])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const id = window.setInterval(() => {
      setTick((n) => n + 0.16)
      setGpu((v) => Math.min(96, Math.max(84, v + (Math.random() - 0.48) * 0.55)))
      setFabric((v) => Math.min(5.6, Math.max(4.2, v + (Math.random() - 0.5) * 0.1)))
      setLatency((v) => Math.min(16, Math.max(10.5, v + (Math.random() - 0.5) * 0.22)))
    }, 180)
    return () => window.clearInterval(id)
  }, [reducedMotion])

  const year = useMemo(() => new Date().getFullYear(), [])
  const nameLetters = profile.name.split('')
  const jumpTo = (id: string) => (event: { preventDefault: () => void }) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#d7f7ff]">
      <HudBackground />

      <HudHeader />

      <main className="relative z-10">
        <section className="relative min-h-[calc(100svh-57px)] overflow-hidden">
          <div className="absolute inset-0">
            <ClusterScene filter="all" reducedMotion={reducedMotion} />
            <ClusterHudOverlay reducedMotion={reducedMotion} quiet />
          </div>
          <SkillCore reducedMotion={reducedMotion} />
          <div className="relative z-10 mx-auto flex min-h-[calc(100svh-57px)] max-w-[1400px] flex-col justify-between px-4 py-6 sm:px-6">
            <div className="max-w-xl rounded-2xl bg-[#0A0E17]/55 p-3 backdrop-blur-sm">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[11px] tracking-[0.22em] text-cyan-100/70"
              >
                00 // PORTFOLIO OVERVIEW
              </motion.p>
              <h1 className="mt-3 flex flex-wrap font-display text-[clamp(2.4rem,7vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-white">
                {nameLetters.map((ch, i) => (
                  <motion.span
                    key={`${ch}-${i}`}
                    initial={reducedMotion ? false : { opacity: 0, y: 28, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ delay: 0.04 * i, duration: 0.45 }}
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </motion.span>
                ))}
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-4 max-w-md text-sm leading-relaxed text-cyan-100/65"
              >
                {profile.title}. {profile.tagline}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="mt-6 flex flex-wrap gap-3"
              >
                <a href="#nodes" onClick={jumpTo('nodes')} className="hud-pulse rounded-md border border-[#00FF66]/40 bg-[#00FF66]/10 px-4 py-2 text-[11px] tracking-[0.16em] text-[#00FF66]" data-cursor="VIEW">
                  OPEN NODES
                </a>
                <a
                  href="#nvidia"
                  onClick={jumpTo('nvidia')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#76b900]/40 bg-[#76b900]/10 px-4 py-2 text-[11px] tracking-[0.16em] text-[#b6f26a]"
                  data-cursor="VIEW"
                >
                  VIEW AI FACTORY <ArrowUpRight size={14} />
                </a>
                <a href={profile.resume} className="rounded-md border border-cyan-300/25 px-4 py-2 text-[11px] tracking-[0.16em] text-cyan-100" data-cursor="VIEW">
                  RESUME
                </a>
              </motion.div>
            </div>

            <SkillCoreMobile />

            <div className="grid gap-3 md:grid-cols-2">
              <LiveTelemetryCard tick={tick} gpu={gpu} fabric={fabric} latency={latency} />
              <motion.aside
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col justify-between rounded-2xl border border-cyan-300/15 bg-[#0D1322]/80 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl"
              >
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-cyan-100/70">CURRENT NODE</p>
                  <p className="mt-3 font-display text-2xl text-white">{profile.location}</p>
                  <p className="mt-2 text-sm text-cyan-100/60">{profile.subtitle}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {['AZURE AI', 'NVIDIA FACTORY', 'FOUNDRY'].map((chip) => (
                      <span key={chip} className="rounded-full border border-cyan-200/15 px-2.5 py-1 text-[10px] tracking-[0.14em] text-cyan-100/70">
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-4 hud-float text-[11px] tracking-[0.16em] text-[#00FF66]">SCROLL THE AI FACTORY STACK</p>
              </motion.aside>
            </div>
          </div>
        </section>

        <section id="architecture" className="relative scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger()}>
              <motion.p variants={reveal} className="text-[11px] tracking-[0.22em] text-cyan-100/60">
                01 // ARCHITECTURE
              </motion.p>
              <motion.h2 variants={reveal} className="mt-3 font-display text-4xl text-white sm:text-5xl">
                From landing zone to inference.
              </motion.h2>
            </motion.div>
            <motion.div
              className="mt-8 grid gap-4 md:grid-cols-2"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              variants={stagger(0.12)}
            >
              {[splitHero.left, splitHero.right].map((lane) => (
                <motion.article
                  key={lane.label}
                  variants={reveal}
                  whileHover={reducedMotion ? undefined : { y: -8, scale: 1.015 }}
                  className="rounded-2xl border border-cyan-300/15 bg-[#0D1322]/75 p-6 backdrop-blur-xl"
                  data-cursor="VIEW"
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#00F0FF]">{lane.label}</p>
                  <p className="mt-3 text-sm leading-relaxed text-cyan-100/70">{lane.description}</p>
                </motion.article>
              ))}
            </motion.div>
            <motion.div
              className="mt-4 grid gap-4 md:grid-cols-3"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger(0.1)}
            >
              {about.map((para) => (
                <motion.p
                  key={para}
                  variants={reveal}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  className="rounded-2xl border border-cyan-300/15 bg-[#0D1322]/75 p-5 text-sm leading-relaxed text-cyan-100/70 backdrop-blur-xl"
                >
                  {para}
                </motion.p>
              ))}
            </motion.div>
            <motion.div
              className="mt-4 grid gap-4 lg:grid-cols-3"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger(0.1)}
            >
              {cloudPlatformNotes.map((item) => (
                <motion.article
                  key={item.id}
                  variants={reveal}
                  whileHover={reducedMotion ? undefined : { y: -6 }}
                  className="rounded-2xl border border-cyan-300/15 bg-[#0D1322]/80 p-5 backdrop-blur-xl"
                  data-cursor="VIEW"
                >
                  <p className="text-[10px] tracking-[0.2em] text-[#00FF66]">{item.kicker}</p>
                  <h3 className="mt-2 font-display text-xl text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cyan-100/65">{item.note}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="telemetry" className="relative scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger()}>
              <motion.p variants={reveal} className="text-[11px] tracking-[0.22em] text-cyan-100/60">
                02 // TELEMETRY
              </motion.p>
              <motion.h2 variants={reveal} className="mt-3 font-display text-4xl text-white sm:text-5xl">
                Numbers that shipped.
              </motion.h2>
            </motion.div>
            <motion.div
              className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.18 }}
              variants={stagger(0.08)}
            >
              {stats.map((s, i) => (
                <motion.article
                  key={s.label}
                  variants={reveal}
                  whileHover={reducedMotion ? undefined : { y: -6 }}
                  className="rounded-2xl border border-cyan-300/15 bg-[#0D1322]/75 p-5 backdrop-blur-xl"
                  data-cursor="VIEW"
                >
                  <p className="font-display text-4xl text-[#00F0FF]">
                    <CountUp value={s.value} />
                  </p>
                  <p className="mt-2 text-sm text-cyan-100/60">{s.label}</p>
                  <div className="mt-4 h-1 overflow-hidden rounded-full bg-cyan-100/10">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#4CC9F0] via-[#76B900] to-[#E4C36A]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${62 + ((i * 7) % 30)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.1 * i }}
                    />
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="nodes" className="relative scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger()}>
              <motion.p variants={reveal} className="text-[11px] tracking-[0.22em] text-cyan-100/60">
                03 // NODES
              </motion.p>
              <motion.h2 variants={reveal} className="mt-3 font-display text-4xl text-white sm:text-5xl">
                Career cluster.
              </motion.h2>
            </motion.div>
            <div className="mt-8 flex flex-wrap gap-2">
              {experience.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveJob(item.id)}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[10px] tracking-[0.16em] ${
                    activeJob === item.id
                      ? 'border-[#00FF66]/60 bg-[#00FF66]/15 text-[#00FF66]'
                      : 'border-cyan-200/20 bg-[#0D1322]/70 text-cyan-100/70'
                  }`}
                  data-cursor="VIEW"
                >
                  <span className={isWideCompanyLogo(item.logo) ? '' : 'overflow-hidden rounded-sm'}>
                    <CompanyLogo id={item.logo} size={isWideCompanyLogo(item.logo) ? 18 : 20} />
                  </span>
                  [ {item.shortName.toUpperCase()} ]
                </motion.button>
              ))}
            </div>
            <div className="relative mt-8 pl-5">
              <div className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-[#4CC9F0]/70 via-[#76B900]/45 to-[#FF8A4C]/50" />
              <div className="mb-6 flex flex-wrap gap-3">
                {experience.map((item) => (
                  <button
                    key={`dot-${item.id}`}
                    type="button"
                    onClick={() => setActiveJob(item.id)}
                    className="relative flex items-center gap-2 text-[10px] tracking-[0.14em] text-cyan-100/55"
                    data-cursor="VIEW"
                  >
                    <span
                      className={`hud-pulse h-3 w-3 rounded-full border ${
                        activeJob === item.id ? 'border-[#4CC9F0] bg-[#4CC9F0]' : 'border-cyan-300/40 bg-[#0A0E17]'
                      }`}
                    />
                    {item.shortName}
                  </button>
                ))}
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-2 rounded-2xl border border-cyan-300/15 bg-[#0D1322]/80 p-6 backdrop-blur-xl"
              >
                <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
                  <NodeDepthGraphic accent={job.color} label={job.shortName} />
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className={isWideCompanyLogo(job.logo) ? '' : 'overflow-hidden rounded-lg'}>
                      <CompanyLogo id={job.logo} size={isWideCompanyLogo(job.logo) ? 42 : 48} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] tracking-[0.18em] text-[#00F0FF]">
                        {job.period} · {job.location}
                      </p>
                      <h3 className="mt-2 font-display text-3xl text-white">{job.company}</h3>
                      <p className="mt-1 text-cyan-100/70">{job.role}</p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-cyan-100/65">{job.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.impact.map((point) => (
                    <span key={point} className="rounded-full border border-cyan-200/15 px-3 py-1 text-[11px] text-cyan-100/70">
                      {point}
                    </span>
                  ))}
                </div>
                <ul className="mt-6 space-y-2">
                  {job.highlights.map((h, hi) => (
                    <motion.li
                      key={h}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * hi }}
                      className="relative pl-4 text-sm leading-relaxed text-cyan-100/65 before:absolute before:left-0 before:text-[#00F0FF] before:content-['›']"
                    >
                      {h}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tags.map((tag, ti) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.03 * ti }}
                      className="rounded-full border border-[#00FF66]/20 bg-[#00FF66]/10 px-3 py-1 text-[11px] text-[#00FF66]"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </section>

        <section id="pipelines" className="relative scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger()}>
              <motion.p variants={reveal} className="text-[11px] tracking-[0.22em] text-cyan-100/60">
                04 // PIPELINES
              </motion.p>
              <motion.h2 variants={reveal} className="mt-3 font-display text-4xl text-white sm:text-5xl">
                Stack in motion.
              </motion.h2>
            </motion.div>
            <motion.div
              className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.16 }}
              variants={stagger(0.08)}
            >
              {skillGroups.map((g) => (
                <motion.article
                  key={g.title}
                  variants={reveal}
                  whileHover={reducedMotion ? undefined : { y: -6, rotateX: 2 }}
                  className="rounded-2xl border bg-[#0D1322]/78 p-5 backdrop-blur-xl"
                  style={{
                    borderColor: `${g.accent}40`,
                    boxShadow: `inset 0 1px 0 ${g.accent}66, 0 16px 36px rgba(0,0,0,0.22)`,
                  }}
                  data-cursor="VIEW"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: g.accent, boxShadow: `0 0 12px ${g.accent}` }}
                    />
                    <h3 className="font-display text-xl" style={{ color: g.accent }}>
                      {g.title}
                    </h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {g.skills.map((skill, si) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: si * 0.04 }}
                        whileHover={reducedMotion ? undefined : { y: -3, scale: 1.04 }}
                        className="rounded-full border px-3 py-1 text-xs"
                        style={{
                          borderColor: `${g.accent}33`,
                          background: `${g.accent}14`,
                          color: '#e8f7ff',
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </motion.div>
            <div id="nvidia" className="mt-14 scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex items-center gap-3">
                  <NvidiaLogo size={28} />
                  <div>
                    <p className="text-[11px] tracking-[0.22em] text-[#b6f26a]">NVIDIA AI FACTORY</p>
                    <h3 className="font-display text-3xl text-white">From factory floor to inference.</h3>
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cyan-100/65">
                Accelerated systems, AI networking, and the NVIDIA software stack that turn a GPU cluster into a production AI factory.
              </p>
              <p className="mt-8 text-[10px] tracking-[0.2em] text-[#b6f26a]/80">FACTORY FABRIC</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {nvidiaFactory.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#76b900]/25 bg-[#0D1322]/80 p-4 backdrop-blur-xl transition duration-300 hover:-translate-y-1"
                    data-cursor="VIEW"
                  >
                    <p className="font-display text-lg text-[#b6f26a]">{item.name}</p>
                    <p className="mt-2 text-xs leading-relaxed text-cyan-100/65">{item.note}</p>
                  </article>
                ))}
              </div>
              <p className="mt-8 text-[10px] tracking-[0.2em] text-[#b6f26a]/80">SOFTWARE RUNTIME</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {nvidiaStack.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#76b900]/25 bg-[#0D1322]/80 p-4 backdrop-blur-xl transition duration-300 hover:-translate-y-1"
                    data-cursor="VIEW"
                  >
                    <p className="font-display text-lg text-[#b6f26a]">{item.name}</p>
                    <p className="mt-2 text-xs leading-relaxed text-cyan-100/65">{item.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="certs" className="relative scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-cyan-100/60">05 // CREDENTIALS</p>
              <h2 className="mt-3 font-display text-4xl text-white">Certified lanes.</h2>
              <div className="mt-6 space-y-3">
                {certifications.map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={reducedMotion ? undefined : { x: 6 }}
                    className="flex items-center justify-between rounded-2xl border border-cyan-300/15 bg-[#0D1322]/75 px-4 py-3"
                  >
                    <div>
                      <p className="text-white">{c.name}</p>
                      <p className="text-xs text-cyan-100/55">{c.issuer}</p>
                    </div>
                    <span className="text-[11px] tracking-[0.16em] text-[#7B93FF]">{c.year}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#E4C36A]/80">06 // EDUCATION</p>
              <h2 className="mt-3 font-display text-4xl text-white">Foundations.</h2>
              <div className="mt-6 space-y-3">
                {education.map((e, i) => (
                  <motion.div
                    key={e.degree}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-2xl border border-[#E4C36A]/28 bg-[linear-gradient(135deg,rgba(212,165,116,0.12),rgba(13,19,34,0.82))] px-4 py-4"
                  >
                    <p className="text-[#F6E7C8]">{e.degree}</p>
                    <p className="mt-1 text-sm text-[#D4A574]">{e.school}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="relative scroll-mt-24 overflow-hidden px-4 py-24 sm:px-6"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            setSpot({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
          }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(0,240,255,0.16), transparent 42%)`,
            }}
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <p className="text-[11px] tracking-[0.22em] text-cyan-100/60">07 // UPLINK</p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-4 font-display text-4xl text-white sm:text-5xl"
            >
              Get in touch
            </motion.h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cyan-100/65">
              Open to AI platform architecture, cloud leadership, and enterprise transformation conversations.
            </p>
            <motion.a
              href={`mailto:${profile.email}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#4CC9F0]/35 bg-[#4CC9F0]/10 px-4 py-2.5 text-sm text-[#d7f7ff]"
              data-cursor="VIEW"
            >
              <Mail size={16} />
              {profile.email}
            </motion.a>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm text-cyan-100/60">
              {profile.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} data-cursor="VIEW">
                  {p.flag} {p.display}
                </a>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-center gap-4">
              <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-cyan-200/20 p-3" data-cursor="VIEW" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-cyan-200/20 p-3" data-cursor="VIEW" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <Link to="/blog" className="rounded-md border border-[#00FF66]/40 px-4 py-2 text-[11px] tracking-[0.16em] text-[#00FF66]" data-cursor="VIEW">
                OPEN LABS
              </Link>
            </div>
            <p className="mt-14 text-xs text-cyan-100/35">
              © {year} {profile.name} · afsalashraf.com
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
