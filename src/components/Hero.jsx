import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import './Hero.css'

const competencies = [
  { name: 'Full-Stack Web Dev', detail: 'React 19, TanStack & Node.js' },
  { name: 'REST APIs & Backends', detail: 'Express, Python & Auth flows' },
  { name: 'Database & SQL', detail: 'PostgreSQL, Schemas & RLS' },
  { name: 'AI & Modern UI', detail: 'AI API integration & Tailwind' }
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
})

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__top-grid">
        {/* Left Column Content */}
        <motion.div className="hero__left" {...fadeUp(0.1)}>
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <span className="hero__badge-text">AVAILABLE FOR FULL STACK &amp; SOFTWARE ROLES</span>
          </div>

          <h1 className="hero__heading serif-heading">
            I'm Vaishnavi Samala, a <span className="italic-script">Full Stack Developer</span>
          </h1>

          <p className="hero__description">
            B.Tech CSE student graduating March 2026.
            Passionate about building responsive full-stack web applications, scalable backend APIs, and AI-powered digital experiences with clean, maintainable code. This portfolio showcases my software projects, technical skills, and engineering journey.
          </p>

          <div className="hero__actions">
            <a 
              href="#work" 
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="hero__btn hero__btn--primary"
            >
              <span>See my work</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </motion.div>

        {/* Right Column Image Frame */}
        <motion.div className="hero__right" {...fadeUp(0.25)}>
          <div className="hero__image-container">
            <img src="/vaishu.png" className="hero__photo" alt="Vaishnavi Samala" />
          </div>
        </motion.div>
      </div>

      {/* Core Competencies bar */}
      <div className="hero__competencies-fold">
        <motion.p className="hero__comp-heading" {...fadeUp(0.1)}>
          CORE SKILL FIELDS & PRACTICE
        </motion.p>
        <div className="hero__competencies-grid">
          {competencies.map((comp, i) => (
            <motion.div 
              key={comp.name} 
              className="hero__comp-card"
              {...fadeUp(0.15 + i * 0.05)}
            >
              <h3 className="hero__comp-name serif-heading">{comp.name}</h3>
              <p className="hero__comp-detail">{comp.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


