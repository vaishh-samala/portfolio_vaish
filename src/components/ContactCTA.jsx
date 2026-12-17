import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal, RevealText } from './Reveal'
import './ContactCTA.css'

export default function ContactCTA() {
  return (
    <section className="contact-cta">
      <RevealText text="Have a role or project in mind?" className="contact-cta__heading" />
      <Reveal delay={0.25} className="contact-cta__actions">
        <Link to="/contact" className="btn">
          Get in touch <ArrowRight size={16} />
        </Link>
        <a href="mailto:samalavaish77@gmail.com" className="text-link">samalavaish77@gmail.com</a>
      </Reveal>
    </section>
  )
}
