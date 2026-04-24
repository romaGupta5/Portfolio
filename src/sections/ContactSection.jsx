import { useState } from 'react'
import { FiSend } from 'react-icons/fi'
import { ContactCard } from '../components/ContactCard'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { contactDetails } from '../utils/constants'

const initialForm = {
  name: '',
  email: '',
  message: '',
}

export function ContactSection() {
  const [formValues, setFormValues] = useState(initialForm)

  const handleChange = ({ target }) => {
    setFormValues((currentValues) => ({
      ...currentValues,
      [target.name]: target.value,
    }))
  }

  return (
    <section id="contact" className="section-shell">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="space-y-8">
            <SectionHeading
              eyebrow="Contact"
              title="Let’s build something secure, scalable, and genuinely useful."
              description="The form is wired as UI-only for now, and the direct contact cards are ready to swap with Roma's real production details."
            />

            <div className="space-y-4">
              {contactDetails.map((item) => (
                <ContactCard key={item.label} {...item} />
              ))}
            </div>
          </Reveal>

          <Reveal className="glass-panel rounded-[2rem] p-6 sm:p-8" delay={0.08}>
            <form
              className="space-y-5"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-secondary">Name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formValues.name}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-line bg-card-strong/85 px-4 py-3 text-primary outline-none transition focus:border-brand"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-secondary">Email</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formValues.email}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-line bg-card-strong/85 px-4 py-3 text-primary outline-none transition focus:border-brand"
                  />
                </label>
              </div>

              <label className="space-y-2">
                <span className="text-sm font-medium text-secondary">Message</span>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Tell me about your project, team, or role."
                  value={formValues.message}
                  onChange={handleChange}
                  className="w-full rounded-[1.5rem] border border-line bg-card-strong/85 px-4 py-3 text-primary outline-none transition focus:border-brand"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm leading-6 text-muted">
                  UI demo only. Connect this form to EmailJS, Formspree, or your
                  preferred backend endpoint when you're ready.
                </p>
                <button type="submit" className="btn-primary">
                  <FiSend size={18} />
                  Send Message
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
