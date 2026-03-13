import { useEffect, useRef } from 'react'

const skillGroups = [
  {
    title: 'Frontend',
    color: '#6c63ff',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'JavaScript (ES6+)', level: 88 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'HTML & CSS', level: 92 },
    ]
  },
  {
    title: 'Backend',
    color: '#00d9ff',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 85 },
      { name: 'REST API Design', level: 88 },
      { name: 'JWT Authentication', level: 82 },
    ]
  },
  {
    title: 'Database & AI',
    color: '#00ffa3',
    skills: [
      { name: 'MongoDB', level: 83 },
      { name: 'LangChain', level: 72 },
      { name: 'Vector DB (Pinecone)', level: 68 },
      { name: 'FastAPI', level: 70 },
    ]
  },
]

const techIcons = [
  { name: 'React', bg: '#20232a', color: '#61dafb' },
  { name: 'Node.js', bg: '#1a2a1a', color: '#68a063' },
  { name: 'MongoDB', bg: '#1a2a1a', color: '#4db33d' },
  { name: 'Express', bg: '#1a1a1a', color: '#888' },
  { name: 'Tailwind', bg: '#0c1a2e', color: '#38bdf8' },
  { name: 'JavaScript', bg: '#2a2a0a', color: '#f7df1e' },
  { name: 'Git', bg: '#2a0a0a', color: '#f05032' },
  { name: 'Postman', bg: '#2a1a0a', color: '#ff6c37' },
  { name: 'Vercel', bg: '#141414', color: '#fff' },
  { name: 'VS Code', bg: '#0a1a2a', color: '#007acc' },
  { name: 'LangChain', bg: '#0a1a12', color: '#00d09c' },
  { name: 'Pinecone', bg: '#0a0a1a', color: '#6c63ff' },
]

function SkillBar({ skill, color, animate }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-2">
        <span className="text-text-primary font-body">{skill.name}</span>
        <span className="font-mono text-xs text-text-secondary">{skill.level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-fill"
          style={{
            width: `${skill.level}%`,
            background: `linear-gradient(90deg, ${color}cc, ${color})`,
            transform: animate ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const barsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
        }
      }),
      { threshold: 0.1 }
    )
    const barObserver = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.skill-fill').forEach(el => {
            el.style.transform = 'scaleX(1)'
          })
        }
      }),
      { threshold: 0.2 }
    )
    if (ref.current) ref.current.querySelectorAll('.section-fade').forEach(el => observer.observe(el))
    if (barsRef.current) barObserver.observe(barsRef.current)
    return () => { observer.disconnect(); barObserver.disconnect() }
  }, [])

  return (
    <section id="skills" ref={ref} className="py-28 relative">
      <div className="absolute inset-0 radial-glow-cyan pointer-events-none opacity-50" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-fade flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-accent tracking-widest uppercase">02 / Skills</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <h2 className="section-fade font-display text-4xl md:text-5xl font-700 mb-4 leading-tight">
          Tools of my <span className="gradient-text">craft.</span>
        </h2>
        <p className="section-fade text-text-secondary mb-12 max-w-xl">
          Continuously expanding across the full stack — from frontend polish to backend architecture and AI integration.
        </p>

        {/* Skill bars */}
        <div ref={barsRef} className="grid md:grid-cols-3 gap-8 mb-16">
          {skillGroups.map((group, gi) => (
            <div
              key={group.title}
              className="section-fade glass-light rounded-2xl p-6"
              style={{ transitionDelay: `${gi * 0.1}s` }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full" style={{ background: group.color }} />
                <h3 className="font-display text-sm font-600 tracking-wide" style={{ color: group.color }}>
                  {group.title}
                </h3>
              </div>
              {group.skills.map(skill => (
                <SkillBar key={skill.name} skill={skill} color={group.color} />
              ))}
            </div>
          ))}
        </div>

        {/* Tech icon grid */}
        <div className="section-fade">
          <p className="text-xs font-mono text-text-muted tracking-widest uppercase mb-6">Also worked with</p>
          <div className="flex flex-wrap gap-3">
            {techIcons.map((tech) => (
              <div
                key={tech.name}
                className="glass-light px-4 py-2 rounded-lg flex items-center gap-2 hover:border-accent/30 transition-all duration-200 hover:scale-105 cursor-default"
                style={{ borderColor: `${tech.color}20` }}
              >
                <div className="w-2 h-2 rounded-full" style={{ background: tech.color }} />
                <span className="font-mono text-xs text-text-secondary">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CS Fundamentals */}
        <div className="section-fade mt-10 flex flex-wrap gap-4">
          {['Data Structures & Algorithms', 'Object-Oriented Programming', 'System Design Basics', 'RESTful Architecture'].map(item => (
            <div key={item} className="tag">{item}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
