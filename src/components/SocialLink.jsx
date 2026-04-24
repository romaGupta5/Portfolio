import { FiArrowUpRight } from 'react-icons/fi'

export function SocialLink({ href, icon: Icon, label }) {
  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className="inline-flex items-center gap-3 rounded-full border border-line bg-card/70 px-4 py-2.5 text-sm font-medium text-secondary transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-brand">
        <Icon size={16} />
      </span>
      <span>{label}</span>
      <FiArrowUpRight size={15} />
    </a>
  )
}
