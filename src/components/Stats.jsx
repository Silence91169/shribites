import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  {
    value: 2,
    display: '2+',
    label: 'Variants',
    sub: 'Handcrafted recipes',
  },
  {
    value: 100,
    display: '100%',
    label: 'Natural',
    sub: 'No synthetic additives',
  },
  {
    value: 0,
    display: '0',
    label: 'Preservatives',
    sub: 'Pure as the day it was made',
  },
  {
    value: null,
    display: '∞',
    label: 'Made with Love',
    sub: 'Every single batch',
    static: true,
  },
]

export default function Stats() {
  const sectionRef = useRef(null)
  const numRefs = useRef([])
  const itemRefs = useRef([])
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal the whole strip
      gsap.fromTo(lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.out',
          transformOrigin: 'left center',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      gsap.fromTo(itemRefs.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      // Count-up for numeric stats
      numRefs.current.forEach((el, i) => {
        if (!el || STATS[i].static) return
        const stat = STATS[i]
        const obj = { val: 0 }
        const suffix = stat.display.replace(String(stat.value), '')

        gsap.to(obj, {
          val: stat.value,
          duration: 2.2,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`
          },
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#120A04',
        padding: 'clamp(64px,8vw,100px) 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top decorative rule */}
      <div
        ref={lineRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: 'linear-gradient(to right, transparent, rgba(255,179,71,0.5) 20%, rgba(255,179,71,0.5) 80%, transparent)',
          transformOrigin: 'left center',
        }}
      />

      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 0,
      }}
      className="stats-grid"
      >
        {STATS.map((s, i) => (
          <div
            key={s.label}
            ref={(el) => (itemRefs.current[i] = el)}
            style={{
              opacity: 0,
              padding: 'clamp(24px,4vw,48px) clamp(16px,3vw,40px)',
              textAlign: 'center',
              position: 'relative',
              borderRight: i < STATS.length - 1
                ? '1px solid rgba(255,179,71,0.12)'
                : 'none',
            }}
          >
            {/* Number */}
            <div
              ref={(el) => (numRefs.current[i] = el)}
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 'clamp(40px, 6vw, 68px)',
                fontWeight: 700,
                color: '#FFB347',
                lineHeight: 1,
                marginBottom: 10,
                letterSpacing: '-0.02em',
              }}
            >
              {s.static ? s.display : `0${s.display.replace(String(s.value), '')}`}
            </div>

            {/* Short gold rule under number */}
            <div style={{
              width: 24,
              height: 1,
              background: 'rgba(255,107,0,0.5)',
              margin: '0 auto 12px',
            }} />

            {/* Label */}
            <div style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 18,
              fontWeight: 600,
              color: '#FFF8F0',
              marginBottom: 6,
              letterSpacing: '0.02em',
            }}>
              {s.label}
            </div>

            {/* Sub-label */}
            <div style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 12,
              color: 'rgba(255,248,240,0.4)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}>
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom decorative rule */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 1,
        background: 'linear-gradient(to right, transparent, rgba(255,179,71,0.5) 20%, rgba(255,179,71,0.5) 80%, transparent)',
      }} />

      <style>{`
        @media (max-width: 640px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  )
}
