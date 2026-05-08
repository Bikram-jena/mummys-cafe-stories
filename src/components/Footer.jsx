import { FaWhatsapp, FaInstagram, FaFacebook, FaTwitter, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer style={{ background: '#120804', padding: '3rem 2rem 1.5rem', borderTop: '1px solid rgba(212,168,83,0.15)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginBottom: '2.5rem' }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <img src="/logo.png" alt="Mummy's Cafe Stories" style={{ width: 48, height: 48, borderRadius: '50%' }} />
              <div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: 'var(--cream)', fontSize: '1rem' }}>Mummy's</div>
                <div style={{ fontFamily: 'Caveat, cursive', color: 'var(--gold)', fontSize: '0.85rem' }}>Cafe Stories</div>
              </div>
            </div>
            <p style={{ color: 'rgba(245,230,211,0.5)', fontSize: '0.85rem', lineHeight: 1.7, maxWidth: 220 }}>
              Pocket-friendly desserts and beverages in the heart of Patia, Bhubaneswar.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontWeight: 600, color: 'var(--cream)', marginBottom: '1rem', fontSize: '0.9rem' }}>Quick Links</div>
            {['#menu', '#about', '#offers', '#gallery', '#reviews', '#contact'].map(href => (
              <a key={href} href={href} style={{ display: 'block', color: 'rgba(245,230,211,0.5)', textDecoration: 'none', fontSize: '0.85rem', marginBottom: '0.5rem', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                onMouseLeave={e => e.target.style.color = 'rgba(245,230,211,0.5)'}
              >
                {href.slice(1).charAt(0).toUpperCase() + href.slice(2)}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontWeight: 600, color: 'var(--cream)', marginBottom: '1rem', fontSize: '0.9rem' }}>Contact</div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <FaMapMarkerAlt color="var(--gold)" size={13} style={{ marginTop: 3, flexShrink: 0 }} />
              <span style={{ color: 'rgba(245,230,211,0.5)', fontSize: '0.82rem', lineHeight: 1.6 }}>Lower Ground Floor, Navayuga Hotels & Resorts, Patia, BBSR</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaPhone color="var(--gold)" size={12} />
              <a href="tel:+918249711988" style={{ color: 'rgba(245,230,211,0.5)', fontSize: '0.85rem', textDecoration: 'none' }}>+91 82497 11988</a>
            </div>
          </div>

          {/* Social */}
          <div>
            <div style={{ fontWeight: 600, color: 'var(--cream)', marginBottom: '1rem', fontSize: '0.9rem' }}>Follow Us</div>
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {[
                { icon: <FaInstagram size={18} />, href: 'https://www.instagram.com/mummys_cafestories/', color: '#E1306C' },
                { icon: <FaWhatsapp size={18} />, href: 'https://wa.me/918249711988', color: '#25D366' },
                { icon: <FaFacebook size={18} />, href: '#', color: '#1877F2' },
                { icon: <FaTwitter size={18} />, href: '#', color: '#1DA1F2' },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                  width: 38, height: 38, borderRadius: '50%', background: 'rgba(245,230,211,0.07)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(245,230,211,0.5)', border: '1px solid rgba(245,230,211,0.1)',
                  textDecoration: 'none', transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = s.color; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = s.color; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(245,230,211,0.07)'; e.currentTarget.style.color = 'rgba(245,230,211,0.5)'; e.currentTarget.style.borderColor = 'rgba(245,230,211,0.1)'; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <a href="https://wa.me/918249711988?text=Hi! I'd like to place an order" target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ fontSize: '0.85rem', padding: '0.65rem 1.25rem' }}>
              <FaWhatsapp size={14} /> Order Now
            </a>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(245,230,211,0.08)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span style={{ color: 'rgba(245,230,211,0.3)', fontSize: '0.8rem' }}>© 2025 Mummy's Cafe Stories. All rights reserved.</span>
          <span style={{ color: 'rgba(245,230,211,0.25)', fontSize: '0.75rem' }}>
            Website by <a href="https://codecanvax.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold)', textDecoration: 'none', opacity: 0.7 }}>CodeCanvax</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
