import { useEffect, useState } from 'react'

// true = buka, false = tutup, null = belum dihitung. Jam buka 08.00–24.00 WIB.
export function useBuka() {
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

export function teksBuka(buka) {
  if (buka === null) return 'Buka 08.00–24.00'
  return buka ? 'Buka sampai 24.00' : 'Tutup, buka 08.00'
}
