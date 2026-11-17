# Task List: Portal Web Mahasiswa TeamMatch (Frontend Web Application)

## Slice 1: Foundation Projek & CSS Tokens
- [x] **Task 1.1**: Setup struktur aplikasi Frontend di `team_match_web/` dengan Vite + React + TypeScript murni.
  - Acceptance: Folder `team_match_web/` terisi skeleton Vite React TS tanpa Tailwind, siap dijalankan.
  - Verify: `npm run build` berhasil tanpa error.
  - Files: `team_match_web/package.json`, `team_match_web/vite.config.ts`, `team_match_web/index.html`
- [x] **Task 1.2**: Definisi Type Contract & Mock Seed Data (100% sinkron Flutter).
  - Acceptance: 6 profil mahasiswa (Ahmad, Siti, Budi, Dewi, Reza, Nabila), 4 proyek, 4 lamaran, 2 undangan, 4 lomba, dan percakapan chat.
  - Verify: Data TypeScript teruji dan terhubung ke Context.
  - Files: `team_match_web/src/types/index.ts`, `team_match_web/src/data/mockSeedData.ts`
- [x] **Task 1.3**: Susun token CSS baku di `src/index.css` memetakan `AppColors` Flutter & tipografi Inter.
  - Acceptance: Variabel warna Cobalt `#2563EB`, background `#F4F7FB`, atmospheric radiant gradient, rounded card 20px, dan stadium pill buttons.
  - Verify: Tampilan visual web identik 100% dengan mobile Flutter.
  - Files: `team_match_web/src/index.css`

---

## Slice 2: Layout Master, Navbar & State Context
- [x] **Task 2.1**: Buat master layout & Navbar responsif (`Navbar.tsx` & `App.tsx`).
  - Acceptance: Memuat top navbar desktop, profil mahasiswa aktif, lonceng notifikasi (dengan badge indikator merah), quick demo account switcher, dan responsive floating dock.
  - Verify: Navigasi antar tab berjalan mulus tanpa page reload.
  - Files: `team_match_web/src/components/Navbar.tsx`, `team_match_web/src/App.tsx`
- [x] **Task 2.2**: Implementasikan Global State & Switcher Akun Demo Mahasiswa (`AppContext.tsx`).
  - Acceptance: Pengguna dapat beralih peran ke 6 akun mahasiswa instan dengan reactivity penuh.
  - Verify: Header, avatar, dan data ter-update seketika saat beralih akun.
  - Files: `team_match_web/src/context/AppContext.tsx`

---

## Slice 3: Beranda (Home) & Pusat Informasi Lomba
- [x] **Task 3.1**: Implementasikan Layar Beranda (`HomeView.tsx`).
  - Acceptance: Greeting extra bold w800, announcement pill, hero card PJBL Hub, 3 kotak aksi cepat (Buat Proyek, Proyek Saya, Undangan Bergabung + Pelamar Masuk), dan feed proyek terbaru dengan tombol Share & Bookmark.
  - Verify: Tampil identik dengan mobile home view.
  - Files: `team_match_web/src/views/HomeView.tsx`
- [x] **Task 3.2**: Implementasikan Katalog Lomba & Detail Lomba (`CompetitionsView.tsx`, `CompetitionDetailModal.tsx`).
  - Acceptance: Pencarian lomba, filter deadline mendesak (<7 hari), detail lomba dengan countdown timer & tombol aksi "Buat Tim Lomba Ini".
  - Verify: Klik "Buat Tim Lomba Ini" otomatis membuka form buat proyek dengan judul lomba terisi.
  - Files: `team_match_web/src/views/CompetitionsView.tsx`, `team_match_web/src/components/CompetitionDetailModal.tsx`

---

## Slice 4: Jelajah Proyek (Discovery) & Detail Proyek
- [x] **Task 4.1**: Implementasikan Layar Jelajah Proyek (`DiscoveryView.tsx`).
  - Acceptance: Search realtime, filter chip kategori horizontal, filter dialog modal (prodi, angkatan, status), dan feed kartu proyek.
  - Verify: Search dan filter menyaring proyek secara instan.
  - Files: `team_match_web/src/views/DiscoveryView.tsx`, `team_match_web/src/components/ProjectCard.tsx`
- [x] **Task 4.2**: Implementasikan Layar Detail Proyek (`ProjectDetailModal.tsx`).
  - Acceptance: Alokasi kuota keahlian (skill slots), bobot kriteria SAW, anggota tim, tombol Share, Bookmark, chat owner, dan modal lamaran.
  - Verify: Submit lamaran menambahkan pengajuan bergabung dengan status pending & toast feedback.
  - Files: `team_match_web/src/components/ProjectDetailModal.tsx`

---

## Slice 5: Form Buat/Edit Proyek & Manajemen Proyek Saya
- [x] **Task 5.1**: Implementasikan Form Pembuatan/Pengeditan Proyek (`ProjectFormModal.tsx`).
  - Acceptance: Input kuota angka `digitsOnly`, daftar keahlian interaktif bergaris pemisah (nama di kiri, `X Orang` di kanan + tombol hapus), chips target prodi multi-select, dan slider bobot SAW auto-balancing 100% responsif.
  - Verify: Slider kriteria SAW digeser otomatis menjaga total persis 100%. Form tersimpan ke state.
  - Files: `team_match_web/src/components/ProjectFormModal.tsx`
