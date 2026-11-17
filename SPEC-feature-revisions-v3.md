# SPEC: Feature Revisions V3 (Share Action, Home Shortcuts, & Notifications Hub)

## 1. Objective
Dokumen ini mendefinisikan spesifikasi teknis dan fungsional untuk revisi fitur aplikasi TeamMatch Mobile:
1. **Pembaruan Aksi Proyek (Like $\rightarrow$ Share):** Menghapus aksi Like (suka) dan menggantikannya dengan tombol Share (Bagikan) pada kartu proyek dan detail proyek, sementara fitur Simpan (Bookmark) tetap dipertahankan.
2. **Pusat Notifikasi & Pemindahan Peringatan Lomba:** Memindahkan banner peringatan "Lomba Segera Ditutup" dari beranda utama ke dalam Layar Notifikasi yang diakses melalui tombol lonceng di sebelah foto profil beranda.
3. **Pintasan 3 Kotak di Beranda:** Memperbarui seksi aksi cepat di beranda menjadi 3 kotak: **Buat Proyek**, **Proyek Saya**, dan **Undangan Bergabung**.
4. **Kategori Notifikasi Terarah:** Layar notifikasi memuat dua kategori terpisah: **Undangan Bergabung** dan **Permintaan Bergabung**, di mana kartu notifikasi tidak memuat tombol terima/tolak, melainkan tombol pengarah langsung: **"Lihat Undangan"** dan **"Lihat Permintaan Bergabung"**.

---

## 2. Tech Stack & Commands

- **Framework:** Flutter 3.41+ (Dart 3.11+)
- **State Management:** Provider (`ProjectProvider`, `CompetitionProvider`, `AuthProvider`, `ChatProvider`, `InvitationProvider`)
- **UI & Icon:** Material 3, Material Icons

### Executable Commands:
- **Build APK:** `flutter build apk --release`
- **Run Tests:** `flutter test`
- **Lint Check:** `flutter analyze`
- **Format:** `dart format .`

---

## 3. Project Structure & Affected Modules

```text
team_match_mobile/
├── lib/
│   ├── app/
│   │   ├── presentation/
│   │   │   ├── main_shell.dart              # Tombol lonceng notif, 3 kotak aksi cepat
│   │   │   └── notifications_screen.dart    # Layar pusat notifikasi baru
│   │   └── router.dart                      # Rute '/notifications' & '/invitations'
│   └── features/
│       ├── projects/
│       │   ├── domain/
│       │   │   └── models/
│       │   │       ├── project.dart         # Penyesuaian data project
│       │   │       └── project_invitation.dart # Model undangan bergabung baru
│       │   ├── domain/repositories/
│       │   │   └── invitation_repository.dart
│       │   ├── data/repositories/
│       │   │   └── mock_invitation_repository.dart
│       │   └── presentation/
│       │       ├── providers/
│       │       │   └── invitation_provider.dart
│       │       ├── screens/
│       │       │   ├── invitations_screen.dart # Layar pengelolaan undangan bergabung
│       │       │   └── project_detail_screen.dart # Ganti like -> share
│       │       └── widgets/
│       │           └── project_card.dart    # Ganti like -> share action
└── test/
    └── features/
        └── feature_revisions_v3_test.dart   # Uji otomatis menyeluruh V3
```

---

## 4. Code Style & Architectural Conventions

- Mengikuti pedoman Material 3 dengan token dari `AppColors` dan `AppTypography`.
- Touch target minimum setiap tombol/ikon adalah $48 \times 48\text{ dp}$.
- Pola arsitektur konsisten: Domain (Model + Repository Interface) $\rightarrow$ Data (Mock Repository) $\rightarrow$ Presentation (Provider + Screen/Widgets).
- Semua operasi async dijaga dengan `if (!mounted) return;` atau `context.mounted`.

---

## 5. Detailed Specifications

