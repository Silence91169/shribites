const TEXT = '✦ HANDCRAFTED IN VARANASI ✦ NO PRESERVATIVES ✦ SHIPS PAN INDIA ✦ JAGGERY SWEETENED ✦ KASHI KI MITHAAS ✦ MADE WITH LOVE ✦ '

export default function Marquee() {
  const repeated = TEXT.repeat(6)

  return (
    <div style={{
      background: '#FF6B00',
      overflow: 'hidden',
      padding: '14px 0',
      borderTop: '1px solid rgba(255,248,240,0.15)',
      borderBottom: '1px solid rgba(255,248,240,0.15)',
    }}>
      <div className="marquee-track">
        <span style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontStyle: 'normal',
          fontWeight: 700,
          fontSize: 'clamp(1.8rem, 4vw, 3rem)',
          color: '#FFB347',
          letterSpacing: '0.05em',
        }}>
          {repeated + repeated}
        </span>
      </div>
    </div>
  )
}
