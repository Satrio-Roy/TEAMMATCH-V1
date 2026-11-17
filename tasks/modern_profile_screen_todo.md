# Tasks: Redesain Modern Halaman Profil Mahasiswa

- [x] Task 1: Rancang & Implementasikan Hero Cover Header dan Avatar Overlapping
  - Acceptance: `ProfileScreen` memiliki cover banner dengan gradasi biru lembut, avatar menjorok ke bawah dengan border putih melingkar, badge status ketersediaan, identitas nama tebal, NIM, badge prodi, dan tombol "Edit Profil Saya" serta tombol ganti akun demo.
  - Verify: flutter test
  - Files: `team_match_mobile/lib/features/profile/presentation/screens/profile_screen.dart`

- [x] Task 2: Implementasikan Row / Grid Micro-Cards Statistik Mahasiswa
  - Acceptance: Statistik IPK, Proyek, Keahlian, dan Tersimpan tampil dalam kotak mikro berlatar lembut dengan sudut membulat dan tipografi tegas, menggantikan garis vertikal tipis lama.
  - Verify: flutter test
  - Files: `team_match_mobile/lib/features/profile/presentation/screens/profile_screen.dart`

- [x] Task 3: Implementasikan Segmented Tab Bar (Tentang Diri vs Portofolio & Simpanan)
  - Acceptance: Konten di bawah metrik dibagi menjadi 2 tab navigasi yang elegan. Tab 1 memuat Bio, Keahlian, dan Minat. Tab 2 memuat Portofolio & Sertifikat serta Proyek Tersimpan.
  - Verify: flutter test
  - Files: `team_match_mobile/lib/features/profile/presentation/screens/profile_screen.dart`

- [x] Task 4: Perbarui dan Tambahkan Widget Test Khusus Profil
  - Acceptance: Menjamin alur profil, edit profil, simpan proyek, serta pengujian responsive pada resolusi kecil (360x640) berjalan lancar tanpa overflow.
  - Verify: flutter test test/features/profile_flow_test.dart test/features/portfolio_and_recommendation_rev_test.dart
  - Files: `team_match_mobile/test/features/profile_flow_test.dart`, `team_match_mobile/test/features/portfolio_and_recommendation_rev_test.dart`

- [x] Task 5: Jalankan Verifikasi Kualitas Analyzer & Full Test Suite
  - Acceptance: `flutter analyze` 0 issue, `flutter test` lulus 100% hijau, `dart format` rapi.
  - Verify: flutter analyze && flutter test
  - Files: Semua berkas terkait

- [x] Task 6: Kompilasi Release APK dan Pasang ke HP via ADB
  - Acceptance: `TeamMatch-v1.0.apk` terpasang di HP fisik pengguna dan aplikasi diluncurkan.
  - Verify: adb install -r TeamMatch-v1.0.apk
  - Files: `TeamMatch-v1.0.apk`
