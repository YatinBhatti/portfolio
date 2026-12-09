import { useEffect } from 'react'

// Tracks the pointer inside any element with the "hue-card" class and
// passes its position to CSS (--mx, --my), which draws the coloured glow.
const CardGlow = () => {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const onMove = (e) => {
      const card = e.target.closest?.('.hue-card')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      card.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
  return null
}

export default CardGlow
