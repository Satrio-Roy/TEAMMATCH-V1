# Blueprint & Rancangan Portal Web Admin — TeamMatch

Dokumen ini merupakan panduan arsitektur sistem, desain antarmuka (*UI/UX Layout*), dan spesifikasi fitur lengkap untuk **Portal Web Admin TeamMatch**. Portal ini dirancang khusus untuk mengelola ekosistem pencarian tim proyek PJBL (*Project-Based Learning*) dan kompetisi mahasiswa yang berjalan pada aplikasi mobile **TeamMatch**.

---

## 1. Peran & Tujuan Portal Web Admin

Jika aplikasi mobile berfokus pada **pengalaman mahasiswa (*end-user experience*)** (mencari tim, melamar proyek, rekomendasi SAW, dan chat), maka **Portal Web Admin** berfokus pada **tata kelola (*governance*), pemantauan (*monitoring*), validasi data (*data integrity*), dan pelaporan (*reporting*)** bagi pihak pengelola kampus (Admin Jurusan, Koordinator PJBL, dan Unit Kemahasiswaan).

```
┌────────────────────────────────────────────────────────────────────────┐
│                        SHARED DATABASE & API                           │
│       (Data Mahasiswa, Proyek PJBL, SAW Criteria, Katalog Lomba)       │
└───────────────────▲────────────────────────────────▲───────────────────┘
                    │                                │
                    │ REST API / WebSocket           │ REST API
                    │                                │
┌───────────────────┴──────────────┐   ┌─────────────┴───────────────────┐
│     TEAMMATCH MOBILE APP         │   │     TEAMMATCH WEB ADMIN         │
│         (Mahasiswa)              │   │   (Admin Jurusan / Koordinator) │
│ • Cari Rekan & Proyek PJBL       │   │ • Monitoring Progres Tim PJBL   │
│ • Rekomendasi Rekan (SAW Engine) │   │ • Validasi Mahasiswa & Import   │
│ • Chat 1-on-1 & Lamar Tim        │   │ • Konfigurasi Algoritma SPK SAW │
│ • Simpan Lomba & Buat Tim        │   │ • Broadcast Notifikasi & Rekap  │
└──────────────────────────────────┘   └─────────────────────────────────┘
```

---

## 2. Rancangan Tata Letak Antarmuka (Layout Wireframe)

Portal Admin dirancang dengan pola **Responsive Dashboard Layout** standar industri (*SaaS-style*):

