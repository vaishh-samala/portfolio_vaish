import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import ProjectVisual from './ProjectVisuals'
import './Projects.css'

function ProjectCard({ project, delay }) {
  const { title, year, desc, stack, github, repoPublic = true, image, bgColor } = project
  const visual = image
    ? <img src={image} alt="" loading="lazy" />
    : <ProjectVisual name={project.visual} />
  const style = { backgroundColor: bgColor }

  return (
    <article className="project">
      {/* Kept outside Reveal so the picture stays still. */}
      {repoPublic ? (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="project__visual"
          style={style}
          data-cursor="view"
          tabIndex={-1}
          aria-hidden="true"
        >
          {visual}
        </a>
      ) : (
        <div className="project__visual" style={style}>{visual}</div>
      )}

      <Reveal delay={delay}>
        <div className="project__head">
          <h3 className="project__title serif-heading">{title}</h3>
          <span className="project__year">{year}</span>
        </div>
        <p className="project__desc">{desc}</p>
        <p className="project__stack">{stack.join(', ')}</p>
        {repoPublic && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
            aria-label={`${title} on GitHub`}
          >
            View on GitHub <ArrowUpRight size={16} />
          </a>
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
