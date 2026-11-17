# Tasks: Rekomendasi Proyek Mahasiswa Berbasis SPK SAW & Kartu Proyek Modern

- [x] Task 1: Buat model `ProjectRecommendation`
  - Acceptance: Model memiliki project, score, criterionScores, normalizedScores, matchReason, matchedSkills, dan matchPercentage.
  - Verify: flutter test
  - Files: `team_match_mobile/lib/features/recommendations/domain/models/project_recommendation.dart`

- [x] Task 2: Implementasi method `rankProjectsForStudent` di `SawEngine`
  - Acceptance: Menghitung 5 kriteria SAW Benefit (Skill 0.35, Minat 0.25, Prodi 0.20, Kuota 0.10, Deadline 0.10), normalisasi matriks, kalkulasi preferensi, dan pengurutan deterministik.
  - Verify: flutter test test/recommendations/saw_engine_project_recommendation_test.dart
  - Files: `team_match_mobile/lib/features/recommendations/domain/services/saw_engine.dart`

- [x] Task 3: Buat Unit Test untuk `SawEngine.rankProjectsForStudent`
  - Acceptance: Test mencakup akurasi perhitungan matematis, bobot total 1.0, zero-division safety, tie breaking, dan pencocokan keahlian.
  - Verify: flutter test test/recommendations/saw_engine_project_recommendation_test.dart
  - Files: `team_match_mobile/test/recommendations/saw_engine_project_recommendation_test.dart`

- [x] Task 4: Desain Ulang `ProjectCard` menjadi Modern, Non-Flat, Tema Biru, dan Bebas Emoji
  - Acceptance: Kartu memiliki depth visual, border & shadow halus, badge persentase kecocokan SAW, matched skill chips dengan indikator centang, tombol pill detail bergradasi, dan 0 emoji.
  - Verify: flutter test test/features/projects/presentation/project_card_test.dart
  - Files: `team_match_mobile/lib/features/projects/presentation/widgets/project_card.dart`

- [x] Task 5: Integrasi Rekomendasi SAW di Halaman Beranda (`MainShell`)
  - Acceptance: Mengubah seksi "Lowongan Proyek Terbaru" menjadi "Rekomendasi Proyek Untukmu" dengan 3 proyek teratas terurut SAW dan fallback aman jika belum ada profil.
  - Verify: flutter test test/features/home_saw_recommendation_test.dart
  - Files: `team_match_mobile/lib/app/presentation/main_shell.dart`

- [x] Task 6: Verifikasi Kualitas Keseluruhan (Full Test, Analyzer, Formatter)
  - Acceptance: 100% test lulus (134/134 test hijau), 0 error/warning/lint pada flutter analyze, dart format bersih.
  - Verify: flutter test && flutter analyze && dart format --set-exit-if-changed lib test
  - Files: Seluruh berkas terkait

- [x] Task 7: Kompilasi APK Rilis dan Pemasangan ke HP Pengguna via ADB
  - Acceptance: APK rilis `TeamMatch-v1.0.apk` (51.5MB) berhasil dikompilasi tanpa error.
  - Verify: flutter build apk --release
  - Files: `TeamMatch-v1.0.apk`
