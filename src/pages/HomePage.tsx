import { AuroraBackground } from '../components/AuroraBackground'
import { SiteAtmosphere } from '../components/SiteAtmosphere'
import { FloatingNodes } from '../components/FloatingNodes'
import { ScrollProgress, Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { LogoMarquee } from '../components/LogoMarquee'
import { Stats } from '../components/Stats'
import { About } from '../components/About'
import { WorkShowcase, Experience } from '../components/WorkShowcase'
import { Skills } from '../components/Skills'
import { Certifications } from '../components/Certifications'
import { Education } from '../components/Education'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { VisitorEye } from '../components/VisitorEye'

export function HomePage() {
  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <FloatingNodes />
      <SiteAtmosphere />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <LogoMarquee />
        <Stats />
        <About />
        <WorkShowcase />
        <Experience />
        <Skills />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
      <VisitorEye />
    </div>
  )
}
