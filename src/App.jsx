import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Dock from './components/Dock'
import Preloader from './components/Preloader'
import ScrollToTop from './components/ScrollToTop'
import Cursor from './components/Cursor'

import Home from './pages/Home'
import Work from './pages/Work'
import Experience from './pages/Experience'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

// The other pages are too short for a progress bar to mean anything.
const LONG_PAGES = ['/', '/work']

function ScrollProgress() {
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })
  if (!LONG_PAGES.includes(pathname)) return null
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

export default function App() {
  const [ready, setReady] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <Cursor />
        <Preloader onReveal={() => setReady(true)} />
        {ready && (
          <>
            <ScrollProgress />
            <Dock />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/work" element={<Work />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
          </>
        )}
      </Router>
    </MotionConfig>
  )
}
