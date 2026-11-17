# Plan: Penyatuan Pengingat Lomba, Standarisasi Ikon Filter (Tune), dan Relokasi Filter ke Bawah

## Langkah Implementasi:
1. **Pusat Notifikasi (`NotificationsScreen`):**
   - Tambah Tab ke-3: `Pengingat Lomba` lengkap dengan badge counter dan view daftar lomba yang dipantau.
   - Buat TabBar fleksibel (`isScrollable: true`) agar bebas overflow pada layar 360px.
2. **Katalog Lomba (`CompetitionCatalogScreen`):**
   - Hapus action pengingat dan popup sort dari AppBar.
   - Tambahkan action row di bawah filter chips (bawah Gambar 2): counter hasil di kiri, tombol `Filter & Urutkan` dengan ikon `Icons.tune_rounded` di kanan.
   - Buat modal bottom sheet modern untuk Filter & Urutkan.
3. **Jelajah Proyek (`DiscoveryScreen`):**
   - Hapus action filter dari AppBar.
   - Tambahkan baris di bawah chips kategori: counter hasil di kiri, tombol `Filter Lanjutan` dengan ikon `Icons.tune_rounded` di kanan.
4. **Pengujian & Verifikasi:**
   - Sesuaikan dan tambahkan test di `competition_catalog_screen_test.dart` dan `notifications_screen_test.dart`.
   - Jalankan `flutter test`, `flutter analyze`, dan `dart format`.
5. **Kompilasi & Pemasangan ke HP:**
   - Build APK rilis dan pasang via ADB.

