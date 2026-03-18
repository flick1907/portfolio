"use client"

import dynamic from "next/dynamic"
import { Navbar } from "@/components/game/navbar"
import { ScrollProgress } from "@/components/game/scroll-progress"
import { LoadingScreen } from "@/components/game/loading-screen"
import { AIOrb } from "@/components/game/ai-orb"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ContactSection } from "@/components/sections/contact-section"

// Dynamically import background scene with no SSR for better performance
const Scene3D = dynamic(
  () => import("@/components/game/scene-3d").then((mod) => mod.Scene3D),
  { ssr: false }
)

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Loading Screen */}
      <LoadingScreen />

      {/* Background Scene */}
      <Scene3D />

      {/* UI Overlays */}
      <Navbar />
      <ScrollProgress />
      <AIOrb />

      {/* Page Sections */}
      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </div>
    </main>
  )
}
