'use client'

import { motion } from 'framer-motion'

interface SkillCapsuleProps {
  name: string
}

export function SkillCapsule({ name }: SkillCapsuleProps) {
  return (
    <motion.div
      whileHover={{ 
        borderColor: '#a78bfa',
        boxShadow: '0 0 20px rgba(167, 139, 250, 0.3)',
        y: -2
      }}
      className="inline-flex px-5 py-3 rounded-full border border-white/12 bg-white/4 backdrop-blur-md text-white/85 text-sm font-medium transition-all duration-300 hover:text-white cursor-default whitespace-nowrap"
    >
      {name}
    </motion.div>
  )
}
