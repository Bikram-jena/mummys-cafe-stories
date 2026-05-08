import { FaMapMarkerAlt } from 'react-icons/fa';

export default function About() {
  const highlights = [
    { emoji: '💰', title: 'Pocket Friendly', desc: 'Starting at just ₹49. Best value desserts & beverages in Patia.' },
    { emoji: '🎓', title: 'Student Friendly', desc: 'Right near CTTC College — your go-to hangout between classes.' },
    { emoji: '🍫', title: 'Fresh Every Day', desc: 'Made fresh daily. No compromises on taste or quality.' },
    { emoji: '☕', title: 'Cozy Ambience', desc: 'Warm, welcoming space perfect for chilling with friends.' },
  ];

  return (
    <section id="about" style={{ padding: '6rem 2rem', background: 'var(--brown-dark)', position: 'relative', overflow: 'hidden' }}>
      {/* Background glow */}
      <div style={{ position: 'absolute', top: '20%', right: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,168,83,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="about-grid">
        {/* Image Side */}
        <div style={{ position: 'relative' }}>
          <div style={{ borderRadius: '24px 24px 80px 24px', overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,0.5)', border: '3px solid rgba(212,168,83,0.2)' }}>
            <img src="/waffle-mocktail.png" alt="Cafe food" style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', objectPosition: 'top' }} />
          </div>
          {/* Floating location card */}
          <div style={{
            position: 'absolute', bottom: -20, right: -20,
            background: 'var(--gold)', borderRadius: 16, padding: '1rem 1.5rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            maxWidth: 220,
          }}>
            <FaMapMarkerAlt style={{ color: 'var(--brown-dark)', marginBottom: 6 }} />
            <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--brown-dark)', lineHeight: 1.4 }}>
              Lower Ground Floor<br />Navayuga Hotels & Resorts,<br />Infocity Ave, Patia, BBSR
            </div>
          </div>
          {/* Decorative element */}
          <div style={{ position: 'absolute', top: -15, left: -15, width: 80, height: 80, borderRadius: '50%', background: 'rgba(212,168,83,0.15)', border: '2px dashed rgba(212,168,83,0.3)' }} />
        </div>

        {/* Text Side */}
        <div>
          <span className="section-label" style={{ color: 'var(--gold)' }}>Our Story</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontWeight: 800, color: 'var(--cream)', lineHeight: 1.25, marginBottom: '1.5rem' }}>
            Where Every Bite<br />Feels Like <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Home</em>
          </h2>
          <p style={{ color: 'rgba(245,230,211,0.75)', lineHeight: 1.8, marginBottom: '1.25rem' }}>
            Mummy's Cafe Stories is Patia's most loved pocket-friendly cafe, nestled inside the Navayuga Hotels & Resorts complex near CTTC College.
          </p>
          <p style={{ color: 'rgba(245,230,211,0.75)', lineHeight: 1.8, marginBottom: '2.5rem' }}>
            We believe great food shouldn't burn a hole in your pocket. Whether it's a crispy waffle after class, a cold boba shake on a hot afternoon, or a warm brownie on a rainy evening — we've got you covered at prices you'll love.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {highlights.map(h => (
              <div key={h.title} style={{
                background: 'rgba(245,230,211,0.05)', borderRadius: 16,
                padding: '1.25rem', border: '1px solid rgba(212,168,83,0.15)',
                transition: 'all 0.3s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,168,83,0.1)'; e.currentTarget.style.borderColor = 'rgba(212,168,83,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(245,230,211,0.05)'; e.currentTarget.style.borderColor = 'rgba(212,168,83,0.15)'; }}
              >
                <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{h.emoji}</div>
                <div style={{ fontWeight: 600, color: 'var(--cream)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{h.title}</div>
                <div style={{ color: 'rgba(245,230,211,0.55)', fontSize: '0.8rem', lineHeight: 1.5 }}>{h.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