```
┌───────────────────────────────────────────────────────────────────────────────────────────────┐
│ [Logo TeamMatch]  [Search Global...]           [Semester: Ganjil 2026/2027 ▼]  [🔔 (3)] [Admin ▼]│
├───────────────┬───────────────────────────────────────────────────────────────────────────────┤
│ SIDEBAR       │ HEADER: Dashboard Overview > Ringkasan Semester                               │
│ ───────────── │ ───────────────────────────────────────────────────────────────────────────── │
│ 📊 Dashboard  │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│               │ │ 1.250        │ │ 184          │ │ 142 (77%)    │ │ 42           │          │
│ 👥 Pengguna   │ │ Mahasiswa    │ │ Proyek PJBL  │ │ Tim Lengkap  │ │ Butuh Tim    │          │
│  ├ Mahasiswa  │ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘          │
│  ├ Dosen/PJBL │                                                                               │
│  └ Admin/Role │ ┌─────────────────────────────────────────┐ ┌───────────────────────────────┐│
│               │ │ Grafik: Distribusi Tim per Prodi        │ │ Proyek Mendekati Deadline     ││
│ 📁 Proyek     │ │  TRPL [████████████░░░░] 65 Tim         │ │ 1. Smart Farming IoT (H-2)    ││
│  ├ Moderasi   │ │  TRI  [████████░░░░░░░░] 42 Tim         │ │ 2. AR Edukasi Anak   (H-3)    ││
│  ├ Monitoring │ │  TRE  [██████░░░░░░░░░░] 25 Tim         │ │ [Intervensi / Bantu Pasangkan]││
│  └ Intervensi │ │  MI   [████░░░░░░░░░░░░] 10 Tim         │ │                               ││
│               │ └─────────────────────────────────────────┘ └───────────────────────────────┘│
│ 🏆 Lomba      │                                                                               │
│  ├ Katalog    │ ┌───────────────────────────────────────────────────────────────────────────┐ │
│  └ Prestasi   │ │ Tabel Master Proyek Terkini (Filter: Prodi, Status, Butuh Keahlian)       │ │
│               │ │ [Cari...] [Filter Prodi ▼] [Status ▼]                      [+ Tambah/Export]│ │
│ ⚙️ SPK SAW    │ │ ------------------------------------------------------------------------- │ │
│ 📢 Broadcast  │ │ Judul Proyek      | Inisiator  | Kuota | Status | Rekomendasi SAW | Aksi  │ │
│ 📑 Laporan    │ │ Sistem Kasir POS  | Zakfar     | 3/4   | Buka   | Siap Dihitung   | [⋯]   │ │
│ 🔒 Audit Log  │ └───────────────────────────────────────────────────────────────────────────┘ │
└───────────────┴───────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Peta Navigasi & Information Architecture (IA) Web Admin

```mermaid
graph TD
    Root["Web Admin TeamMatch"] --> Auth["Autentikasi (Login Admin 2FA)"]
    
    Auth --> Nav["Sidebar Navigasi Utama"]
    
    Nav --> M1["1. Dashboard & Analytics"]
    Nav --> M2["2. Manajemen Pengguna"]
    Nav --> M3["3. Manajemen Proyek PJBL"]
    Nav --> M4["4. Portal Lomba & Prestasi"]
    Nav --> M5["5. Konfigurasi Algoritma SAW"]
    Nav --> M6["6. Moderasi & Pengaduan"]
    Nav --> M7["7. Broadcast & Pengumuman"]
    Nav --> M8["8. Laporan & Ekspor IKU"]

    %% Modul 1
    M1 --> M1_1["Metrik Kartu KPI Realtime"]
    M1 --> M1_2["Grafik Distribusi per Prodi & Angkatan"]
    M1 --> M1_3["Widget Proyek Butuh Anggota Mendesak"]
    M1 --> M1_4["Statistik Tingkat Keterisian Kuota PJBL"]

    %% Modul 2
    M2 --> M2_1["Data Mahasiswa (NIM, Nama, IPK, Prodi, Status Tim)"]
    M2 --> M2_2["Import Batch Mahasiswa (CSV/Excel SIAKAD)"]
    M2 --> M2_3["Data Dosen Pembimbing PJBL"]
    M2 --> M2_4["Manajemen Role & Hak Akses Admin"]

    %% Modul 3
    M3 --> M3_1["Moderasi Proyek Baru (Approve/Reject)"]
    M3 --> M3_2["Monitoring Tim (Penuh, Kurang Anggota, Terbengkalai)"]
    M3 --> M3_3["Intervensi Tim (Pasangkan Mahasiswa Tertinggal)"]
    M3 --> M3_4["Arsip Proyek Lulus / Selesai"]

    %% Modul 4
    M4 --> M4_1["Katalog Lomba (CRUD, Upload Juknis & Poster)"]
    M4 --> M4_2["Deadline Manager & Reminder Automation"]
    M4 --> M4_3["Tracking Tim Delegasi Kampus"]
    M4 --> M4_4["Rekapitulasi Prestasi & Juara Lomba"]

    %% Modul 5
    M5 --> M5_1["Master Kriteria SAW (6 Kriteria & Benefit/Cost)"]
    M5 --> M5_2["Pengaturan Bobot Default & Batas Toleransi"]
    M5 --> M5_3["Simulator & Kalkulator Matriks SAW"]

    %% Modul 6
    M6 --> M6_1["Inbox Laporan Mahasiswa (Ghosting, Spam, Toksisitas)"]
    M6 --> M6_2["Tindakan Sanksi (Peringatan, Bekukan Akun)"]
    M6 --> M6_3["Audit Trail & Log Aktivitas Sistem"]

    %% Modul 7
    M7 --> M7_1["Kirim Push Notification Massal ke Mobile"]
    M7 --> M7_2["Pengumuman Banner Beranda Mobile"]

    %% Modul 8
    M8 --> M8_1["Cetak Rekap Tim PJBL ke PDF / Excel"]
    M8 --> M8_2["Laporan Partisipasi Kompetisi untuk IKU Kampus"]
