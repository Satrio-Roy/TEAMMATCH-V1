# Implementation Plan: Feature Revisions V2

## Overview
Revisi 5 fitur pada aplikasi TeamMatch Mobile:
1. Poster/pamflet opsional pada pembuatan lowongan proyek dan tampilan detail.
2. Manajemen pelamar dipindahkan ke tab Pengajuan Bergabung dengan tombol Chat Langsung dan dialog alasan/catatan terima/tolak opsional.
3. Upload/ganti foto profil mahasiswa di edit profil.
4. Penggantian teks "Skor SAW" menjadi "Kecocokan" di kartu rekomendasi.
5. Penghapusan seksi "Status Sistem & Engine" di beranda.

## Task Breakdown

### Phase 1: Domain Models & Repositories
- [x] Task 1.1: Update `Project` model with `posterUrl` (`String?`), serialization, tests.
- [x] Task 1.2: Update `JoinRequest` model with `responseNote` (`String?`), serialization, repository method with note support, tests.
- [x] Task 1.3: Update `StudentProfile` model with `avatarUrl` (`String?`), serialization, tests.

### Phase 2: Home Screen & Recommendation Cleanups
- [x] Task 2.1: Update `recommendation_card.dart` ("Skor SAW" -> "Kecocokan") & test.
- [x] Task 2.2: Remove "Status Sistem & Engine" from `main_shell.dart`.

### Phase 3: Profile Photo Upload Feature
- [x] Task 3.1: Add avatar photo picker & preview to `EditProfileScreen`, update `ProfileScreen`.

### Phase 4: Project Poster & Pamphlet Feature
- [x] Task 4.1: Add optional poster/pamphlet input with preview in `ProjectFormScreen`.
- [x] Task 4.2: Display poster banner in `ProjectDetailScreen` if available.

### Phase 5: Centralized Join Requests & Direct Chat
- [x] Task 5.1: Provide incoming requests loading in `ProjectProvider`.
- [x] Task 5.2: Revamp `MyProjectsScreen` tab "Pengajuan Bergabung" with "Permohonan Masuk" and "Pengajuan Saya".
- [x] Task 5.3: Add "Chat Langsung" button to applicant cards.
- [x] Task 5.4: Implement Accept/Reject response dialog with optional note/alasan.
- [x] Task 5.5: Streamline `ProjectDetailScreen` applicant section.

### Phase 6: Testing & Quality Gate
- [x] Task 6.1: Create widget tests for revisions v2.
- [x] Task 6.2: Run `dart format`, `flutter analyze`, and full `flutter test`.
