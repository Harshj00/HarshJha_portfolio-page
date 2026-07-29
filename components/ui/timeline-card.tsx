'use client'

import { motion } from 'framer-motion'

interface TimelineCardProps {
  year: string
  title: string
  description: string
}

export function TimelineCard({ year, title, description }: TimelineCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="relative group p-6 sm:p-8 rounded-2xl border border-white/8 bg-white/3 backdrop-blur-xl transition-all duration-300 hover:border-white/15 hover:shadow-lg hover:shadow-white/5"
    >
      {/* Year badge */}
      <div className="inline-block px-3 py-1 rounded-full bg-white/8 border border-white/12 text-xs font-mono font-bold text-white/60 mb-4 group-hover:text-white/80 transition-colors">
        {year}
      </div>

      {/* Title */}
      <h3 className="text-xl sm:text-2xl font-black text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60 transition-all duration-300">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm sm:text-base text-white/60 leading-relaxed group-hover:text-white/70 transition-colors">
        {description}
      </p>
    </motion.div>
  )
}
