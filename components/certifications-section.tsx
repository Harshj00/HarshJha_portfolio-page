"use client"

import { Card } from "@/components/ui/card"
import { Award } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"

const certifications = [
  {
    id: 1,
    title: "Generative AI Professional",
    issuer: "Oracle",
    date: "2025",
    description: "Certified expertise in OCI Generative AI services and implementations",
    image: "images/certifications/oracle-genai.png",
    link: "https://drive.google.com/file/d/10fWS2v9nl5dTNhZ4jn8Z6AYN6emJnx3S/view",
  },
  {
    id: 2,
    title: "MultiCloud Architect Professional",
    issuer: "Oracle",
    date: "2025",
    description: "Advanced knowledge in multi-cloud architecture design and deployment",
    image: "images/certifications/oracle-architect.png",
    link: "https://drive.google.com/file/d/140oqhd7OTYCzYKQk2MU1Orq24QlSrRm6/view",
  },
  {
    id: 3,
    title: "Oracle Developer Professional",
    issuer: "Oracle",
    date: "2025",
    description: "Proficiency in developing applications on Oracle Cloud Infrastructure",
    image: "images/certifications/oracle-developer.png",
    link: "https://drive.google.com/file/d/1_ksrgzGOKjpDabI0XSfaqyBGIdynABAP/view",
  },
  {
    id: 4,
    title: "Infosys Springboard Database & SQL Certified",
    issuer: "Infosys",
    date: "2025",
    description: "Proficiency in database design and SQL query optimization",
    image: "images/certifications/infosys-sql.png",
    link: "https://drive.google.com/file/d/1XcqCmDBMAAJv0T5lNLTT8GLuKyuqkFYa/view",
  },
]

export function CertificationsSection() {
  return (
    <section
      className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-black border-b border-[#1a1a1a]"
      id="certifications"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-7xl mx-auto"
      >
        <div className="mb-16 md:mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-[#f5f3f0] mb-2 tracking-tight">
            CERTIFICATIONS
          </h2>
          <p className="text-sm text-[#7c3aed] tracking-widest">[ PROFESSIONAL CREDENTIALS ]</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {certifications.map((cert, index) => (
            <motion.a
              key={cert.id}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              className="group h-full"
            >
              <div className="relative overflow-hidden rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:border-[#7c3aed]/50 transition-all duration-300 cursor-pointer p-6 h-full flex flex-col shadow-lg hover:shadow-2xl hover:shadow-[#7c3aed]/20">
                {/* Glassmorphism background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#7c3aed]/10 to-[#a78bfa]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Image container */}
                  <div className="relative w-full h-32 sm:h-36 mb-4 overflow-hidden rounded">
                    <Image
                      src={`/${cert.image}`}
                      alt={cert.title}
                      fill
                      className="object-contain p-2 group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-base sm:text-lg font-bold text-[#f5f3f0] mb-2 line-clamp-2 group-hover:text-[#a78bfa] transition-colors duration-300">
                    {cert.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#7c3aed] font-semibold mb-1">{cert.issuer}</p>
                  <p className="text-xs text-[#cbd5e1]/50 mb-3">{cert.date}</p>

                  <p className="text-xs sm:text-sm text-[#cbd5e1]/70 leading-relaxed flex-grow">
                    {cert.description}
                  </p>

                  {/* Bottom accent line */}
                  <div className="mt-4 h-0.5 w-full bg-gradient-to-r from-[#7c3aed] to-[#a78bfa] opacity-40 group-hover:opacity-100 transition-all duration-300" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
