import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SkillGroup } from '../components/SkillGroup'
import { skillGroups } from '../utils/constants'

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell">
      <Container>
        <Reveal className="space-y-10">
          <SectionHeading
            eyebrow="Skills"
            title="A practical toolbox for backend-heavy, full stack delivery."
            description="The stack is organized around how Roma solves problems in production: language fundamentals, interface work, API design, architecture, tooling, and cloud readiness."
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group) => (
              <SkillGroup key={group.title} {...group} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
