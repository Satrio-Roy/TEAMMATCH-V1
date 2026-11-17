# SPEC: Fitur Like & Simpan Lowongan Proyek (Saved Projects in Profile)

## 1. Objective & Problem Statement
- **Kebutuhan Pengguna:** Mahasiswa ingin dapat menyukai (*like*) dan menandai/menyimpan (*bookmark*) lowongan proyek PJBL yang diminati dari daftar lowongan (halaman Jelajah & Detail Proyek), agar dapat ditinjau kembali di kemudian hari tanpa harus mencari ulang dari awal.
- **Tujuan:** 
  1. Memberikan interaksi sosial dan penandaan cepat (*Like* & *Bookmark*) pada kartu proyek (`ProjectCard`) dan detail proyek (`ProjectDetailScreen`).
  2. Menyediakan seksi khusus pada halaman Profil Mahasiswa (`ProfileScreen`) yang menampilkan seluruh daftar lowongan proyek yang telah disimpan, lengkap dengan opsi buka detail dan kelola simpanan.

---

## 2. Capability & Scope

### 2.1 Domain & Data Layer
- **Model `Project`:**
  - Tambahkan atribut `likesCount` (int, default `0`).
  - Tambahkan serialisasi `likes_count` di `toJson()` dan `fromJson()`.
  - Tambahkan atribut `likesCount` pada method `copyWith()`.
- **Relasi Simpan & Like di Repository (`ProjectRepository` & `MockProjectRepository`):**
  - Penyimpanan status *like* berbasis `studentId` dan `projectId` (mencegah duplikasi like oleh akun yang sama).
  - Penyimpanan status *bookmark/simpan* berbasis `studentId` dan `projectId`.
  - Method antarmuka baru:
    ```dart
    Future<bool> toggleLikeProject({required String projectId, required String studentId});
    Future<bool> toggleBookmarkProject({required String projectId, required String studentId});
    Future<List<Project>> getSavedProjects({required String studentId});
    Future<bool> isProjectLiked({required String projectId, required String studentId});
    Future<bool> isProjectBookmarked({required String projectId, required String studentId});
    ```
- **State Management (`ProjectProvider`):**
  - Menyimpan `Set<String> _likedProjectIds` dan `Set<String> _bookmarkedProjectIds` untuk mahasiswa yang sedang aktif login.
  - Getter:
    - `List<Project> get savedProjects`: daftar proyek yang disimpan oleh mahasiswa aktif.
    - `bool isProjectLiked(String projectId)`
    - `bool isProjectBookmarked(String projectId)`
  - Action methods:
    - `Future<void> toggleLike(String projectId, String studentId)`
    - `Future<void> toggleBookmark(String projectId, String studentId)`
    - `Future<void> loadSavedStatus(String studentId)`

---

## 3. UI & Interaction Design

### 3.1 Kartu Proyek (`ProjectCard`)
- Menambahkan baris interaksi di bagian bawah kartu:
  - Tombol **Like**: Ikon `Icons.favorite` (merah menyala saat aktif) atau `Icons.favorite_border` (abu-abu saat nonaktif) + teks jumlah like.
  - Tombol **Bookmark / Simpan**: Ikon `Icons.bookmark` (biru primer saat tersimpan) atau `Icons.bookmark_border` (abu-abu saat belum tersimpan).
  - Touch target minimal 48x48 dp.
  - Klik pada tombol Like / Bookmark tidak memicu navigasi detail kartu (`gesture isolation`).

### 3.2 Halaman Detail Proyek (`ProjectDetailScreen`)
- Menambahkan tombol aksi Like & Bookmark pada AppBar:
  - Mahasiswa dapat langsung menyukai dan menyimpan lowongan dari dalam layar detail.
  - Menampilkan feedback visual instan berupa SnackBar: *"Proyek disimpan ke Profil"* atau *"Proyek dihapus dari simpanan"*.

### 3.3 Halaman Profil Mahasiswa (`ProfileScreen`)
- **Stats Row Update:**
  - Menambahkan item ringkas statistik `Tersimpan` (misal: `3 Tersimpan`) di samping IPK dan Proyek PJBL.
- **Seksi Terdedikasi "Lowongan Proyek Tersimpan":**
  - Kartu section dengan judul *"Proyek Tersimpan"* dan ikon bookmark.
  - Jika belum ada proyek yang disimpan: menampilkan tampilan kosong (*Empty State*) yang informatif dengan ajakan *"Belum ada proyek yang disimpan. Jelajahi lowongan proyek dan tekan ikon bookmark untuk menyimpannya di sini"* + tombol pintas *"Jelajah Lowongan"*.
  - Jika ada proyek yang disimpan: menampilkan daftar kartu ringkas proyek yang disimpan, dengan informasi judul, kategori, jumlah slot, tombol langsung buka detail, dan tombol hapus dari simpanan.

---

## 4. Testing Strategy

1. **Unit Tests (`test/features/projects/` & `test/repositories/`):**
   - Verifikasi `Project.copyWith()` dengan `likesCount`.
   - Verifikasi `MockProjectRepository`:
     - Toggle like menambah / mengurangi counter `likesCount` dan status liked per mahasiswa.
     - Toggle bookmark menambah / menghapus proyek dari daftar `getSavedProjects()`.
     - Pengujian isolasi antar mahasiswa (like mahasiswa A tidak mengubah status like mahasiswa B).
   - Verifikasi `ProjectProvider`:
     - Reaktivitas state saat like atau bookmark ditekan.
     - Getter `savedProjects` mengembalikan list proyek yang tepat.
2. **Widget Tests (`test/features/profile_flow_test.dart` & `test/features/project_flow_test.dart`):**
   - Menekan tombol bookmark di `ProjectCard` mengubah ikon menjadi tersimpan.
   - Buka `ProfileScreen`, pastikan proyek yang baru disimpan muncul di seksi *"Proyek Tersimpan"*.
   - Menghapus bookmark dari `ProfileScreen` memperbarui tampilan seketika.

---

## 5. Boundaries

- **Always:**
  - Pertahankan sound null-safety 100%.
  - Touch target minimal 48x48 dp.
  - Sediakan feedback SnackBar saat user menyimpan/menyukai proyek.
  - Sediakan Empty State yang jelas di Profil jika belum ada proyek tersimpan.
- **Ask First:**
  - Mengubah struktur database backend atau menambahkan package pihak ketiga.
- **Never:**
  - Menghapus atau merusak kalkulasi SPK SAW yang sudah berjalan.
  - Mengabaikan analyze warning atau membiarkan test gagal.

---

## 6. Success Criteria

1. Pengguna dapat menekan tombol Like di kartu proyek dan detail proyek, counter bertambah, dan ikon berubah merah.
2. Pengguna dapat menekan tombol Simpan/Bookmark di kartu proyek dan detail proyek, ikon berubah menjadi aktif.
3. Halaman Profil Mahasiswa menampilkan seksi "Proyek Tersimpan" yang memuat seluruh lowongan proyek yang disimpan.
4. Pengguna dapat membuka detail proyek atau membatalkan simpanan langsung dari halaman Profil.
5. `flutter test` lulus 100%.
6. `flutter analyze` 0 issues.
