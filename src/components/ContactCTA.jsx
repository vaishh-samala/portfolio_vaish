import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import './ContactCTA.css'

function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export default function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="contact-cta__container">
        <FadeUp>
          <span className="contact-cta__eyebrow">GET IN TOUCH</span>
          <h2 className="contact-cta__heading serif-heading">
            Have an engineering role or project in mind?
          </h2>
          <p className="contact-cta__subheading">
            I'm currently available for full-stack and software engineering opportunities. Reach out to collaborate or discuss an open role.
          </p>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div className="contact-cta__actions">
            <Link to="/contact" className="hero__btn hero__btn--primary">
              <span>Send a Message</span>
              <ArrowRight size={15} />
            </Link>
            <a 
              href="mailto:samalavaish77@gmail.com" 
              className="navbar__action-btn"
              style={{ padding: '14px 24px', fontSize: '14px' }}
            >
              <Mail size={15} />
              <span>samalavaish77@gmail.com</span>
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
