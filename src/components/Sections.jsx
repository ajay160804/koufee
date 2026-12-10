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
    <div className="wrap">
      <div className="strip">
        <div data-reveal="up" style={{ '--d': '0ms' }}>
          <CountNum target={4.8} />
          <span>Rating di GoFood, dari 131 suara</span>
        </div>
        <div data-reveal="up" style={{ '--d': '100ms' }}>
          <CountNum target={4.8} />
          <span>Rating di Grab Dine Out, dari 498 ulasan</span>
        </div>
        <div data-reveal="up" style={{ '--d': '200ms' }}>
          <CountNum target={4.5} suffix="rb" />
          <span>Pengikut di Instagram @koufeee</span>
        </div>
      </div>
    </div>
  )
}

const MARQUEE_WORDS = [
  'Kopi & Matcha',
  'Dimsum Hangat',
  'Pastry Harian',
  'Taman Pahlawan',
  '08.00–24.00 WIB',
]

export function Marquee() {
  return (
    <div className="marquee" aria-label="Sorotan Koufee">
      <div className="marquee-scroll">
        <div className="marquee-track">
          {[0, 1, 2, 3].map((copy) => (
            <div className="marquee-group" key={copy} aria-hidden={copy > 0}>
              {MARQUEE_WORDS.map((word) => (
                <span className="marquee-item" key={word}>
                  {word}
                  <span className="marquee-dot" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Ulasan() {
  return (
    <section id="ulasan">
      <div className="wrap">
        <div className="head" data-reveal="up">
          <h2>Kata mereka yang sudah mampir</h2>
          <p>Ulasan asli dari Google Maps.</p>
        </div>
        <div className="rev">
          {ulasan.map((u, i) => (
            <figure key={u.teks} data-reveal="up" style={{ '--d': `${i * 110}ms` }}>
              <div className="stars" aria-label={`${u.bintang} bintang`}>
                {'★'.repeat(u.bintang) + '☆'.repeat(5 - u.bintang)}
              </div>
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
    <section className="visit" id="kunjungi" data-reveal="scale" style={{ padding: '72px 0' }}>
      <div className="wrap">
        <div data-reveal="left">
          <h2>Datang sendiri, ajak teman, atau booking meja dulu.</h2>
          <p>Untuk acara atau rombongan, kirim pesan lewat WhatsApp supaya mejanya kami siapkan.</p>
          <div className="cta">
            <a className="btn solid" href={WA_LINK} target="_blank" rel="noopener noreferrer">Chat untuk reservasi</a>
            <a className="btn line" href={MAPS_LINK} target="_blank" rel="noopener noreferrer">Petunjuk arah</a>
          </div>
        </div>
        <dl className="facts">
          <div data-reveal="right" style={{ '--d': '0ms' }}><dt>Alamat</dt><dd>{ADDRESS_FULL}</dd></div>
          <div data-reveal="right" style={{ '--d': '80ms' }}><dt>Jam buka</dt><dd>Setiap hari, 08.00–24.00 WIB</dd></div>
          <div data-reveal="right" style={{ '--d': '160ms' }}><dt>Telepon dan WhatsApp</dt><dd><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></dd></div>
          <div data-reveal="right" style={{ '--d': '240ms' }}><dt>Instagram</dt><dd><a href={IG_LINK} target="_blank" rel="noopener noreferrer">@koufeee</a></dd></div>
        </dl>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer data-reveal="up">
      <div className="wrap">
        <span>© 2026 Koufee Coffee Shop Purwakarta</span>
        <span>Desain demo, bukan situs resmi.</span>
      </div>
    </footer>
  )
}
