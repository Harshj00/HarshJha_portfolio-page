"use client"

import { SectionHeader } from "@/components/ui/section-header"
import { ProjectCard } from "@/components/ui/project-card"

const projects = [
  {
    id: 1,
    number: 1,
    title: "ConsultCA",
    description: "A focused AI assistant that knows(Income Tax Act, GST Act, Companies Act, ICAI standards, recent circulars & case law) and helps CAs + CA students.",
    tags: ["React", "Tailwind CSS", "Supabase", "OpenAI API", "AI Gateway → Gemini 2.5 Pro for tax Q&A"],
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
    description: "Mobile First AI‑enabled fitness coaching application that runs on a standard browser & uses computer‑vision‑based pose estimation to track the user’s movement during selected exercises.",
    tags: ["JavaScript", "FastAPI", "HTML", "Computer Vision", "React", "Mongo/PostgreSQL"],
    image: "/images/projects/harshtrains.png",
    live: "https://harshtrains.netlify.app/",
    github: "https://github.com/Harshj00/HarshTrains",
  },
  {
    id: 4,
    number: 3,
    title: "Greenhouse Gas Prediction",
    description: "Machine Learning model to Predict future greenhouse gas (GHG) emissions based on historical data.",
    tags: ["Python", "Pandas", "Scikit-Learn", "Linear Regression", "Jupyter Notebook", "Numpy", "Matplotlib/Seaborn"],
    image: "/images/projects/ghg-prediction.png",
    live: "https://github.com/Harshj00/GHG-Emission-Prediction-Model",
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
