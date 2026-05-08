import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#menu', label: 'Menu' },
    { href: '#about', label: 'About' },
    { href: '#offers', label: 'Offers' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: scrolled ? '0.75rem 2rem' : '1.25rem 2rem',
      background: scrolled ? 'rgba(44,24,16,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      transition: 'all 0.3s ease',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
        <img src="/logo.png" alt="Mummy's Cafe Stories" style={{ height: 48, width: 48, borderRadius: '50%' }} />
        <div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1rem', color: 'var(--cream)', lineHeight: 1.1 }}>Mummy's</div>
          <div style={{ fontFamily: 'Caveat, cursive', fontSize: '0.85rem', color: 'var(--gold)', lineHeight: 1 }}>Cafe Stories</div>
        </div>
      </a>

      {/* Desktop Links */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
        {links.map(l => (
          <a key={l.href} href={l.href} style={{
            color: 'var(--cream)', textDecoration: 'none', fontSize: '0.9rem',
            fontWeight: 500, opacity: 0.85, transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => e.target.style.opacity = 1}
            onMouseLeave={e => e.target.style.opacity = 0.85}
          >{l.label}</a>
        ))}
        <a href="https://wa.me/918249711988?text=Hi! I'd like to order from Mummy's Cafe Stories"
          target="_blank" rel="noopener noreferrer"
          style={{ background: '#25D366', color: 'white', padding: '0.5rem 1.25rem', borderRadius: 50, fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'all 0.2s' }}>
          <FaWhatsapp size={16} /> Order Now
        </a>
      </div>

      {/* Mobile Toggle */}
      <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', background: 'none', border: 'none', color: 'var(--cream)', cursor: 'pointer' }} className="mobile-toggle">
        {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(44,24,16,0.98)', zIndex: 999,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem',
        }}>
          <button onClick={() => setMenuOpen(false)} style={{ position: 'absolute', top: '1.5rem', right: '2rem', background: 'none', border: 'none', color: 'var(--cream)', cursor: 'pointer' }}>
            <FiX size={28} />
          </button>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{
              color: 'var(--cream)', textDecoration: 'none', fontSize: '1.5rem',
              fontFamily: 'Playfair Display, serif', fontWeight: 600,
            }}>{l.label}</a>
          ))}
          <a href="https://wa.me/918249711988?text=Hi! I'd like to order" target="_blank" rel="noopener noreferrer"
            style={{ background: '#25D366', color: 'white', padding: '0.85rem 2rem', borderRadius: 50, fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaWhatsapp size={18} /> Order on WhatsApp
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
