'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, Github } from 'lucide-react'

interface ProjectCardProps {
  title: string
  description: string
  image: string
  technologies: string[]
  github: string
  live?: string
  caseStudy?: string
}

export function ProjectCard({
  title,
  description,
  image,
  technologies,
  github,
  live,
  caseStudy,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl border border-white/8 bg-white/3 backdrop-blur-xl shadow-lg transition-all duration-300 hover:border-white/15 hover:shadow-xl hover:shadow-white/10"
    >
      {/* Project Image */}
      <div className="relative h-64 sm:h-72 overflow-hidden bg-gradient-to-br from-white/5 to-white/0">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative p-6 sm:p-8 space-y-4">
        {/* Title */}
        <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60 transition-all duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-base text-white/70 leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 pt-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/80 hover:border-white/20 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-6 sm:pt-8 border-t border-white/10">
          {live && (
            <motion.a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, x: 2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-white/20"
            >
              Live Demo
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          )}
          
          <motion.a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, x: 2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-white font-semibold text-sm transition-all duration-300 hover:bg-white/5 hover:border-white/40"
          >
            GitHub
            <Github className="w-4 h-4" />
          </motion.a>
          
          {caseStudy && (
            <motion.a
              href={caseStudy}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, x: 2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-white font-semibold text-sm transition-all duration-300 hover:bg-white/5 hover:border-white/40"
            >
              Case Study
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
