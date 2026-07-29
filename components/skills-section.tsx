"use client"

import { motion } from "framer-motion"
import { SectionHeader } from "@/components/ui/section-header"
import { SkillCapsule } from "@/components/ui/skill-capsule"

const skillCategories = [
  {
    title: "Programming Languages",
    description: "Core programming skills",
    skills: ["Java", "Python", "C", "C++", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Backend & Frameworks",
    description: "Server-side development",
    skills: ["Spring Boot", "Node.js", "REST APIs", "PostgreSQL", "MongoDB", "Docker"],
  },
  {
    title: "Frontend & UI",
    description: "Client-side development",
    skills: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Responsive Design"],
  },
  {
    title: "AI & Machine Learning",
    description: "Data science and AI",
    skills: ["PyTorch", "TensorFlow", "Scikit-Learn", "Pandas", "NumPy", "Generative AI", "LLMs"],
  },
  {
    title: "Cloud & DevOps",
    description: "Infrastructure and deployment",
    skills: ["Oracle Cloud Infrastructure", "AWS", "Git", "GitHub", "Linux", "Bash"],
  },
  {
    title: "Tools & Technologies",
    description: "Development utilities",
    skills: ["VS Code", "Jupyter Notebook", "Figma", "Docker", "Postman", "Google Colab"],
  },
]

export function SkillsSection() {
  return (
    <section
      className="relative py-24 md:py-40 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-[#1a1a1a]"
      id="skills"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader 
          number="02"
          title="SKILLS"
          description="Technical Proficiency"
        />

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.08 }}
              viewport={{ once: true }}
              className="relative p-6 rounded-2xl border border-white/8 bg-white/3 backdrop-blur-xl hover:border-white/15 transition-all duration-300"
            >
              {/* Category Header */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-1">{category.title}</h3>
                <p className="text-xs text-white/50">{category.description}</p>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <SkillCapsule key={skill} name={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
