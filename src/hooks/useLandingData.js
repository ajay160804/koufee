import { useEffect, useState } from 'react'
import {
  ADDRESS_FULL,
  ADDRESS_SHORT,
  API_LANDING,
  IG_LINK,
  MAPS_LINK,
  PHONE_DISPLAY,
  PHONE_TEL,
  REVIEW_LINK,
  WA_LINK,
} from '../config'
import { bannerSlides } from '../data/banner'
import { kategori, menuFallback, ulasan } from '../data/menu'

const VIDEO_EXT_RE = /\.(mp4|webm|ogg|mov)(\?|$)/i

function buildFallbackCategories() {
  const iconMap = { minum: 'coffee', makan: 'utensils', manis: 'cake' }
  return kategori.map((cat) => ({
    id: cat.id,
    slug: cat.id,
    label: cat.label,
    icon: iconMap[cat.id] || 'coffee',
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
}

const DEFAULT_STATE = {
  revision: 0,
  slides: bannerSlides,
  menuCategories: buildFallbackCategories(),
  hero: {
    title: 'Ngopi dulu, makan juga, nongkrongnya belakangan.',
    description:
      'Kopi, matcha, dimsum, dan pastry di Taman Pahlawan, Purwakarta. Buka setiap hari sampai tengah malam.',
  },
  openingHours: 'Setiap hari, 08.00–24.00 WIB',
  priceRange: 'Rp25.000–50.000 per orang',
  addressShort: ADDRESS_SHORT,
  addressFull: ADDRESS_FULL,
  phoneDisplay: PHONE_DISPLAY,
  phoneTel: PHONE_TEL,
  waLink: WA_LINK,
  mapsLink: MAPS_LINK,
  reviewLink: REVIEW_LINK,
  outletName: 'Koufee Coffee Shop Purwakarta',
  igHandle: '@koufeee',
  igUrl: IG_LINK,
  socialProof: {
    gofoodRating: 4.8,
    gofoodVotes: 'Rating di GoFood, dari 131 suara',
    grabRating: 4.8,
    grabReviews: 'Rating di Grab Dine Out, dari 498 ulasan',
    igFollowers: 4.5,
    igSuffix: 'rb',
    igLabel: 'Pengikut di Instagram @koufeee',
  },
  menuSection: {
    title: 'Menu yang paling sering dipesan',
    description: 'Daftar singkat dari menu andalan kami. Menu lengkap dan harga terbaru ada di Google Maps',
  },
  reviewsSection: {
    title: 'Kata mereka yang sudah mampir',
    subtitle: 'Ulasan asli dari Google Maps',
  },
  reservationSection: {
    title: 'Datang sendiri, ajak teman, atau booking meja dulu',
    description: 'Untuk acara atau rombongan, kirim pesan lewat WhatsApp supaya mejanya kami siapkan.',
  },
  reviews: ulasan,
  footerTagline: '© 2026 Koufee Coffee Shop Purwakarta',
}

function parseNumber(val, fallback) {
  if (typeof val === 'number' && Number.isFinite(val)) return val
  if (typeof val === 'string') {
    const cleaned = val.replace(',', '.').match(/[\d.]+/)
    if (cleaned) {
      const n = parseFloat(cleaned[0])
      if (Number.isFinite(n)) return n
    }
  }
  return fallback
}

function normalizePhoneTel(phone) {
  const digits = String(phone || '').replace(/[^\d+]/g, '')
  if (!digits) return PHONE_TEL
  if (digits.startsWith('+')) return digits
  if (digits.startsWith('0')) return `+62${digits.slice(1)}`
  if (digits.startsWith('62')) return `+${digits}`
  return digits
}

function normalizeWaLink(url) {
  const raw = String(url || '').trim()
  if (!raw) return WA_LINK
  if (/wa\.me\//i.test(raw) && !raw.includes('?')) {
    return `${raw}?text=${encodeURIComponent('Halo Koufee, saya mau reservasi')}`
  }
  return raw
}

function shortenAddress(full) {
  const parts = String(full || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  if (parts.length >= 2) {
    const first = parts[0]
    const cityPart = parts.find((p) => /purwakarta/i.test(p)) || parts[1]
    return `${first}, ${cityPart.replace(/^Kabupaten\s+/i, '').replace(/^Kec\.\s+/i, '')}`
  }
  return full || ADDRESS_SHORT
}

function mapSlides(apiSlides) {
  if (!Array.isArray(apiSlides) || !apiSlides.length) return DEFAULT_STATE.slides
  return apiSlides.map((s, idx) => {
    const fb = bannerSlides[idx % bannerSlides.length] || bannerSlides[0]
    const url = typeof s.media_url === 'string' ? s.media_url.trim() : ''
    const hasUrl = Boolean(url)
    const isVideo = hasUrl
      ? s.media_type === 'video' || VIDEO_EXT_RE.test(url)
      : fb.type === 'video'

    return {
      id: s.id ?? `slide-${idx}`,
      type: isVideo ? 'video' : 'image',
      src: hasUrl ? url : fb.src,
      poster: isVideo ? fb.poster || bannerSlides[0].poster : undefined,
      alt: s.title || fb.alt,
      tag: s.location_tag || fb.tag || 'Koufee',
      title: s.title || fb.title,
      subtitle: s.description || fb.subtitle,
    }
  })
}

function mapCategories(apiCategories) {
  if (!Array.isArray(apiCategories) || !apiCategories.length) {
    return DEFAULT_STATE.menuCategories
  }
  const mapped = apiCategories.map((cat) => ({
    id: cat.id,
    slug: cat.slug || String(cat.id),
    label: cat.name,
    icon: cat.icon || '',
    itemsCount: cat.items_count ?? (Array.isArray(cat.items) ? cat.items.length : 0),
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
  return nonEmpty.length ? nonEmpty : mapped
}

function mapReviews(apiReviews) {
  if (!Array.isArray(apiReviews) || !apiReviews.length) return DEFAULT_STATE.reviews
  const valid = apiReviews
    .filter((r) => r && String(r.snippet || '').trim() !== '')
    .slice(0, 3)
    .map((r) => ({
      id: r.id,
      bintang: Number(r.rating) || 5,
      teks: String(r.snippet).trim(),
      ket: [r.author_name, r.review_date_label].filter(Boolean).join(' · ') || 'Ulasan Google',
    }))
  return valid.length ? valid : DEFAULT_STATE.reviews
}

export function useLandingData() {
  const [state, setState] = useState(DEFAULT_STATE)

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(API_LANDING, {
      signal: ctrl.signal,
      headers: { Accept: 'application/json' },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((json) => {
        const d = json?.data
        if (!json?.status || !d) return

        const site = d.site || {}
        const primaryOutlet = Array.isArray(d.outlets) && d.outlets.length ? d.outlets[0] : null
        const addressFull = primaryOutlet?.address || ADDRESS_FULL
        const phoneDisplay = primaryOutlet?.phone || PHONE_DISPLAY
        const rawHours = site.opening_hours?.hours || primaryOutlet?.opening_hours
        const openingHours = rawHours
          ? /setiap\s+hari/i.test(rawHours)
            ? rawHours
            : `Setiap hari, ${rawHours}`
          : DEFAULT_STATE.openingHours

        const gofood = site.social_proof?.gofood || {}
        const grab = site.social_proof?.grab || {}
        const ig = site.social_proof?.instagram || {}
        const igRaw = String(ig.followers || '4,5rb')
        const igFollowers = parseNumber(igRaw, 4.5)
        const igSuffixMatch = igRaw.match(/[a-zA-Z]+$/)
        const igSuffix = igSuffixMatch ? igSuffixMatch[0] : ''
        const igHandle = site.socials?.instagram_handle || ig.handle || '@koufeee'

        const resolvedMapsLink = primaryOutlet?.maps_url || site.menu_section?.book_url || MAPS_LINK
        const resolvedReviewLink =
          primaryOutlet?.write_review_url ||
          (primaryOutlet?.google_place_id
            ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(primaryOutlet.google_place_id)}`
            : REVIEW_LINK)

        setState((prev) => ({
          revision: prev.revision + 1,
          slides: mapSlides(d.slides),
          menuCategories: mapCategories(d.menu_categories),
          hero: {
            title: site.hero?.title || DEFAULT_STATE.hero.title,
            description: site.hero?.description || DEFAULT_STATE.hero.description,
          },
          openingHours,
          priceRange: site.price_range || DEFAULT_STATE.priceRange,
          addressShort: primaryOutlet?.address ? shortenAddress(primaryOutlet.address) : ADDRESS_SHORT,
          addressFull,
          phoneDisplay,
          phoneTel: normalizePhoneTel(phoneDisplay),
          waLink: normalizeWaLink(primaryOutlet?.reservation_url),
          mapsLink: resolvedMapsLink,
          reviewLink: resolvedReviewLink,
          outletName: primaryOutlet?.name || DEFAULT_STATE.outletName,
          igHandle,
          igUrl: site.socials?.instagram_url || IG_LINK,
          socialProof: {
            gofoodRating: parseNumber(gofood.rating, 4.8),
            gofoodVotes: gofood.votes ? `Rating di GoFood, dari ${gofood.votes}` : DEFAULT_STATE.socialProof.gofoodVotes,
            grabRating: parseNumber(grab.rating, 4.8),
            grabReviews: grab.reviews ? `Rating di Grab Dine Out, dari ${grab.reviews}` : DEFAULT_STATE.socialProof.grabReviews,
            igFollowers,
            igSuffix,
            igLabel: `Pengikut di Instagram ${igHandle}`,
          },
          menuSection: {
            title: site.menu_section?.title || DEFAULT_STATE.menuSection.title,
            description: site.menu_section?.description || DEFAULT_STATE.menuSection.description,
          },
          reviewsSection: {
            title: site.reviews_section?.title || DEFAULT_STATE.reviewsSection.title,
            subtitle: site.reviews_section?.subtitle || DEFAULT_STATE.reviewsSection.subtitle,
          },
          reservationSection: {
            title: site.reservation_section?.title || DEFAULT_STATE.reservationSection.title,
            description: site.reservation_section?.description || DEFAULT_STATE.reservationSection.description,
          },
          reviews: mapReviews(d.reviews),
          footerTagline: site.footer?.tagline || DEFAULT_STATE.footerTagline,
        }))
      })
      .catch(() => {})

    return () => ctrl.abort()
  }, [])

  return state
}
