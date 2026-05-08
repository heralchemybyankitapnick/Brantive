import { HERO } from '../content';

export default function Hero() {
  return (
    <section id="home" style={{
      position: 'relative',
      minHeight: '100vh',
      padding: '7rem 3.5rem 0',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--bg)',
    }}>
      {/* Decorative diamond shapes */}
      <Shape style={{ width: 210, height: 210, top: '8%', right: '22%' }} />
      <Shape style={{ width: 155, height: 155, top: '7%', right: '4%' }} />
      <Shape style={{ width: 130, height: 130, top: '42%', right: '2%' }} />

      {/* Blurred blob */}
      <div style={{
        position: 'absolute', bottom: '12%', right: '12%',
        width: 280, height: 280, borderRadius: '50%',
        background: 'rgba(180,160,210,0.18)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      {/* Giant headline */}
      <h1 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 700,
        lineHeight: 0.9,
        letterSpacing: '-0.01em',
        fontSize: 'clamp(5rem, 14vw, 13rem)',
        color: 'var(--purple)',
        marginTop: '0.5rem',
        position: 'relative',
        zIndex: 2,
        userSelect: 'none',
      }}>
        {HERO.headlineLine1}<br />
        {HERO.headlineLine2}<br />
        <span style={{ color: 'var(--crimson)', display: 'block' }}>{HERO.headlineAccent}</span>
        {HERO.headlineLine3}
      </h1>

      {/* Tagline row */}
      <div style={{
        position: 'relative', zIndex: 2,
        marginTop: '1.5rem',
        display: 'flex', alignItems: 'flex-start', gap: '2.5rem',
        paddingBottom: '2rem',
      }}>
        {/* Double divider lines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', paddingTop: '0.4rem', flexShrink: 0 }}>
          <div style={{ width: 80, height: 2, background: 'var(--crimson)' }} />
          <div style={{ width: 80, height: 2, background: 'var(--purple)', opacity: 0.3 }} />
        </div>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
          fontWeight: 400, fontStyle: 'italic',
          color: 'var(--crimson)', lineHeight: 1.7,
          maxWidth: '38ch',
          whiteSpace: 'pre-line',
        }}>
          {HERO.tagline}
        </p>
      </div>

      {/* Watermark */}
      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 700,
        fontSize: 'clamp(6rem, 18vw, 16rem)',
        color: 'transparent',
        WebkitTextStroke: '1.5px rgba(43,31,78,0.1)',
        lineHeight: 0.85,
        letterSpacing: '-0.02em',
        position: 'relative', zIndex: 1,
        marginTop: '-1rem',
        pointerEvents: 'none',
        userSelect: 'none',
        overflow: 'hidden',
      }}>
        {HERO.watermark}
      </div>
    </section>
  );
}

function Shape({ style }) {
  return (
    <div style={{
      position: 'absolute',
      border: '1.5px solid var(--shape-border)',
      transform: 'rotate(45deg)',
      pointerEvents: 'none',
      ...style,
    }} />
  );
}
