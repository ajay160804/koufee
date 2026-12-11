import { useEffect } from 'react'

// Satu animasi masuk per elemen: fade dan naik sedikit, sekali saja.
export function useScrollMotion(dep = 0) {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('[data-reveal]:not(.is-in)'))
    if (!targets.length) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}