```

---

## 4. Rincian Fitur Lengkap per Modul

### Modul 1: Dashboard & Analytics Terpusat
- **KPI Metrics:**
  - Total Mahasiswa Terdaftar vs Mahasiswa Aktif.
  - Total Proyek PJBL (Dibuka, Berjalan, Selesai).
  - Persentase Mahasiswa yang Sudah Memiliki Tim (Target Kampus: 100%).
  - Jumlah Mahasiswa Tanpa Tim (*Unmatched Students Alert*).
  - Total Partisipasi Lomba Bulan Ini.
- **Visualisasi Grafik:**
  - *Bar Chart:* Kebutuhan Role Keahlian Terbanyak (misal: UI/UX: 30%, Frontend: 45%, Hardware/IoT: 25%).
  - *Pie Chart:* Distribusi Tim per Program Studi (TRPL, TRI, TRE, MI).
  - *Line Chart:* Tren Pendaftaran dan Pembentukan Tim menjelang deadline KRS/PJBL.

---

### Modul 2: Manajemen Pengguna & Mahasiswa (User Management)
- **Tabel Master Mahasiswa:**
  - Filter berdasarkan: Prodi, Angkatan, Status Tim (*Sudah Ada Tim* / *Belum Ada Tim*), Range IPK.
  - Detail Mahasiswa: Riwayat proyek yang pernah diikuti, skill tag, tautan GitHub/Portofolio, status verifikasi.
- **Fitur Import CSV / Excel (SIAKAD Sync):**
  - Mengunggah data mahasiswa resmi dari kampus (NIM, Nama, Prodi, IPK, Angkatan) secara massal agar mahasiswa tidak perlu mengisi manual secara rawan manipulasi.
- **Role & Permission Management:**
  - Mengatur tingkatan akun (Super Admin, Admin Jurusan TRPL/TRI/TRE/MI, Dosen Pembimbing, Operator Lomba).

---

### Modul 3: Manajemen Proyek PJBL & Intervensi Tim
- **Moderasi & Validasi Proyek:**
  - Menyetujui (*Approve*) atau Menolak (*Reject* dengan alasan) proyek PJBL yang diinisiasi mahasiswa untuk mencegah proyek fiktif atau tidak pantas.
- **Monitoring Keterisian Tim:**
  - Memantau tim yang kuotanya belum terpenuhi padahal batas waktu pembentukan tim segera berakhir.
- **Fitur Intervensi Tim (Auto-Match / Manual Suggestion):**
  - Fitur unggulan bagi Koordinator PJBL: Memberikan rekomendasi atau memasangkan mahasiswa yang belum mendapatkan tim ke proyek yang masih kekurangan slot keahlian terkait.
- **Riwayat & Evaluasi Tim:**
  - Menandai proyek telah selesai dan memberikan catatan rekam jejak untuk portofolio mahasiswa.

---

### Modul 4: Manajemen Katalog Lomba & Prestasi Mahasiswa
- **Kelola Katalog Lomba (CRUD):**
  - Form Input: Judul Kompetisi, Penyelenggara, Kategori (UI/UX, Software, Data Science, KTI, IoT), Tenggat Waktu (*Deadline*), Biaya Pendaftaran, Total Hadiah.
  - Upload Poster Lomba & File Juknis (*Buku Panduan PDF*).
  - Tautan Resmi Pendaftaran Eksternal.
- **Tracking Delegasi Kampus:**
  - Melihat tim mana saja dari aplikasi TeamMatch yang dibentuk khusus untuk mengikuti lomba tertentu.
- **Pencatatan Juara & Prestasi:**
  - Input capaian (Juara 1, Juara 2, Finalis, Honorable Mention) untuk arsip IKU (Indikator Kinerja Utama) Jurusan/Kampus.

---

### Modul 5: Konfigurasi & Simulator Algoritma SAW
- **Master Parameter Kriteria:**
  - Konfigurasi 6 kriteria utama:
    1. $C_1$: Kesesuaian Program Studi (Benefit)
    2. $C_2$: Relevansi Keahlian / Skill (Benefit)
    3. $C_3$: Nilai Akademik / IPK (Benefit)
    4. $C_4$: Kesesuaian Angkatan / Semester (Benefit)
    5. $C_5$: Minat Bidang Proyek (Benefit)
    6. $C_6$: Pengalaman Portofolio (Benefit)
- **Bobot Default Sistem (*System Preset*):**
  - Admin dapat menentukan bobot baku jika inisiator proyek memilih mode "Otomatis Standar Kampus".
- **Simulator & Tester Matriks SAW:**
  - Halaman uji coba kalkulasi: Admin dapat memasukkan data 3-5 kandidat sampel dan melihat tabel normalisasi ($R_{ij}$) serta perankingan akhir ($V_i$) secara transparan untuk memverifikasi akurasi matematis algoritma.

---

### Modul 6: Moderasi, Pengaduan & Keamanan
- **Tiket Pengaduan (*Report Center*):**
  - Mahasiswa dapat melaporkan rekan tim yang *ghosting*, penipuan judul proyek, atau percakapan tidak sopan di fitur Chat.
  - Admin dapat melihat bukti screenshot/chat dan mengambil tindakan:
    - Kirim Teguran Resmi.
    - Pembekuan Akun Sementara (*Suspension*).
    - Hapus Proyek Bermasalah.
- **Audit Trail & Log Keamanan:**
  - Rekam jejak seluruh aksi admin: Siapa yang menghapus proyek, mengedit bobot SAW, mengunduh data, atau mengubah status mahasiswa.

---

### Modul 7: Broadcast Notifikasi & Pengumuman
- **Kirim Notifikasi Push ke Mobile:**
  - Broadcast berdasarkan filter target:
    - *Semua Mahasiswa* (misal: "Pembentukan Tim PJBL Ditutup Tanggal 30 Oktober").
    - *Mahasiswa Belum Punya Tim* (misal: "Segera lamar lowongan proyek yang masih buka!").
    - *Prodi Tertentu* (misal: Pengumuman khusus mahasiswa TRPL).
- **Banner Pengumuman Beranda:**
  - Pasang banner hero promosi kompetisi atau sosialisasi PJBL di aplikasi mobile.

---

### Modul 8: Laporan & Ekspor Data (Reporting Hub)
- **Format Ekspor:** Excel (`.xlsx`), CSV, dan Dokumen Resmi Cetak PDF bertanda tangan/kop kampus.
- **Jenis Laporan:**
  1. *Laporan Distribusi Tim PJBL Semester Aktif* (Nama Tim, Anggota, Dosen Pembimbing, Judul Proyek).
  2. *Laporan Mahasiswa Belum Terakomodir* (Daftar mahasiswa tanpa tim untuk evaluasi rapat jurusan).
  3. *Laporan Partisipasi dan Prestasi Lomba Mahasiswa*.

---

## 5. Matriks Hak Akses (Role-Based Access Control / RBAC)

| Modul / Fitur | Super Admin (IT/Puskom) | Admin Jurusan / Koordinator PJBL | Dosen Pembimbing | Operator Lomba |
| :--- | :---: | :---: | :---: | :---: |
| **Dashboard Metrik** | Full Akses | Sesuai Jurusan | Ringkasan Tim Bimbingan | Ringkasan Lomba |
| **Import Mahasiswa (SIAKAD)** | ✅ | ✅ | ❌ | ❌ |
| **Validasi & Intervensi Proyek** | ✅ | ✅ | Pantau & Beri Saran | ❌ |
| **Kelola Katalog Lomba** | ✅ | ✅ | ❌ | ✅ |
| **Konfigurasi Bobot SAW** | ✅ | ✅ | ❌ | ❌ |
| **Sanksi / Blokir Mahasiswa** | ✅ | Rekomendasi Sanksi | ❌ | ❌ |
| **Kirim Broadcast Push Notif** | ✅ | Sesuai Jurusan | ❌ | Terkait Lomba |
| **Ekspor Data & Cetak Laporan** | ✅ | ✅ | Rekap Bimbingan | Rekap Lomba |

---

## 6. Rekomendasi Tech Stack untuk Web Admin

1. **Frontend Web:**
   - **Pilihan Utama:** **Next.js (React) + Tailwind CSS + Shadcn/ui** (Sangat cepat dibangun, komponen dashboard modern, responsive, dan kaya library tabel/chart).
   - **Alternatif (Satu Bahasa dengan Mobile):** **Flutter Web** (Dapat berbagi model data, entity, dan logic DTO yang sudah ada di folder `lib/core` aplikasi mobile).
2. **Komponen Visualisasi Chart:**
   - `Recharts` atau `Chart.js` untuk grafik garis, batang, dan persentase keterisian tim.
3. **Database & API Terintegrasi:**
   - Menggunakan REST API endpoint atau Supabase/Firebase yang sama dengan aplikasi mobile sehingga setiap perubahan di Web Admin (seperti update lomba atau broadcast) langsung terefleksi secara *real-time* di aplikasi mahasiswa.
