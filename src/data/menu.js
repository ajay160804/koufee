// Bentuk data sama dengan yang nanti dikirim panel PHP: [{ kategori, nama, ket }]
export const kategori = [
  { id: 'minum', label: 'Kopi dan matcha' },
  { id: 'makan', label: 'Makanan' },
  { id: 'manis', label: 'Pastry dan dessert' },
]

export const menuFallback = [
  { kategori: 'minum', nama: 'Matcha latte', ket: 'Susu dan matcha' },
  { kategori: 'minum', nama: 'Es matcha', ket: 'Segar, dingin' },
  { kategori: 'minum', nama: 'Taro latte', ket: 'Manis lembut' },
  { kategori: 'minum', nama: 'Dirty latte', ket: 'Espresso di atas susu' },
  { kategori: 'makan', nama: 'Dimsum', ket: 'Jadi teman minuman' },
  { kategori: 'makan', nama: 'Nasi goreng', ket: 'Menu berat andalan' },
  { kategori: 'makan', nama: 'Spaghetti', ket: 'Menu berat andalan' },
  { kategori: 'makan', nama: 'Dimsum mentai', ket: 'Menu spesial' },
  { kategori: 'manis', nama: 'Tiramisu', ket: 'Dessert' },
  { kategori: 'manis', nama: 'Mont Blanc', ket: 'Dessert' },
  { kategori: 'manis', nama: 'Pastry', ket: 'Berganti sesuai hari' },
  { kategori: 'manis', nama: 'Cokelat', ket: 'Ulasan menyebut enak' },
]

export const ulasan = [
  { bintang: 5, teks: 'SOP, service, dan tanggung jawab oke banget, makasih ya.', ket: 'Ulasan Google' },
  { bintang: 5, teks: 'Cokelatnya enak. Saran: tahu cabe garamnya jangan terlalu pedas ya.', ket: 'Ulasan Google' },
  { bintang: 3, teks: 'Musiknya nggak pelan, ngobrol mesti teriak dikit.', ket: 'Ulasan Google, kami catat untuk perbaikan' },
]
