# Implementation Plan: Feature Revisions V3

## Overview
Implementasi 4 pembaruan pada aplikasi TeamMatch Mobile:
1. Penggantian aksi Like menjadi Share (Bagikan) pada `ProjectCard` dan `ProjectDetailScreen`.
2. Pemindahan banner peringatan lomba mendekati deadline ke dalam Layar Notifikasi yang diakses dari tombol lonceng di header Beranda.
3. Penambahan tombol aksi cepat ke-3 di Beranda: "Undangan Bergabung" (sehingga menjadi 3 kotak: Buat Proyek, Proyek Saya, Undangan Bergabung).
4. Pembuatan Layar Notifikasi (`NotificationsScreen`) dengan 2 kategori terarah (Undangan Bergabung & Permintaan Bergabung) yang tidak memuat tombol terima/tolak, melainkan tombol pengarah langsung ("Lihat Undangan" dan "Lihat Permintaan Bergabung"), serta layar `InvitationsScreen` untuk pengelolaan undangan sebenarnya.

---

## Architecture Decisions
1. **Model & Repository Undangan:** Buat `ProjectInvitation` (`domain/models/project_invitation.dart`) dan `InvitationRepository` + `MockInvitationRepository` dengan seed data realistis.
2. **State Management via `InvitationProvider`:** Menangani daftar undangan, penghitungan notifikasi belum direspon, dan aksi respon undangan (terima/tolak).
3. **Share Implementation:** Menggunakan `Clipboard.setData` untuk menyalin tautan representatif proyek, dipadukan dengan `SnackBar` visual feedback instan.
4. **Clean Navigation Flow:** Notifikasi bertindak murni sebagai pusat informasi & penunjuk arah (routing hub), memisahkan tugas review keputusan (terima/tolak) ke layar pengelola masing-masing (`InvitationsScreen` dan `MyProjectsScreen`).

---

## Task Breakdown

### Phase 1: Domain & Data Layer (Undangan Bergabung)
- [ ] Task 1.1: Buat model `ProjectInvitation` (`id`, `projectId`, `inviterStudentId`, `invitedStudentId`, `roleOffered`, `message`, `status`, `createdAt`), serialisasi, dan unit test.
- [ ] Task 1.2: Buat kontrak `InvitationRepository` dan implementasi `MockInvitationRepository` dengan seed data.
- [ ] Task 1.3: Buat `InvitationProvider` dan daftarkan di `main.dart` / `app.dart`.

### Phase 2: Project Share Action (Like -> Share)
- [ ] Task 2.1: Perbarui `ProjectCard` untuk mengganti Like dengan tombol Share (salin ke clipboard + SnackBar).
- [ ] Task 2.2: Perbarui `ProjectDetailScreen` untuk mengganti Like dengan tombol Share di AppBar.

### Phase 3: Header Beranda & 3 Kotak Aksi Cepat
- [ ] Task 3.1: Tambahkan tombol lonceng notifikasi di header `main_shell.dart` dengan badge indikator.
- [ ] Task 3.2: Hapus `DeadlineCountdownBanner` dari beranda utama.
- [ ] Task 3.3: Perbarui bagian tombol aksi cepat beranda menjadi 3 kotak responsif: Buat Proyek, Proyek Saya, dan Undangan Bergabung.

### Phase 4: Layar Notifikasi & Pengelolaan Undangan
- [ ] Task 4.1: Buat `NotificationsScreen` dengan banner peringatan lomba di atas dan 2 tab/kategori notifikasi di bawah (Undangan Bergabung & Permintaan Bergabung) dengan tombol pengarah langsung tanpa aksi terima/tolak di kartu.
- [ ] Task 4.2: Buat `InvitationsScreen` untuk pengelolaan undangan sebenarnya (chat pengundang, terima, tolak).
- [ ] Task 4.3: Daftarkan rute `AppRoutes.notifications` dan `AppRoutes.invitations`.

### Phase 5: Verification & Quality Gate
- [ ] Task 5.1: Buat automated widget tests komprehensif di `test/features/feature_revisions_v3_test.dart`.
- [ ] Task 5.2: Jalankan `flutter analyze` (0 issues) dan `flutter test` (100% green).
