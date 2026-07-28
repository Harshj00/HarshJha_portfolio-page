'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'

const navItems = [
  { label: 'About', href: '#about-me' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export function NavbarFloating() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      // Update active section
      const sections = ['about-me', 'skills', 'projects', 'journey', 'certifications', 'contact']
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 200) {
            setActiveSection(section)
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4">
      {/* Floating Pill Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="rounded-full bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl px-6 py-3"
      >
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <motion.button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              whileHover={{ color: '#a78bfa' }}
              className={`text-sm font-medium transition-colors duration-300 ${
                activeSection === item.href.slice(1)
                  ? 'text-[#a78bfa]'
                  : 'text-[#cbd5e1] hover:text-[#a78bfa]'
              }`}
            >
              {item.label}
            </motion.button>
          ))}

          {/* Resume Button */}
          <motion.a
            href="/HarshKumarJha-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#7c3aed]/20 border border-[#7c3aed]/30 text-[#a78bfa] hover:bg-[#7c3aed]/30 hover:border-[#7c3aed]/60 transition-all duration-300 text-sm font-medium"
          >
            <FileText className="w-4 h-4" />
            Resume
          </motion.a>
        </div>
      </motion.nav>

      {/* Command Palette Button on the Right - Premium Styling */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="group relative rounded-full bg-black/10 backdrop-blur-xl border border-white/10 shadow-2xl hover:shadow-xl hover:shadow-[#7c3aed]/30 px-4 py-3 transition-all duration-300"
      >
        {/* Subtle glow on hover */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7c3aed]/0 via-[#7c3aed]/0 to-[#7c3aed]/0 group-hover:from-[#7c3aed]/10 group-hover:to-[#7c3aed]/5 transition-all duration-300 opacity-0 group-hover:opacity-100" />
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            const event = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true })
            window.dispatchEvent(event)
          }}
          className="relative flex items-center gap-2 text-[#cbd5e1] hover:text-[#a78bfa] transition-colors text-sm font-medium"
        >
          <span className="text-xs text-[#7c3aed] font-semibold group-hover:text-[#a78bfa] transition-colors">⌘K</span>
        </motion.button>
      </motion.div>
    </div>
  )
}
