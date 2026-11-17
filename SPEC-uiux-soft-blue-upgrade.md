# SPEC: UI/UX Soft Blue Modern Upgrade

## 1. Overview & Objective
Upgrade visual design aplikasi mobile **TeamMatch** mengacu pada spesifikasi **`desain.md`** (*Modern Healthcare / Soft Blue Dashboard*) dan contoh visual terlampir, **TANPA MENGUBAH TATA LETAK / STRUKTUR** (*"tanpa merubah tata letak"*).

Semua struktur hierarki, alur navigasi, tombol, tabs, key widget, dan fungsi yang telah teruji tetap dipertahankan 100%. Yang diperbarui adalah:
1. **Palet Warna & Design Tokens**: Menggunakan palet Soft Blue modern (`#4385F5`, `#2F6FE4`, `#DCEAFF`, `#EEF5FF`, `#F4F7FC`, `#171D2A`, `#778195`, `#E7ECF4`, `#5FD58A`, `#E2F9E9`, `#9474E8`, `#F0EAFE`, `#F5B84B`, `#EF6A72`).
2. **Bentuk & Corner Radius**: Kartu utama `22px`, kontrol/input `16px`, tombol & chip kategori berbentuk *pill* penuh (`999px` / `16-20px`).
3. **Elevasi & Shadow**: Bayangan lembut diffused `0 6px 24px rgba(48, 91, 150, 0.08)`, border tipis bersih `#E7ECF4`.
4. **Hero & Card Gradients**: Gradasi halus pada hero banner (`#4385F5` ke `#2F6FE4`), aksen pastel pada kartu notifikasi, lomba, dan chips.
5. **Tipografi & Micro-Interactions**: Kontras teks tinggi (`#171D2A` untuk judul, `#778195` untuk metadata), sentuhan interaktif yang bersih.

---

## 2. Design Tokens Mapping

| Token Lama | Token Baru (`desain.md`) | Nilai Hex | Penggunaan |
|---|---|---|---|
| `primary` | `primary` | `#4385F5` | Tombol utama, ikon aktif, aksen brand |
| `primaryDark` | `primary-dark` | `#2F6FE4` | State pressed, gradient hero end |
| `primaryLight` | `primary-light` | `#DCEAFF` | Latar chip aktif, container ikon hero/nav |
| *baru* | `primary-pale` | `#EEF5FF` | Latar section, kartu chat bubble masuk |
| `background` | `background` | `#F4F7FC` | Latar belakang seluruh layar |
| `surface` | `surface` | `#FFFFFF` | Permukaan kartu, bottom bar, modal |
| `surfaceVariant` | `surface-variant` | `#EEF5FF` | Background subtle elemen sekunder |
| `textPrimary` | `text-primary` | `#171D2A` | Teks judul, label penting, nama proyek |
| `textSecondary` | `text-secondary` | `#778195` | Deskripsi, subtitle, metadata, placeholder |
| `textMuted` | `text-muted` | `#778195` | Ikon pasif, hint text, tanggal |
| `border` | `border` | `#E7ECF4` | Garis kartu, pembatas input, divider |
| `borderSubtle` | `border-subtle` | `#F0F4FA` | Border halus sekunder |
| `success` | `success` | `#5FD58A` | Status buka, badge skor kecocokan tinggi |
| *baru* | `success-light` | `#E2F9E9` | Latar badge sukses/buka |
| `secondary` | `secondary` / `success` | `#5FD58A` | Aksen kolaborasi sekunder |
| `secondaryLight` | `secondary-light` | `#E2F9E9` | Latar aksen kolaborasi |
| *baru* | `purple` | `#9474E8` | Aksen kategori & undangan |
| *baru* | `purple-light` | `#F0EAFE` | Latar chip/ikon ungu |
| `warning` | `warning` | `#F5B84B` | Status menunggu/mendesak |
| *baru* | `warning-light` | `#FFF6E5` | Latar badge peringatan |
| `error` | `danger` / `error` | `#EF6A72` | Status ditutup/batal/bahaya |
| *baru* | `error-light` | `#FDECEE` | Latar badge bahaya/ditutup |

---

## 3. Scope & Structural Preservation Guarantee
- **No Layout Breaking**: Posisi widget, grid, flexbox/column/row, dan dialog tidak diubah posisinya.
- **Key Preservation**: Semua `Key('...')` untuk pengujian widget tetap identik.
- **Test Compatibility**: Seluruh 100 pengujian otomatis wajib tetap hijau (100% passed).
- **Accessibility**: Area sentuh tombol minimal 48x48 dp. Kontras teks gelap di atas latar terang memenuhi standar WCAG AA.

---

## 4. Verification & Quality Gate
1. `flutter analyze` $\rightarrow$ 0 errors, 0 warnings.
2. `flutter test` $\rightarrow$ 100/100 tests passed.
3. `flutter build apk --release` $\rightarrow$ Sukses dan diperbarui ke `TeamMatch-v1.0.apk`.
