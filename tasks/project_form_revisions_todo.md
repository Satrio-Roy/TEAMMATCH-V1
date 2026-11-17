# Tasks: Revisi Form Buat Lowongan Proyek

## Phase 1: Domain Model Extension
- [x] Task 1: Update model `Project`
  - Description: Tambahkan `skillSlots` (`Map<String, int>?`) ke `Project`, update `copyWith`, `toJson()`, dan `fromJson()`.
  - Acceptance: `skillSlots` dapat menampung kuota orang per keahlian, serialisasi aman.
  - Verify: `flutter test test/features/projects/domain/project_test.dart`
  - Files: `lib/features/projects/domain/models/project.dart`, `test/features/projects/domain/project_test.dart`

## Phase 2: Form UI & Interaction Revisions
- [x] Task 2: Kuota anggota tim via input angka
  - Description: Ganti slider kuota anggota dengan `TextFormField` khusus angka (`digitsOnly`).
  - Acceptance: Hanya angka yang dapat diketik, validasi wajib integer $\ge 1$.
  - Files: `lib/features/projects/presentation/screens/project_form_screen.dart`

- [x] Task 3: Keahlian yang dibutuhkan sesuai mockup visual
  - Description: Desain kontainer keahlian dengan dropdown/autocomplete skill, input jumlah orang per skill, tombol `+`, dan list bergaris bawah.
  - Acceptance: Pengguna dapat memilih/mengetik skill, menentukan jumlah orang, menambah ke daftar, dan menghapus keahlian.
  - Files: `lib/features/projects/presentation/screens/project_form_screen.dart`

- [x] Task 4: Target program studi (TRPL, TRI, TRE, MI)
  - Description: Ubah pilihan program studi menjadi TRPL, TRI, TRE, MI.
  - Acceptance: FilterChip menampilkan 4 prodi tersebut dan dapat dipilih.
  - Files: `lib/features/projects/presentation/screens/project_form_screen.dart`

- [x] Task 5: Auto-balancing persentase bobot SAW responsif 100%
  - Description: Buat logika proportional redistribution saat slider digeser sehingga total selalu persis 100%.
  - Acceptance: Total selalu 100%, kriteria lain menyesuaikan otomatis saat salah satu dinaikkan/diturunkan.
  - Files: `lib/features/projects/presentation/screens/project_form_screen.dart`

## Phase 3: Testing & Quality Gate
- [x] Task 6: Widget & Integration Tests
  - Description: Verifikasi form baru dengan test suite khusus.
  - Acceptance: Seluruh interaksi kuota, keahlian, prodi, dan slider teruji hijau.
  - Verify: `flutter test test/features/projects/presentation/project_form_revisions_test.dart`
  - Files: `test/features/projects/presentation/project_form_revisions_test.dart`

- [x] Task 7: Quality Gate Verification
  - Description: Format, static analysis, dan full test run.
  - Acceptance: 0 issues, 100% test lulus.
  - Verify: `flutter test`, `flutter analyze`, `dart format --output=none --set-exit-if-changed .`
