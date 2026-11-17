# CONSTRAINTS: TeamMatch Mobile Quality Bar

Dokumen ini adalah kontrak kualitas baku untuk pengembangan aplikasi mobile TeamMatch. Setiap perubahan kode wajib mematuhi batasan ini.

---

## 1. Static Analysis & Compilation Bar

- **Flutter Analyze:** 0 errors, 0 warnings, 0 lints diabaikan (`// ignore:` atau `// ignore_for_file:` dilarang kecuali ada alasan framework tak terhindarkan yang terdokumentasi).
- **Format:** Wajib lolos `dart format --set-exit-if-changed .` tanpa diff.
- **Null Safety:** 100% sound null safety. Dilarang menggunakan force unwrapping (`!`) tanpa pengecekan pra-kondisi atau guard clause yang jelas.

---

## 2. Test Thresholds & Requirements

- **Test Suite:** Wajib lolos `flutter test` 100% hijau (*green*).
- **SAW Unit Test Coverage:**
  - Normalisasi Benefit & Cost.
  - Penjumlahan bobot total = 1.00.
  - Perankingan deterministik (skor tertinggi di atas).
  - Penanganan nilai nol, atribut kosong, dan kandidat identik.
  - Kasus batas: list kandidat kosong atau tanpa data.
- **Repository Unit Tests:** Pengujian seluruh operasi CRUD mock (Project, Profile, JoinRequest, Chat).
- **Widget Tests:** Pengujian navigasi tab, rendering list, validasi form, dan state (loading, error, empty).

---

## 3. Architecture & Dependency Rules

- **Feature-First Structure:** Setiap fitur mandiri dalam domain, data, presentation.
- **No Direct Global State Mutation:** Semua mutasi data melalui class Repository interface. UI berkomunikasi ke Repository via Provider (ChangeNotifier).
- **No Heavy / Forbidden Dependencies:**
  - Tidak ada Firebase, Amplify, atau SDK analitik pihak ketiga di Fase 1.
  - Tidak ada group chat atau fitur aspirasi.
  - Tidak ada network call ke backend palsu. Semua data mock berada di memory / repository mock.

---

## 4. UI/UX & Accessibility Standards

- **Design System:** Material 3 aktif (`useMaterial3: true`).
- **Color Palette (desain.md - Soft Blue Modern):**
  - Primary: `#4385F5`
  - Primary Dark: `#2F6FE4`
  - Primary Light: `#DCEAFF`
  - Primary Pale: `#EEF5FF`
  - Secondary: `#5FD58A`
  - Background: `#F4F7FC`
  - Surface: `#FFFFFF`
  - Text Primary: `#171D2A`
  - Text Secondary / Muted: `#778195`
  - Border: `#E7ECF4`
  - Error / Danger: `#EF6A72`
- **Touch Target:** Minimal 48x48 dp untuk semua tombol dan elemen interaktif.
- **Overflow Prevention:** Semua form wajib dibungkus dalam scroll view (`SingleChildScrollView` atau `ListView`) dengan padding yang tepat saat keyboard aktif.
- **Explicit States:** Setiap halaman/komponen berbasis data wajib memiliki 4 state jelas:
  1. *Loading State* (Progress indicator)
  2. *Empty State* (Ilustrasi/ikon + pesan deskriptif + call-to-action)
  3. *Error State* (Pesan kesalahan + tombol coba lagi)
  4. *Success State* (Konten terisi)

---

## 5. Student Web Frontend Quality Bar (`team_match_web/`)

- **Visual Fidelity & Synchronization:**
  - 100% sinkronisasi warna dengan Stitch Design System (`AppColors` Flutter): Primary Cobalt `#2563EB`, Background `#F4F7FB`, Surface `#FFFFFF`, Border `#E2E8F0`, Text `#0F172A`, dan Atmospheric Gradient.
  - Tipografi menggunakan font `Inter` konsisten dengan skala baku.
  - Bentuk kartu memiliki rounded corner 20px - 24px, border halus 1px, dan shadow lembut.
  - Tombol aksi utama menggunakan bentuk Stadium Pill (`border-radius: 9999px`).
- **Feature Parity:**
  - 100% fitur mobile tersedia lengkap di web mahasiswa (15 modul fitur tanpa pengecualian).
- **Code & Test Standards:**
  - PHP: PHP 8.2+ dengan sound type declarations, 0 unhandled exceptions.
  - Test Suite: 100% green tests via PHPUnit/Pest (`php artisan test`) untuk SAW Engine, validasi form, dan 15 rute mahasiswa.
  - Server Readiness: Siap dijalankan langsung dengan `php artisan serve`.


