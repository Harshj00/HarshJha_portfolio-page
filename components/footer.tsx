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
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 bg-transparent border-t border-white/8">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        {/* Content: Center aligned minimal footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs text-white/60 tracking-wide font-medium mb-2">
            © {currentYear} Harsh Kumar Jha
          </p>
          <p className="text-xs text-white/50">
            Built with Next.js, TypeScript, Tailwind CSS and Framer Motion
          </p>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex gap-3"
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
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-white/20 hover:shadow-lg hover:shadow-white/10 transition-all duration-300"
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </footer>
  )
}
