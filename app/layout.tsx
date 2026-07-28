import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  maximumScale: 5.0,
}

export const metadata: Metadata = {
  title: "Harsh Kumar Jha | Full Stack Developer & AI Enthusiast",
  description: "Portfolio of Harsh Kumar Jha showcasing Full Stack Development, AI, Machine Learning, Spring Boot, React, Next.js, Oracle Cloud and software engineering projects.",
  keywords: ["Full Stack Developer", "AI", "Machine Learning", "React", "Next.js", "Spring Boot", "Backend", "Oracle Cloud", "TypeScript", "Python"],
  authors: [{ name: "Harsh Kumar Jha" }],
  creator: "Harsh Kumar Jha",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://harsh-jha-portfolio.vercel.app",
    title: "Harsh Kumar Jha | Full Stack Developer & AI Enthusiast",
    description: "Portfolio of Harsh Kumar Jha showcasing Full Stack Development, AI, Machine Learning, Spring Boot, React, Next.js, Oracle Cloud and software engineering projects.",
    siteName: "Harsh Kumar Jha",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Kumar Jha | Full Stack Developer & AI Enthusiast",
    description: "Portfolio of Harsh Kumar Jha showcasing Full Stack Development, AI, Machine Learning, Spring Boot, React, Next.js, Oracle Cloud and software engineering projects.",
    creator: "@harsh_j0",
  },
  robots: "index, follow",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased overflow-x-hidden bg-transparent">
  {/* Global Background */}
  <div
    className="fixed inset-0 -z-50"
    style={{
      backgroundImage: "url('/images/backgrounds/Bg.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  />

  {/* Dark Overlay */}
  <div className="fixed inset-0 -z-40 bg-black/10" />

  {/* Ambient Purple Glow */}
  <div className="fixed inset-0 -z-30 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.18),transparent_45%)]" />

  {/* Ambient Blue Glow */}
  <div className="fixed inset-0 -z-20 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.12),transparent_45%)]" />

  {/* Website */}
  <div className="relative z-10">
    {children}
  </div>

  <Analytics />
</body>
    </html>
  )
}
