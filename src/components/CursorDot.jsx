import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// elements that make the dot grow
const HOVER_TARGETS = 'a, button, .cta-wrapper'

const CursorDot = () => {
  const dotRef = useRef(null)

  useEffect(() => {
    // mouse and trackpad only, touch screens have no pointer to follow
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const dot = dotRef.current
    const moveX = gsap.quickTo(dot, 'x', { duration: 0.15, ease: 'power3' })
    const moveY = gsap.quickTo(dot, 'y', { duration: 0.15, ease: 'power3' })

    const onMove = (e) => {
      moveX(e.clientX)
      moveY(e.clientY)
      dot.classList.add('visible')
    }
    const onOver = (e) => {
      dot.classList.toggle('grow', Boolean(e.target.closest(HOVER_TARGETS)))
    }
    const onLeave = () => dot.classList.remove('visible')

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
}

export default CursorDot
