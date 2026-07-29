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
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-center">
          {/* Left: Content (60% on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Small label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <span className="text-sm tracking-widest text-gray-400 uppercase">
                Hi, I'm
              </span>
            </motion.div>

            {/* Large name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl lg:text-7xl font-bold text-white leading-tight"
            >
              Harsh Kumar Jha
            </motion.h1>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-2xl lg:text-3xl font-semibold text-gray-100 leading-relaxed"
            >
              Building Intelligent Software That Solves Real Problems
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-gray-400 leading-relaxed max-w-xl"
            >
              Full-stack engineer passionate about creating production-grade software. 
              Specialized in Java, Spring Boot, Python, React, Next.js, and AI/ML solutions. 
              Experience building scalable systems on Oracle Cloud and deploying to production.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Button
                onClick={handleExploreClick}
                className="rounded-full bg-white text-black hover:bg-gray-100 px-8 py-3 font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Explore My Work
                <ArrowRight className="w-5 h-5" />
              </Button>
              
              <Button
                onClick={handleResumeClick}
                variant="outline"
                className="rounded-full border border-gray-400 text-gray-100 hover:border-white hover:text-white px-8 py-3 font-semibold transition-all duration-200"
              >
                View Resume
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: Portrait (40% on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="space-y-6">
              {/* Portrait */}
              <div className="relative w-full max-w-sm mx-auto">
                {/* Subtle glow behind portrait */}
                <div
                  className="absolute -inset-12 rounded-full blur-2xl pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, transparent 70%)',
                  }}
                />

                {/* Premium glass portrait card */}
                <div className="relative z-10">
                  <div className="rounded-3xl overflow-hidden backdrop-blur-md bg-white/5 border border-white/10 shadow-2xl p-1">
                    <div className="relative rounded-3xl overflow-hidden aspect-[3/4] bg-gradient-to-b from-white/10 to-transparent">
                      <Image
                        src="/harsh-portrait.png"
                        alt="Harsh Kumar Jha"
                        fill
                        className="object-cover"
                        priority
                      />
                      
                      {/* Subtle shadow beneath portrait */}
                      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Terminal below portrait */}
              <div className="hidden md:block">
                <Terminal />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Terminal for mobile - show below hero content */}
      <div className="md:hidden w-full max-w-7xl mx-auto px-6 py-12">
        <Terminal />
      </div>
    </section>
  )
}
