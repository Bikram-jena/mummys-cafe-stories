export default function WhyUs() {
  const features = [
    { icon: '💸', title: 'Affordable Pricing', desc: 'Starting at ₹49. Real food at real prices for real students.' },
    { icon: '🥗', title: 'Fresh Ingredients', desc: 'Made fresh every day. No stale stock, no shortcuts.' },
    { icon: '⚡', title: 'Fast Service', desc: 'Quick preparation so you can enjoy more, wait less.' },
    { icon: '🎓', title: 'Student Friendly', desc: 'Near CTTC College. Perfect for study breaks and hangouts.' },
    { icon: '🛋️', title: 'Cozy Ambience', desc: 'A warm, relaxed space to unwind, chill, and create memories.' },
    { icon: '⭐', title: 'Great Reviews', desc: '4.5★ on Google. Our regulars keep coming back for more.' },
  ];

  return (
    <section style={{ padding: '6rem 2rem', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-label">Why People Love Us</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'var(--brown-dark)' }}>
            More Than Just a Cafe
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {features.map((f, i) => (
            <div key={i} style={{
              padding: '2rem', borderRadius: 20,
              background: i % 2 === 0 ? 'var(--cream-light)' : 'white',
              border: '1px solid rgba(44,24,16,0.07)',
              transition: 'all 0.3s ease',
              cursor: 'default',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 35px rgba(44,24,16,0.1)'; e.currentTarget.style.borderColor = 'rgba(160,82,45,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(44,24,16,0.07)'; }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{f.icon}</div>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.15rem', fontWeight: 700, color: 'var(--brown-dark)', marginBottom: '0.5rem' }}>
                {f.title}
              </h3>
              <p style={{ color: 'var(--text-mid)', fontSize: '0.875rem', lineHeight: 1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
