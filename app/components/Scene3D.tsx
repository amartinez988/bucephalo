'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const ref = useRef<THREE.Points>(null)
  
  const particles = useMemo(() => {
    const positions = new Float32Array(3000 * 3)
    for (let i = 0; i < 3000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return positions
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.02
      ref.current.rotation.y = state.clock.elapsedTime * 0.03
    }
  })

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#f72585"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  )
}

function FloatingGeometry() {
  const mesh1 = useRef<THREE.Mesh>(null)
  const mesh2 = useRef<THREE.Mesh>(null)
  const mesh3 = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    
    if (mesh1.current) {
      mesh1.current.rotation.x = t * 0.2
      mesh1.current.rotation.y = t * 0.3
      mesh1.current.position.y = Math.sin(t * 0.5) * 0.3
    }
    if (mesh2.current) {
      mesh2.current.rotation.x = t * 0.3
      mesh2.current.rotation.z = t * 0.2
      mesh2.current.position.y = Math.sin(t * 0.5 + 1) * 0.3
    }
    if (mesh3.current) {
      mesh3.current.rotation.y = t * 0.4
      mesh3.current.rotation.z = t * 0.1
      mesh3.current.position.y = Math.sin(t * 0.5 + 2) * 0.3
    }
  })

  return (
    <>
      <mesh ref={mesh1} position={[-3, 0, -2]}>
        <octahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial 
          color="#00d4ff" 
          wireframe 
          transparent 
          opacity={0.3}
        />
      </mesh>
      <mesh ref={mesh2} position={[3, 1, -3]}>
        <icosahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial 
          color="#f72585" 
          wireframe 
          transparent 
          opacity={0.2}
        />
      </mesh>
      <mesh ref={mesh3} position={[0, -2, -4]}>
        <torusGeometry args={[0.8, 0.2, 8, 16]} />
        <meshStandardMaterial 
          color="#00d4ff" 
          wireframe 
          transparent 
          opacity={0.25}
        />
      </mesh>
    </>
  )
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <ParticleField />
        <FloatingGeometry />
      </Canvas>
    </div>
  )
}
