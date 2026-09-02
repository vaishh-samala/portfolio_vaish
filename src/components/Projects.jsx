import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import './Projects.css'

const projects = [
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
    type: 'lunevia-app'
  },
  {
    title: 'Assessment Platform',
    category: 'FULL-STACK WEB PLATFORM • 2026',
    desc: 'Built a comprehensive online assessment and candidate evaluation platform featuring timed test suites, modular question banks, automated scoring pipelines, and secure user sessions with responsive evaluation interfaces.',
    github: 'https://github.com/nandu-99/assessment-platform',
    metrics: [
      { value: 'Full-Stack', label: 'candidate evaluation suite' },
      { value: 'Real-time', label: 'timed assessment engine' },
      { value: 'REST APIs', label: 'automated scoring & analytics' }
    ],
    type: 'assessment-platform'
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
    type: 'security'
  },
  {
    title: 'Serenity Springs — Mental Wellness Platform',
    category: 'FULL-STACK & WELLNESS PLATFORM • 2025',
    desc: 'Created a mental health and wellness platform that enables secure video calls, therapy sessions, and group therapy modules. Designed an accessible, user-friendly interface with secure authentication flows, backend service connectivity, and verified stability across user testing groups.',
    github: 'https://github.com/vaishh-samala/serenity-frontend',
    metrics: [
      { value: 'React & Node', label: 'full-stack architecture' },
      { value: 'WebRTC / Auth', label: 'secure video & session flows' },
      { value: 'MySQL', label: 'database integration layer' }
    ],
    type: 'serenity'
  },
  {
    title: 'Skyline Weather — Real-Time Weather Application',
    category: 'API INTEGRATION & WEB APP • 2025',
    desc: 'Developed an interactive weather forecast application in vanilla JavaScript, HTML5, and CSS3 that consumes the Open-Meteo REST API. Features real-time geocoding, multi-day forecasting, and dynamic ambient sky animations that adapt to WMO weather condition codes.',
    github: 'https://github.com/vaishh-samala/skyline-weather',
    metrics: [
      { value: 'Open-Meteo', label: 'REST API weather telemetry' },
      { value: 'Dynamic UI', label: 'adaptive sky theme transitions' },
      { value: 'Vanilla JS', label: 'lightweight zero-dep runtime' }
    ],
    type: 'skyline-weather'
  },
  {
    title: 'Pinboard Todo — Sticky-Note Task Manager',
    category: 'INTERACTIVE WEB APPLICATION • 2025',
    desc: 'Designed and built an intuitive sticky-note productivity web app with vanilla JavaScript and CSS. Features dynamic note rotation physics, interactive color palette swatches, instant DOM updates, and persistent state serialization via LocalStorage.',
    github: 'https://github.com/vaishh-samala/pinboard-todo',
    metrics: [
      { value: 'LocalStorage', label: 'persistent state serialization' },
      { value: 'Dynamic DOM', label: 'custom note rotation & themes' },
      { value: 'Zero-dep', label: 'modular ES6+ JavaScript' }
    ],
    type: 'pinboard-todo'
  }
]

