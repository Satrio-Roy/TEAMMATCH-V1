# SPEC-saw-project-recommendation.md
# Spesifikasi Teknis: Rekomendasi Proyek Berbasis Algoritma SPK SAW & Desain Kartu Proyek Modern

---

## 1. Objective & Latar Belakang

### 1.1 Latar Belakang
Pada halaman Beranda (`MainShell` tab 0), daftar proyek sebelumnya hanya menampilkan "Lowongan Proyek Terbaru" secara statis berdasarkan tanggal pembuatan atau urutan mentah list proyek. Selain itu, desain kartu proyek (`ProjectCard`) dinilai terlalu *flat*/polos (hanya border garis abu-abu tipis tanpa kedalaman visual) dan belum memuat indikator relevansi terhadap profil mahasiswa yang sedang masuk (*logged-in user*).

### 1.2 Tujuan
1. **Mengintegrasikan Algoritma SPK SAW (Simple Additive Weighting)** untuk merekomendasikan lowongan proyek PJBL kepada mahasiswa berdasarkan profil dirinya (`StudentProfile`).
2. **Merombak Tampilan Kartu Proyek (`ProjectCard`)** agar memiliki estetika modern berkelas, memiliki kedalaman visual (*soft elevation & layered glow*), aksen gradasi biru yang senada dengan identitas visual TeamMatch, indikator kecocokan (*match score badge*), *highlight* keahlian yang cocok (*matched skills*), dan **sama sekali bebas dari emoji**.
3. **Mengganti Seksi Beranda** dari "Lowongan Proyek Terbaru" menjadi "Rekomendasi Proyek Untukmu" yang terurut berdasarkan skor SAW tertinggi secara personal dan transparan.

---

## 2. Formulasi Matematis SPK SAW untuk Rekomendasi Proyek

Algoritma SAW (*Simple Additive Weighting*) digunakan untuk menghitung nilai preferensi ($V_i$) dari setiap alternatif proyek $A_i$ bagi seorang mahasiswa $M$.

### 2.1 Definisi Kriteria & Bobot Baku
Total bobot $\sum_{j=1}^5 W_j = 1.00$. Seluruh kriteria bertipe **Benefit** (semakin tinggi nilai, semakin baik):

| Kode | Kriteria | Tipe | Bobot ($W_j$) | Deskripsi & Aturan Skor Mentah ($x_{ij}$) |
|---|---|---|---|---|
| $C_1$ | **Kecocokan Keahlian (Skill Match)** | Benefit | **0.35** | Rasio irisan antara keahlian mahasiswa ($S_M$) dan keahlian yang dibutuhkan proyek ($S_{P_i}$):<br>$$x_{i1} = \frac{|S_M \cap S_{P_i}|}{|S_{P_i}|}$$ (Jika proyek tidak mensyaratkan keahlian khusus, $x_{i1} = 1.0$). |
| $C_2$ | **Kecocokan Minat / Kategori** | Benefit | **0.25** | Kesesuaian minat mahasiswa ($I_M$) terhadap kategori dan kata kunci judul proyek ($K_{P_i}$):<br>Baseline $0.2$, bertambah $+0.4$ untuk setiap kecocokan kata kunci/kategori, maksimum $1.0$. |
| $C_3$ | **Kesesuaian Program Studi** | Benefit | **0.20** | Kesesuaian program studi mahasiswa dengan daftar target prodi proyek ($T_{P_i}$):<br>Jika program studi cocok $\in T_{P_i}$, maka $x_{i3} = 1.0$; jika bukan target utama, baseline $0.3$. |
| $C_4$ | **Ketersediaan Kuota / Slot** | Benefit | **0.10** | Rasio ketersediaan slot anggota yang masih terbuka:<br>$$x_{i4} = \frac{\text{remainingSlots}}{\text{memberSlots}}$$ |
| $C_5$ | **Tenggat Waktu Pendaftaran** | Benefit | **0.10** | Rasio aktualitas tenggat pendaftaran proyek:<br>Jika batas waktu $> 14$ hari ke depan = $1.0$; $7-14$ hari = $0.8$; $3-6$ hari = $0.5$; $< 3$ hari = $0.3$; jika tanpa deadline = $0.7$. |

### 2.2 Normalisasi Matriks Keputusan ($R$)
Karena semua kriteria bertipe *Benefit*, rumus normalisasi:
$$r_{ij} = \frac{x_{ij}}{\max_k (x_{kj})}$$
*(Dengan penanganan pembagian nol: jika $\max_k (x_{kj}) = 0$, maka $r_{ij} = 0$).*

