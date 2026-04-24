import { FiArrowRight } from 'react-icons/fi'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { aboutHighlights, focusAreas } from '../utils/constants'

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Reveal className="space-y-6">
            <SectionHeading
              eyebrow="About Me"
              title="Engineering reliable backend foundations with a product mindset."
              description="Roma combines backend depth with frontend fluency, helping teams ship secure features that feel fast, stable, and maintainable."
            />

            <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
              <p className="text-base leading-7 text-secondary sm:text-lg">
                Her day-to-day work spans ASP.NET MVC, Web API, Entity Framework
                Core, SQL Server, Angular, JWT authentication, and service-based
                system design. She has delivered measurable gains in API response
                time, production reliability, and test coverage while staying close
                to business goals.
              </p>
              <p className="mt-5 text-base leading-7 text-secondary sm:text-lg">
                With Azure Fundamentals certification and hands-on microservices
                exposure, she brings a modern cloud-ready perspective to .NET
                applications without losing focus on clarity, maintainability, and
                developer velocity.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {focusAreas.map((item) => (
                  <span key={item} className="chip">
                    <FiArrowRight size={14} className="text-brand" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {aboutHighlights.map((highlight, index) => (
              <Reveal
                key={highlight.title}
                className="glass-panel rounded-[2rem] p-6"
                delay={0.06 * index}
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <highlight.icon size={22} />
                </span>
                <h3 className="mt-6 font-display text-xl text-primary">
                  {highlight.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-secondary">
                  {highlight.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
