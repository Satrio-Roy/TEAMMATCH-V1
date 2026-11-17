# Plan: Revisi UI Mobile (4 Poin Pengguna)

## Langkah Kerja
1. **Task 1: Hapus Seksi "Proyek Saya" di Halaman Beranda (`main_shell.dart`)**
   - Menghapus rendering seksi "Proyek Saya" dari `_buildHomeTab`.
   - Memastikan tata letak Beranda tetap rapi dan langsung mengalir ke "Lowongan Proyek Terbaru".
   
2. **Task 2: Ubah Warna Semua Tombol Shortcut Menjadi Biru Senada (`main_shell.dart`)**
   - Mengubah 4 tombol pill di Beranda (Buat Proyek, Proyek Saya, Undangan Bergabung, Permintaan Bergabung) ke tema biru seragam (`Color(0xFFEFF6FF)` background, `Color(0xFFBFDBFE)` border, `Color(0xFF1D4ED8)` text & icon).

3. **Task 3: Perbaiki Seluruh Overflow Garis Melintang (`notifications_screen.dart` & Tab Lainnya)**
   - Menganalisis dan memperbaiki `notifications_screen.dart` dengan membungkus tab bar child menggunakan `FittedBox(fit: BoxFit.scaleDown)` dan merampingkan teks label agar bebas overflow 100%.
   - Mengaudit dan membungkus tab bar pada `invitations_screen.dart`, `join_requests_screen.dart`, dan `my_projects_screen.dart`.
   - Mengaudit elemen Row di Beranda agar tidak ada overflow saat layar sempit.

4. **Task 4: Ganti Dropdown Pilih Proyek dengan Kotak Judul Proyek Bergaya (`recommendations_screen.dart`)**
   - Menghapus `DropdownButtonFormField` dan label "Pilih Proyek PJBL untuk Rekomendasi:".
   - Menggantinya dengan kartu berlatar belakang (*styled container*) yang menampilkan kategori, badge, dan Judul Proyek secara elegan ("tidak polosan").

5. **Task 5: Perbarui dan Tambahkan Widget Tests**
   - Menguji tidak adanya seksi "Proyek Saya" di Beranda.
   - Menguji kotak judul proyek pada halaman rekomendasi.
   - Menguji halaman notifikasi bebas overflow.
   - Menjalankan `flutter test`, `flutter analyze`, `dart format`.

6. **Task 6: Kompilasi APK Release Baru**
   - Membangun `app-release.apk` dan memperbarui `TeamMatch-v1.0.apk` di root workspace.

