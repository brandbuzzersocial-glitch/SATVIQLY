'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import GlassCard from '../ui/GlassCard';

const stats = [
  { label: 'GLYCEMIC INDEX', value: '0', suffix: '', desc: 'Clinically verified 0-GI, making it safe for diabetics and keto diets.' },
  { label: 'TASTE PARITY', value: '95', suffix: '%', desc: 'Virtually indistinguishable from sucrose in blind culinary tests.' },
  { label: 'HEAT STABILITY', value: '220', suffix: '°C', desc: 'Superior heat resistance for baking, frying, and industrial processing.' },
  { label: 'WATER REDUCTION', value: '80', suffix: '%', desc: 'Requires significantly less water than traditional sugarcane farming.' }
];

export default function ImpactStats() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !gridRef.current) return;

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
    .fromTo(gridRef.current.children,
      { y: 40, opacity: 0, filter: 'blur(10px)' },
      { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: 'power3.out' },
      "-=0.5"
    );

    // Animate the counter numbers
    gridRef.current.querySelectorAll('.stat-value').forEach((el) => {
      const targetValue = parseInt(el.getAttribute('data-value') || '0');
      gsap.fromTo(el, 
        { innerText: '0' },
        { 
          innerText: targetValue, 
          duration: 2, 
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: el,
            start: 'top 80%'
          }
        }
      );
    });

    return () => {
      titleSplit.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="container">
      <div style={{ marginBottom: '8vh', textAlign: 'center' }}>
        <span className="eyebrow">THE FUTURE · DATA-DRIVEN IMPACT</span>
        <h2 ref={titleRef} style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1 }}>
          The Practical Future <br />of Global Sweetness.
        </h2>
      </div>

      <div ref={gridRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {stats.map((stat, index) => (
          <div key={index}>
            <GlassCard style={{ textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', padding: '3rem 2rem' }}>
              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--sage)', letterSpacing: '0.2em' }}>{stat.label}</div>
              <div style={{ fontSize: '3.5rem', fontWeight: 500, color: 'var(--deep-leaf)' }}>
                <span className="stat-value" data-value={stat.value}>0</span>{stat.suffix}
              </div>
              <p style={{ fontSize: '0.9rem', opacity: 0.7, lineHeight: 1.6 }}>{stat.desc}</p>
            </GlassCard>
          </div>
        ))}
      </div>
    </section>
  );
}
