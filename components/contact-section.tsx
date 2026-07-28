"use client"

import { useState } from "react"
import { Mail, Github, Linkedin, Twitter, Instagram, ArrowRight, Loader2, Check } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: "Harshjha082004@gmail.com",
    link: "mailto:Harshjha082004@gmail.com",
  },
  {
    icon: Github,
    title: "GitHub",
    value: "github.com/Harshj00",
    link: "https://github.com/Harshj00",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: "linkedin.com/in/harshgod",
    link: "https://linkedin.com/in/harshgod",
  },
  {
    icon: Twitter,
    title: "Twitter / X",
    value: "x.com/harsh_j0",
    link: "https://x.com/harsh_j0",
  },
  {
    icon: Instagram,
    title: "Instagram",
    value: "@byte_biceps",
    link: "https://www.instagram.com/byte_biceps/",
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", subject: "", message: "" })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    else if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = "Invalid email"
    if (!formData.subject.trim()) newErrors.subject = "Subject is required"
    if (!formData.message.trim()) newErrors.message = "Message is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      const response = await fetch("https://formspree.io/f/xjvbyyrd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitSuccess(true)
        setFormData({ name: "", email: "", subject: "", message: "" })
        setTimeout(() => setSubmitSuccess(false), 3000)
      }
    } catch (error) {
      console.error("Form submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="relative py-24 md:py-40 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-[#1a1a1a]" id="contact">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black text-[#f5f3f0] mb-2 tracking-tight">
            06 / CONTACT
          </h2>
          <p className="text-sm text-[#7c3aed] tracking-widest">[ LET&apos;S CONNECT ]</p>
        </motion.div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left Side - 40% */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1 flex flex-col justify-start"
          >
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold text-[#f5f3f0] mb-4">Let&apos;s Build Something Great Together.</h3>
                <p className="text-[#cbd5e1]/80 leading-relaxed max-w-md">
                  I&apos;m always interested in discussing software engineering, AI, backend development, internships, full-time opportunities, or exciting collaborations.
                </p>
              </div>

              {/* Contact Details Cards */}
              <div className="space-y-4 pt-8">
                {contactDetails.map((contact, index) => {
                  const Icon = contact.icon
                  return (
                    <motion.a
                      key={contact.title}
                      href={contact.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 4 }}
                      className="group flex items-center justify-between p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#7c3aed]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#7c3aed]/20"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/20 flex items-center justify-center group-hover:bg-[#7c3aed]/30 transition-colors duration-300">
                          <Icon className="w-5 h-5 text-[#7c3aed]" />
                        </div>
                        <div>
                          <p className="text-xs text-[#7c3aed] font-semibold">{contact.title}</p>
                          <p className="text-sm text-[#f5f3f0] font-medium">{contact.value}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#7c3aed] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.a>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Side - 60% */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="p-8 md:p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#f5f3f0] mb-2">YOUR NAME</label>
                    <input
                      type="text"
                      placeholder="Harsh Kumar Jha"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value })
                        if (errors.name) setErrors({ ...errors, name: undefined })
                      }}
                      className={`w-full px-4 py-3 rounded-2xl bg-white/5 border transition-all duration-300 text-[#f5f3f0] placeholder-[#cbd5e1]/40 focus:outline-none focus:border-[#7c3aed] focus:shadow-lg focus:shadow-[#7c3aed]/20 ${
                        errors.name ? "border-red-500/50" : "border-white/10"
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#f5f3f0] mb-2">YOUR EMAIL</label>
                    <input
                      type="email"
                      placeholder="harshjha082004@gmail.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value })
                        if (errors.email) setErrors({ ...errors, email: undefined })
                      }}
                      className={`w-full px-4 py-3 rounded-2xl bg-white/5 border transition-all duration-300 text-[#f5f3f0] placeholder-[#cbd5e1]/40 focus:outline-none focus:border-[#7c3aed] focus:shadow-lg focus:shadow-[#7c3aed]/20 ${
                        errors.email ? "border-red-500/50" : "border-white/10"
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold text-[#f5f3f0] mb-2">SUBJECT</label>
                  <input
                    type="text"
                    placeholder="Project Collaboration"
                    value={formData.subject}
                    onChange={(e) => {
                      setFormData({ ...formData, subject: e.target.value })
                      if (errors.subject) setErrors({ ...errors, subject: undefined })
                    }}
                    className={`w-full px-4 py-3 rounded-2xl bg-white/5 border transition-all duration-300 text-[#f5f3f0] placeholder-[#cbd5e1]/40 focus:outline-none focus:border-[#7c3aed] focus:shadow-lg focus:shadow-[#7c3aed]/20 ${
                      errors.subject ? "border-red-500/50" : "border-white/10"
                    }`}
                  />
                  {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-[#f5f3f0] mb-2">MESSAGE</label>
                  <textarea
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value })
                      if (errors.message) setErrors({ ...errors, message: undefined })
                    }}
                    minLength={10}
                    className={`w-full px-4 py-3 rounded-2xl bg-white/5 border transition-all duration-300 text-[#f5f3f0] placeholder-[#cbd5e1]/40 focus:outline-none focus:border-[#7c3aed] focus:shadow-lg focus:shadow-[#7c3aed]/20 resize-none ${
                      errors.message ? "border-red-500/50" : "border-white/10"
                    }`}
                    rows={6}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-3 rounded-2xl bg-[#7c3aed] text-white font-semibold hover:bg-[#7c3aed]/90 disabled:opacity-50 transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#7c3aed]/50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Success Toast */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-4 p-4 rounded-2xl bg-green-500/15 border border-green-500/30 flex items-center gap-3 text-green-400"
                  >
                    <Check className="w-5 h-5" />
                    <span className="text-sm font-medium">Message sent successfully!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
