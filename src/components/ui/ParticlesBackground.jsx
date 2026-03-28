import { useEffect, useRef } from 'react'

// Interactive dot grid — ambient wave animation + mouse proximity effects
// Adapted from InteractiveGrid (21st.dev), Aptux palette
export function ParticlesBackground({ dotDistance = 38, dotRadius = 1.5, minProximity = 180 }) {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const dotsRef = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const minProxSq = minProximity * minProximity

    const buildDots = (w, h) => {
      const dots = []
      for (let x = 0; x < w + dotDistance; x += dotDistance) {
        for (let y = 0; y < h + dotDistance; y += dotDistance) {
          dots.push({ x, y })
        }
      }
      dotsRef.current = dots
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      buildDots(canvas.width, canvas.height)
    }
    resize()

    const onMouse = (e) => { mouseRef.current = { x: e.clientX, y: e.clientY } }
    const onLeave = () => { mouseRef.current = { x: -9999, y: -9999 } }
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', resize)

    let raf
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      const now = performance.now() / 1000

      for (const dot of dotsRef.current) {
        const dx = dot.x - mx
        const dy = dot.y - my
        const distSq = dx * dx + dy * dy

        if (distSq < minProxSq) {
          // Mouse proximity — glow + line to cursor
          const t = 1 - distSq / minProxSq              // 0..1
          const brightness = 18 + t * 62                // 18%..80%
          const hue = 210 + (dot.x / canvas.width) * 65 // blue → electric → purple

          ctx.beginPath()
          ctx.arc(dot.x, dot.y, dotRadius + t * 2.5, 0, Math.PI * 2)
          ctx.fillStyle = `hsl(${hue}, 95%, ${brightness}%)`
          ctx.fill()

          if (t > 0.05) {
            ctx.beginPath()
            ctx.moveTo(dot.x, dot.y)
            ctx.lineTo(mx, my)
            ctx.strokeStyle = `hsla(${hue}, 90%, 60%, ${t * 0.22})`
            ctx.lineWidth = t * 0.8
            ctx.stroke()
          }
        } else {
          // Ambient wave 1 — slow diagonal breath across the grid
          const phase1 = (dot.x * 0.55 + dot.y * 0.32) * 0.035
          const wave1 = 0.5 + 0.5 * Math.sin(now * 0.4 + phase1)

          // Ambient wave 2 — faster horizontal ripple
          const phase2 = dot.x * 0.025 - now * 1.1
          const wave2 = Math.max(0, Math.sin(phase2)) ** 2   // 0..1, only positive peaks

          const combined = wave1 * 0.7 + wave2 * 0.55        // blend both waves
          const opacity = 0.05 + combined * 0.22             // 0.05..0.27
          const r = dotRadius * (0.6 + combined * 0.8)       // 0.9px..2.1px

          // Tint blue/electric at peaks
          const isBright = combined > 0.7
          const color = isBright
            ? `rgba(80,180,255,${opacity})`
            : `rgba(255,255,255,${opacity})`

          ctx.beginPath()
          ctx.arc(dot.x, dot.y, r, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.fill()
        }
      }

      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', resize)
    }
  }, [dotDistance, dotRadius, minProximity])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  )
}
