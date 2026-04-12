import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import logoImg from '../assets/logo.png'
import { WHATSAPP_URL } from '../data/products'

const links = ['Home', 'Story', 'Products', 'Why Us', 'Contact']

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    const el = document.getElementById(id.toLowerCase().replace(' ', '-'))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'background 0.4s, backdrop-filter 0.4s',
        background: scrolled ? 'rgba(28,15,7,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,179,71,0.1)' : 'none',
      }}
    >
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px',
        height: 68,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src={logoImg}
            alt="Shri Bites"
            style={{ height: 44, width: 44, objectFit: 'contain', mixBlendMode: 'lighten' }}
          />
          <span style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontWeight: 600,
            fontSize: 24,
            color: '#FFB347',
            letterSpacing: '0.05em',
          }}>
            Shri Bites
          </span>
        </div>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: 32, listStyle: 'none', alignItems: 'center' }}
          className="hidden md:flex">
          {links.map((l) => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#FFF8F0',
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: 15,
                  fontWeight: 500,
                  opacity: 0.85,
                  transition: 'opacity 0.2s, color 0.2s',
                }}
                onMouseEnter={(e) => { e.target.style.color = '#FFB347'; e.target.style.opacity = 1 }}
                onMouseLeave={(e) => { e.target.style.color = '#FFF8F0'; e.target.style.opacity = 0.85 }}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        {/* WhatsApp CTA */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block"
          style={{
            background: '#FF6B00',
            color: '#FFF8F0',
            padding: '9px 22px',
            borderRadius: 6,
            fontFamily: '"DM Sans", sans-serif',
            fontWeight: 600,
            fontSize: 14,
            textDecoration: 'none',
            letterSpacing: 0.3,
            transition: 'background 0.2s, transform 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#e55e00'; e.currentTarget.style.transform = 'scale(1.04)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#FF6B00'; e.currentTarget.style.transform = 'scale(1)' }}
        >
          Order on WhatsApp
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', color: '#FFB347', fontSize: 26, lineHeight: 1 }}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        style={{
          maxHeight: open ? 360 : 0,
          overflow: 'hidden',
          transition: 'max-height 0.35s ease',
          background: 'rgba(28,15,7,0.97)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <ul style={{ listStyle: 'none', padding: '16px 24px 24px' }}>
          {links.map((l) => (
            <li key={l} style={{ marginBottom: 14 }}>
              <button
                onClick={() => scrollTo(l)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#FFF8F0',
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                {l}
              </button>
            </li>
          ))}
          <li>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                background: '#FF6B00',
                color: '#FFF8F0',
                padding: '10px 24px',
                borderRadius: 6,
                fontFamily: '"DM Sans", sans-serif',
                fontWeight: 600,
                fontSize: 15,
                textDecoration: 'none',
                marginTop: 8,
              }}
            >
              Order on WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
