'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import Image from 'next/image';

export default function Products() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !textRef.current || !cardsRef.current || !imageRef.current) return;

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
      "-=1.2"
    )
    .fromTo(cardsRef.current.children,
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, stagger: 0.2, duration: 0.9, ease: 'elastic.out(1, 0.6)' },
      "-=0.8"
    );

    return () => {
      titleSplit.revert();
      textSplit.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="container">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', height: '100%', padding: '5vh 0' }}>
        
        <div style={{ flex: '1 1 600px' }}>
          <div style={{ marginBottom: '3rem' }}>
            <span className="eyebrow">THE SOLUTION · MONKSWAP</span>
            <h2 ref={titleRef} style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', marginBottom: '1.5rem' }}>
              Two ingredients.<br />
              One complete answer.
            </h2>
            <p ref={textRef} style={{ maxWidth: '650px', fontSize: '1.1rem', lineHeight: 1.6, opacity: 0.9 }}>
              Monk fruit provides intense, clean sweetness. Allulose delivers the bulk and texture. Together, they replicate sugar perfectly with near-zero glycemic impact.
            </p>
          </div>

          <div ref={cardsRef} style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div className="glass-card" style={{ flex: '1 1 280px' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>Monk Fruit Extract</h3>
              <div className="mono" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.85rem' }}>
                <div className="spec-line">MOGROSIDE V: 5–50%</div>
                <div className="spec-line">150–400× SUCROSE</div>
                <div className="spec-line">CALORIES: ZERO</div>
                <div className="spec-line">HEAT STABLE: 170°C</div>
              </div>
            </div>

            <div className="glass-card" style={{ flex: '1 1 280px' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>Allulose</h3>
              <div className="mono" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.85rem' }}>
                <div className="spec-line">SWEETNESS: ~70%</div>
                <div className="spec-line">0.4 KCAL/G</div>
                <div className="spec-line">GLYCEMIC INDEX: 0–5</div>
                <div className="spec-line">MAILLARD REACTION: YES</div>
              </div>
            </div>
          </div>
        </div>

        {/* Side Image */}
        <div ref={imageRef} style={{ flex: '1 1 300px', position: 'relative', height: '45vh', maxHeight: '450px', borderRadius: '40px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(61,90,62,0.1)' }}>
          <Image 
            src="/images/crystalline_powder.png" 
            alt="Golden Crystalline Powder" 
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>

      </div>
    </section>
  );
}
