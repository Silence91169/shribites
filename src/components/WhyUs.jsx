import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── SVG icons ─────────────────────────────────────────────── */
const LeafIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C6 2 2 8 2 12c0 2 4 8 10 10C18 20 22 14 22 12 22 8 18 2 12 2z"/>
    <path d="M12 2v20"/>
    <path d="M2 12h20"/>
  </svg>
)

const MountainIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 20L8 8l4 6 3-4 7 10H2z"/>
  </svg>
)

const HexIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z"/>
    <path d="M12 8v8"/>
    <path d="M8.5 6l7 12"/>
    <path d="M15.5 6l-7 12"/>
  </svg>
)

const DiyaIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="#FFB347" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3c0 0 2 2 2 5s-2 5-2 5-2-2-2-5 2-5 2-5z"/>
    <path d="M6 13h12l-1 6H7l-1-6z"/>
    <path d="M4 13h16"/>
  </svg>
)

/* ── Data ───────────────────────────────────────────────────── */
const FEATURES = [
  {
    num: '01',
    Icon: LeafIcon,
    title: 'No Preservatives',
    desc: '100% natural ingredients, zero artificial additives. What you taste is exactly what we made.',
  },
  {
    num: '02',
    Icon: MountainIcon,
    title: 'High Protein',
    desc: 'Fuel your day with roasted nuts and seeds, packed with natural protein that sustains you.',
  },
  {
    num: '03',
    Icon: HexIcon,
    title: 'No Added Sugar',
    desc: 'Naturally sweetened with premium desi jaggery sourced from the farms of Varanasi.',
  },
  {
    num: '04',
    Icon: DiyaIcon,
    title: 'Gift Ready',
    desc: 'Perfect for festivals, weddings & corporate gifting. Beautifully packaged, ships anywhere in India.',
  },
]

/* ── Component ──────────────────────────────────────────────── */
export default function WhyUs() {
  const sectionRef = useRef(null)
  const labelRef   = useRef(null)
  const headingRef = useRef(null)
  const ruleRef    = useRef(null)
  const cardsRef   = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [labelRef.current, headingRef.current, ruleRef.current],
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: labelRef.current, start: 'top 85%' },
        }
      )

      cardsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { opacity: 0, y: 48 },
          {
            opacity: 1, y: 0, duration: 0.75, ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="whyus-section"
    >
      <style>{`
        .whyus-section {
          background: #1C0F07;
          background-image: repeating-linear-gradient(
            45deg,
            rgba(255,179,71,0.02) 0px,
            rgba(255,179,71,0.02) 1px,
            transparent 1px,
            transparent 12px
          );
          padding: clamp(80px, 10vw, 130px) 0;
        }

        .whyus-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .whyus-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .whyus-label {
          font-family: "DM Sans", sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.25em;
          color: #FF6B00;
          text-transform: uppercase;
          margin-bottom: 1rem;
          opacity: 0;
        }

        .whyus-heading {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          font-weight: 700;
          color: #FFF8F0;
          line-height: 1.05;
          margin-bottom: 1.25rem;
          opacity: 0;
        }

        .whyus-rule {
          width: 80px;
          height: 1px;
          background: rgba(255,179,71,0.5);
          margin: 0 auto;
          opacity: 0;
        }

        .whyus-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          align-items: stretch;
        }

        .whyus-card {
          opacity: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 220px;
          padding: 2rem;
          border: 1px solid rgba(255,179,71,0.15);
          border-radius: 16px;
          background: rgba(255,255,255,0.02);
          transition: border-color 0.3s ease, background 0.3s ease;
        }

        .whyus-card:hover {
          border-color: rgba(255,107,0,0.5);
          background: rgba(255,107,0,0.04);
        }

        .whyus-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .whyus-card-num {
          font-family: "Cormorant Garamond", serif;
          font-size: 48px;
          font-weight: 700;
          color: #FFB347;
          opacity: 0.1;
          line-height: 1;
          align-self: flex-start;
          user-select: none;
        }

        .whyus-card-bottom {}

        .whyus-card-title {
          font-family: "Cormorant Garamond", serif;
          font-size: 26px;
          font-weight: 700;
          color: #FFB347;
          line-height: 1.2;
          margin-bottom: 0.6rem;
        }

        .whyus-card-desc {
          font-family: "DM Sans", sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: rgba(255,248,240,0.75);
          line-height: 1.75;
        }

        /* Mobile */
        @media (max-width: 767px) {
          .whyus-container {
            padding: 0 1rem;
          }

          .whyus-header {
            margin-bottom: 2rem;
          }

          .whyus-heading {
            font-size: 2.2rem;
          }

          .whyus-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .whyus-card {
            min-height: 180px;
            padding: 1.5rem;
          }

          .whyus-card-num {
            font-size: 40px;
          }

          .whyus-card-title {
            font-size: 22px;
          }

          .whyus-card-desc {
            font-size: 13px;
          }
        }
      `}</style>

      <div className="whyus-container">

        {/* Header */}
        <div className="whyus-header">
          <p ref={labelRef} className="whyus-label">The Difference</p>
          <h2 ref={headingRef} className="whyus-heading">Crafted Different.</h2>
          <div ref={ruleRef} className="whyus-rule" />
        </div>

        {/* 2×2 grid */}
        <div className="whyus-grid">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              ref={(el) => (cardsRef.current[i] = el)}
              className="whyus-card"
            >
              {/* Top row: icon left, number right */}
              <div className="whyus-card-top">
                <f.Icon />
                <span className="whyus-card-num">{f.num}</span>
              </div>

              {/* Bottom: title + desc */}
              <div className="whyus-card-bottom">
                <div className="whyus-card-title">{f.title}</div>
                <p className="whyus-card-desc">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
