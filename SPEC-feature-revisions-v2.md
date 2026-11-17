# SPEC: Feature Revisions V2 (Multi-Screen Enhancements)

## 1. Overview & Objectives
Dokumen ini mendefinisikan spesifikasi fungsional untuk 5 revisi menyeluruh di berbagai modul aplikasi TeamMatch Mobile:
1. **Form Buat Lowongan Proyek**: Penambahan field poster/pamflet proyek (opsional) dengan visual preview, dan tampil di detail proyek.
2. **Proyek Saya & Pengajuan**:
   - Pemindahan manajemen pelamar bergabung (Terima / Tolak) dari `ProjectDetailScreen` ke `MyProjectsScreen` (Tab Pengajuan Bergabung).
   - Penambahan tombol **Chat Langsung** ke pelamar.
   - Dialog konfirmasi aksi Terima/Tolak dengan input deskripsi/catatan penjelasan (opsional).
3. **Profil Mahasiswa**: Penambahan fitur upload/ganti foto profil (avatar) di `EditProfileScreen`.
4. **Rekomendasi Anggota Tim**: Penggantian label badge "Skor SAW" menjadi **"Kecocokan"**.
5. **Beranda**: Penghapusan kartu/seksi "Status Sistem & Engine".

---

## 2. Detailed Specifications by Module

### A. Poster/Pamflet pada Lowongan Proyek
- **Domain (`Project`):**
  - Tambah field `final String? posterUrl;`
  - Update `toJson` (`poster_url`), `fromJson`, dan `copyWith`.
- **Formulir (`ProjectFormScreen`):**
  - Section baru "Poster / Pamflet Proyek (Opsional)" di atas atau setelah deskripsi proyek.
  - Opsi: Memasukkan URL gambar atau memilih dari Galeri Template Poster PJBL.
  - Menampilkan thumbnail/preview visual langsung ketika posterUrl terisi, beserta tombol hapus/ganti.
- **Tampilan Detail (`ProjectDetailScreen`):**
  - Jika proyek memiliki `posterUrl`, tampilkan banner/poster visual proporsional di header detail proyek.

### B. Manajemen Pengajuan Bergabung & Chat Langsung
- **Domain (`JoinRequest`):**
  - Tambah field `final String? responseNote;` (catatan/alasan tanggapan pemilik).
  - Update `toJson` (`response_note`), `fromJson`, dan `copyWith`.
- **Layar Proyek Saya & Pengajuan (`MyProjectsScreen`):**
  - Pada tab "Pengajuan Bergabung", sediakan tab/selector filter:
    - **Permohonan Masuk**: Daftar mahasiswa yang mendaftar ke proyek yang dibuat oleh user saat ini.
    - **Pengajuan Saya**: Daftar permohonan yang diajukan oleh user ke proyek milik orang lain.
  - Kartu Permohonan Masuk:
    - Menampilkan nama pemohon, avatar/initial, program studi, pesan permohonan, tanggal pengajuan, dan status.
    - Tombol **"Chat Langsung"**: Memanggil `chatProvider.openChatWith(studentId)` dan mengarahkan langsung ke `AppRoutes.chatRoom`.
    - Tombol **"Terima"** & **"Tolak"** (untuk permohonan pending).
- **Dialog Tanggapan Pengajuan (Terima / Tolak):**
  - Menampilkan dialog konfirmasi dengan `TextField` multi-line: *"Catatan / Alasan Penjelasan (Opsional)"*.
  - Pemilik dapat menyimpan catatan penjelasan ini, yang disimpan ke `JoinRequest.responseNote`.
  - Jika permohonan sudah berstatus diterima/ditolak dan memiliki `responseNote`, tampilkan catatan tersebut di kartu pengajuan.
- **Pembersihan Detail Proyek (`ProjectDetailScreen`):**
  - Hapus kartu aksi inline terima/tolak pelamar di bagian bawah.
  - Untuk pemilik proyek, sediakan ringkasan jumlah permohonan masuk dengan tombol CTA ke halaman pengajuan.

### C. Upload / Ganti Foto Profil Mahasiswa
- **Domain (`StudentProfile`):**
  - Tambah field `final String? avatarUrl;`
  - Update `toJson` (`avatar_url`), `fromJson`, dan `copyWith`.
- **Layar Edit Profil (`EditProfileScreen`):**
  - Tampilkan avatar lingkaran besar di bagian atas form dengan badge tombol kamera / galeri.
  - Saat ditekan, buka dialog/bottom sheet pemilihan foto:
    - Memasukkan URL foto profil.
    - Memilih dari preset avatar profil mahasiswa.
  - Tampilkan preview instan dan simpan perubahan melalui `ProfileProvider`.
- **Tampilan Profil (`ProfileScreen`):**
  - Header profil menampilkan `NetworkImage` / `CircleAvatar` jika `avatarUrl` terisi.

### D. Rekomendasi Anggota Tim: "Skor SAW" -> "Kecocokan"
- Di `recommendation_card.dart`, ganti teks label di bawah nilai persentase dari `'Skor SAW'` menjadi `'Kecocokan'`.
- Sesuaikan pengujian widget terkait agar memverifikasi label baru.

### E. Beranda: Hapus "Status Sistem & Engine"
- Hapus header teks `'Status Sistem & Engine'` dan Card status ringkas di `main_shell.dart`.

---

## 3. Verification & Quality Acceptance
- `flutter analyze`: 0 errors, 0 warnings.
- `flutter test`: 100% test lulus, termasuk test baru untuk skenario permohonan masuk, chat langsung dari pengajuan, foto profil, dan poster proyek.
