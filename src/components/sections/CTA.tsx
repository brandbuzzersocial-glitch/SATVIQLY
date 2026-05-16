'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import SplitType from 'split-type';

export default function CTA() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !contentRef.current) return;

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
    .fromTo(contentRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      "-=0.5"
    );

    return () => {
      titleSplit.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="container" style={{ textAlign: 'center', background: 'var(--deep-leaf)', color: 'var(--bone)', margin: '0', maxWidth: 'none', width: '100%' }}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h2 ref={titleRef} style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginBottom: '3rem', color: 'var(--bone)' }}>
          Ready to Reformulate?
        </h2>
        
        <div ref={contentRef} style={{ maxWidth: '600px' }}>
          <p style={{ fontSize: '1.2rem', marginBottom: '4rem', opacity: 0.8 }}>
            Join the research-led movement to make sugar replacement a reality in the Indian market.
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <button className="primary-btn" style={{ padding: '15px 40px', fontSize: '1rem' }}>Request Technical Samples</button>
            <button className="ghost-btn" style={{ padding: '15px 40px', fontSize: '1rem', borderColor: 'var(--bone)', color: 'var(--bone)' }}>Talk to a Scientist</button>
          </div>
        </div>

        <div style={{ marginTop: '10vh', fontSize: '10px', opacity: 0.4 }} className="mono">
          © 2026 SATVIQLY FOOD PVT. LTD. · ALL RIGHTS RESERVED
        </div>
      </div>
    </section>
  );
}