### 2.3 Nilai Preferensi ($V_i$) & Persentase Kecocokan
Nilai preferensi akhir proyek $A_i$:
$$V_i = \sum_{j=1}^5 W_j \cdot r_{ij}$$
Persentase kecocokan yang ditampilkan pada UI:
$$\text{Match Percentage} = \text{round}(V_i \times 100)\%$$
*(Contoh: $V_i = 0.957 \implies \mathbf{96\% \text{ Cocok}}$).*

---

## 3. Desain UI Kartu Proyek Modern (Tanpa Emoji)

### 3.1 Masalah Desain Lama vs Solusi Desain Baru
| Elemen | Desain Lama | Desain Modern Baru |
|---|---|---|
| **Bentuk & Kedalaman** | Flat putih polos, border abu-abu tipis 1px, elevation 0. | Kartu putih dengan aksen *subtle shadow* bertingkat (tinted `#1D4ED8` 6% opacity), sudut membulat 20px, dan aksen garis gradasi halus biru langit di sisi atas kartu. |
| **Badge Match SAW** | Tidak ada. | Badge modern di pojok kanan atas kartu: Pill bergradasi lembut biru muda `#EFF6FF` ke `#DBEAFE` dengan border `#BFDBFE` dan teks `96% Cocok` berwarna royal blue `#1D4ED8` tebal, didampingi ikon `Icons.verified_rounded` (Bukan emoji). |
| **Kategori & Status** | Dua badge terpisah di baris atas. | Baris atas rapi: Kategori proyek sebagai pill biru lembut, badge status `Buka` dengan dot hijau segar, dan badge skor kecocokan SAW. |
| **Skill Chips** | Chip abu-abu statis untuk semua skill. | Skill chip interaktif yang membedakan keahlian yang cocok: Jika skill tersebut dimiliki profil mahasiswa, chip otomatis beraksen biru aktif dengan ikon centang kecil `Icons.check_rounded`, menegaskan alasan kecocokan kepada pengguna. |
| **Metrik Kuota & Waktu** | Teks biasa dengan ikon tipis. | Kontainer mini-metrik rapi dengan latar belakang `#F8FAFC`, menampilkan sisa slot anggota (dengan indikator visual ketersediaan) dan tenggat waktu pendaftaran yang jelas. |
| **Aksi Kartu** | Tombol detail biasa. | Stadium pill button dengan gradasi royal blue (`#1D4ED8` ke `#2563EB`) dan ikon panah halus `Icons.arrow_forward_rounded`, berdampingan dengan tombol Bookmark dan Share yang nyaman disentuh (44x44 dp). |
| **Penggunaan Karakter** | Potensi emoji. | **100% Bebas Emoji**: Tidak ada karakter emoji unicode (seperti 🚀, ✨, 🔥, 🎯). Semua simbol menggunakan Material Icons resmi. |

---

## 4. Commands

Eksekusi build, test, dan lint untuk modul Flutter:
```powershell
# Set environment folder temporer ke drive D (bebas ruang >120 GB)
$env:TEMP = "D:\temp"; $env:TMP = "D:\temp"

# Jalankan pengujian unit dan widget terfokus
cd "d:\KULIAH\semester 5\TeamMatcchappsUpdate2\team_match_mobile"
flutter test test/recommendations/saw_engine_test.dart
flutter test test/widgets/project_card_test.dart
flutter test

# Analisis statis dan formatting
flutter analyze
dart format --set-exit-if-changed .

# Kompilasi rilis APK Android
flutter build apk --release

# Instalasi langsung ke HP pengguna via ADB
adb -s 13812705CL005083 install -r build/app/outputs/flutter-apk/app-release.apk
```

---

## 5. Project Structure

Berkas-berkas yang akan dibuat atau dimodifikasi:

```
team_match_mobile/
├── lib/
│   ├── features/
│   │   ├── recommendations/
│   │   │   ├── domain/
│   │   │   │   ├── models/
│   │   │   │   │   ├── recommendation.dart            # Diperkaya dengan ProjectRecommendation model
│   │   │   │   │   └── project_recommendation.dart     # (Opsional jika dipisah)
│   │   │   │   └── services/
│   │   │   │       └── saw_engine.dart                # Ditambah method rankProjectsForStudent()
│   │   │   └── presentation/
│   │   │       └── providers/
│   │   │           └── recommendation_provider.dart    # Ditambah method getRecommendedProjects()
│   │   ├── projects/
│   │   │   └── presentation/
│   │   │       └── widgets/
│   │   │           └── project_card.dart              # Redesign modern, match badge, matched skills
│   │   └── profile/
│   │       └── domain/models/student_profile.dart
│   └── app/
│       └── presentation/
│           └── main_shell.dart                        # Seksi Beranda beralih ke Rekomendasi Proyek SAW
└── test/
    ├── recommendations/
    │   └── saw_engine_test.dart                       # Unit test formula ranking proyek SAW
    └── widgets/
        └── project_card_test.dart                     # Widget test tampilan kartu & badge kecocokan
```

