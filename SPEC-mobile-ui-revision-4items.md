# Spesifikasi Teknis: Revisi UI Mobile (4 Poin Pengguna)

## 1. Ringkasan Kebutuhan
Berdasarkan 4 gambar dan masukan dari pengguna:
1. **Gambar 1 (Halaman Beranda):** Hapus seksi kartu "Proyek Saya" yang menampilkan daftar proyek inisiasi dan tombol "Lihat Rekomendasi Anggota" di Beranda. Halaman Beranda kembali bersih dan ringkas.
2. **Gambar 2 (Tombol Shortcut di Beranda):** Ubah semua tombol pill shortcut (Buat Proyek, Proyek Saya, Undangan Bergabung, Permintaan Bergabung) menjadi sewarna biru (*unified soft blue theme*) yang senada dan konsisten.
3. **Gambar 3 (Garis Melintang Overflow):** Menghilangkan seluruh "garis melintang" berwarna kuning/hitam dengan teks merah (`A RenderFlex overflowed by ... pixels on the right`). Garis ini merupakan indikator Flutter debug ketika widget melebihi lebar layar (khususnya tab bar di `notifications_screen.dart`, serta pencegahan pada `invitations_screen.dart`, `join_requests_screen.dart`, dan `my_projects_screen.dart`). Menggunakan `FittedBox(fit: BoxFit.scaleDown)` dan label adaptif agar tidak ada overflow sama sekali di ukuran layar mana pun.
4. **Gambar 4 (Halaman Rekomendasi):** Hapus dropdown "Pilih Proyek PJBL untuk Rekomendasi" dan ganti dengan kartu/kotak berdesain menarik dengan background (*styled card container*) yang menampilkan Judul Proyek terpilih beserta informasi/kategori proyek secara profesional sehingga tidak terlihat polosan.

---

## 2. Rincian Teknis per Komponen

### A. Beranda (`lib/app/presentation/main_shell.dart`)
- **Hapus Seksi "Proyek Saya":**
  - Hapus blok widget Row header `Proyek Saya` + `Kelola Semua` dan kartu proyek inisiasi (lines 620-851).
  - Shortcut pill `Proyek Saya` tetap ada sehingga pengguna tetap dapat membuka halaman Proyek Saya kapan saja.
- **Penyelarasan Warna Tombol Shortcut:**
  - Standardisasi seluruh 4 tombol pill ke palet biru yang serasi:
    - `textColor`: `Color(0xFF1D4ED8)` (Blue-700)
    - `bgColor`: `Color(0xFFEFF6FF)` (Blue-50)
    - `borderColor`: `Color(0xFFBFDBFE)` (Blue-200)
    - `iconBgColor`: `Color(0xFFDBEAFE)` (Blue-100)
- **Pencegahan Overflow:**
  - Bungkus judul dan badge di seksi 'Pusat Informasi Lomba' dengan `Flexible` dan `overflow: TextOverflow.ellipsis`.

### B. Pusat Notifikasi (`lib/app/presentation/notifications_screen.dart`)
- **Hilangkan Overflow TabBar (Gambar 3):**
  - Bungkus `Row` pada masing-masing tab dengan `FittedBox(fit: BoxFit.scaleDown, child: ...)`.
  - Gunakan label yang ringkas dan jelas: "Undangan" dan "Permintaan" (atau "Undangan Masuk" dan "Permintaan Masuk").
  - Pastikan badge notifikasi di dalam tab berukuran proporsional sehingga di resolusi layar kecil (misal 360px) tidak terjadi pixel overflow.

### C. Halaman Tab Lainnya (`invitations_screen.dart`, `join_requests_screen.dart`, `my_projects_screen.dart`)
- Lakukan audit dan perlindungan serupa dengan `FittedBox(fit: BoxFit.scaleDown, child: ...)` pada seluruh `Tab` di aplikasi agar bebas dari segala jenis overflow visual.

### D. Rekomendasi Anggota Tim (`lib/features/recommendations/presentation/screens/recommendations_screen.dart`)
- **Ganti Dropdown dengan Kotak Judul Proyek (Gambar 4):**
  - Hapus `DropdownButtonFormField` dan label "Pilih Proyek PJBL untuk Rekomendasi:".
  - Tampilkan kotak kartu berlatar belakang (*card container*) dengan:
    - Background gradien lembut atau `AppColors.surface` dengan border `Color(0xFFBFDBFE)` dan `subtleShadow`.
    - Ikon proyek (misal `Icons.folder_special_rounded` atau `Icons.layers_rounded`).
    - Kategori proyek dalam bentuk chip kecil.
    - Judul Proyek: teks tegas (`headingMedium`, font size 15-16, `FontWeight.w800`, `AppColors.textPrimary`).
    - Status slot anggota dan tenggat waktu (jika ada).
    - Label kecil: "Target Proyek PJBL".
  - Jika pengguna membuka halaman ini dengan `initialProject`, proyek tersebut otomatis menjadi fokus rekomendasi tanpa polosan.

---

## 3. Rencana Pengujian
- Unit & Widget Test:
  - Perbarui test suite di `portfolio_and_recommendation_rev_test.dart` untuk memastikan:
    1. Seksi "Proyek Saya" tidak lagi muncul di halaman Beranda.
    2. Tombol shortcut Beranda memiliki warna biru.
    3. Halaman Notifikasi tidak mengalami overflow pada layar sempit.
    4. Halaman Rekomendasi menampilkan kotak judul proyek tanpa dropdown.
  - Jalankan `flutter test` untuk memastikan 115+ test berjalan hijau (100% green).
  - Jalankan `flutter analyze` dan `dart format` (0 issue).
  - Build ulang APK release (`TeamMatch-v1.0.apk`).

