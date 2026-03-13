import { useState, useEffect } from 'react'
import { Menu, X, FileText } from 'lucide-react'

// ✏️ Real resume link
const RESUME_URL = 'https://drive.google.com/file/d/1B43-SxVMpWj7hi1UAdOWQeurFixrXZ00/view?usp=drive_link'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Coding', href: '#coding' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    links.forEach(l => {
      const el = document.querySelector(l.href)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleResumeClick = (e) => {
    e.preventDefault()
    // Graceful fallback: works on all browsers including iOS Safari
    const a = document.createElement('a')
    a.href = RESUME_URL
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass border-b border-border' : ''}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-display font-800 text-lg tracking-tight">
          <span className="gradient-text">HS</span>
          <span className="text-text-secondary ml-1 text-sm font-mono">/ harsh.singh</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-body transition-colors duration-200 animated-underline ${active === l.href.slice(1) ? 'text-accent nav-link-active' : 'text-text-secondary hover:text-text-primary'}`}
            >
              {l.label}
            </a>
          ))}
          {/* Desktop Resume — uses real URL directly */}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm py-2 px-5 rounded-lg font-display font-600 tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #6c63ff, #00d9ff)',
              color: '#fff',
              transition: 'opacity 0.2s ease, transform 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <FileText size={14} />
            Resume
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-text-secondary p-2 -mr-2 touch-manipulation"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden glass border-t border-border px-6 py-5 flex flex-col gap-1">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-text-secondary hover:text-text-primary transition-colors py-3 text-sm border-b border-border/50 last:border-0 touch-manipulation"
            >
              {l.label}
            </a>
          ))}
          {/* Mobile Resume — programmatic click avoids iOS popup-blocker */}
          <button
            onClick={(e) => { setOpen(false); handleResumeClick(e) }}
            className="mt-3 flex items-center justify-center gap-2 w-full py-3 rounded-lg font-display font-600 text-sm touch-manipulation"
            style={{ background: 'linear-gradient(135deg, #6c63ff, #00d9ff)', color: '#fff' }}
          >
            <FileText size={14} />
            View Resume
          </button>
        </div>
      )}
    </nav>
  )
}
