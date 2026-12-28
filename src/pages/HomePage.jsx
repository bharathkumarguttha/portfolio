import { useEffect } from 'react'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'
import Experience from '../components/Experience.jsx'
import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import Projects from '../components/Projects.jsx'
import Skills from '../components/Skills.jsx'

export default function HomePage() {
  useEffect(() => {
    const fragment = window.location.hash.slice(1)
    if (!fragment) return

    let targetId = fragment
    try {
      targetId = decodeURIComponent(fragment)
    } catch {
      // A malformed escape does not prevent rendering the page.
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
