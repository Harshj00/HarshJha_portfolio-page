'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface TerminalLine {
  prompt: string
  text: string
  delay: number
  isOutput?: boolean
  isCursor?: boolean
}

const terminalCommands: TerminalLine[] = [
  { prompt: '$', text: 'whoami', delay: 0.3 },
  { prompt: '', text: 'Harsh Kumar Jha', delay: 1.2, isOutput: true },
  { prompt: '$', text: 'cat role.md', delay: 2.0 },
  { prompt: '', text: 'Software Developer & AI Engineer', delay: 2.9, isOutput: true },
  { prompt: '$', text: 'ls./status', delay: 3.7 },
  { prompt: '', text: 'available_for_work.flag', delay: 4.6, isOutput: true },
  { prompt: '$', text: '', delay: 5.4, isCursor: true },
]

interface DisplayedLine extends TerminalLine {
  displayedText: string
}

export function TerminalBox() {
  const [displayedLines, setDisplayedLines] = useState<DisplayedLine[]>([])
  const typingSpeed = 0.04 // Realistic typing speed in seconds per character

  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = []
    
    terminalCommands.forEach((line, lineIndex) => {
      const lineStartTime = (line.delay ?? 0) * 1000
      
      if (!line.text && line.isCursor) {
        // Just show cursor
        const timeout = setTimeout(() => {
          setDisplayedLines((prev) => [
            ...prev,
            { ...line, displayedText: '' }
          ])
        }, lineStartTime)
        timeouts.push(timeout)
      } else if (line.text) {
        // Character-by-character typing
        line.text.split('').forEach((char, charIndex) => {
          const charDelay = lineStartTime + (charIndex * typingSpeed * 1000)
          const timeout = setTimeout(() => {
            setDisplayedLines((prev) => {
              const existingLineIndex = prev.findIndex(l => l.prompt === line.prompt && l.isOutput === line.isOutput && l.isCursor === line.isCursor)
              if (existingLineIndex >= 0) {
                const newLines = [...prev]
                newLines[existingLineIndex] = {
                  ...line,
                  displayedText: line.text.substring(0, charIndex + 1)
                }
                return newLines
              } else if (charIndex === 0) {
                return [...prev, { ...line, displayedText: char }]
              }
              return prev
            })
          }, charDelay)
          timeouts.push(timeout)
        })
        
        // After typing, show complete line
        const completionTimeout = setTimeout(() => {
          setDisplayedLines((prev) => {
            const existingLineIndex = prev.findIndex(l => l.prompt === line.prompt && l.isOutput === line.isOutput)
            if (existingLineIndex >= 0) {
              const newLines = [...prev]
              newLines[existingLineIndex] = { ...line, displayedText: line.text }
              return newLines
            }
            return prev
          })
        }, lineStartTime + (line.text.length * typingSpeed * 1000))
        timeouts.push(completionTimeout)
      } else {
        // Output line without typing
        const timeout = setTimeout(() => {
          setDisplayedLines((prev) => [
            ...prev,
            { ...line, displayedText: line.text }
          ])
        }, lineStartTime)
        timeouts.push(timeout)
      }
    })

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout))
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.7 }}
      className="mt-12 p-6 bg-black/10 border border-[#334155] rounded-lg backdrop-blur-sm font-mono text-sm"
    >
      {/* Terminal header with traffic lights */}
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[#334155]">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-[#94a3b8] text-xs ml-2">HarshJha@portfolio:~</span>
      </div>

      {/* Terminal content with typed animation */}
      <div className="space-y-2 text-[#cbd5e1]">
        {displayedLines.map((line, idx) => (
          <div key={idx} className="flex items-center h-6">
            {line.prompt && (
              <span className="text-[#7c3aed] mr-2 flex-shrink-0">{line.prompt}</span>
            )}
            <span className={`${line.isOutput ? 'text-[#a78bfa]' : ''} break-all`}>
              {line.displayedText}
            </span>
            {line.isCursor && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.7, repeat: Infinity }}
                className="ml-0.5 text-[#7c3aed] font-bold"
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
