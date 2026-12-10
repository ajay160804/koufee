// Daftar slide untuk banner paling atas di halaman utama.
// Kamu bisa campur video (.mp4 / .webm) dan foto (.jpg / .png / .webp).
// Taruh file media kamu di folder `public/media/` lalu sesuaikan `src` di bawah ini.
// Untuk slide bertipe 'video', sediakan juga `poster` sebagai gambar cadangan saat memuat atau jika video gagal diputar.

export const bannerSlides = [
  {
    id: 'suasana',
    type: 'video',
    src: '/media/banner-suasana.mp4',
    poster: '/media/banner-suasana.jpg',
    tag: 'Purwakarta',
    title: 'Suasana hangat buat nongkrong sampai tengah malam',
    subtitle: 'Jl. Taman Pahlawan No.35, buka setiap hari 08.00–24.00 WIB',
  },
  {
    id: 'matcha',
    type: 'video',
    src: '/media/banner-matcha.mp4',
    poster: '/media/banner-matcha.jpg',
    tag: 'Minuman signature',
    title: 'Matcha dingin dan dirty latte racikan harian',
    subtitle: 'Segar diminum siang hari, pas juga buat teman kerja sampai malam',
  },
  {
    id: 'malam',
    type: 'image',
    src: '/media/banner-malam.jpg',
    alt: 'Tiramisu dan minuman cokelat di bar Koufee malam hari',
    tag: 'Dessert dan malam',
    title: 'Tutup hari dengan tiramisu dan cokelat dingin',
    subtitle: 'Datang sendiri, bareng teman, atau booking meja untuk rombongan',
  },
]
