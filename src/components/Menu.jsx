import { useEffect, useState } from 'react'
import { API_MENU, MAPS_LINK } from '../config'
import { kategori, menuFallback } from '../data/menu'

export default function Menu() {
  const [aktif, setAktif] = useState(kategori[0].id)
  const [data, setData] = useState(menuFallback)

  // Ambil menu dari panel PHP. Kalau gagal, tetap tampil data bawaan.
  useEffect(() => {
    const ctrl = new AbortController()
    fetch(API_MENU, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => Array.isArray(j) && j.length && setData(j))
      .catch(() => {})
    return () => ctrl.abort()
  }, [])

  const daftar = data.filter((m) => m.kategori === aktif)

  return (
    <section className="menu" id="menu" data-reveal="scale" style={{ marginTop: 84 }}>
      <div className="wrap">
        <div className="head" data-reveal="up">
          <h2>Menu yang paling sering dipesan</h2>
          <p>Daftar singkat dari menu andalan kami. Menu lengkap dan harga terbaru ada di Google Maps.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Kategori menu" data-reveal="up" style={{ '--d': '80ms' }}>
          {kategori.map((k) => (
            <button key={k.id} className="tab" role="tab" aria-selected={aktif === k.id} onClick={() => setAktif(k.id)}>
              {k.label}
            </button>
          ))}
        </div>
        <ul className="items">
          {daftar.map((m, i) => (
            <li key={`${aktif}-${m.nama}`} style={{ '--i': i }}>
              <h3>{m.nama}</h3>
              <small>{m.ket}</small>
            </li>
          ))}
        </ul>
        <p className="note">
          Harga bisa berubah.{' '}
          <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">Buka menu lengkap di Google Maps</a>
        </p>
      </div>
    </section>
  )
}
