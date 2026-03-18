"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

const skills = [
  { name: "React.js", level: 95, category: "Frontend", color: "neon-cyan" },
  { name: "Next.js", level: 92, category: "Frontend", color: "neon-cyan" },
  { name: "Tailwind CSS", level: 90, category: "Frontend", color: "neon-cyan" },
  { name: "Node.js", level: 88, category: "Backend", color: "neon-magenta" },
  { name: "Express.js", level: 85, category: "Backend", color: "neon-magenta" },
  { name: "MySQL", level: 82, category: "Databases", color: "neon-purple" },
  { name: "PostgreSQL", level: 80, category: "Databases", color: "neon-purple" },
]

const categories = ["All", "Frontend", "Backend", "Databases"]

function SkillBar({ skill, index, isInView }: { 
  skill: typeof skills[0]
  index: number
  isInView: boolean 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-foreground group-hover:text-neon-cyan transition-colors">
          {skill.name}
        </span>
        <span className="text-xs font-mono text-muted-foreground">
          {skill.level}%
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: 0.3 + index * 0.05, ease: "easeOut" }}
          className={`h-full rounded-full ${
            skill.color === "neon-cyan"
              ? "bg-gradient-to-r from-neon-cyan to-neon-cyan/70"
              : skill.color === "neon-magenta"
              ? "bg-gradient-to-r from-neon-magenta to-neon-magenta/70"
              : "bg-gradient-to-r from-neon-purple to-neon-purple/70"
          }`}
          style={{
            boxShadow: skill.color === "neon-cyan" 
              ? "0 0 10px rgba(0,255,247,0.5)" 
              : skill.color === "neon-magenta"
              ? "0 0 10px rgba(255,0,255,0.5)"
              : "0 0 10px rgba(139,92,246,0.5)"
          }}
        />
      </div>
    </motion.div>
  )
}

function SkillCard({ skill, index, isInView }: { 
  skill: typeof skills[0]
  index: number
  isInView: boolean 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      className={`p-4 rounded-xl border backdrop-blur-sm transition-all cursor-default ${
        skill.color === "neon-cyan"
          ? "border-neon-cyan/30 bg-neon-cyan/5 hover:bg-neon-cyan/10 hover:border-neon-cyan/60"
          : skill.color === "neon-magenta"
          ? "border-neon-magenta/30 bg-neon-magenta/5 hover:bg-neon-magenta/10 hover:border-neon-magenta/60"
          : "border-neon-purple/30 bg-neon-purple/5 hover:bg-neon-purple/10 hover:border-neon-purple/60"
      }`}
    >
      <div className="text-center">
        <span className={`text-sm font-semibold ${
          skill.color === "neon-cyan" ? "text-neon-cyan" :
          skill.color === "neon-magenta" ? "text-neon-magenta" : "text-neon-purple"
        }`}>
          {skill.name}
        </span>
      </div>
    </motion.div>
  )
}

export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredSkills = activeCategory === "All" 
    ? skills 
    : skills.filter(s => s.category === activeCategory)

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative min-h-screen flex items-center py-24 px-6"
    >
      {/* Background glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-neon-magenta/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full">
        {/* Section indicator */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="inline-block px-4 py-1 text-xs font-mono tracking-widest text-neon-purple border border-neon-purple/30 rounded-full bg-neon-purple/5">
            MY SKILLS
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left side - Title and skill cards */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              <span className="text-foreground">Tech </span>
              <span className="text-neon-magenta text-glow-magenta">Stack</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-muted-foreground mb-8 leading-relaxed"
            >
              Technologies and tools I work with to build modern, scalable 
              web applications.
            </motion.p>

            {/* Category filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 text-xs font-mono rounded-lg border transition-all ${
                    activeCategory === category
                      ? "bg-neon-cyan/20 border-neon-cyan text-neon-cyan"
                      : "border-border/50 text-muted-foreground hover:border-neon-cyan/50 hover:text-foreground"
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>

            {/* Skill cards grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredSkills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} isInView={isInView} />
              ))}
            </div>
          </div>

          {/* Right side - Skill bars */}
          <div className="space-y-5 p-6 rounded-2xl border border-border/50 bg-card/20 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-mono text-muted-foreground">PROFICIENCY LEVELS</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                <span className="text-xs text-muted-foreground">Active</span>
              </div>
            </div>
            {filteredSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} index={index} isInView={isInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
