# Todo: Revisi Fitur Mobile (Profile, Gallery Upload, Jelajah)

- [x] 1. Update AndroidManifest.xml dengan izin akses gambar/galeri
- [x] 2. Buat widget & utilitas `AppSmartImage` di `lib/core/widgets/app_smart_image.dart`
- [x] 3. Ubah tombol "Edit Profil Saya" di `profile_screen.dart` menjadi warna biru (`AppButtonVariant.primary`)
- [x] 4. Hapus tombol "Proyek Saya" di AppBar `discovery_screen.dart`
- [x] 5. Implementasikan upload foto profil dari galeri di `edit_profile_screen.dart`
- [x] 6. Implementasikan upload foto portofolio & sertifikat dari galeri di `edit_profile_screen.dart`
- [x] 7. Sesuaikan tampilan sertifikat di `portfolio_card.dart` dan `profile_screen.dart` menggunakan `AppSmartImage`
- [x] 8. Buat dan jalankan automated tests di `test/features/mobile_revisions_v6_test.dart`
- [x] 9. Jalankan `dart format`, `flutter analyze`, dan full `flutter test` (122 tests passed, 0 issues)
- [x] 10. Build ulang release APK dan salin ke `TeamMatch-v1.0.apk` (selesai, 51.3MB)
