import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import './Cursor.css'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'

function modeFor(target) {
  if (!(target instanceof Element)) return 'default'
  // Typing fields keep the normal text caret, which is easier to aim.
  if (target.closest('input, textarea, select')) return 'hidden'
  if (target.closest('[data-cursor="view"]')) return 'view'
  if (target.closest('.dock__item')) return 'link cursor--on-dark cursor--ring-only'
  if (target.closest('.btn')) return 'link cursor--on-dark'
  if (target.closest('a, button, label, [role="button"]')) return 'link'
  return 'default'
}

/** Four-point star that follows the mouse, with a ring trailing behind it. */
export default function Cursor() {
  const [active, setActive] = useState(false)
  const [mode, setMode] = useState('default')
  const [pressed, setPressed] = useState(false)
  const reduceMotion = useReducedMotion()
  const { pathname } = useLocation()

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 320, damping: 30, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 320, damping: 30, mass: 0.6 })

  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER).matches) return
    const root = document.documentElement
    let started = false

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      x.set(e.clientX)
      y.set(e.clientY)
      if (!started) {
        // First move: place the ring directly so it doesn't fly in from the corner.
        started = true
        ringX.jump(e.clientX)
        ringY.jump(e.clientY)
        root.classList.add('has-custom-cursor')
      }
      setActive(true)
      setMode(modeFor(e.target))
    }
    const onLeave = () => setActive(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    root.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      root.removeEventListener('mouseleave', onLeave)
      root.classList.remove('has-custom-cursor')
    }
  }, [x, y, ringX, ringY])

  // The hovered link is gone after a page change.
  useEffect(() => setMode('default'), [pathname])

  const classes = [
    'cursor',
    `cursor--${mode}`,
    active && mode !== 'hidden' && 'cursor--active',
    pressed && 'cursor--pressed',
  ].filter(Boolean).join(' ')

  return (
    <div className={classes} aria-hidden="true">
      <motion.div
        className="cursor__layer"
        style={{ x: reduceMotion ? x : ringX, y: reduceMotion ? y : ringY }}
      >
        <div className="cursor__ring"><span>View</span></div>
      </motion.div>
      <motion.div className="cursor__layer" style={{ x, y }}>
        <svg className="cursor__star" viewBox="-12 -12 24 24">
          <path d="M0-11C1.4-3 3-1.4 11 0 3 1.4 1.4 3 0 11-1.4 3-3 1.4-11 0-3-1.4-1.4-3 0-11Z" />
        </svg>
      </motion.div>
    </div>
  )
}
