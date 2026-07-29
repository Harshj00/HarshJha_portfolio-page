'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        setIsLoading(false)
      }, 300)
      return () => clearTimeout(timeout)
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100
        const increment = Math.random() * 20 + 8
        return Math.min(prev + increment, 99.5)
      })
    }, 250)

    return () => clearInterval(interval)
  }, [progress])

  // Final push to 100%
  useEffect(() => {
    const timeout = setTimeout(() => {
      setProgress(100)
    }, 3000)
    return () => clearTimeout(timeout)
  }, [])

  if (!isLoading) return null

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      animate={{ opacity: isLoading ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent),
                          linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Extremely subtle ambient glows */}
      <div
        className="absolute top-0 right-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.015) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.01) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-12">
        {/* Liquid Fill Text with Real SVG Mask */}
        <div className="relative w-full h-48 flex items-center justify-center">
          <svg
            viewBox="0 0 1500 300"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
            className="max-w-3xl"
          >
            <defs>
              {/* Text mask for liquid */}
              <mask id="textMask">
                <text
                  x="50%"
                  y="50%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fontSize="120"
                  fontWeight="900"
                  fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
                  fill="white"
                  letterSpacing="-3"
                >
                  HARSH KUMAR JHA
                </text>
              </mask>

              {/* Gradient for liquid */}
              <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a78bfa" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#6d28d9" />
              </linearGradient>

              {/* Wave pattern for liquid surface */}
              <pattern id="wave" x="0" y="0" width="200" height="120" patternUnits="userSpaceOnUse">
                <path
                  d="M0,60 Q50,40 100,60 T200,60"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            {/* Text outline (always visible) */}
            <text
              x="50%"
              y="50%"
              dominantBaseline="middle"
              textAnchor="middle"
              fontSize="120"
              fontWeight="900"
              fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
              fill="none"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="2"
              letterSpacing="-3"
            >
              HARSH KUMAR JHA
            </text>

            {/* Liquid fill container */}
            <g mask="url(#textMask)">
              {/* Main liquid body */}
              <motion.rect
                x="0"
                y="0"
                width="1500"
                height="300"
                fill="url(#liquidGradient)"
                initial={{ y: 300 }}
                animate={{ y: 300 - (progress * 3) }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />

              {/* Wave effect on liquid surface */}
              <motion.g
                initial={{ y: 0 }}
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <path
                  d="M0,50 Q50,30 100,50 T200,50 T300,50 T400,50 T500,50 T600,50 T700,50 T800,50 T900,50 T1000,50"
                  fill="rgba(168, 85, 247, 0.2)"
                  style={{
                    filter: 'drop-shadow(0 1px 2px rgba(168, 85, 247, 0.1))',
                  }}
                />
              </motion.g>
            </g>

            {/* Glow effect inside filled text */}
            <g mask="url(#textMask)" opacity="0.5">
              <motion.ellipse
                cx="50%"
                cy="40%"
                rx="200"
                ry="100"
                fill="rgba(255, 255, 255, 0.2)"
                filter="blur(40px)"
                animate={{
                  cx: ['40%', '60%', '40%'],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </g>
          </svg>
        </div>

        {/* Loading Progress Info */}
        <div className="flex flex-col items-center space-y-4 w-80">
          {/* Loading text and percentage */}
          <div className="text-center space-y-1">
            <p className="text-xs tracking-widest text-gray-600 uppercase font-mono">
              loading...
            </p>
            <p className="text-2xl font-bold text-white">
              {Math.floor(progress)}%
            </p>
          </div>

          {/* Premium progress bar */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-600 via-purple-400 to-transparent"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
