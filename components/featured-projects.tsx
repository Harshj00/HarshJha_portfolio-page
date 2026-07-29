"use client"

import { SectionHeader } from "@/components/ui/section-header"
import { ProjectCard } from "@/components/ui/project-card"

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

export function FeaturedProjects() {
  return (
    <section
      className="relative py-24 md:py-40 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-[#1a1a1a]"
      id="projects"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader 
          number="03"
          title="PROJECTS"
          description="Selected Works"
        />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              technologies={project.tags}
              github={project.github}
              live={project.live || undefined}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
