'use client'

import Image from 'next/image'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion'
import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { TerminalBox } from './terminal-box'
import { PixelDissolveImage } from './pixel-dissolve-image'

export function HeroNew() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const imageOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const imageScale = useTransform(scrollY, [0, 400], [1, 0.8])

  return (
    <section
  ref={containerRef}
  className="relative w-full min-h-screen flex items-center overflow-hidden bg-black"
>


      <div className="relative z-10 max-w-[1500px] mx-auto px-6 lg:px-10 py-10">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-20 items-center">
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
                Hi, I'm
              </motion.h2>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-6xl md:text-7xl xl:text-[7rem] leading-[0.9] tracking-[-3px] font-bold text-[#f5f3f0] leading-tight mb-4 sm:mb-6"
              >
                Harsh <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] to-[#7c3aed]">Jha</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-base sm:text-lg text-[#cbd5e1] leading-relaxed max-w-lg"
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
                  Resume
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
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harshgod/' },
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

          {/* Right Content - Profile Image with Pixel Dissolve */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
            style={{ opacity: imageOpacity, scale: imageScale }}
          >
            <div className="relative w-[600px] h-[720px] flex items-end justify-center">

  {/* Purple Glow */}
  <div className="absolute w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-[140px]" />

  <PixelDissolveImage
    src="/harsh-headshot.png"
    alt="Harsh Jha"
    width={590}
    height={760}
    pixelSize={8}
  />

</div>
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
