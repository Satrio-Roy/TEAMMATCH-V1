# SPEC-modern-profile-screen-redesign.md: Redesain Modern & Interaktif Halaman Profil Mahasiswa

## 1. Background & Objectives
Pengguna menginginkan perombakan desain pada halaman Profil Mahasiswa (`ProfileScreen`) karena desain sebelumnya dirasa terlalu datar (*flat*), terdiri dari 6 kartu putih standar yang bertumpuk vertikal layaknya formulir panjang, dan kurang memiliki kedalaman visual (*visual depth*).

Tujuan:
1. Menghadirkan **Hero Section Modern** dengan cover banner gradasi biru lembut, avatar menjorok (*overlapping*) bergaris tepi putih solid, dan status ketersediaan (*availability*).
2. Menghadirkan **Micro-Cards Statistik** berpenampilan modern (IPK, Proyek, Keahlian, Proyek Tersimpan) dengan latar belakang lembut dan tipografi berbobot.
3. Menyediakan navigasi konten yang elegan, rapi, dan mudah dipahami:
   - **Tab 1: Tentang Diri**: Memuat Bio (Tentang Saya), Keahlian (Skills) dengan chip biru lembut, dan Minat & Topik Proyek.
   - **Tab 2: Portofolio & Simpanan**: Memuat Portofolio & Sertifikat berpratinjau visual serta Lowongan Proyek Tersimpan.
4. Menjaga kepatuhan UI terhadap konsistensi tema aplikasi (soft-blue theme), target sentuh minimal 44 dp, bebas dari RenderFlex overflow di layar kecil (360x640), dan **bebas emoji**.
5. Memastikan seluruh unit & widget test yang ada tetap 100% lulus hijau (*green*).

---

## 2. Architecture & Design Specification

### 2.1 Hero Cover Banner & Avatar
- **Cover Banner**: `Container` dengan tinggi 110 dp berdekorasi gradasi linier lembut:
  - Colors: `[Color(0xFFBFDBFE), Color(0xFFEFF6FF)]`
  - Rounded top edges bila berada di dalam card atau full-width di atas layar.
- **Avatar Profile**:
  - `CircleAvatar(radius: 40)` yang berposisi menjorok (overlap) 50% di atas cover banner.
  - Border putih 3.5 dp: `BoxDecoration(shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 3.5), boxShadow: [BoxShadow(color: Colors.black12, blurRadius: 8, offset: Offset(0, 3))])`.
  - Fallback inisial nama yang proporsional bila foto belum diunggah.
- **Badge Status Keaktifan**:
  - Pill status ketersediaan (misal "Tersedia", "Penuh") berjarak 6 dp di bawah avatar.
- **Identitas Mahasiswa**:
  - Nama Mahasiswa: `AppTypography.headingLarge.copyWith(fontWeight: FontWeight.bold)`.
  - NIM: `Text('NIM: ${student.studentNumberMock}', style: TextStyle(color: AppColors.textMuted))`.
  - Prodi & Angkatan: Pill chip `AppColors.primaryPale` berteks biru `AppColors.primary`.
- **Aksi Cepat Header**:
  - Tombol Utama: `AppButton` bertulisan *"Edit Profil Saya"* (varian `AppButtonVariant.primary` berwarna biru tema).
  - Tombol Sekunder / Demo: Tombol *"Ganti Akun Demo"* atau tombol switcher akun yang jelas dan intuitif.

### 2.2 Stats Micro-Cards
- Grid / Row yang terdiri dari 4 kartu kecil responsif:
  1. **IPK**: Nilai IPK beraksen khusus (`student.gpa.toStringAsFixed(2)`).
  2. **Proyek**: Jumlah proyek yang diikuti (`student.projectCount`).
  3. **Keahlian**: Jumlah keahlian yang dimiliki (`student.skills.length`).
  4. **Tersimpan**: Jumlah lowongan proyek yang tersimpan (`savedProjects.length`).
- Setiap kartu memiliki background `AppColors.primaryPale` / `Color(0xFFF8FAFC)`, border halus `Color(0xFFE2E8F0)`, sudut membulat 14 dp, serta label caption yang kontras.

### 2.3 Segmented Tab Navigation
- Tab Bar bersih dan modern dengan dua pilihan:
  - **Tentang Diri** (Ikon: `Icons.person_outline_rounded`)
  - **Portofolio & Simpanan** (Ikon: `Icons.folder_special_outlined`)
- Animasi transisi tab yang halus menggunakan `TabController`.
- Konten Tab 1:
  - Kartu Bio / Tentang Saya.
  - Kartu Keahlian (Skills) dengan chip tag interaktif.
  - Kartu Minat & Topik Proyek.
- Konten Tab 2:
  - Kartu Portofolio & Sertifikat (dengan thumbnail sertifikat dan tautan bukti).
  - Kartu Lowongan Proyek Tersimpan (dengan daftar lowongan dan tombol hapus bookmark).

---

## 3. Constraints & Quality Criteria
- Bebas emoji pada seluruh string UI.
- Semua interactive target minimal 44x44 dp.
- Tidak ada teks yang terpotong atau overflow pada resolusi 360x640 dp.
- 0 warning / issues pada `flutter analyze`.
- Seluruh 143+ widget & integration tests wajib lulus 100%.

