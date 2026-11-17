# SPEC: Fitur 1 — Pusat Informasi Lomba & Katalog Terpusat (Notifikasi & Filter Deadline)

## 1. Problem Statement & User Need
- **Latar Belakang:** Berdasarkan temuan wawancara (13 dari 16 responden / 81.25%), mahasiswa sangat sering menerima informasi lomba terlambat (H-1, H-2, bahkan H+2 setelah pendaftaran tutup). Hal ini memaksa mereka membatalkan keikutsertaan atau melakukan persiapan secara terburu-buru (SKS).
- **Tujuan (Objective):** Menyediakan pusat katalog lomba terpusat dan terkurasi, dilengkapi indikator urgensi tenggat waktu (*deadline urgency*), sistem filter rentang deadline, pencarian & filter bidang lomba, notifikasi/pengingat deadline terintegrasi, serta tombol satu-klik untuk langsung membentuk tim proyek lomba menggunakan rekomendasi SAW.

---

## 2. Capability & Scope

### 2.1 Modul `competitions`
1. **Katalog Lomba Terpusat:**
   - Menampilkan daftar kompetisi terverifikasi (tingkat Nasional, Internasional, Regional, dan Kampus).
   - Informasi terstruktur: Judul lomba, penyelenggara, logo/poster, kategori (UI/UX, Software Dev, Data Science/AI, Business Plan, KTI), tanggal deadline pendaftaran, tanggal pelaksanaan, biaya pendaftaran (Gratis / Berbayar), total hadiah, dan tautan juknis/resmi.
2. **Indikator Urgensi & Deadline Tracker:**
   - Label status otomatis berdasarkan selisih waktu (`daysLeft`):
     - **Mendesak / Critical (H-3 atau kurang):** Badge merah dengan ikon peringatan (`Tersisa X hari / Tutup Besok / Hari Terakhir`).
     - **Mendekati Deadline (H-7 s/d H-4):** Badge amber/oranye (`Tersisa X hari`).
     - **Pendaftaran Terbuka (> H-7):** Badge hijau/biru (`Buka s/d DD MMM YYYY`).
     - **Pendaftaran Ditutup (H < 0):** Badge abu-abu muted (`Pendaftaran Ditutup`).
   - Widget hitung mundur dinamis (*Countdown Card*) untuk lomba paling mendesak.
3. **Filter Deadline & Kategori:**
   - **Filter Deadline:**
     - `Semua`
     - `Mendesak (< 7 Hari)` — Memprioritaskan lomba yang harus segera didaftar
     - `Bulan Ini (< 30 Hari)`
     - `Waktu Luang (> 30 Hari)`
     - `Tersimpan / Favorit`
   - **Filter Kategori Bidang:** `Semua`, `UI/UX Design`, `Software Dev`, `Data Science / AI`, `Business / Pitching`, `Karya Tulis Ilmiah`.
   - **Pengurutan (Sort):**
     - `Deadline Terdekat (Default)`
     - `Terbaru Diunggah`
     - `Hadiah Terbesar`
4. **Sistem Pengingat & Notifikasi Deadline:**
   - Toggle "Ingatkan Saya" (`isReminderSet`) pada kartu atau halaman detail lomba.
   - Pusat Notifikasi Deadline / Tab "Pengingat Saya": Menyajikan daftar lomba yang di-bookmark dengan status pengingat aktif (simulasi peringatan H-7, H-3, dan H-1).
5. **Integrasi Ekosistem TeamMatch (Direct to Team Formation):**
   - Tombol **"Cari Rekan / Buat Tim Lomba"** di halaman detail lomba:
     - Otomatis membuka form pembuatan proyek (`ProjectFormScreen`) dengan judul, deskripsi, kategori, skill yang dibutuhkan, serta preset bobot SAW (Fokus Lomba / Akademik) yang telah terisi (*pre-filled*).
     - Pengguna dapat langsung membuka tab Rekomendasi SAW untuk mencari anggota tim dengan IPK & skill yang relevan.

---

## 3. Tech Stack & Architecture

- **State Management:** Provider (`ChangeNotifierProvider<CompetitionProvider>`)
- **Repository Pattern:** `CompetitionRepository` (Interface) dan `MockCompetitionRepository` (Implementasi in-memory dengan mock seed data realistis).
- **Directory Layout:**
  ```
  team_match_mobile/
  ├── lib/
  │   └── features/
  │       └── competitions/
  │           ├── data/
  │           │   └── repositories/
  │           │       └── mock_competition_repository.dart
  │           ├── domain/
  │           │   ├── models/
  │           │   │   ├── competition.dart
  │           │   │   └── competition_reminder.dart
  │           │   └── repositories/
  │           │       └── competition_repository.dart
  │           └── presentation/
  │               ├── providers/
  │               │   └── competition_provider.dart
  │               ├── screens/
  │               │   ├── competition_detail_screen.dart
  │               │   ├── competition_catalog_screen.dart
  │               │   └── competition_reminders_screen.dart
  │               └── widgets/
  │                   ├── competition_card.dart
  │                   ├── competition_urgency_badge.dart
  │                   └── deadline_countdown_banner.dart
  ```

---

## 4. Data Models

