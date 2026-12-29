# Product Requirements Document (PRD)

- **Proyek:** Portal-Politan
- **Mata Kuliah:** Interaksi Manusia dan Komputer / IMK (UAS)
- **Penyusun:** [Muhammad Noor Madi] — NIM [C030325083]
- **Tanggal:** 28 Desember 2026
- **Stack Rencana:** Laravel 13, Blade, Tailwind CSS, Alpine.js, MySQL (lokal via XAMPP) / PostgreSQL (online)

## 1. Tujuan
Menyediakan portal informasi kampus Politeknik Pertanian yang menampilkan profil institusi serta katalog dan pengelolaan produk unit usaha kampus melalui tabel `products`.

## 2. Pengguna & Hak Akses
- **Pengunjung Publik:** Mengakses halaman utama, informasi kampus, dan katalog produk tanpa login.
- **Admin:** Login dan mengelola data `products` (Create, Read, Update, Delete) serta konten pengumuman/berita.

## 3. Fitur Utama
- **Halaman Publik:** Hero, sambutan pimpinan, berita & pengumuman, visi-misi, program studi, fasilitas, katalog `products`, detail produk, dan footer.
- **Panel Admin (`products`):** Daftar produk, tambah produk, edit produk, hapus produk, serta pencarian/filter sederhana.

## 4. Skema Tabel `products`
- `id` (primary key)
- `name` (nama produk unit usaha)
- `category` (kategori produk)
- `price` (harga)
- `stock` (stok)
- `description` (deskripsi singkat)
- `image_path` (path/nama file gambar)
- `timestamps`

## 5. Kriteria Selesai & Catatan Teknis
- Tata letak responsif pada lebar **360 px** (mobile) dan **1366 px** (desktop).
- Tidak ada `.env`, API key, token, atau kredensial yang masuk ke GitHub (dijaga dengan `.gitignore`).
- Kendala perangkat (Intel Celeron N4020, sisa RAM 1 GB, ruang `C:` 9 GB, ruang `D:` 50 GB) didokumentasikan secara jujur pada laporan bila memengaruhi eksekusi lokal penuh.