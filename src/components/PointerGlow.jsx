import { useEffect, useRef } from 'react'

const COLORS = ['124,196,255', '255,190,102', '255,150,196', '180,160,255']
const SPEEDS = [0.12, 0.07, 0.045, 0.03] // how quickly each blob follows
const STRENGTH = 0.47 // raise for stronger colour, lower for softer
const RADIUS = 220
const SCALE = 0.25 // drawn at quarter size: cheaper, and the blur hides it
const IDLE_MS = 3000 // stop animating after the pointer rests

const PointerGlow = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    // desktop only, and respect the reduced-motion setting
    const allowed =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!allowed) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const pointer = { x: 0, y: 0 }
    let blobs = null
    let frame = 0
    let lastMove = 0

    const draw = (time) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      blobs.forEach((blob, i) => {
        blob.x += (pointer.x - blob.x) * SPEEDS[i]
        blob.y += (pointer.y - blob.y) * SPEEDS[i]
        const angle = time / 900 + i * 1.57
        const x = blob.x + Math.cos(angle) * 90
        const y = blob.y + Math.sin(angle) * 70
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, RADIUS)
        gradient.addColorStop(0, `rgba(${COLORS[i]},${STRENGTH})`)
        gradient.addColorStop(1, `rgba(${COLORS[i]},0)`)
        ctx.fillStyle = gradient
        ctx.fillRect(x - RADIUS, y - RADIUS, RADIUS * 2, RADIUS * 2)
      })
      frame = time - lastMove < IDLE_MS ? requestAnimationFrame(draw) : 0
    }

    const resize = () => {
      canvas.width = window.innerWidth * SCALE
      canvas.height = window.innerHeight * SCALE
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0)
    }

    const onMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      lastMove = performance.now()
      blobs ??= COLORS.map(() => ({ ...pointer }))
      canvas.style.opacity = 1
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const onLeave = () => { canvas.style.opacity = 0 }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="pointer-glow" aria-hidden="true" />
}

export default PointerGlow
