'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import GlassCard from '../ui/GlassCard';
import Image from 'next/image';

export default function MaillardScience() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const heatCardRef = useRef<HTMLDivElement>(null);

  const setUHeat = useStore((state) => state.setUHeat);
  const uHeat = useStore((state) => state.uHeat);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !textRef.current || !imageRef.current || !heatCardRef.current) return;

    const titleSplit = new SplitType(titleRef.current, { types: 'lines,words' });
    const textSplit = new SplitType(textRef.current, { types: 'lines' });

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
    .fromTo(textSplit.lines,
      { y: 20, opacity: 0, filter: 'blur(5px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8, stagger: 0.1, ease: 'power3.out' },
      "-=0.6"
    )
    .fromTo(imageRef.current,
      { opacity: 0, scale: 0.9, x: 50, filter: 'blur(15px)' },
      { opacity: 1, scale: 1, x: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out' },
      "-=1"
    )
    .fromTo(heatCardRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: 'elastic.out(1, 0.7)' },
      "-=0.8"
    );

    // Heat update trigger
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top center',
      end: 'bottom center',
      onUpdate: (self) => {
        setUHeat(self.progress);
      }
    });

    return () => {
      titleSplit.revert();
      textSplit.revert();
    };
  }, [setUHeat]);

  return (
    <section ref={containerRef} className="container">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', height: '100%' }}>
        
        {/* Left Copy */}
        <div style={{ flex: '1 1 500px' }}>
          <span className="eyebrow">ALLULOSE · MAILLARD REACTION</span>
          <h2 ref={titleRef} style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', marginBottom: '2rem' }}>
            It browns.<br />
            It caramelizes.<br />
            It behaves like sugar.
          </h2>
          <p ref={textRef} style={{ fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '550px' }}>
            Unlike erythritol or stevia, allulose participates in the Maillard reaction — producing the color, crust, and caramelized flavor consumers expect.
          </p>
          
          <div className="mono" style={{ fontSize: '11px', letterSpacing: '0.15em', color: 'var(--sage)', marginBottom: '2rem' }}>
            ← SCROLL TO APPLY HEAT →
          </div>

          <div ref={heatCardRef}>
            <GlassCard style={{ display: 'inline-block', padding: '1rem 2rem' }}>
              <div className="mono" style={{ fontSize: '1.2rem', color: 'var(--glow-gold)', fontWeight: 'bold' }}>
                HEAT: {Math.round(uHeat * 220)}°C
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Right Image */}
        <div ref={imageRef} style={{ flex: '1 1 400px', position: 'relative', height: '50vh', maxHeight: '500px', borderRadius: '40px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(61,90,62,0.1)' }}>
          <Image 
            src="/images/caramelization.png" 
            alt="Golden Caramelization" 
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>
    </section>
  );
}
