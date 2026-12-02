import { experience } from '../data/portfolio'
import { CompanyLogo, isWideCompanyLogo } from './logos/BrandLogos'

/** Infinite company logo ribbon under the hero dock */
export function LogoMarquee() {
  const items = [...experience, ...experience]

  return (
    <div className="relative z-10 mt-2 mb-2 overflow-hidden py-3" aria-hidden>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-canvas/80 to-transparent dark:from-black/70" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-canvas/80 to-transparent dark:from-black/70" />

      <div className="flex w-max animate-marquee gap-8 pr-8">
        {items.map((job, i) => (
          <div
            key={`${job.id}-${i}`}
            className="flex items-center gap-2.5 rounded-full border border-white/50 bg-white/40 px-3.5 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06]"
          >
            <span
              className={
                isWideCompanyLogo(job.logo) ? '' : 'overflow-hidden rounded-md ring-1 ring-black/[0.06]'
              }
            >
              <CompanyLogo id={job.logo} size={isWideCompanyLogo(job.logo) ? 18 : 22} />
            </span>
            <span className="text-[12px] font-medium text-ink/70 whitespace-nowrap">{job.shortName}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
