"use client"

import { useState } from "react"
import { Linkedin, Github, Instagram } from "lucide-react"
import { motion } from "framer-motion"

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.6l-5.165-6.75-5.868 6.75h-3.306l7.73-8.835L2.577 2.25h6.76l4.67 6.168L17.142 2.25h.102zm-1.554 19.5h1.828L7.97 5.028H6.11l10.58 16.722z" />
  </svg>
)

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/in/harshgod",
      color: "text-[#0A66C2]",
      borderColor: "border-[#0A66C2]/50",
      hoverColor: "hover:text-[#0A66C2] hover:border-[#0A66C2]/80",
    },
    {
      name: "X",
      icon: XIcon,
      url: "https://x.com/harsh_j0",
      color: "text-[#f5f3f0]",
      borderColor: "border-[#f5f3f0]/40",
      hoverColor: "hover:text-white hover:border-[#f5f3f0]/70",
    },
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/Harshj00",
      color: "text-[#f5f3f0]",
      borderColor: "border-[#f5f3f0]/40",
      hoverColor: "hover:text-white hover:border-[#f5f3f0]/70",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://www.instagram.com/byte_biceps/",
      color: "text-[#E4405F]",
      borderColor: "border-[#E4405F]/50",
      hoverColor: "hover:text-[#E4405F] hover:border-[#E4405F]/80",
    },
  ]

  return (
    <section className="relative w-full py-24 md:py-40 px-4 md:px-8 bg-black border-t border-[#1a1a1a]" id="contact">
      <div className="relative max-w-6xl mx-auto z-10">
        {/* Section heading */}
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-[#f5f3f0] mb-2 tracking-tight">
            CONTACT
          </h2>
          <p className="text-sm text-[#7c3aed] tracking-widest">[ LET&apos;S CONNECT ]</p>
        </div>

        {/* Contact content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
          {/* Contact info */}
          <div className="flex-1 text-center md:text-left glide-in-left">
            <p className="text-[#f5f3f0]/60 mb-6 leading-relaxed">
              I'm always interested in hearing about new projects and opportunities.
            </p>
            <motion.a
              href="mailto:Harshjha082004@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="inline-block border-[#7c3aed]/50 hover:bg-[#7c3aed]/15 hover:border-[#7c3aed]/70 px-8 bg-transparent text-[#f5f3f0] text-sm border rounded-full font-semibold transition-all duration-300 py-3.5 hover:shadow-lg hover:shadow-[#7c3aed]/30"
            >
              Email : Harshjha082004@gmail.com
            </motion.a>
          </div>

          {/* Social links */}
          <div className="flex-1 glide-in-right py-0 px-0 my-0 mx-0 md:text-right">
            <p className="text-sm text-[#f5f3f0]/50 mb-6 text-center md:text-right">Follow me on social media</p>
            <div className="flex gap-6 justify-center text-center items-center md:justify-end mx-0 my-0">
              {socialLinks.map((social, index) => {
                const Icon = social.name === "X" ? XIcon : social.icon
                // Different animation effects for each button
                const animationVariants = {
                  0: { whileHover: { y: -8, scale: 1.15 }, transition: { type: "spring", stiffness: 300 } }, // Spring animation
                  1: { whileHover: { rotate: 10, scale: 1.2 }, transition: { duration: 0.2 } }, // Rotation
                  2: { whileHover: { scale: 1.25 }, transition: { type: "spring", stiffness: 400, damping: 8 } }, // Smooth scaling
                  3: { whileHover: { y: -6, rotateZ: -5, scale: 1.18 }, transition: { duration: 0.3 } }, // Combined
                }
                const variant = animationVariants[index as keyof typeof animationVariants] || animationVariants[0]
                
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    whileHover={variant.whileHover}
                    whileTap={{ scale: 0.9 }}
                    transition={variant.transition}
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${social.borderColor} ${social.color} border-2 bg-transparent ${social.hoverColor} cursor-pointer`}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#2a3142] pt-8 text-center">
          <p className="text-sm text-[#f5f3f0]/50">
            © {new Date().getFullYear()} Harsh Kumar Jha. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  )
}
