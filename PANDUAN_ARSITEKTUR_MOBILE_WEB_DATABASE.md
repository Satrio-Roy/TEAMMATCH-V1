# Panduan Arsitektur & Strategi Integrasi Mobile, Web, dan Database Terpusat — TeamMatch

Dokumen ini disusun sebagai panduan teknis dan acuan tim pengembang dalam membangun ekosistem **TeamMatch** yang mencakup aplikasi **Flutter Mobile**, **Portal Web Mahasiswa**, **Web Admin Panel**, dan **Satu Database Terpusat (Shared Database)**.

---

## 1. Ringkasan Eksekutif & Jawaban Atas Pertanyaan Kunci

| Pertanyaan Pengembang | Rekomendasi Terbaik | Alasan Utama |
|---|---|---|
| **1. Struktur Folder Projek**<br>*(Dipisah folder atau dijadikan satu?)* | **Monorepo Berdampingan**<br>Folder `team_match_mobile/` dan `team_match_web/` berada dalam satu folder induk `TeamMatcchapps/`. | Memudahkan kolaborasi tim dalam satu workspace IDE, mempermudah pelacakan commit Git yang sinkron, namun dependensi masing-masing (Composer vs Pubspec) tetap independen dan rapi. |
| **2. Keamanan Menyambungkan Database**<br>*(Apakah aman?)* | **Sangat Aman (100% Aman)**<br>Dengan mematuhi aturan standar industri: Flutter Mobile **TIDAK** konek langsung ke MySQL, melainkan melalui **REST API Laravel (Laravel Sanctum)**. | Kredensial database (username, password, port) tidak pernah disimpan di aplikasi mobile, sehingga terhindar dari bahaya pembajakan (*reverse engineering* file APK). |
| **3. Tingkat Kesulitan Pengelolaan**<br>*(Sulit atau tidak jika databasenya cuma satu?)* | **Jauh Lebih Mudah & Efisien**<br>Menggunakan konsep *Single Source of Truth*. | Tidak memerlukan mekanisme sinkronisasi atau replikasi antar-database yang rumit. Perubahan data di HP mahasiswa otomatis langsung ter-update di dashboard web admin secara seketika (*real-time*). |

---

## 2. Diagram Arsitektur Sistem Terintegrasi

Diagram berikut menggambarkan bagaimana aplikasi mobile dan portal web berkomunikasi dengan satu database melalui gerbang Laravel:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        SHARED DATABASE (MYSQL)                         │
│   Tabel: users, student_profiles, projects, project_members,           │
│          join_requests, invitations, competitions, saw_criteria        │
└───────────────────────────────────▲────────────────────────────────────┘
                                    │ (Koneksi Internal Port 3306)
                                    │ Dikendalikan Penuh oleh Eloquent ORM
                        ┌───────────┴───────────┐
                        │    BACKEND LARAVEL    │
                        │    (team_match_web)   │
                        └─────▲───────────▲─────┘
                              │           │
     (A) REST API Endpoint    │           │ (B) Web Controller & Filament Admin
     Header: Bearer Token     │           │     Otentikasi: Session + CSRF
     Format: JSON Response    │           │     Tampilan: Blade / Filament Dashboard
                              │           │
           ┌──────────────────┴──┐     ┌──┴────────────────────────────────┐
           │   FLUTTER MOBILE    │     │      PORTAL WEB TEAMMATCH         │
           │     (Mahasiswa)     │     │  • Web Mahasiswa (Fitur sama)     │
           │ • Cari Proyek       │     │  • Web Admin Panel (Monitoring,   │
           │ • Lamar & Undangan  │     │    Validasi, SPK SAW, & Laporan)  │
           │ • SPK Rekomendasi   │     └───────────────────────────────────┘
           │ • Chat 1-on-1       │
           └─────────────────────┘
