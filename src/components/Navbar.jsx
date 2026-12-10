import { useEffect, useState } from 'react'
import { WA_LINK } from '../config'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={scrolled ? 'scrolled' : undefined}>
      <div className={'pill' + (scrolled ? ' scrolled' : '')}>
        <a className="logo" href="#top" aria-label="Koufee, ke atas">
          <img src="/logo.png" alt="" width="32" height="32" />
          Koufee
        </a>
        <div className="links">
          <a className="l" href="#menu">Menu</a>
          <a className="l" href="#ulasan">Ulasan</a>
          <a className="l" href="#kunjungi">Lokasi</a>
        </div>
        <a className="btn solid" href={WA_LINK} target="_blank" rel="noopener noreferrer">Reservasi</a>
      </div>
    </nav>
  )
}
