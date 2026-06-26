'use client'

import { useRef, useEffect, useState } from 'react'
import { useScroll } from 'framer-motion'
import Image from 'next/image'

interface PixelDissolveImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  pixelSize?: number
}

export function PixelDissolveImage({
  src,
  alt,
  width = 400,
  height = 500,
  pixelSize = 8,
}: PixelDissolveImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const [isVisible, setIsVisible] = useState(true)
  const { scrollY } = useScroll()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new window.Image()
    img.crossOrigin = 'anonymous'
    img.src = src

    img.onload = () => {
      const animate = () => {
        const scrollProgress = Math.min(scrollY.get() / 500, 1)
        
        // Clear canvas
        ctx.fillStyle = 'transparent'
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Draw original image first
        ctx.globalAlpha = 1 - scrollProgress * 0.7
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        ctx.globalAlpha = 1

        // Draw pixelated version based on scroll
        const pixelsToDissolve = Math.floor((canvas.width * canvas.height) / (pixelSize * pixelSize)) * scrollProgress

        for (let i = 0; i < pixelsToDissolve; i++) {
          const randomX = Math.floor(Math.random() * (canvas.width / pixelSize)) * pixelSize
          const randomY = Math.floor(Math.random() * (canvas.height / pixelSize)) * pixelSize

          // Get pixel color
          const imageData = ctx.getImageData(randomX, randomY, pixelSize, pixelSize)
          const data = imageData.data

          // Calculate average color
          let r = 0, g = 0, b = 0
          for (let j = 0; j < data.length; j += 4) {
            r += data[j]
            g += data[j + 1]
            b += data[j + 2]
          }
          const pixelCount = data.length / 4
          r = Math.floor(r / pixelCount)
          g = Math.floor(g / pixelCount)
          b = Math.floor(b / pixelCount)

          // Draw dissolving pixel with purple tint
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${1 - scrollProgress})`
          ctx.fillRect(randomX, randomY, pixelSize, pixelSize)

          // Add purple glow
          if (scrollProgress > 0.3) {
            ctx.fillStyle = `rgba(124, 58, 237, ${(scrollProgress - 0.3) * 0.5})`
            ctx.fillRect(randomX, randomY, pixelSize, pixelSize)
          }
        }

        requestAnimationFrame(animate)
      }

      animate()
    }
  }, [src, pixelSize, scrollY])

  return (
    <div ref={containerRef} className="relative inline-block">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="rounded-lg"
      />
      <Image
        ref={imageRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="absolute top-0 left-0 rounded-lg pointer-events-none"
        style={{ opacity: 0 }}
        priority
      />
    </div>
  )
}
