import { motion } from 'framer-motion'
import { ArrowDown, Cpu, Github, Linkedin, Mail, Zap } from 'lucide-react'
import { profile, splitHero } from '../data/portfolio'
import { Dock } from './Dock'
import { HeroGraphic } from './HeroGraphic'
import { MacWindow } from './MacWindow'
import { PlatformTerminal } from './PlatformTerminal'
import { ToptalBadge } from './ToptalBadge'

const ease = [0.22, 1, 0.36, 1] as const

const fade = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.06 + i * 0.07, duration: 0.7, ease },
  }),
}

export function Hero() {
  return (
    <section className="relative pt-16 pb-10">
      <div className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-center px-4 sm:px-6 overflow-hidden">
        <HeroGraphic className="opacity-80" />

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <motion.div custom={0} initial="hidden" animate="visible" variants={fade}>
            <MacWindow title="Afsal — AI Platform Architect.app" glow="multi" className="shadow-window">
              <div className="grid lg:grid-cols-[1.15fr_0.85fr] min-h-[min(560px,70vh)]">
                {/* Main panel */}
                <div className="relative p-7 sm:p-10 lg:p-12 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-black/[0.06] dark:border-white/[0.08]">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-[#0071e3]/05 pointer-events-none dark:from-white/[0.04]" />
                  <div className="relative">
                    <div className="flex flex-wrap gap-2 mb-5">
                      <span className="hud-chip">
                        <span className="status-pill-dot !bg-[#34c759]" />
                        LIVE · ADCB
                      </span>
                      <span className="hud-chip">
                        <Cpu size={10} /> AZURE · GCP
                      </span>
                      <span className="hud-chip">
                        <Zap size={10} /> AGENTIC AI
                      </span>
                      <span className="hud-chip !border-[#76b900]/30 !text-[#76b900]">
                        NVIDIA AI
                      </span>
                    </div>

                    <p className="font-display text-[clamp(2.4rem,6vw,4.25rem)] font-bold tracking-[-0.04em] leading-[1.02] text-ink">
                      Afsal{' '}
                      <span className="gradient-text animate-shimmer">Ashraf</span>
                    </p>

                    <h1 className="mt-4 font-display text-[clamp(1.15rem,2.6vw,1.85rem)] font-semibold tracking-[-0.025em] text-ink leading-snug max-w-xl">
                      Enterprise{' '}
                      <span className="text-gradient-cyan">cloud</span>
                      {' & '}
                      <span className="text-gradient-violet">production AI</span>
                      {' '}platforms.
                    </h1>

                    <p className="mt-4 text-[15px] sm:text-[16px] text-ink-secondary leading-relaxed max-w-lg">
                      {profile.tagline}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-2.5">
                      <a href={profile.linkedin} target="_blank" rel="noopener" className="btn-primary">
                        <Linkedin size={15} />
                        LinkedIn
                      </a>
                      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                        <Github size={15} />
                        GitHub
                      </a>
                      <a href={`mailto:${profile.email}`} className="btn-ghost">
                        <Mail size={15} />
                        Email
                      </a>
                    </div>
                  </div>
                </div>

                <PlatformTerminal />
              </div>
            </MacWindow>
          </motion.div>

          <Dock />
        </div>

        <motion.a
          href="#stats"
          className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-ink/40 hover:text-ink/70 transition-colors"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          aria-label="Scroll to content"
        >
          <ArrowDown size={18} strokeWidth={1.75} />
        </motion.a>
      </div>

      {/* Dual focus windows with Toptal centered */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-20 pt-10">
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-6 items-stretch">
          {(
            [
              {
                title: splitHero.left.label,
                label: 'Platform.app',
                description: splitHero.left.description,
                tags: ['Azure', 'Kubernetes', 'Terraform', 'GKE', 'DevSecOps'],
                tagClass: 'tag-cyan' as const,
                glow: 'blue' as const,
                section: 'Platform',
              },
              {
                title: splitHero.right.label,
                label: 'Intelligence.app',
                description: splitHero.right.description,
                tags: ['Agentic AI', 'RAG', 'Microsoft Foundry', 'NVIDIA AI', 'MLOps'],
                tagClass: 'tag-violet' as const,
                glow: 'mint' as const,
                section: 'Intelligence',
              },
            ] as const
          ).map((block, i) => (
            <motion.div
              key={block.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={i === 1 ? 'lg:order-3' : 'lg:order-1'}
            >
              <MacWindow title={block.label} glow={block.glow} className="h-full">
                <div className="p-6 sm:p-7">
                  <p className="section-label mb-2">{block.section}</p>
                  <h2 className="font-display text-xl font-bold text-ink tracking-[-0.02em] mb-2">
                    {block.title}
                  </h2>
                  <p className="text-ink-secondary text-[14px] leading-relaxed">{block.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {block.tags.map((t) => (
                      <span key={t} className={block.tagClass}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </MacWindow>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center items-center lg:order-2 py-2 lg:py-0"
          >
            <ToptalBadge />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
