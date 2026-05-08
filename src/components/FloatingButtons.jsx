import { FaWhatsapp, FaPhone, FaInstagram } from 'react-icons/fa';

export default function FloatingButtons() {
  return (
    <div style={{
      position: 'fixed', right: 20, bottom: 24, zIndex: 999,
      display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center',
    }}>
      {/* WhatsApp */}
      <a href="https://wa.me/918249711988?text=Hi! I'd like to order from Mummy's Cafe Stories 😊"
        target="_blank" rel="noopener noreferrer"
        title="Order on WhatsApp"
        style={{
          width: 52, height: 52, borderRadius: '50%', background: '#25D366',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', textDecoration: 'none', boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
          transition: 'all 0.2s',
          animation: 'pulse-wa 2.5s infinite',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(37,211,102,0.5)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.4)'; }}
      >
        <FaWhatsapp size={24} />
      </a>

      {/* Call */}
      <a href="tel:+918249711988" title="Call Us"
        style={{
          width: 44, height: 44, borderRadius: '50%', background: 'var(--brown-dark)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--cream)', textDecoration: 'none', boxShadow: '0 4px 15px rgba(44,24,16,0.4)',
          transition: 'all 0.2s', border: '2px solid rgba(212,168,83,0.3)',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.background = 'var(--brown-warm)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = 'var(--brown-dark)'; }}
      >
        <FaPhone size={16} />
      </a>

      {/* Instagram */}
      <a href="https://www.instagram.com/mummys_cafestories/" target="_blank" rel="noopener noreferrer" title="Instagram"
        style={{
          width: 44, height: 44, borderRadius: '50%',
          background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', textDecoration: 'none', boxShadow: '0 4px 15px rgba(131,58,180,0.3)',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        <FaInstagram size={18} />
      </a>

      <style>{`
        @keyframes pulse-wa {
          0%, 100% { box-shadow: 0 4px 20px rgba(37,211,102,0.4); }
          50% { box-shadow: 0 4px 30px rgba(37,211,102,0.7), 0 0 0 8px rgba(37,211,102,0.1); }
        }
      `}</style>
    </div>
  );
}
