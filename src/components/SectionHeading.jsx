import { cn } from '../utils/cn'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}) {
  return (
    <div className={cn('space-y-4', align === 'center' && 'mx-auto text-center')}>
      <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl text-primary sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  )
}
