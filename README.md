# Koufee landing page (React + Vite)

    npm install
    npm run dev      # buka http://localhost:5173
    npm run build    # hasil ada di folder dist/

## Data
- Info cafe (nomor, alamat, link): `src/config.js`
- Menu dan ulasan bawaan: `src/data/menu.js`

## Sambung ke panel PHP
Halaman memanggil `GET /api/menu.php` dan mengharapkan JSON:

    [{ "kategori": "minum", "nama": "Matcha latte", "ket": "Susu dan matcha" }]

`kategori` harus `minum`, `makan`, atau `manis`. Kalau endpoint gagal, halaman tetap
menampilkan data bawaan. Saat dev, `/api` diteruskan ke `http://localhost:8000`
(jalankan `php -S localhost:8000` di folder panel). Atur di `vite.config.js`.
