# Tasks: Feature Revisions V3

## Phase 1: Domain & Data Layer
- [x] Task 1.1: Model `ProjectInvitation`
  - Description: Buat model `ProjectInvitation`, enum `InvitationStatus`, serialisasi `toJson`/`fromJson`, dan `copyWith`.
  - Acceptance: Serialisasi aman dan field lengkap.
  - Verify: Unit test serialisasi model.
  - Files: `lib/features/projects/domain/models/project_invitation.dart`, `test/core/models_test.dart`
- [x] Task 1.2: Repository `InvitationRepository` & `MockInvitationRepository`
  - Description: Buat interface dan implementasi mock untuk fetch & respond undangan bergabung dengan seed data realistis.
  - Acceptance: Mahasiswa menerima daftar undangan bergabung dan dapat mengupdate statusnya.
  - Verify: Unit test mock repository.
  - Files: `lib/features/projects/domain/repositories/invitation_repository.dart`, `lib/features/projects/data/repositories/mock_invitation_repository.dart`, `test/repositories/mock_repositories_test.dart`
- [x] Task 1.3: State Management `InvitationProvider`
  - Description: Buat `InvitationProvider` untuk mengelola state undangan masuk dan hitungan notifikasi.
  - Acceptance: State reaktif dan terhubung di `app.dart`.
  - Verify: Provider test.
  - Files: `lib/features/projects/presentation/providers/invitation_provider.dart`, `lib/app/app.dart`

## Phase 2: Project Share Action
- [x] Task 2.1: Ganti Like jadi Share di `ProjectCard`
  - Description: Hapus tombol like dan counter suka, ganti dengan tombol Share (salin ke clipboard + SnackBar).
  - Acceptance: Tombol share aktif dengan touch target >= 48dp, bookmark tetap berfungsi.
  - Verify: Widget test `ProjectCard`.
  - Files: `lib/features/projects/presentation/widgets/project_card.dart`
- [x] Task 2.2: Ganti Like jadi Share di `ProjectDetailScreen`
  - Description: Hapus badge suka, tambahkan tombol Share di AppBar.
  - Acceptance: Tautan tersalin dan SnackBar muncul saat ditekan.
  - Verify: Widget test `ProjectDetailScreen`.
  - Files: `lib/features/projects/presentation/screens/project_detail_screen.dart`

## Phase 3: Header Beranda & 3 Kotak Aksi Cepat
- [x] Task 3.1: Tombol Lonceng Notifikasi di Header Beranda
  - Description: Tambahkan `IconButton` notifikasi dengan badge indikator di sebelah avatar profil.
  - Acceptance: Mengetuk lonceng membuka `AppRoutes.notifications`.
  - Verify: Widget test `MainShell`.
  - Files: `lib/app/presentation/main_shell.dart`
- [x] Task 3.2: Pemindahan Banner Lomba dari Beranda
  - Description: Hapus `DeadlineCountdownBanner` dari beranda utama.
  - Acceptance: Beranda tidak lagi menampilkan banner hitung mundur langsung.
  - Verify: Widget test `MainShell`.
  - Files: `lib/app/presentation/main_shell.dart`
- [x] Task 3.3: 3 Kotak Aksi Cepat di Beranda
  - Description: Buat 3 kotak aksi: Buat Proyek, Proyek Saya, dan Undangan Bergabung.
  - Acceptance: Ketiga kotak tampil rapi dan mengarahkan ke rute masing-masing.
  - Verify: Widget test `MainShell`.
  - Files: `lib/app/presentation/main_shell.dart`

## Phase 4: Layar Notifikasi & Pengelolaan Undangan
- [x] Task 4.1: Layar Notifikasi Terarah (`NotificationsScreen`)
  - Description: Buat layar notifikasi dengan peringatan lomba di atas dan 2 tab/kategori: Undangan Bergabung dan Permintaan Bergabung.
  - Acceptance: Kartu notifikasi tidak memuat tombol terima/tolak, melainkan tombol "Lihat Undangan" dan "Lihat Permintaan Bergabung".
  - Verify: Widget test `NotificationsScreen`.
  - Files: `lib/app/presentation/notifications_screen.dart`
- [x] Task 4.2: Layar Pengelolaan Undangan (`InvitationsScreen`)
  - Description: Buat layar daftar undangan dengan rincian tawaran role, chat pengundang, terima, dan tolak.
  - Acceptance: Pengguna dapat meninjau dan merespon undangan di layar ini.
  - Verify: Widget test `InvitationsScreen`.
  - Files: `lib/features/projects/presentation/screens/invitations_screen.dart`
- [x] Task 4.3: Daftarkan Rute Navigasi
  - Description: Tambahkan rute `AppRoutes.notifications` dan `AppRoutes.invitations` di `router.dart` dan `app.dart`.
  - Acceptance: Navigasi berjalan mulus tanpa runtime exception.
  - Files: `lib/app/router.dart`, `lib/app/app.dart`

## Phase 5: Verification & Quality Gate
- [x] Task 5.1: Automated Tests V3
  - Description: Tulis unit dan widget tests komprehensif di `test/features/feature_revisions_v3_test.dart`.
  - Acceptance: Seluruh skenario baru lulus 100%.
  - Verify: `flutter test test/features/feature_revisions_v3_test.dart`
  - Files: `test/features/feature_revisions_v3_test.dart`
- [x] Task 5.2: Quality Gate
  - Description: Jalankan `flutter analyze` dan full test suite `flutter test`.
  - Acceptance: 0 issues, 100% test lulus (100/100 tests passed).
  - Verify: `flutter analyze`, `flutter test`
