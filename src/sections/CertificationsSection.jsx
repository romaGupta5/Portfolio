import { Container } from '../components/Container'
import { CertificationCard } from '../components/CertificationCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { certifications } from '../utils/constants'

export function CertificationsSection() {
  return (
    <section id="certifications" className="section-shell">
      <Container>
        <Reveal className="space-y-10">
          <SectionHeading
            eyebrow="Certifications"
            title="Credentialed learning that supports real delivery."
            description="Structured certifications reinforce Roma's cloud literacy and architectural thinking across service-based systems."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {certifications.map((item) => (
              <CertificationCard key={item.title} {...item} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
