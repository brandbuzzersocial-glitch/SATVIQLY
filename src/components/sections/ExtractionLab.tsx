'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import GlassCard from '../ui/GlassCard';

export default function ExtractionLab() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !textRef.current || !listRef.current) return;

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
    .fromTo(listRef.current.children,
      { x: 30, opacity: 0, filter: 'blur(5px)' },
      { x: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power3.out' },
      "-=0.5"
    );

    return () => {
      titleSplit.revert();
      textSplit.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="container">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', height: '100%' }}>
        
        <div style={{ flex: '1 1 500px' }}>
          <span className="eyebrow">THE PROCESS · EXTRACTION</span>
          <h2 ref={titleRef} style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', marginBottom: '2rem' }}>
            Clinical Purity.<br />
            Nature's Blueprint.
          </h2>
          <div ref={textRef} style={{ fontSize: '1.1rem', lineHeight: 1.6, opacity: 0.9, maxWidth: '600px' }}>
            <p>
              We don’t just source ingredients; we engineer their extraction. Our process ensures the highest mogroside content and the cleanest allulose profiles, removing the bitter aftertastes associated with lower-grade alternatives.
            </p>
          </div>
        </div>

        <div style={{ flex: '1 1 400px' }}>
          <GlassCard>
            <ul ref={listRef} style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <li className="mono" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                <span style={{ color: 'var(--sage)' }}>01</span> WATER-BASED EXTRACTION
              </li>
              <li className="mono" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                <span style={{ color: 'var(--sage)' }}>02</span> TRIPLE FILTRATION
              </li>
              <li className="mono" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                <span style={{ color: 'var(--sage)' }}>03</span> ION-EXCHANGE PURIFICATION
              </li>
              <li className="mono">
                <span style={{ color: 'var(--sage)' }}>04</span> SPRAY DRYING CRYSTALLIZATION
              </li>
            </ul>
          </GlassCard>
        </div>

      </div>
    </section>
  );
}
