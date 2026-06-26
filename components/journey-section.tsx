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
    <section id="journey" className="relative py-20 md:py-32 px-6 bg-gradient-to-b from-[#0f172a] via-[#1a2847] to-[#0f172a]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5f3f0] mb-4">My Journey</h2>
          <p className="text-[#94a3b8] text-lg">Key milestones in my professional development</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#7c3aed] to-[#a78bfa]" />

          {/* Milestones */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className="w-full md:w-1/2">
                  <div className="bg-[#1a2847] border border-[#334155] rounded-lg p-6 hover:border-[#7c3aed]/50 transition-colors">
                    <div className="text-sm font-semibold text-[#7c3aed] mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-bold text-[#f5f3f0] mb-3">{milestone.title}</h3>
                    <p className="text-[#cbd5e1]">{milestone.description}</p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:flex w-1/2 justify-center">
                  <motion.div
                    whileInView={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="w-6 h-6 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a78bfa] border-4 border-[#0f172a]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
