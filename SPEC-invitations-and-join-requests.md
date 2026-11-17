# SPEC: Revamping Undangan Bergabung & Permintaan Bergabung

## 1. Objective & Scope

Pengguna menginginkan perombakan alur **Undangan Bergabung** dan **Permintaan Bergabung** di aplikasi TeamMatch:
1. **Halaman Beranda**:
   - Menambahkan tombol pintasan (*capsule pill*) **Permintaan Bergabung** di samping tombol **Undangan Bergabung**.
   - Beranda kini memiliki 4 tombol pintasan yang rapi, compact, dan responsif.
2. **Halaman Undangan Bergabung (`AppRoutes.invitations`)**:
   - Memiliki 2 tab:
     - **Tab 1: Undangan Masuk** (POV: Mahasiswa yang diundang ke proyek orang lain):
       - Nama projek
       - Role yang ditawarkan
       - Nama pengundang
       - Teks pesan undangan
       - Tombol: `Detail Proyek`, `Chat Pengundang`, `Tolak` (dengan dialog alasan opsional), dan `Terima`.
     - **Tab 2: Undangan Keluar** (POV: Mahasiswa/ketua yang mengundang rekan ke proyeknya):
       - Nama projek
       - Nama mahasiswa yang diajukan undangan
       - Role yang ditawarkan
       - Status undangan: Diterima (`accepted`), Ditolak (`declined`), Menunggu (`pending`)
       - Tombol: `Chat` dan `Lihat Profil`.
3. **Halaman Permintaan Bergabung (`AppRoutes.joinRequests`)**:
   - Halaman baru dengan 2 tab:
     - **Tab 1: Permintaan Masuk** (POV: Pemilik proyek menerima lamaran dari mahasiswa lain):
       - Nama projek
       - Nama pelamar
       - Role yang dilamar
       - Pesan lamaran
       - Tombol: `Lihat Profil`, `Chat`, `Tolak` (dengan dialog alasan opsional), dan `Terima`.
     - **Tab 2: Permintaan Keluar** (POV: Mahasiswa yang melamar ke proyek orang lain):
       - Nama projek
       - Role yang dilamar
       - Status lamaran: Menunggu, Diterima, Ditolak (jika ditolak, ada tampilan alasan/catatan penolakan)
       - Tombol: `Detail Proyek` dan `Chat`.
4. **Penyesuaian Halaman Notifikasi (`AppRoutes.notifications`)**:
   - Tab Undangan Bergabung mengarahkan ke `AppRoutes.invitations`.
   - Tab Permintaan Bergabung mengarahkan ke `AppRoutes.joinRequests`.

---

## 2. Data Models & State Management

### 2.1 ProjectInvitation
- Menambahkan field:
  - `invitedStudentName`: Nama mahasiswa yang diundang (untuk kemudahan display di tab Undangan Keluar).
  - `declineReason`: Catatan alasan saat undangan ditolak (opsional).

### 2.2 JoinRequest
- Menambahkan / memastikan field:
  - `roleApplied`: Role spesifik yang dilamar (default `'Anggota Tim'` jika null).
  - `responseNote`: Catatan alasan jika lamaran ditolak.

### 2.3 InvitationProvider & Repository
- Menambahkan metode:
  - `getSentInvitations(String inviterStudentId)`: Mengambil daftar undangan yang dikirimkan oleh user.
  - Update `respondToInvitation(invitationId, status, {String? declineReason})`.

### 2.4 ProjectProvider
- Sudah memiliki `_incomingJoinRequests` dan `_myJoinRequests`.
- Memastikan `fetchIncomingJoinRequests(studentId)` dan `fetchUserJoinRequests(studentId)` memuat data dengan benar dan responsif.

---

## 3. UI/UX Design

- **Font**: Konsisten menggunakan **Inter** (`AppTypography`).
- **Capsule Pill di Beranda**:
  - `Buat Proyek`: Hijau pastel (`#E8FDF0`)
  - `Proyek Saya`: Biru pastel (`#E0F2FE`)
  - `Undangan Bergabung`: Ungu pastel (`#F3E8FF`)
  - `Permintaan Bergabung`: Amber pastel (`#FEF3C7` / border `#FDE68A`, icon `#FCD34D`, text `#92400E`)
- **Card Design**:
  - Border lembut, rounded `16-20px`, surface putih bersih dengan elevasi modern.
  - Status chips warna semantik:
    - Menunggu: Amber
    - Diterima: Hijau
    - Ditolak: Merah (disertai quote container untuk alasan penolakan).
  - Tombol aksi jelas dan tidak saling menabrak (*scrollable action rows* atau *grid actions*).

---

## 4. Verification Plan

1. Unit & Widget Tests:
   - Tes navigasi tombol pintasan `home_shortcut_join_requests` di Beranda.
   - Tes 2 tab di `InvitationsScreen` (Undangan Masuk & Undangan Keluar).
   - Tes aksi Terima & Tolak dengan alasan di `InvitationsScreen`.
   - Tes 2 tab di `JoinRequestsScreen` (Permintaan Masuk & Permintaan Keluar).
   - Tes aksi Terima & Tolak dengan alasan di `JoinRequestsScreen`.
   - Tes integrasi `NotificationsScreen` membuka layar terkait.
2. Analisis Statis: `flutter analyze` dengan 0 issues.
3. Seluruh suite pengujian: 100% lolos (green).
