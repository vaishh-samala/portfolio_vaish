import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './components/Navbar.css'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import Work from './pages/Work'
import Experience from './pages/Experience'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <Router>
      <ScrollToTop />
      <Preloader onComplete={() => setLoading(false)} />
      {!loading && (
        <>
          <Navbar />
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
  )
}
