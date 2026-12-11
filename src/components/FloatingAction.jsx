import { useEffect, useState } from 'react'
import { WA_LINK } from '../config'

// Satu pill aksi utama. Tersembunyi saat tombol Reservasi lain sudah terlihat di layar
// (elemen bertanda data-hide-fab), supaya tidak ada dua tombol yang sama sekaligus.
export default function FloatingAction({ waLink = WA_LINK }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('[data-hide-fab]'))
    if (!targets.length || !('IntersectionObserver' in window)) return
    const visible = new Set()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target)
          else visible.delete(e.target)
        }
        setHidden(visible.size > 0)
      },
      { threshold: 0.2 }
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className={'fab' + (hidden ? '' : ' show')}>
      <a href={waLink || WA_LINK} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>
        Reservasi
        <span className="fab-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </span>
      </a>
    </div>
  )
}
