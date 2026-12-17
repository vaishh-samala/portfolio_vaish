import Footer from '../components/Footer'
import Portrait from '../components/Portrait'
import { Reveal, RevealText, Rule } from '../components/Reveal'
import './AboutPage.css'

export default function AboutPage() {
  return (
    <div className="page-wrapper">
      <section className="section">
        <RevealText as="h1" text="About me" className="page-title" />
        <div className="about">
          <div>
            <Reveal delay={0.15} className="about__bio">
              <p>
                I'm a computer science graduate from Hyderabad. I like taking messy data, cleaning it
                up, and turning it into a dashboard or model that answers a real question.
              </p>
              <p>
                My degree focused on cyber security, which led me to machine learning that spots
                threats. Now I'm learning generative AI: LLMs, RAG, AI agents and automation.
              </p>
            </Reveal>

            <div className="about__education">
              <Reveal delay={0.2}><h2 className="about__subtitle serif-heading">Education</h2></Reveal>
              <Rule />
              <Reveal delay={0.35} className="about__school">
                <h3>Geethanjali College of Engineering and Technology</h3>
                <p>B.Tech in Computer Science and Engineering (Cyber Security)</p>
                <p className="about__period">2022 – 2026</p>
              </Reveal>
            </div>
          </div>
          <Portrait src="/about_image.jpeg" alt="Vaishnavi Samala in a dark blazer" className="about__portrait" />
        </div>
      </section>
      <Footer />
    </div>
  )
}
