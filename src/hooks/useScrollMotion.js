import { useEffect } from 'react'

export function useScrollMotion() {
  useEffect(() => {
    const root = document.documentElement
    const targets = Array.from(document.querySelectorAll('[data-reveal]'))
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      targets.forEach((el) => {
        el.classList.add('is-in')
        el.classList.remove('is-out-top')
      })
      root.style.setProperty('--scroll-progress', '0')
      root.style.setProperty('--banner-p', '0')
      root.style.setProperty('--marquee-x', '0px')
      root.style.setProperty('--rev-p', '0')
      return
    }

    const bannerEl = document.querySelector('.banner-wrap')
    const revEl = document.querySelector('#ulasan')
    let rafId = 0

    const syncReveals = (scrollY, maxScroll, vh) => {
      const atTop = scrollY <= 16
      const atBottom = maxScroll > 0 && scrollY >= maxScroll - 24
      const topLimit = vh * 0.08
      const bottomLimit = vh * 0.88

      for (const el of targets) {
        const r = el.getBoundingClientRect()
        const inTop = atTop ? r.bottom > 0 : r.bottom > topLimit
        const inBottom = atBottom ? r.top < vh : atTop ? r.top < vh * 0.96 : r.top < bottomLimit

        if (inTop && inBottom) {
          el.classList.add('is-in')
          el.classList.remove('is-out-top')
        } else if (!atTop && r.bottom <= topLimit) {
          el.classList.remove('is-in')
          el.classList.add('is-out-top')
        } else {
          el.classList.remove('is-in')
          el.classList.remove('is-out-top')
        }
      }
    }

    const updateVars = () => {
      rafId = 0
      const scrollY = window.scrollY || window.pageYOffset || 0
      const vh = window.innerHeight || 900
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh)

      syncReveals(scrollY, maxScroll, vh)

      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0
      root.style.setProperty('--scroll-progress', progress.toFixed(4))

      const bannerH = bannerEl ? Math.max(bannerEl.offsetHeight, 1) : vh
      const bannerP = Math.min(1, Math.max(0, scrollY / bannerH))
      root.style.setProperty('--banner-p', bannerP.toFixed(4))

      const marqueeX = scrollY * -0.16
      root.style.setProperty('--marquee-x', `${marqueeX.toFixed(2)}px`)

      if (revEl) {
        const r = revEl.getBoundingClientRect()
        const centerOffset = (r.top + r.height / 2 - vh / 2) / Math.max(vh, 1)
        const revP = Math.min(1, Math.max(-1, centerOffset))
        root.style.setProperty('--rev-p', revP.toFixed(4))
      }
    }

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateVars)
      }
    }

    updateVars()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])
}
