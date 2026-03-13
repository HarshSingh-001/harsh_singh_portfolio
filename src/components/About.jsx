import { useEffect, useRef } from 'react'
import { User, MapPin, GraduationCap, Star } from 'lucide-react'

const highlights = [
  { label: 'CGPA', value: '8.10', sub: 'GBU · IT' },
  { label: 'LeetCode', value: '144+', sub: 'Problems Solved' },
  { label: 'Projects', value: '3+', sub: 'Production Ready' },
  { label: 'Stack', value: 'MERN', sub: 'Full Stack' },
]

export default function About() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    if (ref.current) {
      ref.current.querySelectorAll('.section-fade').forEach(el => observer.observe(el))
    }
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} className="py-28 relative">
      <div className="absolute inset-0 radial-glow-purple pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="section-fade flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-accent tracking-widest uppercase">01 / About</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <h2 className="section-fade font-display text-4xl md:text-5xl font-700 mb-12 leading-tight">
          Building for the{' '}
          <span className="gradient-text">real world.</span>
        </h2>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          {/* Left — bio */}
          <div className="md:col-span-3 space-y-6">
            <p className="section-fade text-text-secondary font-body text-base leading-relaxed">
              I'm a Full Stack Engineer and final-year <span className="text-text-primary">B.Tech (IT)</span> student at Gautam Buddha University, passionate about building systems that are performant, maintainable, and actually useful in production.
            </p>
            <p className="section-fade text-text-secondary font-body text-base leading-relaxed">
              My work spans the full development cycle — from architecting MongoDB schemas and writing Express APIs to crafting pixel-perfect React UIs. I care deeply about <span className="text-text-primary">clean code</span>, thoughtful system design, and shipping features fast without cutting corners.
            </p>
            <p className="section-fade text-text-secondary font-body text-base leading-relaxed">
              Beyond MERN, I've ventured into <span className="text-text-primary">AI-assisted backends</span> using LangChain, vector databases (Pinecone), and FastAPI — building systems that understand context and respond intelligently. I also grind DSA consistently on LeetCode to sharpen my problem-solving fundamentals.
            </p>

            {/* Meta info */}
            <div className="section-fade flex flex-wrap gap-6 pt-2">
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <MapPin size={14} className="text-accent" />
                Agra, Uttar Pradesh
              </div>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <GraduationCap size={14} className="text-cyan" />
                B.Tech IT · 2026
              </div>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Star size={14} className="text-emerald" />
                Open to Internships
              </div>
            </div>
          </div>

          {/* Right — stats */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <div
                key={h.label}
                className="section-fade stat-card p-5 text-center"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="font-display text-3xl font-700 gradient-text mb-1">{h.value}</div>
                <div className="text-text-primary text-sm font-body font-500 mb-0.5">{h.label}</div>
                <div className="text-text-muted text-xs font-mono">{h.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
