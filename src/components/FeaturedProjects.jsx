import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Projects.css'

const featuredProjects = [
  {
    title: 'Lunévia — AI-Powered Jewellery Discovery Platform',
    category: 'FULL-STACK AI WEB APP • 2026',
    desc: 'Architected a full-stack discovery application built with React 19, TanStack Start, and TanStack Router styled with Tailwind CSS and shadcn/ui. Engineered a typed service layer with Google OAuth authentication, PostgreSQL with Row-Level Security (RLS), and AI recommendation APIs for personalized jewellery discovery, stylist workflows, and real-time interaction.',
    github: 'https://github.com/vaishh-samala/Lunevia',
    metrics: [
      { value: 'React 19', label: 'TanStack Start architecture' },
      { value: 'AI Search', label: 'personalized recommendation engine' },
      { value: 'PostgreSQL', label: 'authenticated RLS data layer' }
    ],
    image: '/lunevia.png',
    bgColor: '#fefaf5'
  },
  {
    title: 'AI-Driven Cloud Security Threat Predictor',
    category: 'FULL-STACK & ML SYSTEM • 2026',
    desc: 'Created an intelligent cloud security telemetry and threat detection platform using AI/ML models (Random Forest, XGBoost, Isolation Forest) to identify anomalous user behaviour. Integrated behavioural drift analysis, real-time risk scoring, Explainable AI (XAI) for interpretable anomaly breakdowns, and role-based incident response dashboards.',
    github: 'https://github.com/vaishh-samala/AI-driven-Cloud-Security-Threat-Predictor',
    metrics: [
      { value: '94%', label: 'anomaly precision rate' },
      { value: 'Real-time', label: 'telemetry alert dispatch' },
      { value: 'REST API', label: 'full-stack inference service' }
    ],
    image: '/ai-cloud.png',
    bgColor: '#ffffff'
  }
]

function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export default function FeaturedProjects() {
  return (
    <section className="projects" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="section">
        <FadeUp>
          <span className="projects__eyebrow">FEATURED WORK</span>
          <h2 className="projects__heading serif-heading">
            Selected application highlights &amp; engineering case studies.
          </h2>
          <p className="projects__subheading">
            Highlights from my full-stack and AI software projects. Explore the complete collection of projects and repositories on the dedicated Work page.
          </p>
        </FadeUp>

        <div className="projects__list">
          {featuredProjects.map((project, i) => (
            <div key={project.title} className={`projects__item ${i % 2 !== 0 ? 'projects__item--reverse' : ''}`}>
              <FadeUp delay={0.15}>
                <div 
                  className="project-visual project-visual--image-wrap"
                  style={project.bgColor ? { backgroundColor: project.bgColor } : {}}
                >
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="project-visual__image" 
                    loading="lazy"
                  />
                </div>
              </FadeUp>

              <FadeUp delay={0.25}>
                <div className="projects__details">
                  <span className="projects__category">{project.category}</span>
                  <h3 className="projects__item-title serif-heading">{project.title}</h3>
                  <p className="projects__item-desc">{project.desc}</p>
                  
                  <div className="projects__metrics-grid">
                    {project.metrics.map(m => (
                      <div key={m.label} className="projects__metric">
                        <span className="projects__metric-val serif-heading">{m.value}</span>
                        <span className="projects__metric-label">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="projects__cta"
                  >
                    <span>View project on GitHub</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </FadeUp>
            </div>
          ))}
        </div>

        {/* View All Projects CTA Banner */}
        <FadeUp delay={0.2}>
          <div style={{
            marginTop: '80px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px'
          }}>
            <Link 
              to="/work" 
              className="hero__btn hero__btn--primary"
              style={{ padding: '16px 36px', fontSize: '15px' }}
            >
              <span>Explore all projects in Work</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
