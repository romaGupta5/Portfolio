import { AnimatePresence, m } from 'framer-motion'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navigationItems } from '../utils/constants'
import { cn } from '../utils/cn'
import { ThemeToggle } from './ThemeToggle'

export function Navbar({ activeSection, theme, onThemeToggle }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <nav className="glass-panel flex items-center justify-between rounded-full px-4 py-3 sm:px-6">
          <a href="#home" className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-page">
              RG
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block text-sm font-semibold text-primary">
                Roma Gupta
              </span>
              <span className="block text-xs text-secondary">
                Full Stack .NET Developer
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-2 md:flex">
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition duration-300',
                  activeSection === item.id
                    ? 'bg-brand-soft text-brand'
                    : 'text-secondary hover:text-primary',
                )}
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle theme={theme} onToggle={onThemeToggle} />
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle theme={theme} onToggle={onThemeToggle} />
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card-strong/90 text-primary"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isMenuOpen ? (
            <m.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel mt-3 overflow-hidden rounded-3xl p-3 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navigationItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      'rounded-2xl px-4 py-3 text-sm font-medium transition duration-300',
                      activeSection === item.id
                        ? 'bg-brand-soft text-brand'
                        : 'text-secondary hover:bg-card-strong hover:text-primary',
                    )}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  )
}
