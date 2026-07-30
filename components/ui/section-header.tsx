import { motion } from "framer-motion"

interface SectionHeaderProps {
  number: string
  title: string
  description: string
}

export function SectionHeader({
  number,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-16 space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="space-y-2"
      >
        <p className="text-sm font-mono text-white/60">{number}</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white">{title}</h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-lg text-white/60"
      >
        {description}
      </motion.p>
    </div>
  )
}