```

---

## 3. Struktur Folder Monorepo yang Direkomendasikan

Seluruh kode sumber disimpan dalam satu repositori induk agar dosen penguji atau rekan satu tim dapat langsung membuka dan mengecek seluruh proyek sekaligus:

```text
TeamMatcchapps/
│
├── team_match_mobile/               <-- APLIKASI MOBILE (FLUTTER)
│   ├── android/                     <-- Konfigurasi build APK Android
│   ├── ios/                         <-- Konfigurasi build iOS
│   ├── lib/
│   │   ├── app/                     <-- Tema, navigasi rute, shell UI
│   │   ├── core/                    <-- Konstanta warna, typography, helpers
│   │   └── features/
│   │       ├── auth/                <-- Login & Register Mahasiswa
│   │       ├── discovery/           <-- Jelajah Proyek PJBL
│   │       ├── projects/            <-- Kelola Proyek, Pelamar, & Undangan
│   │       ├── recommendations/     <-- SPK SAW Rekomendasi Anggota
│   │       ├── competitions/        <-- Katalog Lomba & Pengingat Deadline
│   │       └── chat/                <-- Chat 1-on-1 antar Mahasiswa
│   └── pubspec.yaml                 <-- Dependensi Flutter (provider, http, dll)
│
├── team_match_web/                  <-- BACKEND & WEB PORTAL (LARAVEL)
│   ├── app/
│   │   ├── Http/Controllers/Api/    <-- Controller khusus REST API Mobile (Auth, Project, SAW)
│   │   ├── Http/Controllers/Web/    <-- Controller khusus Web Mahasiswa
│   │   ├── Filament/Resources/      <-- Resource Dashboard Web Admin (CRUD Otomatis)
│   │   └── Models/                  <-- Eloquent Models (User, Project, Competition, dll)
│   ├── database/
│   │   ├── migrations/              <-- Skema tabel terpusat
│   │   └── seeders/                 <-- Data awal demo mahasiswa & dosen
│   ├── routes/
│   │   ├── api.php                  <-- Rute API untuk Flutter (`/api/v1/...`)
│   │   └── web.php                  <-- Rute Web Mahasiswa & Admin (`/admin/...`)
│   └── composer.json                <-- Dependensi PHP/Laravel
│
├── docs/                            <-- DOKUMENTASI & RANCANGAN
│   ├── ADMIN_WEB_ARCHITECTURE.md    <-- Blueprint fitur Web Admin
│   ├── INFORMATION_ARCHITECTURE.md  <-- Peta informasi sistem
│   └── PANDUAN_ARSITEKTUR_...md     <-- Berkas panduan ini
│
└── TeamMatch-v1.0.apk               <-- File instalasi APK rilis siap uji
```

---

## 4. Keamanan: Mengapa Arsitektur Ini Terjamin Aman?

### ⚠️ Bahaya Fatal Jika Mobile Konek Langsung ke Database (Anti-Pattern):
Jika aplikasi Android menghubungkan koneksi MySQL langsung (misal menggunakan library driver MySQL di Flutter):
- File `.apk` dapat diekstrak atau di-*decompile* menggunakan tool seperti `apktool` atau `JADX`.
- String koneksi (`host=103.xxx.xxx.xxx; user=root; password=rahasia; dbname=teammatch`) akan terbaca dengan jelas.
- Siapapun yang membaca kredensial tersebut bisa menghapus seluruh tabel database secara langsung lewat terminal MySQL luar.

###  Solusi Aman dengan Laravel Gateway (Best Practice):
1. **Database Terisolasi**: Port database (3306) hanya dibuka untuk `localhost` (127.0.0.1) server. Pihak luar tidak bisa menyentuh MySQL secara langsung.
2. **Autentikasi Token Aman (Laravel Sanctum)**:
   - Ketika mahasiswa login di mobile, Flutter mengirim `email/NIM` dan `password` ke endpoint `/api/login`.
   - Laravel memvalidasi kecocokan hash password (Bcrypt). Jika cocok, Laravel mengeluarkan token string acak (*Bearer Token*).
   - Setiap pemanggilan data selanjutnya (misal: mengambil daftar proyek), Flutter hanya melampirkan token tersebut pada header:
     ```http
     Authorization: Bearer 3|QweRtyUiOp1234567890abcdef...
     ```
   - Mahasiswa hanya bisa melihat dan mengubah data milik akunnya sendiri.
3. **Role-Based Access Control (RBAC)**:
   - Akun mahasiswa tidak akan pernah bisa mengakses rute admin karena dihalau oleh Middleware Laravel di level server.

---

## 5. Skema Database Bersama (Shared Database Schema)

Hanya ada **SATU** database yang digunakan bersama. Pembedaan hak akses mahasiswa dan admin dilakukan melalui kolom `role` pada tabel `users`.

### Contoh Skema Tabel Kunci:

#### 1. Tabel `users`
Menampung seluruh akun baik mahasiswa, dosen pembimbing, maupun admin kampus.
```sql
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('mahasiswa', 'dosen', 'admin_jurusan', 'super_admin') DEFAULT 'mahasiswa',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);
```

#### 2. Tabel `student_profiles`
Menyimpan data spesifik mahasiswa (digunakan untuk kalkulasi algoritma SPK SAW).
```sql
CREATE TABLE student_profiles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED UNIQUE NOT NULL,
    nim VARCHAR(20) UNIQUE NOT NULL,
    study_program VARCHAR(100) NOT NULL, -- TRPL, TRI, TRE, MI
    cohort_year INT NOT NULL,            -- 2023, 2024, 2025
    gpa DECIMAL(3, 2) NOT NULL,          -- IPK (misal: 3.85)
    skills JSON NULL,                    -- Array skill tags (UI/UX, Flutter, Laravel, IoT)
    portfolio_links JSON NULL,           -- Array link github / behance
    avatar_url VARCHAR(500) NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

