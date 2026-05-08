import { useState } from 'react';
import { useFadeUp } from '../hooks/useFadeUp';
import { SERVICES } from '../content';

function ServiceCard({ number, title, description }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '2.5rem 2rem',
        borderRight: '1px solid rgba(43,31,78,0.12)',
        background: hovered ? 'var(--purple)' : 'transparent',
        transition: 'background 0.3s',
        cursor: 'default',
      }}
    >
      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '0.85rem',
        color: 'var(--crimson)',
        fontWeight: 400, marginBottom: '1.5rem',
      }}>
        {number}
      </div>
      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '1.8rem', fontWeight: 700,
        color: hovered ? 'var(--bg)' : 'var(--purple)',
        lineHeight: 1.2, marginBottom: '1rem',
        letterSpacing: '-0.01em',
        transition: 'color 0.3s',
      }}>
        {title}
      </div>
      <p style={{
        fontSize: '0.82rem', lineHeight: 1.8,
        color: hovered ? 'rgba(242,236,228,0.7)' : 'var(--muted)',
        transition: 'color 0.3s',
      }}>
        {description}
      </p>
    </div>
  );
}

export default function Services() {
  const headerRef = useFadeUp();
  const gridRef = useFadeUp();

  return (
    <section id="services" style={{ padding: '8rem 3.5rem', background: 'var(--bg)' }}>
      {/* Header */}
      <div ref={headerRef} className="fade-up" style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-end', marginBottom: '4rem',
      }}>
        <div>
          <div style={{
            fontSize: '0.7rem', letterSpacing: '0.25em',
            textTransform: 'uppercase', color: 'var(--crimson)',
            marginBottom: '0.75rem',
            display: 'flex', alignItems: 'center', gap: '1rem',
          }}>
            <span style={{ display: 'block', width: '2.5rem', height: 1, background: 'var(--crimson)' }} />
            {SERVICES.label}
          </div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
            fontWeight: 700, color: 'var(--purple)',
            letterSpacing: '-0.02em', lineHeight: 1.1,
          }}>
            {SERVICES.heading}
          </h2>
        </div>
      </div>

      {/* Grid */}
      <div ref={gridRef} className="fade-up" style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${SERVICES.items.length}, 1fr)`,
        border: '1px solid rgba(43,31,78,0.12)',
      }}>
        {SERVICES.items.map((item, i) => (
          <ServiceCard key={i} {...item} />
        ))}
      </div>
    </section>
  );
}
