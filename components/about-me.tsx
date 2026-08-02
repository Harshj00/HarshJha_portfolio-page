"use client"

import { Badge } from "@/components/ui/badge"
import { SectionHeader } from "@/components/ui/section-header"
import { StatsCard } from "@/components/ui/stats-card"
import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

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
    { value: 3, suffix: "+", label: "Major Projects" },
    { value: 4, suffix: "", label: "Oracle Cloud Certifications" },
    { value: 2, suffix: "", label: "Internships Completed" },
    { value: 284, suffix: "K+", label: "Transactions Analyzed" },
  ]

  const quickFacts = {
    education: "B.Tech Computer Science & Engineering",
    year: "K.R. Mangalam University | 2023-27",
    location: "New Delhi, India",
    focus: ["Full Stack", "AI", "Backend", "Cloud", "Generative AI", "MultiCloud"],
    languages: ["Java", "Python", "React", "Spring Boot",],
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
        <SectionHeader 
          number="01"
          title="ABOUT ME"
          description="What I'm About"
        />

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
              Software Engineer (Final Year B.Tech CSE) skilled in Java, Spring Boot, backend development, and AI application development with PyTorch and LLM APIs. I've built backend systems, computer vision and fraud-detection pipelines, RESTful applications, and database-driven platforms. Passionate about creating production-grade software that solves real-world problems with scalability and performance.
            </motion.p>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              {stats.map((stat) => (
                <StatsCard 
                  key={stat.label}
                  number={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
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
            <div className="p-8 rounded-2xl bg-white/3 backdrop-blur-xl border border-white/8 hover:border-white/15 transition-all duration-300 space-y-8">
              {/* Quick Facts */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">Quick Facts</h3>
                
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
