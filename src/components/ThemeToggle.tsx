import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { applyTheme, getPreferredTheme, toggleTheme, type Theme } from '../lib/theme'

/**
 * Floating Mac-style appearance control — mirrors VisitorEye, bottom-left.
 */
export function ThemeToggle() {
  const [theme, setThemeState] = useState<Theme>('light')

  useEffect(() => {
    const initial = getPreferredTheme()
    applyTheme(initial)
    setThemeState(initial)
  }, [])

  const dark = theme === 'dark'

  return (
    <div className="fixed bottom-5 left-5 z-[60]">
      <motion.button
        type="button"
        onClick={() => setThemeState((t) => toggleTheme(t))}
        whileTap={{ scale: 0.94 }}
        className="group flex items-center gap-2 rounded-2xl border border-white/60 bg-white/45 backdrop-blur-[28px] pl-3 pr-3.5 py-2.5 text-ink shadow-dock hover:border-mac-blue/30 transition-colors dark:border-white/12 dark:bg-white/[0.08] dark:hover:border-mac-blue/40"
        aria-label={dark ? 'Switch to light appearance' : 'Switch to dark appearance'}
        title={dark ? 'Light Mode' : 'Dark Mode'}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={dark ? 'sun' : 'moon'}
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.28 }}
            className="inline-flex"
          >
            {dark ? (
              <Sun size={16} className="text-signal-amber" />
            ) : (
              <Moon size={16} className="text-apple-blue" />
            )}
          </motion.span>
        </AnimatePresence>
        <span className="text-xs text-ink-secondary group-hover:text-ink tabular-nums">
          {dark ? 'Light' : 'Dark'}
        </span>
      </motion.button>
    </div>
  )
}
