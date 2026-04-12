import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import FloatingLadoos from './FloatingLadoos'

const LINE2 = 'SHRI BITES'.split('')

export default function Hero() {
  const sectionRef = useRef(null)
  const hindiRef = useRef(null)
  const lettersRef = useRef([])
  const taglineRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollIndRef = useRef(null)

  useEffect(() => {
    // Start text reveals as loader finishes wipping (2s wait + ~0.8s into wipe)
    const tl = gsap.timeline({ delay: 2.6 })

    tl.fromTo(hindiRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      '-=0.3'
    )

    tl.fromTo(lettersRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out' },
      '-=0.4'
    )

    tl.fromTo(taglineRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      '-=0.3'
    )

    tl.fromTo(ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
      '-=0.2'
    )

    tl.fromTo(scrollIndRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      '-=0.1'
    )
  }, [])

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#1C0F07',
        overflow: 'hidden',
      }}
      className="noise-bg"
    >
      <FloatingLadoos />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        padding: '0 24px',
        maxWidth: 900,
      }}>
        {/* Hindi line */}
        <p
          ref={hindiRef}
          style={{
            opacity: 0,
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: 'clamp(18px, 3vw, 24px)',
            color: '#FF6B00',
            letterSpacing: '0.12em',
            marginBottom: 16,
            fontWeight: 600,
          }}
        >
          शुद्ध। प्राकृतिक।
        </p>

        {/* SHRI BITES letter-by-letter */}
        <h1
          style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontWeight: 900,
            fontSize: 'clamp(3rem, 10vw, 8rem)',
            color: '#FFF8F0',
            lineHeight: 0.9,
            letterSpacing: '0.04em',
            marginBottom: 24,
            display: 'flex',
            justifyContent: 'center',
            gap: 4,
            flexWrap: 'nowrap',
            whiteSpace: 'nowrap',
          }}
        >
          {LINE2.map((ch, i) => (
            <span
              key={i}
              ref={(el) => (lettersRef.current[i] = el)}
              style={{
                opacity: 0,
                display: 'inline-block',
                whiteSpace: ch === ' ' ? 'pre' : 'normal',
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          style={{
            opacity: 0,
            fontFamily: '"Cormorant Garamond", serif',
            fontStyle: 'italic',
            fontSize: 'clamp(18px, 3vw, 26px)',
            color: '#FFB347',
            letterSpacing: '0.02em',
            marginBottom: 48,
          }}
        >
          Kashi Ki Mithaas, Ab Har Ghar Mein
        </p>

        {/* CTA */}
        <button
          ref={ctaRef}
          onClick={scrollToProducts}
          style={{
            opacity: 0,
            background: 'transparent',
            border: '2px solid #FF6B00',
            color: '#FFF8F0',
            padding: '16px 44px',
            borderRadius: 4,
            fontFamily: '"Cormorant Garamond", serif',
            fontWeight: 600,
            fontSize: 20,
            letterSpacing: '0.08em',
            transition: 'background 0.3s, color 0.3s, transform 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#FF6B00'
            e.currentTarget.style.transform = 'scale(1.04)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          Explore Our Ladoos ✦
        </button>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndRef}
        className="bounce-down"
        style={{
          opacity: 0,
          position: 'absolute',
          bottom: 36,
          left: '50%',
          textAlign: 'center',
          color: 'rgba(255,179,71,0.7)',
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 13,
          letterSpacing: '0.18em',
        }}
      >
        SCROLL ↓
      </div>
    </section>
  )
}
