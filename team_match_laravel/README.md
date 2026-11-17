# TeamMatch - Portal Mahasiswa & Admin PJBL (Laravel + Livewire)

Aplikasi terpadu sistem tata kelola dan rekomendasi matching tim mahasiswa berbasis **Laravel 12 + Livewire v4 + Alpine.js** dengan desain visual **100% identik dan pixel-perfect** dengan prototipe React.

---

## 🚀 Cara Menjalankan di Localhost

Pastikan Anda berada di direktori `team_match_laravel`:

```bash
cd "d:\KULIAH\semester 5\TeamMatcchappsUpdate2 - Copy\team_match_laravel"

# 1. Jalankan Server Backend Laravel
php artisan serve
```

Aplikasi backend akan aktif di: **`http://127.0.0.1:8000`**

*(Opsional jika Anda mengubah styling atau file JS):*
```bash
npm run dev
# atau untuk build aset produksi
npm run build
```

---

## 🌐 Tautan Navigasi Portal

1. **Portal Web Mahasiswa:**
   - URL: **`http://localhost:8000/`**
   - Fitur: Beranda dengan Banner Informasi Lomba, Stadium Pills, Jelajah Lowongan Proyek, Rekomendasi Rekan Tim Terbimbing SPK SAW, Katalog Lomba, Proyek Saya, dan Profil Mahasiswa.

2. **Portal Web Admin (Tata Kelola Ekosistem):**
   - URL: **`http://localhost:8000/admin`**
   - Fitur: Dashboard Tata Kelola (Hero Banner, 4 KPI Cards, Proyek Butuh Intervensi, Mahasiswa Butuh Penempatan Tim, Urgent Competitions, Sebaran Prodi & Top Skills, Real-time Logs), Moderasi Proposal (ACC / Tolak / Take Down), Basis Data Mahasiswa & Sinkron SIAKAD, Katalog Lomba, Konfigurasi Pembobotan SPK SAW (6 Slider Interaktif), dan Laporan Capaian IKU (Cetak & Ekspor CSV).

---

## 🗄️ Basis Data & Seed Data

- Menggunakan **SQLite** (`database/database.sqlite`) yang sudah siap pakai tanpa konfigurasi tambahan.
- Untuk mereset dan mengulang seeder data realistis kapan saja:
  ```bash
  php artisan migrate:fresh --seed
  ```
- Akun default administrator:
  - Email: `admin@teammatch.ac.id`
  - Password: `password123`

---

## 🧪 Pengujian Unit & Fitur

Untuk menjalankan pengujian otomatis:
```bash
php artisan test
```
Seluruh pengujian (HTTP Response 200 untuk `/` dan `/admin`, serta determinisme algoritma SPK SAW) telah diverifikasi **100% Hijau (Green)**.
