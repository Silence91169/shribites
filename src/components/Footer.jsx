import { Link } from 'react-router-dom'
import logoImg from '../assets/logo.png'

const REFUND_WA = 'https://wa.me/919696534452?text=Hi%2C%20I%20would%20like%20to%20request%20a%20refund%20for%20my%20Shri%20Bites%20order.'

const linkStyle = {
  fontFamily: '"DM Sans", sans-serif',
  fontSize: 15,
  color: 'rgba(255,248,240,0.65)',
  textDecoration: 'none',
  transition: 'color 0.2s',
  display: 'block',
  marginBottom: 10,
}

const hoverOn  = (e) => { e.currentTarget.style.color = '#FFB347' }
const hoverOff = (e) => { e.currentTarget.style.color = 'rgba(255,248,240,0.65)' }

export default function Footer() {
  return (
    <footer style={{
      background: '#120A04',
      borderTop: '1px solid rgba(255,179,71,0.12)',
      padding: '2rem 2rem 1.5rem',
    }}>
      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr;
          gap: 32px;
          margin-bottom: 24px;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255,179,71,0.1);
          padding-top: 1rem;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 6px;
          }
        }
      `}</style>

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="footer-grid">

          {/* ── Column 1: Brand ── */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 14,
            }}>
              <img
                src={logoImg}
                alt="Shri Bites"
                style={{
                  height: 52,
                  objectFit: 'contain',
                  filter: 'brightness(0) invert(1)',
                }}
              />
              <span style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 22,
                fontWeight: 700,
                color: '#FFB347',
              }}>
                Shri Bites
              </span>
            </div>

            <p style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontStyle: 'italic',
              fontSize: 16,
              color: 'rgba(255,248,240,0.5)',
              lineHeight: 1.65,
              marginBottom: 20,
            }}>
              Kashi Ki Mithaas,<br />Ab Har Ghar Mein
            </p>

            {/* Instagram only */}
            <a
              href="https://www.instagram.com/shribites"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                border: '1px solid rgba(255,179,71,0.2)',
                borderRadius: 8,
                transition: 'border-color 0.2s, background 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#FF6B00'
                e.currentTarget.style.background = 'rgba(255,107,0,0.12)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,179,71,0.2)'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="#FFB347"/>
              </svg>
            </a>
          </div>

          {/* ── Column 2: Quick Links ── */}
          <div>
            <h4 style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.22em',
              color: '#FF6B00',
              marginBottom: 18,
              textTransform: 'uppercase',
            }}>
              Quick Links
            </h4>
            {['Home', 'Story', 'Products', 'Why Us', 'Contact'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(' ', '-')}`}
                style={linkStyle}
                onMouseEnter={hoverOn}
                onMouseLeave={hoverOff}
              >
                {l}
              </a>
            ))}
          </div>

          {/* ── Column 3: Legal ── */}
          <div>
            <h4 style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.22em',
              color: '#FF6B00',
              marginBottom: 18,
              textTransform: 'uppercase',
            }}>
              Legal
            </h4>

            {/* Privacy Policy — client-side route */}
            <Link
              to="/privacy"
              style={linkStyle}
              onMouseEnter={hoverOn}
              onMouseLeave={hoverOff}
            >
              Privacy Policy
            </Link>

            {/* Terms of Service — client-side route */}
            <Link
              to="/terms"
              style={linkStyle}
              onMouseEnter={hoverOn}
              onMouseLeave={hoverOff}
            >
              Terms of Service
            </Link>

            {/* Refund Policy — opens WhatsApp directly */}
            <a
              href={REFUND_WA}
              target="_blank"
              rel="noopener noreferrer"
              style={linkStyle}
              onMouseEnter={hoverOn}
              onMouseLeave={hoverOff}
            >
              Refund Policy
            </a>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <span style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 12,
            color: 'rgba(255,248,240,0.4)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
          }}>
            © 2026 Shri Bites. Made with{' '}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#FF6B00" stroke="none">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            {' '}in Varanasi, Kashi
          </span>
          <span style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 12,
            color: 'rgba(255,179,71,0.5)',
          }}>
            Har Ghar Mein Kashi Ki Mithaas
          </span>
        </div>
      </div>
    </footer>
  )
}
