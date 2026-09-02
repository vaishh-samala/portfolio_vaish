import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Search, Scissors, ShieldAlert, Sparkles } from 'lucide-react'
import './Process.css'

const steps = [
  {
    title: 'Architecture before code',
    desc: 'Schema design, typed API contracts, and component hierarchies come first before writing implementation code.',
    icon: <Search size={22} strokeWidth={1.5} />
  },
  {
    title: 'Clean & maintainable code',
    desc: 'Modular, reusable components and typed server handlers that make codebases scalable, maintainable, and easy to extend.',
    icon: <Scissors size={22} strokeWidth={1.5} />
  },
  {
    title: 'AI-augmented engineering',
    desc: 'Integrating AI APIs with structured prompts, typed outputs, and seamless streaming states for intelligent user experiences.',
    icon: <ShieldAlert size={22} strokeWidth={1.5} />
  },
  {
    title: 'Ship performant web apps',
    desc: 'Delivering accessible, responsive, and highly optimized web interfaces with snappy interactions and zero friction.',
    icon: <Sparkles size={22} strokeWidth={1.5} />
  },
]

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

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="section">
        <FadeUp>
          <span className="process__eyebrow">HOW I BUILD</span>
          <h2 className="process__heading serif-heading">
            Quality code is a deliberate engineering process.
          </h2>
          <p className="process__subheading">
            A software development workflow focused on modular architecture, robust API design, clean interfaces, and end-to-end reliability.
          </p>
        </FadeUp>

        <div className="process__grid">
          {steps.map((step, i) => (
            <FadeUp key={step.title} delay={0.1 + i * 0.08}>
              <div className="process__card">
                <div className="process__card-icon">
                  {step.icon}
                </div>
                <h3 className="process__card-title serif-heading">{step.title}</h3>
                <p className="process__card-desc">{step.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
