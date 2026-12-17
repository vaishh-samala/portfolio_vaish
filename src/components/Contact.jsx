import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal, RevealText } from './Reveal'
import './Contact.css'

const EMAIL = 'samalavaish77@gmail.com'

const links = [
  { label: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vaishnavi-samala/', external: true },
  { label: 'GitHub', href: 'https://github.com/vaishh-samala', external: true },
]

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = `Portfolio message from ${data.get('name')}`
    const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="section contact">
      <div>
        <RevealText as="h1" text="Let's talk" className="page-title contact__title" />
        <Reveal delay={0.2}>
          <p className="contact__intro">
            I'm open to data analyst and AI roles. Send me a note, or find me here:
          </p>
          <ul className="contact__links">
            {links.map(({ label, href, external }) => (
              <li key={label}>
                <a href={href} className="text-link" {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
                  {label} {external && <ArrowUpRight size={16} />}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal delay={0.3}>
        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__field">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" autoComplete="name" required />
          </div>
          <div className="contact__field">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" autoComplete="email" required />
          </div>
          <div className="contact__field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={4} required />
          </div>
          <div className="contact__submit">
            <button type="submit" className="btn">
              Write email <ArrowRight size={16} />
            </button>
            <p>Opens in your email app.</p>
          </div>
        </form>
      </Reveal>
    </section>
  )
}
