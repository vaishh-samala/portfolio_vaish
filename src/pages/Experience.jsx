import Footer from '../components/Footer'
import { Reveal, RevealText, Rule } from '../components/Reveal'
import './Experience.css'

const jobs = [
  {
    company: 'Supraja Technologies',
    role: 'Cybersecurity Intern',
    location: 'Hyderabad',
    period: 'May 2025 – Aug 2025',
    points: [
      'Built a Python steganography app in a team of four. It hides text inside images and sends files by email.',
      'Tested text and file hiding, image preview, email sending and user data management.',
      'Found bugs using planned test cases and fixed them with the team.',
      'Helped add a user database and checked the app under different conditions.',
    ],
    tools: ['Python', 'SMTP', 'Functional testing'],
  },
]

export default function Experience() {
  return (
    <div className="page-wrapper">
      <section className="section">
        <RevealText as="h1" text="Experience" className="page-title" />
        {jobs.map((job) => (
          <article key={job.company}>
            <Rule />
            <div className="job">
              <Reveal delay={0.1} className="job__meta">
                <p>{job.period}</p>
                <p>{job.location}</p>
              </Reveal>
              <div>
                <Reveal delay={0.2}>
                  <h2 className="job__company serif-heading">{job.company}</h2>
                  <p className="job__role">{job.role}</p>
                </Reveal>
                <ul className="job__points">
                  {job.points.map((point, i) => (
                    <li key={point}><Reveal delay={0.3 + i * 0.1}>{point}</Reveal></li>
                  ))}
                </ul>
                <Reveal delay={0.6}>
                  <p className="job__tools">{job.tools.join(', ')}</p>
                </Reveal>
              </div>
            </div>
          </article>
        ))}
      </section>
      <Footer />
    </div>
  )
}