function ProjectVisual({ type }) {
  if (type === 'lunevia-app') {
    return (
      <div className="project-visual project-visual--terminal">
        <div className="project-visual__browser-bar">
          <span /><span /><span />
        </div>
        <div className="project-visual__terminal-body">
          <div className="project-visual__terminal-line project-visual__terminal-line--green">
            <span style={{ color: '#38bdf8' }}>export const</span> useJewelleryAI = createServerFn()
          </div>
          <div className="project-visual__terminal-line">
            &gt; TanStack Router: /discovery/recommendations
          </div>
          <div className="project-visual__terminal-line" style={{ color: '#a78bfa' }}>
            &gt; Auth: Google OAuth (Session Active)
          </div>
          <div className="project-visual__terminal-line project-visual__terminal-line--alert">
            &gt; AI Engine: Style matching &amp; visual vector search
          </div>
          <div className="project-visual__terminal-line" style={{ color: '#94a3b8' }}>
            &gt; DB: PostgreSQL RLS query (0.04s) [OK]
          </div>
        </div>
      </div>
    )
  }

  if (type === 'assessment-platform') {
    return (
      <div className="project-visual project-visual--terminal">
        <div className="project-visual__browser-bar">
          <span /><span /><span />
        </div>
        <div className="project-visual__terminal-body">
          <div className="project-visual__terminal-line project-visual__terminal-line--green">
            <span style={{ color: '#38bdf8' }}>POST</span> /api/v1/assessments/submit
          </div>
          <div className="project-visual__terminal-line">
            &gt; Candidate session verified [JWT Token OK]
          </div>
          <div className="project-visual__terminal-line" style={{ color: '#a78bfa' }}>
            &gt; Evaluation engine: Calculating section scores...
          </div>
          <div className="project-visual__terminal-line project-visual__terminal-line--alert">
            &gt; Score: 96% [Assessment Completed]
          </div>
          <div className="project-visual__terminal-line" style={{ color: '#94a3b8' }}>
            &gt; Result metrics archived in database
          </div>
        </div>
      </div>
    )
  }

  if (type === 'security') {
    return (
      <div className="project-visual project-visual--terminal">
        <div className="project-visual__browser-bar">
          <span /><span /><span />
        </div>
        <div className="project-visual__terminal-body">
          <div className="project-visual__terminal-line project-visual__terminal-line--green">&gt; threat_monitor --run</div>
          <div className="project-visual__terminal-line">&gt; analyzing cloud logs...</div>
          <div className="project-visual__terminal-line project-visual__terminal-line--warning">&gt; anomaly_score: 0.87 [HIGH RISK]</div>
          <div className="project-visual__terminal-line">&gt; features: unusual_time, root_access</div>
          <div className="project-visual__terminal-line project-visual__terminal-line--alert">&gt; active threat block triggered.</div>
        </div>
      </div>
    )
  }

  if (type === 'serenity') {
    return (
      <div className="project-visual project-visual--terminal">
        <div className="project-visual__browser-bar">
          <span /><span /><span />
        </div>
        <div className="project-visual__terminal-body">
          <div className="project-visual__terminal-line project-visual__terminal-line--green">
            <span style={{ color: '#38bdf8' }}>useQuery</span>(['therapy-sessions', userId])
          </div>
          <div className="project-visual__terminal-line">
            &gt; TanStack Query: Caching active wellness slots
          </div>
          <div className="project-visual__terminal-line" style={{ color: '#a78bfa' }}>
            &gt; AI Wellness Suggestion: Personalized routine matched
          </div>
          <div className="project-visual__terminal-line project-visual__terminal-line--alert">
            &gt; UI: shadcn/ui modal &amp; toast notifications
          </div>
          <div className="project-visual__terminal-line" style={{ color: '#94a3b8' }}>
            &gt; Responsive viewport: Mobile &amp; Desktop synced
          </div>
        </div>
      </div>
    )
  }

  if (type === 'skyline-weather') {
    return (
      <div className="project-visual project-visual--terminal">
        <div className="project-visual__browser-bar">
          <span /><span /><span />
        </div>
        <div className="project-visual__terminal-body">
          <div className="project-visual__terminal-line project-visual__terminal-line--green">
            <span style={{ color: '#38bdf8' }}>GET</span> https://api.open-meteo.com/v1/forecast
          </div>
          <div className="project-visual__terminal-line">
            &gt; Geocoding: Latitude &amp; Longitude coordinates resolved
          </div>
          <div className="project-visual__terminal-line" style={{ color: '#a78bfa' }}>
            &gt; Condition: WMO Code 0 (Clear Sky) &bull; 24&deg;C
          </div>
          <div className="project-visual__terminal-line project-visual__terminal-line--alert">
            &gt; CSS Ambient Theme: .clear-day applied dynamically
          </div>
          <div className="project-visual__terminal-line" style={{ color: '#94a3b8' }}>
            &gt; Live telemetry: Wind 14 km/h &bull; Humidity 48%
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="project-visual project-visual--terminal">
      <div className="project-visual__browser-bar">
        <span /><span /><span />
      </div>
      <div className="project-visual__terminal-body">
        <div className="project-visual__terminal-line project-visual__terminal-line--green">
          <span style={{ color: '#38bdf8' }}>const</span> tasks = JSON.parse(localStorage.getItem('tasks'))
        </div>
        <div className="project-visual__terminal-line">
          &gt; DOM Event: Note pinned to canvas [color: #fef08a]
        </div>
        <div className="project-visual__terminal-line" style={{ color: '#a78bfa' }}>
          &gt; Physics: Random natural rotation angle applied (-3deg)
        </div>
        <div className="project-visual__terminal-line project-visual__terminal-line--alert">
          &gt; State: Task saved to LocalStorage instantly
        </div>
        <div className="project-visual__terminal-line" style={{ color: '#94a3b8' }}>
          &gt; Lightweight runtime: Zero external dependencies
        </div>
      </div>
    </div>
  )
}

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

export default function Projects() {
  return (
    <section className="projects" id="work">
      <div className="section">
        <FadeUp>
          <span className="projects__eyebrow">SELECTED CASE STUDIES</span>
          <h2 className="projects__heading serif-heading">
            Full-stack applications built with modern stacks, scalable architectures, and clean code.
          </h2>
          <p className="projects__subheading">
            Selected software engineering projects spanning AI web applications, real-time backend services, interactive web tools, and full-stack platforms.
          </p>
        </FadeUp>

        <div className="projects__list">
          {projects.map((project, i) => (
            <div key={project.title} className={`projects__item ${i % 2 !== 0 ? 'projects__item--reverse' : ''}`}>
              <FadeUp delay={0.15}>
                <ProjectVisual type={project.type} />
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
      </div>
    </section>
  )
}

