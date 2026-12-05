import { useEffect, useRef } from 'react'

/**
 * Lightweight 60fps floating golden pollen & morning dew light motes.
 * Zero WebGL overhead — runs smoothly on budget Android phones and Intel UHD.
 * Automatically disabled when user prefers reduced motion.
 */
export function AmbientFieldCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let width = 0
    let height = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const count = width < 640 ? 20 : 38
    const motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.14 - Math.random() * 0.26,
      alpha: 0.18 + Math.random() * 0.45,
      gold: i % 3 !== 0,
      phase: Math.random() * Math.PI * 2,
    }))

    const tick = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      for (const m of motes) {
        m.x += m.vx + Math.sin(t * 0.0008 + m.phase) * 0.12
        m.y += m.vy
        if (m.y < -10) {
          m.y = height + 10
          m.x = Math.random() * width
        }
        if (m.x < -10) m.x = width + 10
        if (m.x > width + 10) m.x = -10

        const pulse = m.alpha * (0.65 + 0.35 * Math.sin(t * 0.002 + m.phase))
        ctx.beginPath()
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
        ctx.fillStyle = m.gold
          ? `rgba(229, 185, 86, ${pulse.toFixed(3)})`
          : `rgba(74, 222, 128, ${(pulse * 0.85).toFixed(3)})`
        ctx.fill()
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  )
}
