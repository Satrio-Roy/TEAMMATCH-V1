# SPEC: Portal Web Mahasiswa TeamMatch (Laravel Blade Monolith Murni)

## 1. Objective & Background
Dokumen ini mendefinisikan spesifikasi teknis dan fungsional untuk pembangunan antarmuka web mahasiswa (**Student Web Frontend**) pada ekosistem **TeamMatch** di folder `team_match_web/`.
Sesuai arahan dalam [`PANDUAN_ARSITEKTUR_MOBILE_WEB_DATABASE.md`](file:///d:/KULIAH/semester%205/TeamMatcchapps/PANDUAN_ARSITEKTUR_MOBILE_WEB_DATABASE.md) dan pilihan arsitektur yang disetujui (Opsi A: Laravel Blade Monolith):
1. **Pewarnaan & Desain Sinkron 100% dengan Mobile:** Mengadopsi palet warna, tipografi Inter, radius kartu rounded 20px, efek bayangan, dan atmospheric radiant gradient baku dari Stitch Design System (`AppColors` dan `AppTypography`).
2. **Fitur Identik Tanpa Ada yang Berbeda:** Menyediakan seluruh 15 fitur mahasiswa yang ada di Flutter mobile dengan pengalaman navigasi yang dioptimalkan untuk desktop dan responsive web (layar lebar hingga mobile viewport).
3. **Arsitektur Laravel Monolith Murni:** Berjalan di atas framework Laravel (PHP 8.2+), menggunakan Blade Templates (`resources/views/mahasiswa/`), Vanilla CSS murni (`public/css/style.css`), dan Vanilla JavaScript terstruktur untuk interaktivitas instan (seperti auto-balancing slider 100% SAW, realtime filter, modal popup, dan simulasi chat 1-on-1).

---

## 2. Capability Map (Peta Modul & Dependensi)

| Module ID | Tanggung Jawab / Fitur | Dependensi |
|---|---|---|
| `laravel-core` | Inisialisasi struktur projek Laravel di `team_match_web/`, routing `routes/web.php`, shared database migrations & seeders | — |
| `core-tokens` | Vanilla CSS tokens baku di `public/css/style.css` (`:root` variables memetakan 100% `AppColors` Flutter, tipografi Inter, atmospheric background, radius 20px, stadium buttons) | `laravel-core` |
| `data-seed` | Migrations & Seeder data terpusat (`MockSeedDataSeeder`) identik 100% dengan `mock_seed_data.dart` (6 profil mahasiswa, 4 proyek, 4 join requests, pesan demo, lomba) | `laravel-core` |
| `nav-shell` | Blade Master Layout (`layouts/app.blade.php`), Top Navbar desktop, Notification Bell dengan red badge, Responsive Navigation Dock, Demo Switcher dropdown | `core-tokens`, `data-seed` |
| `auth-module` | Onboarding banner, Login dengan quick demo account selector (Ahmad, Siti, Budi, Dewi, Reza, Nabila), Register form (NIM, Prodi TRPL/TRI/TRE/MI, Angkatan) | `nav-shell` |
| `home-module` | Greeting sapaan extra bold w800, announcement pill, hero card PJBL Hub + CTA Jelajah, portal kartu info lomba, 3 kotak aksi cepat (Buat Proyek, Proyek Saya, Undangan), feed proyek terbaru | `nav-shell` |
| `discovery-module` | Realtime search, filter chips kategori, modal drawer filter prodi/angkatan/status, kartu proyek dengan tombol Share (copy link) & Bookmark, layar detail proyek lengkap | `nav-shell` |
| `project-mgmt` | Form buat/edit lowongan (kuota `digitsOnly`, tabel keahlian bergaris pemisah dengan jumlah orang dan tombol hapus, chip prodi TRPL/TRI/TRE/MI, slider bobot SAW auto-balancing 100%), Layar Proyek Saya (proyek inisiasi & pengajuan masuk/keluar) | `nav-shell` |
| `recommendations-saw` | Dropdown pemilih proyek inisiasi, notice banner transparansi rumus SAW ($r_{ij} = x_{ij}/\max(x_j)$ benefit & preferensi $V_i$), ranking cards kandidat, modal dialog rincian perhitungan matematis SAW, layar profil lengkap kandidat | `nav-shell` |
| `chat-messaging` | Layar inbox percakapan, ruang chat 1-on-1 dengan bubble cobalt/slate, pintasan balasan cepat (quick reply chips), simulasi pesan interaktif | `nav-shell` |
| `competitions-module` | Katalog lomba, pencarian & filter urgensi/kategori, detail lomba dengan countdown timer, toggle pengingat H-7/H-3/H-1, tombol "Buat Tim Lomba Ini" (pre-fill form proyek) | `nav-shell` |
| `notifications-hub` | Banner deadline mendesak, tab segmented Undangan Masuk & Permintaan Masuk dengan tombol pengarah langsung ("Lihat Undangan", "Lihat Permintaan") tanpa tombol terima/tolak di kartu | `nav-shell` |
| `invitations-module` | Layar kelola undangan bergabung masuk, aksi Terima, Tolak, dan Chat Pengundang | `nav-shell` |
| `profile-module` | Header profil & ketersediaan, baris stats IPK/proyek, bio/skills/interests/portofolio, tab proyek tersimpan (bookmark), form edit profil, settings switcher akun demo | `nav-shell` |

---

## 3. Tech Stack & Commands

- **Backend / Web Framework:** PHP 8.2+ & Laravel 11 / 12
- **Templating Engine:** Laravel Blade Templates (`resources/views/`)
- **Styling:** Vanilla CSS murni (`public/css/style.css` & CSS variables terstruktur) tanpa TailwindCSS, memetakan langsung token warna `AppColors` Flutter
- **Client Logic:** Vanilla JavaScript modern (`public/js/`) tanpa framework berat luar
- **Database:** SQLite (default development lokal siap uji) & MySQL ready (`PANDUAN_ARSITEKTUR_...md`)
- **Testing:** PHPUnit / Pest (`php artisan test`) untuk feature testing & SAW unit testing

### Executable Commands:
```bash
# Menjalankan server lokal web Laravel
php artisan serve

# Menjalankan database migration dan seed demo awal
php artisan migrate:fresh --seed

# Menjalankan automated test suite
php artisan test

# Membersihkan dan mengoptimalkan cache view/route
php artisan optimize:clear
```

---

## 4. Project Structure (`team_match_web/`)

```text
team_match_web/
├── app/
│   ├── Http/Controllers/Web/
│   │   ├── HomeController.php               # Beranda: hero, 3 kotak aksi cepat, lowongan terbaru
│   │   ├── DiscoveryController.php          # Jelajah proyek, filter, dan search
│   │   ├── ProjectController.php            # CRUD proyek, detail, form (kuota, skills, bobot SAW)
│   │   ├── MyProjectsController.php         # Proyek inisiasi & lamaran masuk/keluar
│   │   ├── RecommendationController.php     # Perhitungan SPK SAW & ranking kandidat
│   │   ├── ChatController.php               # Inbox & chat room 1-on-1 dengan quick replies
│   │   ├── CompetitionController.php        # Katalog lomba, pengingat, dan buat tim lomba
│   │   ├── NotificationController.php       # Pusat notifikasi (deadline lomba, undangan, permintaan)
│   │   ├── InvitationController.php         # Kelola undangan bergabung masuk (terima/tolak/chat)
│   │   ├── ProfileController.php            # Profil mahasiswa, stats, bookmark, edit profil
│   │   └── SettingsController.php           # Demo account switcher, reset data
│   ├── Models/                              # User, StudentProfile, Project, Competition, JoinRequest, dll.
│   └── Services/
│       └── SawEngineService.php             # Algoritma SPK SAW (normalisasi benefit & preferensi V_i)
├── database/
│   ├── migrations/                          # Skema tabel users, profiles, projects, competitions, dll.
│   └── seeders/
│       ├── DatabaseSeeder.php
│       └── MockSeedDataSeeder.php           # Seed 6 mahasiswa & 4 proyek identik mobile
├── public/
│   ├── css/
│   │   └── style.css                        # CSS Tokens baku: :root variables, atmospheric background, reset
│   └── js/
│       ├── saw_engine.js                    # SAW Client-side interactive calculation
│       ├── project_form.js                  # Kuota, keahlian bergaris, slider auto-balancing 100%
│       ├── chat.js                          # Ruang chat 1-on-1 & quick replies
│       └── main.js                          # Global helpers, toast, search real-time, bookmarks
├── resources/
│   └── views/
│       ├── layouts/
│       │   └── app.blade.php                # Master layout (Navbar, Dock, Notifications, Font Inter)
│       └── mahasiswa/
│           ├── home.blade.php               # Beranda utama
│           ├── discovery.blade.php          # Jelajah proyek
│           ├── projects/
│           │   ├── show.blade.php           # Detail proyek & aksi lamar
│           │   ├── create.blade.php         # Form buat proyek baru
│           │   ├── edit.blade.php           # Form edit proyek
│           │   └── my_projects.blade.php    # Proyek saya & pelamar
│           ├── recommendations/
│           │   ├── index.blade.php          # Rekomendasi SAW
│           │   └── candidate.blade.php      # Detail profil kandidat
│           ├── chat/
│           │   ├── index.blade.php          # Inbox percakapan
│           │   └── room.blade.php           # Ruang percakapan 1-on-1
│           ├── competitions/
│           │   ├── index.blade.php          # Katalog lomba
│           │   ├── show.blade.php           # Detail lomba & countdown
│           │   └── reminders.blade.php      # Pengingat lomba aktif
│           ├── notifications/
│           │   └── index.blade.php          # Pusat notifikasi terarah
│           ├── invitations/
│           │   └── index.blade.php          # Undangan bergabung masuk
│           ├── profile/
│           │   ├── index.blade.php          # Profil & koleksi tersimpan
│           │   └── edit.blade.php           # Edit profil mahasiswa
│           └── settings/
│               └── index.blade.php          # Switcher akun demo & info
├── routes/
│   └── web.php                              # Rute lengkap web mahasiswa
└── tests/
    ├── Feature/
    │   ├── WebNavigationTest.php            # Uji kelengkapan 15 layar mahasiswa
    │   ├── ProjectManagementTest.php        # Uji CRUD proyek & validasi form
    │   └── SawCalculationTest.php           # Uji akurasi rumus matematis SAW
    └── Unit/
        └── SawEngineServiceTest.php         # Unit test normalisasi benefit & preferensi
```

---

## 5. Sinkronisasi Desain & Pewarnaan (Strict Synchronization)

Token CSS di `public/css/style.css` memetakan langsung nilai hex dari `app_colors.dart`:

```css
:root {
  /* Primary Palettes (Cobalt Royal Brand) */
  --color-primary: #2563EB;
  --color-primary-dark: #1D4ED8;
  --color-primary-light: #DBEAFE;
  --color-primary-pale: #EFF6FF;

  /* Secondary & Accents */
  --color-secondary: #22C55E;
  --color-secondary-light: #DCFCE7;
  --color-secondary-pale: #F0FDF4;
  --color-purple: #A855F7;
  --color-purple-light: #F3E8FF;
  --color-info: #0284C7;
  --color-info-light: #E0F2FE;
  --color-warning: #F59E0B;
  --color-warning-light: #FEF3C7;
  --color-error: #EF4444;
  --color-error-light: #FEE2E2;

  /* Backgrounds & Surfaces */
  --color-background: #F4F7FB;
  --color-surface: #FFFFFF;
  --color-surface-variant: #F1F5F9;

  /* Typography / Slate Colors */
  --color-text-primary: #0F172A;
  --color-text-secondary: #64748B;
  --color-text-muted: #94A3B8;

  /* Borders & Shadows */
  --color-border: #E2E8F0;
  --color-border-subtle: #F1F5F9;
  --shadow-card: 0 4px 20px -2px rgba(15, 23, 42, 0.04), 0 2px 6px -1px rgba(15, 23, 42, 0.02);
  --shadow-subtle: 0 2px 12px 0 rgba(15, 23, 42, 0.03);
  --shadow-dock: 0 8px 32px -4px rgba(15, 23, 42, 0.12);

  /* Atmospheric Gradient (Stitch Aetheric Fluidity) */
  --atmospheric-gradient: linear-gradient(135deg, #93C5FD 0%, #BAE6FD 18%, #E0F2FE 45%, #F4F7FB 85%);
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --radius-card: 20px;
  --radius-pill: 9999px;
}
```

---

## 6. Sinkronisasi Fitur 1:1 (Feature Parity Checklist)

| No | Fitur Mobile | Implementasi di Web Mahasiswa (Laravel Blade) | Status Paritas |
|---|---|---|:---:|
| 1 | **Autentikasi & Akun Demo** | 3-slide visual onboarding, Form Login dengan selector akun demo cepat (Ahmad, Siti, Budi, Dewi, Reza, Nabila), Form Register (NIM, Prodi TRPL/TRI/TRE/MI, Angkatan) | Identik |
| 2 | **Header Beranda & Notifikasi Bell** | Sapaan greeting extra bold w800, profil chip mahasiswa, lonceng notifikasi dengan red indicator dot jika ada pesan/undangan/deadline mendesak | Identik |
| 3 | **Announcement & Hero Banner** | Pill pengumuman undangan/permintaan menunggu, Hero card TeamMatch PJBL Hub + CTA Jelajah Proyek, Portal Card Info Lomba dengan badge mendesak | Identik |
| 4 | **3 Kotak Aksi Cepat** | Kotak Buat Proyek (Hijau), Kotak Proyek Saya (Biru Langit), Kotak Undangan Bergabung (Ungu dengan badge counter) | Identik |
| 5 | **Jelajah Proyek (Discovery)** | Realtime search, filter chips kategori (IoT, EdTech, AI, Healthcare, dll.), filter modal prodi/angkatan/status, kartu proyek dengan tombol Share (copy link) & Bookmark | Identik |
| 6 | **Detail Proyek & Pelamaran** | Rincian lengkap, poster banner, alokasi skill slots, bobot kriteria SAW, daftar anggota, tombol lamar (modal pesan motivasi & role) / kelola / batalkan | Identik |
| 7 | **Form Buat/Edit Proyek** | Input kuota angka (`digitsOnly`), daftar keahlian interaktif bergaris pemisah (nama di kiri, jumlah di kanan + tombol hapus), chip target prodi TRPL/TRI/TRE/MI, slider bobot SAW auto-balancing 100% | Identik |
| 8 | **Proyek Saya (My Projects)** | Tab 1: Proyek Inisiasi (edit, hapus, sisa slot). Tab 2: Pengajuan Bergabung (Permohonan Masuk dengan tombol Chat & Terima/Tolak; Pengajuan Saya dengan status & batalkan) | Identik |
| 9 | **Undangan Bergabung** | Daftar undangan masuk untuk user dengan tombol Terima, Tolak, dan Chat Pengundang | Identik |
| 10 | **SPK SAW Rekomendasi** | Dropdown pemilih proyek inisiasi, notice banner transparansi rumus SAW ($r_{ij}$ benefit & preferensi $V_i$), ranking cards, badge persentase kecocokan, dialog rincian perhitungan SAW, modal profil kandidat | Identik |
| 11 | **Chat Privat 1-on-1** | Inbox daftar percakapan dengan partner, ruang chat 1-on-1 dengan outgoing cobalt & incoming slate bubbles, quick reply chips, simulasi pesan otomatis | Identik |
| 12 | **Pusat Informasi Lomba** | Katalog lomba, filter urgensi deadline, kartu lomba hadiah & juknis, detail lomba dengan countdown timer & tombol "Buat Tim Lomba Ini" (pre-fill form proyek) | Identik |
| 13 | **Pusat Notifikasi** | Banner lomba segera ditutup (H-7/H-3), Segment Undangan (hanya tombol "Lihat Undangan"), Segment Permintaan (hanya tombol "Lihat Permintaan") | Identik |
| 14 | **Profil Mahasiswa & Simpan** | Header profil & status ketersediaan, baris statistik IPK & proyek, tab bio/skills/interests/portofolio, tab proyek tersimpan (bookmark), form edit profil | Identik |
| 15 | **Pengaturan & Demo Switcher** | Pengaturan profil, switcher akun demo instan, reset database demo ke seed awal, modal info arsitektur | Identik |

---

## 7. Testing Strategy

1. **Unit Tests (`tests/Unit/SawEngineServiceTest.php`):**
   - Normalisasi benefit $r_{ij} = x_{ij} / \max(x_j)$.
   - Perhitungan nilai preferensi $V_i = \sum w_j \cdot r_{ij}$.
   - Penjumlahan bobot tepat $1.00$ ($100\%$).
   - Perankingan deterministik kandidat dengan skor tertinggi di peringkat atas.
2. **Feature Tests (`tests/Feature/WebNavigationTest.php` & `ProjectManagementTest.php`):**
   - Respon status HTTP 200 OK untuk seluruh 15 rute mahasiswa.
   - Pengecekan rendering elemen kunci (Navbar, 3 kotak aksi cepat, formula SAW, tabel keahlian form).
   - Pengujian simpan/bookmark proyek dan submit lamaran bergabung.
   - Pengujian validasi form proyek (kuota angka, minimal 1 keahlian, bobot SAW 100%).

---

## 8. Boundaries

- **Always do:**
  - Pertahankan konsistensi visual 100% dengan mobile (`#2563EB`, background `#F4F7FB`, font `Inter`, border radius 20px, stadium buttons).
  - Pastikan seluruh 15 fitur utama mobile tersedia lengkap dan fungsional di web.
  - Sediakan seeder lengkap di `MockSeedDataSeeder.php` yang siap di-reset kapan saja.
  - Jalankan `php artisan test` dengan 100% hasil hijau.
- **Ask first:**
  - Menghapus skema tabel database bersama.
  - Memasang package pihak ketiga yang mengubah arsitektur inti.
- **Never do:**
  - Mengurangi atau menghilangkan fitur yang sudah ada di aplikasi mobile (seperti SPK SAW, kalkulator auto-balance, 3 kotak aksi cepat, pusat lomba, dll.).
  - Menggunakan CSS inline acak tanpa merujuk ke token CSS variables.

---

## 9. Success Criteria

- [ ] Folder projek `team_match_web/` dibuat sebagai aplikasi Laravel lengkap dan dapat dijalankan via `php artisan serve`.
- [ ] Tampilan web memukau dengan atmosfer radiant sky blue, kartu rounded 20px, bayangan halus, dan tipografi Inter.
- [ ] Semua 15 modul fitur mahasiswa tersedia lengkap tanpa ada perbedaan dengan aplikasi mobile.
- [ ] Formula SPK SAW berjalan secara transparan dan akurat dengan modal dialog rincian perhitungan matematis.
- [ ] Form pembuatan proyek mendukung input kuota angka, daftar keahlian bergaris, prodi TRPL/TRI/TRE/MI, dan slider bobot SAW auto-balancing 100%.
- [ ] Seluruh unit test dan feature test lolos hijau (`php artisan test`).
