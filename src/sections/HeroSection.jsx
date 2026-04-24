import { m } from 'framer-motion'
import {
  FiArrowRight,
  FiCheckCircle,
  FiDownload,
  FiMapPin,
} from 'react-icons/fi'
import profileArt from '../assets/profile-art.svg'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SocialLink } from '../components/SocialLink'
import { StatCard } from '../components/StatCard'
import { heroCards, heroStats, socialLinks } from '../utils/constants'
import { fadeUp, stagger } from '../utils/motion'

export function HeroSection() {
  return (
    <section id="home" className="section-shell pt-14 sm:pt-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal className="space-y-8">
            <div className="chip">
              <FiMapPin size={16} className="text-brand" />
              Hyderabad, India
              <span className="h-1.5 w-1.5 rounded-full bg-line" />
              AZ-900 Certified
            </div>

            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.34em] text-brand">
                Full Stack .NET Developer
              </p>
              <h1 className="max-w-3xl font-display text-4xl leading-tight text-primary sm:text-5xl lg:text-7xl">
                Building secure .NET systems with the performance and polish teams
                feel.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-secondary sm:text-lg">
                Roma Gupta is a full stack engineer with 2+ years of experience
                across ASP.NET MVC, Web API, MS SQL Server, Angular, microservices,
                JWT authentication, and Azure fundamentals. She focuses on secure,
                scalable delivery with measurable performance wins.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="https://drive.google.com/drive/home" download className="btn-primary">
                <FiDownload size={18} />
                Download Resume
              </a>
              <a href="#contact" className="btn-secondary">
                Contact Me
                <FiArrowRight size={18} />
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((item) => (
                <SocialLink key={item.label} {...item} />
              ))}
            </div>

            <m.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="grid gap-4 sm:grid-cols-3"
            >
              {heroStats.map((stat) => (
                <m.div key={stat.label} variants={fadeUp}>
                  <StatCard {...stat} />
                </m.div>
              ))}
            </m.div>
          </Reveal>

          <Reveal className="relative" delay={0.08}>
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
              <div className="absolute -right-16 top-4 h-40 w-40 rounded-full bg-brand/20 blur-3xl" />
              <div className="absolute bottom-8 left-10 h-28 w-28 rounded-full bg-accent/15 blur-3xl" />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-muted">
                    Current Role
                  </p>
                  <h2 className="mt-3 font-display text-2xl text-primary sm:text-3xl">
                    Associate Full Stack Cloud Engineer III
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-secondary sm:text-base">
                    Nexturn India Pvt Ltd
                    <span className="mx-2 text-line">•</span>
                    Jan 2023 - Present
                  </p>
                </div>
                <span className="chip hidden sm:inline-flex">Backend + Cloud</span>
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
                <div className="overflow-hidden rounded-[1.75rem] border border-line/80 bg-card-strong/80 p-3">
                  <img
                    src={profileArt}
                    alt="Abstract profile art representing Roma Gupta"
                    className="h-full w-full rounded-[1.25rem] object-cover"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>

                <div className="space-y-4">
                  {heroCards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-[1.5rem] border border-line/80 bg-card-strong/75 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                          <card.icon size={18} />
                        </span>
                        <div>
                          <p className="text-sm uppercase tracking-[0.24em] text-muted">
                            {card.eyebrow}
                          </p>
                          <h3 className="mt-2 font-display text-lg text-primary">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-secondary">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-panel absolute -bottom-5 -left-3 hidden max-w-xs rounded-[1.75rem] p-4 sm:block">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <FiCheckCircle size={18} />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-muted">
                    Delivery Style
                  </p>
                  <p className="mt-2 text-sm leading-6 text-secondary">
                    Scalable backend modules, strong documentation habits, and
                    steady production hardening.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
