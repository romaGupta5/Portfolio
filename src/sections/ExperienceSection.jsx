import { FiCheckCircle, FiTrendingUp } from 'react-icons/fi'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { experience } from '../utils/constants'

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <Container>
        <Reveal className="space-y-10">
          <SectionHeading
            eyebrow="Experience"
            title="Impact delivered in a live engineering environment."
            description="Current work focuses on performance, reliability, and secure service delivery for enterprise-grade applications."
          />

          <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
            <article className="glass-panel rounded-[2rem] p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-brand">
                    {experience.company}
                  </p>
                  <h3 className="mt-3 font-display text-3xl text-primary">
                    {experience.role}
                  </h3>
                  <p className="mt-3 text-base text-secondary">
                    {experience.duration}
                  </p>
                </div>
                <span className="chip">Full-time</span>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {experience.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[1.5rem] border border-line/80 bg-card-strong/80 p-5"
                  >
                    <p className="text-sm uppercase tracking-[0.24em] text-muted">
                      {metric.label}
                    </p>
                    <p className="mt-3 font-display text-3xl text-primary">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-secondary">
                      {metric.caption}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <aside className="glass-panel rounded-[2rem] p-6 sm:p-8">
              <div className="flex items-center gap-3 text-brand">
                <FiTrendingUp size={18} />
                <p className="text-sm font-semibold uppercase tracking-[0.28em]">
                  Key Achievements
                </p>
              </div>

              <div className="mt-6 space-y-4">
                {experience.achievements.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-[1.5rem] border border-line/70 bg-card-strong/75 px-4 py-4"
                  >
                    <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <FiCheckCircle size={16} />
                    </span>
                    <p className="text-sm leading-6 text-secondary">{item}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
