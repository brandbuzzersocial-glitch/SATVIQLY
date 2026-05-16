'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import GlassCard from '../ui/GlassCard';
import Image from 'next/image';

export default function Mission() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !textRef.current || !imageRef.current || !cardsRef.current) return;

    const titleSplit = new SplitType(titleRef.current, { types: 'lines,words' });
    const textSplit = new SplitType(textRef.current.querySelectorAll('p'), { types: 'lines' });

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
    .fromTo(cardsRef.current.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 0.8, ease: 'back.out(1.7)' },
      "-=0.5"
    );

    return () => {
      titleSplit.revert();
      textSplit.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="container">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', height: '100%', padding: '5vh 0' }}>
        
        {/* Left Copy */}
        <div style={{ flex: '1 1 500px', maxHeight: '100%' }}>
          <span className="eyebrow">THE GAP</span>
          <h2 ref={titleRef} style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', marginBottom: '2rem' }}>
            101 million people.<br />
            One broken solution.
          </h2>

          <div ref={textRef} style={{ fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2.5rem', maxWidth: '600px' }}>
            <p style={{ marginBottom: '1rem' }}>
              India has more people living with diabetes than any country on earth. Everyone knows sugar is the problem. The harder question is: why hasn't anything replaced it?
            </p>
            <p>
              Satviqly exists to close that gap by providing sweeteners that actually work in an Indian kitchen.
            </p>
          </div>

          <div ref={cardsRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            <GlassCard>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem' }}>🏭 Brands</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>"Need sweeteners that survive heat and taste reformulation."</p>
            </GlassCard>
            <GlassCard>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem' }}>👨‍👩‍👧 Families</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>"Nothing works properly in an Indian kitchen. Taste fails."</p>
            </GlassCard>
          </div>
        </div>

        {/* Right Image */}
        <div ref={imageRef} style={{ flex: '1 1 400px', position: 'relative', height: '50vh', maxHeight: '500px', borderRadius: '40px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(61,90,62,0.1)' }}>
          <Image 
            src="/images/indian_mithai.png" 
            alt="Premium Indian Mithai" 
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>

      </div>
    </section>
  );
}
