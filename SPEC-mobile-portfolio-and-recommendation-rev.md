# SPEC-mobile-portfolio-and-recommendation-rev.md
# Spesifikasi Revisi Mobile: Portofolio Sertifikat Berfoto & Alur Rekomendasi Anggota di Proyek Saya

## 1. Objective & Latar Belakang
Revisi ini menargetkan dua perubahan fungsional dan UI/UX pada modul mobile (`team_match_mobile`):
1. **Portofolio & Sertifikat Berfoto (Foto + Keterangan Deskripsi)**:
   - Mahasiswa dapat mengunggah/menambahkan portofolio dan sertifikat yang dilengkapi dengan **foto bukti (sertifikat, piagam, dll.)** serta **keterangan deskripsi** mengenai pencapaian atau proyek tersebut.
   - Foto sertifikat dan deskripsi dapat dilihat secara interaktif (bisa diklik untuk pratinjau gambar penuh / dialog zoom) di halaman Profil Saya (`ProfileScreen`) dan Profil Kandidat (`CandidateProfileScreen`).
   - Fitur penambahan/pengelolaan sertifikat tersedia di `EditProfileScreen`.
   - Tetap kompatibel ke belakang dengan data `portfolioLinks` lama.

2. **Pembersihan Navbar & Relokasi Rekomendasi Anggota ke "Proyek Saya"**:
   - Menghapus tab "Rekomendasi" dari bottom `NavigationBar` di `MainShell` sehingga navbar menjadi lebih ramping dengan 4 tab utama:
     1. **Beranda**
     2. **Jelajah**
     3. **Chat**
     4. **Profil**
   - Menempatkan akses **Rekomendasi Anggota Tim** berbasis SPK SAW langsung pada proyek yang dimiliki pengguna di **halaman Beranda** (seksi "Proyek Saya") dan halaman **Proyek Saya** (`MyProjectsScreen`).
   - Setiap kartu proyek inisiasi pengguna memiliki tombol aksi jelas: **`Lihat Rekomendasi Anggota`** (dengan ikon `Icons.auto_awesome`).
   - Ketika ditekan, membuka layar `RecommendationsScreen` (`AppRoutes.recommendations`) dengan proyek tersebut sudah otomatis terpilih sebagai target perhitungan ranking kandidat SPK SAW.
   - Halaman `RecommendationsScreen` dilengkapi tombol navigasi kembali (*Back Button*) pada `AppBar`.

---

## 2. Model & Data Contract

### 2.1 Model `PortfolioItem`
Didefinisikan di `lib/features/profile/domain/models/portfolio_item.dart` (atau di dalam `student_profile.dart`):
```dart
class PortfolioItem {
  final String id;
  final String title;
  final String? imageUrl;
  final String description;
  final String? link;
  final DateTime? date;

  const PortfolioItem({
    required this.id,
    required this.title,
    this.imageUrl,
    this.description = '',
    this.link,
    this.date,
  });

  Map<String, dynamic> toJson();
  factory PortfolioItem.fromJson(Map<String, dynamic> json);
  PortfolioItem copyWith({...});
}
```

### 2.2 Ekstensi `StudentProfile`
- Menambahkan field: `final List<PortfolioItem> portfolioItems;`
- Default nilai `const []` jika belum ada.
- `portfolioLinks` tetap dipertahankan dan disinkronkan untuk kompatibilitas.
- Memperbarui seed data di `mock_seed_data.dart` dengan sertifikat nyata berfoto dan berdeskripsi (misal: Sertifikat Juara 1 Gemastik UI/UX, Sertifikat Google Associate Android Developer, Sertifikat Laravel Backend, dsb.).

---

## 3. UI/UX Changes & Flow

### 3.1 Portofolio di `ProfileScreen` & `CandidateProfileScreen`
- Menggantikan tampilan list teks link sederhana menjadi galeri kartu sertifikat yang visual dan estetik:
  - Thumbnail gambar/sertifikat dengan rasio aspek rapi (16:9 atau kartu rasio sertifikat).
  - Judul sertifikat/portofolio tebal.
  - Keterangan deskripsi pencapaian yang informatif.
  - Tautan kredensial/portofolio (jika ada).
  - Aksi sentuh/klik pada foto sertifikat menampilkan modal dialog *Image Preview* ukuran besar.
