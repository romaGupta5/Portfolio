export function CertificationCard({ title, issuer, note }) {
  return (
    <article className="glass-panel rounded-[2rem] p-6">
      <span className="chip text-xs uppercase tracking-[0.28em] text-brand">
        {issuer}
      </span>
      <h3 className="mt-5 font-display text-2xl text-primary">{title}</h3>
      <p className="mt-4 text-base leading-7 text-secondary">{note}</p>
    </article>
  )
}
