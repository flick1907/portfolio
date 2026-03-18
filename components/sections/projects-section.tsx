"use client"

import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, Github, X, ChevronLeft, ChevronRight } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "UI/UX Porsche Design",
    description: "A premium UI/UX design project inspired by Porsche aesthetics featuring modern UI components, smooth transitions, and interactive layouts.",
    longDescription: "A premium UI/UX design project inspired by Porsche aesthetics. This project showcases modern UI components with smooth transitions, interactive layouts, and a focus on premium visual design principles.",
    tech: ["Figma", "React", "Framer Motion", "Tailwind CSS"],
    color: "neon-cyan",
    category: "UI/UX Design",
    project_link: "https://porsche-aura-digital-atelier.vercel.app/",
    demo: "#",
  },
  {
    id: 2,
    title: "Fitlytics",
    description: "A full stack fitness tracker application that allows users to log workouts, track progress, and visualize performance metrics.",
    longDescription: "Fitlytics is a comprehensive full stack fitness tracker application. Users can log workouts, track their fitness progress over time, and visualize performance metrics through interactive dashboards and charts.",
    tech: ["React", "Node.js", "PostgreSQL", "Chart.js"],
    color: "neon-magenta",
    category: "Full Stack App",
    project_link: "https://github.com/flick1907",
    demo: "#",
  },
  {
    id: 3,
    title: "Backend REST API",
    description: "A scalable backend API built with Node.js, Express, and PostgreSQL supporting authentication, CRUD operations, and secure API architecture.",
    longDescription: "A robust and scalable backend REST API built with Node.js and Express. Features include JWT authentication, comprehensive CRUD operations, secure API architecture patterns, and PostgreSQL database integration.",
    tech: ["Node.js", "Express.js", "PostgreSQL", "JWT"],
    color: "neon-purple",
    category: "Backend",
    project_link: "https://github.com/flick1907",
    demo: "#",
  },
  {
    id: 4,
    title: "SyncBoard",
    description: "A powerful React SPA where users can manage tasks, create boards, drag and drop cards, and collaborate in real time.",
    longDescription: "SyncBoard is a powerful React single-page application for real-time collaboration. Features include task management, customizable boards, drag and drop functionality, persistent storage, and a productivity-focused interface.",
    tech: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
    color: "neon-cyan",
    category: "Web App",
    project_link: "https://github.com/flick1907",
    demo: "#",
  },
]

function ProjectCard({ 
  project, 
  index, 
  isInView,
  onSelect 
}: { 
  project: typeof projects[0]
  index: number
  isInView: boolean
  onSelect: () => void
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onSelect}
      className="group relative cursor-pointer"
    >
      {/* Portal glow effect */}
      <div className={`absolute inset-0 rounded-2xl blur-xl transition-opacity duration-500 ${
        isHovered ? "opacity-40" : "opacity-0"
      } ${
        project.color === "neon-cyan" ? "bg-neon-cyan" :
        project.color === "neon-magenta" ? "bg-neon-magenta" : "bg-neon-purple"
      }`} />

      {/* Card */}
      <div className={`relative p-6 rounded-2xl border transition-all duration-300 ${
        isHovered ? "border-opacity-100 -translate-y-2" : "border-opacity-30"
      } ${
        project.color === "neon-cyan" ? "border-neon-cyan bg-neon-cyan/5" :
        project.color === "neon-magenta" ? "border-neon-magenta bg-neon-magenta/5" : 
        "border-neon-purple bg-neon-purple/5"
      }`}>
        {/* Category badge */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-[10px] font-mono px-2 py-1 rounded-full ${
            project.color === "neon-cyan" ? "bg-neon-cyan/20 text-neon-cyan" :
            project.color === "neon-magenta" ? "bg-neon-magenta/20 text-neon-magenta" : 
            "bg-neon-purple/20 text-neon-purple"
          }`}>
            {project.category}
          </span>
          <motion.div
            animate={{ rotate: isHovered ? 45 : 0 }}
            className="text-muted-foreground"
          >
            <ExternalLink className="w-4 h-4" />
          </motion.div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-neon-cyan transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-[10px] px-2 py-1 rounded bg-muted text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function ProjectModal({ 
  project, 
  onClose,
  onPrev,
  onNext 
}: { 
  project: typeof projects[0]
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />

      {/* Navigation arrows */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 md:left-8 z-10 p-2 rounded-full border border-border/50 bg-card/50 text-muted-foreground hover:text-foreground hover:border-neon-cyan transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 md:right-8 z-10 p-2 rounded-full border border-border/50 bg-card/50 text-muted-foreground hover:text-foreground hover:border-neon-cyan transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </motion.button>

      {/* Modal content */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className={`rounded-2xl border p-8 ${
          project.color === "neon-cyan" ? "border-neon-cyan/30 bg-card" :
          project.color === "neon-magenta" ? "border-neon-magenta/30 bg-card" : 
          "border-neon-purple/30 bg-card"
        }`}>
          {/* Close button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full border border-border/50 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </motion.button>

          {/* Header */}
          <div className="mb-6">
            <span className={`text-xs font-mono px-3 py-1 rounded-full ${
              project.color === "neon-cyan" ? "bg-neon-cyan/20 text-neon-cyan" :
              project.color === "neon-magenta" ? "bg-neon-magenta/20 text-neon-magenta" : 
              "bg-neon-purple/20 text-neon-purple"
            }`}>
              {project.category}
            </span>
          </div>

          <h2 className={`text-3xl font-bold mb-4 ${
            project.color === "neon-cyan" ? "text-neon-cyan text-glow-cyan" :
            project.color === "neon-magenta" ? "text-neon-magenta text-glow-magenta" : 
            "text-neon-purple text-glow-purple"
          }`}>
            {project.title}
          </h2>

          <p className="text-muted-foreground mb-6 leading-relaxed">
            {project.longDescription}
          </p>

          {/* Tech stack */}
          <div className="mb-8">
            <h4 className="text-sm font-mono text-muted-foreground mb-3">TECHNOLOGIES USED</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg border border-border/50 bg-muted/50 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <motion.a
              href={project.project_link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold border border-border/50 hover:border-foreground transition-colors"
            >
              <Github className="w-4 h-4" />
              View on GitHub
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  const handlePrev = () => {
    if (!selectedProject) return
    const currentIndex = projects.findIndex(p => p.id === selectedProject.id)
    const prevIndex = currentIndex === 0 ? projects.length - 1 : currentIndex - 1
    setSelectedProject(projects[prevIndex])
  }

  const handleNext = () => {
    if (!selectedProject) return
    const currentIndex = projects.findIndex(p => p.id === selectedProject.id)
    const nextIndex = currentIndex === projects.length - 1 ? 0 : currentIndex + 1
    setSelectedProject(projects[nextIndex])
  }

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative min-h-screen py-24 px-6"
    >
      {/* Background decoration */}
      <div className="absolute left-1/4 top-1/3 w-[300px] h-[300px] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute right-1/4 bottom-1/3 w-[300px] h-[300px] bg-neon-magenta/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-1 text-xs font-mono tracking-widest text-neon-cyan border border-neon-cyan/30 rounded-full bg-neon-cyan/5">
              MY PROJECTS
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            <span className="text-foreground">Featured </span>
            <span className="text-neon-cyan text-glow-cyan">Work</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-muted-foreground max-w-lg mx-auto"
          >
            A collection of projects that showcase my skills in full-stack 
            development, UI/UX design, and backend architecture.
          </motion.p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isInView={isInView}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
