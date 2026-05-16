'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { useStore } from '@/store/useStore';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroller({ children }: { children: React.ReactNode }) {
  const setScrollProgress = useStore((state) => state.setScrollProgress);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    lenis.on('scroll', (e: any) => {
      setScrollProgress(e.progress);
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    
    gsap.ticker.lagSmoothing(0, 0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, [setScrollProgress]);

  return <>{children}</>;
}
