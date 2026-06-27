"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronRight } from "lucide-react"
import { InteractiveCard } from "@/components/ui/interactive-card"
import { StaggeredText } from "@/components/ui/staggered-text"
import { motion } from "framer-motion"

const projects = [
  {
    id: 1,
    title: "ConsultCA",
    description:
      "An AI-powered legal and financial advisory platform that automates complex chartered accountancy workflows, resolves tax queries instantly, and simplifies compliance checks.",
    tags: ["React", "Tailwind CSS", "OpenAI API", "Supabase", "AI Integration"],
    link: "http://consultca.lovable.app/",
  },
  {
    id: 2,
    title: "HarshTrains",
    description:
      "AI-enabled fitness coaching application that runs on a standard browser & Android Phone and uses computer-vision-based pose estimation to track the user's movement during selected exercises.",
    tags: ["JavaScript", "HTML5", "CSS3", "REST APIs", "Mobile Optimized", "Deeptech & System Based"],
    link: "https://harshtrains.netlify.app/",
  },
  {
    id: 3,
    title: "GreenHouse Gas Emission Prediction Model",
    description:
      "Predict Future GHG Emission Based on Historical Data. Used Machine Learning Models: Linear Regression, Random Forest to Identify Trends And Patterns in GHG.",
    tags: ["Python 3.10+", "Pandas", "Numpy", "Scikit-Learn", "Jupyter", "Matplotlib", "Git/Github"],
    link: "https://github.com/Harshj00/GHG-Emission-Prediction-Model",
  },
  {
    id: 4,
    title: "House Price Prediction Model",
    description:
      "A Machine Learning Model For Predicting House Prices Accurately Based On Various Features Like Location, Size, And Amenities Using Python.",
    tags: ["Python 3.X", "Numpy", "Matplotlib", "Seaborn", "Scikit Learn", "XG Boost"],
    link: "https://github.com/Harshj00/PROJECTS",
  },
]

export function FeaturedProjects() {
  return (
    <section
      className="relative py-24 md:py-40 px-4 sm:px-6 lg:px-8 bg-black border-b border-[#1a1a1a]"
      id="projects"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-2 text-[#f5f3f0] tracking-tight">
            WORK
          </h2>
          <p className="text-sm text-[#7c3aed] tracking-widest">[ PROJECTS & CONTRIBUTIONS ]</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.slice(0, 2).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                <Card className="group relative overflow-hidden bg-black border-2 border-transparent bg-gradient-to-br from-black to-black hover:border-[#7c3aed] p-8 h-full transition-all duration-300 cursor-pointer before:absolute before:inset-0 before:bg-gradient-to-br before:from-[#7c3aed]/20 before:to-[#a78bfa]/10 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300">
                  {/* Purple gradient border */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#a78bfa] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
                  
                  <div className="relative z-10 space-y-4">
                    {/* Project Number */}
                    <div className="text-sm text-[#7c3aed] font-mono font-semibold tracking-widest">
                      {String(index + 1).padStart(2, '0')} / {projects.length.toString().padStart(2, '0')}
                    </div>

                    <div className="flex items-start justify-between">
                      <h3 className="text-2xl md:text-3xl font-bold text-[#f5f3f0] group-hover:text-[#a78bfa] transition-colors duration-300">
                        {project.title}
                      </h3>
                      <ChevronRight className="w-6 h-6 text-[#7c3aed] group-hover:translate-x-2 transition-transform duration-300 flex-shrink-0 mt-1" />
                    </div>

                    <p className="text-[#cbd5e1] text-sm leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-4">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          className="bg-[#7c3aed]/15 text-[#a78bfa] border border-[#7c3aed]/30 hover:bg-[#7c3aed]/25 hover:border-[#7c3aed]/50 transition-colors duration-300 h-8 px-3 py-1 flex items-center justify-center text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Second row with remaining projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mt-8">
          {projects.slice(2).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index + 2) * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                <Card className="group relative overflow-hidden bg-black border-2 border-transparent bg-gradient-to-br from-black to-black hover:border-[#7c3aed] p-8 h-full transition-all duration-300 cursor-pointer before:absolute before:inset-0 before:bg-gradient-to-br before:from-[#7c3aed]/20 before:to-[#a78bfa]/10 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300">
                  {/* Purple gradient border */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#a78bfa] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
                  
                  <div className="relative z-10 space-y-4">
                    {/* Project Number */}
                    <div className="text-sm text-[#7c3aed] font-mono font-semibold tracking-widest">
                      {String(index + 3).padStart(2, '0')} / {projects.length.toString().padStart(2, '0')}
                    </div>

                    <div className="flex items-start justify-between">
                      <h3 className="text-2xl md:text-3xl font-bold text-[#f5f3f0] group-hover:text-[#a78bfa] transition-colors duration-300">
                        {project.title}
                      </h3>
                      <ChevronRight className="w-6 h-6 text-[#7c3aed] group-hover:translate-x-2 transition-transform duration-300 flex-shrink-0 mt-1" />
                    </div>

                    <p className="text-[#cbd5e1] text-sm leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-4">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          className="bg-[#7c3aed]/15 text-[#a78bfa] border border-[#7c3aed]/30 hover:bg-[#7c3aed]/25 hover:border-[#7c3aed]/50 transition-colors duration-300 h-8 px-3 py-1 flex items-center justify-center text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
