# Plan: Revisi Portofolio Berfoto & Relokasi Rekomendasi ke Proyek Saya

## Architecture & Implementation Overview

### Task 1: Domain & Model Update (Portofolio Foto + Deskripsi)
- Buat model `PortfolioItem` di `team_match_mobile/lib/features/profile/domain/models/portfolio_item.dart`.
- Perbarui `StudentProfile` di `team_match_mobile/lib/features/profile/domain/models/student_profile.dart`:
  - Tambahkan `List<PortfolioItem> portfolioItems`.
  - Serialisasi `toJson` dan `fromJson` dengan null-safety & backward compatibility.
  - Perbarui `copyWith`.
- Perbarui `MockSeedData` di `team_match_mobile/lib/core/data/mock_seed_data.dart`:
  - Sertakan data portofolio sertifikat berfoto dan berdeskripsi pada akun demo mahasiswa (misal: Muhammad Zakfar, Budi Santoso, Dewi Lestari, Reza Pratama, Nabila Putri).

### Task 2: UI Portofolio di Profil & Pratinjau Foto
- Buat widget kartu sertifikat / portofolio `PortfolioItemCard` (atau di dalam profil):
  - Thumbnail gambar/foto sertifikat dengan rounded corner dan placeholder/error fallback.
  - Dialog preview foto sertifikat ukuran besar saat diklik.
  - Judul sertifikat, tanggal perolehan (jika ada), dan teks deskripsi/keterangan.
  - Tombol tautan dokumen eksternal (jika ada).
- Perbarui `ProfileScreen`:
  - Render daftar `portfolioItems` dengan kartu sertifikat berfoto & berdeskripsi.
  - Render juga `portfolioLinks` jika masih ada link manual tanpa foto.
- Perbarui `CandidateProfileScreen`:
  - Tampilkan galeri kartu sertifikat berfoto & berdeskripsi untuk kandidat yang direview.

### Task 3: Fitur Upload Foto Sertifikat & Keterangan di Edit Profil
- Perbarui `EditProfileScreen`:
  - State untuk daftar `List<PortfolioItem> _portfolioItems`.
  - Tombol aksi "+ Tambah Sertifikat / Portofolio".
  - Dialog / Sheet input sertifikat:
    - Input Judul Sertifikat (contoh: "Sertifikat Juara 1 Gemastik UI/UX").
    - Input Keterangan / Deskripsi (contoh: "Peringkat pertama dalam kompetisi desain aplikasi nasional...").
    - Pilihan foto: Preset galeri sertifikat representatif atau custom URL gambar sertifikat.
    - Input Link tautan eksternal (opsional).
    - Pratinjau visual foto sebelum ditambahkan.
  - Daftar sertifikat yang ditambahkan bisa dihapus atau diedit.
  - Sinkronisasi penyimpanan melalui `ProfileProvider.updateProfile`.

### Task 4: Relokasi Navigasi Rekomendasi & Pembaruan Navbar MainShell
- Perbarui `MainShell`:
  - Hapus tab `Rekomendasi` dari bottom `NavigationBar` (sisa 4 tab: Beranda, Jelajah, Chat, Profil).
  - Hapus `RecommendationsScreen` dari `IndexedStack`.
- Di `router.dart` & `app.dart`:
  - Tambahkan rute `AppRoutes.recommendations = '/recommendations'`.
  - Daftarkan `RecommendationsScreen(initialProject: ...)` di `onGenerateRoute` agar dapat menerima argumen `Project`.
- Di `RecommendationsScreen`:
  - Terima `final Project? initialProject`.
  - Tambahkan tombol kembali (Back button) di `AppBar`.
  - Jika `initialProject` diberikan, otomatis inisialisasi ke proyek tersebut dan lakukan perhitungan SAW.

### Task 5: Penambahan Seksi "Proyek Saya" & Tombol Rekomendasi di Beranda
- Perbarui `_buildHomeTab` di `MainShell`:
  - Tampilkan seksi "Proyek Saya" yang memuat proyek-proyek milik user (`myProjects`).
  - Untuk setiap proyek user, tampilkan kartu proyek ringkas dengan badge kuota dan tombol utama:
    **`Lihat Rekomendasi Anggota`** (`Icons.auto_awesome`).
  - Ketika ditekan, navigasikan langsung ke `AppRoutes.recommendations` dengan argumen proyek tersebut.
  - Jika belum ada proyek inisiasi, tampilkan card ajakan membuat proyek baru.
- Perbarui `MyProjectsScreen`:
  - Pada tab "Inisiasi Saya", tambahkan juga tombol **`Lihat Rekomendasi Anggota`** pada setiap kartu proyek inisiasi.

### Task 6: Testing & Quality Gate Verification
- Perbarui unit test model (`test/core/models_test.dart`):
  - Uji serialisasi dan deserialisasi `PortfolioItem` dan `StudentProfile`.
- Perbarui widget tests:
  - `test/widget_test.dart`: sesuaikan 4 tab bottom navigation.
  - `test/features/feature_revisions_v5_test.dart`: perbarui test navbar.
  - `test/features/recommendation_flow_test.dart`: uji alur buka rekomendasi dari tombol "Lihat Rekomendasi Anggota" di Beranda & Proyek Saya.
- Buat test baru `test/features/portfolio_and_recommendation_rev_test.dart` yang menguji:
  1. Penambahan sertifikat foto + keterangan deskripsi di edit profil.
  2. Tampilan sertifikat di halaman profil.
  3. Navbar hanya 4 tab.
  4. Tombol "Lihat Rekomendasi Anggota" di seksi Proyek Saya di Beranda membuka rekomendasi SAW dengan proyek terpilih.
- Jalankan `flutter test` (100% green) dan `flutter analyze` (0 errors/warnings).

