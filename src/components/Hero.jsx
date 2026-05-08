import { FaWhatsapp, FaMapMarkerAlt, FaUtensils } from 'react-icons/fa';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 1s ease, transform 1s ease';
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    });
  }, []);

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1A0A04 0%, #2C1810 40%, #3D1F12 70%, #1A0A04 100%)',
      display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      paddingTop: '5rem',
    }}>
      {/* Background texture circles */}
      <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,168,83,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-15%', left: '-10%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(160,82,45,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

      {/* Decorative dots */}
      {[...Array(20)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: Math.random() * 4 + 2,
          height: Math.random() * 4 + 2,
          borderRadius: '50%',
          background: 'rgba(212,168,83,0.3)',
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          pointerEvents: 'none',
        }} />
      ))}

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', width: '100%' }} className="hero-grid">
        {/* Left Content */}
        <div ref={heroRef}>
          <span style={{ fontFamily: 'Caveat, cursive', fontSize: '1.2rem', color: 'var(--gold)', display: 'block', marginBottom: '1rem' }}>
            ☕ Welcome to Patia's Cosiest Cafe
          </span>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 800,
            color: 'var(--cream)',
            lineHeight: 1.15,
            marginBottom: '1.5rem',
          }}>
            Fresh Waffles,<br />
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Brownies</em> &<br />
            Cold Coffee 🍫
          </h1>
          <p style={{ color: 'rgba(245,230,211,0.75)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2rem', maxWidth: 420 }}>
            Pocket-friendly desserts and beverages near CTTC College, Patia. A cozy spot for students, friends, and food lovers.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <a href="#menu" className="btn-primary">
              <FaUtensils size={14} /> View Menu
            </a>
            <a href="https://wa.me/918249711988?text=Hi! I'd like to order from Mummy's Cafe Stories 😊"
              target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <FaWhatsapp size={16} /> Order on WhatsApp
            </a>
            <a href="https://share.google/7qOm6RONuYAEW6q0r"
              target="_blank" rel="noopener noreferrer" className="btn-outline">
              <FaMapMarkerAlt size={14} /> Get Directions
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
            {[
              { num: '50+', label: 'Menu Items' },
              { num: '₹49', label: 'Starts From' },
              { num: '4.5★', label: 'Google Rating' },
            ].map(s => (
              <div key={s.num}>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold)' }}>{s.num}</div>
                <div style={{ color: 'rgba(245,230,211,0.6)', fontSize: '0.8rem', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Food Images Collage */}
        <div style={{ position: 'relative', height: 520 }} className="hero-collage">
          {/* Main image */}
          <div style={{
            position: 'absolute', top: 0, right: 0,
            width: '75%', height: '60%',
            borderRadius: '20px 20px 60px 20px',
            overflow: 'hidden',
            boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
            border: '3px solid rgba(212,168,83,0.3)',
          }}>
            <img src="/brownie.png" alt="Brownie with Ice Cream" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            <div style={{ position: 'absolute', bottom: 12, left: 12, background: 'rgba(44,24,16,0.9)', backdropFilter: 'blur(8px)', borderRadius: 8, padding: '6px 12px' }}>
              <span style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.9rem' }}>Brownie + Ice Cream</span>
              <span style={{ color: 'var(--cream)', fontSize: '0.8rem', marginLeft: 8 }}>₹79 only</span>
            </div>
          </div>

          {/* Bottom left image */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0,
            width: '55%', height: '48%',
            borderRadius: '20px 60px 20px 20px',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
            border: '3px solid rgba(212,168,83,0.3)',
          }}>
            <img src="/boba-shake.png" alt="Boba Shake" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            <div style={{ position: 'absolute', bottom: 12, left: 12, background: 'rgba(44,24,16,0.9)', backdropFilter: 'blur(8px)', borderRadius: 8, padding: '6px 12px' }}>
              <span style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.85rem' }}>Boba Shake ₹99</span>
            </div>
          </div>

          {/* Small floating card */}
          <div style={{
            position: 'absolute', top: '42%', left: '10%',
            background: 'rgba(44,24,16,0.95)', backdropFilter: 'blur(12px)',
            borderRadius: 16, padding: '1rem 1.25rem',
            border: '1px solid rgba(212,168,83,0.4)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            zIndex: 2,
          }}>
            <div style={{ fontFamily: 'Caveat, cursive', color: 'var(--gold)', fontSize: '0.9rem' }}>Today's Special</div>
            <div style={{ color: 'var(--cream)', fontWeight: 600, fontSize: '0.95rem' }}>Choc Waffle + Mocktail</div>
            <div style={{ color: '#25D366', fontWeight: 700, fontSize: '1.1rem' }}>₹99 Only 🎉</div>
          </div>

          {/* Decorative ring */}
          <div style={{ position: 'absolute', top: -20, right: -20, width: 150, height: 150, borderRadius: '50%', border: '2px dashed rgba(212,168,83,0.2)', pointerEvents: 'none' }} />
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        color: 'rgba(245,230,211,0.4)', fontSize: '0.75rem',
        animation: 'bounce 2s infinite',
      }}>
        <span>Scroll</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(245,230,211,0.4), transparent)' }} />
      </div>

      <style>{`
        @keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(8px)} }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .hero-collage { height: 320px !important; }
        }
      `}</style>
    </section>
  );
}
