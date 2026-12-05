import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

export interface ScrollFrameCanvasHandle {
  setProgress: (progress: number) => void
}

interface ScrollFrameCanvasProps {
  folder: string
  frameCount: number
  fit?: 'cover' | 'contain'
  className?: string
  posterSrc?: string
  eager?: boolean
}

function frameUrl(folder: string, indexZeroBased: number): string {
  const num = String(indexZeroBased + 1).padStart(3, '0')
  return `${folder}/f${num}.webp`
}

export const ScrollFrameCanvas = forwardRef<ScrollFrameCanvasHandle, ScrollFrameCanvasProps>(
  function ScrollFrameCanvas(
    { folder, frameCount, fit = 'cover', className = '', posterSrc, eager = false },
    ref,
  ) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const framesRef = useRef<(HTMLImageElement | null)[]>([])
    const targetIdxRef = useRef(0)
    const lastDrawnIdxRef = useRef(-1)

    const drawImageToCanvas = (img: HTMLImageElement) => {
      const canvas = canvasRef.current
      if (!canvas || !img.naturalWidth || !img.naturalHeight) return
      const ctx = canvas.getContext('2d', { alpha: false })
      if (!ctx) return

      const cw = canvas.width
      const ch = canvas.height
      if (!cw || !ch) return

      const iw = img.naturalWidth
      const ih = img.naturalHeight
      const scale =
        fit === 'cover' ? Math.max(cw / iw, ch / ih) : Math.min(cw / iw, ch / ih)
      const dw = iw * scale
      const dh = ih * scale
      const dx = (cw - dw) * 0.5
      const dy = (ch - dh) * 0.5

      ctx.fillStyle = '#040D08'
      ctx.fillRect(0, 0, cw, ch)
      ctx.drawImage(img, dx, dy, dw, dh)
    }

    const renderNearest = (force = false) => {
      const target = Math.max(0, Math.min(frameCount - 1, targetIdxRef.current))
      const frames = framesRef.current

      let bestIdx = -1
      if (frames[target]?.complete && frames[target]?.naturalWidth) {
        bestIdx = target
      } else {
        for (let offset = 1; offset < frameCount; offset++) {
          const left = target - offset
          if (left >= 0 && frames[left]?.complete && frames[left]?.naturalWidth) {
            bestIdx = left
            break
          }
          const right = target + offset
          if (right < frameCount && frames[right]?.complete && frames[right]?.naturalWidth) {
            bestIdx = right
            break
          }
        }
      }

      if (bestIdx === -1) return
      if (!force && bestIdx === lastDrawnIdxRef.current) return
      const img = frames[bestIdx]
      if (img) {
        drawImageToCanvas(img)
        lastDrawnIdxRef.current = bestIdx
      }
    }

    useImperativeHandle(
      ref,
      () => ({
        setProgress: (progress: number) => {
          const clamped = Math.max(0, Math.min(1, progress))
          const idx = Math.round(clamped * (frameCount - 1))
          if (idx !== targetIdxRef.current) {
            targetIdxRef.current = idx
            renderNearest(false)
          }
        },
      }),
      [frameCount, fit],
    )

    // Keep canvas sharp & properly sized across desktop & mobile orientation changes
    useEffect(() => {
      const canvas = canvasRef.current
      if (!canvas) return

      const syncSize = () => {
        const rect = canvas.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
        const nextW = Math.round(rect.width * dpr)
        const nextH = Math.round(rect.height * dpr)
        if (canvas.width !== nextW || canvas.height !== nextH) {
          canvas.width = nextW
          canvas.height = nextH
          renderNearest(true)
        }
      }

      syncSize()
      const ro = new ResizeObserver(syncSize)
      ro.observe(canvas)
      return () => ro.disconnect()
    }, [frameCount, fit])

    // Interleaved progressive frame loader (instant frame 0 -> keyframes -> full 80-frame sequence)
    useEffect(() => {
      let cancelled = false
      const frames: (HTMLImageElement | null)[] = new Array(frameCount).fill(null)
      framesRef.current = frames
      lastDrawnIdxRef.current = -1

      // Build interleaved load order: frame 0, then every 8th, every 4th, every 2nd, then all remaining
      const seen = new Set<number>()
      const queue: number[] = []
      const pushIdx = (i: number) => {
        if (i >= 0 && i < frameCount && !seen.has(i)) {
          seen.add(i)
          queue.push(i)
        }
      }
      pushIdx(0)
      pushIdx(frameCount - 1)
      for (const step of [8, 4, 2, 1]) {
        for (let i = 0; i < frameCount; i += step) {
          pushIdx(i)
        }
      }

      let cursor = 0
      const concurrency = eager ? 6 : 4

      const loadNext = () => {
        if (cancelled || cursor >= queue.length) return
        const idx = queue[cursor++]
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          if (cancelled) return
          frames[idx] = img
          // Immediately paint frame 0 or any newly loaded frame closer to current scroll target
          if (idx === 0 || Math.abs(idx - targetIdxRef.current) <= Math.abs(lastDrawnIdxRef.current - targetIdxRef.current) || lastDrawnIdxRef.current === -1) {
            renderNearest(true)
          }
          loadNext()
        }
        img.onerror = () => {
          if (!cancelled) loadNext()
        }
        img.src = frameUrl(folder, idx)
      }

      // Kick off frame 0 first, then parallel stream
      const startLoading = () => {
        for (let w = 0; w < concurrency; w++) {
          loadNext()
        }
      }

      if (eager) {
        startLoading()
      } else {
        const timer = window.setTimeout(startLoading, 350)
        return () => {
          cancelled = true
          window.clearTimeout(timer)
        }
      }

      return () => {
        cancelled = true
      }
    }, [folder, frameCount, eager])

    const fallback = posterSrc ?? frameUrl(folder, 0)

    return (
      <div className={`relative h-full w-full overflow-hidden ${className}`}>
        {/* Instant zero-flash poster behind canvas before first canvas frame paints */}
        <img
          src={fallback}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full ${
            fit === 'cover' ? 'object-cover' : 'object-contain'
          }`}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="relative z-10 block h-full w-full"
        />
      </div>
    )
  },
)
