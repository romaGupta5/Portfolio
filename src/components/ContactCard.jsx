export function ContactCard({ icon: Icon, label, value, href }) {
  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className="glass-panel flex items-center gap-4 rounded-[1.75rem] p-5 transition duration-300 hover:-translate-y-1 hover:border-brand"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
        <Icon size={20} />
      </span>
      <span>
        <span className="block text-sm uppercase tracking-[0.22em] text-muted">
          {label}
        </span>
        <span className="mt-2 block text-base font-medium text-primary">
          {value}
        </span>
      </span>
    </a>
  )
}
