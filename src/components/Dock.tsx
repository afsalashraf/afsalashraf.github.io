import { motion } from 'framer-motion'
import { experience } from '../data/portfolio'
import { CompanyDockMark } from './logos/DockMarks'

const TILE = 52

/**
 * macOS Dock — official brand icons with spring lift on hover.
 */
export function Dock({ id = 'experience-strip' }: { id?: string }) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="mt-9 flex justify-center px-3"
    >
      <div className="relative">
        <div className="pointer-events-none absolute -inset-x-10 bottom-1 h-12 bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.18),transparent_70%)] blur-xl" />

        <div className="mac-dock relative flex items-end gap-2.5 sm:gap-3 px-3.5 sm:px-4 pt-3.5 pb-3">
          <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/25" />

          {experience.map((job, i) => (
            <motion.a
              key={job.id}
              href="#work"
              title={job.company}
              className="group relative flex flex-col items-center"
              whileHover={{ y: -10, scale: 1.12 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            >
              <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1d1d1f]/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100">
                {job.shortName}
                <span className="absolute left-1/2 top-full -mt-px -translate-x-1/2 border-4 border-transparent border-t-[#1d1d1f]/90" />
              </span>

              <span
                className="relative flex items-center justify-center overflow-hidden rounded-[12px] bg-white shadow-[0_6px_16px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.45)] ring-1 ring-black/10 dark:shadow-[0_8px_22px_rgba(0,0,0,0.5)] dark:ring-white/10"
                style={{ width: TILE, height: TILE }}
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[40%] bg-gradient-to-b from-white/30 to-transparent" />
                <CompanyDockMark id={job.logo} size={TILE} className="relative z-0" />
              </span>

              <span
                className="mt-1.5 block overflow-hidden opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent)] dark:opacity-12"
                style={{ width: TILE, height: 10 }}
                aria-hidden
              >
                <span className="block origin-top scale-y-[-1]" style={{ width: TILE, height: TILE }}>
                  <CompanyDockMark id={job.logo} size={TILE} />
                </span>
              </span>

              <span
                className={`mt-0.5 h-1 w-1 rounded-full bg-ink/45 dark:bg-white/55 transition-opacity ${
                  i === 0 ? 'opacity-70' : 'opacity-0 group-hover:opacity-40'
                }`}
              />
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