### A. Penggantian Like Menjadi Share (Bagikan)
- **`ProjectCard` (`project_card.dart`):**
  - Hapus tombol Like (ikon hati & counter angka suka).
  - Tambahkan tombol **Share** (`Icons.share_outlined`):
    - Berukuran sentuh $\ge 48\text{ dp}$ dengan tooltip `'Bagikan Lowongan Proyek'`.
    - Ketika ditekan, menyalin tautan proyek ke clipboard (`Clipboard.setData`) dan memunculkan `SnackBar` konfirmasi: *"Tautan lowongan proyek disalin ke clipboard!"*.
  - Tombol **Bookmark (Simpan)** tetap aktif di sampingnya dan terhubung dengan koleksi proyek tersimpan di Profil Mahasiswa.
- **`ProjectDetailScreen` (`project_detail_screen.dart`):**
  - Hapus badge tampilan `likesCount`.
  - Tambahkan tombol aksi **Share** di AppBar (`IconButton(icon: Icon(Icons.share_outlined))`).

### B. Header Beranda & Pemindahan Notifikasi Lomba
- **Header Beranda (`main_shell.dart`):**
  - Pada baris greeting dan avatar profil di pojok kanan atas, tambahkan `IconButton` lonceng notifikasi (`Icons.notifications_outlined`) persis di sebelah kiri avatar profil.
  - Tampilkan badge indikator merah (notifikasi aktif) jika terdapat:
    1. Lomba mendesak (< 7 hari menuju deadline).
    2. Undangan bergabung baru yang berstatus pending.
    3. Permohonan bergabung baru pada proyek inisiasi user.
  - Hapus komponen `DeadlineCountdownBanner` dari halaman beranda utama agar tampilan beranda bersih dan terpusat.

### C. Tiga Kotak Aksi Cepat di Beranda
- Bagian tombol aksi cepat di bawah Hero Banner diubah dari 2 tombol menjadi **3 kotak/tombol aksi**:
  1. **Buat Proyek:** Ikon `add_circle_outline`, warna aksen sekunder, navigasi ke `AppRoutes.projectForm`.
  2. **Proyek Saya:** Ikon `folder_shared_outlined`, navigasi ke `AppRoutes.myProjects`.
  3. **Undangan Bergabung:** Ikon `mail_outline_rounded` / `mark_email_unread_outlined`, navigasi ke `AppRoutes.invitations`.
- Desain responsif menggunakan layout baris 3 kartu atau grid proporsional yang rapi dan nyaman ditekan di perangkat mobile.

### D. Pusat Notifikasi Terarah (`NotificationsScreen`)
- **Navigasi:** Dibuka ketika menekan ikon lonceng di header beranda (`AppRoutes.notifications`).
- **Bagian Atas (Peringatan Deadline Lomba):**
  - Menampilkan banner / kartu hitung mundur **"Pusat Informasi Lomba: Segera Ditutup"** yang sebelumnya ada di beranda.
  - Menyertakan tombol navigasi cepat *"Lihat Katalog Lomba"* menuju `CompetitionCatalogScreen`.
- **Bagian Bawah (2 Kategori Notifikasi dengan Tab/Segment):**
  1. **Kategori 1: Undangan Bergabung**
     - Daftar notifikasi undangan masuk dari ketua proyek untuk mahasiswa saat ini.
     - Kartu menampilkan: Judul Proyek, Nama Pengundang, Role/Posisi yang Ditawarkan, Tanggal Undangan.
     - **Aturan Baku:** **TIDAK ADA tombol Terima maupun Tolak** di dalam kartu notifikasi ini.
     - **Aksi Tunggal:** Tombol **"Lihat Undangan"**.
     - Ketika tombol ditekan, pengguna diarahkan langsung ke halaman `InvitationsScreen` (`AppRoutes.invitations`) untuk meninjau rincian proyek dan menentukan pilihan.
  2. **Kategori 2: Permintaan Bergabung**
     - Daftar notifikasi permohonan pelamar yang mendaftar ke proyek yang dibuat oleh user saat ini.
     - Kartu menampilkan: Nama Pelamar, Judul Proyek, Pesan Pengajuan, Tanggal Permohonan.
     - **Aturan Baku:** **TIDAK ADA tombol Terima maupun Tolak** di dalam kartu notifikasi ini.
     - **Aksi Tunggal:** Tombol **"Lihat Permintaan Bergabung"**.
     - Ketika tombol ditekan, pengguna diarahkan langsung ke `MyProjectsScreen` (`AppRoutes.myProjects`) dengan tab *Pengajuan Bergabung* $\rightarrow$ *Permohonan Masuk* terbuka, di mana pemilik proyek dapat melakukan *Chat Langsung*, meninjau profil, serta menerima/menolak pelamar dengan catatan.

