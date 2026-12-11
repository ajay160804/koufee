import { WA_LINK, ADDRESS_SHORT } from '../config'
import { useBuka } from '../hooks/useBuka'

export default function Hero({
  hero = null,
  openingHours = 'Setiap hari, 08.00–24.00 WIB',
  priceRange = 'Rp25.000–50.000 per orang',
  addressShort = ADDRESS_SHORT,
  waLink = WA_LINK,
}) {
  const buka = useBuka()

  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div data-reveal="up">
          <h1>{hero?.title || 'Ngopi dulu, makan juga, nongkrongnya belakangan.'}</h1>
          <p className="lead">
            {hero?.description || 'Kopi, matcha, dimsum, dan pastry di Taman Pahlawan, Purwakarta. Buka setiap hari sampai tengah malam.'}
          </p>
          <div className="cta" data-hide-fab>
            <a className="btn btn-lime" href={waLink || WA_LINK} target="_blank" rel="noopener noreferrer">Reservasi lewat WhatsApp</a>
            <a className="btn btn-ghost-light" href="#menu">Lihat menu</a>
          </div>
        </div>
        <aside className="info-card" data-reveal="up" style={{ '--d': '120ms' }} aria-label="Info singkat">
          <span className="pill-status tint">
            <span className={'dot' + (buka ? ' on' : '')} />
            {buka === null ? 'Cek jam buka' : buka ? 'Buka sekarang, tutup 24.00' : 'Tutup sekarang, buka lagi 08.00'}
          </span>
          <dl>
            <div><dt>Jam buka</dt><dd>{openingHours}</dd></div>
            <div><dt>Kisaran harga</dt><dd>{priceRange}</dd></div>
            <div><dt>Alamat</dt><dd>{addressShort}</dd></div>
          </dl>
        </aside>
      </div>
    </header>
  )
}
