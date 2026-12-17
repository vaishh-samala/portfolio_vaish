import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { BriefcaseBusiness, Download, FolderOpen, House, Mail, UserRound } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { ease } from './Reveal'
import './Dock.css'

const pages = [
  { name: 'Home', path: '/', icon: House },
  { name: 'Work', path: '/work', icon: FolderOpen },
  { name: 'Experience', path: '/experience', icon: BriefcaseBusiness },
  { name: 'About', path: '/about', icon: UserRound },
  { name: 'Contact', path: '/contact', icon: Mail },
]

const REACH = 120 // how near the cursor must be for an icon to grow, in px
const FAR_AWAY = -9999

function DockItem({ name, path, href, icon: Icon, mouseX, isActive }) {
  const item = useRef(null)

  // 0 when the cursor is out of reach, 1 when it is right over this item.
  const nearness = useTransform(mouseX, (x) => {
    if (x === FAR_AWAY || !item.current) return 0
    const box = item.current.getBoundingClientRect()
    return Math.max(0, 1 - Math.abs(x - box.left - box.width / 2) / REACH)
  })
  const eased = useSpring(nearness, { stiffness: 260, damping: 20, mass: 0.4 })
  const scale = useTransform(eased, [0, 1], [1, 1.65])
  const y = useTransform(eased, [0, 1], [0, -12])

  const content = (
    <>
      {isActive && (
        <motion.span
          layoutId="dock-pill"
          className="dock__pill"
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        />
      )}
      <motion.span className="dock__icon" style={{ scale, y }}>
        <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
      </motion.span>
      <span className="dock__label">{name}</span>
    </>
  )

  return (
    <li ref={item}>
      {href ? (
        <a href={href} download="Vaishnavi_Samala_Resume.pdf" className="dock__item">{content}</a>
      ) : (
        <Link
          to={path}
          className="dock__item"
          aria-current={isActive ? 'page' : undefined}
          onClick={() => isActive && window.scrollTo({ top: 0 })}
        >
          {content}
        </Link>
      )}
    </li>
  )
}

/** Site navigation, floating at the bottom of the screen. */
export default function Dock() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const mouseX = useMotionValue(FAR_AWAY)

  const track = (e) => {
    if (!reduceMotion && e.pointerType !== 'touch') mouseX.set(e.clientX)
  }

  return (
    <nav className="dock" aria-label="Main">
      <motion.ul
        className="dock__list"
        initial={{ y: 110 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.5 }}
        onPointerMove={track}
        onPointerLeave={() => mouseX.set(FAR_AWAY)}
      >
        {pages.map((page) => (
          <DockItem key={page.name} {...page} mouseX={mouseX} isActive={pathname === page.path} />
        ))}
        <li className="dock__divider" aria-hidden="true" />
        <DockItem name="Resume" href="/resume.pdf" icon={Download} mouseX={mouseX} />
      </motion.ul>
    </nav>
  )
}
