# SPEC-admin-web-dashboard: Portal Web Admin TeamMatch

## 1. Objective & Scope

Membangun antarmuka **Portal Web Admin TeamMatch** yang mandiri (*standalone*), modern (*SaaS Dashboard Aesthetic*), dan sangat simpel (tanpa kerumitan build tools, tanpa compile error, langsung bisa dibuka di browser). Portal ini diperuntukkan bagi Dosen Koordinator PJBL, Admin Program Studi, dan Unit Kemahasiswaan Kampus untuk:
1. **Memantau Ekosistem PJBL:** Melihat metrik KPI proyek aktif, tingkat keterisian kuota tim, dan peringatan mahasiswa tanpa tim (*unmatched students*).
2. **Moderasi & Validasi Proyek:** Meninjau judul proyek baru, memeriksa pamflet/poster promosi, menyetujui (*approve*) atau menolak (*reject*) proyek, dan intervensi tim yang stagnan.
3. **Manajemen Mahasiswa:** Melihat basis data mahasiswa (NIM, Prodi, IPK, keahlian, status kepemilikan tim), serta simulasi sinkronisasi data SIAKAD.
4. **Portal Katalog Lomba:** Mengelola kompetisi kemahasiswaan (Gemastik, Hackathon, UX Challenge), mengunggah pamflet lomba, dan melacak delegasi kampus.
5. **Konfigurasi Algoritma SPK SAW:** Mengatur bobot 6 kriteria utama ($W_j$) secara transparan serta simulasi kalkulasi matriks normalisasi & perankingan.
6. **Laporan & Ekspor Data:** Rekapitulasi peserta PJBL dan partisipasi kompetisi ke format CSV/Excel siap cetak untuk pelaporan Indikator Kinerja Utama (IKU) perguruan tinggi.

---

## 2. Technology Stack & Design Decisions

- **Framework / Runtime:** Pure HTML5 + Modern Vanilla JavaScript (ES6+ modular).
- **Styling & Layout:** Tailwind CSS (Modern SaaS palette, Inter font, micro-borders `border-slate-200`, rounded-xl cards, subtle soft-shadows, responsive sidebar-content layout).
- **Iconography:** Lucide Icons (clean, modern SVG icons).
- **Data Visualizations:** Chart.js 4.x (Grafik distribusi prodi, tren pembentukan tim, ketersediaan peran).
- **Build Step:** 0% build step required. File `index.html` dapat langsung dibuka via klik dua kali (*file://*) di Windows Explorer pada browser Chrome/Edge/Firefox, atau dijalankan dengan static local server.
- **Data Synchronization:** Data awal diselaraskan 100% dengan `mock_seed_data.dart` (Zidan, Siti, Budi, Dewi, Reza, Nabila, dan proyek PJBL berposter).

---

## 3. Directory & File Structure

```
team_match_admin/
├── index.html                   # Shell Dashboard terpadu dengan navigasi tab dinamis
├── assets/
│   ├── css/
│   │   └── admin-custom.css     # Animasi transisi, styling scrollbar, print stylesheet
│   ├── js/
│   │   ├── data-store.js        # Seed data sinkron dengan mock_seed_data.dart & local persistence
│   │   ├── chart-engine.js      # Konfigurasi Chart.js interaktif (distribusi prodi & tren)
│   │   └── admin-app.js         # Interaktivitas UI (tab switcher, modal popup, filter, toast)
│   └── img/
│       └── logo.png             # Logo resmi TeamMatch (3 orang kolaborasi latar putih)
└── README.md                    # Panduan pemakaian bagi dosen/admin
```

---

## 4. Capability Map & Modules

| Module ID | Nama Modul | Tanggung Jawab Utama |
|---|---|---|
| `admin-shell` | Master Dashboard Shell | Header bar dengan search global, profil admin, lonceng notifikasi, dan Sidebar navigasi interaktif. |
| `admin-kpi` | KPI & Realtime Analytics | 4 Kartu metrik utama, grafik distribusi prodi, grafik kebutuhan keahlian, dan alert tim mendekati deadline. |
| `admin-projects` | Moderasi & Monitoring Proyek | Tabel interaktif proyek PJBL, preview poster/pamflet dalam modal popup, verifikasi status, intervensi tim kurang anggota. |
| `admin-students` | Data & Status Mahasiswa | Tabel mahasiswa, filter prodi & status kepemilikan tim, modal detail mahasiswa & portofolio, import CSV SIAKAD. |
| `admin-competitions`| Katalog Lomba Kampus | Grid kartu kompetisi, modal tambah/edit lomba lengkap dengan form poster, tracking delegasi tim kampus. |
| `admin-saw` | Simulator & Konfigurasi SAW | Slider penyesuaian bobot 6 kriteria auto-normalize 100%, simulator perangkingan dengan tabel matriks keputusan. |
| `admin-reports` | Ekspor & Pelaporan IKU | Laporan ringkasan PJBL, filter tanggal/semester, ekspor data tabel langsung ke CSV / Print Preview. |

---

## 5. Verification & Acceptance Criteria

1. **Desain Visual:** Tampilan bersih (*clean modern SaaS*), tidak ada elemen bertumpuk, kontras warna tajam sesuai standar WCAG, typography Inter yang presisi.
2. **Interaktivitas:** Pindah tab navigasi berjalan instan tanpa reload, modal dialog dapat dibuka dan ditutup dengan tombol Escape atau klik backdrop.
3. **Data Integrity:** Poster proyek (`proj-2` dan `proj-3`) dapat dipratinjau dalam modal ukuran besar. Aksi "Approve Proyek", "Ubah Bobot SAW", atau "Intervensi" memperbarui data secara dinamis dan menampilkan toast notification.
4. **Offline / Standalone:** Berjalan normal tanpa internet (dengan fallback styling & SVG icon bawaan jika CDN tidak terjangkau).

