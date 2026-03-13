import { Github, Linkedin, Mail, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border py-10 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-display font-700 text-lg gradient-text mb-1">Harsh Singh</div>
            <p className="text-xs text-text-muted font-mono">Full Stack Engineer · MERN Stack · Agra, India</p>
          </div>

          <div className="flex items-center gap-5">
            <a href="https://github.com/HarshSingh-001" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/harsh-singh-208194241/" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-[#0077b5] transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="mailto:harshsinghonn@gmail.com" className="text-text-muted hover:text-accent transition-colors">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-muted font-mono">
            © {new Date().getFullYear()} Harsh Singh. Built with React + Vite + Tailwind.
          </p>
          <p className="text-xs text-text-muted font-mono flex items-center gap-1">
            Made with <Heart size={10} className="text-accent mx-0.5" fill="currentColor" /> from Agra, India
          </p>
        </div>
      </div>
    </footer>
  )
}
