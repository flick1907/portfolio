"use client"

import { useRef, useState, useMemo } from "react"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { useFBX, MeshDistortMaterial, Float, Environment, PerspectiveCamera, ContactShadows } from "@react-three/drei"
import * as THREE from "three"
import { Suspense } from "react"

function Model({ mouseX, mouseY }: { mouseX: any, mouseY: any }) {
  const meshRef = useRef<THREE.Group>(null)
  
  // Load the model
  const fbx = useFBX("/models/armored-suit.fbx")
  
  // Load texture
  const texture = useLoader(THREE.TextureLoader, "/models/textures/shaded.png")
  
  // Clone the FBX to avoid shared state
  const model = useMemo(() => {
    const clone = fbx.clone()
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = new THREE.MeshStandardMaterial({
          map: texture,
          metalness: 0.9,
          roughness: 0.1,
          emissive: new THREE.Color("#00ffff"),
          emissiveIntensity: 0.3,
        })
      }
    })
    return clone
  }, [fbx, texture])

  useFrame((state) => {
    if (!meshRef.current) return
    
    // Smooth Mouse tilt interaction
    const targetRotateX = (mouseY.get() || 0) * 0.4
    const targetRotateY = (mouseX.get() || 0) * 0.4
    
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotateX, 0.05)
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotateY, 0.05)
    
    // Slow cinematic floating + breathing interaction
    const time = state.clock.getElapsedTime()
    const floatY = Math.sin(time * 0.5) * 0.2
    meshRef.current.position.y = -2.5 + floatY // Vertical centering adjustment
    
    const breatheScale = 0.018 + Math.sin(time * 1.5) * 0.0003
    meshRef.current.scale.set(breatheScale, breatheScale, breatheScale)
  })

  return (
    <Float
      speed={1.5} 
      rotationIntensity={0.1} 
      floatIntensity={0.5} 
    >
      <primitive 
        object={model} 
        ref={meshRef} 
        scale={0.018} 
        position={[0, -2.5, 0]} 
      />
    </Float>
  )
}

export function HeroModel({ mouseX, mouseY }: { mouseX: any, mouseY: any }) {
  return (
    <div className="w-full h-full min-h-[500px] md:min-h-[600px] lg:min-h-[750px]">
      <Canvas shadows dpr={[1, 2]}>
        {/* Cinematic Camera Angle: Slightly lower, closer */}
        <PerspectiveCamera makeDefault position={[0, -0.5, 5]} fov={45} />
        
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} color="#b0e0ff" />
          
          {/* Main Front Light */}
          <spotLight position={[5, 5, 5]} angle={0.25} penumbra={1} intensity={2.5} castShadow color="#00ffff" />
          
          {/* Cyan Rim Light (Back-Side) */}
          <spotLight position={[-8, 2, -5]} angle={0.3} penumbra={1} intensity={4} color="#00ffff" />
          
          {/* Soft Purple Secondary Light */}
          <pointLight position={[-5, -2, 5]} intensity={1.5} color="#8b5cf6" />
          
          <Model mouseX={mouseX} mouseY={mouseY} />
          
          {/* Ground Glow & Shadow */}
          <ContactShadows 
            position={[0, -3.8, 0]} 
            opacity={0.6} 
            scale={12} 
            blur={2.8} 
            far={5} 
            color="#00ffff" 
          />
          
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  )
}
