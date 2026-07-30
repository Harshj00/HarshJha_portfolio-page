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
    url: "https://harshjha08.vercel.app",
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
    <html lang="en" className="bg-black">
      <body className="font-sans antialiased bg-black">
        {/* Fixed background layers - creates continuous environment */}
        <div className="fixed inset-0 z-0">
          {/* Layer 1: Starfield background - let it breathe */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(/starfield.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundAttachment: 'fixed',
              filter: "brightness(0.5) contrast(9)"
            }}
          />
          
          {/* Layer 2: 35% black overlay - reduced from 55% to show starfield */}
          <div className="absolute inset-0 bg-black/44" />
          
          {/* Layer 3: Soft purple glow - significantly reduced */}
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.04) 0%, transparent 70%)',
            }}
          />
          
          {/* Layer 4: Soft blue glow - extremely subtle */}
          <div
            className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.03) 0%, transparent 70%)',
            }}
          />
          
          {/* Layer 5: Subtle vignette around edges */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.2) 100%)',
            }}
          />
        </div>

        {/* Content with higher z-index */}
        <div className="relative z-10">
          {children}
        </div>

        <Analytics />
      </body>
    </html>
  )
}
