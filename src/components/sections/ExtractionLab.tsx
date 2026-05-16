'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import GlassCard from '../ui/GlassCard';

const steps = [
  { 
    id: '01', 
    title: 'Water-Based Extraction', 
    desc: 'Gentle aqueous diffusion to preserve the natural molecular integrity of the Monk Fruit.',
    icon: '💧'
  },
  { 
    id: '02', 
    title: 'Triple Filtration', 
    desc: 'Successive ceramic and membrane filters remove all impurities and fibers.',
    icon: '🔬'
  },
  { 
    id: '03', 
    title: 'Ion-Exchange', 
    desc: 'Clinical-grade resin beds isolate specific Mogrosides, removing the bitter aftertaste.',
    icon: '⚛️'
  },
  { 
    id: '04', 
    title: 'Crystallization', 
    desc: 'Controlled spray drying transforms the extract into a fine, highly-soluble golden powder.',
    icon: '✨'
  }
];

export default function ExtractionLab() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pipelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !pipelineRef.current) return;

    const titleSplit = new SplitType(titleRef.current, { types: 'lines,words' });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(titleSplit.words,
      { y: 50, opacity: 0, filter: 'blur(10px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1, stagger: 0.05, ease: 'power4.out' }
    )
    .fromTo(pipelineRef.current.querySelectorAll('.pipeline-step'),
      { y: 50, opacity: 0, filter: 'blur(10px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', stagger: 0.15, duration: 1, ease: 'power3.out' },
      "-=0.5"
    );

    // Animate the line drawing
    gsap.fromTo(pipelineRef.current.querySelector('.pipeline-line'),
      { scaleY: 0 },
      { 
        scaleY: 1, 
        duration: 2, 
        ease: 'none',
        scrollTrigger: {
          trigger: pipelineRef.current,
          start: 'top 60%',
          end: 'bottom 60%',
          scrub: 1
        }
      }
    );

    return () => {
      titleSplit.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ marginBottom: '5vh' }}>
        <span className="eyebrow">THE PROCESS · CLINICAL PRECISION</span>
        <h2 ref={titleRef} style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1 }}>
          From Nature to <br />Molecular Purity.
        </h2>
      </div>

      <div ref={pipelineRef} style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', padding: '2rem 0' }}>
        
        {/* Progress Line (Background) */}
        <div 
          className="pipeline-line"
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: '50%', 
            width: '1px', 
            height: '100%', 
            background: 'var(--sage)', 
            opacity: 0.2,
            transformOrigin: 'top',
            display: 'none' // Hidden on grid, visible on mobile list if needed
          }} 
        />

        {steps.map((step, index) => (
          <div key={index} className="pipeline-step">
            <GlassCard style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem', transition: 'all 0.4s ease' }} className="hover-lift">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ color: 'var(--sage)', fontSize: '0.8rem', letterSpacing: '0.2em' }}>STEP {step.id}</span>
                <span style={{ fontSize: '1.5rem' }}>{step.icon}</span>
              </div>
              <h3 style={{ fontSize: '1.4rem' }}>{step.title}</h3>
              <p style={{ fontSize: '0.95rem', opacity: 0.8, lineHeight: 1.6 }}>{step.desc}</p>
            </GlassCard>
          </div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hover-lift:hover {
          transform: translateY(-10px);
          background: rgba(255, 255, 255, 0.12);
          box-shadow: 0 20px 40px rgba(135, 169, 107, 0.15);
        }
      `}} />
    </section>
  );
}
