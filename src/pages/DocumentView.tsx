import { useEffect, useRef, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, FileText, X, ZoomIn } from 'lucide-react'
import { marked } from 'marked'
import { BlogComments } from '../components/BlogComments'
import { DocGraphic, splitMarkdownWithGraphics } from '../components/blog/DocGraphic'
import { HudBackground, HudHeader } from '../components/infra/HudChrome'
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

  function renderMarkdownChunk(md: string, stripTitle: boolean) {
    let raw = marked.parse(md) as string
    if (stripTitle) raw = raw.replace(/^\s*<h1[\s\S]*?<\/h1>\s*/i, '')
    return withHeadingIds(raw).replace(
      /<img /g,
      '<img loading="eager" decoding="async" class="doc-zoomable" ',
    )
  }

  return (
    <div className="hud-blog relative min-h-screen overflow-x-clip text-[#d7f7ff]">
      <HudBackground />
      <HudHeader />
      <main className="relative z-10 px-4 py-10 sm:px-6 sm:py-14">
        <article className="mx-auto max-w-6xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] text-cyan-100/60 hover:text-cyan-200"
            data-cursor="VIEW"
          >
            <ArrowLeft size={14} />
            ALL POSTS
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-2xl border border-[#4CC9F0]/25 bg-[#0D1322]/80 p-6 backdrop-blur-xl sm:p-8"
          >
            <div className="flex flex-wrap gap-1.5">
              {doc.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#4CC9F0]/25 bg-[#4CC9F0]/10 px-2.5 py-1 text-[11px] text-[#9be7ff]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-cyan-100/55">
              <FileText size={12} />
              {doc.type} · {doc.audience}
            </p>
            <h1 className="mt-3 font-display text-3xl text-white sm:text-4xl lg:text-[2.75rem] leading-[1.15]">
              {doc.title}
            </h1>
            <p className="mt-3 text-[12px] tracking-[0.12em] text-cyan-100/55">Updated {formatDate(doc.updated)}</p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-cyan-100/45">
              <ZoomIn size={12} />
              Click any diagram to enlarge
            </p>
          </motion.div>

          <div className="mt-6 rounded-2xl border border-cyan-300/15 bg-[#0D1322]/78 p-5 backdrop-blur-xl sm:p-8">
            <motion.div
              ref={proseRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.08 }}
              className="hud-prose doc-prose-wide"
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
          </div>

          <div className="mt-6 rounded-2xl border border-cyan-300/15 bg-[#0D1322]/78 p-5 backdrop-blur-xl sm:p-8">
            <BlogComments slug={doc.slug} />
          </div>

          <div className="mt-6 rounded-2xl border border-cyan-300/15 bg-[#0D1322]/78 p-5 backdrop-blur-xl sm:p-6">
            <p className="text-[11px] tracking-[0.18em] text-cyan-100/55">MORE WRITING</p>
            <div className="mt-4 space-y-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/blog/${r.slug}`}
                  className="block rounded-2xl border border-cyan-300/15 bg-[#0A0E17]/55 p-4 transition-colors hover:border-[#4CC9F0]/35"
                  data-cursor="VIEW"
                >
                  <h3 className="font-display text-[15px] text-white">{r.title}</h3>
                  <p className="mt-1 text-[12px] text-cyan-100/55">
                    {r.type} · {r.tags.slice(0, 3).join(' · ')}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-8"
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
              className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 md:top-6 md:right-6"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <motion.img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[88vh] max-w-[min(96vw,1400px)] rounded-xl border border-white/10 object-contain shadow-2xl"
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