---

## 6. Code Style & Technical Contracts

### 6.1 Model `ProjectRecommendation`
```dart
class ProjectRecommendation {
  final Project project;
  final double score; // V_i dalam rentang [0.0, 1.0]
  final Map<String, double> criterionScores;
  final Map<String, double> normalizedScores;
  final String matchReason;
  final List<String> matchedSkills;

  const ProjectRecommendation({
    required this.project,
    required this.score,
    required this.criterionScores,
    required this.normalizedScores,
    required this.matchReason,
    required this.matchedSkills,
  });

  int get matchPercentage => (score * 100).round().clamp(0, 100);
}
```

### 6.2 Signature di `SawEngine`
```dart
static List<ProjectRecommendation> rankProjectsForStudent({
  required StudentProfile student,
  required List<Project> projects,
});
```

---

## 7. Testing Strategy

1. **Unit Test SAW Engine (`saw_engine_test.dart`)**:
   - Memastikan proyek dengan keahlian yang 100% cocok mendapat skor $C_1 = 1.0$.
   - Memastikan normalisasi benefit bekerja secara akurat tanpa pembagian nol.
   - Memastikan proyek diurutkan secara deterministik dari skor preferensi tertinggi ke terendah.
   - Memastikan kasus profil tanpa keahlian atau list proyek kosong tertangani dengan aman (*graceful fallback*).
2. **Widget Test (`project_card_test.dart`)**:
   - Memverifikasi render kartu proyek dengan skor kecocokan (e.g. `96% Cocok`).
   - Memverifikasi penandaan visual untuk keahlian yang cocok (*matched skill chip*).
   - Memverifikasi tidak adanya karakter emoji dalam text tree widget.
   - Memverifikasi tombol bookmark, share, dan detail proyek dapat di-tap.
3. **Integration & Flow Test**:
   - Beranda menampilkan seksi "Rekomendasi Proyek" yang otomatis terkalkulasi saat profil mahasiswa dimuat.
   - 100% seluruh test eksisting (126+ test) tetap lulus hijau.

---

## 8. Boundaries

- **Always**:
  - Pertahankan konsistensi warna desain soft blue modern (Royal Blue `#1D4ED8`, Primary Blue `#2563EB`, Light Blue `#DBEAFE`, Pale Blue `#EFF6FF`).
  - Patuhi strict accessibility touch target (minimal 44-48 dp).
  - Pastikan bebas dari karakter emoji.
  - Jalankan `flutter test` dan `flutter analyze` hingga 100% bersih.
- **Ask First**:
  - Mengubah struktur data model backend atau menambah dependensi eksternal pihak ketiga (misalnya paket HTTP/animasi baru).
- **Never**:
  - Menyisipkan karakter emoji pada kartu proyek atau teks judul.
  - Mengabaikan pesan warning linter atau menurunkan quality bar.

---

## 9. Success Criteria

1. `SawEngine.rankProjectsForStudent` terimplementasi dan diuji dengan pengujian unit matematis SAW yang komprehensif.
2. Seksi Beranda (`main_shell.dart`) menampilkan rekomendasi proyek terurut SAW yang terkoneksi langsung dengan keahlian, minat, dan prodi dari akun mahasiswa yang sedang login.
3. Kartu proyek (`ProjectCard`) berpenampilan modern, elegan, bergradasi lembut, memiliki badge persentase kecocokan SAW, menonjolkan keahlian yang cocok (*matched skills*), dan **tanpa emoji**.
4. Seluruh pengujian otomatis (126+ test) berjalan 100% hijau (*green*).
5. File APK rilis berhasil dikompilasi dan dipasang langsung ke HP pengguna via ADB.

---

## 10. Open Questions for Human Review

1. **Jumlah Rekomendasi di Beranda**: Apakah Anda ingin Beranda menampilkan **3 kartu proyek teratas** dengan tombol "Lihat Semua" ke tab Jelajah, atau menampilkan seluruh proyek yang cocok secara vertikal? (Rekomendasi kami: Tampilkan **3 proyek dengan skor tertinggi**, dengan tombol "Lihat Semua" untuk kenyamanan scrolling).
2. **Highlight Matched Skills**: Apakah Anda menyetujui jika skill yang cocok dengan profil mahasiswa diberi penanda warna biru muda aktif dengan ikon centang kecil agar mahasiswa langsung tahu mengapa proyek tersebut direkomendasikan untuknya?

