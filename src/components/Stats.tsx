import { motion } from 'framer-motion'
import { Brain, Calendar, Car, Rocket, Star, TrendingUp } from 'lucide-react'
import { stats } from '../data/portfolio'
import { CountUp } from './CountUp'
import { MacWindow } from './MacWindow'

const iconMap: Record<string, typeof Calendar> = {
  calendar: Calendar,
  brain: Brain,
  rocket: Rocket,
  car: Car,
  star: Star,
  trending: TrendingUp,
}

export function Stats() {
  return (
    <section id="stats" className="section-shell !py-10 with-rule">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <MacWindow title="System Metrics.widget" glow="blue">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-y lg:divide-y-0 divide-black/[0.06] dark:divide-white/[0.06]">
            {stats.map((stat, i) => {
              const Icon = iconMap[stat.icon] || Calendar
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  whileHover={{ y: -2 }}
                  className="px-4 py-6 text-center bg-white/30 dark:bg-white/[0.03]"
                >
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 3.2 + i * 0.25, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
                  >
                    <Icon size={15} className="text-mac-blue mx-auto mb-2.5" strokeWidth={1.75} />
                  </motion.div>
                  <div className="font-display text-2xl md:text-[1.75rem] font-bold tracking-[-0.03em] text-ink">
                    <CountUp value={stat.value} />
                  </div>
                  <p className="mt-1 text-[11px] text-ink-secondary leading-tight">{stat.label}</p>
                </motion.div>
              )
            })}
          </div>
        </MacWindow>
      </div>
    </section>
  )
}
