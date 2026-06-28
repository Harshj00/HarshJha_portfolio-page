'use client'

import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import {
  ArrowRight,
  Github,
  Linkedin,
  Twitter,
  Mouse,
} from 'lucide-react'

import { TerminalBox } from './terminal-box'
import { PixelDissolveImage } from './pixel-dissolve-image'

export function HeroNew() {
  const containerRef = useRef<HTMLDivElement>(null)

  /* ------------------------- Scroll Animation ------------------------- */

  const { scrollY } = useScroll()

  const imageScale = useTransform(scrollY, [0, 600], [1, 0.92])

  const imageOpacity = useTransform(scrollY, [0, 500], [1, 0])

  const imageRotate = useTransform(scrollY, [0, 600], [0, 6])

  /* ------------------------- Mouse Parallax -------------------------- */

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const x = useSpring(mouseX, {
    stiffness: 80,
    damping: 18,
  })

  const y = useSpring(mouseY, {
    stiffness: 80,
    damping: 18,
  })

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    mouseX.set(
      (e.clientX - window.innerWidth / 2) / 35
    )

    mouseY.set(
      (e.clientY - window.innerHeight / 2) / 35
    )
  }

  /* ---------------------------- Variants ----------------------------- */

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  }

  const item = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-black"
    >

      {/* ---------------- Background Grid ---------------- */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)
          `,
          backgroundSize: '70px 70px',
        }}
      />

      {/* Purple Glow */}

      <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-700/20 blur-[180px]" />

      {/* Gradient */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(124,58,237,.25),transparent_60%)]" />

      {/* Blur */}

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black" />

      {/* ---------------- Main Container ---------------- */}

      <div className="relative z-20 mx-auto flex w-full max-w-[1500px] items-center px-6 py-12 lg:px-12">

        <div className="grid w-full items-center gap-20 lg:grid-cols-[1.1fr_0.9fr]">

          {/* ================= LEFT ================= */}

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8"
          >

            {/* Small Intro */}

            <motion.p
              variants={item}
              className="uppercase tracking-[6px] text-[#9f7aea] text-sm font-semibold"
            >
              Hi, I'm
            </motion.p>

            {/* Name */}

            <motion.div variants={item}>

              <h1 className="leading-[0.9] tracking-[-5px] text-[#F5F3F0] font-black">

                <span className="block text-6xl md:text-7xl xl:text-[7rem]">
                  Harsh
                </span>

                <span className="block bg-gradient-to-r from-[#a78bfa] via-[#8b5cf6] to-[#7c3aed] bg-clip-text text-6xl text-transparent md:text-7xl xl:text-[7rem]">
                  Jha
                </span>

              </h1>

            </motion.div>

            {/* Tagline */}

            <motion.h2
              variants={item}
              className="max-w-2xl text-xl leading-relaxed text-slate-300 md:text-2xl"
            >
              Building Intelligent Software That Solves
              Real Problems.
            </motion.h2>

            {/* Description */}

            <motion.p
              variants={item}
              className="max-w-xl text-[17px] leading-8 text-slate-400"
            >
              Full-Stack Developer & AI Enthusiast passionate
              about crafting production-grade applications
              using Java, Python, React, Next.js and modern
              AI technologies while creating beautiful user
              experiences.
            </motion.p>

            {/* Terminal */}

            <motion.div
              variants={item}
              className="max-w-[650px]"
            >
              <TerminalBox />
            </motion.div>

            {/* Buttons */}

            <motion.div
              variants={item}
              className="flex flex-wrap gap-5 pt-3"
            >

              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow:
                    '0 0 40px rgba(124,58,237,.45)',
                }}
              >
                <Button
                  asChild
                  className="rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#a78bfa] px-8 py-7 text-base font-semibold"
                >
                  <a
                    href="#work"
                    className="flex items-center gap-2"
                  >
                    Explore My Work

                    <ArrowRight className="h-5 w-5" />
                  </a>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{
                  scale: 1.05,
                }}
              >
                <Button
                  variant="outline"
                  asChild
                  className="rounded-xl border-slate-700 bg-transparent px-8 py-7 text-base text-slate-200 hover:bg-slate-900"
                >
                  <a
                    href="/HarshKumarJha-Resume.pdf"
                    target="_blank"
                  >
                    Resume
                  </a>
                </Button>
              </motion.div>

            </motion.div>

            {/* -------- PART 2 STARTS HERE -------- */}

                       {/* Social Links */}

            <motion.div
              variants={item}
              className="flex items-center gap-8 border-t border-slate-800 pt-8"
            >
              <motion.a
                whileHover={{ y: -4 }}
                href="https://github.com/Harshj00"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 transition hover:text-violet-400"
              >
                <Github className="h-5 w-5" />
                GitHub
              </motion.a>

              <motion.a
                whileHover={{ y: -4 }}
                href="https://www.linkedin.com/in/harshgod/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 transition hover:text-violet-400"
              >
                <Linkedin className="h-5 w-5" />
                LinkedIn
              </motion.a>

              <motion.a
                whileHover={{ y: -4 }}
                href="https://x.com/harsh_j0"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 transition hover:text-violet-400"
              >
                <Twitter className="h-5 w-5" />
                Twitter
              </motion.a>
            </motion.div>
          </motion.div>

          {/* ================= RIGHT ================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 120,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.3,
            }}
            style={{
              x,
              y,
              rotate: imageRotate,
              scale: imageScale,
              opacity: imageOpacity,
            }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative flex h-[760px] w-[620px] items-end justify-center">

              {/* Glow 1 */}

              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.22, 0.35, 0.22],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute h-[620px] w-[620px] rounded-full bg-violet-600/20 blur-[150px]"
              />

              {/* Glow 2 */}

              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[520px] w-[520px] rounded-full border border-violet-500/20"
              />

              {/* Floating Image */}

              <motion.div
                animate={{
                  y: [0, -18, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-20"
              >
                <PixelDissolveImage
                  src="/harsh-headshot.png"
                  alt="Harsh Jha"
                  width={620}
                  height={760}
                  pixelSize={8}
                />
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom Fade */}

      <div className="absolute bottom-0 left-0 h-48 w-full bg-gradient-to-b from-transparent to-black" />

      {/* Scroll Indicator */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1.4,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{
            opacity: [1, 0.3, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="flex flex-col items-center gap-3"
        >
          <Mouse className="h-6 w-6 text-violet-400" />

          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
            className="h-10 w-[2px] rounded-full bg-gradient-to-b from-violet-500 to-transparent"
          />
        </motion.div>
      </motion.div>

    </section>
  )
}