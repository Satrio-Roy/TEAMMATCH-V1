# Information Architecture (IA) — TeamMatch Mobile

Dokumen ini menyajikan arsitektur informasi (**Information Architecture / IA**) komprehensif untuk aplikasi **TeamMatch Mobile** yang berlokasi di [`D:\KULIAH\semester 5\TeamMatcchapps`](file:///D:/KULIAH/semester%205/TeamMatcchapps). 

Struktur ini disusun dengan meniru format visual hierarki pada gambar referensi:
1. **Root / Puncak:** `TeamMatch Mobile` & Alur `Onboarding / Autentikasi`.
2. **Level 0 (Navbar Tabs - Warna Biru):** 5 tombol navigasi utama: **Beranda**, **Jelajah**, **Rekomendasi**, **Chat**, dan **Profil**.
3. **Level 1 (Section / Fitur Utama - Warna Hijau):** Menu/seksi utama di dalam setiap halaman.
4. **Level 2 (Sub-Fitur / Layar - Warna Kuning/Amber):** Komponen atau sub-layar turunan.
5. **Level 3 (Formulir & Detail - Warna Merah/Koral):** Input data, rincian, dan kartu spesifik.
6. **Level 4 & 5 (Aksi / Modal - Warna Pink/Magenta & Ungu):** Dialog konfirmasi, modal filter, dan aksi responsif.

> [!TIP]
> File visualisasi interaktif mandiri telah dibuat di:
> **[`information_architecture.html`](file:///D:/KULIAH/semester%205/TeamMatcchapps/information_architecture.html)**
> File ini dapat langsung dibuka menggunakan Google Chrome, Microsoft Edge, atau browser apa pun dengan dukungan fitur **Pan & Zoom**, **Pencarian Realtime**, **Filter per Tab**, **Detail Drawer per Komponen**, dan opsi **Cetak / PDF**.

---

## 1. Peta Navigasi Tingkat Tinggi (High-Level Sitemap)

```mermaid
graph TD
    Root["TeamMatch Mobile"] --> Entry["Onboarding & Autentikasi"]
    
    Entry --> Tab1["1. Beranda (Home)"]
    Entry --> Tab2["2. Jelajah (Explore)"]
    Entry --> Tab3["3. Rekomendasi (SAW)"]
    Entry --> Tab4["4. Chat (Inbox)"]
    Entry --> Tab5["5. Profil (Profile Hub)"]

    %% Tab 1: Beranda
    Tab1 --> B1["Header & Profil Mahasiswa"]
    Tab1 --> B2["Pusat Notifikasi (Lonceng)"]
    Tab1 --> B3["Hero Banner PJBL Hub"]
    Tab1 --> B4["Pusat Informasi Lomba"]
    Tab1 --> B5["3 Kotak Aksi Cepat"]
    Tab1 --> B6["Lowongan Proyek Terbaru"]

    %% Tab 2: Jelajah
    Tab2 --> J1["Pencarian Real-time"]
    Tab2 --> J2["Filter Kategori Horizontal"]
    Tab2 --> J3["Filter Lanjutan Modal Sheet"]
    Tab2 --> J4["AppBar Shortcut Proyek Saya"]
    Tab2 --> J5["Feed Daftar Lowongan Proyek"]

    %% Tab 3: Rekomendasi
    Tab3 --> R1["Pemilih Proyek Target Dropdown"]
    Tab3 --> R2["Transparansi 6 Kriteria SAW"]
    Tab3 --> R3["Hasil Perankingan Kandidat"]

    %% Tab 4: Chat
    Tab4 --> C1["Layar Inbox Percakapan"]
    Tab4 --> C2["Ruang Percakapan 1-on-1"]

    %% Tab 5: Profil
    Tab5 --> P1["Header Profil & Identitas"]
    Tab5 --> P2["Baris Statistik IPK & Proyek"]
    Tab5 --> P3["Aksi Edit Profil Saya"]
    Tab5 --> P4["Konten Bio, Skills, Minat, Portofolio"]
    Tab5 --> P5["Koleksi Proyek Tersimpan"]
    Tab5 --> P6["Pengaturan & Demo Hub"]
```

---

## 2. Struktur Detail Setiap Tab Navigasi

### A. Alur Awal: Onboarding & Autentikasi
- **Kode Berkas:** [`lib/features/auth`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/auth)
- **Komponen:**
  1. **`OnboardingScreen` (`/onboarding`):**
     - Slide 1: Temukan Rekan Tim PJBL
     - Slide 2: Rekomendasi SAW Objektif & Transparan
     - Slide 3: Pusat Informasi Lomba Terpadu
     - Tombol "Mulai Sekarang" -> Mengarahkan ke Login
  2. **`LoginScreen` (`/login`):**
     - Input Email & Password Mahasiswa
     - Shortcut Pilihan Akun Demo Cepat (Seed Users)
     - Tombol Masuk Akun
     - Tautan Registrasi Akun Baru
  3. **`RegisterScreen` (`/register`):**
     - Input NIM, Nama Lengkap, Program Studi (TRPL, TRI, TRE, MI), Angkatan, dan Password.

---

### B. Tab 1: Beranda (Home Tab)
- **Kode Berkas:** [`lib/app/presentation/main_shell.dart`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/app/presentation/main_shell.dart)
- **Rute:** `/main` (Index 0)
- **Struktur Turunan:**
  1. **Header & Pengguna:**
     - Greeting sapaan & nama lengkap mahasiswa
     - Avatar foto profil mahasiswa
  2. **Pusat Notifikasi (`/notifications`):**
     - *Banner Peringatan Lomba Segera Ditutup (H-7 / H-3)* -> Tombol "Lihat Katalog Lomba"
     - *Tab Undangan Bergabung* -> Kartu Undangan Masuk -> Tombol "Lihat Undangan" (`/invitations`)
     - *Tab Permintaan Bergabung* -> Kartu Pelamar Proyek -> Tombol "Lihat Permintaan" (`/my-projects`)
  3. **Hero Banner PJBL Hub:**
     - Penjelasan singkat pencarian tim berbasis algoritma SPK SAW yang transparan
     - Tombol CTA pintas "Jelajah Proyek" (berpindah ke Tab 2)
  4. **Pusat Informasi Lomba (Portal Card):**
     - Badge indikator mendesak (`X Mendesak`)
     - Navigasi ke **`CompetitionCatalogScreen` (`/competitions`)**:
       - Search Bar (Judul Lomba & Penyelenggara)
       - Urutkan (Deadline Terdekat, Hadiah Terbesar, Terbaru)
       - Filter Deadline (Semua, Mendesak <7 Hari, Bulan Ini, Tersimpan)
       - Filter Kategori Bidang (UI/UX, Software Dev, Data Science, Business, KTI)
       - Layar Pengingat Saya (`/competition-reminders`): Alarm deadline H-7, H-3, H-1
       - Rincian Lomba (`/competition-detail`): Countdown timer, biaya, hadiah, skill, juknis, toggle pengingat, dan **Tombol "Buat Tim Lomba Ini"** (pre-filled ke formulir proyek)
  5. **3 Kotak Aksi Cepat (Quick Action Shortcuts):**
     - **1. Buat Proyek** -> Membuka `ProjectFormScreen` (`/project-form`)
     - **2. Proyek Saya** -> Membuka `MyProjectsScreen` (`/my-projects`)
     - **3. Undangan Bergabung** -> Membuka `InvitationsScreen` (`/invitations`)
       - Daftar Undangan Masuk
       - Tombol Chat Pengundang (`/chat-room`)
       - Tombol Terima Undangan (Dialog Konfirmasi)
       - Tombol Tolak Undangan (Dialog Konfirmasi)
  6. **Lowongan Proyek Terbaru:**
     - Tombol "Lihat Semua" -> Pintas ke Tab Jelajah
     - Kartu Ringkasan Proyek (`ProjectCard`):
       - Tombol Share (Salin Tautan ke Clipboard)
       - Tombol Bookmark (Simpan ke Profil)
       - Tombol Buka Detail Proyek (`/project-detail`)

---

### C. Tab 2: Jelajah (Discovery Tab)
- **Kode Berkas:** [`lib/features/discovery/presentation/screens/discovery_screen.dart`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/discovery/presentation/screens/discovery_screen.dart)
- **Rute:** `/main` (Index 1)
- **Struktur Turunan:**
  1. **Pencarian Proyek:**
     - Search text field (pencarian real-time pada judul, deskripsi, dan skill)
     - Tombol Clear Query
  2. **Filter Kategori Horizontal:**
     - Chip: Semua, IoT & Lingkungan, EdTech, Healthcare, Artificial Intelligence, Mobile App
  3. **Filter Lanjutan (Modal Bottom Sheet):**
     - Dropdown Target Program Studi (TRPL, TRI, TRE, MI, Semua)
     - Dropdown Target Angkatan (2021 - 2024, Semua)
     - Radio Status Lowongan (Buka / Ditutup / Semua)
     - Tombol Reset & Terapkan Filter
  4. **Aksi AppBar (Shortcut Proyek Saya):**
     - Shortcut AppBar "Proyek Saya" -> [`MyProjectsScreen`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/projects/presentation/screens/my_projects_screen.dart):
       - *Tab Proyek Inisiasi Saya:* Sisa slot, jumlah pelamar, tombol edit, tombol hapus.
       - *Tab Pengajuan Bergabung:*
         - *Permohonan Masuk:* Info pelamar, tombol **Chat Langsung**, tombol **Terima** + catatan opsional, tombol **Tolak** + catatan opsional.
         - *Pengajuan Saya:* Status lamaran, catatan balasan pemilik, tombol batalkan pengajuan.
     > *Catatan Update:* Tombol Floating Action Button (FAB) pembuatan proyek telah disederhanakan dan dipindahkan secara terpusat pada menu **3 Kotak Aksi Cepat di Beranda** (`ProjectFormScreen`), opsi **"Buat Tim Lomba Ini"** pada Detail Lomba, dan dari layar **Proyek Saya**.
  5. **Daftar Lowongan Proyek (Project Feed):**
     - Status views (Loading, Empty Search, Error View)
     - Kartu Lowongan (`ProjectCard`):
       - Poster thumbnail, sisa slot, batas waktu, tag skill
       - Tombol Share (salin tautan) & Tombol Bookmark (simpan)
       - Layar Rincian Proyek ([`ProjectDetailScreen`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/projects/presentation/screens/project_detail_screen.dart)):
         - Banner poster, share & bookmark di AppBar
         - Deskripsi & alokasi kuota per keahlian (Skill Slots)
         - Kartu pemilik proyek & tombol chat langsung
         - Grafik kontribusi bobot SAW proyek
         - Aksi pendaftaran: Modal input pesan motivasi (Tamu), Status pengajuan & batalkan (Pelamar), Kelola pelamar & edit (Pemilik)

---

### D. Tab 3: Rekomendasi (Recommendation Tab - SAW Engine)
- **Kode Berkas:** [`lib/features/recommendations/presentation/screens/recommendations_screen.dart`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/recommendations/presentation/screens/recommendations_screen.dart)
- **Rute:** `/main` (Index 2)
- **Struktur Turunan:**
  1. **Pemilih Proyek Target:**
     - Dropdown proyek PJBL aktif yang dikelola
     - Auto-recalculate perankingan SAW saat proyek berganti
  2. **Transparansi Metode SPK SAW (Notice Banner):**
     - Formula Normalisasi Benefit: $r_{ij} = \frac{x_{ij}}{\max(x_j)}$
     - Formula Preferensi Akhir: $V_i = \sum w_j \cdot r_{ij}$
     - 6 Kriteria Penilaian:
       - $C_1$: Kecocokan Skill (Skill Match)
       - $C_2$: Kecocokan Minat / Topik (Interest Match)
       - $C_3$: Kesesuaian Prodi / Kolaborasi (Study Program Match)
       - $C_4$: Ketersediaan Waktu / Komitmen (Availability)
       - $C_5$: Pengalaman Proyek & Portofolio (Experience)
       - $C_6$: Prestasi Akademik / IPK (GPA Match)
  3. **Hasil Perankingan Kandidat:**
     - Loading SAW & Empty State
     - Kartu Rekomendasi ([`RecommendationCard`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/recommendations/presentation/widgets/recommendation_card.dart)):
       - Badge ranking (#1, #2, #3, ...)
       - Badge persentase: `XX% Kecocokan`
       - Identitas: Nama, Avatar, Prodi, Angkatan, Status Ketersediaan
       - Bar visualisasi kontribusi tiap kriteria SAW
       - Chips keahlian yang cocok
       - Tombol Chat Cepat (Icon Pesan) -> Langsung Buka Chat Room
       - Layar Profil Lengkap Kandidat ([`CandidateProfileScreen`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/recommendations/presentation/screens/candidate_profile_screen.dart)):
         - Header: Avatar, Nama, NIM, Prodi, Angkatan, IPK, Ketersediaan
         - Bio / Deskripsi diri
         - Daftar lengkap keahlian (Skills Tag)
         - Daftar minat & topik proyek (Interests Tag)
         - Daftar tautan portofolio (GitHub, Behance, dll.)
         - Tombol Sticky Bawah: *"Kirim Pesan Privat ke [Nama]"* -> Membuka Chat Room

---

### E. Tab 4: Chat (Inbox & Direct Messaging)
- **Kode Berkas:** [`lib/features/chat/presentation/screens/inbox_screen.dart`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/chat/presentation/screens/inbox_screen.dart)
- **Rute:** `/main` (Index 3)
- **Struktur Turunan:**
  1. **Layar Inbox Percakapan:**
     - Banner edukasi simulasi demo chat 1-on-1 kolaborasi tim
     - Tombol segarkan pesan (AppBar Refresh)
     - Empty state (ajakan memulai obrolan dari tab rekomendasi)
     - Tile Percakapan:
       - Avatar, status online, nama & prodi partner
       - Cuplikan pesan terakhir & timestamp waktu
       - Badge jumlah pesan belum dibaca (Unread Count)
  2. **Ruang Percakapan 1-on-1 ([`ChatRoomScreen`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/chat/presentation/screens/chat_room_screen.dart)):**
     - AppBar partner: Avatar, nama, prodi, dan tombol "Lihat Profil"
     - Banner keterangan sesi lokal chat
     - Timeline aliran pesan:
       - Gelembung pesan masuk (Partner) & waktu
       - Gelembung pesan keluar (User) & status terkirim
     - **Pintasan Balasan Cepat (Quick Reply Chips):**
       - *"Halo! Tertarik kolaborasi di proyek ini?"*
       - *"Bisa diskusi singkat mengenai role & jadwal?"*
       - *"Portofolio kamu sangat pas dengan kriteria kami."*
     - Input area: TextField pesan teks & tombol kirim (Send Icon)

---

### F. Tab 5: Profil (Profile & Settings Hub)
- **Kode Berkas:** [`lib/features/profile/presentation/screens/profile_screen.dart`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/profile/presentation/screens/profile_screen.dart)
- **Rute:** `/main` (Index 4)
- **Struktur Turunan:**
  1. **Header Profil Mahasiswa:**
     - Avatar foto profil / CircleAvatar mahasiswa
     - Nama lengkap & NIM mahasiswa
     - Badge program studi (TRPL/TRI/TRE/MI) & angkatan
     - Badge status ketersediaan (Tersedia / Terbatas / Sibuk)
     - Aksi AppBar:
       - Tombol switch akun demo (Modal Bottom Sheet Ganti Akun)
       - Tombol pengaturan -> `SettingsScreen`
       - Tombol keluar akun -> Dialog konfirmasi logout
  2. **Baris Statistik Mahasiswa (Stats Bar):**
     - Nilai IPK Mahasiswa
     - Jumlah Proyek Inisiasi
     - Jumlah Keahlian (Skills Count)
     - Jumlah Minat (Interests Count)
     - Jumlah Lowongan Tersimpan (Saved Count)
  3. **Aksi Edit Profil ([`EditProfileScreen`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/profile/presentation/screens/edit_profile_screen.dart)):**
     - Avatar Picker (URL foto / pilihan avatar preset mahasiswa)
     - Input bio tentang saya
     - Input nilai IPK (0.00 - 4.00)
     - Dropdown ketersediaan waktu
     - Tag manager keahlian (tambah / hapus skill)
     - Tag manager minat & topik (tambah / hapus minat)
     - Manager link portofolio (tambah / hapus tautan)
     - Tombol simpan perubahan profil
  4. **Informasi Detail & Portofolio:**
     - Seksi Tentang Saya (Bio)
     - Seksi Keahlian (Skills Tag Cloud)
     - Seksi Minat & Topik Proyek (Interests Tag Cloud)
     - Seksi Tautan Portofolio (Daftar tautan eksternal)
  5. **Seksi Lowongan Proyek Tersimpan (Saved Projects):**
     - Badge jumlah proyek tersimpan
     - Empty state panduan menyimpan proyek
     - Daftar kartu proyek yang disimpan:
       - Judul & kategori proyek
       - Sisa kuota slot anggota
       - Tombol hapus dari simpanan (Bookmark Remove)
       - Tombol buka rincian proyek (`/project-detail`)
  6. **Pengaturan & Demo Hub ([`SettingsScreen`](file:///D:/KULIAH/semester%205/TeamMatcchapps/team_match_mobile/lib/features/settings/presentation/screens/settings_screen.dart)):**
     - Seksi Profil Mahasiswa Aktif
     - Seksi Demo Switcher (Beralih antar akun mahasiswa preset)
     - Manajemen Sesi: Tombol "Reset Data Demo" ke seed awal
     - Seksi Tentang Aplikasi: Engine SPK SAW, Clean Feature-First Architecture, Kesiapan REST API Laravel & MySQL
     - Tombol Logout

---

## 3. Fitur Utama File HTML Interaktif

File [`information_architecture.html`](file:///D:/KULIAH/semester%205/TeamMatcchapps/information_architecture.html) yang dihasilkan memuat:
1. **Representasi Visual Sesuai Contoh Gambar:**
   - Bentukan pil/kapsul dengan palet warna bergradasi sesuai kedalaman hierarki (Level 0: Biru, Level 1: Hijau, Level 2: Amber, Level 3: Merah, Level 4: Pink, Level 5: Ungu).
   - Garis penghubung ortogonal presisi (garis siku tegak & mendatar tanpa tumpang tindih).
2. **Interaktivitas Canvas:**
   - **Pan & Zoom:** Geser kanvas bebas dengan drag mouse/touchpad dan scroll roda mouse untuk zoom in/out.
   - **Tombol Pintas Navigasi:** Zoom In (+), Zoom Out (−), Reset 1:1, dan Fit Layar otomatis.
3. **Pencarian & Filter Cepat:**
   - **Pencarian Real-time:** Mengetik kata kunci (contoh: *SAW*, *Lomba*, *Chat*, *Bookmark*, *Prodi*) langsung menyorot (*highlight*) elemen terkait dan meredupkan elemen lainnya.
   - **Filter per Tab:** Memfokuskan tampilan hanya pada tab pilihan (*Beranda*, *Jelajah*, *Rekomendasi*, *Chat*, *Profil*, atau *Semua Tab*).
4. **Side Drawer Inspector:**
   - Mengklik elemen apa pun pada diagram membuka laci rincian di sisi kanan yang menampilkan deskripsi fungsi, rute Flutter, file kode sumber, dan daftar sub-komponen.
5. **Mode Tampilan Ganda:**
   - Tombol toggle untuk beralih antara **Diagram Pohon (Tree View)** dan **Multi-Kolom (Column Card View)**.
6. **Ekspor & Cetak:**
   - Tombol **Cetak / PDF** dengan stylesheet ramah cetak (`@media print`).
