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
      <body 
        className={`font-sans antialiased`}
        style={{
          backgroundImage: 'url(/images/backgrounds/starfield.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Global background layers */}
        <div className="fixed inset-0 bg-black/70 pointer-events-none z-0" />
        <div className="fixed inset-0 bg-gradient-to-br from-violet-900/10 via-transparent to-blue-900/10 pointer-events-none z-0" />
        
        {/* Content */}
        <div className="relative z-10">
          {children}
        </div>
        
        <Analytics />
      </body>
    </html>
  )
}
