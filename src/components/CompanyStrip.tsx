import { motion } from 'framer-motion'
import { experience } from '../data/portfolio'
import { CompanyLogo, isWideCompanyLogo } from './logos/BrandLogos'

export function CompanyStrip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.6 }}
      className="mt-20"
    >
      <p className="section-label text-center mb-8">Enterprise experience</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {experience.map((job, i) => (
          <motion.a
            key={job.id}
            href="#work"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.06 }}
            className="group glass-card p-4"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex-shrink-0 ${
                  isWideCompanyLogo(job.logo)
                    ? ''
                    : 'rounded-lg overflow-hidden ring-1 ring-black/[0.06]'
                }`}
              >
                <CompanyLogo id={job.logo} size={36} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink truncate">{job.shortName}</p>
                <p className="text-[11px] text-ink-secondary mt-0.5 truncate">
                  {job.period.split('–')[0].trim()}
                </p>
              </div>
            </div>
            <ul className="mt-3 space-y-1">
              {job.impact.map((point) => (
                <li key={point} className="text-[11px] text-ink-secondary leading-snug flex gap-1.5">
                  <span className="text-apple-blue flex-shrink-0">›</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.a>
        ))}
      </div>
    </motion.div>
  )
}
