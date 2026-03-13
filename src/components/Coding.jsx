import { useEffect, useRef } from 'react'
import { Trophy, Zap, Target, Flame, BarChart2, ExternalLink } from 'lucide-react'

const leetcodeStats = [
  { label: 'Total Solved', value: 144, icon: Target, color: '#6c63ff' },
  { label: 'Easy', value: 58, icon: Zap, color: '#00ffa3', of: 144 },
  { label: 'Medium', value: 73, icon: BarChart2, color: '#ffa116', of: 144 },
  { label: 'Hard', value: 13, icon: Flame, color: '#ff4b4b', of: 144 },
]

const achievements = [
  { label: 'Contest Rating', value: '1414', icon: Trophy, color: '#ffa116' },
  { label: 'Active Days', value: '80', icon: Zap, color: '#00d9ff' },
  { label: 'Max Streak', value: '23', icon: Flame, color: '#ff4b4b' },
  { label: 'Language', value: 'C++', icon: Target, color: '#6c63ff' },
]

function CircleProgress({ value, max, color, size = 80 }) {
  const radius = (size - 12) / 2
  const circumference = 2 * Math.PI * radius
  const progress = (value / max) * circumference
  const circleRef = useRef(null)
  const wrapperRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting && circleRef.current) {
          circleRef.current.style.strokeDashoffset = circumference - progress
        }
      }),
      { threshold: 0.2 }
    )
    // Observe the wrapper div — reliable on all devices including mobile
    if (wrapperRef.current) observer.observe(wrapperRef.current)
    return () => observer.disconnect()
  }, [circumference, progress])

  return (
    <div ref={wrapperRef} className="inline-block">
      <svg width={size} height={size} className="rotate-[-90deg]">
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={6} />
        <circle
          ref={circleRef}
          cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)' }}
        />
      </svg>
    </div>
  )
}

export default function Coding() {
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
    <section id="coding" ref={ref} className="py-28 relative">
      <div className="absolute inset-0 radial-glow-purple pointer-events-none opacity-40" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-fade flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-accent tracking-widest uppercase">04 / Coding</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <h2 className="section-fade font-display text-4xl md:text-5xl font-700 mb-4 leading-tight">
          DSA <span className="gradient-text">Grind.</span>
        </h2>
        <p className="section-fade text-text-secondary mb-12 max-w-xl">
          Consistently sharpening problem-solving skills. 144+ problems solved across easy, medium, and hard difficulty levels.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* LeetCode card */}
          <div className="section-fade glass rounded-2xl p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-display text-xl font-600 mb-1">LeetCode</h3>
                <a
                  href="https://leetcode.com/u/harshsinghonn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-text-muted hover:text-accent flex items-center gap-1 transition-colors"
                >
                  harshsinghonn <ExternalLink size={10} />
                </a>
              </div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,161,22,0.1)', border: '1px solid rgba(255,161,22,0.2)' }}>
                <span className="text-[#ffa116] text-lg font-bold">&lt;/&gt;</span>
              </div>
            </div>

            {/* Difficulty breakdown */}
            <div className="grid grid-cols-4 gap-4">
              {leetcodeStats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="text-center">
                    {stat.of ? (
                      <div className="relative flex items-center justify-center mx-auto mb-2">
                        <CircleProgress value={stat.value} max={stat.of} color={stat.color} size={72} />
                        <div className="absolute text-center">
                          <span className="font-display text-base font-700" style={{ color: stat.color }}>{stat.value}</span>
                        </div>
                      </div>
                    ) : (
                      <div
                        className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-2"
                        style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}30` }}
                      >
                        <span className="font-display text-xl font-700" style={{ color: stat.color }}>{stat.value}</span>
                      </div>
                    )}
                    <span className="text-xs text-text-muted font-mono">{stat.label}</span>
                  </div>
                )
              })}
            </div>

            {/* Progress bar total */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex justify-between text-xs font-mono text-text-secondary mb-2">
                <span>Overall Progress</span>
                <span>144 / ~2500+</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: '5.7%', background: 'linear-gradient(90deg, #6c63ff, #00d9ff)', transition: 'width 1.5s ease' }} />
              </div>
            </div>
          </div>

          {/* Achievements card */}
          <div className="section-fade space-y-4">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-display text-sm font-600 text-text-secondary mb-5 tracking-wide uppercase">Contest & Activity</h3>
              <div className="grid grid-cols-2 gap-4">
                {achievements.map((a) => {
                  const Icon = a.icon
                  return (
                    <div key={a.label} className="stat-card p-4 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${a.color}15` }}>
                        <Icon size={16} style={{ color: a.color }} />
                      </div>
                      <div>
                        <div className="font-display text-lg font-700" style={{ color: a.color }}>{a.value}</div>
                        <div className="text-xs text-text-muted font-mono">{a.label}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Mindset quote */}
            <div className="glass-light rounded-2xl p-6 border-l-2 border-accent">
              <p className="text-text-secondary font-body text-sm leading-relaxed italic">
                "Consistent problem solving is not about grinding — it's about building the intuition to decompose any complex system into its simplest moving parts."
              </p>
              <p className="text-text-muted text-xs font-mono mt-3">— approach to DSA & system design</p>
            </div>

            {/* GitHub stats nudge */}
            <div className="glass-light rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-text-primary text-sm font-body font-500">GitHub Activity</p>
                <p className="text-text-muted text-xs font-mono mt-0.5">HarshSingh-001</p>
              </div>
              <a
                href="https://github.com/HarshSingh-001"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-text-secondary hover:text-accent transition-colors btn-outline py-1.5 px-3"
              >
                View Profile <ExternalLink size={11} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
