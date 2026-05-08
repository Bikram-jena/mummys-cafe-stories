import { FaWhatsapp } from 'react-icons/fa';

const offers = [
  {
    tag: 'LIMITED TIME',
    title: 'Buy 1 Get 1',
    highlight: 'Waffles',
    desc: 'Get two delicious waffles for the price of one. Only ₹159!',
    price: '₹159',
    originalPrice: '₹318',
    img: '/waffles-bogo.png',
    bg: 'linear-gradient(135deg, #F5A623 0%, #F0834A 100%)',
    msg: "Hi! I'd like to avail the Buy 1 Get 1 Waffle offer at ₹159 😊",
  },
  {
    tag: 'STUDENT COMBO',
    title: 'Choco Waffle',
    highlight: '+ Mocktail',
    desc: 'Indulge in a chocolate overloaded waffle paired with a refreshing mocktail.',
    price: '₹99',
    originalPrice: '₹149',
    img: '/waffle-mocktail.png',
    bg: 'linear-gradient(135deg, #6B3A2A 0%, #A0522D 100%)',
    msg: "Hi! I'd like to order the Choco Waffle + Mocktail combo at ₹99 😊",
  },
  {
    tag: 'DAILY SPECIAL',
    title: 'Ice Cream',
    highlight: 'All You Want',
    desc: '3 scoops of premium ice cream with fresh mint and chocolate chips.',
    price: '₹49',
    originalPrice: '₹99',
    img: '/ice-cream.png',
    bg: 'linear-gradient(135deg, #2C7A7B 0%, #3D9D9E 100%)',
    msg: "Hi! I'd like the Ice Cream All You Want (3 scoops) at ₹49 😊",
  },
];

export default function Offers() {
  return (
    <section id="offers" style={{ padding: '6rem 2rem', background: 'var(--brown-dark)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-label" style={{ color: 'var(--gold)' }}>Hot Deals</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'var(--cream)' }}>
            Today's Special Offers
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {offers.map((o, i) => (
            <div key={i} style={{
              borderRadius: 24, overflow: 'hidden',
              background: o.bg,
              boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px) scale(1.01)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0) scale(1)'}
            >
              {/* Image */}
              <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                <img src={o.img} alt={o.title} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', borderRadius: 6, padding: '4px 10px', fontSize: '0.7rem', fontWeight: 700, color: 'white', letterSpacing: '0.08em' }}>
                  {o.tag}
                </div>
              </div>
              {/* Content */}
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.4rem', fontWeight: 800, color: 'white', lineHeight: 1.2, marginBottom: '0.25rem' }}>
                  {o.title}<br />
                  <em style={{ fontStyle: 'italic', opacity: 0.85 }}>{o.highlight}</em>
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', lineHeight: 1.5, marginBottom: '1.25rem' }}>{o.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', fontFamily: 'Playfair Display, serif' }}>{o.price}</span>
                    <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', textDecoration: 'line-through', marginLeft: 8 }}>{o.originalPrice}</span>
                  </div>
                  <a href={`https://wa.me/918249711988?text=${encodeURIComponent(o.msg)}`}
                    target="_blank" rel="noopener noreferrer"
                    style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', color: 'white', padding: '0.6rem 1.2rem', borderRadius: 50, textDecoration: 'none', fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid rgba(255,255,255,0.3)', transition: 'all 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#25D366'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                  >
                    <FaWhatsapp size={14} /> Grab It
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
