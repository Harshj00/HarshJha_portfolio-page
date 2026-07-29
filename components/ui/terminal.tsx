'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Command {
  prompt: string
  command: string
  output: string[]
  delay: number
}

const commands: Command[] = [
  {
    prompt: 'harsh@portfolio:~$',
    command: 'whoami',
    output: ['Harsh Kumar Jha'],
    delay: 800,
  },
  {
    prompt: 'harsh@portfolio:~$',
    command: 'cat role.md',
    output: ['Software Engineer', 'AI Enthusiast', 'Full-Stack Developer'],
    delay: 1000,
  },
  {
    prompt: 'harsh@portfolio:~$',
    command: 'ls skills/',
    output: [
      'Java              Spring Boot      Python',
      'React            Next.js          TypeScript',
      'Oracle Cloud     Machine Learning  AWS',
    ],
    delay: 1200,
  },
  {
    prompt: 'harsh@portfolio:~$',
    command: 'git status',
    output: ['On branch main', 'Your future is up to date.'],
    delay: 900,
  },
  {
    prompt: 'harsh@portfolio:~$',
    command: 'echo $STATUS',
    output: ['Available for Internship', 'Available for Full-Time'],
    delay: 600,
  },
]

export function Terminal() {
  const [displayedCommands, setDisplayedCommands] = useState<
    Array<{
      prompt: string
      displayedCommand: string
      output: string[]
      isComplete: boolean
    }>
  >([])
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)

  useEffect(() => {
    if (currentCommandIndex >= commands.length) {
      setTimeout(() => {
        setCurrentCommandIndex(0)
        setDisplayedCommands([])
        setCurrentCharIndex(0)
      }, 2000)
      return
    }

    const currentCommand = commands[currentCommandIndex]
    const fullCommand = currentCommand.command

    if (currentCharIndex < fullCommand.length) {
      const timeout = setTimeout(() => {
        setDisplayedCommands((prev) => {
          const updated = [...prev]
          if (updated[currentCommandIndex]) {
            updated[currentCommandIndex].displayedCommand = fullCommand.slice(
              0,
              currentCharIndex + 1
            )
          } else {
            updated.push({
              prompt: currentCommand.prompt,
              displayedCommand: fullCommand.slice(0, currentCharIndex + 1),
              output: [],
              isComplete: false,
            })
          }
          return updated
        })
        setCurrentCharIndex(currentCharIndex + 1)
      }, 50)

      return () => clearTimeout(timeout)
    }

    if (
      currentCharIndex === fullCommand.length &&
      displayedCommands[currentCommandIndex]?.isComplete === false
    ) {
      const timeout = setTimeout(() => {
        setDisplayedCommands((prev) => {
          const updated = [...prev]
          if (updated[currentCommandIndex]) {
            updated[currentCommandIndex].isComplete = true
            updated[currentCommandIndex].output = currentCommand.output
          }
          return updated
        })
      }, currentCommand.delay)

      return () => clearTimeout(timeout)
    }

    if (displayedCommands[currentCommandIndex]?.isComplete) {
      const timeout = setTimeout(() => {
        setCurrentCommandIndex(currentCommandIndex + 1)
        setCurrentCharIndex(0)
      }, 600)

      return () => clearTimeout(timeout)
    }
  }, [currentCommandIndex, currentCharIndex, displayedCommands])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
      className="rounded-xl bg-white/4 border border-white/8 backdrop-blur-lg shadow-lg overflow-hidden"
    >
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8 bg-white/3">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="text-xs text-white/35 font-mono ml-2">terminal</span>
      </div>

      {/* Terminal Content */}
      <div className="p-5 font-mono text-sm space-y-3 min-h-72 text-white/75 overflow-hidden">
        {displayedCommands.map((cmd, idx) => (
          <div key={idx} className="space-y-1.5">
            {/* Command Line */}
            <div className="flex items-center gap-2">
              <span className="text-white/40">{cmd.prompt}</span>
              <span className="text-white/90">{cmd.displayedCommand}</span>
              {!cmd.isComplete && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                  className="text-white/70 inline-block"
                >
                  |
                </motion.span>
              )}
            </div>

            {/* Output */}
            {cmd.isComplete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-0.5 text-white/50 ml-0.5"
              >
                {cmd.output.map((line, lineIdx) => (
                  <div key={lineIdx}>{line}</div>
                ))}
              </motion.div>
            )}
          </div>
        ))}

        {/* Cursor at end */}
        {displayedCommands.length === commands.length && (
          <div className="flex items-center gap-2 pt-2">
            <span className="text-white/40">harsh@portfolio:~$</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="text-white/70"
            >
              |
            </motion.span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
