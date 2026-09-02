import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Footer from '../components/Footer'
import '../components/About.css'

const education = [
  {
    initials: 'GC',
    name: 'Geethanjali College of Engineering & Technology',
    degree: 'B.Tech - CSE, Cybersecurity Focus',
    period: 'Sep 2022 – Mar 2026',
  },
  {
    initials: 'LF',
    name: 'Little Flower Junior College, Uppal',
    degree: 'MPC, Intermediate Studies',
    period: '2020 – 2022',
  },
  {
    initials: 'VR',
    name: 'Vijaya Ratna High School, Boduppal',
    degree: '10th Standard',
    period: 'Completed 2020',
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

export default function AboutPage() {
  return (
    <div className="page-wrapper">
      <section className="about" id="about" style={{ borderTop: 'none', paddingBottom: '96px' }}>
        <div className="section">
          <FadeUp>
            <span className="about__eyebrow">ABOUT ME</span>
            <h1 className="about__heading serif-heading">The developer behind the code.</h1>
            <p className="about__subheading">
              Short, human context on academic background, technical depth, and software engineering philosophy.
            </p>
          </FadeUp>

          <div className="about__grid">
            {/* Left Column: Biography */}
            <div className="about__bio-col">
              <FadeUp delay={0.15}>
                <span className="about__card-tag">BIOGRAPHY</span>
                <h2 className="about__profile-headline serif-heading">
                  Building Scalable, User-Centred Software.
                </h2>
                <p className="about__profile-text">
                  I am an aspiring Software Developer &amp; Full Stack Web Developer with a strong foundation in computer science and software engineering. I enjoy building modern full-stack web applications, architecting scalable backend services, designing interactive frontend interfaces, and integrating AI-powered capabilities.
                </p>
                <p className="about__profile-text" style={{ marginTop: '-20px' }}>
                  From designing database schemas with PostgreSQL and MySQL to developing robust REST APIs and modular React components, I focus on clean code, responsiveness, and end-to-end reliability.
                </p>
              </FadeUp>
            </div>

            {/* Right Column: Education timeline */}
            <div className="about__timeline-col">
              <FadeUp delay={0.2}>
                <div className="about__sub-block" style={{ borderTop: 'none', paddingTop: 0 }}>
                  <h2 className="about__block-title serif-heading" style={{ marginBottom: '24px' }}>Education</h2>
                  <div className="about__timeline">
                    {education.map((edu) => (
                      <div key={edu.name} className="about__timeline-item">
                        <div className="about__timeline-badge">{edu.initials}</div>
                        <div className="about__timeline-details">
                          <h3 className="about__timeline-name">{edu.name}</h3>
                          <p className="about__timeline-degree">{edu.degree}</p>
                          <span className="about__timeline-date">{edu.period}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
