# SPEC: Restrukturisasi Halaman "Proyek Saya" (My Projects)

## 1. Problem Statement & Motivation
Pada versi sebelumnya, halaman `MyProjectsScreen` memiliki dua tab:
1. *Proyek Inisiasi Saya*
2. *Pengajuan Bergabung* (Permohonan Masuk & Pengajuan Saya).

Namun, pada revisi terbaru telah dibuat halaman pintasan mandiri di Beranda yaitu **"Permintaan Bergabung"** (`JoinRequestsScreen`) dan **"Undangan Bergabung"** (`InvitationsScreen`). Hal ini menyebabkan duplikasi alur UX di mana pengelolaan pelamar ada di dua tempat berbeda. Selain itu, mahasiswa tidak memiliki tempat untuk melihat proyek milik orang lain di mana ia telah resmi bergabung sebagai anggota tim.

## 2. Objective & Scope
- **Menghapus redundansi** tab pengajuan bergabung dari `MyProjectsScreen`.
- **Merestrukturisasi tab** pada `MyProjectsScreen` menjadi dua pilar peran mahasiswa:
  1. **Tab 1: Proyek Inisiasi Saya (Sebagai Ketua / Inisiator)**
  2. **Tab 2: Proyek yang Saya Ikuti (Sebagai Anggota Tim / Kolaborator)**
- **Memperkaya informasi & aksi pada masing-masing tab:**
  - **Tab 1 (Inisiator)**: Judul proyek, kategori, progres kuota slot (terisi / total), daftar anggota tim yang bergabung beserta badge role, status buka/tutup lowongan, tombol edit proyek, tombol tutup/buka lowongan, tombol detail proyek, dan pintasan indikator pelamar masuk ke `JoinRequestsScreen`.
  - **Tab 2 (Anggota Tim)**: Judul proyek, nama inisiator/pemilik proyek, badge role mahasiswa pada proyek tersebut ("Role Anda: [Role]"), daftar rekan tim lainnya, tombol detail proyek, tombol chat dengan ketua tim (`ChatRoom`), dan opsi keluar dari tim secara sopan dengan konfirmasi dialog.
- Menambahkan getter/metode pendukung pada `ProjectProvider`: `joinedProjects`, `fetchJoinedProjects`, `leaveProject`.
- Memperbarui data mock `MockSeedData` agar mahasiswa default (`student-1`, Ahmad Fauzan) memiliki data di kedua tab (`proj-1` di Tab Inisiasi, `proj-3` di Tab Ikuti).

## 3. User Experience & Screen Design

### A. Header & Tab Navigation
- Judul AppBar: `Proyek Saya`
- Tab Bar:
  - Tab 1: `Inisiasi Saya ([count])`
  - Tab 2: `Diikuti ([count])`
- FloatingActionButton / Action: `Buat Proyek`

### B. Tab 1: Proyek Inisiasi Saya (Sebagai Ketua)
- Jika kosong: `EmptyView` dengan ajakan inisiasi proyek baru.
- Jika ada proyek: Kartu proyek komprehensif menampilkan:
  - Status lowongan (Badge Terbuka / Ditutup).
  - Judul proyek, kategori, dan batas waktu.
  - Progres keterisian tim: `X dari Y Anggota Terkumpul`.
  - Daftar anggota tim yang sudah bergabung (avatar, nama, badge role).
  - Baris aksi:
    - Tombol `Detail Proyek`
    - Tombol `Edit`
    - Tombol `Tutup/Buka Lowongan`
    - Jika ada pelamar menunggu: Badge pintasan `Lihat X Pelamar Masuk` mengarah ke `AppRoutes.joinRequests`.

### C. Tab 2: Proyek yang Saya Ikuti (Sebagai Anggota)
- Jika kosong: `EmptyView` ("Belum Mengikuti Proyek", dengan tombol aksi `Jelajah Proyek`).
- Jika ada proyek: Kartu kolaborasi menampilkan:
  - Nama Inisiator / Ketua Proyek.
  - Judul proyek & kategori.
  - Highlight peran mahasiswa: Badge berwarna `Role Anda: [Role]`.
  - Rekan tim lain yang tergabung.
  - Baris aksi:
    - Tombol `Detail Proyek`
    - Tombol `Chat Ketua`
    - Tombol `Keluar dari Tim` (memunculkan dialog konfirmasi).

## 4. Verification & Testing
- Unit & Widget Test di `test/features/my_projects_restructure_test.dart`:
  - Verifikasi kedua tab (`Inisiasi Saya` dan `Diikuti`) muncul dengan benar.
  - Verifikasi proyek inisiasi menampilkan informasi slot, anggota, dan tombol aksi.
  - Verifikasi proyek yang diikuti menampilkan role pengguna, nama ketua, dan tombol chat/detail.
  - Verifikasi alur keluar dari tim memunculkan konfirmasi dialog.
- `flutter analyze` 0 issues.
- `flutter test` 100% green.
- Rebuild APK release `TeamMatch-v1.0.apk`.
