'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  // Simulate smooth loading progress - 0 to 100
  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        setIsLoading(false)
      }, 300)
      return
    }

    // Smooth progressive intervals
    const interval = setInterval(() => {
      setProgress((prev) => {
        const increment = Math.random() * 15 + 5 // 5-20% per tick
        const newProgress = Math.min(prev + increment, 99.5) // Cap at 99.5
        return newProgress
      })
    }, 200)

    return () => clearInterval(interval)
  }, [progress])

  // Final push to 100 after 3 seconds
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (progress < 100) {
        setProgress(100)
      }
    }, 3000)
    return () => clearTimeout(timeout)
  }, [progress])

  if (!isLoading) return null

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
    >
      {/* Subtle grid texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent),
                          linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Ambient glows - extremely subtle */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.02) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.02) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Liquid Fill Text */}
        <div className="mb-16">
          <svg viewBox="0 0 800 200" width="800" height="200" className="drop-shadow-2xl">
            {/* Define clip path for liquid fill */}
            <defs>
              <clipPath id="textClip">
                <text
                  x="50%"
                  y="50%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fontSize="120"
                  fontWeight="900"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  letterSpacing="-2"
                >
                  HARSH JHA
                </text>
              </clipPath>

              {/* Animated wave pattern */}
              <pattern id="liquid" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <defs>
                  <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#a78bfa" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M0,50 Q25,30 50,50 T100,50"
                  fill="none"
                  stroke="url(#liquidGradient)"
                  strokeWidth="100"
                  initial={{ y: 0 }}
                  animate={{ y: [-20, 0, -20] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ filter: 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.4))' }}
                />
              </pattern>
            </defs>

            {/* Text outline */}
            <text
              x="50%"
              y="50%"
              dominantBaseline="middle"
              textAnchor="middle"
              fontSize="120"
              fontWeight="900"
              fontFamily="system-ui, -apple-system, sans-serif"
              letterSpacing="-2"
              fill="none"
              stroke="rgba(255, 255, 255, 0.15)"
              strokeWidth="2"
              opacity="0.8"
            >
              HARSH JHA
            </text>

            {/* Animated liquid fill */}
            <motion.g clipPath="url(#textClip)">
              <motion.rect
                x="0"
                y="200"
                width="800"
                height="200"
                fill="#8b5cf6"
                initial={{ y: 200 }}
                animate={{ y: 200 - (progress * 2) }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />

              {/* Wave effect on top of liquid */}
              <motion.path
                d="M0,50 Q25,30 50,50 T100,50 T150,50 T200,50 T250,50 T300,50 T350,50 T400,50 T450,50 T500,50 T550,50 T600,50 T650,50 T700,50 T750,50 T800,50"
                fill="rgba(168, 85, 247, 0.3)"
                initial={{ x: 0 }}
                animate={{ x: [0, 100, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                style={{
                  transform: `translateY(${200 - progress * 2}px)`,
                }}
              />
            </motion.g>
          </svg>
        </div>

        {/* Loading Progress */}
        <div className="w-64 space-y-3">
          {/* Progress text */}
          <div className="text-center">
            <span className="text-sm font-mono text-gray-500 tracking-wider">
              loading... <span className="text-purple-400 font-medium">{Math.floor(progress)}%</span>
            </span>
          </div>

          {/* Progress bar - thin and elegant */}
          <div className="h-0.5 bg-gray-900/50 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-600 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
