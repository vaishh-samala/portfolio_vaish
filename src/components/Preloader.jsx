import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import './Preloader.css'

const SEEN_KEY = 'intro-seen'

function introSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

/** Short name intro, shown once per visit. `onReveal` fires as the curtain starts to lift. */
export default function Preloader({ onReveal }) {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => !reduceMotion && !introSeen())
  const reveal = useRef(onReveal)
  reveal.current = onReveal

  useEffect(() => {
    if (!visible) {
      reveal.current()
      return
    }
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(SEEN_KEY, '1')
      } catch { /* storage blocked: the intro simply plays again next time */ }
      setVisible(false)
    }, 1300)
    return () => clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.p
            className="preloader__name"
            initial={{ clipPath: 'inset(-20% 100% -20% 0%)' }}
            animate={{ clipPath: 'inset(-20% -5% -20% 0%)' }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
          >
            Vaishnavi <span>Samala</span>
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
