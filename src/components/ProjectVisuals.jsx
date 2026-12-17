import { motion } from 'framer-motion'
import { ease } from './Reveal'
import './ProjectVisuals.css'

// Small drawn previews for projects that have no picture of their own.

const once = { once: true, margin: '-40px' }
const answers = ['72%', '56%', '84%', '44%']
const bars = [38, 52, 45, 64, 58, 79, 92]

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

function Chart() {
  return (
    <div className="chart">
      {bars.map((height, i) => (
        <motion.span
          key={i}
          style={{ height: `${height}%` }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={once}
          transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.07 }}
        />
      ))}
    </div>
  )
}

function Pipeline() {
  return (
    <svg className="pipeline" viewBox="0 0 280 200">
      {/* Raw rows, two of them bad */}
      {[58, 78, 98, 118, 138].map((y, i) => (
        <rect key={y} x="24" y={y - 5} width="56" height="10" rx="5" className={i % 3 === 1 ? 'pipeline__bad' : 'pipeline__row'} />
      ))}
      <path d="M92 98H196" className="pipeline__track" />
      <path d="M92 98H196" className="pipeline__flow" />
      {/* Check */}
      <circle cx="144" cy="98" r="21" className="pipeline__check" />
      <path d="M135 98l6 7 12-14" className="pipeline__tick" />
      {/* Database */}
      <path d="M204 68v60c0 8 12 13 27 13s27-5 27-13V68" className="pipeline__db" />
      <ellipse cx="231" cy="68" rx="27" ry="12" className="pipeline__db" />
      <path d="M204 88c0 8 12 13 27 13s27-5 27-13M204 108c0 8 12 13 27 13s27-5 27-13" className="pipeline__db pipeline__db--line" />
    </svg>
  )
}

const visuals = { quiz: Quiz, chart: Chart, pipeline: Pipeline }

export default function ProjectVisual({ name }) {
  const Visual = visuals[name]
  return <div className="drawn" aria-hidden="true"><Visual /></div>
}
