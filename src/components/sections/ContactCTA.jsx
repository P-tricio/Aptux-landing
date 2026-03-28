import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Send, ArrowRight, CheckCircle } from 'lucide-react'
import { SpotlightCard } from '../ui/SpotlightCard'
import { AuroraButton } from '../ui/AuroraButton'
import { contact } from '../../data/site'

const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.09)',
  borderRadius: 10,
  padding: '11px 14px',
  fontSize: 14,
  color: '#fff',
  outline: 'none',
  transition: 'border-color 0.2s, background 0.2s',
  boxSizing: 'border-box',
  fontFamily: 'inherit',
}

const labelStyle = {
  fontSize: 12, color: '#64748b', fontWeight: 600,
  display: 'block', marginBottom: 6,
}

export default function ContactCTA() {
  const [form, setForm] = useState({ nombre: '', email: '', empresa: '', mensaje: '' })
  const [sent, setSent] = useState(false)
  const wa = `https://wa.me/${contact.whatsapp.replace('+', '')}`

  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault()
    const text = encodeURIComponent(`Hola, soy ${form.nombre} de ${form.empresa}.\n\n${form.mensaje}\n\nEmail: ${form.email}`)
    window.open(`${wa}?text=${text}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const focusInput = (e) => {
    e.target.style.borderColor = 'rgba(0,102,255,0.5)'
    e.target.style.background = 'rgba(0,102,255,0.06)'
  }
  const blurInput = (e) => {
    e.target.style.borderColor = 'rgba(255,255,255,0.09)'
    e.target.style.background = 'rgba(255,255,255,0.04)'
  }

  return (
    <section id="contacto" className="section-py" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Bottom glow */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: 900, height: 350, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(0,102,255,0.09) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="inner" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 52 }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: '#00d4ff', textTransform: 'uppercase', marginBottom: 16 }}>
            Empezar ahora
          </div>
          <h2 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 16 }}>
            <span style={{ color: '#fff' }}>¿Listo para </span>
            <span className="gradient-text">escalar?</span>
          </h2>
          <p style={{ fontSize: 16, color: '#64748b', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
            Cuéntanos tu situación y te mostramos en una llamada de 30 min qué podemos automatizar en tu empresa.
          </p>
        </motion.div>

        <div className="grid-1-2">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SpotlightCard
              spotlightColor="rgba(0,102,255,0.12)"
              style={{
                background: 'rgba(10,10,15,0.65)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 20,
              }}
            >
              <form onSubmit={handleSubmit} style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={labelStyle}>Nombre</label>
                    <input name="nombre" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })}
                      required placeholder="Tu nombre" style={inputStyle}
                      onFocus={focusInput} onBlur={blurInput} />
                  </div>
                  <div>
                    <label style={labelStyle}>Empresa</label>
                    <input name="empresa" value={form.empresa} onChange={e => setForm({ ...form, empresa: e.target.value })}
                      placeholder="Tu empresa" style={inputStyle}
                      onFocus={focusInput} onBlur={blurInput} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input name="email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    required placeholder="tu@empresa.com" style={inputStyle}
                    onFocus={focusInput} onBlur={blurInput} />
                </div>
                <div>
                  <label style={labelStyle}>¿Qué quieres automatizar?</label>
                  <textarea name="mensaje" value={form.mensaje} onChange={e => setForm({ ...form, mensaje: e.target.value })}
                    required rows={4}
                    placeholder="Describe brevemente tu proceso o el problema que quieres resolver..."
                    style={{ ...inputStyle, resize: 'none' }}
                    onFocus={focusInput} onBlur={blurInput} />
                </div>
                <AuroraButton type="submit" variant="primary" style={{ width: '100%' }}>
                  {sent
                    ? <><CheckCircle size={16} /><span>Redirigiendo a WhatsApp...</span></>
                    : <><Send size={16} /><span>Enviar por WhatsApp</span></>
                  }
                </AuroraButton>
                <p style={{ fontSize: 12, color: '#334155', textAlign: 'center' }}>
                  El formulario abre WhatsApp con tu mensaje listo para enviar.
                </p>
              </form>
            </SpotlightCard>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            {/* WhatsApp */}
            <SpotlightCard spotlightColor="rgba(37,211,102,0.1)"
              style={{ background: 'rgba(10,10,15,0.65)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16 }}>
              <a href={wa} target="_blank" rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px', textDecoration: 'none' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, flexShrink: 0, background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MessageCircle size={22} style={{ color: '#25D366' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 700, color: '#fff', fontSize: 15, marginBottom: 4 }}>WhatsApp directo</p>
                  <p style={{ fontSize: 13, color: '#64748b' }}>Respuesta en menos de 2h en horario laboral</p>
                </div>
                <ArrowRight size={16} style={{ color: '#334155', flexShrink: 0 }} />
              </a>
            </SpotlightCard>

            {/* Email */}
            <SpotlightCard spotlightColor="rgba(0,212,255,0.1)"
              style={{ background: 'rgba(10,10,15,0.65)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16 }}>
              <a href={`mailto:${contact.email}`}
                style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px', textDecoration: 'none' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, flexShrink: 0, background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Send size={18} style={{ color: '#00d4ff' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 700, color: '#fff', fontSize: 15, marginBottom: 4 }}>{contact.email}</p>
                  <p style={{ fontSize: 13, color: '#64748b' }}>Para proyectos o consultas detalladas</p>
                </div>
                <ArrowRight size={16} style={{ color: '#334155', flexShrink: 0 }} />
              </a>
            </SpotlightCard>

            {/* Por qué Aptux */}
            <div style={{
              padding: 24, borderRadius: 16,
              background: 'rgba(10,10,15,0.5)', backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(0,102,255,0.12)',
            }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 16 }}>¿Por qué Aptux?</p>
              {[
                'Sin largos contratos — empezamos con un piloto',
                'Implementación en días, no en meses',
                'Soporte y monitoreo incluidos 24/7',
              ].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00d4ff', marginTop: 5, flexShrink: 0 }} />
                  <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.65 }}>{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
