// Semua info cafe ada di sini (dipakai sebagai fallback saat API panel offline).
export const PHONE_DISPLAY = '0857-0605-7373'
export const PHONE_TEL = '+6285706057373'
export const WA_LINK =
  'https://wa.me/6285706057373?text=' + encodeURIComponent('Halo Koufee, saya mau reservasi')
export const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Koufee+Coffee+Shop+Purwakarta'
export const REVIEW_LINK =
  'https://search.google.com/local/writereview?placeid=ChIJyy86zrEPaS4RFMTqxd4Rms8'
export const IG_LINK = 'https://www.instagram.com/koufeee/'
export const ADDRESS_SHORT = 'Jl. Taman Pahlawan No.35, Purwakarta'
export const ADDRESS_FULL =
  'Jl. Taman Pahlawan No.35, Nagri Kaler, Kec. Purwakarta, Kabupaten Purwakarta, Jawa Barat 41119'

// Kosongkan VITE_API_BASE saat dev/preview lokal agar memakai proxy Vite (/api -> koufee_panel/api).
// Saat build/deploy di domain terpisah, isi VITE_API_BASE di .env (mis. https://panel.koufee.id).
export const API_BASE = (import.meta.env.VITE_API_BASE || '').replace(/\/+$/, '')
export const API_LANDING = `${API_BASE}/api/landing`
export const API_MENU = `${API_BASE}/api/menus`
