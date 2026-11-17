# Plan: Revisi Fitur Mobile (Profile, Gallery Upload, Jelajah)

## Langkah-langkah Terurut
1. **Infrastruktur Gambar & Android Permissions:**
   - Tambahkan permission `READ_MEDIA_IMAGES` dan `READ_EXTERNAL_STORAGE` di `team_match_mobile/android/app/src/main/AndroidManifest.xml`.
   - Buat komponen `AppSmartImage` dan utilitas `AppImageHelper` di `team_match_mobile/lib/core/widgets/app_smart_image.dart` untuk memuat gambar dari URL maupun path lokal galeri secara seragam.
2. **Revisi 1 - Tombol Edit Profil Jadi Biru:**
   - Di `team_match_mobile/lib/features/profile/presentation/screens/profile_screen.dart`, ubah variant tombol 'Edit Profil Saya' menjadi `AppButtonVariant.primary`.
3. **Revisi 3 - Hapus Tombol Proyek Saya di Jelajah:**
   - Di `team_match_mobile/lib/features/discovery/presentation/screens/discovery_screen.dart`, hapus tombol `IconButton(icon: Icon(Icons.folder_shared_outlined), tooltip: 'Proyek Saya')` dari AppBar actions.
4. **Revisi 2 - Upload Foto Profile dan Portofolio dari Galeri:**
   - Di `team_match_mobile/lib/features/profile/presentation/screens/edit_profile_screen.dart`:
     - Tambahkan fungsi pemilih galeri `_pickAvatarFromGallery()` menggunakan `ImagePicker().pickImage(source: ImageSource.gallery)`.
     - Tampilkan opsi utama "Pilih dari Galeri" di dialog/bottom sheet foto profil.
     - Pada modal penambahan sertifikat/portofolio, tambahkan pemilih galeri `_pickCertificateFromGallery()` lengkap dengan pratinjau gambar lokal, tombol ganti gambar galeri, dan preset foto sebagai alternatif.
   - Perbarui `portfolio_card.dart` dan `profile_screen.dart` agar menggunakan `AppSmartImage` untuk menampilkan sertifikat baik dari path galeri maupun URL.
5. **Pengujian & Verifikasi:**
   - Buat pengujian automated di `team_match_mobile/test/features/mobile_revisions_v6_test.dart`.
   - Jalankan `flutter test` untuk memverifikasi 118+ test lulus.
   - Jalankan `dart format` dan `flutter analyze` memastikan 0 issue.
6. **Kompilasi APK:**
   - Jalankan `flutter build apk` dan salin berkas `app-release.apk` ke `TeamMatch-v1.0.apk` di root workspace.

