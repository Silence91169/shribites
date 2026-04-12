import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import templeImg from '../assets/varanasi-temple.jpeg'

gsap.registerPlugin(ScrollTrigger)

const PARAS = [
  "I grew up in the ancient city of Varanasi — where the Ganga flows eternal and the air smells of marigolds and incense. Every festival season, our kitchen would fill with the warmth of roasting peanuts, the sweetness of melting jaggery, and the love that my family poured into every ladoo.",
  "What started as a family tradition became my calling. I began crafting these ladoos for friends and neighbours in the bylanes of Kashi, and the response was overwhelming. Every bite carried the soul of Varanasi — pure, powerful, and unforgettable.",
  "Today, Shri Bites is my way of sharing that same Banarasi magic with the world. No preservatives, no refined sugar — just the ancient goodness of Kashi, packed with love and shipped straight to your doorstep.",
]

const MilestoneIcons = [
  // Rooted in Varanasi — temple/building
  <svg key="temple" width="32" height="32" viewBox="0 0 24 24" fill="none"
    stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round">
    <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/>
  </svg>,
  // Family Recipe — person/heart pin
  <svg key="family" width="32" height="32" viewBox="0 0 24 24" fill="none"
    stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round">
    <path d="M12 2a5 5 0 0 1 5 5c0 3-5 8-5 8S7 10 7 7a5 5 0 0 1 5-5z"/>
    <circle cx="12" cy="7" r="1.5" fill="#FFB347"/>
    <path d="M5 22c0-4 3-6 7-6s7 2 7 6"/>
  </svg>,
  // Ships Pan India — package
  <svg key="ship" width="32" height="32" viewBox="0 0 24 24" fill="none"
    stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round">
    <path d="M3 17h18M5 17l2-8h10l2 8"/>
    <path d="M9 9V6a3 3 0 0 1 6 0v3"/>
    <path d="M12 14v-3"/>
  </svg>,
]

const MILESTONES = [
  { title: 'Rooted in Varanasi' },
  { title: 'Family Recipe' },
  { title: 'Ships Pan India' },
]

export default function Story() {
  const sectionRef = useRef(null)
  const parasRef = useRef([])
  const milestonesRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Paragraphs stagger in
      parasRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.2,
          }
        )
      })

      // Milestone cards slide up
      milestonesRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.15,
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="story"
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '80vh',
        overflow: 'hidden',
      }}
    >
      {/* Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${templeImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 0,
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0,0,0,0.7)',
        zIndex: 1,
      }} />

      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: 1200,
        margin: '0 auto',
        padding: 'clamp(64px,10vw,120px) 24px',
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: 48,
      }}>
        {/* Label */}
        <div>
          <p style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 11,
            letterSpacing: '0.25em',
            color: '#FF6B00',
            fontWeight: 500,
            marginBottom: 16,
            textTransform: 'uppercase',
          }}>
            OUR STORY • VARANASI
          </p>

          <h2 style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: 'clamp(40px, 7vw, 72px)',
            fontWeight: 700,
            color: '#FFF8F0',
            lineHeight: 1.1,
            marginBottom: 40,
          }}>
            Born on the Ghats of Kashi
          </h2>

          {/* Paragraphs */}
          <div style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 20 }}>
            {PARAS.map((p, i) => (
              <p
                key={i}
                ref={(el) => (parasRef.current[i] = el)}
                style={{
                  opacity: 0,
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: 16,
                  lineHeight: 1.8,
                  color: 'rgba(255,248,240,0.88)',
                }}
              >
                {p}
              </p>
            ))}

            {/* Signature */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginTop: '2rem',
            }}>
              <div style={{
                width: 40,
                height: 1,
                background: '#FFB347',
                flexShrink: 0,
              }} />
              <span style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontStyle: 'italic',
                fontSize: 18,
                color: '#FFB347',
              }}>
                Ansh, Founder • Varanasi
              </span>
            </div>
          </div>
        </div>

        {/* Lotus divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, transparent, rgba(255,179,71,0.5))' }} />
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M18 4 C14 10 6 12 6 18 C6 24 12 28 18 32 C24 28 30 24 30 18 C30 12 22 10 18 4Z" fill="none" stroke="#FFB347" strokeWidth="1.2"/>
            <path d="M18 8 C16 13 10 14 10 18 C10 22 14 25 18 28 C22 25 26 22 26 18 C26 14 20 13 18 8Z" fill="rgba(255,179,71,0.15)" stroke="#FFB347" strokeWidth="0.8"/>
            <circle cx="18" cy="18" r="2.5" fill="#FFB347"/>
          </svg>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(to left, transparent, rgba(255,179,71,0.5))' }} />
        </div>

        {/* Milestone cards */}
        <style>{`
          .milestone-grid {
            display: flex;
            gap: 1.5rem;
            justify-content: center;
          }
          .milestone-card {
            width: 220px;
            flex-shrink: 0;
          }
          @media (max-width: 640px) {
            .milestone-grid {
              flex-direction: column;
              align-items: stretch;
            }
            .milestone-card {
              width: 100%;
            }
          }
        `}</style>

        <div className="milestone-grid">
          {MILESTONES.map((m, i) => (
            <div
              key={i}
              ref={(el) => (milestonesRef.current[i] = el)}
              className="milestone-card"
              style={{
                opacity: 0,
                minHeight: 120,
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '0.75rem',
                background: 'rgba(0,0,0,0.45)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,179,71,0.25)',
                borderRadius: 12,
              }}
            >
              {MilestoneIcons[i]}
              <div style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 14,
                fontWeight: 500,
                color: '#FFF8F0',
              }}>
                {m.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
