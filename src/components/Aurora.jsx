import { useEffect, useRef } from 'react'

// Ambient background: a slow aurora of soft light (rendered at low resolution
// and upscaled, so it stays smooth and cheap) plus a sparse drifting network.
// Static for reduced motion, paused while the tab is hidden.
const BLOBS = [
  { c: [38, 86, 190], a: 0.5, r: 0.55, sx: 0.00011, sy: 0.00009, ox: 0.25, oy: 0.2 },
  { c: [24, 140, 150], a: 0.38, r: 0.5, sx: 0.00008, sy: 0.00013, ox: 0.75, oy: 0.35 },
  { c: [92, 56, 170], a: 0.42, r: 0.6, sx: 0.00012, sy: 0.00007, ox: 0.5, oy: 0.8 },
  { c: [20, 60, 120], a: 0.35, r: 0.45, sx: 0.00007, sy: 0.00011, ox: 0.1, oy: 0.75 },
]

export default function Aurora() {
  const glow = useRef(null)
  const net = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const g = glow.current
    const n = net.current
    const gc = g.getContext('2d')
    const nc = n.getContext('2d')
    let W = 0, H = 0, raf = 0, last = 0
    const pts = []

    const resize = () => {
      W = window.innerWidth
      H = window.innerHeight
      g.width = Math.ceil(W / 8)
      g.height = Math.ceil(H / 8)
      n.width = W
      n.height = H
      const count = Math.round(Math.min(70, (W * H) / 22000))
      while (pts.length < count) pts.push({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.00002, vy: (Math.random() - 0.5) * 0.00002, s: Math.random() })
      pts.length = count
      draw(performance.now())
    }

    const draw = (t) => {
      gc.globalCompositeOperation = 'source-over'
      gc.fillStyle = '#07080b'
      gc.fillRect(0, 0, g.width, g.height)
      gc.globalCompositeOperation = 'screen'
      for (const b of BLOBS) {
        const x = (b.ox + Math.sin(t * b.sx * 6.28) * 0.18) * g.width
        const y = (b.oy + Math.cos(t * b.sy * 6.28) * 0.16) * g.height
        const r = b.r * Math.max(g.width, g.height)
        const gr = gc.createRadialGradient(x, y, 0, x, y, r)
        gr.addColorStop(0, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${b.a * 0.4})`)
        gr.addColorStop(1, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},0)`)
        gc.fillStyle = gr
        gc.fillRect(0, 0, g.width, g.height)
      }
      nc.clearRect(0, 0, W, H)
      const D = Math.min(190, W * 0.16)
      for (const p of pts) {
        p.x = (p.x + p.vx * 16 + 1) % 1
        p.y = (p.y + p.vy * 16 + 1) % 1
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const d = Math.hypot((a.x - b.x) * W, (a.y - b.y) * H)
          if (d < D) {
            nc.strokeStyle = `rgba(150,200,230,${(1 - d / D) * 0.09})`
            nc.lineWidth = 1
            nc.beginPath()
            nc.moveTo(a.x * W, a.y * H)
            nc.lineTo(b.x * W, b.y * H)
            nc.stroke()
          }
        }
        nc.fillStyle = `rgba(190,225,245,${0.18 + a.s * 0.25})`
        nc.beginPath()
        nc.arc(a.x * W, a.y * H, 0.8 + a.s * 0.9, 0, 6.283)
        nc.fill()
      }
    }

    const loop = (t) => {
      raf = requestAnimationFrame(loop)
      if (t - last < 33) return
      last = t
      draw(t)
    }
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduced) raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    if (!reduced) raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <div className="aurora" aria-hidden>
      <canvas ref={glow} className="aurora__glow" />
      <canvas ref={net} className="aurora__net" />
      <div className="aurora__vignette" />
      <div className="aurora__grain" />
    </div>
  )
}
