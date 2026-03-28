import { motion } from 'framer-motion'
import { MessageCircle, Workflow, Database, Brain, BarChart3, Shield } from 'lucide-react'
import { SpotlightCard } from '../ui/SpotlightCard'
import { services } from '../../data/site'

const iconMap = { MessageCircle, Workflow, Database, Brain, BarChart3, Shield }

export default function Services() {
  return (
    <section id="servicios" className="section-py" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: 800, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,102,255,0.055) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="inner" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <div style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: '#00d4ff', textTransform: 'uppercase', marginBottom: 16 }}>
            Qué hacemos
          </div>
          <h2 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 16 }}>
            <span style={{ color: '#fff' }}>Servicios que </span>
            <span className="gradient-text">transforman</span>
            <span style={{ color: '#fff' }}> tu negocio</span>
          </h2>
          <p style={{ fontSize: 16, color: '#64748b', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
            Integramos las mejores herramientas del mercado para automatizar cada proceso de tu empresa.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))',
          gap: 18,
        }}>
          {services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                style={{ height: '100%' }}
              >
                <SpotlightCard
                  spotlightColor={`${service.color}20`}
                  style={{
                    height: '100%',
                    background: 'rgba(10,10,15,0.6)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.065)',
                    borderRadius: 16,
                    transition: 'border-color 0.3s',
                  }}
                >
                  <div style={{ padding: '26px 26px 28px' }}>
                    <div style={{
                      width: 50, height: 50, borderRadius: 14, marginBottom: 20,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: `${service.color}15`, border: `1px solid ${service.color}30`,
                    }}>
                      {Icon && <Icon size={21} style={{ color: service.color }} />}
                    </div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 10 }}>{service.name}</h3>
                    <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7 }}>{service.desc}</p>
                    <div style={{
                      marginTop: 22, height: 2, width: 36, borderRadius: 2,
                      background: `linear-gradient(90deg, ${service.color}, transparent)`,
                    }} />
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
