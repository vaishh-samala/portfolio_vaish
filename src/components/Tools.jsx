import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  SiPython, SiReact, SiJavascript, SiHtml5, SiFlask, SiPostgresql, SiGit, SiGithub, SiJupyter, SiLinux, SiN8N
} from 'react-icons/si'
import { RevealText } from './Reveal'
import './Tools.css'

// Order is mixed on purpose so the large bubbles spread across the cloud.
const skills = [
  { name: 'Statistics' },
  { name: 'Excel', size: 'm' },
  { name: 'Python', size: 'l', tone: 'rose', icon: SiPython },
  { name: 'Data cleaning' },
  { name: 'LLMs', size: 'm', tone: 'blush' },
  { name: 'Git', icon: SiGit },
  { name: 'Deep learning' },
  { name: 'Tableau Public', size: 'm' },
  { name: 'React', icon: SiReact },
  { name: 'AI agents', size: 'm', tone: 'blush' },
  { name: 'KPI reporting' },
  { name: 'SQL', size: 'l', tone: 'ink' },
  { name: 'Flask', icon: SiFlask },
  { name: 'NLP' },
  { name: 'Exploratory analysis' },
  { name: 'Machine learning', size: 'l', tone: 'rose' },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'n8n', size: 'm', icon: SiN8N },
  { name: 'Computer vision' },
  { name: 'Prompt engineering' },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'RAG', size: 'm', tone: 'blush' },
  { name: 'Power BI', size: 'l', tone: 'ink' },
  { name: 'Jupyter Notebook', icon: SiJupyter },
  { name: 'Data mining' },
  { name: 'MySQL', size: 'm' },
  { name: 'Data visualization', size: 'l', tone: 'rose' },
  { name: 'HTML', icon: SiHtml5 },
  { name: 'Multi-agent systems' },
  { name: 'Explainable AI', size: 'm', tone: 'blush' },
  { name: 'CSS' },
  { name: 'GitHub', icon: SiGithub },
  { name: 'APIs' },
  { name: 'VS Code' },
  { name: 'Linux', icon: SiLinux },
]

const REACH = 150 // how close the cursor gets before a bubble moves, in px
const PUSH = 34 // how far the nearest bubbles move, in px

/** Fixed pseudo-random value from 0 to 1, so the layout is the same on every render. */
const scatter = (i, salt) => Math.abs(Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453) % 1

export default function Tools() {
  const cloud = useRef(null)
  const reduceMotion = useReducedMotion()

  const pushAway = (e) => {
    if (reduceMotion || e.pointerType === 'touch') return
    const box = cloud.current.getBoundingClientRect()
    const mouseX = e.clientX - box.left
    const mouseY = e.clientY - box.top
    for (const item of cloud.current.children) {
      const dx = item.offsetLeft + item.offsetWidth / 2 - mouseX
      const dy = item.offsetTop + item.offsetHeight / 2 - mouseY
      const distance = Math.hypot(dx, dy) || 1
      const force = Math.max(0, 1 - distance / REACH) * PUSH
      item.firstChild.style.transform = force
        ? `translate(${(dx / distance) * force}px, ${(dy / distance) * force}px)`
        : ''
    }
  }

  const settle = () => {
    for (const item of cloud.current.children) item.firstChild.style.transform = ''
  }

  return (
    <section className="section skills">
      <RevealText text="What I work with" className="section-title" />
      <motion.ul
        ref={cloud}
        className="skills__cloud"
        onPointerMove={pushAway}
        onPointerLeave={settle}
        initial="away"
        whileInView="home"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.025 }}
      >
        {skills.map(({ name, size = 's', tone = 'plain', icon: Icon }, i) => (
          <motion.li
            key={name}
            variants={{
              away: {
                opacity: 0,
                scale: 0.4,
                x: (scatter(i, 1) - 0.5) * 360,
                y: (scatter(i, 2) - 0.5) * 300,
              },
              home: { opacity: 1, scale: 1, x: 0, y: 0 },
            }}
            transition={{ type: 'spring', stiffness: 70, damping: 13 }}
          >
            {/* Outer span moves away from the cursor, inner span drifts. */}
            <span className="skills__push">
              <span
                className={`skill skill--${size} skill--${tone}`}
                style={{
                  '--drift-x': `${(scatter(i, 3) - 0.5) * 12}px`,
                  '--drift-y': `${-6 - scatter(i, 4) * 5}px`,
                  animationDuration: `${3.5 + scatter(i, 5) * 3}s`,
                  animationDelay: `${-scatter(i, 6) * 6}s`,
                }}
              >
                {Icon && <Icon aria-hidden="true" />}
                {name}
              </span>
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
