import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' })
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' })
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3' })
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3' })

    const onMove = (e) => {
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)
    }

    const onEnter = () => {
      gsap.to(dot, { width: 6, height: 6, duration: 0.2 })
      gsap.to(ring, { width: 50, height: 50, borderColor: 'rgba(255,107,0,0.8)', duration: 0.2 })
    }
    const onLeave = () => {
      gsap.to(dot, { width: 12, height: 12, duration: 0.2 })
      gsap.to(ring, { width: 40, height: 40, borderColor: 'rgba(255,179,71,0.5)', duration: 0.2 })
    }

    window.addEventListener('mousemove', onMove)

    const clickables = document.querySelectorAll('a, button, [data-hover]')
    clickables.forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ position: 'fixed', top: 0, left: 0, transform: 'translate(-50%,-50%)' }}
      />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{ position: 'fixed', top: 0, left: 0, transform: 'translate(-50%,-50%)' }}
      />
    </>
  )
}
