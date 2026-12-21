# Birthday Edition

Kartu ulang tahun interaktif berbasis React dan Vite. Buka kado, lihat kalender, lalu geser kartu atau gunakan tombol untuk membaca pesan. Musik bisa dinyalakan dari bagian atas halaman.

## Menjalankan

Gunakan Node.js 22.12+ dan jalankan `npm ci` jika dependensi belum terpasang. Jalankan `npm run dev` dan buka URL yang ditampilkan Vite.

## Personalisasi

- `script.js`: ubah `name`, `birthday` (pertahankan `T00:00:00` untuk waktu lokal), dan `messages`.
- `style.css`: palet warna, tipografi, dan animasi.
- `src/App.jsx`: alur ucapan, pembuka, dan penutup.
- `main.jsx`: komponen ilustrasi, kado, kalender, dan musik. Vite memulai aplikasi dari `src/main.jsx`.

## Produksi

Jalankan `npm run lint`, `npm run build`, lalu `npm run preview` untuk memeriksa hasilnya. Unggah isi `dist/` ke hosting statis. `love.html` dan `index.html#pesan` menampilkan komponen React yang sama (`src/Love.jsx`). Ketuk hati untuk mengulang animasi. Gunakan tombol panah, keyboard, atau geser kartu untuk membaca pesan.
