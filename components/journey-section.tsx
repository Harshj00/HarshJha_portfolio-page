'use client'

import { SectionHeader } from '@/components/ui/section-header'
import { TimelineCard } from '@/components/ui/timeline-card'

const milestones = [
  {
    year: '2023',
    title: 'Started Computer Science',
    description: 'Built strong foundations in Data Structures, Algorithms, and OOP',
  },
  {
    year: '2023',
    title: 'Started Full Stack Development',
    description: 'Built React applications, learned APIs, backend development',
  },
  {
    year: '2024',
    title: 'AI Internship - Edunet Foundation',
    description: 'Worked on LLMs, RAG, and Generative AI',
  },
  {
    year: '2024',
    title: 'Web Development Internship - TechOctanet',
    description: 'Resolved enterprise defects, built production-ready features',
  },
  {
    year: '2024',
    title: 'Oracle Cloud Certifications',
    description: 'Earned Generative AI Professional, MultiCloud Architect Professional, Developer Professional, Foundations',
  },
  {
    year: '2025',
    title: 'Built Production Portfolio',
    description: 'Ready for Full Stack and AI Engineering opportunities',
  },
]

export function JourneySection() {
  return (
    <section id="journey" className="relative py-24 md:py-40 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-[#1a1a1a]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <SectionHeader 
          number="04"
          title="JOURNEY"
          description="My Story So Far"
        />

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {milestones.map((milestone) => (
            <TimelineCard
              key={`${milestone.year}-${milestone.title}`}
              year={milestone.year}
              title={milestone.title}
              description={milestone.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
