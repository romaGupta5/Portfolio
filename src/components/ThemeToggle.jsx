import { FiMoon, FiSun } from 'react-icons/fi'

export function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  const Icon = isDark ? FiSun : FiMoon

  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card-strong/90 text-primary transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
    >
      <Icon size={18} />
    </button>
  )
}
