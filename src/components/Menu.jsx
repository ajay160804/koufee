import { useEffect, useState } from 'react'
import { API_MENU, MAPS_LINK } from '../config'
import { kategori, menuFallback } from '../data/menu'

const FALLBACK_ICONS = { minum: 'coffee', makan: 'utensils', manis: 'cake' }

const FALLBACK_CATEGORIES = kategori.map((cat) => ({
  id: cat.id,
  slug: cat.id,
  label: cat.label,
  icon: FALLBACK_ICONS[cat.id] || 'coffee',
  items: menuFallback
    .filter((m) => m.kategori === cat.id)
    .map((m, idx) => ({
      id: `${cat.id}-${idx}`,
      nama: m.nama,
      ket: m.ket,
      harga: '',
      gambar: null,
      favorit: false,
    })),
}))

function CategoryIcon({ icon, slug }) {
  const key = `${icon || ''} ${slug || ''}`.toLowerCase()
  if (key.includes('utensil') || key.includes('makan') || key.includes('food')) {
    return (
      <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 11h16" />
        <path d="M5 11a7 7 0 0 1 14 0" />
        <path d="M12 4v1" />
        <path d="M6 15h12l-1 4H7l-1-4Z" />
      </svg>
    )
  }
  if (key.includes('cake') || key.includes('pastry') || key.includes('dessert') || key.includes('manis')) {
    return (
      <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 14h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z" />
        <path d="M4 14c0-2.5 2-4 4-4s2.5 1.5 4 1.5S14 10 16 10s4 1.5 4 4" />
        <path d="M12 4v4" />
        <path d="M12 3a1.5 1.5 0 0 1 1.5 1.5" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 8h1.5a3.5 3.5 0 0 1 0 7H17" />
      <path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
      <path d="M7 3v2M11 3v2M15 3v2" />
    </svg>
  )
}

export default function Menu({ categories = null, section = null, mapsLink = MAPS_LINK }) {
  const [standaloneCats, setStandaloneCats] = useState(FALLBACK_CATEGORIES)
  const [brokenImgs, setBrokenImgs] = useState({})

  // Jika Menu dipakai terpisah tanpa props categories, ambil langsung dari /api/menus.
  useEffect(() => {
    if (Array.isArray(categories) && categories.length) return
    const ctrl = new AbortController()
    fetch(API_MENU, { signal: ctrl.signal, headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((json) => {
        const apiCats = json?.data?.categories
        if (!Array.isArray(apiCats) || !apiCats.length) return
        const mapped = apiCats.map((cat) => ({
          id: cat.id,
          slug: cat.slug || String(cat.id),
          label: cat.name,
          icon: cat.icon || '',
          items: Array.isArray(cat.items)
            ? cat.items.map((item) => ({
                id: item.id,
                nama: item.name,
                ket: item.description || '',
                harga: item.price > 0 ? item.price_formatted || '' : '',
                gambar: item.image_url || null,
                favorit: Boolean(item.is_favorite),
              }))
            : [],
        }))
        const nonEmpty = mapped.filter((c) => c.items.length > 0)
        setStandaloneCats(nonEmpty.length ? nonEmpty : mapped)
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [categories])

  const list = Array.isArray(categories) && categories.length ? categories : standaloneCats
  const [aktif, setAktif] = useState(list[0]?.slug || '')

  useEffect(() => {
    if (!list.length) return
    if (!list.some((c) => c.slug === aktif)) {
      setAktif(list[0].slug)
    }
  }, [list, aktif])

  const currentCat = list.find((c) => c.slug === aktif) || list[0]
  const daftar = currentCat?.items || []

  return (
    <section className="menu" id="menu">
      <div className="wrap">
        <div className="head" data-reveal="up">
          <h2>{section?.title || 'Menu yang paling sering dipesan'}</h2>
          <p>{section?.description || 'Daftar singkat dari menu andalan kami. Menu lengkap dan harga terbaru ada di Google Maps'}</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Kategori menu" data-reveal="up" style={{ '--d': '80ms' }}>
          {list.map((k) => (
            <button
              key={k.slug}
              className="tab"
              role="tab"
              aria-selected={currentCat?.slug === k.slug}
              onClick={() => setAktif(k.slug)}
            >
              {k.label}
            </button>
          ))}
        </div>
        <ul className="items">
          {daftar.map((m, i) => {
            const itemKey = `${currentCat?.slug || 'menu'}-${m.id ?? m.nama}`
            const showImg = Boolean(m.gambar) && !brokenImgs[itemKey]
            return (
              <li key={itemKey} className="menu-card" style={{ '--i': i }}>
                <div className="menu-media">
                  {showImg ? (
                    <img
                      src={m.gambar}
                      alt={m.nama}
                      loading="lazy"
                      onError={() => setBrokenImgs((prev) => ({ ...prev, [itemKey]: true }))}
                    />
                  ) : (
                    <div className="menu-placeholder">
                      <CategoryIcon icon={currentCat?.icon} slug={currentCat?.slug} />
                      <span>{currentCat?.label || 'Menu Koufee'}</span>
                    </div>
                  )}
                  {m.favorit && <span className="menu-badge">Favorit</span>}
                </div>
                <div className="menu-body">
                  <div className="menu-top">
                    <h3>{m.nama}</h3>
                    {m.harga && <span className="menu-price">{m.harga}</span>}
                  </div>
                  {m.ket && <p className="menu-desc">{m.ket}</p>}
                </div>
              </li>
            )
          })}
        </ul>
        <p className="note">
          Harga bisa berubah.{' '}
          <a href={mapsLink || MAPS_LINK} target="_blank" rel="noopener noreferrer">Buka menu lengkap di Google Maps</a>
        </p>
      </div>
    </section>
  )
}
