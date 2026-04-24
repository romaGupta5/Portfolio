export function StatCard({ value, label, caption }) {
  return (
    <div className="glass-panel rounded-3xl p-5">
      <p className="font-display text-2xl font-semibold text-primary sm:text-3xl">
        {value}
      </p>
      <p className="mt-2 text-sm font-medium text-secondary">{label}</p>
      <p className="mt-3 text-sm leading-6 text-muted">{caption}</p>
    </div>
  )
}
