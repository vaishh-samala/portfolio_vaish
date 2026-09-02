import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Footer from '../components/Footer'
import './Experience.css'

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

const experienceData = {
  initials: 'ST',
  company: 'Suprajit Technologies',
  role: 'Cybersecurity Intern',
  location: 'Hyderabad, TS',
  period: 'May 2025 – Aug 2025',
  bullets: [
    'Built a python steganography utility encoding text data inside images, transmitted securely via SMTP protocols.',
    'Designed database security layers and custom user role management panels, optimizing credential storage.',
    'Collaborated within Git versioning workflows across iterative design, testing, and vulnerability auditing cycles.'
  ],
  technologies: [
    'Python',
    'Steganography',
    'SMTP Protocols',
    'Database Security',
    'Role Management & Auth',
    'Git Version Control',
    'Vulnerability Auditing'
  ]
}

export default function Experience() {
  return (
    <div className="page-wrapper experience-page">
      <section className="experience-section">
        <div className="section">
          <FadeUp>
            <span className="about__eyebrow">EXPERIENCE</span>
            <h1 className="about__heading serif-heading">Professional Experience</h1>
            <p className="about__subheading">
              Practical software engineering experience focused on security tooling, data protection, and robust application architecture.
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div className="experience__card">
              <div className="experience__header">
                <div className="experience__identity">
                  <div className="experience__badge">{experienceData.initials}</div>
                  <div>
                    <h2 className="experience__company-title serif-heading">{experienceData.company}</h2>
                    <p className="experience__role">{experienceData.role}</p>
                  </div>
                </div>

                <div className="experience__meta">
                  <span className="experience__date">{experienceData.period}</span>
                  <span className="experience__location">{experienceData.location}</span>
                </div>
              </div>

              <div className="experience__body">
                <h3 className="experience__responsibilities-heading">KEY RESPONSIBILITIES &amp; CONTRIBUTIONS</h3>
                <ul className="experience__bullets">
                  {experienceData.bullets.map((bullet, idx) => (
                    <li key={idx} className="experience__bullet-item">{bullet}</li>
                  ))}
                </ul>

                <div className="experience__skills-wrap">
                  <h3 className="experience__skills-heading">TOOLS &amp; COMPETENCIES APPLIED</h3>
                  <div className="experience__tags">
                    {experienceData.technologies.map((tech) => (
                      <span key={tech} className="experience__tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </div>
  )
}
