'use client'

import { motion } from 'framer-motion'

const milestones = [
  {
    year: '2023',
    title: 'Started Learning Computer Science',
    description: 'Began my journey into computer science with a strong foundation in Data Structures and Algorithms, Object-Oriented Programming',
  },
  {
    year: '2023',
    title: 'First Web Development Projects',
    description: 'Built my first full-stack applications using React, Node.js, and learned frontend-backend integration principles',
  },
  {
    year: '2024',
    title: 'AI/ML Internship - Edunet Foundation',
    description: 'Developed AI-powered systems, worked with LLMs, RAG architectures, and built production-grade machine learning pipelines',
  },
  {
    year: '2024',
    title: 'Web Development Internship - TechOctanet',
    description: 'Fixed production defects, implemented new features, and gained real-world experience in enterprise application development',
  },
  {
    year: '2024',
    title: 'Oracle Cloud Certifications',
    description: 'Achieved 4 professional certifications: Generative AI Professional, Developer Professional, Multi-Cloud Architect, and Foundations',
  },
  {
    year: '2025',
    title: 'Ready for Software Engineering Roles',
    description: 'Completed comprehensive portfolio with full-stack capabilities, AI/ML expertise, and production-ready systems',
  },
]

export function JourneySection() {
  return (
    <section id="journey" className="relative py-24 md:py-40 px-6 bg-black border-b border-[#1a1a1a]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-black text-[#f5f3f0] mb-2 tracking-tight">JOURNEY</h2>
          <p className="text-sm text-[#7c3aed] tracking-widest">[ MY STORY SO FAR ]</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line with glow */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#7c3aed] via-[#a78bfa] to-[#7c3aed]/20" />
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#7c3aed] to-[#a78bfa] blur-sm opacity-50" />

          {/* Milestones */}
          <div className="space-y-16 md:space-y-20">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, type: 'spring', stiffness: 100 }}
                viewport={{ once: true, margin: '-100px' }}
                className={`flex gap-6 md:gap-8 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className={`w-full ${index % 2 === 0 ? 'md:text-right md:w-1/2 md:pr-12' : 'md:w-1/2 md:pl-12'}`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="group bg-black border border-[#334155] rounded-lg p-8 hover:border-[#7c3aed]/70 transition-all duration-300 relative overflow-hidden cursor-pointer"
                  >
                    {/* Gradient background on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#7c3aed]/10 to-[#a78bfa]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="relative z-10">
                      <div className="text-xs font-mono font-bold text-[#7c3aed] mb-3 tracking-widest">{milestone.year}</div>
                      <h3 className="text-2xl font-bold text-[#f5f3f0] mb-3 group-hover:text-[#a78bfa] transition-colors duration-300">
                        {milestone.title}
                      </h3>
                      <p className="text-[#cbd5e1] leading-relaxed text-base">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:flex w-0 justify-center flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.4 }}
                    className="relative"
                  >
                    {/* Outer glow */}
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 w-6 h-6 rounded-full bg-[#7c3aed]/30 blur-md"
                    />
                    {/* Main dot */}
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a78bfa] border-4 border-black shadow-lg shadow-[#7c3aed]/50" />
                  </motion.div>
                  
                  {/* Connecting line */}
                  {index !== milestones.length - 1 && (
                    <div className="w-0.5 h-16 bg-gradient-to-b from-[#7c3aed]/50 to-transparent mt-4" />
                  )}
                </div>

                {/* Mobile timeline dot */}
                <div className="md:hidden flex flex-col items-center h-full">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="w-4 h-4 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a78bfa] border-3 border-black"
                  />
                  {index !== milestones.length - 1 && (
                    <div className="w-0.5 h-12 bg-gradient-to-b from-[#7c3aed]/30 to-transparent" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
