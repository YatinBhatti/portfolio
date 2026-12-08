import { Canvas } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'

// Creates the 3D scene when it gets close to the screen, and stops
// continuous rendering again once it scrolls away.
const LazyCanvas = ({ children, frameloop = 'always', ...props }) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setMounted(true)
    }, { rootMargin: '200px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="w-full h-full">
      {mounted && (
        <Canvas
          {...props}
          dpr={[1, 1.5]}
          frameloop={frameloop === 'always' && !visible ? 'never' : frameloop}
        >
          {children}
        </Canvas>
      )}
    </div>
  )
}

export default LazyCanvas
