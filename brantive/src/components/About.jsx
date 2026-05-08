import { useFadeUp } from '../hooks/useFadeUp';
import { ABOUT } from '../content';

export default function About() {
  const ref = useFadeUp();

  return (
    <section id="about" style={{
      background: 'var(--purple)',
      color: 'var(--bg)',
      padding: '8rem 3.5rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative shape */}
      <div style={{
        position: 'absolute', top: -80, right: -80,
        width: 300, height: 300,
        border: '1.5px solid rgba(242,236,228,0.1)',
        transform: 'rotate(45deg)',
        pointerEvents: 'none',
      }} />

      <div ref={ref} className="fade-up" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '6rem',
        alignItems: 'center',
        maxWidth: 1200,
      }}>
        {/* Left */}
        <div>
          <div style={{
            fontSize: '0.7rem', letterSpacing: '0.25em',
            textTransform: 'uppercase', color: 'var(--crimson)',
            marginBottom: '1.5rem',
            display: 'flex', alignItems: 'center', gap: '1rem',
          }}>
            {ABOUT.label}
            <span style={{ display: 'block', width: '2.5rem', height: 1, background: 'var(--crimson)' }} />
          </div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: 600, lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}>
            {ABOUT.heading}
          </h2>
          <p style={{
            fontSize: '0.95rem', lineHeight: 1.9,
            color: 'rgba(242,236,228,0.65)',
            marginTop: '1.5rem',
          }}>
            {ABOUT.body}
          </p>
        </div>

        {/* Right — stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          {ABOUT.stats.map(({ number, label }) => (
            <div key={label}>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '4rem', fontWeight: 700,
                color: 'var(--crimson)', lineHeight: 1,
              }}>
                {number}
              </div>
              <div style={{
                fontSize: '0.75rem', letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'rgba(242,236,228,0.5)',
                marginTop: '0.4rem',
              }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
