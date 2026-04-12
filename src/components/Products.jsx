import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import coconutImg from '../assets/coconut-ladoo.jpeg'
import peanutImg from '../assets/peanut-ladoo.png'
import { WHATSAPP_URL } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

const PRODUCTS = [
  {
    name: 'Peanut Jaggery Coconut Laddu',
    image: coconutImg,
    tags: [
      { label: '100% NATURAL', color: '#2d7a2d' },
      { label: '⭐ PREMIUM', color: '#FF6B00' },
    ],
    desc: 'A wholesome blend of roasted peanuts, organic jaggery & desiccated coconut. Energy-packed, guilt-free indulgence.',
    chips: ['Gluten Free', 'Natural Sweetener', 'Vegan'],
    quality: 'Premium',
  },
  {
    name: 'Peanut Jaggery Dry Fruit Laddu',
    image: peanutImg,
    tags: [
      { label: '100% NATURAL', color: '#2d7a2d' },
      { label: '⭐ PREMIUM', color: '#FF6B00' },
    ],
    desc: 'Premium dry fruits — cashews, almonds, raisins — bound together with desi jaggery for the ultimate power snack.',
    chips: ['High Protein', 'No Added Sugar', 'Rich in Antioxidants'],
    quality: 'Elite',
  },
]

function ProductCard({ product, index }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    gsap.fromTo(card,
      { opacity: 0, y: 70 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        delay: index * 0.18,
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )

    const onMove = (e) => {
      const rect = card.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / (rect.width / 2)
      const dy = (e.clientY - cy) / (rect.height / 2)
      gsap.to(card, {
        rotateX: -dy * 8,
        rotateY: dx * 8,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 800,
      })
    }

    const onLeave = () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power3.out' })
      card.style.boxShadow = '0 0 0 rgba(0,0,0,0)'
      card.style.borderColor = 'rgba(255,179,71,0.2)'
    }

    const onEnter = () => {
      card.style.boxShadow = '0 0 40px rgba(255,107,0,0.25), 0 20px 60px rgba(0,0,0,0.5)'
      card.style.borderColor = 'rgba(255,107,0,0.6)'
    }

    card.addEventListener('mousemove', onMove)
    card.addEventListener('mouseleave', onLeave)
    card.addEventListener('mouseenter', onEnter)

    return () => {
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseleave', onLeave)
      card.removeEventListener('mouseenter', onEnter)
    }
  }, [index])

  return (
    <div
      ref={cardRef}
      style={{
        opacity: 0,
        background: 'rgba(255,248,240,0.04)',
        border: '1px solid rgba(255,179,71,0.2)',
        borderRadius: 16,
        overflow: 'hidden',
        transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s',
        willChange: 'transform',
        transform: 'scale(1)',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.03)' }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: 280, overflow: 'hidden' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={(e) => { e.target.style.transform = 'scale(1.06)' }}
          onMouseLeave={(e) => { e.target.style.transform = 'scale(1)' }}
        />
        {/* Quality badge */}
        <div style={{
          position: 'absolute',
          top: 16,
          right: 16,
          background: 'rgba(28,15,7,0.85)',
          border: '1px solid rgba(255,179,71,0.4)',
          borderRadius: 20,
          padding: '4px 14px',
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 11,
          color: '#FFB347',
          fontWeight: 600,
          letterSpacing: '0.1em',
          backdropFilter: 'blur(8px)',
        }}>
          {product.quality}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '28px 28px 32px' }}>
        {/* Tags */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          {product.tags.map((t) => (
            <span key={t.label} style={{
              background: t.color + '22',
              color: t.color === '#2d7a2d' ? '#5cb85c' : '#FF6B00',
              border: `1px solid ${t.color}44`,
              borderRadius: 20,
              padding: '3px 12px',
              fontSize: 11,
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 600,
              letterSpacing: '0.08em',
            }}>
              {t.label}
            </span>
          ))}
        </div>

        <h3 style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: '1.6rem',
          fontWeight: 700,
          color: '#FFF8F0',
          marginBottom: 10,
          lineHeight: 1.2,
        }}>
          {product.name}
        </h3>

        {/* Protein badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          background: 'rgba(255,107,0,0.15)',
          border: '1px solid rgba(255,107,0,0.4)',
          borderRadius: 20,
          padding: '4px 12px',
          marginBottom: 10,
        }}>
          <span style={{
            color: '#FF6B00',
            fontSize: 13,
            fontWeight: 600,
            fontFamily: '"DM Sans", sans-serif',
          }}>⚡ 3g Protein per Laddu</span>
        </div>

        <p style={{
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 15,
          fontWeight: 400,
          color: 'rgba(255,248,240,0.75)',
          lineHeight: 1.75,
          marginBottom: 20,
        }}>
          {product.desc}
        </p>

        {/* Benefit chips */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
          {product.chips.map((c) => (
            <span key={c} style={{
              background: 'rgba(255,179,71,0.1)',
              border: '1px solid rgba(255,179,71,0.25)',
              borderRadius: 4,
              padding: '4px 12px',
              fontSize: 12,
              fontFamily: '"DM Sans", sans-serif',
              color: '#FFB347',
              fontWeight: 500,
            }}>
              {c}
            </span>
          ))}
        </div>

        {/* WhatsApp button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            width: '100%',
            background: '#25D366',
            color: '#fff',
            padding: '14px 24px',
            borderRadius: 8,
            textDecoration: 'none',
            fontFamily: '"DM Sans", sans-serif',
            fontWeight: 600,
            fontSize: 15,
            transition: 'background 0.2s, transform 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#1ebe5d'; e.currentTarget.style.transform = 'scale(1.02)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.transform = 'scale(1)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Order on WhatsApp
        </a>
      </div>
    </div>
  )
}

export default function Products() {
  const headingRef = useRef(null)

  useEffect(() => {
    if (headingRef.current) {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
          },
        }
      )
    }
  }, [])

  return (
    <section
      id="products"
      style={{
        background: '#1C0F07',
        padding: 'clamp(80px,10vw,120px) 24px',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Header */}
        <div ref={headingRef} style={{ opacity: 0, marginBottom: 64, textAlign: 'center' }}>
          <p style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 11,
            letterSpacing: '0.3em',
            color: '#FF6B00',
            fontWeight: 500,
            marginBottom: 12,
            textTransform: 'uppercase',
          }}>
            THE COLLECTION
          </p>
          <h2 style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 700,
            color: '#FFF8F0',
            lineHeight: 1.1,
          }}>
            Premium Energy Bites.
          </h2>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 32,
        }}>
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
