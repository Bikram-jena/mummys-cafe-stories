import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const menuItems = [
  {
    id: 1, name: 'Brownie with Ice Cream', price: 79, category: 'desserts',
    desc: 'Warm gooey chocolate brownie topped with creamy vanilla ice cream scoops & chocolate drizzle.',
    img: '/brownie.png', badge: 'Bestseller', badgeColor: '#D4A853',
  },
  {
    id: 2, name: 'Choco Overloaded Waffle', price: 99, category: 'waffles',
    desc: 'Crispy waffle loaded with white cream, dark chocolate chunks & drizzle. Served with a mocktail.',
    img: '/waffle-mocktail.png', badge: 'Combo Deal', badgeColor: '#A0522D',
  },
  {
    id: 3, name: 'Iced Tea', price: 49, category: 'beverages',
    desc: 'Refreshing chilled tea in two flavours — Black & Honey Lemon. Chill out with a sip of happiness.',
    img: '/iced-tea.png', badge: 'Refreshing', badgeColor: '#2C7A7B',
  },
  {
    id: 4, name: 'Buy 1 Get 1 Waffles', price: 159, category: 'waffles',
    desc: 'Two delicious waffles — one plain berry and one with strawberries and cream. Perfect to share!',
    img: '/waffles-bogo.png', badge: 'Best Value', badgeColor: '#C87941',
  },
  {
    id: 5, name: 'Ice Cream Bowl', price: 49, category: 'desserts',
    desc: 'Three scoops of premium ice cream with mint garnish and chocolate chips. All you want!',
    img: '/ice-cream.png', badge: 'Student Fav', badgeColor: '#7A5230',
  },
  {
    id: 6, name: 'Boba Shake', price: 99, category: 'beverages',
    desc: 'Bubble tea shakes in three flavours — Mango, Strawberry & Lychee. Topped with real boba pearls.',
    img: '/boba-shake.png', badge: 'Trending', badgeColor: '#D4A853',
  },
];

const categories = [
  { id: 'all', label: 'All Items' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'waffles', label: 'Waffles' },
  { id: 'beverages', label: 'Beverages' },
];

export default function Menu() {
  const [active, setActive] = useState('all');

  const filtered = active === 'all' ? menuItems : menuItems.filter(i => i.category === active);

  return (
    <section id="menu" style={{ padding: '6rem 2rem', background: 'var(--cream-light)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-label">Our Specialties</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'var(--brown-dark)', marginBottom: '1rem' }}>
            What We Serve
          </h2>
          <p style={{ color: 'var(--text-mid)', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
            Every bite and sip crafted with love. Fresh ingredients, amazing flavours, unbeatable prices.
          </p>
        </div>

        {/* Category Filter */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {categories.map(c => (
            <button key={c.id} onClick={() => setActive(c.id)} style={{
              padding: '0.6rem 1.5rem', borderRadius: 50, border: 'none', cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: '0.9rem',
              background: active === c.id ? 'var(--brown-dark)' : 'white',
              color: active === c.id ? 'var(--cream)' : 'var(--text-mid)',
              boxShadow: active === c.id ? '0 4px 15px rgba(44,24,16,0.2)' : '0 2px 8px rgba(0,0,0,0.08)',
              transition: 'all 0.25s ease',
            }}>
              {c.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {filtered.map(item => (
            <div key={item.id} style={{
              background: 'white', borderRadius: 20,
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(44,24,16,0.08)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(44,24,16,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(44,24,16,0.08)'; }}
            >
              <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', transition: 'transform 0.4s ease' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                  position: 'absolute', top: 12, left: 12,
                  background: item.badgeColor, color: 'white',
                  padding: '4px 12px', borderRadius: 50,
                  fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em',
                }}>
                  {item.badge}
                </div>
              </div>
              <div style={{ padding: '1.25rem 1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', fontWeight: 700, color: 'var(--brown-dark)', flex: 1 }}>
                    {item.name}
                  </h3>
                  <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, color: 'var(--brown-warm)', marginLeft: 12, whiteSpace: 'nowrap' }}>
                    ₹{item.price}
                  </span>
                </div>
                <p style={{ color: 'var(--text-mid)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {item.desc}
                </p>
                <a
                  href={`https://wa.me/918249711988?text=Hi! I'd like to order ${item.name} (₹${item.price}) from Mummy's Cafe Stories 😊`}
                  target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', background: '#25D366', color: 'white', padding: '0.65rem 1rem', borderRadius: 12, textDecoration: 'none', fontWeight: 600, fontSize: '0.875rem', transition: 'all 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#1ebe5d'}
                  onMouseLeave={e => e.currentTarget.style.background = '#25D366'}
                >
                  <FaWhatsapp size={15} /> Order This
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="https://wa.me/918249711988?text=Hi! Can you share the full menu of Mummy's Cafe Stories?"
            target="_blank" rel="noopener noreferrer" className="btn-primary">
            <FaWhatsapp size={16} /> Get Full Menu on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
