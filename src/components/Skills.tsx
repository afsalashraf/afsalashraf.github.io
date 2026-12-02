import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolio'

export function Skills() {
  return (
    <section id="skills" className="section-shell with-rule">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label mb-3">Expertise</p>
          <h2 className="section-title">Skills &amp; Technologies</h2>
        </motion.div>

        <div className="mt-12 space-y-5">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-6 md:p-7"
            >
              <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-signal mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.03 * j + i * 0.04, duration: 0.28 }}
                    whileHover={{ y: -2, scale: 1.04 }}
                    className="cursor-default text-sm text-ink-secondary px-3.5 py-1.5 rounded-full bg-white/80 border border-ink/[0.06] dark:bg-white/[0.08] dark:border-white/10"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
