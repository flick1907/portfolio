"use client"

import { useEffect, useState } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"

const levels = [
  { name: "HOME", id: "hero" },
  { name: "ABOUT", id: "about" },
  { name: "SKILLS", id: "skills" },
  { name: "PROJECTS", id: "projects" },
  { name: "CONTACT", id: "contact" },
]

export function ScrollProgress() {
  const scrollProgress = useMotionValue(0)
  const scaleX = useSpring(scrollProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0
      scrollProgress.set(progress)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [scrollProgress])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  if (!mounted) return null

  return (
    <>
      {/* Top progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-muted z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-purple origin-left"
          style={{ scaleX }}
        />
      </div>

      {/* Side level indicator */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
        {levels.map((level) => (
          <motion.button
            key={level.id}
            onClick={() => scrollToSection(level.id)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="group flex items-center gap-3"
          >
            <span className="text-[10px] font-mono text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              {level.name}
            </span>
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-muted group-hover:bg-neon-cyan transition-colors" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-neon-cyan opacity-0 group-hover:opacity-100 blur-sm transition-opacity" />
            </div>
          </motion.button>
        ))}
        <div className="absolute right-[3px] top-0 bottom-0 w-px bg-muted -z-10" />
      </div>
    </>
  )
}
