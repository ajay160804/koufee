import { useCallback, useEffect, useRef, useState } from 'react'
import { bannerSlides } from '../data/banner'

const IMAGE_DURATION_MS = 5500

export default function HeroBanner() {
  const slides = bannerSlides
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [muted, setMuted] = useState(true)
  const [failedVideos, setFailedVideos] = useState({})
  const videoRefs = useRef({})
  const touchStartX = useRef(null)

  const total = slides.length
  const active = slides[index] || slides[0]
  const isVideoActive = active?.type === 'video' && !failedVideos[active.id]
  const effectivelyPaused = paused || hovered

  const goTo = useCallback(
    (nextIndex) => {
      if (!total) return
      setIndex(((nextIndex % total) + total) % total)
    },
    [total]
  )

  const goNext = useCallback(() => goTo(index + 1), [goTo, index])
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index])

  // Sinkronkan pemutaran video aktif dan hentikan video lain.
  useEffect(() => {
    slides.forEach((slide, i) => {
      const vid = videoRefs.current[slide.id]
      if (!vid) return
      vid.muted = muted
      if (i === index && !failedVideos[slide.id]) {
        if (effectivelyPaused) {
          vid.pause()
        } else {
          if (vid.ended || vid.currentTime > 0.2) {
            try {
              vid.currentTime = 0
            } catch {}
          }
          vid.play().catch(() => {})
        }
      } else {
        vid.pause()
      }
    })
  }, [index, muted, effectivelyPaused, failedVideos, slides])

  // Auto-advance untuk slide gambar (atau video yang fallback ke gambar).
  useEffect(() => {
    if (total <= 1 || effectivelyPaused || isVideoActive) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const timer = setTimeout(goNext, IMAGE_DURATION_MS)
    return () => clearTimeout(timer)
  }, [index, total, effectivelyPaused, isVideoActive, goNext])

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goPrev()
    }
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX
    if (typeof endX === 'number') {
      const dx = endX - touchStartX.current
      if (Math.abs(dx) >= 45) {
        if (dx < 0) goNext()
        else goPrev()
      }
    }
    touchStartX.current = null
  }

  if (!total) return null

  const counterLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  return (
    <section className="banner-wrap" id="top" aria-label="Galeri video dan foto Koufee">
      <div className="wrap">
        <div
          className="banner"
          data-reveal="scale"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="banner-stage">
            {slides.map((slide, i) => {
              const isActive = i === index
              const useFallbackImage = slide.type === 'video' && failedVideos[slide.id]
              return (
                <div
                  key={slide.id}
                  className={'banner-slide' + (isActive ? ' is-active' : '')}
                  aria-hidden={!isActive}
                >
                  {slide.type === 'video' && !useFallbackImage ? (
                    <video
                      ref={(el) => {
                        if (el) videoRefs.current[slide.id] = el
                        else delete videoRefs.current[slide.id]
                      }}
                      src={slide.src}
                      poster={slide.poster}
                      playsInline
                      muted={muted}
                      autoPlay={isActive}
                      loop={total === 1}
                      preload={isActive ? 'auto' : 'metadata'}
                      onEnded={() => {
                        if (total > 1 && !effectivelyPaused) goNext()
                      }}
                      onError={() => {
                        setFailedVideos((prev) => ({ ...prev, [slide.id]: true }))
                      }}
                    />
                  ) : (
                    <img
                      src={useFallbackImage ? slide.poster : slide.src}
                      alt={slide.alt || slide.title}
                      loading={i === 0 ? 'eager' : 'lazy'}
                    />
                  )}
                </div>
              )
            })}
          </div>

          <div className="banner-scrim" aria-hidden="true" />

          <div className="banner-top">
            <div className="banner-badge">
              <span className="banner-count">{counterLabel}</span>
              <span className="banner-sep" aria-hidden="true">·</span>
              <span>{active.tag}</span>
              <span className="banner-kind">{isVideoActive ? 'Video' : 'Foto'}</span>
            </div>

            <div className="banner-tools">
              {isVideoActive && (
                <button
                  type="button"
                  className="banner-tool"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Nyalakan suara video' : 'Bisukan suara video'}
                  title={muted ? 'Nyalakan suara' : 'Bisukan'}
                >
                  {muted ? (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                      <path d="m22 9-6 6" />
                      <path d="m16 9 6 6" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  )}
                </button>
              )}

              <button
                type="button"
                className="banner-tool"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Putar banner otomatis' : 'Jeda banner'}
                title={paused ? 'Putar' : 'Jeda'}
              >
                {paused ? (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                className="banner-arrow prev"
                onClick={goPrev}
                aria-label="Slide sebelumnya"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="banner-arrow next"
                onClick={goNext}
                aria-label="Slide berikutnya"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}

          <div className="banner-foot">
            <div className="banner-copy" key={active.id}>
              <h2>{active.title}</h2>
              <p>{active.subtitle}</p>
            </div>

            {total > 1 && (
              <div className="banner-dots" role="tablist" aria-label="Pilih slide banner">
                {slides.map((slide, i) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Slide ${i + 1}: ${slide.tag}`}
                    className={'banner-dot' + (i === index ? ' is-active' : '')}
                    onClick={() => goTo(i)}
                  >
                    <span aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
