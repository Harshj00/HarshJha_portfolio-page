'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface StatsCardProps {
  number: number | string
  label: string
}

export function StatsCard({ number, label }: StatsCardProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          
          if (typeof number === 'number') {
            let start = 0
            const increment = number / 60
            const interval = setInterval(() => {
              start += increment
              if (start >= number) {
                setCount(number)
                clearInterval(interval)
              } else {
                setCount(Math.floor(start))
              }
            }, 16)
          } else {
            setCount(parseInt(number as string) || 0)
          }
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [number])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative p-8 rounded-2xl border border-white/8 bg-white/3 backdrop-blur-xl hover:border-white/15 transition-all duration-300"
    >
      <div className="text-5xl sm:text-6xl font-black text-white mb-2">
        {count}
        {typeof number === 'string' && number.includes('+') ? '+' : ''}
      </div>
      <p className="text-sm text-white/60 tracking-wide font-medium">{label}</p>
    </motion.div>
  )
}
