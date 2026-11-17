# Plan: Rekomendasi Proyek Mahasiswa Berbasis SPK SAW & Kartu Proyek Modern

Berdasarkan `SPEC-saw-project-recommendation.md` yang telah disetujui, berikut rencana kerja terurut dan berfase.

## Tahapan Implementasi:

### Tahap 1: Domain & Model `ProjectRecommendation`
- Buat model `ProjectRecommendation` di `team_match_mobile/lib/features/recommendations/domain/models/project_recommendation.dart`.
- Menampung: `project`, `score` ($V_i$), `criterionScores`, `normalizedScores`, `matchReason`, `matchedSkills`, dan getter `matchPercentage`.

### Tahap 2: Implementasi Algoritma SAW di `SawEngine`
- Tambahkan metode statis `rankProjectsForStudent({required StudentProfile student, required List<Project> projects})` pada `team_match_mobile/lib/features/recommendations/domain/services/saw_engine.dart`.
- Mengimplementasikan 5 kriteria Benefit:
  - C1: Skill match (bobot 0.35)
  - C2: Interest match (bobot 0.25)
  - C3: Study program match (bobot 0.20)
  - C4: Slot availability (bobot 0.10)
  - C5: Deadline urgency (bobot 0.10)
- Normalisasi matriks keputusan benefit $r_{ij} = \frac{x_{ij}}{\max(x_{kj})}$ dengan zero-division guard.
- Perhitungan nilai preferensi $V_i = \sum W_j \cdot r_{ij}$, pengurutan deterministik (skor tertinggi ke terendah, tie-breaker id proyek).
- Penentuan `matchedSkills` (irisan keahlian mahasiswa dan proyek).

### Tahap 3: Unit Test SAW Engine
- Buat unit test di `test/recommendations/saw_engine_project_recommendation_test.dart` untuk memverifikasi akurasi perhitungan matematis, bobot, normalisasi, dan pengurutan deterministik.

### Tahap 4: Desain Ulang Kartu Proyek Modern (`ProjectCard`)
- Perbarui `team_match_mobile/lib/features/projects/presentation/widgets/project_card.dart`:
  - Desain modern berkelas: Border halus, bayangan bertingkat tinted royal blue, sudut membulat 20px, aksen gradasi biru halus di tepi kartu.
  - Parameter opsional `matchPercentage` dan `matchedSkills` (jika kartu digunakan dalam konteks rekomendasi personal).
  - Tampilkan Badge Persentase Kecocokan SAW (misal `96% Cocok`) dengan ikon `Icons.verified_rounded`.
  - Sorot chip keahlian yang cocok (`matchedSkills`) dengan warna biru aktif dan ikon centang kecil (`Icons.check_rounded`).
  - Baris metrik modern untuk sisa slot kuota dan deadline pendaftaran.
  - Tombol stadium pill "Detail Proyek" bergradasi royal blue (`#1D4ED8` ke `#2563EB`) dan tombol bookmark/share yang responsif.
  - **Sama sekali bebas dari karakter emoji**.

### Tahap 5: Integrasi Seksi Rekomendasi di Halaman Beranda (`MainShell`)
- Di `team_match_mobile/lib/app/presentation/main_shell.dart`:
  - Ganti seksi "Lowongan Proyek Terbaru" menjadi "Rekomendasi Proyek Untukmu" dengan subtitle personal ringkas.
  - Hitung rekomendasi proyek menggunakan `SawEngine.rankProjectsForStudent(student: student, projects: openProjects)`.
  - Tampilkan **3 proyek dengan skor kecocokan tertinggi**.
  - Pass `matchPercentage` dan `matchedSkills` ke masing-masing `ProjectCard`.
  - Sediakan tombol "Lihat Semua" yang mengarahkan ke tab Jelajah Proyek.
  - Fallback aman jika pengguna belum memiliki profil atau profil belum lengkap.

### Tahap 6: Pengujian Widget & Integrasi
- Tambahkan widget test untuk `ProjectCard` dan verifikasi bahwa tidak ada satupun emoji yang dirender.
- Jalankan seluruh rangkaian test (`flutter test`) - pastikan 100% hijau.
- Jalankan `flutter analyze` dan `dart format`.

### Tahap 7: Kompilasi & Pemasangan APK ke Perangkat
- Build APK rilis menggunakan direktori temp drive D:
  `$env:TEMP = "D:\temp"; $env:TMP = "D:\temp"; flutter build apk --release`
- Pasang langsung ke HP via ADB:
  `adb -s 13812705CL005083 install -r build/app/outputs/flutter-apk/app-release.apk`
- Buka aplikasi di HP dan pastikan berjalan lancar.

