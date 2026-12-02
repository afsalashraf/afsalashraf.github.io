import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, FileText } from 'lucide-react'
import { AuroraBackground } from '../components/AuroraBackground'
import { BlogCardMark, BlogOrbitGraphic } from '../components/BlogGraphics'
import { Footer } from '../components/Footer'
import { MacWindow } from '../components/MacWindow'
import { ScrollProgress, Navbar } from '../components/Navbar'
import { SiteAtmosphere } from '../components/SiteAtmosphere'
import { documents } from '../data/documents'
import { profile } from '../data/portfolio'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

export function DocumentsIndex() {
  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <SiteAtmosphere />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10 pt-20 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            <MacWindow title="Blog — Library.app" glow="multi" className="mb-6 overflow-hidden">
              <div className="relative min-h-[200px] sm:min-h-[240px] p-8 sm:p-11">
                <BlogOrbitGraphic />
                <div className="relative max-w-xl">
                  <p className="section-label mb-3">Writing</p>
                  <h1 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.03em] text-ink">
                    Blog
                  </h1>
                  <p className="mt-4 text-ink-secondary text-[16px] md:text-[17px] leading-relaxed">
                    Architecture references and platform playbooks — from {profile.name}.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="hud-chip">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34c759]" />
                      {documents.length} posts
                    </span>
                    <span className="hud-chip">AI · Cloud · Platforms</span>
                  </div>
                </div>
              </div>
            </MacWindow>
          </motion.div>

          <div className="space-y-3">
            {documents.map((doc, i) => (
              <motion.article
                key={doc.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.05 }}
              >
                <MacWindow title={`${doc.type}.md`} glow={i % 2 === 0 ? 'blue' : 'mint'}>
                  <Link to={`/blog/${doc.slug}`} className="group block p-5 sm:p-6 md:p-7">
                    <div className="flex gap-4 sm:gap-5 items-start">
                      <BlogCardMark seed={i} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-ink-secondary mb-2">
                          <span className="inline-flex items-center gap-1.5 text-mac-blue">
                            <FileText size={11} />
                            {doc.type}
                          </span>
                          <span className="text-ink-muted">·</span>
                          <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>
                        </div>
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em] group-hover:text-mac-blue transition-colors leading-snug">
                          {doc.title}
                        </h2>
                        <p className="mt-2 text-ink-secondary text-[14px] sm:text-[15px] leading-relaxed line-clamp-2">
                          {doc.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {doc.tags.slice(0, 4).map((tag) => (
                              <span key={tag} className="tag-violet">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1 text-[13px] font-medium text-mac-blue">
                            Read
                            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </MacWindow>
              </motion.article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
