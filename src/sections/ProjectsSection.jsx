import dashboardArt from '../assets/healthcare-dashboard.svg'
import { Container } from '../components/Container'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../utils/constants'

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell">
      <Container>
        <Reveal className="space-y-10">
          <SectionHeading
            eyebrow="Projects"
            title="A flagship platform built for secure, high-trust data workflows."
            description="This featured project highlights Roma's focus on clean architecture, secure access, and performance optimization in a regulated domain."
          />

          <ProjectCard {...projects[0]} image={dashboardArt} />
        </Reveal>
      </Container>
    </section>
  )
}
