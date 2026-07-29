'use client'

import { useEffect, useRef } from 'react'

export function CursorGlowBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const mouse = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const target = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()

    window.addEventListener('resize', resizeCanvas)

    const handleMouseMove = (e: MouseEvent) => {
      target.current.x = e.clientX
      target.current.y = e.clientY
    }

    window.addEventListener('mousemove', handleMouseMove)

    let animationFrame: number

    const animate = () => {
      // Smooth easing
      mouse.current.x += (target.current.x - mouse.current.x) * 0.9
      mouse.current.y += (target.current.y - mouse.current.y) * 0.9

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const gradient = ctx.createRadialGradient(
        mouse.current.x,
        mouse.current.y,
        0,
        mouse.current.x,
        mouse.current.y,
        170
      )

      gradient.addColorStop(0, 'rgba(255,255,255,0.08)')
      gradient.addColorStop(0.35, 'rgba(255,255,255,0.04)')
      gradient.addColorStop(0.7, 'rgba(255,255,255,0.01)')

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
    />
  )
}