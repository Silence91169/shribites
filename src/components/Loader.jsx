import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import logo from '../assets/logo.png'

export default function Loader() {
  const loaderRef = useRef(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = loaderRef.current
    if (!el) return

    // Wait 2 s, then wipe the overlay upward
    const timer = setTimeout(() => {
      gsap.to(el, {
        yPercent: -100,
        duration: 1.2,
        ease: 'power4.inOut',
        onComplete: () => setVisible(false),
      })
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div
      ref={loaderRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'radial-gradient(ellipse at center, #FF8C00 0%, #8B1A1A 50%, #1C0F07 100%)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
      }}
    >
      <img
        src={logo}
        alt="Shri Bites"
        style={{
          width: 220,
          filter: 'brightness(0) invert(1)',
          animation: 'pulse 1s ease-in-out infinite alternate',
        }}
      />
      <span
        style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 28,
          fontWeight: 600,
          color: '#FFF8F0',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
        }}
      >
        Shri Bites
      </span>
    </div>
  )
}
