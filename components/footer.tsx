"use client"

import { Github, Linkedin, Twitter, Instagram } from "lucide-react"
import { motion } from "framer-motion"

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/Harshj00",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com/in/harshgod",
  },
  {
    name: "Twitter",
    icon: Twitter,
    href: "https://x.com/harsh_j0",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/byte_biceps/",
  },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 bg-transparent border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <p className="text-sm text-[#cbd5e1]/70">
              © {currentYear} Harsh Kumar Jha
            </p>
            <p className="text-xs text-[#cbd5e1]/50 mt-1">
              Built with Next.js, TypeScript, Tailwind CSS and ❤️
            </p>
          </motion.div>

          {/* Right: Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex gap-4"
          >
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  whileHover={{ scale: 1.2, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#cbd5e1] hover:text-[#7c3aed] hover:border-[#7c3aed]/50 hover:shadow-lg hover:shadow-[#7c3aed]/20 transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              )
            })}
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
