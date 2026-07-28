"use client"

import { useState, useEffect } from "react"
import { Search, Github, Linkedin, Mail, ExternalLink } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const commands = [
  {
    id: "home",
    label: "Home",
    category: "Navigation",
    action: () => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    id: "about",
    label: "About",
    category: "Navigation",
    action: () => document.getElementById("about-me")?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    id: "skills",
    label: "Skills",
    category: "Navigation",
    action: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    id: "projects",
    label: "Projects",
    category: "Navigation",
    action: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    id: "journey",
    label: "Journey",
    category: "Navigation",
    action: () => document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    id: "certifications",
    label: "Certifications",
    category: "Navigation",
    action: () => document.getElementById("certifications")?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    id: "contact",
    label: "Contact",
    category: "Navigation",
    action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    id: "resume",
    label: "Resume",
    category: "Navigation",
    action: () => window.open("/HarshKumarJha-Resume.pdf", "_blank"),
  },
  {
    id: "github",
    label: "GitHub",
    category: "Social",
    action: () => window.open("https://github.com/Harshj00", "_blank"),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    category: "Social",
    action: () => window.open("https://linkedin.com/in/harshgod", "_blank"),
  },
  {
    id: "twitter",
    label: "Twitter / X",
    category: "Social",
    action: () => window.open("https://x.com/harsh_j0", "_blank"),
  },
]

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)

  const filtered = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase()) || cmd.category.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setIsOpen(!isOpen)
        setSearch("")
        setSelectedIndex(0)
      }

      if (isOpen) {
        switch (e.key) {
          case "ArrowDown":
            e.preventDefault()
            setSelectedIndex((prev) => (prev + 1) % filtered.length)
            break
          case "ArrowUp":
            e.preventDefault()
            setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
            break
          case "Enter":
            e.preventDefault()
            if (filtered[selectedIndex]) {
              filtered[selectedIndex].action()
              setIsOpen(false)
            }
            break
          case "Escape":
            e.preventDefault()
            setIsOpen(false)
            break
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, filtered, selectedIndex])

  const groupedCommands = filtered.reduce(
    (acc, cmd) => {
      const category = cmd.category
      if (!acc[category]) acc[category] = []
      acc[category].push(cmd)
      return acc
    },
    {} as Record<string, typeof commands>
  )

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-40 p-4 rounded-2xl bg-[#7c3aed]/10 border border-[#7c3aed]/30 flex items-center gap-2 text-[#a78bfa] text-sm hover:border-[#7c3aed]/60 hover:bg-[#7c3aed]/20 transition-all duration-300 hover:shadow-lg hover:shadow-[#7c3aed]/20"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open command palette"
      >
        <Search className="w-4 h-4" />
        <span className="hidden sm:inline">⌘K</span>
      </motion.button>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-black/10 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-xl mx-4"
          >
            <div className="rounded-3xl bg-transparent border border-white/10 shadow-2xl overflow-hidden">
              {/* Search Input */}
              <div className="p-4 border-b border-white/10 flex items-center gap-3">
                <Search className="w-5 h-5 text-[#7c3aed] flex-shrink-0" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search sections, socials..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setSelectedIndex(0)
                  }}
                  className="w-full bg-transparent text-[#f5f3f0] placeholder-[#cbd5e1]/40 focus:outline-none text-lg"
                />
              </div>

              {/* Results */}
              <div className="max-h-96 overflow-y-auto">
                {filtered.length > 0 ? (
                  Object.entries(groupedCommands).map(([category, items]) => (
                    <div key={category}>
                      <div className="px-4 pt-3 pb-2">
                        <p className="text-xs font-semibold text-[#7c3aed] tracking-widest uppercase">{category}</p>
                      </div>
                      {items.map((cmd, idx) => {
                        const globalIdx = filtered.findIndex((c) => c.id === cmd.id)
                        const isSelected = globalIdx === selectedIndex

                        return (
                          <motion.button
                            key={cmd.id}
                            onMouseEnter={() => setSelectedIndex(globalIdx)}
                            onClick={() => {
                              cmd.action()
                              setIsOpen(false)
                            }}
                            className={`w-full px-4 py-3 text-left flex items-center justify-between transition-colors duration-200 ${
                              isSelected ? "bg-[#7c3aed]/20 text-[#f5f3f0]" : "text-[#cbd5e1] hover:bg-white/5"
                            }`}
                          >
                            <span className="text-sm font-medium">{cmd.label}</span>
                            <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </motion.button>
                        )
                      })}
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-8 text-center text-[#cbd5e1]/50">
                    <p className="text-sm">No results found</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-4 py-3 border-t border-white/10 flex gap-2 text-xs text-[#cbd5e1]/50">
                <span>↑↓ Navigate</span>
                <span>•</span>
                <span>Enter Select</span>
                <span>•</span>
                <span>Esc Close</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
