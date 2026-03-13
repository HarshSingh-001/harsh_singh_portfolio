import { useEffect, useRef, useState } from 'react'
import { Mail, Github, Linkedin, Phone, MapPin, Send, ExternalLink } from 'lucide-react'

const contactLinks = [
  { label: 'Email', value: 'harshsinghonn@gmail.com', icon: Mail, href: 'mailto:harshsinghonn@gmail.com', color: '#6c63ff' },
  { label: 'GitHub', value: 'HarshSingh-001', icon: Github, href: 'https://github.com/HarshSingh-001', color: '#fff' },
  { label: 'LinkedIn', value: 'harsh-singh-208194241', icon: Linkedin, href: 'https://www.linkedin.com/in/harsh-singh-208194241/', color: '#0077b5' },
  { label: 'Phone', value: '+91 8433171113', icon: Phone, href: 'tel:+918433171113', color: '#00ffa3' },
]

export default function Contact() {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    if (ref.current) ref.current.querySelectorAll('.section-fade').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    // Use location.href — window.open() is blocked by iOS Safari popup blocker
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    window.location.href = `mailto:harshsinghonn@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" ref={ref} className="py-28 relative">
      <div className="absolute inset-0 radial-glow-purple pointer-events-none opacity-30" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-fade flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-accent tracking-widest uppercase">06 / Contact</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <h2 className="section-fade font-display text-4xl md:text-5xl font-700 mb-4 leading-tight">
          Let's <span className="gradient-text">work together.</span>
        </h2>
        <p className="section-fade text-text-secondary mb-12 max-w-xl">
          Open to internships, full-time roles, freelance projects, and interesting collaborations. Don't hesitate to reach out.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left — links */}
          <div className="section-fade space-y-4">
            {contactLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label !== 'Email' && link.label !== 'Phone' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 glass-light rounded-xl hover:border-accent/30 transition-all duration-200 group"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ background: `${link.color}15`, border: `1px solid ${link.color}25` }}
                  >
                    <Icon size={16} style={{ color: link.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-text-muted mb-0.5">{link.label}</p>
                    <p className="text-sm text-text-primary font-body truncate">{link.value}</p>
                  </div>
                  <ExternalLink size={13} className="text-text-muted group-hover:text-text-primary transition-colors flex-shrink-0" />
                </a>
              )
            })}

            <div className="flex items-center gap-2 text-xs font-mono text-text-muted mt-6 px-1">
              <MapPin size={11} />
              Based in Agra, UP · Available for remote work worldwide
            </div>
          </div>

          {/* Right — form */}
          <div className="section-fade">
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-5 sm:p-8 space-y-5">
              <div>
                <label className="block text-xs font-mono text-text-secondary mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-border rounded-lg px-4 py-3 text-sm font-body text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-text-secondary mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="john@company.com"
                  className="w-full bg-white/5 border border-border rounded-lg px-4 py-3 text-sm font-body text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-text-secondary mb-2">Message</label>
                <textarea
                  required
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about the opportunity or project..."
                  rows={5}
                  className="w-full bg-white/5 border border-border rounded-lg px-4 py-3 text-sm font-body text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className={`btn-primary w-full flex items-center justify-center gap-2 ${sent ? 'opacity-70' : ''}`}
              >
                <Send size={15} />
                {sent ? 'Opening mail client…' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
