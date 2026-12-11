import { useEffect, useRef, useState } from 'react'
import { WA_LINK } from '../config'

const LINKS = [
  { id: 'menu', label: 'Menu' },
  { id: 'ulasan', label: 'Ulasan' },
  { id: 'kunjungi', label: 'Lokasi' },
]

export default function Navbar({ waLink = WA_LINK }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(null)
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  // Tandai link sesuai bagian yang sedang dibaca.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
          else setActive((cur) => (cur === e.target.id ? null : cur))
        }
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <nav aria-label="Navigasi utama">
      <div ref={wrapRef} className={'navwrap' + (scrolled ? ' scrolled' : '')}>
        <div className={'navpill' + (scrolled || open ? ' scrolled' : '')}>
          <a className="logo" href="#top" aria-label="Koufee, ke atas" onClick={closeMenu}>
            <img src="/logo.png" alt="" width="32" height="32" />
            <span>Koufee</span>
          </a>
          <div className="links">
            {LINKS.map((l) => (
              <a
                key={l.id}
                className="l"
                href={'#' + l.id}
                aria-current={active === l.id ? 'true' : undefined}
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <a className="nav-cta" href={waLink || WA_LINK} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="17" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
              </svg>
              Reservasi meja
            </a>
            <button
              className="nav-toggle"
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? (
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="m18 6-12 12M6 6l12 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
        <div id="mobile-menu" className={'mobile-menu' + (open ? ' is-open' : '')} aria-hidden={!open}>
          <ul>
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  className="mobile-link"
                  href={'#' + l.id}
                  aria-current={active === l.id ? 'true' : undefined}
                  tabIndex={open ? 0 : -1}
                  onClick={closeMenu}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="mobile-cta"
            href={waLink || WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            onClick={closeMenu}
          >
            Reservasi meja
          </a>
        </div>
      </div>
    </nav>
  )
}
