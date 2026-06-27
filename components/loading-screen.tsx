'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [displayText, setDisplayText] = useState('HARSH KUMAR JHA')
  const [isScrambling, setIsScrambling] = useState(true)

  // Text scramble effect
  useEffect(() => {
    if (!isScrambling) return

    let iteration = 0
    const maxIterations = 'HARSH KUMAR JHA'.length

    const interval = setInterval(() => {
      const scrambled = 'HARSH KUMAR JHA'
        .split('')
        .map((char, index) => {
          if (index < iteration) {
            return char
          }
          if (char === ' ') return ' '
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')

      setDisplayText(scrambled)
      iteration++

      if (iteration > maxIterations) {
        setIsScrambling(false)
        clearInterval(interval)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [isScrambling])

  // Simulate loading progress
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setTimeout(() => setIsLoading(false), 500)
          return 100
        }
        return prev + Math.random() * 30
      })
    }, 200)

    return () => clearInterval(progressInterval)
  }, [])

  if (!isLoading) return null

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
    >
      <div className="w-full h-full flex flex-col items-center justify-center px-6">
        {/* Water wave text effect */}
        <div className="mb-16 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <h1 className="text-7xl md:text-9xl font-black tracking-tight text-center leading-none">
              {/* Water fill animation */}
              <motion.span
                className="inline-block bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0% 100%', '0% 0%', '0% 100%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  background: 'linear-gradient(180deg, #7c3aed 0%, #a78bfa 40%, #7c3aed 80%, #000 100%)',
                  backgroundSize: '100% 200%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {displayText}
              </motion.span>
            </h1>
          </motion.div>
        </div>

        {/* Loading progress bar and text */}
        <div className="w-full max-w-xs">
          <div className="mb-4 text-center">
            <span className="text-gray-500 text-sm font-mono tracking-wider">
              loading... <span className="text-purple-400">{Math.floor(progress)}%</span>
            </span>
          </div>

          <div className="w-full h-1 bg-gray-900 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-600 to-purple-400"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
