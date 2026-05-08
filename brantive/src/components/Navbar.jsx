import { useEffect, useState } from 'react';
import { NAV } from '../content';
import logo from '../assets/logo.jpeg';

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 100);
      setLastY(y);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastY]);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 100,
      padding: '1.2rem 3.5rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      background: 'rgba(242,236,228,0.88)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(43,31,78,0.08)',
      transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
      transition: 'transform 0.4s ease',
    }}>
      {/* LOGO */}
      <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
        <img
          src={logo}
          alt="Brantive Logo"
          style={{ height: '40px', width: 'auto', objectFit: 'contain' }}
        />
        <span style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: '0.85rem', fontWeight: 500,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'var(--purple)',
        }}>
          Brantive
        </span>
      </a>

      {/* NAV LINKS */}
      <ul style={{ display: 'flex', gap: '2.8rem', listStyle: 'none' }}>
        {NAV.links.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              style={{
                fontSize: '0.72rem', fontWeight: 500,
                letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'var(--purple)', textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--crimson)'}
              onMouseLeave={e => e.target.style.color = 'var(--purple)'}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
