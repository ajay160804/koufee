import { useEffect, useState } from 'react'
import { WA_LINK, ADDRESS_SHORT } from '../config'

function useBuka() {
  const [buka, setBuka] = useState(null)
  useEffect(() => {
    const hitung = () => {
      const jam = new Date(
        new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' })
      ).getHours()
      setBuka(jam >= 8 && jam < 24)
    }
    hitung()
    const t = setInterval(hitung, 60000)
    return () => clearInterval(t)
  }, [])
  return buka
}

export default function Hero() {
  const buka = useBuka()
  const teks =
    buka === null ? 'Cek jam buka…'
    : buka ? 'Buka sekarang, tutup 24.00'
    : 'Tutup sekarang, buka lagi 08.00'

  return (
    <header className="hero">
      <div className="wrap">
        <div data-reveal="left">
          <h1>Ngopi dulu, makan juga, nongkrongnya belakangan.</h1>
          <p className="lead">
            Kopi, matcha, dimsum, dan pastry di Taman Pahlawan, Purwakarta. Buka setiap hari sampai tengah malam.
          </p>
          <div className="cta">
            <a className="btn solid" href={WA_LINK} target="_blank" rel="noopener noreferrer">Reservasi lewat WhatsApp</a>
            <a className="btn line" href="#menu">Lihat menu</a>
          </div>
        </div>
        <aside className="card" data-reveal="right" style={{ '--d': '120ms' }} aria-label="Info singkat">
          <div className="status">
            <span className={'dot' + (buka ? ' on' : '')} />
            <span>{teks}</span>
          </div>
          <hr />
          <dl>
            <div><dt>Jam buka</dt><dd>Setiap hari, 08.00–24.00 WIB</dd></div>
            <div><dt>Kisaran harga</dt><dd>Rp25.000–50.000 per orang</dd></div>
            <div><dt>Alamat</dt><dd>{ADDRESS_SHORT}</dd></div>
          </dl>
        </aside>
      </div>
    </header>
  )
}
