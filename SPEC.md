# SPEC: TeamMatch Mobile (Phase 1 — Flutter Android MVP)

## 1. Objective & Scope

TeamMatch Mobile adalah aplikasi mobile berbasis Flutter (Android) yang dirancang untuk membantu mahasiswa menemukan rekan tim yang relevan untuk proyek Project-Based Learning (PJBL). Fitur mencakup penelusuran lowongan proyek, pembuatan proyek tim, pengajuan join request, rekomendasi kandidat berbasis metode Simple Additive Weighting (SAW) yang transparan, dan simulasi chat privat lokal 1-on-1.

Tahap 1 beroperasi menggunakan **Mock Data & Repository Abstraction** di sisi klien tanpa server/backend aktif. Arsitektur disiapkan agar migrasi ke Laravel REST API + MySQL pada tahap berikutnya dapat dilakukan mulus hanya dengan mengganti implementasi repository.

---

## 2. Capability Map & Modules

| Module ID | Tanggung Jawab & Fitur | Ketergantungan |
|---|---|---|
| `core-theme` | Token warna Material 3, tipografi, reusable widgets (loading, empty, error, button, chips, dialogs). | None |
| `auth-mock` | Simulasi login, registrasi, session state lokal, validasi input mahasiswa. | `core-theme` |
| `profile` | Tampilan & edit profil mahasiswa (NIM, prodi, angkatan, bio, skills, minat, portofolio, ketersediaan). | `auth-mock` |
| `projects` | CRUD proyek mock (judul, kategori, skill, slots, prodi/angkatan target, deadline, status), jelajah & filter proyek, like & bookmark simpan proyek (lihat [SPEC-saved-projects.md](file:///d:/KULIAH/semester%205/TeamMatcchapps/SPEC-saved-projects.md)). | `profile` |
| `join-requests` | Pengajuan minat bergabung, daftar status request (pending/accepted/rejected/cancelled), pembatalan. | `projects`, `profile` |
| `recommendations-saw` | Engine SPK SAW: perhitungan kecocokan skill, minat, prodi, ketersediaan, pengalaman, perankingan deterministik, dan breakdown kontribusi. | `projects`, `profile` |
| `chat-mock` | Inbox percakapan privat 1-on-1 lokal, pengiriman pesan, penandaan status demo. | `profile` |
| `settings` | Pengaturan aplikasi dasar, switch akun demo, dan logout. | `auth-mock` |
| `saved-projects` | Koleksi proyek tersimpan/favorit di halaman profil mahasiswa, terhubung dengan tombol like & simpan di kartu dan detail lowongan proyek (lihat [SPEC-saved-projects.md](file:///d:/KULIAH/semester%205/TeamMatcchapps/SPEC-saved-projects.md)). | `projects`, `profile` |
| `project-form-revisions` | Revisi input kuota angka, dropdown skill & alokasi orang per skill, target prodi TRPL/TRI/TRE/MI, dan auto-balancing bobot SAW responsif 100% (lihat [SPEC-project-form-revisions.md](file:///d:/KULIAH/semester%205/TeamMatcchapps/SPEC-project-form-revisions.md)). | `projects`, `recommendations-saw` |
| `feature-revisions-v2` | Poster proyek opsional, manajemen pengajuan bergabung terpusat & direct chat, alasan terima/tolak opsional, upload avatar profil, label kecocokan SAW, dan kebersihan beranda (lihat [SPEC-feature-revisions-v2.md](file:///d:/KULIAH/semester%205/TeamMatcchapps/SPEC-feature-revisions-v2.md)). | `projects`, `profile`, `chat-mock`, `join-requests` |
| `feature-revisions-v3` | Ganti like jadi share, notifikasi lonceng & pemindahan notif lomba, 3 kotak aksi cepat di beranda, dan kategori notifikasi terarah tanpa tolak/terima langsung (lihat [SPEC-feature-revisions-v3.md](file:///d:/KULIAH/semester%205/TeamMatcchapps/SPEC-feature-revisions-v3.md)). | `projects`, `competitions`, `join-requests` |

---

## 3. Technology Stack & Directory Structure

- **Framework:** Flutter 3.41+ (Dart 3.11+)
- **Target OS:** Android
- **State Management:** Provider
- **Design System:** Material 3 dengan custom ColorScheme & Typography
- **Structure:** Feature-First Architecture
  ```
  team_match_mobile/
  ├── lib/
  │   ├── app/
  │   │   ├── app.dart
  │   │   ├── router.dart
  │   │   └── theme.dart
  │   ├── core/
  │   │   ├── constants/
  │   │   ├── errors/
  │   │   ├── utils/
  │   │   └── widgets/
  │   └── features/
  │       ├── auth/
  │       ├── profile/
  │       ├── projects/
  │       ├── discovery/
  │       ├── recommendations/
  │       ├── chat/
  │       └── settings/
  └── test/
      ├── core/
      ├── features/
      ├── repositories/
      └── recommendations/
  ```

---

## 4. SPK SAW Mathematical Model & Dynamic Weighting

Kriteria Penilaian SAW (Total 6 Kriteria, seluruhnya bertipe Benefit):
1. $C_1$: Kecocokan Skill (`skill_match`, Benefit) — Overlap ratio keahlian kandidat vs kebutuhan proyek.
2. $C_2$: Kecocokan Minat / Topik (`interest_match`, Benefit) — Relevansi minat dengan judul & kategori proyek.
3. $C_3$: Kesesuaian Prodi / Kolaborasi (`study_program_match`, Benefit) — Kesesuaian prodi kandidat dengan target prodi proyek.
4. $C_4$: Ketersediaan Waktu / Komitmen (`availability`, Benefit) — Status kesiapan waktu kandidat.
5. $C_5$: Pengalaman / Portofolio (`experience`, Benefit) — Riwayat proyek dan portofolio link.
6. $C_6$: Prestasi Akademik / IPK (`gpa`, Benefit) — Nilai IPK mahasiswa skala 0.00 - 4.00 ($x_{i,gpa} = \text{IPK} / 4.0$).

Bobot Fleksibel Berbasis Proyek:
Pengupload proyek/lomba dapat menentukan bobot kriteria secara spesifik melalui preset atau slider manual.
Preset Bobot Bawaan:
- **Standar Berimbang:** Skill 30%, Minat 20%, Prodi 15%, Waktu 15%, Pengalaman 10%, IPK 10%
- **Fokus Akademik / Lomba Ilmiah:** IPK 35%, Skill 25%, Minat 15%, Prodi 10%, Pengalaman 10%, Waktu 5%
- **Fokus Pengalaman / Portofolio:** Pengalaman 30%, Skill 30%, Minat 15%, Waktu 15%, IPK 5%, Prodi 5%
- **Fokus Keahlian Teknis (Skill Heavy):** Skill 45%, Pengalaman 20%, Minat 15%, Waktu 10%, IPK 5%, Prodi 5%
- **Kustom:** Pengaturan slider manual 0% - 100% dengan validasi total bobot = 100% (1.00).

Total Bobot Wajib: $\sum w_j = 1.00$.

Rumus Normalisasi Benefit:
$$r_{ij} = \frac{x_{ij}}{\max_k(x_{kj})}$$
Jika $\max(x_j) = 0$, maka $r_{ij} = 0$.

Nilai Preferensi Akhir:
$$V_i = \sum_{j=1}^n w_j \cdot r_{ij}$$

Hasil diurutkan dari skor $V_i$ tertinggi ke terendah secara deterministik disertai rincian kontribusi masing-masing kriteria sesuai bobot proyek terkait.

---

## 5. Definition of Done & Acceptance Criteria

1. Proyek dibuat bersih di `team_match_mobile`.
2. `flutter pub get` sukses tanpa dependency conflict.
3. `flutter analyze` menghasilkan 0 issues/errors.
4. `flutter test` lulus 100% pada seluruh unit test dan widget test.
5. Bottom navigation berfungsi lancar antar 5 tab (Beranda, Jelajah, Rekomendasi, Chat, Profil).
6. Seluruh aksi tombol interaktif memiliki handler nyata (tidak ada dummy placeholder / non-functional button).
7. Penjelasan demo lokal dicantumkan secara eksplisit pada auth dan chat.
