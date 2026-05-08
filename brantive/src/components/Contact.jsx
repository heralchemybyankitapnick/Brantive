import { useState } from 'react';
import { useFadeUp } from '../hooks/useFadeUp';
import { CONTACT } from '../content';

export default function Contact() {
  const ref = useFadeUp();
  const [hovered, setHovered] = useState(false);

  return (
    <section id="contact" style={{
      background: 'var(--crimson)',
      padding: '8rem 3.5rem',
      textAlign: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Corner shapes */}
      {[
        { width: 200, height: 200, top: -60, left: -60 },
        { width: 250, height: 250, bottom: -80, right: -80 },
      ].map((s, i) => (
        <div key={i} style={{
          position: 'absolute',
          border: '1.5px solid rgba(242,236,228,0.12)',
          transform: 'rotate(45deg)',
          pointerEvents: 'none',
          ...s,
        }} />
      ))}

      <div ref={ref} className="fade-up">
        <div style={{
          fontSize: '0.7rem', letterSpacing: '0.25em',
          textTransform: 'uppercase', color: 'rgba(242,236,228,0.6)',
          marginBottom: '1.5rem',
        }}>
          {CONTACT.label}
        </div>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(3rem, 7vw, 6rem)',
          fontWeight: 700, color: 'var(--bg)',
          lineHeight: 1, letterSpacing: '-0.03em',
          marginBottom: '2rem',
        }}>
          {CONTACT.heading}
        </h2>
        <p style={{
          fontSize: '0.95rem', color: 'rgba(242,236,228,0.7)',
          lineHeight: 1.8, maxWidth: '40ch',
          margin: '0 auto 3rem',
        }}>
          {CONTACT.body}
        </p>
        <a
          href={`mailto:${CONTACT.email}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            display: 'inline-block',
            border: '1.5px solid var(--bg)',
            color: hovered ? 'var(--crimson)' : 'var(--bg)',
            background: hovered ? 'var(--bg)' : 'transparent',
            padding: '1rem 3rem',
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '0.75rem', fontWeight: 500,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            textDecoration: 'none',
            transition: 'background 0.25s, color 0.25s',
          }}
        >
          {CONTACT.buttonLabel}
        </a>
      </div>
    </section>
  );
}
