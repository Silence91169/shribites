import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Privacy() {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      background: '#1C0F07',
      padding: 'clamp(60px, 8vw, 100px) 24px',
    }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>

        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'none',
            border: '1px solid rgba(255,179,71,0.3)',
            borderRadius: 6,
            color: '#FFB347',
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: '0.06em',
            padding: '8px 18px',
            marginBottom: 48,
            cursor: 'none',
            transition: 'border-color 0.2s, background 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#FFB347'
            e.currentTarget.style.background = 'rgba(255,179,71,0.06)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255,179,71,0.3)'
            e.currentTarget.style.background = 'none'
          }}
        >
          ← Back to Home
        </button>

        {/* Heading */}
        <h1 style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 'clamp(36px, 6vw, 56px)',
          fontWeight: 700,
          color: '#FFB347',
          lineHeight: 1.1,
          marginBottom: 12,
        }}>
          Privacy Policy
        </h1>

        {/* Rule */}
        <div style={{
          width: 60,
          height: 1,
          background: 'rgba(255,107,0,0.5)',
          marginBottom: 36,
        }} />

        {/* Content */}
        <p style={{
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 16,
          color: 'rgba(255,248,240,0.8)',
          lineHeight: 1.85,
        }}>
          At Shri Bites, we respect your privacy. We collect only the information necessary
          to process your orders — including your name, phone number, and delivery address.
          This information is never shared with third parties. All orders are processed
          directly via WhatsApp. For any concerns, contact us at{' '}
          <a
            href="tel:+919696534452"
            style={{ color: '#FF6B00', textDecoration: 'none' }}
          >
            +91 9696534452
          </a>
          .
        </p>
      </div>
    </div>
  )
}
