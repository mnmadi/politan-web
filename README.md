# Politan Web — Portal Produk Unit Usaha Kampus (UAS WEB 3A IMK)

Repositori frontend statis untuk proyek **UAS WEB 3A IMK** (Politeknik Pertanian — modul katalog produk `products`).

## Identitas Proyek
- **Mahasiswa:** Muhammad Noor Madi — NIM: C030325083
- **Mata Kuliah / Kelas:** Interaksi Manusia dan Komputer (WEB 3A IMK)
- **Dosen Pengampu:** Arifin Noor Asyikin, S.T., M.T
- **Tanggal:** 29 Desember 2026

## Tautan Utama
- **Live Demo (Vercel):** https://politan-web.vercel.app
- **Repo Frontend Statis & Vercel:** https://github.com/mnmadi/politan-web
- **Repo Backend & Dokumentasi Arsip (Laravel):** https://github.com/mnmadi/Politan-Laravel
- **Video Demo YouTube (5–8 Menit):** [Link YouTube Unlisted / Public]

## Ringkasan Fitur & Pembagian Repositori
- **Versi Publik Statis (`politan-web`):** Menampilkan portal dan katalog produk unit usaha kampus (HTML, Tailwind CSS, JavaScript) yang dapat dibuka tanpa login untuk pratinjau katalog, pencarian, filter, dan modal detail produk.
- **Backend & CRUD Lokal (`Politan-Laravel`):** Mengakomodasi autentikasi admin serta operasi CRUD penuh pada tabel `products` (Laravel/MySQL/XAMPP) beserta arsip dokumentasi proyek.

## Struktur Folder Utama
- `index.html`, `katalog.html`, `app.js`, `styles.css`, `tailwind-config.js`
- `docs/` (`PRD.md`, `prompts-desain.md`, `catatan-revisi.md`)
- `prompts/` (berkas prompt desain, backend, integrasi, dan pengambilan data produk)
- `design/` (aset dan hasil desain Stitch)
- `screenshots/` (dokumentasi pengujian, Git, responsivitas, dan alur admin)
- `AGENTS.md` & `.gitignore`

## Catatan Transparansi & Keamanan
- **Status Deployment:** Versi daring di Vercel bersifat statis/publik tanpa login; pengujian CRUD basis data penuh dicatat sesuai lingkungan lokal.
- **Keamanan Repositori:** Berkas sensitif seperti `.env`, API key, kredensial, serta folder lokal `.vercel` dikecualikan melalui `.gitignore`.