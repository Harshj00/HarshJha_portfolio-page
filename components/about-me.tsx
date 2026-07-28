"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

interface CounterProps {
  end: number
  suffix?: string
  duration?: number
}

function AnimatedCounter({ end, suffix = "", duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0)
  const elementRef = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          let start = 0
          const increment = end / (duration * 60)
          const interval = setInterval(() => {
            start += increment
            if (start >= end) {
              setCount(end)
              clearInterval(interval)
            } else {
              setCount(Math.floor(start))
            }
          }, 1000 / 60)
        }
      },
      { threshold: 0.1 }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [end, duration])

  return (
    <div ref={elementRef} className="text-5xl md:text-6xl font-black text-[#7c3aed]">
      {count}{suffix}
    </div>
  )
}

export function AboutMe() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-reveal")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = containerRef.current?.querySelectorAll("[data-animate]")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: 5, suffix: "+", label: "Projects Shipped" },
    { value: 4, suffix: "", label: "Oracle Cloud Certifications" },
    { value: 25, suffix: "+", label: "Technologies Mastered" },
    { value: 2, suffix: "", label: "AI & Web Development Internship" },
  ]

  const quickFacts = {
    education: "B.Tech Computer Science & Engineering",
    year: "K.R. Mangalam University | 2023-27",
    location: "New Delhi, India",
    focus: ["Full Stack", "AI", "Backend", "Cloud"],
    languages: ["Java", "Python", "React", "Spring Boot"],
  }

  return (
    <section
      className="relative py-24 md:py-40 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-[#1a1a1a] overflow-hidden"
      id="about-me"
      ref={containerRef}
    >
      {/* Background glow */}
      <div className="absolute -top-1/2 -right-1/4 w-1/2 h-full bg-[#7c3aed]/10 rounded-full blur-3xl opacity-5" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black text-[#f5f3f0] mb-2 tracking-tight">
            01 / ABOUT ME
          </h2>
          <p className="text-sm text-[#7c3aed] tracking-widest">[ WHAT I'M ABOUT ]</p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left Column - 60% */}
          <div className="lg:col-span-2 space-y-8" data-animate>
            {/* Intro Paragraph */}
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-[#f5f3f0]/80 leading-relaxed text-lg max-w-2xl"
            >
              I am Harsh Kumar Jha, a Full Stack Developer and AI Enthusiast. Currently pursuing B.Tech in Computer Science & Engineering with a passion for backend engineering, machine learning, and production software. Experienced with Spring Boot, React, Next.js, Oracle Cloud, PyTorch, and Generative AI. Dedicated to building scalable, high-performance systems that solve real-world problems.
            </motion.p>

            {/* Statistics Grid */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6 pt-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    boxShadow: "0 0 30px rgba(124, 58, 237, 0.3)",
                    borderColor: "rgba(124, 58, 237, 0.6)"
                  }}
                  className="p-6 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#7c3aed]/50 transition-all duration-300"
                >
                  <div className="space-y-2">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    <p className="text-[#f5f3f0]/70 text-sm font-medium">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - 40% */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-24" 
            data-animate
          >
            <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#7c3aed]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#7c3aed]/20 space-y-8">
              {/* Quick Facts */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[#f5f3f0] mb-4">Quick Facts</h3>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-[#7c3aed] font-semibold tracking-wider mb-1">Education</p>
                    <p className="text-[#f5f3f0]/80">{quickFacts.education}</p>
                    <p className="text-xs text-[#f5f3f0]/60 mt-1">{quickFacts.year}</p>
                  </div>
                  
                  <div className="pt-2">
                    <p className="text-xs text-[#7c3aed] font-semibold tracking-wider mb-2">Location</p>
                    <p className="text-[#f5f3f0]/80">{quickFacts.location}</p>
                  </div>
                </div>
              </div>

              {/* Focus Areas */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <p className="text-xs text-[#7c3aed] font-semibold tracking-wider">Focus</p>
                <div className="flex flex-wrap gap-2">
                  {quickFacts.focus.map((area) => (
                    <Badge 
                      key={area}
                      className="bg-[#7c3aed]/15 text-[#a78bfa] border border-[#7c3aed]/30 hover:border-[#7c3aed]/60 h-8 px-3 py-1 text-xs"
                    >
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <p className="text-xs text-[#7c3aed] font-semibold tracking-wider">Languages</p>
                <div className="flex flex-wrap gap-2">
                  {quickFacts.languages.map((lang) => (
                    <Badge 
                      key={lang}
                      className="bg-[#7c3aed]/15 text-[#a78bfa] border border-[#7c3aed]/30 hover:border-[#7c3aed]/60 h-8 px-3 py-1 text-xs"
                    >
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
