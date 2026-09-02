import Hero from '../components/Hero'
import Tools from '../components/Tools'
import FeaturedProjects from '../components/FeaturedProjects'
import ContactCTA from '../components/ContactCTA'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <FeaturedProjects />
      <Tools />
      <ContactCTA />
      <Footer />
    </div>
  )
}