### 4.1 `Competition`
```dart
class Competition {
  final String id;
  final String title;
  final String organizer;
  final String category; // 'UI/UX Design', 'Software Dev', 'Data Science', 'Business', 'KTI'
  final String level; // 'Nasional', 'Internasional', 'Regional', 'Universitas'
  final String description;
  final DateTime registrationDeadline;
  final DateTime eventDate;
  final String registrationFee; // e.g. 'Gratis', 'Rp 50.000/Tim'
  final String prizePool; // e.g. 'Rp 50.000.000 + Sertifikat Juara'
  final String? posterUrl;
  final String? guidebookUrl;
  final String? registrationUrl;
  final List<String> requiredSkills;
  final bool isBookmarked;
  final bool isReminderSet;
  final int participantCount;

  // Computed helper
  int get daysUntilDeadline => registrationDeadline.difference(DateTime.now()).inDays;
  bool get isExpired => DateTime.now().isAfter(registrationDeadline);
  bool get isUrgent => !isExpired && daysUntilDeadline <= 7;
  bool get isCritical => !isExpired && daysUntilDeadline <= 3;
}
```

---

## 5. UI & Interaction Design

1. **Beranda (Home Tab Integration):**
   - Banner pintas "Pusat Informasi Lomba" & Widget *Urgent Deadline Alert* jika ada lomba tersimpan atau mendesak yang akan tutup dalam 7 hari.
   - Tombol cepat ke Katalog Lomba Terpusat.
2. **Katalog Lomba Screen (`CompetitionCatalogScreen`):**
   - Search Bar (cari judul lomba / penyelenggara / kategori).
   - Chip filter horizontal untuk Deadline (`Semua`, `Mendesak (< 7 Hari)`, `Bulan Ini`, `Tersimpan`).
   - Chip filter horizontal untuk Kategori Lomba.
   - Tombol Switch Pengurutan (`Deadline Terdekat`, `Hadiah Terbesar`, `Terbaru`).
   - Kartu Lomba interaktif dengan Badge Urgensi, sisa hari, kategori, dan tombol cepat bookmark/ingatkan.
3. **Detail Lomba Screen (`CompetitionDetailScreen`):**
   - Header banner dengan badge tingkat lomba & badge urgensi deadline.
   - Countdown timer sisa hari/jam sebelum pendaftaran ditutup.
   - Informasi lengkap penyelenggara, timeline, juknis, biaya, total hadiah, dan skill yang dicari.
   - Floating Action Buttons / Bottom Bar:
     - Tombol toggle "Ingatkan Deadline" (dengan modal konfirmasi & dialog pengingat).
     - Tombol "Buat Tim Lomba Ini" (otomatis mengarahkan ke form pembuatan proyek terintegrasi).
4. **Halaman Pengingat Saya (`CompetitionRemindersScreen`):**
   - Menampilkan seluruh kompetisi yang diaktifkan pengingatnya oleh mahasiswa.
   - Status notifikasi simulasi (H-7, H-3, H-1).

---

## 6. Testing Strategy

1. **Unit Tests (`test/features/competitions/`):**
   - Perhitungan status deadline (`isExpired`, `daysUntilDeadline`, `isUrgent`, `isCritical`).
   - Filter deadline query (hanya menampilkan lomba < 7 hari, < 30 hari, dsb).
   - Repository CRUD & toggle bookmark serta toggle reminder.
   - Provider state flow (load, filter, search, bookmark, toggle reminder).
2. **Widget Tests:**
   - Rendering katalog lomba dan kartu dengan badge urgensi yang sesuai.
   - Filter deadline klik chip menghasilkan list yang terfilter dengan benar.
   - Klik "Buat Tim Lomba Ini" memicu navigasi dengan argument project terisi awal.

---

## 7. Boundaries

- **Always:**
  - Jaga konsistensi Material 3 dan palet warna di `AppColors`.
  - Berikan feedback visual (SnackBar / Modal Dialog) saat bookmark atau pengingat diaktifkan.
  - Sediakan empty state yang informatif jika filter tidak menghasilkan lomba.
  - Pastikan semua touch target minimal 48x48 dp.
- **Ask First:**
  - Perubahan struktur navigasi utama di `NavigationBar`.
  - Penambahan plugin notifikasi pihak ketiga (Fase 1 menggunakan state in-memory notification & UI banner).
- **Never:**
  - Menghapus fitur SAW atau mengacaukan router proyek yang sudah ada.
  - Melanggar batas 0 analyze error dan 100% green test.

---

## 8. Success Criteria

1. Pengguna dapat membuka katalog lomba terpusat dari beranda atau rute navigasi.
2. Filter deadline (`Mendesak < 7 Hari`, `Bulan Ini < 30 Hari`) berfungsi akurat menyaring data lomba.
3. Tanda peringatan visual (merah/oranye) tampak jelas pada lomba dengan deadline mendekati tutup (H-3 dan H-7).
4. Pengguna dapat menandai "Ingatkan Saya" pada lomba dan melihat daftar pengingat di halaman pengingat.
5. Tombol "Buat Tim Lomba Ini" membuka form pembuatan proyek dengan judul lomba dan bobot SAW lomba telah terisi.
6. `flutter test` lulus 100% (termasuk unit test baru).
7. `flutter analyze` 0 issues.
