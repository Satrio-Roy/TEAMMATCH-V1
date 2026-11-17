# SPEC: Revisi Form Buat Lowongan Proyek (Project Form Screen)

## 1. Objective & Problem Statement
Berdasarkan masukan pengguna, formulir pembuatan/pengeditan lowongan proyek PJBL (`ProjectFormScreen`) memerlukan 4 revisi penting untuk meningkatkan fleksibilitas, akurasi input data peran keahlian, relevansi program studi kampus, dan kenyamanan penentuan bobot SAW:

1. **Input Kuota Anggota:** Mengganti slider kuota menjadi field teks yang hanya dapat diketik menggunakan angka (`digitsOnly`).
2. **Keahlian yang Dibutuhkan:** Mengikuti desain mockup visual pengguna:
   - Input dropdown yang dapat diketik/dipilih skill yang dibutuhkan.
   - Input jumlah orang per keahlian yang dapat diketik angka.
   - Tombol tambah (`+`) untuk menambahkan peran keahlian.
   - Daftar keahlian yang ditambahkan berformat baris bersih dengan garis bawah pemisah: nama skill di sisi kiri, jumlah orang (`X Orang`) dan tombol hapus di sisi kanan.
3. **Pilihan Target Program Studi:** Menyesuaikan pilihan program studi menjadi **TRPL**, **TRI**, **TRE**, dan **MI**.
4. **Prioritas Rekomendasi (Bobot Kriteria SAW):** Mekanisme slider dinamis dan responsif, di mana saat salah satu slider diubah nilainya, kriteria lainnya otomatis bertambah/berkurang secara proporsional sehingga **total persentase selalu tepat 100%** (tidak pernah kelebihan atau kekurangan).

---

## 2. Capability & Scope

### 2.1 Model & Data Layer (`Project` Model)
- Tambahkan field opsional `Map<String, int>? skillSlots` pada model `Project` (misal: `{'Backend': 2, 'UIUX': 2}`) untuk menyimpan alokasi kuota orang per keahlian.
- Serialisasi `skill_slots` di `toJson()` dan `fromJson()`, serta tambahkan ke `copyWith()`.
- Tetap sinkronkan `requiredSkills` sebagai `skillSlots.keys.toList()` agar algoritma rekomendasi SAW (`SawEngine`), filter, dan kartu proyek lama tetap kompatibel 100%.

### 2.2 UI Form: Kuota Anggota
- Mengganti `Slider` pada bagian *"Jumlah Kuota Anggota Tim"* dengan `TextFormField` / `AppTextField`.
- Konfigurasi:
  - `keyboardType: TextInputType.number`
  - `inputFormatters: [FilteringTextInputFormatter.digitsOnly]`
  - Suffix icon / text: `Orang`
  - Validasi: wajib diisi angka integer $\ge 1$.

### 2.3 UI Form: Keahlian yang Dibutuhkan (Visual Mockup Match)
- Mengganti baris chip keahlian lama dengan kontainer kartu putih ber-radius:
  - Baris input:
    - **Pilihan/Ketik Skill:** Dropdown / input teks dengan saran autocomplete (misal: `Backend`, `Frontend`, `UI/UX`, `Mobile Dev`, `Flutter`, `Machine Learning`, `IoT`, `Cyber Security`, `Database / SQL`, dll.) yang juga bisa diketik manual jika skill tidak ada di daftar.
    - **Pilihan/Ketik Jumlah Orang:** Input angka jumlah orang per skill (misal: `2 Orang` atau input angka `2`).
    - **Tombol Tambah (+):** Tombol ikon plus yang menambahkan ke daftar keahlian.
  - Daftar Baris Keahlian (List):
    - Tiap baris menampilkan:
      - Kolom kiri: Nama skill (misal: `Backend`, `UIUX`).
      - Kolom kanan: `X Orang` disertai tombol hapus/remove dengan touch target $\ge 48\times 48\text{ dp}$.
      - Garis bawah pemisah (underline/divider) antar baris seperti pada gambar mockup pengguna.
  - Validasi: minimal terdapat 1 keahlian yang ditambahkan sebelum formulir dapat diterbitkan.

### 2.4 Target Program Studi
- Mengubah daftar `_allPrograms` menjadi:
  `['TRPL', 'TRI', 'TRE', 'MI']`
- Tampilan berupa `FilterChip` interaktif yang dapat dipilih lebih dari satu program studi.
- Validasi: minimal memilih 1 target program studi.

### 2.5 Prioritas Rekomendasi (Responsive 100% Auto-Balancing Weights)
- Algoritma redistribusi proporsional secara real-time saat slider digeser:
  - Saat kriteria $i$ diubah ke nilai $v_{new}$, sisa bobot $R = 1.0 - v_{new}$ didistribusikan secara proporsional ke kriteria lainnya berdasarkan rasio bobot mereka sebelumnya.
  - Dilakukan penyesuaian rounding integer persentase ($0\% - 100\%$) sehingga total persentase **selalu terkunci di 100%**.
  - Badge total di pojok kanan selalu menampilkan `Total: 100%` (status valid/hijau) tanpa risiko overflow persentase.
  - Pilihan template preset cepat (`Standar Berimbang`, `Fokus Akademik`, `Fokus Pengalaman`, dll.) tetap dapat dipilih dan otomatis mengeset bobot ke preset tersebut.

---

## 3. Verification & Acceptance Criteria
1. Pengguna dapat mengetik angka kuota anggota tim dan keyboard yang muncul berupa numpad / angka saja.
2. Pengguna dapat memilih/mengetik skill, memasukkan jumlah orang, dan menekan `+` untuk menambahkan ke tabel keahlian yang bergaris bawah.
3. Target program studi menampilkan chip `TRPL`, `TRI`, `TRE`, dan `MI`.
4. Menggeser slider kriteria SAW mana pun secara otomatis mengurangi/menambah kriteria lain sehingga jumlahnya selalu persis 100%.
5. Seluruh tes unit dan widget lulus 100% (`flutter test`).
6. `flutter analyze` 0 issues dan `dart format` bersih.