#### 3. Tabel `projects` (Lowongan Proyek PJBL)
```sql
CREATE TABLE projects (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    creator_id BIGINT UNSIGNED NOT NULL,  -- Relasi ke users (mahasiswa inisiator)
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,       -- Software & Mobile, IoT & Lingkungan, dsb.
    member_slots INT NOT NULL,            -- Total kuota tim (misal: 4)
    target_programs JSON NOT NULL,        -- Array prodi sasaran
    target_cohorts JSON NOT NULL,         -- Array angkatan sasaran
    saw_weights JSON NOT NULL,            -- Bobot 6 kriteria SAW (Total 100%)
    status ENUM('buka', 'penuh', 'selesai', 'ditolak_admin') DEFAULT 'buka',
    deadline DATE NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE
);
```

#### 4. Tabel `competitions` (Katalog Lomba)
Dikelola oleh **Admin** di Web, dibaca dan disimpan oleh **Mahasiswa** di Mobile/Web.
```sql
CREATE TABLE competitions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    organizer VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    deadline DATE NOT NULL,
    reward_pool VARCHAR(100) NULL,
    registration_fee VARCHAR(100) NULL,
    guidebook_url VARCHAR(500) NULL,
    poster_url VARCHAR(500) NULL,
    created_by BIGINT UNSIGNED NOT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (created_by) REFERENCES users(id)
);
```

---

## 6. Matriks Perbandingan Fitur: Mobile vs Web Mahasiswa vs Web Admin

