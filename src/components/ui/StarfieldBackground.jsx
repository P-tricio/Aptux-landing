import { useEffect, useRef } from 'react'

// Adapted from Starfield (21st.dev starfield-1) — hyperspace flying stars
// Fills the entire screen. Mouse adjusts parallax origin.
export function StarfieldBackground({
  quantity = 480,
  speed = 0.7,
  mouseAdjust = true,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    // Reduce star count on mobile
    const isMobile = window.innerWidth < 640
    const count = isMobile ? Math.floor(quantity * 0.45) : quantity
    const actualSpeed = isMobile ? speed * 0.45 : speed
    const ratio = count / 2

    const sd = {
      w: 0, h: 0, x: 0, y: 0, z: 0,
      stars: [],
      colorRatio: 0,
    }
    const cursor = { x: 0, y: 0 }
    const mouse = { x: 0, y: 0 }

    const measure = () => {
      sd.w = canvas.width = window.innerWidth
      sd.h = canvas.height = window.innerHeight
      sd.x = sd.w / 2
      sd.y = sd.h / 2
      sd.z = (sd.w + sd.h) / 2
      sd.colorRatio = 1 / sd.z
      if (cursor.x === 0) cursor.x = sd.x
      if (cursor.y === 0) cursor.y = sd.y
      if (mouse.x === 0) mouse.x = cursor.x - sd.x
      if (mouse.y === 0) mouse.y = cursor.y - sd.y
    }

    const spawnStars = () => {
      sd.stars = Array.from({ length: count }, () => [
        Math.random() * sd.w * 2 - sd.x * 2,   // x offset from center
        Math.random() * sd.h * 2 - sd.y * 2,   // y offset from center
        Math.round(Math.random() * sd.z),        // depth z
        0, 0, 0, 0,                              // px, py, ox, oy
        true,                                    // visible
      ])
    }

    // Aptux star colors: electric blue, light blue, white-blue, purple
    const COLORS = [
      'rgba(100,190,255,',
      'rgba(150,210,255,',
      'rgba(200,230,255,',
      'rgba(160,120,255,',
      'rgba(80,160,255,',
    ]
    const starColors = Array.from({ length: count }, () =>
      COLORS[Math.floor(Math.random() * COLORS.length)]
    )

    let raf
    const tick = () => {
      mouse.x += ((cursor.x - sd.x) / 1 - mouse.x) * 0.08
      mouse.y += ((cursor.y - sd.y) / 1 - mouse.y) * 0.08

      ctx.fillStyle = 'rgba(5,5,8,0.25)'
      ctx.fillRect(0, 0, sd.w, sd.h)

      sd.stars = sd.stars.map((s, i) => {
        const ns = [...s]
        ns[8] = true          // reset visible
        ns[5] = ns[3]         // save prev px
        ns[6] = ns[4]         // save prev py

        ns[0] += mouse.x >> 4
        ns[1] += mouse.y >> 4

        // Wrap x
        if (ns[0] > sd.x * 2) { ns[0] -= sd.w * 2; ns[8] = false }
        if (ns[0] < -sd.x * 2) { ns[0] += sd.w * 2; ns[8] = false }
        // Wrap y
        if (ns[1] > sd.y * 2) { ns[1] -= sd.h * 2; ns[8] = false }
        if (ns[1] < -sd.y * 2) { ns[1] += sd.h * 2; ns[8] = false }

        ns[2] -= actualSpeed
        if (ns[2] > sd.z) { ns[2] -= sd.z; ns[8] = false }
        if (ns[2] < 0) { ns[2] += sd.z; ns[8] = false }

        ns[3] = sd.x + (ns[0] / ns[2]) * ratio
        ns[4] = sd.y + (ns[1] / ns[2]) * ratio

        // Draw streak
        if (ns[5] > 0 && ns[5] < sd.w && ns[6] > 0 && ns[6] < sd.h && ns[8]) {
          const bright = 1 - sd.colorRatio * ns[2]
          const lw = bright * 2.2
          const alpha = 0.3 + bright * 0.7

          ctx.lineWidth = lw
          ctx.beginPath()
          ctx.moveTo(ns[5], ns[6])
          ctx.lineTo(ns[3], ns[4])
          ctx.strokeStyle = `${starColors[i]}${alpha.toFixed(2)})`
          ctx.stroke()
        }

        return ns
      })

      raf = requestAnimationFrame(tick)
    }

    measure()
    spawnStars()
    tick()

    const onResize = () => { measure(); spawnStars() }
    window.addEventListener('resize', onResize)

    const onMouse = (e) => {
      if (mouseAdjust && !isMobile) { cursor.x = e.clientX; cursor.y = e.clientY }
    }
    window.addEventListener('mousemove', onMouse)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouse)
    }
  }, [quantity, speed, mouseAdjust])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    />
  )
}
