import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { StarfieldBackground } from '../ui/StarfieldBackground'
import { AuroraButton } from '../ui/AuroraButton'
import { stats, contact } from '../../data/site'

export default function Hero() {
  const wa = `https://wa.me/${contact.whatsapp.replace('+', '')}`

  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: '#050508' }}>

      {/* Starfield background */}
      <StarfieldBackground />

      {/* Radial gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 90% 70% at 50% 40%, rgba(0,102,255,0.08) 0%, transparent 60%)',
      }} />

      {/* Grid lines subtle */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

      {/* Bottom fade */}
      <div style={{ position: 'absolute', inset: '0 0 0 0', background: 'linear-gradient(to top, #050508 0%, transparent 30%)', pointerEvents: 'none' }} />

      {/* Content */}
      <div className="inner" style={{
        padding: '120px 20px 72px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
        position: 'relative', zIndex: 10,
      }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 32,
            padding: '7px 16px', borderRadius: 100,
            border: '1px solid rgba(0,212,255,0.25)',
            background: 'rgba(0,212,255,0.07)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <span style={{
            width: 7, height: 7, borderRadius: '50%', background: '#00d4ff', flexShrink: 0,
            boxShadow: '0 0 6px #00d4ff, 0 0 12px rgba(0,212,255,0.5)',
            animation: 'pulse 2s ease-in-out infinite',
          }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: '#00d4ff', letterSpacing: '0.06em' }}>IA Operativa 24/7</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          style={{
            fontSize: 'clamp(2.6rem, 6.5vw, 5rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            marginBottom: 24,
          }}
        >
          <span style={{ color: '#fff' }}>Escalamos tu negocio</span>
          <br />
          <span style={{
            background: 'linear-gradient(135deg, #0066ff 0%, #00d4ff 50%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            con IA Autónoma
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{ fontSize: '1.1rem', color: '#94a3b8', maxWidth: 560, lineHeight: 1.75, marginBottom: 40 }}
        >
          Automatizamos los procesos de tu empresa con chatbots, flujos n8n y modelos de IA personalizados.
          Tu operativa trabaja sola — tú te centras en crecer.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', marginBottom: 56 }}
        >
          <AuroraButton href="#como-funciona" variant="primary">
            Ver cómo funciona
            <ArrowRight size={16} />
          </AuroraButton>
          <AuroraButton href={wa} target="_blank" rel="noopener noreferrer" variant="secondary">
            <MessageCircle size={16} style={{ color: '#00d4ff' }} />
            Hablar con nosotros
          </AuroraButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, width: '100%', maxWidth: 480 }}
          className="sm:flex sm:flex-wrap sm:justify-center sm:max-w-none sm:gap-3"
        >
          {stats.map((s) => (
            <div key={s.label} style={{
              padding: '14px 16px', borderRadius: 14, textAlign: 'center',
              background: 'rgba(10,10,15,0.6)', backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(0,212,255,0.1)',
            }}>
              <div style={{
                fontSize: '1.75rem', fontWeight: 900, lineHeight: 1,
                background: 'linear-gradient(135deg, #0066ff, #00d4ff)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                {s.prefix}{s.value}{s.suffix}
              </div>
              <div style={{ fontSize: 11, color: '#475569', marginTop: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)' }}
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          style={{
            width: 22, height: 36, borderRadius: 11,
            border: '1.5px solid rgba(255,255,255,0.12)',
            display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 6,
          }}
        >
          <div style={{ width: 3, height: 7, borderRadius: 2, background: 'rgba(0,212,255,0.7)' }} />
        </motion.div>
      </motion.div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </section>
  )
}
