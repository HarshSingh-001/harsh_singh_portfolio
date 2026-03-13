import { useEffect, useRef } from 'react'
import { ExternalLink, Github, Zap, Brain, Leaf } from 'lucide-react'

const projects = [
  {
    id: '01',
    title: 'TrueCare',
    subtitle: 'Hospital Management System',
    description: 'A scalable hospital management platform built to streamline appointment booking, doctor availability management, and patient record keeping. Architected with role-based access control separating patients, doctors, and admins.',
    icon: Zap,
    accentColor: '#6c63ff',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'REST API', 'RBAC', 'JWT'],
    highlights: [
      'Role-based access for patients, doctors & admins',
      'Scalable appointment booking backend',
      'Efficient medical record management',
      'Optimized database schema design',
    ],
    type: 'Healthcare SaaS',
    github: 'https://github.com/HarshSingh-001/TrueCare',
  },
  {
    id: '02',
    title: 'FinanceCore_ai',
    subtitle: 'Context-Based AI Finance Chatbot',
    description: 'An intelligent AI chatbot that processes 1000+ pages of financial documents, providing context-aware answers using semantic search. Combines LLMs, vector databases, and an ELT pipeline for reliable finance intelligence.',
    icon: Brain,
    accentColor: '#00d9ff',
    tags: ['LangChain', 'Google GenAI', 'FastAPI', 'Pinecone', 'Flask', 'PyPDF'],
    highlights: [
      'Processes 1000+ pages of financial docs',
      'Semantic vector search with Pinecone',
      'Structured ELT pipeline with error logging',
      'Context-aware multi-turn conversations',
    ],
    type: 'AI · FinTech',
    github: 'https://github.com/HarshSingh-001/FinanceCore_AI',
  },
  {
    id: '03',
    title: 'Farmisto',
    subtitle: 'Direct Agricultural Trade Platform',
    description: 'A modern marketplace connecting farmers directly with consumers, eliminating middlemen. Features intuitive product browsing, category navigation, and a responsive UI optimized for rural accessibility.',
    icon: Leaf,
    accentColor: '#00ffa3',
    tags: ['React', 'JavaScript', 'HTML', 'CSS', 'Git'],
    highlights: [
      'Farmer-to-consumer direct marketplace',
      'Category-based product navigation',
      'Responsive UI for all devices',
      'Collaborative Git-based development',
    ],
    type: 'AgriTech',
    github: 'https://github.com/HarshSingh-001/Farmisto',
  },
]

export default function Projects() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.05 }
    )
    if (ref.current) ref.current.querySelectorAll('.section-fade').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={ref} className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-fade flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-accent tracking-widest uppercase">03 / Projects</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <h2 className="section-fade font-display text-4xl md:text-5xl font-700 mb-4 leading-tight">
          Things I've <span className="gradient-text">built.</span>
        </h2>
        <p className="section-fade text-text-secondary mb-16 max-w-xl">
          Real-world applications demonstrating full stack, AI integration, and system design skills.
        </p>

        <div className="space-y-8">
          {projects.map((project, i) => {
            const Icon = project.icon
            return (
              <div
                key={project.id}
                className="section-fade project-card group"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="p-5 sm:p-8 md:p-10">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Left */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: `${project.accentColor}15`, border: `1px solid ${project.accentColor}30` }}
                        >
                          <Icon size={22} style={{ color: project.accentColor }} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-mono text-xs text-text-muted">{project.id}</span>
                            <span
                              className="text-xs font-mono px-2 py-0.5 rounded whitespace-nowrap"
                              style={{ background: `${project.accentColor}15`, color: project.accentColor }}
                            >
                              {project.type}
                            </span>
                          </div>
                          <h3 className="font-display text-xl sm:text-2xl font-700 text-text-primary">{project.title}</h3>
                          <p className="text-text-secondary text-sm font-body">{project.subtitle}</p>
                        </div>
                      </div>

                      <p className="text-text-secondary font-body leading-relaxed mb-6 text-sm">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map(tag => (
                          <span key={tag} className="tag" style={{ borderColor: `${project.accentColor}25`, color: `${project.accentColor}cc` }}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex gap-4">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors animated-underline"
                        >
                          <Github size={15} />
                          Source Code
                        </a>
                      </div>
                    </div>

                    {/* Right — highlights */}
                    <div className="md:w-64 flex-shrink-0">
                      <div
                        className="rounded-xl p-5 h-full"
                        style={{ background: `${project.accentColor}08`, border: `1px solid ${project.accentColor}15` }}
                      >
                        <p className="text-xs font-mono tracking-widest uppercase mb-4" style={{ color: project.accentColor }}>
                          Highlights
                        </p>
                        <ul className="space-y-3">
                          {project.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2 text-xs text-text-secondary font-body leading-relaxed">
                              <div
                                className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0"
                                style={{ background: project.accentColor }}
                              />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom accent line */}
                <div
                  className="h-px w-0 group-hover:w-full transition-all duration-700"
                  style={{ background: `linear-gradient(90deg, ${project.accentColor}, transparent)` }}
                />
              </div>
            )
          })}
        </div>

        {/* More on GitHub */}
        <div className="section-fade text-center mt-12">
          <a
            href="https://github.com/HarshSingh-001"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors group text-sm font-body"
          >
            <Github size={16} />
            See more on GitHub
            <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}
