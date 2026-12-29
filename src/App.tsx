import { useEffect } from 'react'
import { Navigate, Routes, Route, useLocation, useParams } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { DocumentsIndex } from './pages/DocumentsIndex'
import { DocumentView } from './pages/DocumentView'
import { ThemeToggle } from './components/ThemeToggle'
import { VisitorEye } from './components/VisitorEye'
import { HudCursor } from './components/infra/HudCursor'
import { applyTheme, getPreferredTheme } from './lib/theme'

function DocumentSlugRedirect() {
  const { slug } = useParams<{ slug: string }>()
  return <Navigate to={slug ? `/blog/${slug}` : '/blog'} replace />
}

export default function App() {
  const { pathname } = useLocation()
  const isImmersive = pathname === '/' || pathname.startsWith('/blog')

  useEffect(() => {
    if (!isImmersive) return
    const root = document.documentElement
    root.classList.add('dark')
    root.style.colorScheme = 'dark'
    return () => applyTheme(getPreferredTheme())
  }, [isImmersive])

  return (
    <>
      {!isImmersive && <ThemeToggle />}
      {isImmersive && <HudCursor />}
      <VisitorEye />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/infrastructure/gpu-cluster" element={<Navigate to="/" replace />} />
        <Route path="/infrastructure/cluster-04-telemetry" element={<Navigate to="/" replace />} />
        <Route path="/blog" element={<DocumentsIndex />} />
        <Route path="/blog/:slug" element={<DocumentView />} />
        <Route path="/documents" element={<Navigate to="/blog" replace />} />
        <Route path="/documents/:slug" element={<DocumentSlugRedirect />} />
      </Routes>
    </>
  )
}
