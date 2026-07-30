'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [displayProgress, setDisplayProgress] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)

  // Detect screen size
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Premium easing-based progress animation (0-100% in ~2 seconds)
  useEffect(() => {
    if (isLoading) {
      const startTime = Date.now()
      const duration = 2000 // 2 seconds for 0-100%

      const animate = () => {
        const elapsed = Date.now() - startTime
        const rawProgress = Math.min((elapsed / duration) * 100, 100)

        // Cubic easing curve: fast acceleration, comfortable middle, satisfying deceleration
        let easedProgress
        if (rawProgress < 30) {
          // 0-30%: Fast acceleration (0-60% in 0.6s) - snappy start
          const t = rawProgress / 30
          easedProgress = 60 * (t * t * (3 - 2 * t)) // Smooth step easing
        } else if (rawProgress < 70) {
          // 30-70%: Comfortable progression (60-90% in 0.8s) - natural momentum
          const t = (rawProgress - 30) / 40
          easedProgress = 60 + 30 * t
        } else {
          // 70-100%: Satisfying deceleration (90-100% in 0.6s) - deliberate finish
          const t = (rawProgress - 70) / 30
          const ease = 1 - (1 - t) * (1 - t) * (1 - t) // Ease-out cubic
          easedProgress = 90 + 10 * ease
        }

        setProgress(easedProgress)

        if (easedProgress < 100) {
          requestAnimationFrame(animate)
        } else {
          // Intentional pause before exit - moment of settlement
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
      scale: 1.15,
      transition: { 
        duration: 0.7, 
        ease: [0.22, 1, 0.36, 1],
        delay: 0.05
      },
    },
  }

  const contentVariants = {
    initial: { opacity: 1, scale: 1 },
    exit: {
      opacity: 0,
      scale: 1.04,
      transition: { 
        duration: 0.7, 
        ease: [0.22, 1, 0.36, 1]
      },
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
            <div className="relative w-full flex items-center justify-center px-2 sm:px-4">
              <svg
                viewBox="0 0 2000 400"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMid meet"
                className={`h-auto ${
                  isMobile 
                    ? 'w-[95vw] sm:w-[85vw]' 
                    : isTablet 
                    ? 'w-[90vw]' 
                    : 'w-[85vw]'
                }`}
                style={{ 
                  minHeight: isMobile ? '140px' : isTablet ? '200px' : '280px', 
                  maxHeight: isMobile ? '180px' : isTablet ? '240px' : '380px'
                }}
              >
                <defs>
                  {/* Text mask for liquid */}
                  <mask id="textMask">
                    <text
                      x="50%"
                      y="50%"
                      dominantBaseline="middle"
                      textAnchor="middle"
                      fontSize={isMobile ? '60' : isTablet ? '100' : '180'}
                      fontWeight="900"
                      fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
                      fill="white"
                      letterSpacing={isMobile ? '2' : isTablet ? '4' : '8'}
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
                  fontSize={isMobile ? '60' : isTablet ? '100' : '180'}
                  fontWeight="900"
                  fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.15)"
                  strokeWidth={isMobile ? '1' : isTablet ? '1.5' : '2.5'}
                  letterSpacing={isMobile ? '2' : isTablet ? '4' : '8'}
                  paintOrder="stroke"
                >
                  HARSH KUMAR JHA
                </text>

                {/* Main liquid fill container */}
                <g mask="url(#textMask)">
                  {/* Base liquid body - dynamic wave fill based on progress */}
                  <motion.path
                    d={`M0,${400 - progress * 3} Q${isMobile ? 50 : isTablet ? 80 : 125},${380 - progress * 3} ${isMobile ? 100 : isTablet ? 160 : 250},${400 - progress * 3} T${isMobile ? 200 : isTablet ? 320 : 500},${400 - progress * 3} T${isMobile ? 300 : isTablet ? 480 : 750},${400 - progress * 3} T${isMobile ? 400 : isTablet ? 640 : 1000},${400 - progress * 3} T${isMobile ? 500 : isTablet ? 800 : 1250},${400 - progress * 3} T${isMobile ? 600 : isTablet ? 960 : 1500},${400 - progress * 3} T${isMobile ? 700 : isTablet ? 1120 : 1750},${400 - progress * 3} T2000,${400 - progress * 3} L2000,400 L0,400 Z`}
                    fill="url(#liquidGradient)"
                    animate={{
                      d: [
                        `M0,${400 - progress * 3} Q${isMobile ? 50 : isTablet ? 80 : 125},${380 - progress * 3} ${isMobile ? 100 : isTablet ? 160 : 250},${400 - progress * 3} T${isMobile ? 200 : isTablet ? 320 : 500},${400 - progress * 3} T${isMobile ? 300 : isTablet ? 480 : 750},${400 - progress * 3} T${isMobile ? 400 : isTablet ? 640 : 1000},${400 - progress * 3} T${isMobile ? 500 : isTablet ? 800 : 1250},${400 - progress * 3} T${isMobile ? 600 : isTablet ? 960 : 1500},${400 - progress * 3} T${isMobile ? 700 : isTablet ? 1120 : 1750},${400 - progress * 3} T2000,${400 - progress * 3} L2000,400 L0,400 Z`,
                        `M0,${395 - progress * 3} Q${isMobile ? 50 : isTablet ? 80 : 125},${370 - progress * 3} ${isMobile ? 100 : isTablet ? 160 : 250},${395 - progress * 3} T${isMobile ? 200 : isTablet ? 320 : 500},${395 - progress * 3} T${isMobile ? 300 : isTablet ? 480 : 750},${395 - progress * 3} T${isMobile ? 400 : isTablet ? 640 : 1000},${395 - progress * 3} T${isMobile ? 500 : isTablet ? 800 : 1250},${395 - progress * 3} T${isMobile ? 600 : isTablet ? 960 : 1500},${395 - progress * 3} T${isMobile ? 700 : isTablet ? 1120 : 1750},${395 - progress * 3} T2000,${395 - progress * 3} L2000,400 L0,400 Z`,
                        `M0,${400 - progress * 3} Q${isMobile ? 50 : isTablet ? 80 : 125},${380 - progress * 3} ${isMobile ? 100 : isTablet ? 160 : 250},${400 - progress * 3} T${isMobile ? 200 : isTablet ? 320 : 500},${400 - progress * 3} T${isMobile ? 300 : isTablet ? 480 : 750},${400 - progress * 3} T${isMobile ? 400 : isTablet ? 640 : 1000},${400 - progress * 3} T${isMobile ? 500 : isTablet ? 800 : 1250},${400 - progress * 3} T${isMobile ? 600 : isTablet ? 960 : 1500},${400 - progress * 3} T${isMobile ? 700 : isTablet ? 1120 : 1750},${400 - progress * 3} T2000,${400 - progress * 3} L2000,400 L0,400 Z`,
                      ],
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Wave layer 1 - Primary waves flowing with fill level */}
                  <motion.path
                    d={`M0,${360 - progress * 3} Q125,${340 - progress * 3} 250,${360 - progress * 3} T500,${360 - progress * 3} T750,${360 - progress * 3} T1000,${360 - progress * 3} T1250,${360 - progress * 3} T1500,${360 - progress * 3} T1750,${360 - progress * 3} T2000,${360 - progress * 3} L2000,${380 - progress * 3} Q1875,${400 - progress * 3} 1750,${380 - progress * 3} T1500,${380 - progress * 3} T1250,${380 - progress * 3} T1000,${380 - progress * 3} T750,${380 - progress * 3} T500,${380 - progress * 3} T250,${380 - progress * 3} T0,${380 - progress * 3} Z`}
                    fill="rgba(168, 85, 247, 0.4)"
                    style={{ filter: 'drop-shadow(0 4px 8px rgba(168, 85, 247, 0.3))' }}
                    animate={{
                      d: [
                        `M0,${360 - progress * 3} Q125,${340 - progress * 3} 250,${360 - progress * 3} T500,${360 - progress * 3} T750,${360 - progress * 3} T1000,${360 - progress * 3} T1250,${360 - progress * 3} T1500,${360 - progress * 3} T1750,${360 - progress * 3} T2000,${360 - progress * 3} L2000,${380 - progress * 3} Q1875,${400 - progress * 3} 1750,${380 - progress * 3} T1500,${380 - progress * 3} T1250,${380 - progress * 3} T1000,${380 - progress * 3} T750,${380 - progress * 3} T500,${380 - progress * 3} T250,${380 - progress * 3} T0,${380 - progress * 3} Z`,
                        `M-50,${355 - progress * 3} Q75,${330 - progress * 3} 200,${355 - progress * 3} T450,${355 - progress * 3} T700,${355 - progress * 3} T950,${355 - progress * 3} T1200,${355 - progress * 3} T1450,${355 - progress * 3} T1700,${355 - progress * 3} T1950,${355 - progress * 3} L2000,${375 - progress * 3} Q1825,${395 - progress * 3} 1700,${375 - progress * 3} T1450,${375 - progress * 3} T1200,${375 - progress * 3} T950,${375 - progress * 3} T700,${375 - progress * 3} T450,${375 - progress * 3} T200,${375 - progress * 3} T-50,${375 - progress * 3} Z`,
                        `M0,${360 - progress * 3} Q125,${340 - progress * 3} 250,${360 - progress * 3} T500,${360 - progress * 3} T750,${360 - progress * 3} T1000,${360 - progress * 3} T1250,${360 - progress * 3} T1500,${360 - progress * 3} T1750,${360 - progress * 3} T2000,${360 - progress * 3} L2000,${380 - progress * 3} Q1875,${400 - progress * 3} 1750,${380 - progress * 3} T1500,${380 - progress * 3} T1250,${380 - progress * 3} T1000,${380 - progress * 3} T750,${380 - progress * 3} T500,${380 - progress * 3} T250,${380 - progress * 3} T0,${380 - progress * 3} Z`,
                      ],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Wave layer 2 - Secondary waves with offset and fill-aware positioning */}
                  <motion.path
                    d={`M0,${375 - progress * 3} Q125,${350 - progress * 3} 250,${375 - progress * 3} T500,${375 - progress * 3} T750,${375 - progress * 3} T1000,${375 - progress * 3} T1250,${375 - progress * 3} T1500,${375 - progress * 3} T1750,${375 - progress * 3} T2000,${375 - progress * 3} L2000,${395 - progress * 3} Q1875,${410 - progress * 3} 1750,${395 - progress * 3} T1500,${395 - progress * 3} T1250,${395 - progress * 3} T1000,${395 - progress * 3} T750,${395 - progress * 3} T500,${395 - progress * 3} T250,${395 - progress * 3} T0,${395 - progress * 3} Z`}
                    fill="rgba(139, 92, 246, 0.3)"
                    style={{ filter: 'drop-shadow(0 3px 5px rgba(139, 92, 246, 0.2))' }}
                    animate={{
                      d: [
                        `M0,${375 - progress * 3} Q125,${350 - progress * 3} 250,${375 - progress * 3} T500,${375 - progress * 3} T750,${375 - progress * 3} T1000,${375 - progress * 3} T1250,${375 - progress * 3} T1500,${375 - progress * 3} T1750,${375 - progress * 3} T2000,${375 - progress * 3} L2000,${395 - progress * 3} Q1875,${410 - progress * 3} 1750,${395 - progress * 3} T1500,${395 - progress * 3} T1250,${395 - progress * 3} T1000,${395 - progress * 3} T750,${395 - progress * 3} T500,${395 - progress * 3} T250,${395 - progress * 3} T0,${395 - progress * 3} Z`,
                        `M-50,${370 - progress * 3} Q75,${345 - progress * 3} 200,${370 - progress * 3} T450,${370 - progress * 3} T700,${370 - progress * 3} T950,${370 - progress * 3} T1200,${370 - progress * 3} T1450,${370 - progress * 3} T1700,${370 - progress * 3} T1950,${370 - progress * 3} L2000,${390 - progress * 3} Q1825,${405 - progress * 3} 1700,${390 - progress * 3} T1450,${390 - progress * 3} T1200,${390 - progress * 3} T950,${390 - progress * 3} T700,${390 - progress * 3} T450,${390 - progress * 3} T200,${390 - progress * 3} T-50,${390 - progress * 3} Z`,
                        `M0,${375 - progress * 3} Q125,${350 - progress * 3} 250,${375 - progress * 3} T500,${375 - progress * 3} T750,${375 - progress * 3} T1000,${375 - progress * 3} T1250,${375 - progress * 3} T1500,${375 - progress * 3} T1750,${375 - progress * 3} T2000,${375 - progress * 3} L2000,${395 - progress * 3} Q1875,${410 - progress * 3} 1750,${395 - progress * 3} T1500,${395 - progress * 3} T1250,${395 - progress * 3} T1000,${395 - progress * 3} T750,${395 - progress * 3} T500,${395 - progress * 3} T250,${395 - progress * 3} T0,${395 - progress * 3} Z`,
                      ],
                    }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 0.5,
                    }}
                  />

                  {/* Reflection layer - drifting subtle highlight */}
                  <motion.ellipse
                    cx="50%"
                    cy="35%"
                    rx="320"
                    ry="90"
                    fill="url(#reflectionGradient)"
                    filter="blur(25px)"
                    animate={{
                      cx: ['42%', '58%', '42%'],
                      cy: ['28%', '42%', '28%'],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Internal glow - subtle breathing effect */}
                  <motion.ellipse
                    cx="50%"
                    cy="45%"
                    rx="280"
                    ry="140"
                    fill="rgba(255, 255, 255, 0.2)"
                    filter="blur(60px)"
                    animate={{
                      opacity: [0.12, 0.3, 0.12],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Shimmer effect - smooth horizontal traverse */}
                  <motion.rect
                    x="0"
                    y="0"
                    width="2000"
                    height="400"
                    fill="url(#shimmerGradient)"
                    animate={{
                      x: [-2400, 2400],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </g>
              </svg>
            </div>

            {/* Loading Progress Section */}
            <motion.div
              className={`flex flex-col items-center space-y-4 sm:space-y-6 w-full px-4 ${
                isMobile ? 'max-w-xs' : isTablet ? 'max-w-md' : 'max-w-sm'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {/* Percentage display with smooth interpolation */}
              <div className="text-center space-y-1 sm:space-y-2">
                <p className={`tracking-widest text-gray-500 uppercase font-mono ${
                  isMobile ? 'text-xs' : isTablet ? 'text-sm' : 'text-xs'
                }`}>
                  Initializing Experience
                </p>
                <motion.p
                  className={`font-black text-white tracking-tight ${
                    isMobile ? 'text-3xl' : isTablet ? 'text-5xl' : 'text-4xl'
                  }`}
                  key={Math.floor(displayProgress)}
                >
                  {Math.floor(displayProgress)}%
                </motion.p>
              </div>

              {/* Premium animated progress bar with moving highlight */}
              <div className="w-full space-y-2">
                <div className={`relative bg-white/8 rounded-full overflow-hidden ${
                  isMobile ? 'h-0.5' : isTablet ? 'h-1' : 'h-1'
                }`}>
                  {/* Main progress fill */}
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-600 via-purple-400 to-purple-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    style={{
                      boxShadow: isMobile 
                        ? '0 0 10px rgba(168, 85, 247, 0.5)'
                        : '0 0 20px rgba(168, 85, 247, 0.6)',
                    }}
                  />

                  {/* Moving highlight on progress bar - smooth traverse */}
                  <motion.div
                    className={`absolute inset-0 h-full bg-gradient-to-r from-transparent via-white/80 to-transparent ${
                      isMobile ? 'w-12' : isTablet ? 'w-20' : 'w-24'
                    }`}
                    animate={{
                      x: [
                        isMobile ? '-48px' : isTablet ? '-80px' : '-96px', 
                        `calc(${progress}% + ${isMobile ? 48 : isTablet ? 80 : 96}px)`
                      ],
                      opacity: [0, 0.6, 0],
                    }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>

                {/* Secondary glow under progress - subtle breathing */}
                <motion.div
                  className="h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"
                  animate={{
                    opacity: [0.15, 0.4, 0.15],
                  }}
                  transition={{
                    duration: 2.5,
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
