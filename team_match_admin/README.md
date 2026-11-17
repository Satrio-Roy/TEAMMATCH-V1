# Portal Web Admin TeamMatch (React + TypeScript)

Portal antarmuka web modern (*SaaS Dashboard Aesthetic*) untuk Dosen Koordinator PJBL, Admin Program Studi, dan Unit Kemahasiswaan dalam memantau, memoderasi, dan mengelola ekosistem pencarian tim mahasiswa pada aplikasi **TeamMatch**.

Dibangun dengan arsitektur **Vite + React 19 + TypeScript + Custom CSS Design Tokens** yang 100% seragam dan konsisten (*identical tokens*) dengan Web Mahasiswa (`team_match_web`).

---

## 🚀 Cara Menjalankan di Localhost

1. Buka terminal (PowerShell / Command Prompt).
2. Masuk ke folder `team_match_admin`:
   ```powershell
   cd team_match_admin
   ```
3. *(Opsional)* Jika baru pertama kali atau dependensi belum terpasang:
   ```powershell
   npm install
   ```
4. Jalankan server lokal:
   ```powershell
   npm run dev
   ```
5. Buka peramban di: **`http://localhost:5174`**
   *(Port `5174` disiapkan agar dapat berjalan berdampingan dengan `team_match_web` di port `5173`).*

---

## 🌟 Modul & Fitur Unggulan

### 1. 📊 Dashboard Ringkasan & KPI Terpadu
- **4 Metrik Utama:** Total Proyek PJBL, Jumlah Mahasiswa Terdaftar, Rasio Tim Terbentuk, dan Peringatan Mahasiswa Belum Punya Tim (*Unassigned Alert*).
- **Visualisasi Interaktif:**
  - Grafik batang/distribusi sebaran proyek per Program Studi (Teknik Informatika, Sistem Informasi, Teknik Komputer, DKV).
  - Grafik kebutuhan keahlian/posisi anggota yang paling banyak dicari mahasiswa (Flutter, IoT, UI/UX, AI, Backend).
- **Log Aktivitas Real-time:** Rekam jejak pembaruan status proyek dan pendaftaran tim.

### 2. 📁 Manajemen & Moderasi Proyek PJBL
- **Pratinjau Pamflet/Poster Ukuran Penuh:** Klik thumbnail poster untuk melihat pamflet promosi proyek dalam modal resolusi tinggi.
- **Validasi Status Proyek:** Tombol persetujuan (*Approve*) atau penolakan (*Reject*) untuk proyek baru yang diajukan mahasiswa.
- **Intervensi Koordinator:** Tombol pasangkan mahasiswa secara manual jika tim proyek stagnan atau kekurangan anggota menjelang batas waktu.

### 3. 👥 Basis Data Mahasiswa & Sinkronisasi SIAKAD
- Tabel data mahasiswa lengkap (NIM, Nama, Prodi, IPK, Portofolio & Keahlian, Status Tim).
- Filter instan berdasarkan program studi dan status tim.
- Tombol simulasi integrasi & sinkronisasi data akademik dari sistem SIAKAD kampus.

### 4. 🏆 Katalog Lomba & Prestasi Kemahasiswaan
- Etalase kompetisi (Gemastik, Hackathon Maritim, UX Challenge, AI Summit).
- Pemantauan jumlah delegasi tim mahasiswa yang mewakili kampus.
- Modal tambah kompetisi baru lengkap dengan tanggal deadline dan pamflet lomba.

### 5. ⚙️ Konfigurasi Algoritma SPK SAW (Simple Additive Weighting)
- **Slider Interaktif 6 Kriteria:** Atur bobot $W_j$ secara visual (Kecocokan Skill, Minat Kategori, Relevansi Prodi, Ketersediaan Waktu, Portofolio Proyek, dan IPK).
- **Validasi Total Bobot:** Indikator otomatis memastikan total persentase tepat bernilai $100\%$ ($1.00$).
- **Simulator Matriks Normalisasi & Perankingan Real-time:** Tampilkan tabel matematis perhitungan normalisasi ($r_{ij} = x_{ij}/\max(x_j)$) dan nilai preferensi ($V_i$) secara langsung saat slider digeser.

### 6. 📈 Laporan & Ekspor IKU Kampus
- Format laporan dinamis siap cetak yang memenuhi standar pelaporan Indikator Kinerja Utama (IKU 2, IKU 3, IKU 7) perguruan tinggi.
- **Unduh CSV / Excel:** Ekspor tabel rekapitulasi ke format spreadsheet dalam 1 klik.

---

## 🎨 Identitas Desain & Teknologi

- **Framework:** React 19.x + Vite 8.x
- **Bahasa:** TypeScript 5.8+ (Strict Type Contracts)
- **Styling:** Custom CSS Design Tokens (Cobalt Royal `#2563EB`, background `#F4F7FB`, surface `#FFFFFF`, micro-borders `#E2E8F0`, Stitch Aetheric Fluidity tokens).
- **Tipografi:** Google Font Inter.
- **Ikon:** `lucide-react`.
- **Data Persistence:** LocalStorage (`tm_admin_*_v2`).
