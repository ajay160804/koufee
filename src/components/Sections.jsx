import { useEffect, useRef, useState } from 'react'
import { WA_LINK, MAPS_LINK, REVIEW_LINK, IG_LINK, PHONE_DISPLAY, PHONE_TEL, ADDRESS_FULL, ADDRESS_SHORT } from '../config'
import QrCode from './QrCode'

function formatComma(value, decimals) {
  return value.toFixed(decimals).replace('.', ',')
}

function CountNum({ target, decimals = 1, suffix = '' }) {
  const ref = useRef(null)
  const startedRef = useRef(false)
  const [val, setVal] = useState(() => {
    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    return reduced ? target : 0
  })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || startedRef.current) {
      setVal(target)
      return
    }

    let rafId = 0

    const startAnim = () => {
      if (startedRef.current) return
      startedRef.current = true
      const start = performance.now()
      const duration = 850
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        setVal(target * eased)
        if (t < 1) rafId = window.requestAnimationFrame(step)
        else setVal(target)
      }
      rafId = window.requestAnimationFrame(step)
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnim()
          io.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(el)

    return () => {
      io.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [target])

  return (
    <b ref={ref}>
      {formatComma(val, decimals)}
      {suffix}
    </b>
  )
}

export function Strip({ socialProof = null }) {
  const sp = socialProof || {
    gofoodRating: 4.8,
    gofoodVotes: 'Rating di GoFood, dari 131 suara',
    grabRating: 4.8,
    grabReviews: 'Rating di Grab Dine Out, dari 498 ulasan',
    igFollowers: 4.5,
    igSuffix: 'rb',
    igLabel: 'Pengikut di Instagram @koufeee',
  }

  return (
    <div className="strip-sec">
      <div className="wrap">
        <div className="strip">
          <div data-reveal="up" style={{ '--d': '0ms' }}>
            <CountNum target={sp.gofoodRating} />
            <span>{sp.gofoodVotes}</span>
          </div>
          <div data-reveal="up" style={{ '--d': '80ms' }}>
            <CountNum target={sp.grabRating} />
            <span>{sp.grabReviews}</span>
          </div>
          <div data-reveal="up" style={{ '--d': '160ms' }}>
            <CountNum target={sp.igFollowers} suffix={sp.igSuffix} />
            <span>{sp.igLabel}</span>
          </div>
        </div>
        <Chips />
      </div>
    </div>
  )
}

const HIGHLIGHTS = [
  'Kopi dan matcha',
  'Dimsum hangat',
  'Pastry harian',
  'Taman Pahlawan',
  '08.00–24.00 WIB',
]

// Dulu marquee berjalan. Sekarang deretan pill statis.
export function Chips() {
  return (
    <ul className="chips" aria-label="Sorotan Koufee" data-reveal="up">
      {HIGHLIGHTS.map((word) => (
        <li key={word}>{word}</li>
      ))}
    </ul>
  )
}

function Stars({ count }) {
  return (
    <div className="stars" role="img" aria-label={`${count} bintang`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} className={i < count ? undefined : 'off'} viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.5Z" />
        </svg>
      ))}
    </div>
  )
}

export function Ulasan({
  reviewLink = REVIEW_LINK,
  outletName = 'Koufee Coffee Shop Purwakarta',
  addressShort = ADDRESS_SHORT,
}) {
  const targetUrl = reviewLink || REVIEW_LINK

  return (
    <section id="ulasan">
      <div className="wrap">
        <div className="rev-qr" data-reveal="up">
          <div className="rev-qr-copy">
            <span className="rev-qr-badge">
              <Stars count={5} />
              Google Maps
            </span>
            <h3>Habis mampir? Kasih bintang dan ulasan di Google Maps</h3>
            <p>
              Scan QR code di samping pakai kamera HP, atau klik tombol di bawah untuk langsung memberi rating dan ulasan untuk {outletName}.
            </p>
            <a className="btn btn-lime" href={targetUrl} target="_blank" rel="noopener noreferrer">
              Tulis ulasan di Google Maps
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </div>
          <div className="rev-qr-box">
            <QrCode value={targetUrl} size={168} label={`QR code ulasan Google Maps untuk ${outletName}`} />
            <span className="rev-qr-cap">Scan untuk kasih bintang ★</span>
            <span className="rev-qr-sub">{addressShort || ADDRESS_SHORT}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Kunjungi({
  section = null,
  waLink = WA_LINK,
  mapsLink = MAPS_LINK,
  addressFull = ADDRESS_FULL,
  openingHours = 'Setiap hari, 08.00–24.00 WIB',
  phoneDisplay = PHONE_DISPLAY,
  phoneTel = PHONE_TEL,
  igHandle = '@koufeee',
  igUrl = IG_LINK,
}) {
  return (
    <section className="visit" id="kunjungi" data-hide-fab>
      <div className="wrap">
        <div data-reveal="up">
          <h2>{section?.title || 'Datang sendiri, ajak teman, atau booking meja dulu'}</h2>
          <p>{section?.description || 'Untuk acara atau rombongan, kirim pesan lewat WhatsApp supaya mejanya kami siapkan.'}</p>
          <div className="cta">
            <a className="btn btn-lime" href={waLink || WA_LINK} target="_blank" rel="noopener noreferrer">Chat untuk reservasi</a>
            <a className="btn btn-ghost-light" href={mapsLink || MAPS_LINK} target="_blank" rel="noopener noreferrer">Petunjuk arah</a>
          </div>
        </div>
        <dl className="facts">
          <div data-reveal="up" style={{ '--d': '0ms' }}><dt>Alamat</dt><dd>{addressFull}</dd></div>
          <div data-reveal="up" style={{ '--d': '60ms' }}><dt>Jam buka</dt><dd>{openingHours}</dd></div>
          <div data-reveal="up" style={{ '--d': '120ms' }}><dt>Telepon dan WhatsApp</dt><dd><a href={`tel:${phoneTel}`}>{phoneDisplay}</a></dd></div>
          <div data-reveal="up" style={{ '--d': '180ms' }}><dt>Instagram</dt><dd><a href={igUrl || IG_LINK} target="_blank" rel="noopener noreferrer">{igHandle}</a></dd></div>
        </dl>
      </div>
    </section>
  )
}

export function Footer({ tagline = '© 2026 Koufee Coffee Shop Purwakarta' }) {
  return (
    <footer>
      <div className="wrap">
        <span>{tagline}</span>
        <span>Desain demo, bukan situs resmi</span>
      </div>
    </footer>
  )
}
