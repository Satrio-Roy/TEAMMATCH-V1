# SPEC-mobile-request-and-invitation-detail-screens.md
# Spesifikasi Teknis: Detail Permintaan & Undangan Bergabung, Navigasi Lomba Mendesak, dan Ikon Tanda Seru

---

## 1. Ringkasan Kebutuhan Pengguna

1. **Halaman Permintaan Bergabung (Permintaan Masuk) & Pemindahan Tombol Aksi:**
   - Tombol-tombol aksi pada kartu "Permintaan Masuk" (`Lihat Profil`, `Chat`, `Tolak`, `Terima`) dipindahkan ke dalam halaman detail tersendiri (`JoinRequestDetailScreen`).
   - Kartu pada daftar utama hanya menampilkan ringkasan ringkas dan satu tombol jelas: **`Lihat Detail`**.
   - Di dalam halaman `JoinRequestDetailScreen`:
     - Menampilkan informasi lengkap proyek (seperti halaman jelajah / `ProjectDetailScreen`: judul, kategori, deskripsi lengkap, keahlian yang dibutuhkan, slot tim, dll).
     - Menampilkan profil pelamar dan pesan pengajuan pelamar.
     - Aksi lengkap:
       - **Chat Pelamar**: membuka percakapan chat langsung dengan pelamar.
       - **Tolak**: membuka dialog konfirmasi dengan kolom input teks alasan penolakan.
       - **Terima**: membuka dialog konfirmasi dengan opsi pesan sambutan/konfirmasi teks.

2. **Halaman Undangan Bergabung (Undangan Masuk) & Pemindahan Tombol Aksi:**
   - Sama seperti permintaan masuk, tombol-tombol aksi pada kartu "Undangan Masuk" (`Detail Proyek`, `Chat Pengundang`, `Tolak`, `Terima`) dipindahkan ke dalam halaman detail tersendiri (`InvitationDetailScreen`).
   - Kartu pada daftar undangan masuk hanya menampilkan satu tombol jelas: **`Lihat Detail`**.
   - Di dalam halaman `InvitationDetailScreen`:
     - Menampilkan informasi lengkap proyek (seperti halaman jelajah).
     - Menampilkan role yang ditawarkan, info pengundang, dan pesan undangan.
     - Aksi lengkap:
       - **Chat Pengundang**: membuka ruang obrolan dengan pengundang.
       - **Tolak**: dialog konfirmasi dengan kolom input alasan penolakan.
       - **Terima**: dialog konfirmasi dengan kolom input respon penerimaan.

3. **Banner Lomba Mendesak di Halaman Beranda Langsung ke Rincian Kompetisi:**
   - Ketika pengguna mengetuk kotak/banner lomba darurat (spotlight lomba yang mendekati tenggat deadline) di bagian Pusat Informasi Lomba pada Beranda (`MainShell`), sistem langsung membuka layar rincian kompetisi (`CompetitionDetailScreen`) untuk lomba paling mendesak tersebut (`topUrgent`), bukan membuka katalog umum.

4. **Penggantian Logo Api Menjadi Tanda Seru pada Filter Mendesak di Pusat Informasi Lomba:**
   - Mengganti ikon api (`Icons.local_fire_department_rounded`) pada chip filter "Mendesak (< 7 Hari)" di `CompetitionCatalogScreen` menjadi ikon tanda seru modern (`Icons.priority_high_rounded`).

---

## 2. Arsitektur & Rincian Teknis

### 2.1 Router & Navigasi (`team_match_mobile/lib/app/router.dart` & `app.dart`)
- Tambahkan rute baru:
  - `AppRoutes.joinRequestDetail = '/join-request-detail'`
  - `AppRoutes.invitationDetail = '/invitation-detail'`
- Konfigurasi generator route di `team_match_mobile/lib/app/app.dart` untuk menerima parameter objek `JoinRequest` dan `ProjectInvitation`.

