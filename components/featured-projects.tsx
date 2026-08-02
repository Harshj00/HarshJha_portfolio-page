"use client"

import { SectionHeader } from "@/components/ui/section-header"
import { ProjectCard } from "@/components/ui/project-card"

const projects = [
  {
    id: 1,
    number: 1,
    title: "HJFraudguard",
    description: "Real-time AI fraud detection system integrating a PyTorch autoencoder via Deep Java Library (DJL). Trained on 284,807 credit-card transactions, achieving 0.97 AUC and 63% precision. Deployed with React/Tailwind dashboard, JWT authentication, and PostgreSQL.",
    tags: ["Java 21", "Spring Boot", "Spring Security", "PyTorch", "TorchScript", "DJL", "React", "PostgreSQL", "Docker"],
    image: "/images/projects/hjfraudguard-preview.png",
    live: "https://hjfraudguard.vercel.app",
    github: "https://github.com/Harshj00/hjfraudguard",
  },
  {
    id: 2,
    number: 2,
    title: "ConsultCA",
    description: "Full-stack AI co-pilot integrating OpenAI GPT API with prompt streaming to automate Indian tax-law research. Engineered normalized Supabase/PostgreSQL data layer with per-user data isolation, reducing manual regulatory research time by 60%.",
    tags: ["React", "Supabase", "PostgreSQL", "OpenAI API", "Tailwind CSS", "Docker"],
    image: "/images/projects/consultca.png",
    live: "https://consultca.lovable.app/",
    github: "https://github.com/Harshj00/ConsultCA",
  },
  {
    id: 3,
    number: 3,
    title: "HarshTrains",
    description: "Mobile-first, zero-install fitness platform featuring 100+ exercises, workout tracking, and an AI Pose Trainer using MediaPipe for real-time human pose estimation. Implemented frame-by-frame joint-angle analysis with INT8 quantization for 30+ FPS on mobile.",
    tags: ["JavaScript", "MediaPipe", "HTML5 Canvas API", "REST APIs"],
    image: "/images/projects/harshtrains.png",
    live: "https://harshtrains.netlify.app/",
    github: "https://github.com/Harshj00/HarshTrains",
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
