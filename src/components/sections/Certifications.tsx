'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

const certs = [
  { name: 'FSSAI CERTIFIED', icon: '🇮🇳' },
  { name: 'GMP FACILITY', icon: '✅' },
  { name: 'ISO 22000', icon: '🛡️' },
  { name: 'NON-GMO', icon: '🌱' },
  { name: 'KOSHER', icon: '🔯' },
  { name: 'HALAL', icon: '☪️' }
];

export default function Certifications() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !orbitRef.current) return;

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
    .fromTo(orbitRef.current,
      { scale: 0.5, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: 'expo.out' },
      "-=0.5"
    );

    return () => {
      titleSplit.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="container" style={{ overflow: 'hidden' }}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <span className="eyebrow">QUALITY · STANDARDS</span>
        <h2 ref={titleRef} style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', marginBottom: '5vh' }}>
          Certified Safety.<br />Uncompromising Quality.
        </h2>

        <div 
          ref={orbitRef}
          style={{ 
            position: 'relative', 
            width: 'min(500px, 80vw)', 
            height: 'min(500px, 80vw)', 
            borderRadius: '50%', 
            border: '1px dashed var(--glass-border)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--sage)' }}>
            GMP GRADE
          </div>

          {certs.map((cert, index) => {
            const angle = (index / certs.length) * Math.PI * 2;
            const radius = 'min(250px, 40vw)';
            return (
              <div 
                key={index}
                className="cert-badge mono"
                style={{
                  position: 'absolute',
                  transform: `translate(calc(cos(${angle}) * ${radius}), calc(sin(${angle}) * ${radius}))`,
                  background: 'white',
                  padding: '12px 20px',
                  borderRadius: '30px',
                  fontSize: '10px',
                  fontWeight: 'bold',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  animation: `orbit-float 8s infinite linear ${index * 0.5}s`
                }}
              >
                <span>{cert.icon}</span> {cert.name}
              </div>
            );
          })}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes orbit-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}} />
    </section>
  );
}
