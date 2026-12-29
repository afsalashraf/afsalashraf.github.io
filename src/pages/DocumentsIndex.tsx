import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, FileText } from 'lucide-react'
import { HudBackground, HudHeader } from '../components/infra/HudChrome'
import { documents } from '../data/documents'
import { profile } from '../data/portfolio'

const ACCENTS = ['#4CC9F0', '#A8E05A', '#7B93FF', '#FF8A4C', '#2DD4BF', '#E4C36A', '#76B900']

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

export function DocumentsIndex() {
  return (
    <div className="hud-blog relative min-h-screen overflow-x-clip text-[#d7f7ff]">
      <HudBackground />
      <HudHeader />
      <main className="relative z-10 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-[11px] tracking-[0.22em] text-cyan-100/60">LABS // WRITING</p>
            <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">Blog</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cyan-100/65">
              Architecture references and platform playbooks — from {profile.name}.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#4CC9F0]/30 bg-[#4CC9F0]/10 px-3 py-1 text-[11px] tracking-[0.14em] text-[#9be7ff]">
                {documents.length} POSTS
              </span>
              <span className="rounded-full border border-[#76B900]/30 bg-[#76B900]/10 px-3 py-1 text-[11px] tracking-[0.14em] text-[#b6f26a]">
                AI · CLOUD · PLATFORMS
              </span>
            </div>
          </motion.div>

          <div className="mt-10 grid gap-4">
            {documents.map((doc, i) => {
              const accent = ACCENTS[i % ACCENTS.length]
              return (
                <motion.article
                  key={doc.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  <Link
                    to={`/blog/${doc.slug}`}
                    className="group block rounded-2xl border bg-[#0D1322]/78 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 sm:p-6"
                    style={{
                      borderColor: `${accent}40`,
                      boxShadow: `inset 0 1px 0 ${accent}55, 0 16px 36px rgba(0,0,0,0.22)`,
                    }}
                    data-cursor="VIEW"
                  >
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] tracking-[0.14em] text-cyan-100/55">
                      <span className="inline-flex items-center gap-1.5" style={{ color: accent }}>
                        <FileText size={12} />
                        {doc.type}
                      </span>
                      <span>·</span>
                      <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>
                    </div>
                    <h2 className="mt-3 font-display text-2xl text-white transition-colors group-hover:text-[#9be7ff]">
                      {doc.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-cyan-100/65">{doc.summary}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {doc.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border px-2.5 py-1 text-[11px]"
                            style={{ borderColor: `${accent}33`, background: `${accent}14`, color: '#e8f7ff' }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] tracking-[0.16em]" style={{ color: accent }}>
                        READ
                        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
