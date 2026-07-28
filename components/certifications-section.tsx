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
    image: "images/certifications/oracle-genai.jpg",
    link: "https://drive.google.com/file/d/10fWS2v9nl5dTNhZ4jn8Z6AYN6emJnx3S/view",
  },
  {
    id: 2,
    title: "MultiCloud Architect Professional",
    issuer: "Oracle",
    date: "2025",
    description: "Advanced knowledge in multi-cloud architecture design and deployment",
    image: "images/certifications/oracle-architect.jpg",
    link: "https://drive.google.com/file/d/140oqhd7OTYCzYKQk2MU1Orq24QlSrRm6/view",
  },
  {
    id: 3,
    title: "Oracle Developer Professional",
    issuer: "Oracle",
    date: "2025",
    description: "Proficiency in developing applications on Oracle Cloud Infrastructure",
    image: "images/certifications/oracle-developer.jpg",
    link: "https://drive.google.com/file/d/1_ksrgzGOKjpDabI0XSfaqyBGIdynABAP/view",
  },
  {
    id: 4,
    title: "Infosys Springboard Database & SQL Certified",
    issuer: "Infosys",
    date: "2025",
    description: "Proficiency in database design and SQL query optimization",
    image: "images/certifications/infosys-sql.jpg",
    link: "https://drive.google.com/file/d/1XcqCmDBMAAJv0T5lNLTT8GLuKyuqkFYa/view",
  },
]

export function CertificationsSection() {
  return (
    <section
      className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-[#1a1a1a]"
      id="certifications"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-7xl mx-auto"
      >
        <div className="mb-16 md:mb-24">
          <h2 className="text-5xl md:text-7xl font-black text-[#f5f3f0] mb-2 tracking-tight">
            05 / CERTIFICATIONS
          </h2>
          <p className="text-sm text-[#7c3aed] tracking-widest">[ PROFESSIONAL CREDENTIALS ]</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
              <div className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#7c3aed]/50 transition-all duration-300 cursor-pointer p-8 h-full flex flex-col hover:shadow-lg hover:shadow-[#7c3aed]/20">
                {/* Glassmorphism background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#7c3aed]/10 to-[#a78bfa]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top section with icon and cert preview */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    {/* Icon area */}
                    <div className="w-12 h-12 rounded-2xl bg-[#7c3aed]/20 border border-[#7c3aed]/30 flex items-center justify-center flex-shrink-0 group-hover:bg-[#7c3aed]/30 group-hover:border-[#7c3aed]/50 transition-all duration-300">
                      <Award className="w-6 h-6 text-[#7c3aed]" />
                    </div>
                    
                    {/* Certificate Preview Image */}
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      className="w-24 h-20 rounded-xl overflow-hidden border border-white/10 flex-shrink-0 shadow-lg"
                    >
                      <Image
                        src={cert.image}
                        alt={`${cert.title} certificate`}
                        width={96}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#f5f3f0] mb-2 group-hover:text-[#a78bfa] transition-colors duration-300">
                    {cert.title}
                  </h3>

                  <p className="text-sm text-[#7c3aed] font-semibold mb-1">{cert.issuer}</p>

                  <p className="text-sm text-[#cbd5e1]/70 leading-relaxed flex-grow mb-4">
                    {cert.description}
                  </p>

                  {/* View Credential Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-2 rounded-lg bg-[#7c3aed]/15 border border-[#7c3aed]/30 text-[#a78bfa] hover:bg-[#7c3aed]/25 hover:border-[#7c3aed]/60 transition-all duration-300 text-sm font-medium"
                  >
                    View Credential
                  </motion.button>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
