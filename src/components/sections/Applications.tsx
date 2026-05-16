'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import GlassCard from '../ui/GlassCard';

const apps = [
  { icon: '🍦', title: 'Dairy & Ice Cream', desc: 'Maintains creamy mouthfeel and prevents recrystallization.' },
  { icon: '🥐', title: 'Bakery & Crusts', desc: 'Enables Maillard browning and provides structure to dough.' },
  { icon: '🧉', title: 'Beverages', desc: 'Zero-calorie sweetness with a neutral, clean finish.' },
  { icon: '🍬', title: 'Confectionery', desc: 'Ideal for chocolates, fudges, and soft candies.' }
];

export default function Applications() {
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
      { scale: 0.8, opacity: 0, filter: 'blur(10px)' },
      { scale: 1, opacity: 1, filter: 'blur(0px)', stagger: 0.1, duration: 1, ease: 'power3.out' },
      "-=0.5"
    );

    return () => {
      titleSplit.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="container">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span className="eyebrow">THE APPLICATIONS · VERSATILITY</span>
        <h2 ref={titleRef} style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', marginBottom: '3rem' }}>
          Formulating the <br />Future of Food.
        </h2>

        <div ref={gridRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {apps.map((app, index) => (
            <GlassCard key={index} style={{ transition: 'transform 0.4s ease' }} className="app-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{app.icon}</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>{app.title}</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: 1.5 }}>{app.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .app-card:hover { transform: translateY(-10px); }
      `}} />
    </section>
  );
}
