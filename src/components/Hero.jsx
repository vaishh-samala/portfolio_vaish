import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Portrait from './Portrait'
import { Reveal, RevealText } from './Reveal'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__heading">
          <RevealText as="span" text="I'm Vaishnavi Samala, a" delay={0.2} />
          <motion.span
            className="hero__role"
            initial={{ clipPath: 'inset(-20% 100% -20% 0%)' }}
            animate={{ clipPath: 'inset(-20% -5% -20% 0%)' }}
            transition={{ duration: 1.1, ease: 'easeInOut', delay: 0.7 }}
          >
            Data Analyst
          </motion.span>
        </h1>

        <Reveal delay={0.5}>
          <p className="hero__description">
            I use Python, SQL and machine learning to clean data, find patterns and build
            dashboards. I graduated in computer science in 2026, and I'm now learning to build
            with generative AI and AI agents.
          </p>
        </Reveal>

        <Reveal delay={0.65} className="hero__actions">
          <Link to="/work" className="btn">
            See my work <ArrowRight size={16} />
          </Link>
          <a href="https://github.com/vaishh-samala" target="_blank" rel="noopener noreferrer" className="text-link">
            GitHub
          </a>
        </Reveal>
      </div>

      <Portrait src="/about_image.jpeg" alt="Vaishnavi Samala in a dark blazer" className="hero__portrait" />
    </section>
  )
}
