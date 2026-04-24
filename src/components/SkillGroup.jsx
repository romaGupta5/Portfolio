export function SkillGroup({ title, icon: Icon, items, description }) {
  return (
    <article className="glass-panel rounded-[2rem] p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
            <Icon size={22} />
          </span>
          <h3 className="font-display text-xl text-primary">{title}</h3>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-secondary">{description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-line/80 bg-card-strong/80 px-3 py-2 text-sm font-medium text-secondary"
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  )
}
