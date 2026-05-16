'use client';

import { useEffect, useState } from 'react';
import { gsap } from 'gsap';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      padding: scrolled ? '1rem 5vw' : '2rem 5vw',
      background: scrolled ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px) saturate(1.8)' : 'none',
      borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div className="mono" style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--deep-leaf)', letterSpacing: '0.1em' }}>
        SATVIQLY
      </div>
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <a href="#" style={{ color: 'var(--deep-leaf)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }} className="nav-link">Science</a>
        <a href="#" style={{ color: 'var(--deep-leaf)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }} className="nav-link">Products</a>
        <a href="#" style={{ color: 'var(--deep-leaf)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }} className="nav-link">Applications</a>
        <button className="primary-btn" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>Get Sample</button>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .nav-link { position: relative; }
        .nav-link::after {
          content: ''; position: absolute; bottom: -4px; left: 0; width: 0%; height: 1px; background: var(--sage); transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }
      `}} />
    </nav>
  );
}
