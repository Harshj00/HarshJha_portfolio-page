'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { TerminalBox } from './terminal-box'

export function HeroNew() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const imageOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const imageScale = useTransform(scrollY, [0, 400], [1, 0.8])

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-black overflow-hidden">


      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm uppercase tracking-widest text-[#a78bfa] font-semibold mb-4"
              >
                Welcome to my digital home
              </motion.h2>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#f5f3f0] leading-tight mb-6"
              >
                Harsh <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] to-[#7c3aed]">Jha</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg text-[#cbd5e1] leading-relaxed max-w-lg"
              >
                Building Intelligent Software That Solves Real Problems
              </motion.p>
            </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-[#94a3b8] max-w-lg leading-relaxed"
              >
                Full-stack developer & AI enthusiast with expertise in building production-grade systems using Java, Python, React, and cutting-edge AI technologies.
              </motion.p>

              {/* Terminal Component */}
              <TerminalBox />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex gap-4"
            >
              <Button
                asChild
                className="bg-gradient-to-r from-[#7c3aed] to-[#a78bfa] text-white hover:shadow-lg hover:shadow-[#7c3aed]/50 px-8 py-6 rounded-lg text-base font-semibold transition-all"
              >
                <a href="#work" className="inline-flex items-center gap-2">
                  Explore My Work <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-[#334155] text-[#cbd5e1] hover:bg-[#1a2847] px-8 py-6 rounded-lg text-base font-semibold"
              >
                <a href="/HarshKumarJha-Resume.pdf" target="_blank" rel="noopener noreferrer">
                  Download Resume
                </a>
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex gap-6 pt-8 border-t border-[#334155]"
            >
              {[
                { label: 'GitHub', href: 'https://github.com/Harshj00' },
                { label: 'LinkedIn', href: 'https://linkedin.com' },
                { label: 'Twitter', href: 'https://x.com/harsh_j0' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94a3b8] hover:text-[#a78bfa] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
            style={{ opacity: imageOpacity, scale: imageScale }}
          >
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-[#334155]">
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#7c3aed]/20 via-transparent to-[#a78bfa]/20" />

              {/* Particle fade effect */}
              <div className="absolute inset-0 pointer-events-none">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-[#7c3aed] rounded-full"
                    initial={{ 
                      x: Math.random() * 400, 
                      y: Math.random() * 400,
                      opacity: 0 
                    }}
                    animate={{ 
                      x: Math.random() * 600 - 100, 
                      y: Math.random() * 600 - 100,
                      opacity: [0, 1, 0]
                    }}
                    transition={{
                      duration: 2,
                      delay: (scrollY.get() / 100) * 0.1,
                    }}
                  />
                ))}
              </div>

              <Image
                src="/harsh-headshot.png"
                alt="Harsh Jha"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-[#7c3aed]/20 rounded-lg" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-[#a78bfa]/20 rounded-lg" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border border-[#7c3aed] rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 bg-[#7c3aed] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