### 2.2 `JoinRequestDetailScreen` (`team_match_mobile/lib/features/projects/presentation/screens/join_request_detail_screen.dart`)
- Menerima argumen: `JoinRequest req`.
- Mengambil data `Project` terkait via `ProjectProvider.findProjectById(req.projectId)`.
- Mengambil data profil pelamar via `ProfileProvider`.
- Menampilkan:
  - Header Appbar dengan judul `Detail Permintaan Masuk`.
  - Kartu Profil Pelamar (avatar, nama, prodi, angkatan, role yang dilamar, dan kutipan pesan pengajuan).
  - Status badge (Menunggu Respon, Diterima, Ditolak).
  - Kartu Detail Proyek Lengkap: Kategori, Judul, Deskripsi Lengkap, Tag Keahlian, Target Audiens/Prodi, dan Kebutuhan Anggota Tim.
  - Sticky Bottom Action Bar:
    - Tombol `Chat Pelamar` (`Icons.chat_bubble_outline_rounded`).
    - Jika status masih `pending`: Tombol `Tolak` (merah dengan dialog input alasan) dan `Terima` (hijau dengan dialog konfirmasi & pesan).
    - Jika sudah direspon: Menampilkan banner status hasil keputusan.

### 2.3 `InvitationDetailScreen` (`team_match_mobile/lib/features/projects/presentation/screens/invitation_detail_screen.dart`)
- Menerima argumen: `ProjectInvitation inv`.
- Mengambil data `Project` terkait via `ProjectProvider.findProjectById(inv.projectId)`.
- Mengambil data profil pengundang via `ProfileProvider`.
- Menampilkan:
  - Header Appbar dengan judul `Detail Undangan Proyek`.
  - Kartu Pengundang & Penawaran (pengundang, role ditawarkan, pesan ajakan).
  - Status badge (Menunggu Respon, Diterima, Ditolak).
  - Kartu Detail Proyek Lengkap: Kategori, Judul, Deskripsi Lengkap, Tag Keahlian, Anggota Tim.
  - Sticky Bottom Action Bar:
    - Tombol `Chat Pengundang` (`Icons.chat_bubble_outline_rounded`).
    - Jika status masih `pending`: Tombol `Tolak` (merah dengan dialog input alasan) dan `Terima` (hijau dengan dialog konfirmasi & pesan).

### 2.4 Perbaruan `JoinRequestsScreen` & `InvitationsScreen`
- Di kartu daftar "Permintaan Masuk" (`JoinRequestsScreen`), hapus baris 4 tombol dan ganti dengan:
  - Tombol tunggal: `Lihat Detail` (membuka `AppRoutes.joinRequestDetail`).
- Di kartu daftar "Undangan Masuk" (`InvitationsScreen`), hapus baris 4 tombol dan ganti dengan:
  - Tombol tunggal: `Lihat Detail` (membuka `AppRoutes.invitationDetail`).

### 2.5 Perbaruan Banner Beranda (`main_shell.dart`)
- Pada bagian spotlight lomba paling mendesak (`if (compProv.urgentCompetitions.isNotEmpty)`), bungkus kontainer spotlight dengan `InkWell(onTap: () => Navigator.of(context).pushNamed(AppRoutes.competitionDetail, arguments: topUrgent))`.

### 2.6 Perbaruan Ikon Filter Mendesak (`competition_catalog_screen.dart`)
- Ubah `Icons.local_fire_department_rounded` menjadi `Icons.priority_high_rounded`.

---

## 3. Rencana Pengujian
1. Verifikasi tap pada spotlight lomba mendesak di Beranda membuka `CompetitionDetailScreen`.
2. Verifikasi icon chip filter Mendesak adalah tanda seru (`Icons.priority_high_rounded`).
3. Verifikasi kartu Undangan Masuk dan Permintaan Masuk bersih dengan satu tombol `Lihat Detail`.
4. Verifikasi `InvitationDetailScreen` dan `JoinRequestDetailScreen` menampilkan detail proyek lengkap, chat, tolak dengan input alasan, dan terima.
5. Verifikasi semua 139+ tests lolos hijau dan bebas overflow.

