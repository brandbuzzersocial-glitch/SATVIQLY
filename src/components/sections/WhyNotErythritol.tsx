'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import GlassCard from '../ui/GlassCard';

export default function WhyNotErythritol() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !tableRef.current) return;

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
    .fromTo(tableRef.current.querySelectorAll('tr'),
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out' },
      "-=0.5"
    );

    return () => {
      titleSplit.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="container">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span className="eyebrow">THE COMPETITION · COMPARISON</span>
        <h2 ref={titleRef} style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', marginBottom: '3rem' }}>
          Why MonkSwap beats <br />the old alternatives.
        </h2>

        <GlassCard>
          <div ref={tableRef} style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr className="mono" style={{ color: 'var(--sage)', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
                  <th style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)' }}>FEATURE</th>
                  <th style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)' }}>ERYTHRITOL</th>
                  <th style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)' }}>STEVIA</th>
                  <th style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', color: 'var(--glow-gold)' }}>MONKSWAP</th>
                </tr>
              </thead>
              <tbody className="mono" style={{ fontSize: '0.9rem' }}>
                <tr>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)' }}>AFTERTASTE</td>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)' }}>COOLING EFFECT</td>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)' }}>BITTER/METALLIC</td>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)', color: 'var(--glow-gold)' }}>CLEAN/NEUTRAL</td>
                </tr>
                <tr>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)' }}>DIGESTION</td>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)' }}>LAXATIVE (HIGH)</td>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)' }}>NEUTRAL</td>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)', color: 'var(--glow-gold)' }}>HIGH TOLERANCE</td>
                </tr>
                <tr>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)' }}>COOKING</td>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)' }}>GRITTY TEXTURE</td>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)' }}>POOR BULK</td>
                  <td style={{ padding: '1.2rem 1rem', borderBottom: '1px solid var(--glass-border)', color: 'var(--glow-gold)' }}>PERFECT BULK</td>
                </tr>
                <tr>
                  <td style={{ padding: '1.2rem 1rem' }}>BROWNING</td>
                  <td style={{ padding: '1.2rem 1rem' }}>NONE</td>
                  <td style={{ padding: '1.2rem 1rem' }}>NONE</td>
                  <td style={{ padding: '1.2rem 1rem', color: 'var(--glow-gold)' }}>MAILLARD ACTIVE</td>
                </tr>
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
