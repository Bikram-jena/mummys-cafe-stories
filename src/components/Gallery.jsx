import { useState } from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const photos = [
  { src: '/brownie.png', label: 'Brownie with Ice Cream' },
  { src: '/waffle-mocktail.png', label: 'Choco Waffle + Mocktail' },
  { src: '/iced-tea.png', label: 'Iced Tea' },
  { src: '/boba-shake.png', label: 'Boba Shake' },
  { src: '/waffles-bogo.png', label: 'Buy 1 Get 1 Waffles' },
  { src: '/ice-cream.png', label: 'Ice Cream Bowl' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  const prev = () => setLightbox(l => (l - 1 + photos.length) % photos.length);
  const next = () => setLightbox(l => (l + 1) % photos.length);

  return (
    <section id="gallery" style={{ padding: '6rem 2rem', background: 'var(--cream-light)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-label">Food Gallery</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'var(--brown-dark)' }}>
            Feast Your Eyes 📸
          </h2>
          <p style={{ color: 'var(--text-mid)', marginTop: '0.75rem' }}>Click any photo to view it in full screen</p>
        </div>

        {/* Masonry-style grid */}
        <div style={{ columns: '3 280px', gap: '1rem' }}>
          {photos.map((p, i) => (
            <div key={i} style={{
              breakInside: 'avoid', marginBottom: '1rem',
              borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
              position: 'relative', boxShadow: '0 4px 20px rgba(44,24,16,0.1)',
              transition: 'transform 0.3s ease',
            }}
              onClick={() => setLightbox(i)}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img src={p.src} alt={p.label} style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(44,24,16,0.7) 0%, transparent 50%)',
                opacity: 0, transition: 'opacity 0.3s',
                display: 'flex', alignItems: 'flex-end', padding: '1rem',
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0}
              >
                <span style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>{p.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p style={{ color: 'var(--text-mid)', marginBottom: '1rem', fontSize: '1rem' }}>
            See more mouthwatering posts on our Instagram!
          </p>
          <a href="https://www.instagram.com/mummys_cafestories/" target="_blank" rel="noopener noreferrer"
            style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)', color: 'white', padding: '0.85rem 2rem', borderRadius: 50, textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            📷 Follow @mummys_cafestories
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }} onClick={() => setLightbox(null)}>
          <button onClick={e => { e.stopPropagation(); prev(); }} style={{ position: 'absolute', left: 24, background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white', borderRadius: '50%', width: 48, height: 48, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FiChevronLeft size={22} />
          </button>
          <img src={photos[lightbox].src} alt="" style={{ maxHeight: '85vh', maxWidth: '85vw', borderRadius: 16, objectFit: 'contain' }} onClick={e => e.stopPropagation()} />
          <button onClick={e => { e.stopPropagation(); next(); }} style={{ position: 'absolute', right: 24, background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white', borderRadius: '50%', width: 48, height: 48, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FiChevronRight size={22} />
          </button>
          <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: 24, right: 24, background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white', borderRadius: '50%', width: 40, height: 40, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FiX size={18} />
          </button>
          <div style={{ position: 'absolute', bottom: 24, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
            {photos[lightbox].label}
          </div>
        </div>
      )}
    </section>
  );
}
