import { useEffect, useRef, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, FileText, X, ZoomIn } from 'lucide-react'
import { marked } from 'marked'
import { AuroraBackground } from '../components/AuroraBackground'
import { SiteAtmosphere } from '../components/SiteAtmosphere'
import { BlogComments } from '../components/BlogComments'
import { BlogCardMark, BlogOrbitGraphic } from '../components/BlogGraphics'
import { DocGraphic, splitMarkdownWithGraphics } from '../components/blog/DocGraphic'
import { Footer } from '../components/Footer'
import { MacWindow } from '../components/MacWindow'
import { ScrollProgress, Navbar } from '../components/Navbar'
import { getDocumentBySlug, documents } from '../data/documents'

marked.setOptions({ gfm: true, breaks: false })

function githubSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N} -]/gu, '')
    .replace(/ /g, '-')
    .replace(/^-+|-+$/g, '')
}

function withHeadingIds(html: string) {
  const seen = new Map<string, number>()
  return html.replace(/<(h[2-4])>([\s\S]*?)<\/\1>/gi, (_m, tag: string, inner: string) => {
    const plain = inner.replace(/<[^>]+>/g, '').trim()
    let id = githubSlug(plain)
    const n = seen.get(id) ?? 0
    seen.set(id, n + 1)
    if (n > 0) id = `${id}-${n}`
    return `<${tag} id="${id}">${inner}</${tag}>`
  })
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}

export function DocumentView() {
  const { slug } = useParams<{ slug: string }>()
  const doc = slug ? getDocumentBySlug(slug) : undefined
  const proseRef = useRef<HTMLDivElement>(null)
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox])

  useEffect(() => {
    const root = proseRef.current
    if (!root) return

    const onClick = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.tagName !== 'IMG') return
      const img = target as HTMLImageElement
      setLightbox({ src: img.currentSrc || img.src, alt: img.alt || 'Diagram' })
    }

    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [doc?.slug])

  if (!doc) return <Navigate to="/blog" replace />

  const contentParts = splitMarkdownWithGraphics(doc.markdown)
  const related = documents.filter((d) => d.slug !== doc.slug).slice(0, 2)
  const docIndex = Math.max(
    0,
    documents.findIndex((d) => d.slug === doc.slug),
  )

  function renderMarkdownChunk(md: string, stripTitle: boolean) {
    let raw = marked.parse(md) as string
    if (stripTitle) raw = raw.replace(/^\s*<h1[\s\S]*?<\/h1>\s*/i, '')
    return withHeadingIds(raw).replace(
      /<img /g,
      '<img loading="eager" decoding="async" class="doc-zoomable" ',
    )
  }

  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <SiteAtmosphere />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10 pt-20 pb-24">
        <article className="max-w-6xl mx-auto px-4 sm:px-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-[13px] text-ink-secondary hover:text-mac-blue transition-colors mb-5"
          >
            <ArrowLeft size={14} />
            All posts
          </Link>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <MacWindow title={`${doc.slug}.md — Preview`} glow="multi" className="mb-6">
              <div className="relative overflow-hidden p-7 sm:p-10 min-h-[200px]">
                <BlogOrbitGraphic />
                <div className="relative max-w-3xl">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {doc.tags.map((tag) => (
                      <span key={tag} className="tag-cyan">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-secondary mb-3">
                    <FileText size={12} />
                    {doc.type} · {doc.audience}
                  </p>
                  <h1 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-ink tracking-[-0.03em] leading-[1.15]">
                    {doc.title}
                  </h1>
                  <p className="mt-3 text-[13px] font-mono text-ink-secondary">
                    Updated {formatDate(doc.updated)}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-ink-tertiary">
                    <ZoomIn size={12} />
                    Click any diagram to enlarge
                  </p>
                </div>
              </div>
            </MacWindow>
          </motion.div>

          <MacWindow title="Content" glow="blue" className="mb-8">
            <motion.div
              ref={proseRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.08 }}
              className="doc-prose doc-prose-wide p-6 sm:p-8 md:p-10"
            >
              {contentParts.map((part, i) =>
                part.type === 'graphic' ? (
                  <DocGraphic key={`g-${part.value}-${i}`} id={part.value} />
                ) : (
                  <div
                    key={`md-${i}`}
                    dangerouslySetInnerHTML={{
                      __html: renderMarkdownChunk(part.value, i === 0),
                    }}
                  />
                ),
              )}
            </motion.div>
          </MacWindow>

          <div className="mb-8">
            <MacWindow title="Comments" glow="mint">
              <div className="p-5 sm:p-6 md:p-8">
                <BlogComments slug={doc.slug} />
              </div>
            </MacWindow>
          </div>

          <MacWindow title="More writing" glow="mint">
            <div className="p-5 sm:p-6 space-y-3">
              {related.map((r, i) => (
                <Link
                  key={r.slug}
                  to={`/blog/${r.slug}`}
                  className="flex gap-3.5 items-start rounded-2xl border border-black/[0.04] bg-white/50 p-3.5 hover:border-mac-blue/20 hover:bg-white transition-colors group dark:border-white/[0.06] dark:bg-white/[0.04] dark:hover:bg-white/[0.08]"
                >
                  <BlogCardMark seed={docIndex + i + 1} />
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] font-semibold text-ink group-hover:text-mac-blue transition-colors leading-snug">
                      {r.title}
                    </h3>
                    <p className="mt-1 text-[12px] text-ink-secondary">
                      {r.type} · {r.tags.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </MacWindow>
        </article>
      </main>
      <Footer />

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Expanded diagram"
          >
            <button
              type="button"
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <motion.img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-[min(96vw,1400px)] max-h-[88vh] w-auto h-auto object-contain rounded-xl border border-white/10 shadow-2xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
