import { motion } from 'framer-motion'
import { MessageSquare, Settings, Zap, TrendingUp, ChevronRight } from 'lucide-react'
import { steps } from '../../data/site'

const iconMap = { MessageSquare, Settings, Zap, TrendingUp }
const colors = ['#0066ff', '#00d4ff', '#8b5cf6', '#10b981']

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="section-py" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(139,92,246,0.06) 0%, transparent 70%)',
      }} />

      <div className="inner" style={{ position: 'relative', zIndex: 1 }}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <div style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: '#00d4ff', textTransform: 'uppercase', marginBottom: 16 }}>
            El proceso
          </div>
          <h2 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 16 }}>
            <span style={{ color: '#fff' }}>De 0 a automatizado </span>
            <span className="gradient-text">en 4 pasos</span>
          </h2>
          <p style={{ fontSize: 16, color: '#64748b', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
            Un proceso claro y probado que transforma tu operativa sin interrumpir tu día a día.
          </p>
        </motion.div>

        {/* Steps — desktop: flex row with arrows / mobile: 2-col grid */}
        <div className="hiw-steps-wrapper">
          {steps.map((step, i) => {
            const Icon = iconMap[step.icon]
            const color = colors[i]
            const isLast = i === steps.length - 1
            return (
              <div key={step.number} className="hiw-step-with-arrow">
                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  style={{
                    flex: 1,
                    padding: '28px 20px 24px',
                    borderRadius: 18,
                    background: 'rgba(10,10,15,0.75)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: `1px solid ${color}22`,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
                    position: 'relative', overflow: 'hidden',
                  }}
                >
                  {/* Step number badge */}
                  <div style={{
                    position: 'absolute', top: 14, left: 16,
                    fontSize: 10, fontWeight: 800, letterSpacing: '0.1em',
                    color, opacity: 0.9,
                  }}>
                    {step.number}
                  </div>

                  {/* Top accent line */}
                  <div style={{
                    position: 'absolute', top: 0, left: '20%', right: '20%',
                    height: 2, borderRadius: '0 0 4px 4px',
                    background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
                  }} />

                  {/* Icon */}
                  <motion.div
                    animate={{ boxShadow: [`0 0 0px ${color}00`, `0 0 24px ${color}50`, `0 0 0px ${color}00`] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.7 }}
                    style={{
                      width: 68, height: 68, borderRadius: 18, marginTop: 8, marginBottom: 18,
                      background: `rgba(10,10,15,0.9)`,
                      border: `1px solid ${color}40`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    {Icon && <Icon size={26} style={{ color }} />}
                  </motion.div>

                  <h3 style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 8 }}>{step.title}</h3>
                  <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.75 }}>{step.desc}</p>
                </motion.div>

                {/* Arrow connector — hidden on mobile via CSS class */}
                {!isLast && (
                  <div className="hiw-arrow">
                    <ChevronRight size={18} style={{ color: 'rgba(255,255,255,0.15)' }} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
