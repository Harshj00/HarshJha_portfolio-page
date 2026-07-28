import { LoadingScreen } from "@/components/loading-screen"
import { NavbarFloating } from "@/components/navbar-floating"
import { HeroNew } from "@/components/hero-new"
import { AboutMe } from "@/components/about-me"
import { SkillsSection } from "@/components/skills-section"
import { FeaturedProjects } from "@/components/featured-projects"
import { CertificationsSection } from "@/components/certifications-section"
import { JourneySection } from "@/components/journey-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { CommandPalette } from "@/components/command-palette"
import { CursorGlowBackground } from "@/components/cursor-glow-background"

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CursorGlowBackground />
      <NavbarFloating />
      <main className="w-full overflow-hidden relative bg-black">
        <HeroNew />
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
      <CommandPalette />
    </>
  )
}
