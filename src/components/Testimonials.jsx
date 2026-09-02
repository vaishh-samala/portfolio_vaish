import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Testimonials.css'

const testimonials = [
  {
    quality: 'Full-Stack Execution',
    qualityB: 'Fast Iteration',
    quoteA: "Vaishnavi has an incredible ability to build full-stack web applications with clean, intuitive interfaces and robust backend logic. Her structured approach to state management, APIs, and modern frameworks sets her apart.",
    quoteB: "She delivered full-stack features ahead of schedule and handled complex edge cases and responsive layouts seamlessly. A proactive and dependable developer.",
    personA: { name: 'Collaborator', role: 'Engineering Lead', initials: 'EL' },
    personB: { name: 'Peer Developer', role: 'Frontend Engineer', initials: 'FE' },
  },
  {
    quality: 'Systems Architecture',
    qualityB: 'Clean Code',
    quoteA: "She engineered modular React components and backend service layers that scaled across the entire project. Her code is clean, well-structured, and easy to collaborate on.",
    quoteB: "Every development sprint with Vaishnavi was productive. She writes clean code, asks the right architectural questions, and ships reliable features.",
    personA: { name: 'Collaborator', role: 'Full-Stack Architect', initials: 'FA' },
    personB: { name: 'Project Lead', role: 'Technical Lead', initials: 'TL' },
  },
]

function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function AsteriskIcon() {
  return (
    <svg className="testimonials__asterisk" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

export default function Testimonials() {
  const [slide, setSlide] = useState(0)
  const t = testimonials[slide]

  return (
    <section className="testimonials" id="testimonials">
      <div className="section">
        <FadeUp>
          <h2 className="testimonials__heading">
            Hear it from the people<br />
            who totally didn't get paid to say this.
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="testimonials__grid">
            <div className="testimonials__col">
              <div className="testimonials__quality-row">
                <AsteriskIcon />
                <span className="testimonials__quality">{t.quality}</span>
              </div>
              <p className="testimonials__quote">{t.quoteA}</p>
              <div className="testimonials__person">
                <div className="testimonials__avatar">{t.personA.initials}</div>
                <div>
                  <p className="testimonials__person-name">{t.personA.name}</p>
                  <p className="testimonials__person-role">{t.personA.role}</p>
                </div>
              </div>
            </div>

            <div className="testimonials__col">
              <div className="testimonials__quality-row">
                <AsteriskIcon />
                <span className="testimonials__quality">{t.qualityB}</span>
              </div>
              <p className="testimonials__quote">{t.quoteB}</p>
              <div className="testimonials__person">
                <div className="testimonials__avatar">{t.personB.initials}</div>
                <div>
                  <p className="testimonials__person-name">{t.personB.name}</p>
                  <p className="testimonials__person-role">{t.personB.role}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="testimonials__controls">
            <button
              className="testimonials__btn"
              onClick={() => setSlide((slide - 1 + testimonials.length) % testimonials.length)}
              aria-label="Previous"
            >
              ←
            </button>
            <button
              className="testimonials__btn"
              onClick={() => setSlide((slide + 1) % testimonials.length)}
              aria-label="Next"
            >
              →
            </button>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
