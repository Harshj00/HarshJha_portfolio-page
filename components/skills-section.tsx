"use client"

import { motion } from "framer-motion"
import { Code2, Cloud, Brain } from "lucide-react"

const skillRows = [
  {
    title: "Languages",
    skills: ["Java", "Python", "C++", "JavaScript", "TypeScript", "SQL"],
    icon: Code2,
  },
  {
    title: "Frameworks",
    skills: ["Spring Boot", "React", "Next.js", "Tailwind CSS", "Node.js", "REST API"],
    icon: Code2,
  },
  {
    title: "Cloud & AI",
    skills: ["Oracle Cloud", "Generative AI", "PyTorch", "Machine Learning", "Data Structures", "Algorithms", "Git", "GitHub", "Docker"],
    icon: Cloud,
  },
]

function SkillPill({ skill }: { skill: string }) {
  return (
    <motion.div
      whileHover={{ borderColor: "#7c3aed", backgroundColor: "rgba(124, 58, 237, 0.1)" }}
      className="px-5 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#f5f3f0] text-sm font-medium hover:shadow-lg hover:shadow-[#7c3aed]/30 transition-all duration-300 cursor-default whitespace-nowrap"
    >
      {skill}
    </motion.div>
  )
}

function SkillMarquee({ skills, direction = "left" }: { skills: string[]; direction?: "left" | "right" }) {
  const duplicatedSkills = [...skills, ...skills, ...skills]

  return (
    <div className="w-full overflow-hidden">
      <motion.div
        animate={{ x: direction === "left" ? -1000 : 1000 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        whileHover={{ animationPlayState: "paused" }}
        className="flex gap-6 min-w-fit"
      >
        {duplicatedSkills.map((skill, index) => (
          <SkillPill key={`${skill}-${index}`} skill={skill} />
        ))}
      </motion.div>
    </div>
  )
}

export function SkillsSection() {
  return (
    <section
      className="relative py-24 md:py-40 px-4 sm:px-6 lg:px-8 bg-black border-b border-[#1a1a1a]"
      id="skills"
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
          <h2 className="text-5xl md:text-7xl font-black text-[#f5f3f0] mb-2 tracking-tight">
            02 / SKILLS
          </h2>
          <p className="text-sm text-[#7c3aed] tracking-widest">[ TECHNICAL PROFICIENCY ]</p>
        </motion.div>

        {/* Marquee Rows */}
        <div className="space-y-8">
          {skillRows.map((row, rowIndex) => (
            <motion.div
              key={row.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: rowIndex * 0.1 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              <p className="text-sm text-[#7c3aed]/60 tracking-wider font-medium">{row.title}</p>
              <SkillMarquee skills={row.skills} direction={rowIndex % 2 === 0 ? "left" : "right"} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
