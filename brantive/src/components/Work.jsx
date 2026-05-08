import { useFadeUp } from '../hooks/useFadeUp';
import { WORK } from '../content';

function WorkItem({ tag, title, letter, image, tall }) {
  return (
    <div style={{
      background: 'var(--purple)',
      position: 'relative',
      overflow: 'hidden',
      cursor: 'pointer',
      gridRow: tall ? 'span 2' : 'span 1',
      aspectRatio: tall ? 'unset' : '16/10',
      minHeight: tall ? '100%' : 'auto',
    }}>
      {/* Placeholder letter or image */}
      {image ? (
        <img src={image} alt={title} style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%', objectFit: 'cover',
        }} />
      ) : (
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '8rem', fontWeight: 700,
          color: 'rgba(242,236,228,0.05)',
          letterSpacing: '-0.05em',
          userSelect: 'none',
        }}>
          {letter}
        </div>
      )}

      {/* Overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '2rem',
        background: 'linear-gradient(to top, rgba(43,31,78,0.9) 0%, transparent 60%)',
      }}>
        <div style={{
          fontSize: '0.65rem', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--crimson)',
          marginBottom: '0.4rem',
        }}>
          {tag}
        </div>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.5rem', fontWeight: 700,
          color: 'var(--bg)', lineHeight: 1.2,
        }}>
          {title}
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const headerRef = useFadeUp();
  const gridRef = useFadeUp();

  return (
    <section id="work" style={{
      padding: '8rem 3.5rem',
      background: 'var(--bg)',
      borderTop: '1px solid rgba(43,31,78,0.1)',
    }}>
      <div ref={headerRef} className="fade-up" style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-end', marginBottom: '3rem',
      }}>
        <div>
          <div style={{
            fontSize: '0.7rem', letterSpacing: '0.25em',
            textTransform: 'uppercase', color: 'var(--crimson)',
            marginBottom: '0.75rem',
            display: 'flex', alignItems: 'center', gap: '1rem',
          }}>
            <span style={{ display: 'block', width: '2.5rem', height: 1, background: 'var(--crimson)' }} />
            {WORK.label}
          </div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
            fontWeight: 700, color: 'var(--purple)',
            letterSpacing: '-0.02em', lineHeight: 1.1,
          }}>
            {WORK.heading}
          </h2>
        </div>
      </div>

      <div ref={gridRef} className="fade-up" style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr',
        gridTemplateRows: 'auto auto',
        gap: '1.5rem',
      }}>
        {WORK.items.map((item, i) => (
          <WorkItem key={i} {...item} />
        ))}
      </div>
    </section>
  );
}