| Fitur Utama | Flutter Mobile (Mahasiswa) | Web Mahasiswa | Web Admin Panel (Filament) |
|---|:---:|:---:|:---:|
| **Login & Register** | ✅ (Via REST API) | ✅ (Via Web Form) | ✅ (Khusus Admin/Dosen) |
| **Jelajah & Lamar Proyek PJBL** | ✅ (Kartu responsif) | ✅ (Tabel & Grid web) | 👁️ (Hanya memantau) |
| **Inisiasi Proyek & Atur Bobot SAW** | ✅ (Form terintegrasi) | ✅ (Form desktop) | 👁️ (Validasi / Moderasi) |
| **Hitung Rekomendasi Rekan (SPK SAW)** | ✅ (SAW Engine) | ✅ (SAW Engine) | ⚙️ (Simulator & Master Bobot) |
| **Chat Privat 1-on-1** | ✅ (Realtime UI) | ✅ (Inbox percakapan) | ❌ (Privat mahasiswa) |
| **Katalog Lomba & Set Pengingat** | ✅ (Bookmark & Alert) | ✅ (Lihat & Download) | ✏️ (Input CRUD, Edit, Hapus) |
| **Monitoring Keterisian Tim Kampus** | ❌ | ❌ | ✅ (Statistik grafik & metrik) |
| **Intervensi Pasangkan Mahasiswa Tertinggal** | ❌ | ❌ | ✅ (Fitur bantu pasangkan tim) |
| **Import Massal Mahasiswa (SIAKAD Excel)** | ❌ | ❌ | ✅ (Upload batch file .xlsx) |
| **Ekspor Laporan Rekap Tim ke PDF/Excel** | ❌ | ❌ | ✅ (Cetak dokumen resmi kampus) |

---

## 7. Rekomendasi Toolset & Library Pendukung

1. **Framework Backend & Web**:
   - **Laravel 11 / 12**: Standar industri, dokumentasi sangat lengkap, sintaks rapi, dan performa tinggi.
2. **Otentikasi API Mobile**:
   - **Laravel Sanctum**: Paket resmi Laravel untuk otentikasi token API yang ringan, cepat, dan aman.
3. **Admin Panel Generator**:
   - **Filament PHP (v3)**: Sangat direkomendasikan! Gratis dan open-source. Otomatis menghasilkan UI dashboard admin yang modern, tabel filter canggih, modal input, serta grafik statistik tanpa perlu menulis ribuan baris HTML/CSS manual.
4. **Koneksi Mobile HTTP**:
   - Di Flutter, gunakan package `http` atau `dio` untuk memanggil endpoint JSON dari Laravel.

---

## 8. Langkah-Langkah Konkret Pelaksanaan (Roadmap Tim)

```mermaid
graph LR
    Step1["1. Init Laravel<br>(team_match_web)"] --> Step2["2. Migration Database<br>(Tabel Terpusat)"]
    Step2 --> Step3["3. Install Sanctum<br>& Filament Admin"]
    Step3 --> Step4["4. Buat REST API<br>(Auth, Proyek, Lomba)"]
    Step4 --> Step5["5. Sambungkan Flutter<br>Mobile ke API Laravel"]
    Step5 --> Step6["6. Uji Coba Bersama<br>& Deployment"]
```

1. **Tahap 1**: Buat folder projek Laravel di dalam `TeamMatcchapps/team_match_web`.
2. **Tahap 2**: Tulis file migrasi database (`database/migrations/`) sesuai skema bersama di atas dan jalankan `php artisan migrate`.
3. **Tahap 3**: Pasang Laravel Sanctum untuk rute API dan Filament untuk admin panel (`composer require filament/filament`).
4. **Tahap 4**: Buat controller API di `app/Http/Controllers/Api/` untuk melayani login, register, daftar proyek, pelamar, dan rekomendasi SAW.
5. **Tahap 5**: Di Flutter (`team_match_mobile`), ganti `MockRepository` menjadi pemanggilan HTTP asli (`http.get` / `http.post`) ke server Laravel.
6. **Tahap 6**: Uji coba aliran data: Mahasiswa membuat proyek di aplikasi HP $\rightarrow$ Admin memeriksa dan menyetujui proyek di Web Admin $\rightarrow$ Proyek langsung tampil di daftar eksplorasi.

---

> **Catatan Tim**: Dokumen ini dapat dibagikan kepada seluruh anggota tim dan dosen pembimbing sebagai acuan arsitektur sistem resmi proyek **TeamMatch**.
