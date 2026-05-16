'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';

export default function MeshGradientBg() {
  const setMousePosition = useStore((state) => state.setMousePosition);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      
      document.documentElement.style.setProperty('--mx', `${x}%`);
      document.documentElement.style.setProperty('--my', `${y}%`);
      
      setMousePosition(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [setMousePosition]);

  return null; // The background is rendered on the body tag via CSS
}
