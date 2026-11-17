# Spesifikasi Teknis: Revisi Fitur Mobile (Profile, Gallery Upload, Jelajah)

## 1. Ringkasan Kebutuhan
Berdasarkan arahan pengguna:
1. **Tombol Edit Profil Jadi Biru:**
   - Pada halaman Profil Saya (`profile_screen.dart`), tombol "Edit Profil Saya" yang saat ini bertipe outline (putih dengan border) diubah menjadi tombol primer solid berwarna biru (`AppButtonVariant.primary` dengan warna `AppColors.primary` #2563EB dan teks putih).
2. **Upload Foto Profil dan Portofolio dari Galeri:**
   - Mengintegrasikan paket resmi `image_picker` untuk memilih foto langsung dari Galeri perangkat (atau kamera/preset URL sebagai opsi pendukung).
   - Pada Halaman Edit Profil (`edit_profile_screen.dart`):
     - Bagian Foto Profil: pengguna dapat mengetuk "Pilih dari Galeri" untuk memilih berkas foto dari galeri HP, selain opsi URL avatar.
     - Bagian Portofolio & Sertifikat: modal penambahan portofolio/sertifikat kini memiliki tombol utama "Pilih Foto Sertifikat dari Galeri" yang membuka galeri perangkat dan menampilkan pratinjau gambar yang dipilih.
   - Penanganan Gambar Fleksibel (`AppImageHelper` / `AppNetworkOrFileImage`):
     - Widget tampilan gambar ([`portfolio_card.dart`](file:///d:/KULIAH/semester%205/TeamMatcchappsUpdate2/team_match_mobile/lib/features/profile/presentation/widgets/portfolio_card.dart), [`profile_screen.dart`](file:///d:/KULIAH/semester%205/TeamMatcchappsUpdate2/team_match_mobile/lib/features/profile/presentation/screens/profile_screen.dart), [`edit_profile_screen.dart`](file:///d:/KULIAH/semester%205/TeamMatcchappsUpdate2/team_match_mobile/lib/features/profile/presentation/screens/edit_profile_screen.dart), [`main_shell.dart`](file:///d:/KULIAH/semester%205/TeamMatcchappsUpdate2/team_match_mobile/lib/app/presentation/main_shell.dart)) dapat memuat gambar baik dari URL daring (`http://` / `https://`) maupun dari path berkas lokal (`File(path)`) yang dipilih dari galeri pengguna.
3. **Tombol "Proyek Saya" di Halaman Jelajah Dihapus:**
   - Pada AppBar halaman Jelajah Proyek PJBL ([`discovery_screen.dart`](file:///d:/KULIAH/semester%205/TeamMatcchappsUpdate2/team_match_mobile/lib/features/discovery/presentation/screens/discovery_screen.dart)), tombol aksi `IconButton(Icons.folder_shared_outlined, tooltip: 'Proyek Saya')` dihapus agar halaman Jelajah lebih bersih dan navigasi ke Proyek Saya tetap terpusat di tombol shortcut Beranda dan profil.

---

## 2. Arsitektur & Desain Komponen

### A. Helper Utilitas Gambar (`app_image_helper.dart`)
- Menyediakan metode bantuan:
  - `ImageProvider getImageProvider(String? pathOrUrl, {String? fallbackAsset})`:
    - Mengembalikan `FileImage(File(pathOrUrl))` jika berupa path file lokal yang ada.
    - Mengembalikan `NetworkImage(pathOrUrl)` jika berawalan `http://` atau `https://`.
    - Menangani fallback dengan aman tanpa melempar exception crash.
  - Widget `AppSmartImage`:
    - Menampilkan `Image.file` atau `Image.network` dengan `fit`, `width`, `height`, `borderRadius`, dan widget fallback placeholder jika gambar gagal dimuat.

### B. Layar Profil (`profile_screen.dart`)
- Ubah tombol `AppButton` pada baris 355:
  - `variant: AppButtonVariant.primary` (Warna biru solid dengan teks putih).
- Gunakan `AppSmartImage` / `getImageProvider` untuk avatar profile dan daftar portofolio sertifikat.

### C. Layar Edit Profil (`edit_profile_screen.dart`)
- Tambahkan integrasi `ImagePicker().pickImage(source: ImageSource.gallery)`.
- Pada Avatar Sheet / Picker:
  - Tombol "Pilih dari Galeri HP" di bagian atas dengan ikon `Icons.photo_library_rounded`.
  - Pratinjau avatar langsung terupdate setelah pengguna memilih gambar.
- Pada Modal Tambah Portofolio & Sertifikat:
  - Tambahkan tombol "Pilih Foto dari Galeri" (`Icons.add_photo_alternate_rounded`).
  - Tampilkan pratinjau kotak gambar yang dipilih dari galeri dengan opsi ganti gambar.
  - Tetap sediakan sampel preset sertifikat sebagai fallback cepat jika pengguna tidak ingin membuka galeri saat mencoba aplikasi demo.

### D. Layar Jelajah (`discovery_screen.dart`)
- Hapus `IconButton` 'Proyek Saya' di AppBar actions.

---

## 3. Rencana Pengujian
1. Verifikasi unit & widget test:
   - Uji tombol edit profil memiliki warna primer/biru (`AppButtonVariant.primary`).
   - Uji tombol 'Proyek Saya' tidak lagi ada di AppBar `DiscoveryScreen`.
   - Uji `AppSmartImage` / `getImageProvider` merender path lokal dan URL secara benar.
   - Uji penambahan portofolio dengan path gambar galeri.
2. Jalankan `flutter analyze` & `dart format` (0 error / 0 warning).
3. Jalankan seluruh test suite (`flutter test`) memastikan 117+ test lulus 100%.
4. Kompilasi APK rilis baru dan salin ke `TeamMatch-v1.0.apk`.

