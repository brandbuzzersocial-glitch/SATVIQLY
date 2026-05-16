'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

const steps = [
  { year: '2024', title: 'MonkSwap Pro', status: 'LIVE' },
  { year: '2025', title: 'Liquid Allulose', status: 'BETA' },
  { year: '2025', title: 'Designer Sweetener Blends', status: 'R&D' },
  { year: '2026', title: 'Retail Table-Top Range', status: 'PLANNING' }
];

export default function Pipeline() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pointsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !pathRef.current || !pointsRef.current) return;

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
    .fromTo(pathRef.current,
      { strokeDashoffset: 1000, strokeDasharray: 1000 },
      { strokeDashoffset: 0, duration: 2, ease: 'sine.inOut' },
      "-=0.5"
    )
    .fromTo(pointsRef.current.children,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, stagger: 0.3, duration: 0.6, ease: 'back.out(2)' },
      "-=1.5"
    );

    return () => {
      titleSplit.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="container">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span className="eyebrow">THE ROADMAP · PIPELINE</span>
        <h2 ref={titleRef} style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', marginBottom: '10vh' }}>
          Accelerating the <br />Sugar Transition.
        </h2>

        <div style={{ position: 'relative', padding: '2rem 0' }}>
          <svg style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: '100px', overflow: 'visible', zIndex: 1 }}>
            <path 
              ref={pathRef}
              d="M0,50 Q250,0 500,50 T1000,50" 
              fill="none" 
              stroke="var(--sage)" 
              strokeWidth="2" 
              strokeDasharray="10"
              style={{ opacity: 0.3 }}
            />
          </svg>

          <div ref={pointsRef} style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 10 }}>
            {steps.map((step, index) => (
              <div key={index} style={{ textAlign: 'center', width: '200px' }}>
                <div style={{ 
                  width: '12px', height: '12px', background: 'var(--sage)', borderRadius: '50%', margin: '0 auto 1.5rem',
                  boxShadow: '0 0 15px var(--sage)'
                }} />
                <div className="mono" style={{ fontSize: '12px', color: 'var(--sage)', marginBottom: '0.5rem' }}>{step.year}</div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{step.title}</h4>
                <div className="mono" style={{ fontSize: '10px', opacity: 0.6, letterSpacing: '0.1em' }}>{step.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
