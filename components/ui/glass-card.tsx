import { motion } from "framer-motion"
import React from "react"

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  hover?: boolean
}

export function GlassCard({
  children,
  hover = true,
  className = "",
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              borderColor: "rgba(168, 85, 247, 0.3)",
              y: -2,
            }
          : {}
      }
      transition={{ duration: 0.2 }}
      className={`rounded-3xl bg-white/4 border border-white/10 backdrop-blur-xl p-6 shadow-soft transition-all duration-200 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
