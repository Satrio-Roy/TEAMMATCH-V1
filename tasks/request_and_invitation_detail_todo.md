# Tasks: Detail Permintaan & Undangan Bergabung, Navigasi Lomba Mendesak, dan Ikon Tanda Seru

- [x] Task 1: Navigasi Lomba Darurat di Halaman Beranda Langsung ke Rincian Kompetisi
  - Acceptance: Mengetuk spotlight lomba mendesak di Beranda membuka `CompetitionDetailScreen` lomba tersebut.
  - Verify: flutter test
  - Files: `team_match_mobile/lib/app/presentation/main_shell.dart`

- [x] Task 2: Ganti Logo Api Filter Mendesak Menjadi Tanda Seru di Pusat Informasi Lomba
  - Acceptance: Chip filter "Mendesak (< 7 Hari)" menggunakan icon tanda seru (`Icons.priority_high_rounded`).
  - Verify: flutter test test/features/competitions/presentation/competition_catalog_screen_test.dart
  - Files: `team_match_mobile/lib/features/competitions/presentation/screens/competition_catalog_screen.dart`

- [x] Task 3: Buat `JoinRequestDetailScreen` dan Perbarui `JoinRequestsScreen`
  - Acceptance: Kartu permintaan masuk di `JoinRequestsScreen` hanya menampilkan 1 tombol 'Lihat Detail'; klik membuka `JoinRequestDetailScreen` yang memuat detail proyek lengkap, chat pelamar, tolak dengan input teks alasan, dan terima.
  - Verify: flutter test
  - Files:
    - `team_match_mobile/lib/features/projects/presentation/screens/join_request_detail_screen.dart`
    - `team_match_mobile/lib/features/projects/presentation/screens/join_requests_screen.dart`

- [x] Task 4: Buat `InvitationDetailScreen` dan Perbarui `InvitationsScreen`
  - Acceptance: Kartu undangan masuk di `InvitationsScreen` hanya menampilkan 1 tombol 'Lihat Detail'; klik membuka `InvitationDetailScreen` yang memuat detail proyek lengkap, chat pengundang, tolak dengan input teks alasan, dan terima.
  - Verify: flutter test
  - Files:
    - `team_match_mobile/lib/features/projects/presentation/screens/invitation_detail_screen.dart`
    - `team_match_mobile/lib/features/projects/presentation/screens/invitations_screen.dart`

- [x] Task 5: Registrasi Rute di Router & App
  - Acceptance: Rute `AppRoutes.joinRequestDetail` dan `AppRoutes.invitationDetail` terdaftar dan dapat dipanggil dengan argumen yang sesuai.
  - Verify: flutter test
  - Files:
    - `team_match_mobile/lib/app/router.dart`
    - `team_match_mobile/lib/app/app.dart`

- [x] Task 6: Verifikasi Kualitas Pengujian & Analyzer
  - Acceptance: Semua automated test lulus hijau, analyzer 0 issue, dart format rapi.
  - Verify: flutter test && flutter analyze && dart format --set-exit-if-changed lib test
  - Files: `test/features/request_and_invitation_detail_test.dart`

- [x] Task 7: Bangun APK Rilis dan Pasang ke HP Pengguna via ADB
  - Acceptance: `TeamMatch-v1.0.apk` terpasang di HP dan aplikasi diluncurkan.
  - Verify: adb install & adb shell am start
  - Files: `TeamMatch-v1.0.apk`

