import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const ORBS = [
  { size: 80, x: '10%', y: '20%', opacity: 0.18, dur: 4.2 },
  { size: 50, x: '80%', y: '15%', opacity: 0.14, dur: 5.1 },
  { size: 120, x: '60%', y: '60%', opacity: 0.1, dur: 6.3 },
  { size: 40, x: '30%', y: '75%', opacity: 0.16, dur: 3.8 },
  { size: 90, x: '90%', y: '50%', opacity: 0.12, dur: 5.7 },
  { size: 60, x: '50%', y: '30%', opacity: 0.15, dur: 4.5 },
  { size: 45, x: '15%', y: '55%', opacity: 0.13, dur: 7.0 },
  { size: 100, x: '70%', y: '85%', opacity: 0.09, dur: 5.5 },
  { size: 55, x: '40%', y: '10%', opacity: 0.17, dur: 4.0 },
  { size: 70, x: '25%', y: '40%', opacity: 0.11, dur: 6.8 },
]

export default function FloatingLadoos({ containerRef }) {
  const orbRefs = useRef([])

  useEffect(() => {
    orbRefs.current.forEach((orb, i) => {
      if (!orb) return
      const o = ORBS[i]
      gsap.to(orb, {
        y: `+=${40 + i * 8}`,
        duration: o.dur,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3,
      })
    })

    const onMove = (e) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      const dx = (e.clientX - cx) / cx
      const dy = (e.clientY - cy) / cy

      orbRefs.current.forEach((orb, i) => {
        if (!orb) return
        const factor = 20 + i * 4
        gsap.to(orb, {
          x: dx * factor,
          duration: 1.2,
          ease: 'power2.out',
          overwrite: false,
        })
      })
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {ORBS.map((o, i) => (
        <div
          key={i}
          ref={(el) => (orbRefs.current[i] = el)}
          style={{
            position: 'absolute',
            left: o.x,
            top: o.y,
            width: o.size,
            height: o.size,
            borderRadius: '50%',
            background: `radial-gradient(circle at 35% 35%, #FFD580, #FF6B00)`,
            opacity: o.opacity,
            filter: `blur(${Math.floor(o.size / 4)}px)`,
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  )
}
