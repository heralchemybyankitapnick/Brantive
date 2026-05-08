import { FOOTER } from '../content';
import logo from '../assets/logo.jpeg';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--purple)',
      color: 'rgba(242,236,228,0.4)',
      padding: '3rem 3.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem',
      fontSize: '0.75rem',
      letterSpacing: '0.05em',
    }}>
      <a href="#home" style={{
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        textDecoration: 'none',
      }}>
        <img src={logo} alt="Brantive" style={{ height: 28, width: 'auto', objectFit: 'contain', opacity: 0.85 }} />
        <span style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.3rem', fontWeight: 700,
          color: 'var(--bg)',
        }}>
          Brantive
        </span>
      </a>
      <span>{FOOTER.copyright}</span>
      <span>{FOOTER.email}</span>
    </footer>
  );
}
