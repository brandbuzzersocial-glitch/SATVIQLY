'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, PerformanceMonitor } from '@react-three/drei';
import { Suspense, useState } from 'react';
import MonkFruitHero from './MonkFruitHero';
// import ExtractionFlow from './ExtractionFlow';
// import MaillardMesh from './MaillardMesh';

export default function Scene() {
  const [dpr, setDpr] = useState(1.5);

  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={dpr}
        gl={{ antialias: true, alpha: true }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)}>
          <Suspense fallback={null}>
            <Environment preset="city" />
            <ambientLight intensity={0.4} color="#FFF8E7" />
            <pointLight position={[5, 10, 5]} intensity={0.6} />
            
            <MonkFruitHero />
            {/* <ExtractionFlow /> */}
            {/* <MaillardMesh /> */}
          </Suspense>
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
