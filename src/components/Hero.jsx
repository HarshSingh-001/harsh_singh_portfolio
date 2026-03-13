import { useState, useEffect, useRef } from 'react'
import { Github, Linkedin, Mail, ArrowDown, Code2, ExternalLink } from 'lucide-react'

const ROLES = [
  'Full Stack Engineer',
  'MERN Stack Developer',
  'API Architect',
  'Problem Solver',
]

function useTypewriter(words, speed = 80, pause = 2000) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [text, setText] = useState('')

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !deleting) {
      setTimeout(() => setDeleting(true), pause)
      return
    }
    if (subIndex === 0 && deleting) {
      setDeleting(false)
      setIndex((prev) => (prev + 1) % words.length)
      return
    }
    const timeout = setTimeout(() => {
      setText(words[index].substring(0, subIndex))
      setSubIndex((prev) => prev + (deleting ? -1 : 1))
    }, deleting ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [subIndex, index, deleting, words, speed, pause])

  return text
}

const orbitTech = ['React', 'Node', 'MongoDB', 'Express', 'Tailwind', 'Git']

export default function Hero() {
  const role = useTypewriter(ROLES)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center grid-bg overflow-hidden"
    >
      {/* Ambient glow blobs */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6c63ff, transparent)', transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`, transition: 'transform 0.3s ease' }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00d9ff, transparent)', transform: `translate(${-mousePos.x * 0.3}px, ${-mousePos.y * 0.3}px)`, transition: 'transform 0.3s ease' }}
      />
      <div className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00ffa3, transparent)' }}
      />

      {/* Floating orbit badges — contained decorative element, right side only on 2xl screens */}
      <div className="absolute right-16 top-1/2 -translate-y-1/2 hidden 2xl:flex items-center justify-center pointer-events-none">
        <div className="relative w-64 h-64">
          {orbitTech.map((tech, i) => (
            <div
              key={tech}
              className="absolute top-1/2 left-1/2"
              style={{
                animation: `orbitBadge ${10 + i * 1.5}s linear infinite`,
                animationDelay: `${-i * 2.5}s`,
              }}
            >
              <span className="glass text-xs font-mono px-2 py-1 rounded text-text-secondary border border-border whitespace-nowrap -translate-x-1/2 -translate-y-1/2 inline-block">
                {tech}
              </span>
            </div>
          ))}
          {/* Center dot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent opacity-50" />
          {/* Orbit ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-accent/10" />
        </div>
      </div>

      {/* Main content — full width container, content left-aligned */}
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 pt-28 pb-16 relative z-10">
        <div className="max-w-2xl xl:max-w-3xl">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full mb-8 text-sm">
            <div className="pulse-dot" />
            <span className="text-text-secondary font-body text-xs">Open to opportunities · Full Stack Engineer</span>
          </div>

          {/* Main heading */}
          <h1 className="font-display text-5xl md:text-7xl font-800 leading-none tracking-tight mb-6">
            <span className="block text-text-secondary text-2xl md:text-3xl font-400 mb-2 font-body">Hey, I'm</span>
            <span className="gradient-text">Harsh Singh</span>
          </h1>

          {/* Typewriter role */}
          <div className="font-display text-xl md:text-2xl font-600 text-text-secondary mb-6 h-10 flex items-center">
            <Code2 size={18} className="text-accent mr-2 flex-shrink-0" />
            <span className="text-text-primary">{role}</span>
            <span className="typewriter-cursor" />
          </div>

          {/* Bio */}
          <p className="text-text-secondary font-body text-base md:text-lg leading-relaxed max-w-2xl mb-8">
            Building scalable MERN stack applications with clean architecture, robust APIs, and exceptional user experiences. From hospital management systems to AI-powered finance chatbots — I ship products that matter.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <a href="#projects" className="btn-primary relative z-10">
              View my Work
            </a>
            <a href="#contact" className="btn-outline relative z-10">
              Let's Connect
            </a>
          </div>

          {/* Social links — flex-wrap prevents overflow on small screens */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="https://github.com/HarshSingh-001"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-text-primary transition-colors duration-200 group"
            >
              <Github size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://www.linkedin.com/in/harsh-singh-208194241/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-[#0077b5] transition-colors duration-200 group"
            >
              <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="mailto:harshsinghonn@gmail.com"
              className="text-text-muted hover:text-accent transition-colors duration-200 group"
            >
              <Mail size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://leetcode.com/u/harshsinghonn/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-[#ffa116] transition-colors duration-200 group flex items-center gap-1.5 text-xs font-mono"
            >
              <ExternalLink size={14} className="group-hover:scale-110 transition-transform" />
              LeetCode
            </a>
            <div className="hidden sm:block w-px h-4 bg-border" />
            <span className="hidden sm:inline text-text-muted text-xs font-mono">Agra, India</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-text-secondary font-mono tracking-widest uppercase">Scroll</span>
        <ArrowDown size={14} className="text-text-secondary" style={{ animation: 'scrollBounce 2s ease infinite' }} />
      </div>
    </section>
  )
}
