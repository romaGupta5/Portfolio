import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { ScrollToTop } from './components/ScrollToTop'
import { useActiveSection } from './hooks/useActiveSection'
import { useTheme } from './hooks/useTheme'
import { AboutSection } from './sections/AboutSection'
import { CertificationsSection } from './sections/CertificationsSection'
import { ContactSection } from './sections/ContactSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'
import { sectionIds } from './utils/constants'

function App() {
  const { theme, toggleTheme } = useTheme()
  const activeSection = useActiveSection(sectionIds)

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div className="relative min-h-screen overflow-x-clip bg-page text-primary">
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="page-orb page-orb-one" />
            <div className="page-orb page-orb-two" />
            <div className="page-orb page-orb-three" />
            <div className="page-grid" />
          </div>

          <Navbar
            activeSection={activeSection}
            theme={theme}
            onThemeToggle={toggleTheme}
          />

          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection />
            <CertificationsSection />
            <ContactSection />
          </main>

          <footer className="pb-10 pt-4">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-sm text-secondary sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
              <p>Designed and built for Roma Gupta with React, Vite, Tailwind CSS, and Framer Motion.</p>
              <p>Ready for production polishing with your real resume, links, and contact details.</p>
            </div>
          </footer>

          <ScrollToTop />
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}

export default App