### E. Layar Pengelolaan Undangan Bergabung (`InvitationsScreen`)
- Menyediakan layar khusus daftar undangan bergabung yang diterima user.
- Menampilkan rincian proyek, pesan ajakan, role yang ditawarkan, status respon.
- Tersedia opsi tanggapan: **Terima Undangan**, **Tolak Undangan**, dan **Chat Pengundang**.

---

## 6. Testing Strategy

1. **Unit & Repository Tests:**
   - Serialisasi model `ProjectInvitation` (`toJson` / `fromJson`).
   - Mock repository CRUD dan filter berdasarkan `invitedStudentId`.
2. **Widget & Flow Tests:**
   - Kartu proyek menampilkan tombol Share dan menyalin tautan saat ditekan, tanpa tombol like.
   - Ikon lonceng notifikasi di beranda dapat diklik dan membuka `NotificationsScreen`.
   - Banner deadline lomba muncul di dalam `NotificationsScreen` dan tidak ada lagi di beranda.
   - Tiga kotak aksi cepat beranda tampil lengkap dan berfungsi navigasinya.
   - Kartu notifikasi memuat tombol "Lihat Undangan" dan "Lihat Permintaan Bergabung" tanpa tombol terima/tolak di dalam notifikasi.

---

## 7. Boundaries

- **Always do:** Pastikan 0 analyzer warnings, 100% green tests, touch target $\ge 48\times 48\text{ dp}$, dan pertahankan fitur Bookmark Simpan Proyek di Profil.
- **Ask first:** Perubahan arsitektur state management atau penambahan library pihak ketiga baru.
- **Never do:** Menghapus data mock yang dibutuhkan oleh modul lain atau mengabaikan sound null-safety.

---

## 8. Success Criteria

- [ ] Tombol Like dihapus dan diganti dengan tombol Share pada `ProjectCard` dan `ProjectDetailScreen`.
- [ ] Tombol lonceng notifikasi tampil di samping gambar profil beranda.
- [ ] Peringatan lomba segera ditutup berada di dalam layar notifikasi, bukan di beranda utama.
- [ ] Beranda memiliki 3 kotak aksi cepat (Buat Proyek, Proyek Saya, Undangan Bergabung).
- [ ] Layar notifikasi memuat kategori Undangan Bergabung & Permintaan Bergabung dengan tombol pengarah masing-masing tanpa tombol aksi langsung terima/tolak di kartu notifikasi.
- [ ] `flutter analyze` menghasilkan 0 issues.
- [ ] `flutter test` lulus 100%.

---

## 9. Open Questions & Assumptions

**Asumsi yang Digunakan:**
1. Ketika tombol *Share* ditekan, aplikasi menggunakan utilitas `Clipboard.setData` dari Flutter framework untuk menyalin URL representatif proyek ke papan klip serta menampilkan `SnackBar` umpan balik visual instan.
2. Layar `NotificationsScreen` dapat menyajikan tab filter (Segmented Tab: *Undangan Bergabung* dan *Permintaan Bergabung*) agar rapi dan mudah diakses.
3. Rute baru yang didaftarkan adalah `AppRoutes.notifications = '/notifications'` dan `AppRoutes.invitations = '/invitations'`.
