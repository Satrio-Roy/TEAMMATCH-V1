# SPEC-team-members-role-selection-and-recommendations.md

## 1. Objective
Mengimplementasikan 5 poin revisi fitur pada aplikasi TeamMatch Mobile:
1. **Daftar Anggota & Profil pada Detail Proyek**:
   - Di semua halaman detail proyek ([ProjectDetailScreen](file:///d:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/projects/presentation/screens/project_detail_screen.dart)), pengguna dapat melihat:
     - Profil pembuat proyek (inisiator/owner) yang dapat di-tap untuk membuka [CandidateProfileScreen](file:///d:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/recommendations/presentation/screens/candidate_profile_screen.dart).
     - Daftar anggota tim yang sudah bergabung beserta role masing-masing yang mereka emban.
     - Setiap kartu anggota tim dapat di-tap untuk melihat profil lengkap anggota tersebut.
2. **Pemilihan Role saat Mengajukan Permintaan Bergabung**:
   - Saat mahasiswa melamar ke proyek melalui modal `Ajukan Minat Bergabung`, wajib memilih role yang diinginkan dari daftar role yang masih tersedia/dibutuhkan.
3. **Kebutuhan Role yang Dinamis (Auto-decrement / Auto-hide)**:
   - Jika suatu proyek memerlukan sejumlah kuota role (misal: UI/UX: 1, Frontend: 1, Backend: 1) dan anggota telah bergabung untuk role Frontend dan Backend, maka informasi kebutuhan role pada detail proyek secara otomatis menyisakan role yang belum terisi (sisa UI/UX). Pilihan role pada form pengajuan juga hanya menampilkan role yang tersisa.
4. **Pembaruan Label Navbar**:
   - Label tab bottom navigation bar di [MainShell](file:///d:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/app/presentation/main_shell.dart) diubah dari `'SPK SAW'` menjadi `'Rekomendasi'`.
5. **Tombol "Ajukan Undangan" pada Rincian Rekomendasi SAW**:
   - Pada modal transparansi rincian SPK SAW di [RecommendationCard](file:///d:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/recommendations/presentation/widgets/recommendation_card.dart) dan kartu rekomendasi, ditambahkan tombol aksi **`Ajukan Undangan`** untuk mengundang kandidat terpilih ke proyek yang sedang dikelola pengguna.

---

## 2. Tech Stack & Commands
- **Framework**: Flutter 3.x (Dart 3.x), Material 3.
- **State Management**: Provider (`ProjectProvider`, `ProfileProvider`, `InvitationProvider`, `RecommendationProvider`).
- **Typography & Styling**: Inter font, `AppColors`, `AppTypography`.
- **Commands**:
  - Analyze: `flutter analyze`
  - Test: `flutter test`
  - Build: `flutter build apk --release`

---

## 3. Project Structure & Affected Modules

```text
lib/
├── features/
│   ├── projects/
│   │   ├── domain/
│   │   │   ├── models/
│   │   │   │   ├── project.dart          <- Tambah ProjectMember, remainingRoleSlots, availableRoles
│   │   │   │   └── join_request.dart     <- Memastikan roleApplied tersimpan
│   │   │   └── repositories/
│   │   ├── data/
│   │   │   └── repositories/
│   │   │       ├── mock_project_repository.dart
│   │   │       └── mock_join_request_repository.dart
│   │   └── presentation/
│   │       ├── providers/
│   │       │   └── project_provider.dart <- Support roleApplied di applyToProject & auto add member saat request accepted
│   │       └── screens/
│   │           └── project_detail_screen.dart <- Tambah bagian Anggota Tim, role filter dinamis, role picker di modal apply
│   ├── recommendations/
│   │   └── presentation/
│   │       ├── screens/
│   │       │   └── candidate_profile_screen.dart <- Tambah tombol ajukan undangan
│   │       └── widgets/
│   │           └── recommendation_card.dart <- Tambah tombol 'Ajukan Undangan' pada modal rincian SAW & card
│   └── ...
├── app/
│   └── presentation/
│       └── main_shell.dart              <- Ubah label navbar SPK SAW -> Rekomendasi
├── core/
│   └── data/
│       └── mock_seed_data.dart          <- Tambah seed members & skillSlots untuk proj-1, proj-2, proj-3
test/
└── features/
    └── feature_revisions_v5_test.dart   <- Automated tests untuk kelima poin revisi
```

---

## 4. Architectural & Data Model Design

### A. Model `ProjectMember`
```dart
class ProjectMember {
  final String studentId;
  final String role;
  final String? studentName;
  final String? avatarUrl;
  final DateTime joinedAt;

  const ProjectMember({
    required this.studentId,
    required this.role,
    this.studentName,
    this.avatarUrl,
    required this.joinedAt,
  });

  Map<String, dynamic> toJson();
  factory ProjectMember.fromJson(Map<String, dynamic> json);
}
```

### B. Properti Dinamis pada `Project`
```dart
class Project {
  ...
  final List<ProjectMember> members;

  /// Menghitung role yang tersisa dengan mengurangi kuota role yang sudah terisi oleh members.
  Map<String, int> get remainingRoleSlots {
    final Map<String, int> total = Map<String, int>.from(
      skillSlots ?? {for (var s in requiredSkills) s: 1},
    );
    for (final m in members) {
      for (final key in total.keys.toList()) {
        if (key.toLowerCase() == m.role.toLowerCase() ||
            m.role.toLowerCase().contains(key.toLowerCase()) ||
            key.toLowerCase().contains(m.role.toLowerCase())) {
          if (total[key]! > 1) {
            total[key] = total[key]! - 1;
          } else {
            total.remove(key);
          }
          break;
        }
      }
    }
    return total;
  }

  List<String> get availableRoles => remainingRoleSlots.keys.toList();
}
```

### C. Alur Pengajuan Minat Bergabung (`applyToProject`)
1. User mengklik **"Ajukan Minat Bergabung"** di `ProjectDetailScreen`.
2. Modal BottomSheet menampilkan:
   - Judul & deskripsi proyek.
   - Pilihan Role yang dibutuhkan (menggunakan `availableRoles`). Jika semua kuota role telah terpenuhi, tombol melamar dinonaktifkan dengan pesan "Semua kuota posisi telah terpenuhi".
   - Input Pesan / Motivasi.
3. Saat dikirim, `applyToProject` menyimpan `roleApplied` terpilih ke dalam `JoinRequest`.

### D. Alur Penerimaan Anggota (`respondJoinRequest` / `respondInvitation`)
1. Saat pemilik proyek menerima pelamar (`JoinRequestStatus.accepted`), kandidat otomatis ditambahkan ke `project.members` dengan role yang dilamarnya.
2. `project.filledSlots` bertambah 1.
3. Kebutuhan role otomatis berkurang secara instan di UI detail proyek.

### E. Tombol "Ajukan Undangan" di Rincian SAW
1. Pada modal `Transparansi Skor SPK SAW` (`recommendation_card.dart`), ditambahkan tombol **`Ajukan Undangan`**.
2. Membuka dialog/sheet pemilihan:
   - Proyek yang dikelola (default ke proyek aktif di layar rekomendasi).
   - Role yang ditawarkan (mengambil dari `project.availableRoles`).
   - Teks pesan undangan.
3. Menjalankan `InvitationProvider.createInvitation(...)` yang otomatis tersinkronisasi ke tab `Undangan Keluar`.

---

## 5. Testing Strategy
- Unit & Widget Test di `test/features/feature_revisions_v5_test.dart`:
  1. Verifikasi navbar menampilkan label `'Rekomendasi'` menggantikan `'SPK SAW'`.
  2. Verifikasi `ProjectDetailScreen` menampilkan:
     - Kartu owner yang bisa ditekan menuju profil owner.
     - Bagian Anggota Tim yang menampilkan anggota yang sudah bergabung beserta role mereka, serta navigasi ke profil anggota saat ditekan.
     - Bagian Keahlian yang Dibutuhkan hanya menampilkan role yang tersisa (`remainingRoleSlots`).
  3. Verifikasi modal pengajuan minat bergabung (`Ajukan Minat Bergabung`):
     - Memiliki pilihan role dari daftar `availableRoles`.
     - Berhasil mengirim `roleApplied` yang dipilih.
  4. Verifikasi tombol `Ajukan Undangan` pada rincian modal SPK SAW:
     - Membuka dialog undangan dan berhasil mengirim undangan ke kandidat.
- Regression test: Seluruh 103 test yang ada harus tetap 100% *green*.
- Static analysis: `flutter analyze` 0 issues.

---

## 6. Boundaries
- **Always do**: Gunakan font Inter dan skema warna `AppColors`. Pertahankan seluruh key widget pengujian sebelumnya.
- **Ask first**: Jika ada perubahan arsitektur besar di luar 5 poin revisi.
- **Never do**: Menghapus atau melompati pengujian otomatis; melakukan suppress linter; hardcode string yang merusak lokalisasi.

---

## 7. Success Criteria
- [ ] Navbar tab ke-3 berlabel `'Rekomendasi'`.
- [ ] Detail proyek menampilkan owner (dapat ditekan ke profil) dan anggota tim bergabung (nama, role, dapat ditekan ke profil).
- [ ] Modal apply mewajibkan pemilihan role yang tersedia.
- [ ] Jika role sudah terisi oleh anggota yang bergabung, informasi role tersebut otomatis hilang dari kebutuhan proyek dan pilihan apply.
- [ ] Modal rincian SAW memiliki tombol "Ajukan Undangan" yang fungsional.
- [ ] Seluruh test `flutter test` lolos hijau (0 fail).
- [ ] `flutter analyze` 0 issues.
