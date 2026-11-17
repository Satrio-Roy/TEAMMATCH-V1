# Implementation Plan: Revisi Form Buat Lowongan Proyek

## Overview
Revisi komprehensif pada formulir pembuatan lowongan proyek (`ProjectFormScreen`) mencakup:
1. Input kuota anggota tim menggunakan text field yang hanya menerima angka.
2. Keahlian yang dibutuhkan sesuai mockup visual: dropdown yang bisa diketik, input jumlah orang per keahlian, tombol tambah (+), dan daftar peran bergaris bawah.
3. Pilihan program studi disesuaikan menjadi TRPL, TRI, TRE, MI.
4. Auto-balancing bobot SAW real-time 100% responsif ketika salah satu slider digeser.

## Task Breakdown

### Phase 1: Domain Model Extension
- [x] Task 1: Update model `Project`
  - Tambahkan field `Map<String, int>? skillSlots` (alokasi jumlah orang per keahlian).
  - Update `toJson()`, `fromJson()`, dan `copyWith()`.
  - Update & jalankan unit test `test/features/projects/domain/project_test.dart`.

### Phase 2: Form UI & Interaction Revisions
- [x] Task 2: Kuota anggota tim via input angka
  - Ganti slider kuota di `ProjectFormScreen` dengan `TextFormField` bertipe angka (`digitsOnly`).
  - Tambahkan controller `_memberSlotsController` dan validasi $\ge 1$.
- [x] Task 3: Keahlian yang dibutuhkan sesuai mockup visual
  - Buat komponen input dropdown/autocomplete untuk skill + field kuota orang + tombol `+`.
  - Tampilkan list keahlian yang ditambahkan dengan pembatas garis bawah (underline), nama skill di kiri, jumlah orang di kanan, dan tombol hapus.
- [x] Task 4: Target program studi (TRPL, TRI, TRE, MI)
  - Ubah `_allPrograms` menjadi `['TRPL', 'TRI', 'TRE', 'MI']`.
  - Perbarui default pilihan program studi.
- [x] Task 5: Auto-balancing persentase bobot SAW responsif 100%
  - Implementasikan algoritma redistribusi proporsional integer persentase pada `_onWeightSliderChanged`.
  - Pastikan total selalu terkunci 100% dan badge total selalu valid.

### Phase 3: Testing & Quality Gate
- [x] Task 6: Widget tests untuk seluruh revisi form proyek
  - Buat `test/features/projects/presentation/project_form_revisions_test.dart`.
  - Pastikan `test/features/project_flow_test.dart` tetap lulus 100%.
- [x] Task 7: Quality Gate
  - Jalankan `dart format`, `flutter analyze`, dan full `flutter test`.
