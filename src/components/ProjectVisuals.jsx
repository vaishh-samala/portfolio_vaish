import { motion } from 'framer-motion'
import './ProjectVisuals.css'

// Small drawn previews for projects that have no picture of their own.

const once = { once: true, margin: '-40px' }
const answers = ['72%', '56%', '84%', '44%']

function Quiz() {
  return (
    <div className="quiz">
      <div className="quiz__timer">
        <motion.span
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0.35 }}
          viewport={once}
          transition={{ duration: 6, ease: 'linear', delay: 0.4 }}
        />
      </div>
      <div className="quiz__question" />
      {answers.map((width, i) => (
        <div key={width} className={`quiz__answer ${i === 2 ? 'quiz__answer--picked' : ''}`}>
          <i /><span style={{ width }} />
        </div>
      ))}
    </div>
  )
}

const visuals = { quiz: Quiz }

export default function ProjectVisual({ name }) {
  const Visual = visuals[name]
  return <div className="drawn" aria-hidden="true"><Visual /></div>
}
