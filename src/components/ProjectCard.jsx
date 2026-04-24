import { FiArrowRight, FiGithub, FiLayers, FiPlayCircle } from 'react-icons/fi'

export function ProjectCard({
  title,
  summary,
  description,
  stack,
  metrics,
  github,
  demo,
  image,
}) {
  return (
    <article className="glass-panel overflow-hidden rounded-[2rem] p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div>
          <p className="chip text-xs uppercase tracking-[0.28em] text-brand">
            Featured Project
          </p>
          <h3 className="mt-6 font-display text-3xl text-primary">{title}</h3>
          <p className="mt-4 text-lg text-secondary">{summary}</p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-line/80 bg-card-strong/80 px-3 py-2 text-sm font-medium text-secondary"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-3xl border border-line/80 bg-card-strong/80 p-4"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-muted">
                  {metric.label}
                </p>
                <p className="mt-3 font-display text-2xl text-primary">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-secondary">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={github}
              className="btn-secondary"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub size={18} />
              GitHub Placeholder
            </a>
            <a
              href={demo}
              className="btn-primary"
              target="_blank"
              rel="noreferrer"
            >
              <FiPlayCircle size={18} />
              Live Demo Placeholder
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <div className="overflow-hidden rounded-[1.75rem] border border-line/70 bg-card-strong/80 p-4">
            <img
              src={image}
              alt="Healthcare platform dashboard concept"
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-[1.25rem] object-cover"
            />
          </div>

          <div className="rounded-[1.75rem] border border-line/70 bg-card-strong/80 p-5">
            <div className="flex items-center gap-3 text-brand">
              <FiLayers size={18} />
              <span className="text-sm font-semibold uppercase tracking-[0.28em]">
                Architecture Snapshot
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {[
                'Controller, Service, and Repository layers kept the codebase clean and maintainable.',
                'JWT-based auth and RBAC strengthened access control for healthcare workflows.',
                'Async programming and SQL tuning improved throughput under concurrent demand.',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-line/70 bg-card px-4 py-3"
                >
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand" />
                  <p className="text-sm leading-6 text-secondary">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand">
              <span>Built to scale securely in regulated environments</span>
              <FiArrowRight size={16} />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