- Tetap menampilkan link teks biasa jika ada portofolio lama yang belum memiliki gambar sertifikat.

### 3.2 Pengelolaan Portofolio di `EditProfileScreen`
- Tombol/Form dialog "Tambah Sertifikat / Portofolio":
  - Field Judul Sertifikat (Wajib diisi).
  - Field Deskripsi / Keterangan (Wajib diisi).
  - Pilihan Foto Sertifikat:
    - Input URL foto atau pilih dari galeri representatif sertifikat (Mock preset gambar sertifikat berkualitas tinggi).
    - Pratinjau langsung thumbnail gambar sertifikat yang dipilih.
  - Field Link Dokumen / Verifikasi (Opsional).
- Daftar sertifikat yang telah ditambahkan dapat dihapus atau dilihat pratinjaunya sebelum disimpan.

### 3.3 Pembaruan `MainShell` (Navbar 4 Tab)
- Hapus `NavigationDestination(label: 'Rekomendasi')`.
- Daftar tab:
  - Indeks 0: Beranda
  - Indeks 1: Jelajah
  - Indeks 2: Chat
  - Indeks 3: Profil
- Hapus `RecommendationsScreen` dari `IndexedStack` `MainShell`.

### 3.4 Seksi "Proyek Saya" di Beranda (`_buildHomeTab`)
- Pada halaman Beranda, tampilkan seksi **"Proyek Saya"** di atas atau berdampingan dengan lowongan umum:
  - Menampilkan daftar proyek yang diinisiasi oleh pengguna yang sedang login (`myProjects`).
  - Jika belum ada proyek inisiasi, tampilkan kartu ajakan bersahabat: *"Anda belum memiliki proyek inisiasi. Buat proyek baru untuk mendapatkan rekomendasi rekan tim terbaik."* dengan tombol *"Buat Proyek Baru"*.
  - Jika ada proyek inisiasi, tampilkan kartu proyek dengan indikator kuota terisi dan tombol utama yang menonjol:
    **`Lihat Rekomendasi Anggota`** (`Icons.auto_awesome`).
  - Tombol ini langsung memicu navigasi ke `AppRoutes.recommendations` dengan argumen proyek tersebut.

### 3.5 Pembaruan Halaman `MyProjectsScreen`
- Pada kartu proyek tab "Inisiasi Saya", tambahkan juga tombol aksi:
  **`Lihat Rekomendasi Anggota`** sehingga pengguna yang mengakses lewat menu "Proyek Saya" juga dapat langsung melihat rekomendasi untuk proyek tersebut.

### 3.6 Layar `RecommendationsScreen` sebagai Standalone Route
- Tambahkan rute `AppRoutes.recommendations = '/recommendations'` di `router.dart` dan `app.dart`.
- `RecommendationsScreen` menerima parameter `initialProject?: Project`.
- Jika dibuka dengan argumen proyek, dropdown otomatis terpilih ke proyek tersebut dan algoritma SAW langsung dieksekusi.
- Ditambahkan tombol kembali (`Icons.arrow_back_rounded`) pada `AppBar` agar pengguna mudah kembali ke Beranda atau halaman sebelumnya.

---

## 4. Test Strategy & Verification Plan
1. **Unit Tests**:
   - `PortfolioItem` serialization/deserialization & copyWith.
   - `StudentProfile` dengan `portfolioItems`.
2. **Widget Tests**:
   - `MainShell`: verifikasi navbar sekarang memiliki 4 destinasi (Beranda, Jelajah, Chat, Profil), dan tombol 'Rekomendasi' tidak lagi ada di navbar.
   - Beranda: verifikasi seksi "Proyek Saya" muncul dan menampilkan tombol "Lihat Rekomendasi Anggota".
   - Navigasi Rekomendasi: verifikasi mengklik "Lihat Rekomendasi Anggota" membuka `RecommendationsScreen` dengan proyek terpilih.
   - Profil & Edit Profil: verifikasi penambahan sertifikat dengan foto dan deskripsi, serta rendering pratinjau sertifikat di halaman profil.
3. **Regression Tests**:
   - Memastikan seluruh 108 test yang ada tetap lulus 100% setelah penyesuaian navigasi.
   - Menjalankan `flutter analyze` untuk memastikan 0 issues/warnings.

