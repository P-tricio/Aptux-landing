import { motion } from 'framer-motion'
import { Zap, Mail, MessageCircle, ExternalLink } from 'lucide-react'
import { nav, contact } from '../../data/site'

const NAV_COLORS = ['#0066ff', '#00d4ff', '#8b5cf6', '#10b981']

const TECH = [
  { name: 'n8n',       color: '#ea5234' },
  { name: 'Airtable',  color: '#0066ff' },
  { name: 'WhatsApp',  color: '#25D366' },
  { name: 'OpenAI',    color: '#10b981' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const wa = `https://wa.me/${contact.whatsapp.replace('+', '')}`

  return (
    <footer style={{ position: 'relative', overflow: 'hidden' }}>

      {/* Animated gradient background */}
      <div className="footer-aurora-bg" />

      {/* Animated top sweep line */}
      <div className="footer-top-line" />

      <div className="inner" style={{ paddingTop: 52, paddingBottom: 36, position: 'relative', zIndex: 1 }}>
        <div className="footer-grid">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
          >
            <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', width: 'fit-content' }}>
              <motion.div
                animate={{ boxShadow: ['0 0 10px rgba(0,102,255,0.3)', '0 0 22px rgba(0,212,255,0.5)', '0 0 10px rgba(0,102,255,0.3)'] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                  width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                  background: 'linear-gradient(135deg, #0066ff, #00d4ff)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <Zap size={15} style={{ color: '#fff', fill: '#fff' }} />
              </motion.div>
              <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em' }}>
                <span className="gradient-text">Apt</span>
                <span style={{ color: '#fff' }}>ux</span>
              </span>
            </a>

            <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.7, maxWidth: 230 }}>
              Automatizamos procesos con IA para que tu negocio escale sin límites.
            </p>

            {/* Live status */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, width: 'fit-content' }}>
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', flexShrink: 0, boxShadow: '0 0 6px #10b981' }}
              />
              <span style={{ fontSize: 12, color: '#475569', fontWeight: 500 }}>Sistemas activos</span>
            </div>

            {/* Tech stack chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
              {TECH.map((t) => (
                <span key={t.name} style={{
                  padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 600,
                  color: t.color,
                  background: `${t.color}12`,
                  border: `1px solid ${t.color}25`,
                }}>
                  {t.name}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <p style={{ fontSize: 11, fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
              Navegación
            </p>
            {nav.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                style={{ fontSize: 14, color: '#475569', textDecoration: 'none', transition: 'color 0.2s, padding-left 0.2s', width: 'fit-content', display: 'block' }}
                onMouseEnter={e => { e.currentTarget.style.color = NAV_COLORS[i]; e.currentTarget.style.paddingLeft = '6px' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.paddingLeft = '0' }}
              >
                {item.label}
              </a>
            ))}

            <a href={contact.portal} target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#334155', textDecoration: 'none', transition: 'color 0.2s', marginTop: 8 }}
              onMouseEnter={e => { e.currentTarget.style.color = '#00d4ff' }}
              onMouseLeave={e => { e.currentTarget.style.color = '#334155' }}
            >
              <ExternalLink size={12} />
              Portal clientes
            </a>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <p style={{ fontSize: 11, fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
              Contacto
            </p>
            <a href={`mailto:${contact.email}`}
              style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#475569', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#00d4ff' }}
              onMouseLeave={e => { e.currentTarget.style.color = '#475569' }}
            >
              <Mail size={14} />
              {contact.email}
            </a>
            <a href={wa} target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#475569', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#25D366' }}
              onMouseLeave={e => { e.currentTarget.style.color = '#475569' }}
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>
          </motion.div>

        </div>

        {/* Bottom bar */}
        <div className="footer-bottom" style={{ marginTop: 40 }}>
          <p style={{ fontSize: 12, color: '#1e293b' }}>© {year} Aptux. Todos los derechos reservados.</p>
          <p style={{ fontSize: 12, color: '#1e293b' }}>Automatización con IA para pymes</p>
        </div>
      </div>
    </footer>
  )
}
