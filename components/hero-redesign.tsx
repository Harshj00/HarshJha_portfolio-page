'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Terminal } from '@/components/ui/terminal'
import { ArrowRight } from 'lucide-react'

export function HeroRedesign() {
  const handleExploreClick = () => {
    const element = document.getElementById('projects')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleResumeClick = () => {
    window.open('/HarshKumarJha-Resume.pdf', '_blank')
  }

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-0">
      <div className="w-full max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Headline & Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Small label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              <span className="text-xl tracking-widest text-violet-200 uppercase font-medium drop-shadow-[0_0_20px_rgba(168,85,247,1)]">
                Hi, I&apos;m
              </span>
            </motion.div>

            {/* Large name - largest & boldest */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-tight tracking-tight"
            >
              Harsh Jha
            </motion.h1>

            {/* Headline - strong but secondary */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-200 leading-snug"
            >
              Building intelligent software that solves real problems
            </motion.h2>

            {/* Description - comfortable reading width */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-sm sm:text-base lg:text-lg text-gray-400 leading-relaxed max-w-xl"
            >
              Full-stack engineer crafting production-grade software. Specialized in Java, Spring Boot, Python, React, Agentic AI and AI/ML. Experience building scalable systems on Oracle Cloud.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4"
            >
              <button
                onClick={handleExploreClick}
                className="group relative px-6 sm:px-7 py-3 sm:py-3 rounded-full bg-white text-black font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5" />
              </button>
              
              <button
                onClick={handleResumeClick}
                className="px-6 sm:px-7 py-3 sm:py-3 rounded-full border border-gray-500 text-gray-300 font-semibold text-sm sm:text-base transition-all duration-300 hover:border-white hover:text-white hover:-translate-y-0.5 active:translate-y-0"
              >
                View Resume
              </button>
            </motion.div>
          </motion.div>

          {/* Right: Portrait + Terminal (tight column) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex justify-center lg:justify-end w-full"
          >
            <div className="w-full max-w-sm space-y-4 sm:space-y-3">
              {/* Portrait - increased size, less padding */}
              <div className="relative">
                {/* Soft floor shadow beneath portrait */}
                <div
                  className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-10 sm:h-12 blur-2xl pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse, rgba(0, 0, 0, 0.3) 0%, transparent 70%)',
                  }}
                />

                {/* Subtle purple glow ONLY behind subject - very low opacity */}
                <div
                  className="absolute top-1/4 left-1/2 -translate-x-1/2 w-40 sm:w-48 h-48 sm:h-56 rounded-full blur-3xl pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.06) 0%, transparent 60%)',
                  }}
                />

                {/* Minimal glass card with nearly invisible border */}
                <div className="relative z-10">
                  <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-white/8 shadow-lg sm:shadow-xl p-0">
                    <div className="relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[3/4] bg-black/20">
                      <Image
                        src="/harsh-portrait.png"
                        alt="Harsh Kumar Jha"
                        fill
                        className="object-cover"
                        priority
                      />
                      
                      {/* Soft floor shadow directly under portrait */}
                      <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-24 bg-gradient-to-t from-black/30 via-black/10 to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Terminal directly below - minimal gap */}
              <div className="hidden md:block">
                <Terminal />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Terminal for mobile - show below hero content */}
      <div className="md:hidden w-full pt-12 sm:pt-16 px-4 sm:px-6">
        <div className="max-w-sm mx-auto">
          <Terminal />
        </div>
      </div>
    </section>
  )
}
