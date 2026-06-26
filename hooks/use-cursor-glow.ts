'use client'

import { useEffect, useRef } from 'react'

export function useCursorGlow() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      container.style.setProperty('--mouse-x', `${clientX}px`)
      container.style.setProperty('--mouse-y', `${clientY}px`)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return containerRef
}