- [x] **Task 5.2**: Implementasikan Layar Proyek Saya (`MyProjectsView.tsx`) & Undangan Bergabung (`InvitationsView.tsx`).
  - Acceptance: Tab Proyek Inisiasi Saya (edit, hapus, kuota) dan Tab Pengajuan Bergabung (Permohonan Masuk dengan tombol Chat & Terima/Tolak; Pengajuan Saya dengan status & batalkan). Layar Undangan dengan tombol Terima/Tolak.
  - Verify: Penerimaan/penolakan pelamar memperbarui kuota dan status seketika.
  - Files: `team_match_web/src/views/MyProjectsView.tsx`, `team_match_web/src/views/InvitationsView.tsx`

---

## Slice 6: SPK SAW Rekomendasi Rekan Tim
- [x] **Task 6.1**: Implementasikan Algoritma SPK SAW (`sawEngine.ts`) dan Unit Tests (`sawEngine.test.ts`).
  - Acceptance: Normalisasi benefit $r_{ij} = x_{ij}/\max(x_j)$, bobot dinamis per proyek, preferensi $V_i = \sum w_j \cdot r_{ij}$, dan perankingan deterministik.
  - Verify: 100% passing tests via Vitest.
  - Files: `team_match_web/src/utils/sawEngine.ts`, `team_match_web/src/utils/sawEngine.test.ts`
- [x] **Task 6.2**: Implementasikan Layar Rekomendasi (`RecommendationsView.tsx`) & Breakdown SAW (`SawBreakdownModal.tsx`).
  - Acceptance: Dropdown pemilih proyek inisiasi, notice banner formula SAW, kartu ranking kecocokan kandidat, modal dialog rincian perhitungan matriks SAW ($x_{ij}, r_{ij}, w_j \cdot r_{ij}$), dan modal detail profil kandidat (`CandidateProfileModal.tsx`).
  - Verify: Mengganti proyek inisiasi otomatis menghitung ulang rekomendasi SAW sesuai bobot proyek terpilih.
  - Files: `team_match_web/src/views/RecommendationsView.tsx`, `team_match_web/src/components/SawBreakdownModal.tsx`, `team_match_web/src/components/CandidateProfileModal.tsx`

---

## Slice 7: Chat Privat 1-on-1 & Pusat Notifikasi
- [x] **Task 7.1**: Implementasikan Inbox & Ruang Chat 1-on-1 (`ChatView.tsx`).
  - Acceptance: Daftar percakapan aktif, gelembung chat cobalt/slate, pintasan balasan cepat (quick reply chips), dan pengiriman pesan interaktif dengan simulasi balasan otomatis.
  - Verify: Mengirim pesan langsung menambahkan bubble ke percakapan.
  - Files: `team_match_web/src/views/ChatView.tsx`
- [x] **Task 7.2**: Implementasikan Layar Pusat Notifikasi (`NotificationsView.tsx`).
  - Acceptance: Banner peringatan deadline lomba mendesak (<7 hari), segmen Undangan Bergabung (hanya tombol "Lihat Undangan"), segmen Permintaan Bergabung (hanya tombol "Lihat Permintaan").
  - Verify: Mengklik tombol pengarah langsung membuka layar Invitations atau My Projects.
  - Files: `team_match_web/src/views/NotificationsView.tsx`

---

## Slice 8: Profil Mahasiswa & Pengaturan Demo
- [x] **Task 8.1**: Implementasikan Layar Profil Mahasiswa & Edit Profil (`ProfileView.tsx`, `EditProfileModal.tsx`).
  - Acceptance: Header profil, status ketersediaan, bar statistik IPK & proyek, tab bio/skills/interests/portofolio, tab proyek tersimpan (bookmark), dan form edit profil.
  - Verify: Bookmark proyek dapat ditambahkan dan dihapus. Edit profil memperbarui data aktif.
  - Files: `team_match_web/src/views/ProfileView.tsx`, `team_match_web/src/components/EditProfileModal.tsx`
- [x] **Task 8.2**: Implementasikan Layar Pengaturan & Reset Data Demo (`SettingsView.tsx`).
  - Acceptance: Switch akun demo instan, tombol Reset Data Demo ke seed awal, dan informasi arsitektur sinkronisasi mobile.
  - Verify: Klik "Reset Data Demo" me-refresh state ke kondisi awal seeder.
  - Files: `team_match_web/src/views/SettingsView.tsx`

---

## Slice 9: Automated Testing & Verifikasi Browser
- [x] **Task 9.1**: Jalankan unit test SAW Engine dan build produksi TypeScript.
  - Acceptance: 5/5 tes vitest hijau (`npm test`) & 0 TypeScript error (`npm run build`).
  - Verify: `npm test; npm run build` exit code 0.
- [x] **Task 9.2**: Verifikasi browser subagent otomatis di `http://localhost:5173/`.
  - Acceptance: Seluruh 15 fitur dan navigasi berfungsi mulus dengan warna kobalt `#2563EB` dan background `#F4F7FB`.
  - Recording: `web_frontend_demo_1793498589495.webp`.
