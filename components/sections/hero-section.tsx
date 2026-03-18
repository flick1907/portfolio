"use client"

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion"
import { ChevronDown, ArrowRight } from "lucide-react"
import { useState, useEffect, useCallback, useMemo } from "react"
import Image from "next/image"
import { HeroModel } from "@/components/game/hero-model"

// Helper for glitch effect
function GlitchText({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  const [displayValue, setDisplayValue] = useState("")
  const chars = "!@#$%^&*()_+{}:\"<>?|ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    let timer: NodeJS.Timeout
    let iteration = 0
    
    const timeout = setTimeout(() => {
      timer = setInterval(() => {
        const result = text.split("").map((_char, index) => {
          if (index < iteration) return text[index]
          return chars[Math.floor(Math.random() * chars.length)]
        }).join("")
        
        setDisplayValue(result)
        
        if (iteration >= text.length) {
          clearInterval(timer)
          setIsDone(true)
        }
        iteration += 1/3
      }, 30)
    }, delay * 1000)

    return () => {
      clearTimeout(timeout)
      clearInterval(timer)
    }
  }, [text, delay])

  return (
    <span className={`${className} ${isDone ? "animate-pulse-subtle" : ""}`}>
      {displayValue || (delay > 0 ? "" : text.split("").map(() => chars[Math.floor(Math.random() * chars.length)]).join(""))}
    </span>
  )
}

// Generate deterministic particle positions using a seed
const generateParticles = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: ((i * 37 + 13) % 100),
    top: ((i * 23 + 7) % 100),
    color: i % 3,
    size: 2 + (i % 4),
    duration: 10 + (i % 10),
    delay: (i * 0.5) % 5,
    depth: (i % 3) // 0: back, 1: middle, 2: front
  }))
}

const particles = generateParticles(30)

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
}

