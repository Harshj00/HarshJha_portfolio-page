'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const terminalLines = [
  { prompt: '$', text: 'whoami', delay: 0.3 },
  { prompt: '', text: 'Harsh Kumar Jha', delay: 0.8, isOutput: true },
  { prompt: '$', text: 'cat role.md', delay: 1.3 },
  { prompt: '', text: 'Software Developer & AI Student', delay: 1.8, isOutput: true },
  { prompt: '$', text: 'ls ./status', delay: 2.3 },
  { prompt: '', text: 'available_for_work.flag', delay: 2.8, isOutput: true },
  { prompt: '$', text: '', delay: 3.3, isCursor: true },
]

export function TerminalBox() {
  const [displayedLines, setDisplayedLines] = useState<typeof terminalLines>([])

  useEffect(() => {
    terminalLines.forEach((line) => {
      setTimeout(() => {
        setDisplayedLines((prev) => [...prev, line])
      }, (line.delay ?? 0) * 1000)
    })
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.7 }}
      className="mt-12 p-6 bg-black/40 border border-[#334155] rounded-lg backdrop-blur-sm font-mono text-sm"
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[#334155]">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-[#94a3b8] text-xs ml-2">harsh@portfolio:~</span>
      </div>

      {/* Terminal content */}
      <div className="space-y-2 text-[#cbd5e1]">
        {displayedLines.map((line, idx) => (
          <div key={idx} className="flex items-center">
            {line.prompt && (
              <span className="text-[#7c3aed] mr-2">{line.prompt}</span>
            )}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1 }}
              className={line.isOutput ? 'text-[#a78bfa]' : ''}
            >
              {line.text}
            </motion.span>
            {line.isCursor && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="ml-1 text-[#7c3aed]"
              >
                |
              </motion.span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  )
}
