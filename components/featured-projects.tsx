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
    title: "HJFraudGuard",
    description: "Real-time AI fraud detection platform — custom-trained PyTorch autoencoder served natively inside Spring Boot via Deep Java Library (DJL). 0.97 AUC on 285K+ transactions. Zero Python in production.",
    tags: ["Java", "Spring Boot", "PyTorch", "DJL", "React", "PostgreSQL", "Docker", "JWT"],
    image: "/images/projects/hjfraudguard-preview.png",
    live: "https://hjfraudguard.vercel.app",
    github: "https://github.com/Harshj00/hjfraudguard",
  },
  {
    id: 3,
    number: 2,
    title: "HarshTrains",
    description: "AI-powered computer vision fitness coaching application.",
    tags: ["JavaScript", "REST APIs", "HTML", "Computer Vision"],
    image: "/images/projects/harshtrains.png",
    live: "https://harshtrains.netlify.app/",
    github: "https://github.com/Harshj00/HarshTrains",
  },
  {
    id: 4,
    number: 3,
    title: "Greenhouse Gas Prediction",
    description: "Machine Learning model predicting greenhouse gas emissions.",
    tags: ["Python", "Pandas", "Scikit-Learn", "Linear Regression"],
    image: "/images/projects/ghg-prediction.png",
    live: null,
    github: "https://github.com/Harshj00/GHG-Emission-Prediction-Model",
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
