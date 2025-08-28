import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { AIAssistant } from "@/components/ai-assistant"
import { SecretaryAssistant } from "@/components/secretary-assistant"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="space-y-0 px-4 md:px-6 lg:px-8">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </div>
      <Footer />
      <AIAssistant />
      <SecretaryAssistant />
    </main>
  )
}
