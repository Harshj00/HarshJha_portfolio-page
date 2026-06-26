'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isLoading) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 30
        if (newProgress >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsLoading(false), 500)
          return 100
        }
        return newProgress
      })
    }, 200)

    return () => clearInterval(interval)
  }, [isLoading])

  if (!isLoading) return null

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-[#0f172a] flex flex-col items-center justify-center"
    >
      <div className="flex flex-col items-center gap-8">
        {/* Logo/Name with gradient */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">
            <span className="bg-gradient-to-r from-[#a78bfa] via-[#7c3aed] to-[#6d28d9] bg-clip-text text-transparent">
              Harsh Jha
            </span>
          </h1>
        </motion.div>

        {/* Loading bar */}
        <div className="w-64 h-1 bg-[#1a2847] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#7c3aed] to-[#a78bfa]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 50 }}
          />
        </div>

        {/* Loading text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm text-[#cbd5e1] tracking-widest"
        >
          loading... <span className="text-[#7c3aed]">{Math.floor(progress)}%</span>
        </motion.p>
      </div>
    </motion.div>
  )
}
