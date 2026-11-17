# Implementation Plan: Portal Web Admin TeamMatch

## 1. Overview
Membangun antarmuka Web Admin TeamMatch berbasis HTML5 + Tailwind CSS + Vanilla JS modern yang berfokus pada desain dashboard modern (*SaaS-grade*), kemudahan operasional dosen/koordinator PJBL, dan kemudahan deployment (cukup buka `index.html`).

---

## 2. Architecture & Tech Decisions
- **Standar UI/UX:** Pola modern dashboard (Sidebar navigasi, Topbar pencarian & profil, Main content canvas dinamis, Metric KPI cards dengan sparkline trend, Data tables berpaginasi/filter, Modal dialogs dengan backdrop blur).
- **Aset Logo:** Salin logo resmi TeamMatch latar putih ke `team_match_admin/assets/img/logo.png`.
- **Integrasi Data:** Modul `data-store.js` meniru objek-objek data dari `mock_seed_data.dart`:
  - 6 akun mahasiswa (Ahmad Fauzan, Siti Nurhaliza, Budi Santoso, Dewi Anggraini, Reza Pratama, Nabila Putri).
  - 4 proyek PJBL lengkap dengan pamflet poster Unsplash yang sama dengan aplikasi mobile.
  - Data kompetisi kemahasiswaan (Gemastik 2026, Hackathon Maritim, UX Challenge, AI Summit).
  - Parameter SAW (6 Kriteria default: Skill Match 30%, Interest 20%, Study Program 15%, Availability 15%, Experience 10%, GPA 10%).

---

## 3. Phased Execution Tasks
- **Phase 1: Shell & Assets Setup**
  - Buat folder `team_match_admin/` dan subfoldernya (`assets/css`, `assets/js`, `assets/img`).
  - Salin logo TeamMatch dari `media_1794456060607_80992923.png` ke `team_match_admin/assets/img/logo.png`.
  - Buat `admin-custom.css` (custom scrollbars, animations, backdrop blur helpers).
- **Phase 2: Data Store & SAW Calculation Engine**
  - Buat `data-store.js` dengan data mock, local storage persistence, dan helper methods (getProjects, updateStatus, getStudents, getCompetitions, calculateSAW).
- **Phase 3: Chart Engine Setup**
  - Buat `chart-engine.js` menggunakan Chart.js untuk render grafik distribusi prodi, tren pembentukan tim, dan bar chart ketersediaan skill.
- **Phase 4: Dashboard Shell & Views Implementation (`index.html` & `admin-app.js`)**
  - Topbar & Sidebar navigasi responsif dengan active state highlight.
  - View 1: Dashboard Overview (KPI Cards, Charts, Urgent Intervention Alert).
  - View 2: Moderasi & Monitoring Proyek PJBL (Tabel proyek, badge kuota, modal pratinjau pamflet/poster, tombol aksi verifikasi).
  - View 3: Data Mahasiswa & Status Tim (Filter prodi/status, modal detail profil, simulasi sinkronisasi SIAKAD).
  - View 4: Katalog Lomba & Prestasi (Grid kartu lomba, modal tambah lomba baru, status tim delegasi).
  - View 5: Konfigurasi Bobot SPK SAW (Slider dinamis auto-balance, simulasi tabel perangkingan).
  - View 6: Laporan & Ekspor IKU (Tabel rekapitulasi, tombol cetak PDF & ekspor CSV).
- **Phase 5: Interactivity, Toast & Modals**
  - Dialog modal pratinjau pamflet foto proyek ukuran besar dengan zoom.
  - Modal intervensi tim (pasangkan mahasiswa unassigned ke proyek yang kurang anggota).
  - Toast notification system yang elegan saat ada aksi (sukses verifikasi, bobot tersimpan, download CSV).
- **Phase 6: Verification & Testing**
  - Uji seluruh navigasi tab, modal buka/tutup, filter data, slider SAW, ekspor file.
  - Uji responsiveness di resolusi desktop (1920x1080, 1440x900, 1024x768).

