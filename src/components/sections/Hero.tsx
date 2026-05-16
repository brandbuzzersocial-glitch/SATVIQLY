'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import SplitType from 'split-type';

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const btnGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headingRef.current || !subtextRef.current || !btnGroupRef.current) return;

    const headingSplit = new SplitType(headingRef.current, { types: 'lines,words' });
    const subtextSplit = new SplitType(subtextRef.current, { types: 'lines' });

    const tl = gsap.timeline();

    tl.fromTo(headingSplit.words, 
      { y: 100, opacity: 0, filter: 'blur(10px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2, stagger: 0.05, ease: 'power4.out' }
    )
    .fromTo(subtextSplit.lines,
      { y: 20, opacity: 0, filter: 'blur(5px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1, stagger: 0.1, ease: 'power3.out' },
      "-=0.8"
    )
    .fromTo(btnGroupRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      "-=0.5"
    );

    return () => {
      headingSplit.revert();
      subtextSplit.revert();
    };
  }, []);

  return (
    <section className="container">
      <div style={{ maxWidth: '800px', position: 'relative', zIndex: 10 }}>
        <span className="eyebrow" style={{ opacity: 0.8 }}>ENGINEERING THE FUTURE OF SWEETNESS</span>
        <h1 ref={headingRef} style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 1.1, marginBottom: '2rem' }}>
          Sweetness, <br />
          <span style={{ color: 'var(--sage)' }}>Redefined by Science.</span>
        </h1>
        <p ref={subtextRef} style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)', lineHeight: 1.6, marginBottom: '3rem', opacity: 0.9 }}>
          India’s first research-led monk fruit and allulose solutions.<br /> 
          Making sugar replacement practical, permanent, and accessible.
        </p>
        <div ref={btnGroupRef} style={{ display: 'flex', gap: '1.5rem' }}>
          <button className="primary-btn">Explore Our Solutions</button>
          <button className="ghost-btn">The Science Behind It</button>
        </div>
      </div>
    </section>
  );
}
