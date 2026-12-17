import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Tools from '../components/Tools'
import Projects from '../components/Projects'
import ContactCTA from '../components/ContactCTA'
import Footer from '../components/Footer'
import { Reveal, RevealText } from '../components/Reveal'
import { recentProjects } from '../data/projects'

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section">
        <RevealText text="Recent work" className="section-title" />
        <Projects items={recentProjects} />
        <Reveal className="projects__more">
          <Link to="/work" className="btn">
            All projects <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>
      <Tools />
      <ContactCTA />
      <Footer />
    </>
  )
}
