import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WHATSAPP_URL } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

const PhoneIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.32A2 2 0 0 1 3.6 1.1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.69a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.9 16z"/>
  </svg>
)

const LocationIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
    <circle cx="12" cy="9" r="2.5"/>
  </svg>
)

const ClockIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
)

const INFO = [
  {
    Icon: PhoneIcon,
    label: 'Contact Us',
    value: '+91 9559828020',
    href: 'tel:+919559828020',
    sub: null,
  },
  {
    Icon: LocationIcon,
    label: 'Based in',
    value: 'Varanasi, Uttar Pradesh',
    href: null,
    sub: null,
  },
  {
    Icon: ClockIcon,
    label: 'Hours',
    value: 'Mon – Sun',
    href: null,
    sub: 'Always Fresh & Ready',
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
            delay: i * 0.12,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        background: '#2C1A0E',
        padding: 'clamp(80px,10vw,120px) 24px',
      }}
    >
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        {/* Heading */}
        <h2 style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 'clamp(3rem, 7vw, 6rem)',
          fontWeight: 700,
          color: '#FFF8F0',
          lineHeight: 1.05,
          marginBottom: 20,
        }}>
          Ready to{' '}
          <span style={{ color: '#FFB347', fontStyle: 'italic' }}>Order?</span>
        </h2>

        <p style={{
          fontFamily: '"DM Sans", sans-serif',
          fontStyle: 'normal',
          fontSize: 18,
          fontWeight: 400,
          color: 'rgba(255,248,240,0.6)',
          maxWidth: 560,
          margin: '0 auto 52px',
          lineHeight: 1.75,
        }}>
          Reach out directly for fresh, handcrafted Shri Bites. We ship nationwide and specialise in festive gifting.
        </p>

        {/* Info cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 28,
          marginBottom: 48,
        }}>
          {INFO.map((item, i) => (
            <div
              key={item.label}
              ref={(el) => (cardsRef.current[i] = el)}
              style={{
                opacity: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 12,
                background: 'rgba(255,248,240,0.04)',
                border: '1px solid rgba(255,179,71,0.15)',
                borderRadius: 16,
                padding: '40px 28px',
              }}
            >
              {/* Icon circle */}
              <div style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: 'rgba(255,179,71,0.08)',
                border: '1px solid rgba(255,179,71,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <item.Icon />
              </div>

              {/* Label */}
              <div style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 11,
                letterSpacing: '0.25em',
                color: '#FF6B00',
                fontWeight: 500,
                textTransform: 'uppercase',
              }}>
                {item.label}
              </div>

              {/* Value */}
              {item.href ? (
                <a href={item.href} style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: 22,
                  color: '#FFF8F0',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}>
                  {item.value}
                </a>
              ) : (
                <div style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: 22,
                  color: '#FFF8F0',
                  fontWeight: 600,
                }}>
                  {item.value}
                </div>
              )}

              {/* Sub-value (Hours only) */}
              {item.sub && (
                <div style={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: 13,
                  color: 'rgba(255,248,240,0.5)',
                  marginTop: 4,
                }}>
                  {item.sub}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Big WhatsApp CTA */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          ref={(el) => (cardsRef.current[3] = el)}
          style={{
            opacity: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            background: '#25D366',
            color: '#fff',
            padding: '24px 48px',
            borderRadius: 12,
            textDecoration: 'none',
            fontFamily: '"Cormorant Garamond", serif',
            fontWeight: 700,
            fontSize: 26,
            transition: 'background 0.25s, transform 0.25s',
            boxShadow: '0 8px 32px rgba(37,211,102,0.25)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#1ebe5d'
            e.currentTarget.style.transform = 'scale(1.03)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#25D366'
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Chat on WhatsApp
        </a>
      </div>
    </section>
  )
}
