'use client'

import { useRef, useEffect } from 'react'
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
  width = 620,
  height = 760,
  pixelSize = 8,
}: PixelDissolveImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { scrollY } = useScroll()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new window.Image()
    img.src = src

    img.onload = () => {
      canvas.width = width
      canvas.height = height

      const cols = Math.ceil(width / pixelSize)
      const rows = Math.ceil(height / pixelSize)

      // Pre-generate random order (prevents flicker)
      const pixels = []

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          pixels.push({
            x: x * pixelSize,
            y: y * pixelSize,
            r: Math.random(),
          })
        }
      }

      pixels.sort((a, b) => a.r - b.r)

      const render = () => {
        const progress = Math.min(scrollY.get() / 450, 1)

        ctx.clearRect(0, 0, width, height)

        ctx.drawImage(img, 0, 0, width, height)

        const dissolveCount = Math.floor(
          pixels.length * progress
        )

        ctx.save()

        for (let i = 0; i < dissolveCount; i++) {
          const p = pixels[i]

          ctx.fillStyle = `rgba(124,58,237,${
            0.18 + progress * 0.45
          })`

          ctx.fillRect(
            p.x,
            p.y,
            pixelSize,
            pixelSize
          )
        }

        ctx.restore()

        requestAnimationFrame(render)
      }

      render()
    }
  }, [scrollY, src, width, height, pixelSize])

  return (
    <div
      className="
      relative
      overflow-visible
      select-none
      "
    >
      <canvas
        ref={canvasRef}
        className="
        h-auto
        w-full
        rounded-3xl
        drop-shadow-[0_40px_120px_rgba(124,58,237,.35)]
        "
        style={{
          maxWidth: width,
        }}
      />

      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority
        className="hidden"
      />
    </div>
  )
}