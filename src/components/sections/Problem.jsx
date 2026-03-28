import { motion } from 'framer-motion'
import { Clock, AlertTriangle, TrendingDown } from 'lucide-react'
import { AuroraButton } from '../ui/AuroraButton'
import { problems } from '../../data/site'

const iconMap = { Clock, AlertTriangle, TrendingDown }

export default function Problem() {
  return (
    <section className="section-py" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Dot grid background */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: 'radial-gradient(circle, rgba(0,102,255,0.1) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, #050508 0%, transparent 15%, transparent 85%, #050508 100%)',
      }} />
      {/* Red tint center */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: 600, height: 400, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(248,113,113,0.04) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 1,
      }} />

      <div className="inner" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 52 }}
        >
          <div style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: '#f87171', textTransform: 'uppercase', marginBottom: 16 }}>
            El problema
          </div>
          <h2 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)', fontWeight: 900, color: '#fff', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 16 }}>
            ¿Te suena familiar?
          </h2>
          <p style={{ fontSize: 16, color: '#64748b', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
            Cada hora que tu equipo dedica a tareas manuales es una hora que no se invierte en crecer.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))',
          gap: 18, marginBottom: 52,
        }}>
          {problems.map((problem, i) => {
            const Icon = iconMap[problem.icon]
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  padding: 28, borderRadius: 16,
                  background: 'rgba(10,10,15,0.72)', backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(248,113,113,0.12)',
                }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 12, marginBottom: 18,
                  background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {Icon && <Icon size={20} style={{ color: '#f87171' }} />}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 10 }}>{problem.title}</h3>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7 }}>{problem.desc}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ textAlign: 'center' }}
        >
          <p style={{ color: '#e2e8f0', fontSize: 16, fontWeight: 500, marginBottom: 20 }}>
            Hay una solución. Y no requiere contratar más personal.
          </p>
          <AuroraButton href="#como-funciona" variant="secondary">
            Ver cómo lo resolvemos
          </AuroraButton>
        </motion.div>
      </div>
    </section>
  )
}
