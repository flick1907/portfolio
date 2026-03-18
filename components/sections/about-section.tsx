"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Code, Layers, Database, Zap } from "lucide-react"

const traits = [
  {
    icon: Code,
    title: "Frontend Expert",
    description: "Building interactive UI experiences with React and Next.js",
    color: "neon-cyan",
  },
  {
    icon: Layers,
    title: "Full Stack Developer",
    description: "Creating end-to-end solutions from database to deployment",
    color: "neon-magenta",
  },
  {
    icon: Database,
    title: "Backend Systems",
    description: "Designing scalable backend systems with Node.js",
    color: "neon-purple",
  },
  {
    icon: Zap,
    title: "Modern Web Apps",
    description: "Focused on performance, accessibility, and user experience",
    color: "neon-cyan",
  },
]

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen flex items-center py-24 px-6"
    >
      {/* Background decorations */}
      <div className="absolute left-0 top-1/4 w-px h-1/2 bg-gradient-to-b from-transparent via-neon-cyan/30 to-transparent" />
      <div className="absolute right-0 top-1/4 w-px h-1/2 bg-gradient-to-b from-transparent via-neon-magenta/30 to-transparent" />

      <div className="max-w-6xl mx-auto w-full">
        {/* Section indicator */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="inline-block px-4 py-1 text-xs font-mono tracking-widest text-neon-magenta border border-neon-magenta/30 rounded-full bg-neon-magenta/5">
            ABOUT ME
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">Building </span>
              <span className="text-neon-cyan text-glow-cyan">Modern</span>
              <br />
              <span className="text-foreground">Web Experiences</span>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Lavesh Sachdev is a full stack developer focused on building modern 
                web applications, interactive UI experiences, and scalable backend 
                systems using React, Next.js, and Node.js.
              </p>
              <p>
                With a passion for clean code and intuitive design, I create 
                digital solutions that not only look great but also perform 
                exceptionally well. I specialize in turning complex problems into 
                elegant, user-friendly applications.
              </p>
            </div>
          </motion.div>

          {/* Trait cards */}
          <div className="grid grid-cols-2 gap-4">
            {traits.map((trait, index) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-5 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-neon-cyan/50 transition-all"
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                    trait.color === "neon-cyan"
                      ? "bg-neon-cyan/10 text-neon-cyan"
                      : trait.color === "neon-magenta"
                      ? "bg-neon-magenta/10 text-neon-magenta"
                      : "bg-neon-purple/10 text-neon-purple"
                  }`}
                >
                  <trait.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm">
                  {trait.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {trait.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
