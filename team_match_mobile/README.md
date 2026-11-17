# TeamMatch Mobile

Aplikasi mobile kolaborasi dan pencarian anggota tim untuk proyek Project-Based Learning (PJBL) mahasiswa berbasis Flutter Android dengan dukungan Sistem Pendukung Keputusan (SPK) Simple Additive Weighting (SAW).

---

## 1. Prasyarat Lingkungan (Environment)

- **Flutter SDK:** 3.41.2 (channel stable)
- **Dart SDK:** 3.11.0 (windows_x64)
- **Android SDK:** 36.1.0 (`C:\Android\Sdk`)
- **JDK:** OpenJDK 21 (bundled with Android Studio)
- **Target OS:** Android (Emulator / Real Device)

---

## 2. Struktur Proyek (Feature-First)

```
team_match_mobile/
├── lib/
│   ├── app/                     # Konfigurasi aplikasi, theme tokens, router
│   │   ├── app.dart
│   │   ├── router.dart
│   │   └── theme.dart
│   ├── core/                    # Reusable elements, constants, utils, errors, widgets
│   │   ├── constants/           # Colors, typography, app constants
│   │   ├── errors/              # Custom exceptions & failures
│   │   ├── utils/               # Formatters, helpers
│   │   └── widgets/             # Reusable buttons, inputs, chips, state views
│   └── features/                # Feature-first modules
│       ├── auth/                # Mock login & registrasi demonstrasi
│       ├── profile/             # Profil mahasiswa & edit profil
│       ├── projects/            # CRUD proyek & detail
│       ├── discovery/           # Jelajah proyek, pencarian & filter
│       ├── recommendations/     # SPK SAW candidate matching
│       ├── chat/                # Inbox & chat privat 1-on-1 lokal
│       └── settings/            # Pengaturan & switch akun demo
└── test/
    ├── core/
    ├── features/
    ├── repositories/
    └── recommendations/
```

---

## 3. Cara Menjalankan Aplikasi & Pengujian

### Instalasi Dependensi:
```bash
flutter pub get
```

### Static Analysis (Linter):
```bash
flutter analyze
```

### Unit & Widget Testing:
```bash
flutter test
```

### Menjalankan di Emulator / Perangkat Android:
```bash
flutter run
```

---

## 4. Akun Demo Mahasiswa (Seed Mock Data)

| Role / Nama | NIM Dummy | Program Studi | Keahlian Utama |
|---|---|---|---|
| **Ahmad Fauzan** (Default Active) | `220101001` | Teknik Informatika | Flutter, Mobile Development, UI/UX |
| **Siti Nurhaliza** | `220101045` | Sistem Informasi | System Analysis, Business Process, Product Planning |
| **Budi Santoso** | `220102012` | Teknik Informatika | Backend, Laravel, MySQL, REST API |
| **Dewi Anggraini** | `220103008` | Desain Komunikasi Visual | Figma, UI/UX Design, Illustration |
| **Reza Pratama** | `220101089` | Teknik Informatika | QA Testing, Security Testing, Python |

---

## 5. Batasan & Rencana Integrasi Berikutnya

- **Fase 1 (Saat ini):** Berjalan secara lokal penuh dengan Mock Repository di memori. Tidak ada pengiriman data ke internet atau server nyata.
- **Fase 2 (Mendatang):** Integrasi Laravel REST API dengan database MySQL melalui Repository Pattern tanpa mengubah struktur Presentation/UI.
