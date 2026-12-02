import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { experience } from '../data/portfolio'
import { CompanyLogo, isWideCompanyLogo } from './logos/BrandLogos'

export function WorkShowcase() {
  const [active, setActive] = useState(experience[0].id)
  const current = experience.find((e) => e.id === active)!

  return (
    <section id="work" className="section-shell with-rule">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label mb-3">Experience</p>
          <h2 className="section-title">Career Highlights</h2>
          <p className="mt-4 text-ink-secondary max-w-2xl text-[17px] leading-relaxed">
            From banking AI platforms in Abu Dhabi to Walmart-scale multi-cloud PaaS — enterprise cloud
            and AI engineering at scale.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-2">
          {experience.map((job) => (
            <button
              key={job.id}
              onClick={() => setActive(job.id)}
              className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-sm transition-all border backdrop-blur-md ${
                active === job.id
                  ? 'border-mac-blue/30 bg-white text-ink shadow-glow dark:bg-[#2c2c2e]'
                  : 'border-white/70 text-ink-secondary hover:text-ink hover:border-mac-blue/20 bg-white/55 dark:border-white/10 dark:bg-white/[0.06]'
              }`}
            >
              <span
                className={
                  isWideCompanyLogo(job.logo) ? '' : 'rounded-md overflow-hidden ring-1 ring-black/[0.06]'
                }
              >
                <CompanyLogo id={job.logo} size={isWideCompanyLogo(job.logo) ? 24 : 28} />
              </span>
              <span className="font-medium">{job.shortName}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-8 glass-card p-6 md:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-6">
              <div
                className={`flex-shrink-0 ${
                  isWideCompanyLogo(current.logo) ? '' : 'rounded-xl overflow-hidden ring-1 ring-black/[0.08]'
                }`}
              >
                <CompanyLogo id={current.logo} size={isWideCompanyLogo(current.logo) ? 48 : 56} />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-semibold text-ink">{current.company}</h3>
                <p className="text-ink-secondary mt-1">{current.role}</p>
                <p className="text-xs text-ink-tertiary mt-2">
                  {current.period} · {current.location}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {current.impact.map((point) => (
                    <span
                      key={point}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-soft text-ink-secondary border border-black/[0.04]"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-ink-secondary text-[15px] leading-relaxed mb-6 border-l-2 border-apple-blue/40 pl-4">
              {current.summary}
            </p>

            <ul className="space-y-3">
              {current.highlights.map((h, hi) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * hi, duration: 0.28 }}
                  className="text-sm text-ink-secondary leading-relaxed pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-ink-muted"
                >
                  {h}
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 pt-6 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap gap-2">
              {current.tags.map((tag, ti) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.04 * ti }}
                  whileHover={{ y: -2 }}
                  className="tag-cyan"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export function Experience() {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <section id="experience" className="section-shell with-rule">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label mb-3">Timeline</p>
          <h2 className="section-title">Full Experience</h2>
        </motion.div>

        <div className="mt-10 space-y-3">
          {experience.map((job, i) => {
            const isOpen = expanded === job.id
            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="glass-card overflow-hidden"
              >
                <button
                  className="w-full p-5 text-left flex items-start justify-between gap-4"
                  onClick={() => setExpanded(isOpen ? null : job.id)}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 mt-0.5 ${
                        isWideCompanyLogo(job.logo) ? '' : 'rounded-lg overflow-hidden ring-1 ring-black/[0.06]'
                      }`}
                    >
                      <CompanyLogo id={job.logo} size={isWideCompanyLogo(job.logo) ? 32 : 40} />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-ink text-[15px]">{job.company}</h3>
                      <p className="text-sm text-ink-secondary mt-0.5">{job.role}</p>
                      <p className="text-xs text-ink-tertiary mt-1">
                        {job.period} · {job.location}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`text-ink-muted flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 border-t border-black/[0.06] dark:border-white/[0.08]">
                        <div className="mt-4 flex flex-wrap gap-2 mb-3">
                          {job.impact.map((point) => (
                            <span
                              key={point}
                              className="text-[10px] px-2 py-0.5 rounded-full bg-soft text-ink-secondary border border-black/[0.04]"
                            >
                              {point}
                            </span>
                          ))}
                        </div>
                        <p className="text-sm text-ink-secondary mb-3">{job.summary}</p>
                        <ul className="space-y-2">
                          {job.highlights.map((h) => (
                            <li
                              key={h}
                              className="text-sm text-ink-secondary leading-relaxed pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-ink-muted"
                            >
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
