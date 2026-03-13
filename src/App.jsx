import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Coding from './components/Coding'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

function CursorGlow() {
  const cursorRef = useRef(null)
  useEffect(() => {
    const onMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return <div ref={cursorRef} className="cursor-glow hidden md:block" />
}

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Coding />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
