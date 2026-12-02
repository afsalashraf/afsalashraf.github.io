import { BrandLogo } from './logos/BrandLogos'

const extras = [
  { logo: 'azure', label: 'Azure' },
  { logo: 'google', label: 'GCP' },
  { logo: 'kubernetes', label: 'Kubernetes' },
  { logo: 'nvidia', label: 'NVIDIA' },
  { logo: 'openai', label: 'OpenAI' },
  { logo: 'terraform', label: 'Terraform' },
] as const

/** Static Mac menu-bar extras — tech logos, no scroll / no status text */
export function NavTechTicker() {
  return (
    <div className="hidden lg:flex items-center gap-2.5" aria-label="Tech stack">
      {extras.map((item) => (
        <span
          key={item.logo}
          title={item.label}
          className="inline-flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity duration-150"
        >
          <BrandLogo name={item.logo} size={14} />
        </span>
      ))}
    </div>
  )
}
