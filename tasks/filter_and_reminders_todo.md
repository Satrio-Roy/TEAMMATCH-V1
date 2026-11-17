# Tasks: Penyatuan Pengingat Lomba, Standarisasi Ikon Filter (Tune), dan Relokasi Filter ke Bawah

- [x] Task 1: Satukan Pengingat Lomba ke dalam `NotificationsScreen`
  - Acceptance: Tab 3 `Pengingat Lomba` muncul dengan badge count dan daftar pengingat deadline aktif; TabBar bebas overflow pada layar 360px.
  - Verify: flutter test
  - Files: `team_match_mobile/lib/app/presentation/notifications_screen.dart`

- [x] Task 2: Perbarui `CompetitionCatalogScreen` (Relokasi Filter ke Bawah Gambar 2, Ikon Tune, Hapus Tombol Pengingat dari AppBar)
  - Acceptance: AppBar bersih tanpa action buttons; tombol `Filter & Urutkan` berada di bawah chips dengan ikon `Icons.tune_rounded` dan membuka modal filter & sort modern.
  - Verify: flutter test test/features/competitions/presentation/competition_catalog_screen_test.dart
  - Files: `team_match_mobile/lib/features/competitions/presentation/screens/competition_catalog_screen.dart`

- [x] Task 3: Perbarui `DiscoveryScreen` (Relokasi Filter ke Bawah Kategori Chips, Ikon Tune)
  - Acceptance: Filter button berpindah ke bawah kategori chips dengan ikon `Icons.tune_rounded` dan tooltip 'Filter Lanjutan'.
  - Verify: flutter test test/features/mobile_revisions_v6_test.dart
  - Files: `team_match_mobile/lib/features/discovery/presentation/screens/discovery_screen.dart`

- [x] Task 4: Verifikasi Kualitas (Full Test, Analyzer, Formatter)
  - Acceptance: 100% test lulus hijau (139/139 passed), 0 issue pada flutter analyze, dart format bersih.
  - Verify: flutter test && flutter analyze && dart format --set-exit-if-changed lib test
  - Files: Seluruh berkas terkait

- [x] Task 5: Kompilasi APK Rilis dan Pemasangan ke HP Pengguna via ADB
  - Acceptance: APK terbaru terpasang dan aplikasi berjalan lancar di HP.
  - Verify: adb install & adb shell am start
  - Files: `TeamMatch-v1.0.apk`
