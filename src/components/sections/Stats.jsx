import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { stats } from '../../data/site'

function useCounter(target, inView) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView || target === 0) { setVal(target); return }
    const dur = 1600
    const step = target / (dur / 16)
    let cur = 0
    const id = setInterval(() => {
      cur += step
      if (cur >= target) { setVal(target); clearInterval(id) }
      else setVal(Math.floor(cur))
    }, 16)
    return () => clearInterval(id)
  }, [inView, target])
  return val
}

function StatItem({ stat, i }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const val = useCounter(stat.value, inView)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      style={{ padding: '36px 20px', textAlign: 'center' }}
    >
      <div className="gradient-text" style={{
        fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
        lineHeight: 1, marginBottom: 10, fontVariantNumeric: 'tabular-nums',
      }}>
        {stat.prefix}{val}{stat.suffix}
      </div>
      <p style={{ fontSize: 12, color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.09em' }}>
        {stat.label}
      </p>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section id="resultados" className="section-py" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: 700, height: 700, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,102,255,0.06) 0%, rgba(139,92,246,0.04) 40%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="inner" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <div style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: '#00d4ff', textTransform: 'uppercase', marginBottom: 16 }}>
            Resultados reales
          </div>
          <h2 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            <span style={{ color: '#fff' }}>Lo que consiguen </span>
            <span className="gradient-text">nuestros clientes</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="stats-grid glass"
          style={{ borderRadius: 20, overflow: 'hidden' }}
        >
          {stats.map((s, i) => (
            <StatItem key={s.label} stat={s} i={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