export function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const { scrollY } = useScroll()
  
  // Parallax transforms
  // Background: move very slowly
  const bgY = useTransform(scrollY, [0, 1000], [0, 250])
  // Mid layer: particles + text (slight movement)
  const midY = useTransform(scrollY, [0, 1000], [0, -150])
  // Character/Model: move faster
  const modelY = useTransform(scrollY, [0, 1000], [0, -300])
  // Foreground: fastest
  const fgY = useTransform(scrollY, [0, 1000], [0, -600])

  // Mouse tilt logic
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8])

  // Mouse-based parallax transforms
  const bgX = useTransform(springX, [-0.5, 0.5], [-20, 20])
  const fgX = useTransform(springX, [-0.5, 0.5], [50, -50])
  const fgRotateX = useTransform(springY, [-0.5, 0.5], [-10, 10])
  const fgRotateY = useTransform(springX, [-0.5, 0.5], [10, -10])

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    mouseX.set((clientX / innerWidth) - 0.5)
    mouseY.set((clientY / innerHeight) - 0.5)
  }, [mouseX, mouseY])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  if (!mounted) return <section id="hero" className="min-h-screen" />

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-[110vh] flex items-center justify-center px-6 overflow-hidden pt-20"
    >
      {/* BACKGROUND LAYER (Grid + Deep Blur) */}
      <motion.div 
        style={{ 
          y: bgY,
          x: bgX,
        }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,247,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" 
             style={{ transform: "perspective(1000px) rotateX(60deg) scale(2.5)", transformOrigin: "center top" }} />
        
        {/* Ambient lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[1200px] max-h-[1200px] bg-neon-cyan/5 rounded-full blur-[180px]" />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-neon-purple/5 rounded-full blur-[150px]" />
        
        {/* Far particles (Slowest) */}
        {particles.filter(p => p.depth === 0).map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 0.4, 0],
              y: [0, -150],
            }}
            transition={{ duration: p.duration * 1.5, repeat: Infinity, delay: p.delay, ease: "linear" }}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: "rgba(0, 255, 247, 0.3)",
              filter: "blur(1px)",
            }}
          />
        ))}
      </motion.div>

      {/* MIDDLE LAYER (Character + Main Content) */}
      <div className="container relative z-10 mx-auto">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center min-h-[70vh]">
          {/* Left Side: Text Content */}
          <motion.div 
            style={{ y: midY }}
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-left z-20"
          >
            {/* Welcome label - Sequence 1 */}
            <motion.div
              variants={itemVariants}
              className="mb-6"
            >
              <span className="inline-block px-4 py-1.5 text-[10px] font-mono tracking-[0.4em] text-neon-cyan border border-neon-cyan/30 rounded-full bg-neon-cyan/5 backdrop-blur-md uppercase">
                WELCOME TO MY PORTFOLIO // 2026
              </span>
            </motion.div>

            {/* Hero Name - Glitch Reveal - Sequence 2 & 3 */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4 leading-none lowercase">
              <motion.span 
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { 
                    opacity: 1, 
                    scale: 1,
                    transition: { duration: 0.5 }
                  }
                }}
                className="block text-white uppercase overflow-hidden"
              >
                <GlitchText text="LAVESH" delay={0.8} />
              </motion.span>
              <motion.span 
                variants={{
                  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    filter: "blur(0px)",
                    transition: { duration: 0.8, delay: 1.2 }
                  }
                }}
                className="block text-neon-cyan drop-shadow-[0_0_20px_rgba(0,255,247,0.6)] uppercase"
                style={{ 
                  textShadow: "0 0 30px rgba(0,255,247,0.5)" 
                }}
              >
                SACHDEV
              </motion.span>
            </h1>

            {/* Subtitle - Sequence 4 */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-white/60 font-mono mb-10 max-w-xl leading-relaxed border-l-2 border-neon-magenta/40 pl-6 py-2 bg-gradient-to-r from-neon-magenta/5 to-transparent"
            >
               &gt; Full Stack Developer crafting futuristic digital experiences with cutting-edge tech.
            </motion.p>

            {/* CTA Buttons - Sequence 5 */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => scrollToSection("projects")}
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,255,247,0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-neon-cyan text-black font-bold rounded-lg flex items-center gap-2 transition-all"
              >
                DEPLOY PROJECTS <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                onClick={() => scrollToSection("contact")}
                whileHover={{ scale: 1.05, borderColor: "rgba(255,0,255,0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-white/20 hover:border-neon-magenta/50 text-white font-bold rounded-lg backdrop-blur-sm transition-all"
              >
                CONNECT
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side: 3D Model */}
          <motion.div
            style={{ 
              y: modelY,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="relative flex justify-center lg:justify-end min-h-[600px] lg:min-h-[800px]"
          >
            {/* Background Glow for Model */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-neon-cyan/10 rounded-full blur-[120px] animate-pulse" />
            
            <div className="relative w-full max-w-[800px] select-none">
              <HeroModel mouseX={mouseX} mouseY={mouseY} />
            </div>
          </motion.div>
        </div>
      </div>

      {/* FOREGROUND LAYER (Floating particles/symbols) (Fastest) */}
      <motion.div 
        style={{ 
          y: fgY,
          x: fgX,
          rotateX: fgRotateX,
          rotateY: fgRotateY,
        }}
        className="absolute inset-0 pointer-events-none z-30"
      >
        {particles.filter(p => p.depth === 2).map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 0.8, 0],
              y: [0, -300],
              rotate: [0, 360]
            }}
            transition={{ duration: p.duration * 0.5, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
            className="absolute flex items-center justify-center text-neon-cyan/60 font-mono text-2xl"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              textShadow: "0 0 10px rgba(0,255,247,0.5)"
            }}
          >
            {["{ }", "</>", "01", "=>", "++"][p.id % 5]}
          </motion.div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40"
      >
        <button
          onClick={() => scrollToSection("about")}
          className="flex flex-col items-center gap-2 group opacity-60 hover:opacity-100 transition-opacity"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-white uppercase mb-2">Initialize Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-neon-cyan to-transparent relative overflow-hidden">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-white"
            />
          </div>
          <ChevronDown className="w-4 h-4 text-neon-cyan animate-bounce mt-2" />
        </button>
      </motion.div>
    </section>
  )
}
