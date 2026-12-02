import { motion } from 'framer-motion'
import { ExternalLink, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data/portfolio'

const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    description: 'Best for roles, consulting, and architecture discussions',
  },
  {
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: profile.linkedin,
    icon: Linkedin,
    external: true,
    description: 'Message me for opportunities or introductions',
  },
  {
    label: 'GitHub',
    value: 'github.com/afsalashraf',
    href: profile.github,
    icon: Github,
    external: true,
    description: 'Open-source work, experiments, and project references',
  },
  {
    label: 'Toptal',
    value: 'Hire via Toptal',
    href: profile.toptal,
    icon: ExternalLink,
    external: true,
    description: 'Top 3% vetted talent — contract and remote engagements',
  },
]

export function Contact() {
  return (
    <section id="contact" className="section-shell with-rule">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          {profile.available && (
            <span className="status-pill mb-4">
              <span className="status-pill-dot" />
              Open to opportunities
            </span>
          )}
          <p className="section-label mb-3">Contact</p>
          <h2 className="section-title">Let&apos;s work together</h2>
          <p className="mt-4 text-ink-secondary text-[17px] leading-relaxed">
            Open to AI platform architecture, cloud engineering leadership, and enterprise
            transformation roles across the UAE and globally — remote or hybrid.
          </p>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          {channels.map((ch, i) => {
            const Icon = ch.icon
            return (
              <motion.a
                key={ch.label}
                href={ch.href}
                target={ch.external ? '_blank' : undefined}
                rel={ch.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-card p-6 group"
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-signal/15 to-signal-mint/20 border border-white/80 dark:border-white/10 flex items-center justify-center text-signal shadow-soft"
                    whileHover={{ rotate: 8, scale: 1.08 }}
                  >
                    <Icon size={18} />
                  </motion.div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-secondary">
                      {ch.label}
                    </p>
                    <p className="font-medium text-ink mt-1 group-hover:text-apple-blue transition-colors">
                      {ch.value}
                    </p>
                    <p className="text-xs text-ink-secondary mt-2 leading-relaxed">{ch.description}</p>
                  </div>
                </div>
              </motion.a>
            )
          })}

          {profile.phones.map((p, i) => (
            <motion.a
              key={p.tel}
              href={`tel:${p.tel}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (channels.length + i) * 0.06 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-card p-6 group"
            >
              <div className="flex items-start gap-4">
                <motion.div
                  className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-signal/15 to-signal-mint/20 border border-white/80 dark:border-white/10 flex items-center justify-center text-signal shadow-soft"
                  whileHover={{ rotate: 8, scale: 1.08 }}
                >
                  <Phone size={18} />
                </motion.div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-secondary">
                    Phone · {p.label}
                  </p>
                  <p className="font-medium text-ink mt-1 group-hover:text-apple-blue transition-colors flex items-center gap-2">
                    <span className="text-lg leading-none" aria-hidden>
                      {p.flag}
                    </span>
                    <span className="tabular-nums">{p.display}</span>
                  </p>
                  <p className="text-xs text-ink-secondary mt-2 leading-relaxed">
                    {p.label === 'UAE'
                      ? 'Abu Dhabi · available for scheduled calls'
                      : 'India · WhatsApp-friendly for quick reach'}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 glass-card p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-ink-muted flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-ink">{profile.location}</p>
              <p className="text-xs text-ink-secondary mt-1">
                {profile.title} · {profile.subtitle}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={profile.toptal}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm !px-5 !py-2.5"
            >
              <ExternalLink size={16} />
              Toptal Profile
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-sm !px-5 !py-2.5"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
