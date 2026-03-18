"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

const loadingMessages = [
  "Initializing neural interface...",
  "Loading skill modules...",
  "Compiling project data...",
  "Establishing connection...",
  "Rendering experience...",
  "Preparing launch sequence...",
  "System ready.",
]

const bootSequence = [
  { text: "> SYSTEM BOOT INITIATED", delay: 0 },
  { text: "> Loading core modules...", delay: 200 },
  { text: "> Initializing graphics engine...", delay: 400 },
  { text: "> Connecting to network...", delay: 600 },
  { text: "> Loading user profile...", delay: 800 },
  { text: "> Preparing environment...", delay: 1000 },
  { text: "> All systems nominal.", delay: 1200 },
  { text: "> READY TO LAUNCH", delay: 1400 },
]

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [currentMessage, setCurrentMessage] = useState(0)
  const [visibleLines, setVisibleLines] = useState<number[]>([])
  const [showPressStart, setShowPressStart] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    // Boot sequence animation
    bootSequence.forEach((_, index) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, index])
      }, bootSequence[index].delay)
    })

    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2.5
      })
    }, 50)

    // Message cycling
    const messageInterval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % loadingMessages.length)
    }, 600)

    // Show "Press Start" after loading
    const pressStartTimeout = setTimeout(() => {
      setShowPressStart(true)
    }, 2200)

    return () => {
      clearInterval(progressInterval)
      clearInterval(messageInterval)
      clearTimeout(pressStartTimeout)
    }
  }, [])

  const handleStart = () => {
    setIsExiting(true)
    setTimeout(() => setIsLoading(false), 800)
  }

  // Auto-start after delay if user doesn't click
  useEffect(() => {
    if (showPressStart) {
      const autoStart = setTimeout(() => {
        if (!isExiting) {
          handleStart()
        }
      }, 3000)
      return () => clearTimeout(autoStart)
    }
  }, [showPressStart, isExiting])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background overflow-hidden cursor-pointer"
          onClick={showPressStart ? handleStart : undefined}
        >
          {/* Scanlines effect */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-[0.03]"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,255,0.1) 2px, rgba(0,255,255,0.1) 4px)",
            }}
          />

          {/* Corner decorations */}
          <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-neon-cyan/50" />
          <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-neon-cyan/50" />
          <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-neon-cyan/50" />
          <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-neon-cyan/50" />

          {/* Glitch effect container */}
          <motion.div
            animate={isExiting ? { 
              x: [0, -5, 5, -5, 5, 0],
              filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(180deg)", "hue-rotate(270deg)", "hue-rotate(360deg)"],
            } : {}}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Main Logo */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotateX: -30 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              transition={{ duration: 0.8, ease: "backOut" }}
              className="mb-8 perspective-1000"
            >
              <div className="relative">
                {/* Glitch layers */}
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter absolute top-0 left-0 text-neon-cyan/30 translate-x-1 translate-y-1">
                  LAVESH
                </h1>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter absolute top-0 left-0 text-neon-magenta/30 -translate-x-1 -translate-y-1">
                  LAVESH
                </h1>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter relative">
                  <span className="text-foreground">LAV</span>
                  <span className="text-neon-cyan text-glow-cyan">ESH</span>
                </h1>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-center text-neon-magenta/80 font-mono text-sm tracking-[0.3em] mt-2"
              >
                DEVELOPER PORTFOLIO
              </motion.p>
            </motion.div>

            {/* Boot sequence terminal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-80 md:w-96 bg-background/80 border border-neon-cyan/20 rounded-sm p-4 mb-6 font-mono text-xs"
            >
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-neon-cyan/10">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-muted-foreground ml-2">terminal</span>
              </div>
              <div className="space-y-1 h-32 overflow-hidden">
                {bootSequence.map((line, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={visibleLines.includes(index) ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.2 }}
                    className={`${
                      index === bootSequence.length - 1 
                        ? "text-neon-cyan text-glow-cyan" 
                        : index === bootSequence.length - 2
                          ? "text-green-400"
                          : "text-muted-foreground"
                    }`}
                  >
                    {line.text}
                    {index === visibleLines.length - 1 && (
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                        className="ml-1"
                      >
                        _
                      </motion.span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Loading bar */}
            <div className="w-80 md:w-96 mb-4">
              <div className="flex justify-between text-xs font-mono text-muted-foreground mb-1">
                <span>{loadingMessages[currentMessage]}</span>
                <span>{Math.min(Math.round(progress), 100)}%</span>
              </div>
              <div className="relative h-2 bg-muted/30 rounded-sm overflow-hidden border border-neon-cyan/20">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  className="h-full bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-purple relative"
                >
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                </motion.div>
                {/* Grid overlay */}
                <div 
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(0,0,0,0.3) 8px, rgba(0,0,0,0.3) 9px)",
                  }}
                />
              </div>
            </div>

            {/* Press Start */}
            <AnimatePresence>
              {showPressStart && !isExiting && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4"
                >
                  <motion.button
                    animate={{ 
                      opacity: [1, 0.5, 1],
                      textShadow: [
                        "0 0 10px oklch(0.75 0.18 195)",
                        "0 0 20px oklch(0.75 0.18 195)",
                        "0 0 10px oklch(0.75 0.18 195)",
                      ],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-neon-cyan font-mono text-lg tracking-widest hover:text-neon-magenta transition-colors"
                  >
                    {"[ PRESS START ]"}
                  </motion.button>
                  <p className="text-center text-muted-foreground/50 text-xs mt-2 font-mono">
                    or click anywhere to continue
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Exit animation */}
            {isExiting && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-neon-cyan/10"
                style={{ transformOrigin: "center" }}
              />
            )}
          </motion.div>

          {/* Animated grid background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
            <motion.div
              animate={{ y: [0, -50] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: "50px 50px",
              }}
            />
          </div>

          {/* Floating particles */}
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-neon-cyan rounded-full"
              style={{
                left: `${10 + (i * 12)}%`,
                top: `${20 + ((i * 17) % 60)}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 2 + (i * 0.3),
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}

          {/* Version info */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-mono text-muted-foreground/30">
            v1.0.0 // PORTFOLIO_ENGINE
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
