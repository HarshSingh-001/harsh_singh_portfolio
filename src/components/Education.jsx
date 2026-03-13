import { useEffect, useRef } from 'react'
import { GraduationCap, MapPin, Calendar } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Technology',
    field: 'Information Technology',
    institution: 'Gautam Buddha University',
    location: 'Greater Noida, UP',
    period: '2022 – 2026',
    cgpa: '8.10 / 10',
    color: '#6c63ff',
    highlights: ['MERN Stack Development', 'Data Structures & Algorithms', 'Database Management Systems', 'Object-Oriented Programming'],
    current: true,
  },
  {
    degree: 'Class XII',
    field: 'Science (PCM + CS)',
    institution: 'Ragendra Swarup Public School',
    location: 'Agra, UP',
    period: 'Completed 2022',
    cgpa: null,
    color: '#00d9ff',
    highlights: ['Mathematics', 'Physics', 'Computer Science', 'Foundation for Engineering'],
    current: false,
  },
]

export default function Education() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    if (ref.current) ref.current.querySelectorAll('.section-fade').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="education" ref={ref} className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-fade flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-accent tracking-widest uppercase">05 / Education</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <h2 className="section-fade font-display text-4xl md:text-5xl font-700 mb-4 leading-tight">
          Academic <span className="gradient-text">Foundation.</span>
        </h2>
        <p className="section-fade text-text-secondary mb-16 max-w-xl">
          Where formal education meets self-driven engineering.
        </p>

        <div className="relative">
          <div className="timeline-line" />
          <div className="space-y-8 pl-12">
            {education.map((edu, i) => (
              <div
                key={edu.institution}
                className="section-fade relative"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                {/* Timeline dot */}
                <div
                  className="absolute -left-12 top-6 w-4 h-4 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: edu.color, background: edu.current ? edu.color : 'var(--bg)', transform: 'translateX(12px)' }}
                >
                  {edu.current && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>

                <div className="project-card p-8">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: `${edu.color}15`, border: `1px solid ${edu.color}25` }}
                        >
                          <GraduationCap size={18} style={{ color: edu.color }} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-display text-xl font-700 text-text-primary">{edu.degree}</h3>
                            {edu.current && (
                              <span className="text-xs font-mono px-2 py-0.5 rounded-full" style={{ background: `${edu.color}20`, color: edu.color }}>
                                Current
                              </span>
                            )}
                          </div>
                          <p className="text-text-secondary font-body text-sm">{edu.field}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 text-xs font-mono text-text-muted mb-5">
                        <span className="flex items-center gap-1.5"><MapPin size={11} /> {edu.institution} · {edu.location}</span>
                        <span className="flex items-center gap-1.5"><Calendar size={11} /> {edu.period}</span>
                        {edu.cgpa && <span style={{ color: edu.color }}>CGPA: {edu.cgpa}</span>}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {edu.highlights.map(h => (
                          <span key={h} className="tag">{h}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
