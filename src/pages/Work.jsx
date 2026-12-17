import Projects from '../components/Projects'
import Footer from '../components/Footer'
import { RevealText } from '../components/Reveal'
import { dataProjects, webProjects } from '../data/projects'

export default function Work() {
  return (
    <div className="page-wrapper">
      <section className="section">
        <RevealText as="h1" text="Work" className="page-title" />
        <RevealText text="Data and AI" className="section-title" />
        <Projects items={dataProjects} />
        <RevealText text="Web apps" className="section-title work__group" />
        <Projects items={webProjects} />
      </section>
      <Footer />
    </div>
  )
}
