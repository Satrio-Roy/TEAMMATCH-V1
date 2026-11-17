# Implementation Plan: Portal Web Mahasiswa TeamMatch (Laravel Blade Monolith)

## 1. Arsitektur & Prinsip Desain
- **Pewarnaan & Visual Konsisten**: Menggunakan CSS variables pada `public/css/style.css` yang memetakan 100% dari token Flutter `AppColors` (Primary Cobalt `#2563EB`, Background `#F4F7FB`, Surface `#FFFFFF`, Border `#E2E8F0`, Text Primary `#0F172A`, dan Atmospheric Radiant Gradient `linear-gradient(135deg, #93C5FD 0%, #BAE6FD 18%, #E0F2FE 45%, #F4F7FB 85%)`).
- **Bentuk (Shapes)**:
  - Cards: `border-radius: 20px`, border halus `1px solid #E2E8F0`, bayangan lembut `0 4px 20px -2px rgba(15, 23, 42, 0.04)`.
  - Buttons: Stadium pill shape (`border-radius: 9999px`) dengan tinggi konsisten 44-48px.
  - Inputs & Search: Pill shape (`border-radius: 9999px`), background putih bersih, border halus.
  - Badges/Chips: Pill shape dengan latar pastel kontras dan teks tebal teratur.
- **Tipografi**: Font modern `Inter` (Google Fonts) di seluruh halaman dengan hierarki tegas (Heading w800, body w500/w600).
- **Paritas Fitur**: Seluruh 15 modul fitur mobile mahasiswa tersedia lengkap di web tanpa ada perbedaan fungsional.

---

## 2. Vertical Slices & Rencana Eksekusi

### Slice 1: Foundation Projek, Database & CSS Tokens
- Inisialisasi struktur projek Laravel di `team_match_web/`.
- Migrasi database tabel bersama (`users`, `student_profiles`, `projects`, `join_requests`, `invitations`, `competitions`, `messages`).
- Seeder data `MockSeedDataSeeder.php` dengan data 1:1 identik dengan `mock_seed_data.dart` (6 mahasiswa, 4 proyek, dll.).
- Token CSS baku di `public/css/style.css` (variables, typography Inter, atmospheric background, cards, buttons).

### Slice 2: Layout Master, Navbar & Autentikasi
- Master layout `resources/views/layouts/app.blade.php`: Header desktop dengan profil mahasiswa, lonceng notifikasi (badge dot merah), switch akun demo, dan responsive dock.
- Alur autentikasi mahasiswa: Login dengan pemilih akun demo cepat (Ahmad, Siti, Budi, Dewi, Reza, Nabila), Register form prodi TRPL/TRI/TRE/MI, dan banner Onboarding.

### Slice 3: Beranda (Home) & Pusat Informasi Lomba
- Layar Beranda (`home.blade.php`): Greeting extra bold w800, announcement pill, hero card PJBL Hub, portal kartu info lomba, 3 kotak aksi cepat (Buat Proyek, Proyek Saya, Undangan Bergabung), dan feed lowongan proyek terbaru.
- Pusat Informasi Lomba (`competitions/index.blade.php` & `show.blade.php`): Pencarian, filter urgensi deadline, countdown timer, dan **tombol "Buat Tim Lomba Ini"**.
- Pengingat Lomba Saya (`competitions/reminders.blade.php`).

### Slice 4: Jelajah Proyek (Discovery) & Detail Proyek
- Layar Jelajah (`discovery.blade.php`): Search realtime, chip filter kategori horizontal, modal drawer filter prodi & angkatan, kartu proyek dengan tombol **Share** (salin link) dan **Bookmark** (simpan).
- Layar Detail Proyek (`projects/show.blade.php`): Banner poster, alokasi skill slots, bobot kriteria SAW, modal pendaftaran lamaran (input motivasi & role).

### Slice 5: Form Buat/Edit Proyek & Manajemen Proyek Saya
- Form Buat/Edit Proyek (`projects/create.blade.php` & `edit.blade.php`):
  * Input kuota angka `digitsOnly`.
  * Daftar keahlian bergaris pemisah (nama di kiri, jumlah di kanan + tombol hapus).
  * Target prodi multi-select (TRPL, TRI, TRE, MI).
  * Slider bobot kriteria SAW auto-balancing 100% responsif.
- Proyek Saya (`projects/my_projects.blade.php`): Tab Proyek Inisiasi dan Tab Pengajuan Bergabung (Permohonan Masuk & Pengajuan Saya).
- Undangan Bergabung (`invitations/index.blade.php`): Daftar undangan masuk dengan aksi Terima, Tolak, dan Chat Pengundang.

### Slice 6: SPK SAW Rekomendasi Rekan Tim
- Service backend `SawEngineService.php`: normalisasi benefit $r_{ij} = x_{ij}/\max(x_j)$ dan nilai preferensi $V_i = \sum w_j \cdot r_{ij}$.
- Layar Rekomendasi (`recommendations/index.blade.php`): Dropdown pemilih proyek inisiasi, notice banner transparansi rumus SAW, kartu ranking kecocokan kandidat, dan modal dialog rincian perhitungan matematis SAW.
- Layar Profil Lengkap Kandidat (`recommendations/candidate.blade.php`).

### Slice 7: Chat Privat 1-on-1 & Pusat Notifikasi
- Layar Inbox Percakapan (`chat/index.blade.php`).
- Ruang Chat 1-on-1 (`chat/room.blade.php`): Gelembung chat cobalt/slate, quick reply chips, simulasi pesan otomatis.
- Pusat Notifikasi (`notifications/index.blade.php`): Peringatan lomba segera ditutup (H-7/H-3), segmen Undangan Bergabung (hanya tombol "Lihat Undangan"), segmen Permintaan Bergabung (hanya tombol "Lihat Permintaan").

### Slice 8: Profil Mahasiswa & Pengaturan Demo
- Profil Mahasiswa (`profile/index.blade.php`): Header, status ketersediaan, statistik IPK & proyek, tab bio/skills/interests/portofolio, tab lowongan tersimpan.
- Form Edit Profil (`profile/edit.blade.php`): Avatar selector, bio, IPK, ketersediaan, tag manager.
- Pengaturan & Switcher Demo (`settings/index.blade.php`): Switch akun demo instan & reset data demo.

### Slice 9: Automated Testing & Verifikasi Akhir
- Unit test `tests/Unit/SawEngineServiceTest.php`: Normalisasi benefit & akurasi skor $V_i$.
- Feature test `tests/Feature/WebNavigationTest.php`: Respon status 200 OK untuk seluruh 15 rute mahasiswa.
- Verifikasi `php artisan test` 100% passed.
