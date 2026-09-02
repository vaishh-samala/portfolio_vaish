import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section site-footer__container">
        <p className="site-footer__copyright">
          &copy; 2026 Vaishnavi Samala &bull; Software Developer | Full Stack Web Developer
        </p>
        <div className="site-footer__links">
          <Link to="/work">Work</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <a href="https://www.linkedin.com/in/vaishnavi-samala/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/vaishh-samala" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
