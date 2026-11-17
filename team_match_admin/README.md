# Portal Web Admin TeamMatch

Portal antarmuka web modern (*SaaS Dashboard Aesthetic*) untuk Dosen Koordinator PJBL, Admin Program Studi, dan Unit Kemahasiswaan dalam memantau, memoderasi, dan mengelola ekosistem pencarian tim mahasiswa pada aplikasi **TeamMatch**.

---

## 🚀 Cara Menjalankan (Sangat Simpel — Tanpa Build/Install)

Anda **tidak memerlukan Node.js, npm, ataupun server khusus**. Cukup:

1. Buka folder `team_match_admin/` di File Explorer Windows.
2. **Klik dua kali berkas `index.html`**.
3. Portal Admin langsung terbuka di peramban Anda (Google Chrome, Microsoft Edge, atau Mozilla Firefox) dengan performa instan (0 detik loading).

> **Opsi Alternatif (Local Server):**
> Jika Anda menggunakan ekstensi *Live Server* di VS Code atau Python:
> ```bash
> python -m http.server 8080 --directory team_match_admin
> ```
> Lalu buka `http://localhost:8080` di browser.

---

## 🌟 Modul & Fitur Unggulan

### 1. 📊 Dashboard Ringkasan & KPI Terpadu
- **4 Metrik Utama:** Total Proyek PJBL, Jumlah Mahasiswa Terdaftar, Rasio Tim Terbentuk, dan Peringatan Mahasiswa Belum Punya Tim (*Unassigned Alert*).
- **Visualisasi Interaktif (Chart.js):**
  - Donut Chart sebaran proyek per Program Studi (Teknik Informatika, Sistem Informasi, Teknik Komputer, DKV & Elektronika).
  - Bar Chart kebutuhan keahlian/posisi anggota yang paling banyak dicari mahasiswa (IoT, Flutter, UI/UX, Backend, AI).
- **Log Aktivitas Real-time:** Rekam jejak pembaruan status proyek dan pendaftaran tim.

### 2. 📁 Manajemen & Moderasi Proyek PJBL
- **Pratinjau Pamflet/Poster Ukuran Penuh:** Klik thumbnail poster untuk melihat pamflet promosi proyek dalam modal resolusi tinggi (sinkron dengan pembaruan mobile).
- **Validasi Status Proyek:** Tombol persetujuan (*Approve*) atau penolakan (*Reject*) untuk proyek baru yang diajukan mahasiswa.
- **Intervensi Koordinator:** Tombol pasangkan mahasiswa secara manual jika tim proyek stagnan atau kekurangan anggota menjelang batas waktu.

### 3. 👥 Basis Data Mahasiswa & Sinkronisasi SIAKAD
- Tabel data mahasiswa lengkap (NIM, Nama, Prodi, IPK, Portofolio & Keahlian, Status Tim).
- Filter instan berdasarkan program studi.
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
- Format laporan dinamis siap cetak yang memenuhi standar pelaporan Indikator Kinerja Utama (IKU) perguruan tinggi.
- **Unduh CSV / Excel:** Ekspor tabel rekapitulasi ke format spreadsheet dalam 1 klik.
- **Cetak / PDF:** Mode print bersih (*clean print stylesheet*) otomatis menyembunyikan sidebar dan navigasi untuk hasil cetak laporan bertanda tangan resmi.

---

## 🎨 Identitas Desain & Teknologi

- **Styling:** Tailwind CSS (Modern SaaS palette, Royal Blue `#2563EB`, background lembut `#F8FAFC`, micro-borders).
- **Tipografi:** Plus Jakarta Sans & Inter.
- **Ikon:** Lucide Icons (SVG clean).
- **Data Persistence:** LocalStorage (perubahan data dan bobot tersimpan di browser Anda).

