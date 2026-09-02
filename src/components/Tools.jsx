import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  SiPython, SiPostgresql,
  SiReact, SiJavascript, SiHtml5,
  SiGit, SiGithub, SiMysql, SiFlask, SiLinux,
  SiTailwindcss, SiNodedotjs, SiExpress, SiPostman,
  SiSpringboot
} from 'react-icons/si'
import { Sparkles, FileCode2, TerminalSquare } from 'lucide-react'
import './Tools.css'

const tools = [
  { name: 'React.js',      icon: <SiReact size={22} /> },
  { name: 'JavaScript',    icon: <SiJavascript size={22} /> },
  { name: 'Python',        icon: <SiPython size={22} /> },
  { name: 'Node.js',       icon: <SiNodedotjs size={22} /> },
  { name: 'MySQL',         icon: <SiMysql size={22} /> },
  { name: 'PostgreSQL',    icon: <SiPostgresql size={22} /> },
  { name: 'HTML5 & CSS3',  icon: <SiHtml5 size={22} /> },
  { name: 'Tailwind CSS',  icon: <SiTailwindcss size={22} /> },
  { name: 'REST APIs',     icon: <SiPostman size={22} /> },
  { name: 'Spring Boot',   icon: <SiSpringboot size={22} /> },
  { name: 'Flask',         icon: <SiFlask size={22} /> },
  { name: 'Git',           icon: <SiGit size={22} /> },
  { name: 'GitHub',        icon: <SiGithub size={22} /> },
  { name: 'Linux',         icon: <SiLinux size={22} /> },
  { name: 'GenAI / LLMs',  icon: <Sparkles size={22} strokeWidth={1.5} /> },
  { name: 'VS Code',       icon: <FileCode2 size={22} strokeWidth={1.5} /> },
]

function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export default function Tools() {
  return (
    <section className="tools" id="tools">
      <div className="section">
        <FadeUp>
          <span className="tools__eyebrow">TECH STACK</span>
          <h2 className="tools__heading serif-heading">The technologies that power the applications.</h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div className="tools__grid">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                className="tools__item"
                title={tool.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03, duration: 0.4 }}
                whileHover={{ y: -3 }}
              >
                <div className="tools__icon">{tool.icon}</div>
                <span className="tools__name">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

