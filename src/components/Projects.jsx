import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import ProjectVisual from './ProjectVisuals'
import './Projects.css'

function ProjectLink({ href, label, title }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`${label}: ${title}`}>
      {label} <ArrowUpRight size={16} />
    </a>
  )
}

function ProjectCard({ project, delay }) {
  const { title, year, desc, points, stack, repoPublic = true, live, liveLabel = 'Live site' } = project
  const { screenshot, image, bgColor, visual } = project
  const github = repoPublic ? project.github : null

  const picture = screenshot || image
    ? <img src={screenshot || image} alt="" loading="lazy" className={screenshot ? 'project__screenshot' : undefined} />
    : <ProjectVisual name={visual} />

  return (
    <article className="project">
      {/* Kept outside Reveal so the picture stays still. */}
      <div className="project__visual" style={{ backgroundColor: bgColor }}>{picture}</div>

      <Reveal delay={delay}>
        <div className="project__head">
          <h3 className="project__title serif-heading">{title}</h3>
          <span className="project__year">{year}</span>
        </div>
        <p className="project__desc">{desc}</p>
        {points && (
          <ul className="project__points">
            {points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        )}
        <p className="project__stack">{stack.join(', ')}</p>
        {(live || github) && (
          <div className="project__links">
            {live && <ProjectLink href={live} label={liveLabel} title={title} />}
            {github && <ProjectLink href={github} label="GitHub" title={title} />}
          </div>
        )}
      </Reveal>
    </article>
  )
}

export default function Projects({ items }) {
  return (
    <div className="projects">
      {items.map((project, i) => (
        <ProjectCard key={project.title} project={project} delay={(i % 3) * 0.1} />
      ))}
    </div>
  )
}
