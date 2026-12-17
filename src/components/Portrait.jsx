import { motion } from 'framer-motion'
import { ease } from './Reveal'
import './Portrait.css'

function Sparkle({ className }) {
  return (
    <svg className={`portrait__sparkle ${className}`} viewBox="-12 -12 24 24">
      <path d="M0-11C1.4-3 3-1.4 11 0 3 1.4 1.4 3 0 11-1.4 3-3 1.4-11 0-3-1.4-1.4-3 0-11Z" />
    </svg>
  )
}

/** Photo in an animated frame. The photo itself never moves; only the outline and sparkles do. */
export default function Portrait({ src, alt, className = '' }) {
  return (
    <div className={`portrait ${className}`}>
      <svg className="portrait__outline" aria-hidden="true">
        <motion.rect
          className="portrait__outline-line"
          width="100%" height="100%" rx="50%" ry="50%"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease, delay: 0.3 }}
        />
        <rect className="portrait__outline-glint" width="100%" height="100%" rx="50%" ry="50%" pathLength="1" />
      </svg>
      <img src={src} className="portrait__photo" alt={alt} />
      <div aria-hidden="true">
        <Sparkle className="portrait__sparkle--top" />
        <Sparkle className="portrait__sparkle--small" />
        <Sparkle className="portrait__sparkle--bottom" />
      </div>
    </div>
  )
}
