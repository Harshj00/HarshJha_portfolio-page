"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface TerminalCommand {
  prompt: string
  command: string
  output: string[]
  delay: number
}

const commands: TerminalCommand[] = [
  {
    prompt: "harsh@portfolio:~$",
    command: "whoami",
    output: ["Harsh Kumar Jha"],
    delay: 0.3,
  },
  {
    prompt: "harsh@portfolio:~$",
    command: "cat about.txt",
    output: [
      "Full-Stack Engineer | AI Specialist",
      "Building production-grade software",
      "Java • Spring Boot • Python • React • Next.js",
    ],
    delay: 1.8,
  },
  {
    prompt: "harsh@portfolio:~$",
    command: "ls -la skills/",
    output: [
      "Backend........Java, Spring Boot, Python, Node.js",
      "Frontend.......React, Next.js, TypeScript, Tailwind",
      "Databases.....PostgreSQL, Oracle, MongoDB",
      "Cloud.........Oracle Cloud, AWS, DevOps",
      "AI/ML.........LLMs, TensorFlow, PyTorch",
    ],
    delay: 3.8,
  },
  {
    prompt: "harsh@portfolio:~$",
    command: "echo 'Ready to build'",
    output: ["Ready to build"],
    delay: 5.2,
  },
]

interface DisplayedCommand extends TerminalCommand {
  displayedCommand: string
  isComplete: boolean
}

export function Terminal() {
  const [displayedCommands, setDisplayedCommands] = useState<DisplayedCommand[]>([])

  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = []

    commands.forEach((cmd, cmdIndex) => {
      const cmdStartTime = (cmd.delay ?? 0) * 1000
      const commandChars = cmd.command.split("")

      commandChars.forEach((_, charIndex) => {
        const timeout = setTimeout(() => {
          setDisplayedCommands((prev) => {
            const existingIndex = prev.findIndex(
              (c) => c.command === cmd.command
            )

            if (existingIndex >= 0) {
              const updated = [...prev]
              updated[existingIndex].displayedCommand = cmd.command.slice(
                0,
                charIndex + 1
              )
              return updated
            } else if (charIndex === 0) {
              return [
                ...prev,
                {
                  ...cmd,
                  displayedCommand: "",
                  isComplete: false,
                },
              ]
            }

            return prev
          })
        }, cmdStartTime + charIndex * 40)

        timeouts.push(timeout)
      })

      const completionTimeout = setTimeout(() => {
        setDisplayedCommands((prev) => {
          const existingIndex = prev.findIndex(
            (c) => c.command === cmd.command
          )
          if (existingIndex >= 0) {
            const updated = [...prev]
            updated[existingIndex].displayedCommand = cmd.command
            updated[existingIndex].isComplete = true
            return updated
          }
          return prev
        })
      }, cmdStartTime + commandChars.length * 40 + 300)

      timeouts.push(completionTimeout)
    })

    return () => {
      timeouts.forEach((timeout) => clearTimeout(timeout))
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
      className="rounded-xl bg-white/5 border border-white/8 backdrop-blur-lg shadow-lg overflow-hidden"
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
      <div className="p-5 font-mono text-sm space-y-3 min-h-72 text-white/75">
        {displayedCommands.map((cmd, idx) => (
          <div key={idx} className="space-y-1.5">
            {/* Command Line */}
            <div className="flex items-center gap-2 text-white/80">
              <span className="text-white/40">{cmd.prompt}</span>
              <span className="text-white/90">{cmd.displayedCommand}</span>
              {!cmd.isComplete && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                  className="text-white/70"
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
          <div className="flex items-center gap-2 text-white/80 pt-1">
            <span className="text-white/40">harsh@portfolio:~$</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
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
