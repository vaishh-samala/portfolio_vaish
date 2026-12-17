import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]
const viewport = { once: true, margin: '-60px' }

/** Fades content up as it enters the view. Keep images out of it: pictures stay still. */
export function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Heading whose words rise into place one after another. */
export function RevealText({ as = 'h2', text, className = '', delay = 0 }) {
  const Tag = motion[as]
  return (
    <Tag
      className={`serif-heading ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {text.split(' ').map((word, i) => (
        <span key={i}>
          <span className="reveal-word">
            <motion.span
              variants={{ hidden: { y: '115%' }, shown: { y: 0 } }}
              transition={{ duration: 0.8, ease }}
            >
              {word}
            </motion.span>
          </span>{' '}
        </span>
      ))}
    </Tag>
  )
}

/** Hairline that draws itself from left to right. */
export function Rule() {
  return (
    <motion.div
      className="rule"
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease }}
    />
  )
}
