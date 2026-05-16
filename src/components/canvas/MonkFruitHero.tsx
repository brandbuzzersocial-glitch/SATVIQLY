'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';

export default function MonkFruitHero() {
  const pointsRef = useRef<THREE.Points>(null);
  const scrollProgress = useStore((state) => state.scrollProgress);
  
  // Create a sphere of particles to represent the Monk Fruit
  const { positions, colors } = useMemo(() => {
    const count = 10000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color('#FFD700'); // glow-gold
    
    for (let i = 0; i < count; i++) {
      // Golden ratio spiral for even distribution on sphere
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      
      // Radius of the fruit
      const r = 1.2;
      
      const x = r * Math.cos(theta) * Math.sin(phi);
      const y = r * Math.sin(theta) * Math.sin(phi);
      const z = r * Math.cos(phi);
      
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      
      color.toArray(colors, i * 3);
    }
    
    return { positions, colors };
  }, []);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uScroll: { value: 0 },
  }), []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      
      // Pass scroll progress to shader
      // Map 0 -> 30% scroll to 0 -> 1 progress for deconstruction
      const localProgress = Math.min(Math.max(scrollProgress / 0.3, 0), 1);
      
      const material = pointsRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.elapsedTime;
      material.uniforms.uScroll.value = localProgress;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.8}>
      <points ref={pointsRef} position={[2, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={uniforms}
          vertexShader={`
            uniform float uTime;
            uniform float uScroll;
            attribute vec3 color;
            varying vec3 vColor;
            
            // Simplex noise function placeholder (using sin/cos for now to save space)
            vec3 noise(vec3 p) {
              return vec3(sin(p.x * 10.0), cos(p.y * 10.0), sin(p.z * 10.0));
            }
            
            void main() {
              vColor = color;
              vec3 pos = position;
              
              // Deconstruction effect based on scroll
              if (uScroll > 0.0) {
                vec3 n = noise(pos + uTime * 0.5);
                pos += n * uScroll * 3.0; // Scatter outward
              }
              
              vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
              gl_PointSize = (20.0 / -mvPosition.z) * (1.0 - uScroll * 0.5);
              gl_Position = projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={`
            varying vec3 vColor;
            void main() {
              // Soft circular particle
              float dist = length(gl_PointCoord - vec2(0.5));
              if (dist > 0.5) discard;
              
              float alpha = 1.0 - (dist * 2.0);
              gl_FragColor = vec4(vColor, alpha);
            }
          `}
        />
      </points>
    </Float>
  );
}
