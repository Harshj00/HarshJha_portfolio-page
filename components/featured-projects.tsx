"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

const projects = [
  {
    id: 1,
    number: 1,
    title: "ConsultCA",
    description: "AI-powered legal & financial advisory platform.",
    tags: ["React", "Tailwind CSS", "Supabase", "OpenAI API"],
    image: "/images/projects/consultca.png",
    live: "https://consultca.lovable.app/",
    github: "https://github.com/Harshj00/ConsultCA",
  },
  {
    id: 2,
    number: 2,
    title: "HarshTrains",
    description: "AI-powered computer vision fitness coaching application.",
    tags: ["JavaScript", "REST APIs", "HTML", "Computer Vision"],
    image: "/images/projects/harshtrains.png",
    live: "https://harshtrains.netlify.app/",
    github: "https://github.com/Harshj00/HarshTrains",
  },
  {
    id: 3,
    number: 3,
    title: "Greenhouse Gas Prediction",
    description: "Machine Learning model predicting greenhouse gas emissions.",
    tags: ["Python", "Pandas", "Scikit-Learn", "Linear Regression"],
    image: "/images/projects/ghg-prediction.png",
    live: null,
    github: "https://github.com/Harshj00/GHG-Emission-Prediction-Model",
  },
  {
    id: 4,
    number: 4,
    title: "House Price Prediction",
    description: "Machine Learning model predicting housing prices using XGBoost.",
    tags: ["Python", "XGBoost", "Scikit-Learn"],
    image: "/images/projects/house-price.png",
    live: null,
    github: "https://github.com/Harshj00/PROJECTS",
  },
  {
    id: 5,
    number: 5,
    title: "OpenEnv",
    description: "Modern environment and sustainability platform built with modern web technologies.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    image: "/images/projects/openenv.png",
    live: null,
    github: "https://github.com/Harshj00/OpenEnv",
  },
]

function ProjectButton({ 
  href, 
  icon: Icon, 
  label 
}: { 
  href: string
  icon: React.ReactNode
  label: string 
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7c3aed]/15 border border-[#7c3aed]/30 text-[#a78bfa] hover:bg-[#7c3aed]/25 hover:border-[#7c3aed]/60 transition-all duration-300 text-sm font-medium"
    >
      {Icon}
      {label}
    </motion.a>
  )
}

export function FeaturedProjects() {
  return (
    <section
      className="relative py-24 md:py-40 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-[#1a1a1a]"
      id="projects"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-2 text-[#f5f3f0] tracking-tight">
            03 / PROJECTS
          </h2>
          <p className="text-sm text-[#7c3aed] tracking-widest">[ SELECTED WORKS ]</p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="group h-full"
            >
              <div className="h-full p-6 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#7c3aed]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#7c3aed]/20 flex flex-col">
                {/* Preview Image */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="relative w-full h-48 rounded-2xl overflow-hidden mb-6 bg-black/10"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:opacity-95 transition-opacity duration-300"
                  />
                </motion.div>

                {/* Top Left: Project Number */}
                <div className="flex items-start justify-between mb-3">
                  <span className="text-sm text-[#7c3aed] font-mono font-semibold tracking-widest">
                    {String(project.number).padStart(2, '0')}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-[#f5f3f0] mb-2 group-hover:text-[#a78bfa] transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-[#cbd5e1] text-sm leading-relaxed mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <motion.div
                      key={tag}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <Badge className="bg-[#7c3aed]/15 text-[#a78bfa] border border-[#7c3aed]/30 hover:border-[#7c3aed]/60 h-7 px-3 py-1 text-xs font-medium">
                        {tag}
                      </Badge>
                    </motion.div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4 border-t border-white/10">
                  {project.live && (
                    <ProjectButton
                      href={project.live}
                      icon={<ExternalLink className="w-4 h-4" />}
                      label="Live Demo"
                    />
                  )}
                  {project.github && (
                    <ProjectButton
                      href={project.github}
                      icon={<Github className="w-4 h-4" />}
                      label="GitHub"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
