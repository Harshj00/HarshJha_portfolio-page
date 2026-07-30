'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [displayProgress, setDisplayProgress] = useState(0)

  // Smooth easing-based progress animation (0-100% in ~1.8 seconds)
  useEffect(() => {
    if (isLoading) {
      const startTime = Date.now()
      const duration = 1800 // 1.8 seconds for 0-100%

      const animate = () => {
        const elapsed = Date.now() - startTime
        const rawProgress = Math.min((elapsed / duration) * 100, 100)

        // Easing curve: fast start, smooth middle, slow end
        let easedProgress
        if (rawProgress < 33) {
          // 0-33%: Fast (0.4s for 0-60%)
          easedProgress = (rawProgress / 33) * 60
        } else if (rawProgress < 66) {
          // 33-66%: Smooth (0.4s for 60-90%)
          const t = (rawProgress - 33) / 33
          easedProgress = 60 + t * 30
        } else {
          // 66-100%: Slow (0.4s for 90-100%)
          const t = (rawProgress - 66) / 34
          easedProgress = 90 + t * 10
        }

        setProgress(easedProgress)

        if (easedProgress < 100) {
          requestAnimationFrame(animate)
        } else {
          // Pause before exit
          setTimeout(() => {
            setIsLoading(false)
          }, 150)
        }
      }

      requestAnimationFrame(animate)
    }
  }, [isLoading])

  // Smooth display number interpolation
  useEffect(() => {
    if (displayProgress < progress) {
      const diff = progress - displayProgress
      const step = Math.max(1, diff / 8)
      const timer = setTimeout(() => {
        setDisplayProgress(Math.min(displayProgress + step, progress))
      }, 16)
      return () => clearTimeout(timer)
    }
  }, [progress, displayProgress])

  // Motion variants
  const containerVariants = {
    initial: { opacity: 1 },
    exit: {
      opacity: 0,
      scale: 1.18,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const contentVariants = {
    initial: { opacity: 1, scale: 1 },
    exit: {
      opacity: 0,
      scale: 1.05,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          variants={containerVariants}
          initial="initial"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
        >
          {/* Animated radial gradient background */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Subtle grid */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent),
                                linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)`,
                backgroundSize: '60px 60px',
              }}
            />

            {/* Animated ambient glows */}
            <motion.div
              className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full blur-3xl pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(168, 85, 247, 0.025) 0%, transparent 70%)',
              }}
              animate={{
                x: [0, 30, 0],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-1/3 left-1/3 w-80 h-80 rounded-full blur-3xl pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.015) 0%, transparent 70%)',
              }}
              animate={{
                x: [0, -25, 0],
                y: [0, 25, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          {/* Main content */}
          <motion.div
            variants={contentVariants}
            initial="initial"
            exit="exit"
            className="relative z-10 flex flex-col items-center justify-center space-y-16 px-4"
          >
            {/* Premium Liquid Fill Text - HERO TYPOGRAPHY */}
            <div className="relative w-full flex items-center justify-center">
              <svg
                viewBox="0 0 2000 400"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMid meet"
                className="w-full max-w-[90vw] h-auto"
                style={{ minHeight: '280px' }}
              >
                <defs>
                  {/* Text mask for liquid */}
                  <mask id="textMask">
                    <text
                      x="50%"
                      y="50%"
                      dominantBaseline="middle"
                      textAnchor="middle"
                      fontSize="180"
                      fontWeight="900"
                      fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
                      fill="white"
                      letterSpacing="8"
                    >
                      HARSH KUMAR JHA
                    </text>
                  </mask>

                  {/* Premium liquid gradient with more depth */}
                  <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a78bfa" />
                    <stop offset="35%" stopColor="#8b5cf6" />
                    <stop offset="70%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#6d28d9" />
                  </linearGradient>

                  {/* Secondary gradient for reflections */}
                  <linearGradient id="reflectionGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255, 255, 255, 0.15)" />
                    <stop offset="50%" stopColor="rgba(255, 255, 255, 0.05)" />
                    <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                  </linearGradient>

                  {/* Shimmer gradient */}
                  <linearGradient id="shimmerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
                    <stop offset="50%" stopColor="rgba(255, 255, 255, 0.4)" />
                    <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                  </linearGradient>
                </defs>

                {/* Text outline (always visible, crisp borders) */}
                <text
                  x="50%"
                  y="50%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fontSize="180"
                  fontWeight="900"
                  fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.15)"
                  strokeWidth="2.5"
                  letterSpacing="8"
                  paintOrder="stroke"
                >
                  HARSH KUMAR JHA
                </text>

                {/* Main liquid fill container */}
                <g mask="url(#textMask)">
                  {/* Base liquid body - fills based on progress */}
                  <motion.rect
                    x="0"
                    y="0"
                    width="2000"
                    height="400"
                    fill="url(#liquidGradient)"
                    initial={{ y: 400 }}
                    animate={{ y: Math.max(0, 400 - progress * 4) }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />

                  {/* Wave layer 1 - Primary waves */}
                  <motion.path
                    d="M0,180 Q125,140 250,180 T500,180 T750,180 T1000,180 T1250,180 T1500,180 T1750,180 T2000,180 L2000,200 Q1875,240 1750,200 T1500,200 T1250,200 T1000,200 T750,200 T500,200 T250,200 T0,200 Z"
                    fill="rgba(168, 85, 247, 0.3)"
                    style={{ filter: 'drop-shadow(0 2px 4px rgba(168, 85, 247, 0.15))' }}
                    animate={{
                      d: [
                        'M0,180 Q125,140 250,180 T500,180 T750,180 T1000,180 T1250,180 T1500,180 T1750,180 T2000,180 L2000,200 Q1875,240 1750,200 T1500,200 T1250,200 T1000,200 T750,200 T500,200 T250,200 T0,200 Z',
                        'M0,175 Q125,135 250,175 T500,175 T750,175 T1000,175 T1250,175 T1500,175 T1750,175 T2000,175 L2000,195 Q1875,235 1750,195 T1500,195 T1250,195 T1000,195 T750,195 T500,195 T250,195 T0,195 Z',
                        'M0,180 Q125,140 250,180 T500,180 T750,180 T1000,180 T1250,180 T1500,180 T1750,180 T2000,180 L2000,200 Q1875,240 1750,200 T1500,200 T1250,200 T1000,200 T750,200 T500,200 T250,200 T0,200 Z',
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Wave layer 2 - Secondary waves with offset */}
                  <motion.path
                    d="M0,190 Q125,160 250,190 T500,190 T750,190 T1000,190 T1250,190 T1500,190 T1750,190 T2000,190 L2000,210 Q1875,250 1750,210 T1500,210 T1250,210 T1000,210 T750,210 T500,210 T250,210 T0,210 Z"
                    fill="rgba(139, 92, 246, 0.2)"
                    animate={{
                      d: [
                        'M0,190 Q125,160 250,190 T500,190 T750,190 T1000,190 T1250,190 T1500,190 T1750,190 T2000,190 L2000,210 Q1875,250 1750,210 T1500,210 T1250,210 T1000,210 T750,210 T500,210 T250,210 T0,210 Z',
                        'M0,185 Q125,155 250,185 T500,185 T750,185 T1000,185 T1250,185 T1500,185 T1750,185 T2000,185 L2000,205 Q1875,245 1750,205 T1500,205 T1250,205 T1000,205 T750,205 T500,205 T250,205 T0,205 Z',
                        'M0,190 Q125,160 250,190 T500,190 T750,190 T1000,190 T1250,190 T1500,190 T1750,190 T2000,190 L2000,210 Q1875,250 1750,210 T1500,210 T1250,210 T1000,210 T750,210 T500,210 T250,210 T0,210 Z',
                      ],
                    }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 0.5,
                    }}
                  />

                  {/* Reflection layer */}
                  <motion.ellipse
                    cx="50%"
                    cy="35%"
                    rx="300"
                    ry="80"
                    fill="url(#reflectionGradient)"
                    filter="blur(20px)"
                    animate={{
                      cx: ['45%', '55%', '45%'],
                      cy: ['30%', '40%', '30%'],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Internal glow */}
                  <motion.ellipse
                    cx="50%"
                    cy="45%"
                    rx="250"
                    ry="120"
                    fill="rgba(255, 255, 255, 0.25)"
                    filter="blur(50px)"
                    animate={{
                      opacity: [0.15, 0.35, 0.15],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Shimmer effect */}
                  <motion.rect
                    x="0"
                    y="0"
                    width="2000"
                    height="400"
                    fill="url(#shimmerGradient)"
                    animate={{
                      x: [-2000, 2000],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </g>
              </svg>
            </div>

            {/* Loading Progress Section */}
            <motion.div
              className="flex flex-col items-center space-y-6 w-full max-w-sm px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {/* Percentage display with smooth interpolation */}
              <div className="text-center space-y-2">
                <p className="text-xs tracking-widest text-gray-500 uppercase font-mono">
                  Initializing Experience
                </p>
                <motion.p
                  className="text-4xl font-black text-white tracking-tight"
                  key={Math.floor(displayProgress)}
                >
                  {Math.floor(displayProgress)}%
                </motion.p>
              </div>

              {/* Premium animated progress bar with moving highlight */}
              <div className="w-full space-y-2">
                <div className="relative h-1 bg-white/8 rounded-full overflow-hidden">
                  {/* Main progress fill */}
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-600 via-purple-400 to-purple-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    style={{
                      boxShadow: '0 0 20px rgba(168, 85, 247, 0.6)',
                    }}
                  />

                  {/* Moving highlight on progress bar */}
                  <motion.div
                    className="absolute inset-0 h-full w-20 bg-gradient-to-r from-transparent via-white to-transparent"
                    animate={{
                      x: ['-80px', `calc(${progress}% + 80px)`],
                      opacity: [0, 0.8, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>

                {/* Secondary glow under progress */}
                <motion.div
                  className="h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30"
                  animate={{
                    opacity: [0.2, 0.5, 0.2],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
