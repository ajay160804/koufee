import { useMemo } from 'react'
import QRCode from 'qrcode'

export default function QrCode({ value, size = 168, label = 'QR Code' }) {
  const { viewBox, path } = useMemo(() => {
    if (!value) return { viewBox: '0 0 1 1', path: '' }
    const qr = QRCode.create(String(value), { errorCorrectionLevel: 'M' })
    const count = qr.modules.size
    const data = qr.modules.data
    const quiet = 1
    const total = count + quiet * 2
    const segments = []

    for (let y = 0; y < count; y++) {
      let runStart = -1
      for (let x = 0; x <= count; x++) {
        const dark = x < count ? Boolean(data[y * count + x]) : false
        if (dark && runStart === -1) {
          runStart = x
        } else if (!dark && runStart !== -1) {
          segments.push(`M${runStart + quiet} ${y + quiet}h${x - runStart}v1h-${x - runStart}z`)
          runStart = -1
        }
      }
    }

    return {
      viewBox: `0 0 ${total} ${total}`,
      path: segments.join(''),
    }
  }, [value])

  if (!path) return null

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={viewBox}
      width={size}
      height={size}
      shapeRendering="crispEdges"
    >
      <path d={path} fill="currentColor" />
    </svg>
  )
}
