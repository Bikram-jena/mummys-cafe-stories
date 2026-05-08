const reviews = [
  {
    name: 'Priya Mishra',
    avatar: 'PM',
    rating: 5,
    text: 'Best brownie with ice cream I\'ve ever had in Bhubaneswar! Super affordable and the ambience is so cozy. Definitely coming back!',
    tag: 'Brownie Lover',
  },
  {
    name: 'Rahul Panda',
    avatar: 'RP',
    rating: 5,
    text: 'The chocolate waffle combo at ₹99 is unbeatable. Perfect hangout spot near CTTC. Great vibe, great staff, great food.',
    tag: 'Student Regular',
  },
  {
    name: 'Ananya Das',
    avatar: 'AD',
    rating: 5,
    text: 'Came for the boba shakes, stayed for everything else! The iced tea at ₹49 is insane value. This is my new favourite cafe.',
    tag: 'Boba Fan',
  },
  {
    name: 'Sourav Nayak',
    avatar: 'SN',
    rating: 4,
    text: 'Really pocket-friendly for students. The Buy 1 Get 1 waffle offer is absolutely worth it. Nice place to chill with friends!',
    tag: 'Value Hunter',
  },
  {
    name: 'Ritu Singh',
    avatar: 'RS',
    rating: 5,
    text: 'The ice cream bowl at ₹49 is crazy value. Fresh, delicious, and the service is super fast. Love this place!',
    tag: 'Ice Cream Fan',
  },
  {
    name: 'Deepak Mohanty',
    avatar: 'DM',
    rating: 5,
    text: 'Hidden gem near Infocity! Perfect dessert place. The chocolate waffle is to die for. WhatsApp ordering is so convenient.',
    tag: 'Dessert Lover',
  },
];

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', gap: 2, marginBottom: '0.75rem' }}>
      {[...Array(5)].map((_, i) => (
        <span key={i} style={{ color: i < count ? '#F5A623' : '#D1C4B0', fontSize: '0.9rem' }}>★</span>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" style={{ padding: '6rem 2rem', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-label">Happy Customers</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'var(--brown-dark)' }}>
            What People Are Saying
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#F5A623', fontFamily: 'Playfair Display, serif' }}>4.5</div>
            <div>
              <div style={{ color: '#F5A623', fontSize: '1.1rem' }}>★★★★½</div>
              <div style={{ color: 'var(--text-mid)', fontSize: '0.8rem' }}>Google Rating</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {reviews.map((r, i) => (
            <div key={i} style={{
              padding: '1.5rem', borderRadius: 20,
              background: 'var(--cream-light)',
              border: '1px solid rgba(44,24,16,0.06)',
              transition: 'all 0.3s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(44,24,16,0.1)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <Stars count={r.rating} />
              <p style={{ color: 'var(--text-dark)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.25rem', fontStyle: 'italic' }}>
                "{r.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: 42, height: 42, borderRadius: '50%',
                  background: 'var(--brown-dark)', color: 'var(--cream)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: '0.85rem', flexShrink: 0,
                }}>
                  {r.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--brown-dark)', fontSize: '0.9rem' }}>{r.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--brown-warm)' }}>{r.tag}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="https://share.google/7qOm6RONuYAEW6q0r" target="_blank" rel="noopener noreferrer"
            className="btn-primary">
            ⭐ View All Google Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
