import { useEffect, useRef, useState } from 'react'
import { ulasan } from '../data/menu'
import { WA_LINK, MAPS_LINK, IG_LINK, PHONE_DISPLAY, PHONE_TEL, ADDRESS_FULL } from '../config'

function formatComma(value, decimals) {
  return value.toFixed(decimals).replace('.', ',')
}

function CountNum({ target, decimals = 1, suffix = '' }) {
  const ref = useRef(null)
  const [val, setVal] = useState(() => {
    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    return reduced ? target : 0
  })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setVal(target)
      return
    }

    let rafId = 0
    let done = false

    const startAnim = () => {
      if (done) return
      done = true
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

export function Strip() {
  return (
    <div className="strip-sec">
      <div className="wrap">
        <div className="strip">
          <div data-reveal="up" style={{ '--d': '0ms' }}>
            <CountNum target={4.8} />
            <span>Rating di GoFood, dari 131 suara</span>
          </div>
          <div data-reveal="up" style={{ '--d': '80ms' }}>
            <CountNum target={4.8} />
            <span>Rating di Grab Dine Out, dari 498 ulasan</span>
          </div>
          <div data-reveal="up" style={{ '--d': '160ms' }}>
            <CountNum target={4.5} suffix="rb" />
            <span>Pengikut di Instagram @koufeee</span>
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

export function Ulasan() {
  return (
    <section id="ulasan">
      <div className="wrap">
        <div className="head" data-reveal="up">
          <h2>Kata mereka yang sudah mampir</h2>
          <p>Ulasan asli dari Google Maps</p>
        </div>
        <div className="rev">
          {ulasan.map((u, i) => (
            <figure key={u.teks} data-reveal="up" style={{ '--d': `${i * 80}ms` }}>
              <Stars count={u.bintang} />
              <blockquote>“{u.teks}”</blockquote>
              <figcaption>{u.ket}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Kunjungi() {
  return (
    <section className="visit" id="kunjungi" data-hide-fab>
      <div className="wrap">
        <div data-reveal="up">
          <h2>Datang sendiri, ajak teman, atau booking meja dulu</h2>
          <p>Untuk acara atau rombongan, kirim pesan lewat WhatsApp supaya mejanya kami siapkan.</p>
          <div className="cta">
            <a className="btn btn-lime" href={WA_LINK} target="_blank" rel="noopener noreferrer">Chat untuk reservasi</a>
            <a className="btn btn-ghost-light" href={MAPS_LINK} target="_blank" rel="noopener noreferrer">Petunjuk arah</a>
          </div>
        </div>
        <dl className="facts">
          <div data-reveal="up" style={{ '--d': '0ms' }}><dt>Alamat</dt><dd>{ADDRESS_FULL}</dd></div>
          <div data-reveal="up" style={{ '--d': '60ms' }}><dt>Jam buka</dt><dd>Setiap hari, 08.00–24.00 WIB</dd></div>
          <div data-reveal="up" style={{ '--d': '120ms' }}><dt>Telepon dan WhatsApp</dt><dd><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></dd></div>
          <div data-reveal="up" style={{ '--d': '180ms' }}><dt>Instagram</dt><dd><a href={IG_LINK} target="_blank" rel="noopener noreferrer">@koufeee</a></dd></div>
        </dl>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© 2026 Koufee Coffee Shop Purwakarta</span>
        <span>Desain demo, bukan situs resmi</span>
      </div>
    </footer>
  )
}
