import { LoadingScreen } from "@/components/loading-screen"
import { NavbarPremium } from "@/components/navbar-premium"
import { HeroRedesign } from "@/components/hero-redesign"
import { AboutMe } from "@/components/about-me"
import { SkillsSection } from "@/components/skills-section"
import { FeaturedProjects } from "@/components/featured-projects"
import { CertificationsSection } from "@/components/certifications-section"
import { JourneySection } from "@/components/journey-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { CursorGlowBackground } from "@/components/cursor-glow-background"

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CursorGlowBackground />
      <NavbarPremium />
      <main className="relative w-full overflow-hidden">
        <section id="hero">
          <HeroRedesign />
        </section>
        <section id="about-me">
          <AboutMe />
        </section>
        <section id="skills">
          <SkillsSection />
        </section>
        <section id="projects">
          <FeaturedProjects />
        </section>
        <section id="journey">
          <JourneySection />
        </section>
        <section id="certifications">
          <CertificationsSection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />
    </>
  )
}
