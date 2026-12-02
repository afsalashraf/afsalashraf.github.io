import { motion } from 'framer-motion'
import { about } from '../data/portfolio'
import { MacWindow } from './MacWindow'

export function About() {
  return (
    <section id="about" className="section-shell with-rule">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <MacWindow title="About — Notes.app" glow="multi">
            <div className="relative p-8 md:p-11 overflow-hidden">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(100,210,255,0.35),transparent_70%)]" />
              <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(191,90,242,0.2),transparent_70%)]" />
              <div className="relative">
                <p className="section-label mb-3">About</p>
                <h2 className="section-title">Who I am</h2>
                <div className="mt-8 space-y-5 max-w-3xl">
                  {about.map((paragraph, i) => (
                    <p key={i} className="text-ink-secondary text-[16px] md:text-[17px] leading-[1.7]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </MacWindow>
        </motion.div>
      </div>
    </section>
  )
}
