# SPEC-mobile-filter-and-reminders-rev.md
# Spesifikasi Teknis: Penyatuan Pengingat Lomba ke Notifikasi, Standarisasi Ikon Filter (Tune), dan Relokasi Filter ke Bawah

---

## 1. Ringkasan Kebutuhan Pengguna

1. **Penyatuan Pengingat Deadline Lomba (`CompetitionReminders`) ke Pusat Notifikasi:**
   - Menghapus tombol lonceng pengingat lomba yang terpisah pada `AppBar` di halaman Katalog Lomba (`CompetitionCatalogScreen`).
   - Mengintegrasikan pengingat lomba ke dalam layar **Pusat Notifikasi** (`NotificationsScreen`) yang diakses dari tombol lonceng di halaman Beranda (`MainShell`).
   - `NotificationsScreen` memiliki 3 tab terpadu:
     1. **Undangan Bergabung** (dengan badge counter)
     2. **Permintaan Bergabung** (dengan badge counter)
     3. **Pengingat Lomba** (dengan badge counter `compProv.activeReminders.length`)
   - Indikator notifikasi di halaman beranda aktif jika terdapat undangan baru, permintaan baru, pengingat lomba aktif, atau lomba mendesak.

2. **Penggantian Logo Filter di Semua Halaman Menjadi Ikon Sliders / Tune (`Icons.tune_rounded`):**
   - Mengganti seluruh ikon filter lama (seperti `Icons.filter_list_rounded`, `Icons.sort_rounded`) menjadi ikon pengaturan geser horizontal / sliders (`Icons.tune_rounded` sesuai Gambar 1 yang dikirim pengguna).

3. **Relokasi Tombol Filter di Halaman Pusat Informasi Lomba:**
   - Menghapus popup menu sort/filter dari `AppBar` di `CompetitionCatalogScreen`.
   - Menempatkan tombol **Filter & Urutkan** di bawah dua baris filter chips (di bawah Gambar 2 yang dikirim pengguna):
     - Menampilkan baris aksi modern:
       - Sisi kiri: Jumlah hasil pencarian (e.g., `Menampilkan X Lomba`) & tautan reset filter jika aktif.
       - Sisi kanan: Tombol pil modern dengan ikon `Icons.tune_rounded`, teks `Filter & Urutkan`, dan indikator titik aktif jika ada filter/sort non-default.
   - **Tampilan Interaktif Saat Klik Filter:**
     - Membuka *Modern Modal Bottom Sheet* yang elegan:
       - Opsi Pengurutan (*Sort By*): Deadline Terdekat, Terbaru Diunggah, Hadiah Terbesar.
       - Opsi Filter Tingkat (*Level*): Semua, Nasional, Universitas, Regional.
       - Opsi Biaya (*Registration Fee*): Semua Biaya, Gratis Saja.
       - Tombol "Reset" dan "Terapkan Filter".

4. **Relokasi Tombol Filter di Halaman Jelajah Proyek (`DiscoveryScreen`):**
   - Menghapus tombol filter dari `AppBar` di `DiscoveryScreen`.
   - Menempatkan tombol **Filter Lanjutan** di bawah baris kategori chips pada halaman jelajah:
     - Sisi kiri: Jumlah hasil pencarian (`Menampilkan X Proyek`) & reset filter.
     - Sisi kanan: Tombol pil modern dengan ikon `Icons.tune_rounded` (`Filter Lanjutan`) dengan tooltip `Filter Lanjutan`.
   - Saat diklik, membuka bottom sheet filter program studi, angkatan, dan status proyek yang modern dan responsif.

---

## 2. Rincian Teknis & Arsitektur

### 2.1 `NotificationsScreen` (`team_match_mobile/lib/app/presentation/notifications_screen.dart`)
- Ubah `TabController(length: 3, vsync: this)`.
- TabBar menggunakan `isScrollable: true` dengan alignment rapi untuk mencegah overflow di layar berukuran 360px atau lebih kecil.
- Tab 1: `Undangan Bergabung`
- Tab 2: `Permintaan Bergabung`
- Tab 3: `Pengingat Lomba` (Icon: `Icons.timer_outlined` atau `Icons.notifications_active_outlined`, badge angka `compProv.activeReminders.length`).
- TabView 3 merender daftar lomba yang dipantau (`compProv.allCompetitions.where((c) => c.isReminderSet)`), lengkap dengan kartu countdown urgensi, tombol detail lomba, tombol nonaktifkan pengingat, dan *empty state* dengan tautan ke katalog lomba.

### 2.2 `CompetitionCatalogScreen` (`team_match_mobile/lib/features/competitions/presentation/screens/competition_catalog_screen.dart`)
- Bersihkan `appBar.actions` (kosongkan `actions: []`), menyisakan tombol back dan judul/subjudul.
- Di bawah `_buildCategoryFilterRow(compProvider)` (Gambar 2):
  - Tambahkan baris `_buildFilterAndSortBar(compProvider)`:
    - Kiri: Counter teks lomba + reset link.
    - Kanan: Tombol Pill `Filter & Urutkan` dengan ikon `Icons.tune_rounded`.
- Tambahkan metode `_showFilterSortModal(BuildContext context, CompetitionProvider provider)`:
  - Menggunakan `showModalBottomSheet` bertema modern Material 3, rounded corner 24px, drag handle, dan pilihan sorting/filter yang responsif.

### 2.3 `DiscoveryScreen` (`team_match_mobile/lib/features/discovery/presentation/screens/discovery_screen.dart`)
- Hapus `IconButton` filter dari `appBar.actions`.
- Di bawah horizontal categories (`_categories` chips):
  - Tambahkan baris aksi filter:
    - Kiri: Counter `Menampilkan X Proyek` & reset filter link.
    - Kanan: Tombol Pill dengan `Icons.tune_rounded`, label `Filter Lanjutan`, dan tooltip `Filter Lanjutan`.
- `_showFilterModal(context)` menggunakan header modern dengan `Icons.tune_rounded`.

---

## 3. Rencana Pengujian

1. **Unit & Widget Test:**
   - `competition_catalog_screen_test.dart`:
     - Verifikasi tombol `Filter & Urutkan` berada di bawah chips dengan ikon `Icons.tune_rounded`.
     - Verifikasi klik tombol membuka modal filter & sort dan dapat mengubah pengurutan.
     - Verifikasi tidak ada lagi icon pengingat terpisah di AppBar.
   - `notifications_screen_test.dart` / `portfolio_and_recommendation_rev_test.dart`:
     - Verifikasi `NotificationsScreen` memiliki 3 tab tanpa RenderFlex overflow pada layar 360x640.
     - Verifikasi Tab Pengingat Lomba menampilkan daftar lomba yang dipantau.
   - `mobile_revisions_v6_test.dart`:
     - Verifikasi tombol `Filter Lanjutan` di `DiscoveryScreen` ditemukan dengan `tooltip: 'Filter Lanjutan'` dan menggunakan `Icons.tune_rounded`.
2. **Kompilasi & Pemasangan:**
   - Jalankan `flutter test` (135+ test hijau).
   - Jalankan `flutter analyze` & `dart format`.
   - Bangun APK rilis dan pasang ke HP via ADB.

