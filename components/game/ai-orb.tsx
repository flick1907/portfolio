"use client"

import { useEffect, useState, useCallback } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"

interface AIOrbProps {
  className?: string
}

export function AIOrb({ className = "" }: AIOrbProps) {
  const [isHoveringButton, setIsHoveringButton] = useState(false)
  const [mounted, setMounted] = useState(false)
  
  // Use motion values for smooth mouse tracking
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  // Spring config for smooth following
  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 }
  const orbX = useSpring(mouseX, springConfig)
  const orbY = useSpring(mouseY, springConfig)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    // Offset the orb position slightly from the cursor
    mouseX.set(e.clientX - 20)
    mouseY.set(e.clientY - 20)
  }, [mouseX, mouseY])

  useEffect(() => {
    setMounted(true)
    
    // Initialize position to center of screen
    mouseX.set(window.innerWidth / 2)
    mouseY.set(window.innerHeight / 2)
    
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    
    // Listen for button hover events
    const handleButtonHover = () => setIsHoveringButton(true)
    const handleButtonLeave = () => setIsHoveringButton(false)
    
    // Add listeners to all buttons and links
    const addListeners = () => {
      const interactiveElements = document.querySelectorAll("button, a, [role='button']")
      interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", handleButtonHover)
        el.addEventListener("mouseleave", handleButtonLeave)
      })
    }
    
    // Initial setup and observer for dynamically added elements
    addListeners()
    const observer = new MutationObserver(addListeners)
    observer.observe(document.body, { childList: true, subtree: true })
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      observer.disconnect()
      const interactiveElements = document.querySelectorAll("button, a, [role='button']")
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleButtonHover)
        el.removeEventListener("mouseleave", handleButtonLeave)
      })
    }
  }, [handleMouseMove, mouseX, mouseY])

  if (!mounted) return null

  return (
    <motion.div
      className={`fixed pointer-events-none z-[100] ${className}`}
      style={{
        x: orbX,
        y: orbY,
      }}
    >
      {/* Main orb */}
      <motion.div
        animate={{
          scale: isHoveringButton ? 1.8 : 1,
          opacity: isHoveringButton ? 0.9 : 0.7,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative"
      >
        {/* Core glow */}
        <div 
          className="w-10 h-10 rounded-full"
          style={{
            background: isHoveringButton 
              ? "radial-gradient(circle, oklch(0.65 0.25 330 / 0.9) 0%, oklch(0.65 0.25 330 / 0.4) 40%, transparent 70%)"
              : "radial-gradient(circle, oklch(0.75 0.18 195 / 0.9) 0%, oklch(0.75 0.18 195 / 0.4) 40%, transparent 70%)",
            boxShadow: isHoveringButton
              ? "0 0 30px oklch(0.65 0.25 330 / 0.6), 0 0 60px oklch(0.65 0.25 330 / 0.3), inset 0 0 20px oklch(0.65 0.25 330 / 0.3)"
              : "0 0 20px oklch(0.75 0.18 195 / 0.6), 0 0 40px oklch(0.75 0.18 195 / 0.3), inset 0 0 15px oklch(0.75 0.18 195 / 0.3)",
          }}
        />
        
        {/* Inner bright core */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
          style={{
            background: isHoveringButton 
              ? "oklch(0.85 0.2 330)"
              : "oklch(0.9 0.15 195)",
            boxShadow: isHoveringButton
              ? "0 0 10px oklch(0.85 0.2 330)"
              : "0 0 8px oklch(0.9 0.15 195)",
          }}
        />
        
        {/* Orbiting particles */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: 30 + i * 8,
              height: 30 + i * 8,
            }}
          >
            <motion.div
              animate={{
                scale: [0.8, 1.2, 0.8],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 1.5 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                background: isHoveringButton 
                  ? "oklch(0.65 0.25 330)"
                  : "oklch(0.75 0.18 195)",
                boxShadow: isHoveringButton
                  ? "0 0 6px oklch(0.65 0.25 330)"
                  : "0 0 4px oklch(0.75 0.18 195)",
              }}
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
