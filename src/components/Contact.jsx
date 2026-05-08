import { FaWhatsapp, FaMapMarkerAlt, FaPhone, FaClock, FaInstagram } from 'react-icons/fa';

export default function Contact() {
  const info = [
    {
      icon: <FaMapMarkerAlt size={20} color="var(--gold)" />,
      title: 'Address',
      lines: ['Lower Ground Floor, Navayuga Hotels & Resorts,', 'Infocity Ave, Near CTTC College,', 'Patia, Bhubaneswar'],
    },
    {
      icon: <FaPhone size={20} color="var(--gold)" />,
      title: 'Phone / WhatsApp',
      lines: ['+91 82497 11988'],
      link: 'tel:+918249711988',
    },
    {
      icon: <FaClock size={20} color="var(--gold)" />,
      title: 'Opening Hours',
      lines: ['Mon – Sun: 11:00 AM – 10:00 PM', 'Open All Days 🎉'],
    },
    {
      icon: <FaInstagram size={20} color="var(--gold)" />,
      title: 'Follow Us',
      lines: ['@mummys_cafestories'],
      link: 'https://www.instagram.com/mummys_cafestories/',
    },
  ];

  return (
    <section id="contact" style={{ padding: '6rem 2rem', background: 'var(--brown-dark)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-label" style={{ color: 'var(--gold)' }}>Find Us</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'var(--cream)' }}>
            Come Visit Us
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3rem', alignItems: 'start' }} className="contact-grid">
          {/* Info Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {info.map((item, i) => (
              <div key={i} style={{
                background: 'rgba(245,230,211,0.05)',
                border: '1px solid rgba(212,168,83,0.15)',
                borderRadius: 16, padding: '1.25rem 1.5rem',
                display: 'flex', gap: '1rem', alignItems: 'flex-start',
                transition: 'all 0.3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,168,83,0.1)'; e.currentTarget.style.borderColor = 'rgba(212,168,83,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(245,230,211,0.05)'; e.currentTarget.style.borderColor = 'rgba(212,168,83,0.15)'; }}
              >
                <div style={{ marginTop: 2 }}>{item.icon}</div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--cream)', marginBottom: '0.25rem', fontSize: '0.9rem' }}>{item.title}</div>
                  {item.link ? (
                    <a href={item.link} target="_blank" rel="noopener noreferrer"
                      style={{ color: 'rgba(245,230,211,0.65)', textDecoration: 'none', fontSize: '0.875rem', lineHeight: 1.6 }}>
                      {item.lines.join('\n')}
                    </a>
                  ) : (
                    item.lines.map((l, j) => (
                      <div key={j} style={{ color: 'rgba(245,230,211,0.65)', fontSize: '0.875rem', lineHeight: 1.6 }}>{l}</div>
                    ))
                  )}
                </div>
              </div>
            ))}

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              <a href="https://wa.me/918249711988?text=Hi! I'd like to place an order from Mummy's Cafe Stories 😊"
                target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <FaWhatsapp size={16} /> Chat on WhatsApp
              </a>
              <a href="https://share.google/7qOm6RONuYAEW6q0r" target="_blank" rel="noopener noreferrer"
                style={{ background: 'rgba(245,230,211,0.1)', color: 'var(--cream)', padding: '0.85rem 1.5rem', borderRadius: 50, textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', border: '1px solid rgba(245,230,211,0.2)', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,230,211,0.15)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(245,230,211,0.1)'}
              >
                <FaMapMarkerAlt size={14} /> Get Directions
              </a>
            </div>
          </div>

          {/* Google Map Embed */}
          <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.4)', border: '2px solid rgba(212,168,83,0.2)', aspectRatio: '4/3' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3741.8!2d85.8178!3d20.3483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sNavayuga%20Hotels%20%26%20Resorts%2C%20Infocity%20Ave%2C%20Patia%2C%20Bhubaneswar!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block', filter: 'brightness(0.9) saturate(0.8)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mummy's Cafe Stories Location"
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
