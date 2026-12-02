import { motion } from 'framer-motion'
import { certifications } from '../data/portfolio'
import { BrandLogo } from './logos/BrandLogos'

export function Certifications() {
  return (
    <section id="certifications" className="section-shell with-rule">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label mb-3">Credentials</p>
          <h2 className="section-title">Certifications</h2>
          <p className="mt-4 text-ink-secondary max-w-2xl text-[17px] leading-relaxed">
            Validated expertise across cloud architecture, AI, and DevOps — recognized by Microsoft,
            Google, and Anthropic.
          </p>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 16, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.45 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card p-6"
            >
              <motion.div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 border border-black/[0.06] bg-soft dark:border-white/10"
                whileHover={{ rotate: [-2, 2, 0] }}
                transition={{ duration: 0.4 }}
              >
                <BrandLogo name={cert.logo} size={26} />
              </motion.div>
              <h3 className="font-display font-semibold text-ink text-sm leading-snug">{cert.name}</h3>
              <p className="text-xs text-ink-secondary mt-2">{cert.issuer}</p>
              <p className="text-xs text-ink-tertiary mt-1">{cert.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
