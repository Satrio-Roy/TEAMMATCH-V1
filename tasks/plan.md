# Plan: Standardisasi UI Seluruh Layar Sesuai Desain Beranda (Stitch Design System)

## 1. Arsitektur & Prinsip Desain
- **Pewarnaan Konsisten**: Menggunakan `AppColors` secara penuh (Primary Cobalt `#2563EB`, Background `#F4F7FB`, Surface `#FFFFFF`, Border `#E2E8F0`, Text Primary `#0F172A`, Text Secondary `#64748B`, Text Muted `#94A3B8`, serta aksen pastel Emerald, Sky Blue, Purple, Amber).
- **Bentuk (Shapes)**:
  - Cards: `BorderRadius.circular(20)` - `BorderRadius.circular(24)` dengan `Border.all(color: AppColors.border, width: 1.0)` dan `AppColors.cardShadow` / `subtleShadow`.
  - Buttons: `StadiumBorder()` / `BorderRadius.circular(999)` dengan tinggi minimum 44-48px untuk aksi utama.
  - Inputs & Search: Pill shape `BorderRadius.circular(999)`, filled white `#FFFFFF`, border halus `#E2E8F0`.
  - Badges/Chips: Pill shape (`BorderRadius.circular(999)` atau `10-12px`) berlatar pastel dengan teks tebal kontras.
- **Tipografi**: Seluruh teks menggunakan font `Inter` dengan hierarki tegas (Headings extra bold w800, body w500/w600).
- **AppBars**: Bersih, flat (elevasi 0), back button melingkar/rounded `Icons.arrow_back_rounded`.

## 2. Rencana Eksekusi Bertahap (Vertical Slices)

### Slice 1: Core Theme & Base Widgets
- Sinkronkan `lib/app/theme.dart`, `app_button.dart`, `app_text_field.dart`, `state_views.dart`, `skill_chip.dart`.
- Menetapkan default Card radius (20px), Button radius (pill stadium), Input radius (pill 999), State view rounded container.

### Slice 2: Jelajah / Discovery & Project Cards
- Perbarui `discovery_screen.dart`: Search bar pill, filter category chips pill pastel, modal filter bottom sheet rounded card.
- Perbarui `project_card.dart`: Kartu 20px rounded, category & status pill badges, avatar inisial berwarna, tombol aksi rapi.

### Slice 3: Rekomendasi (SPK SAW) & Profil Kandidat
- Perbarui `recommendations_screen.dart`, `recommendation_card.dart`, `saw_breakdown_dialog.dart`: Project selector dropdown rounded card, banner SAW transparansi objektif, score badge melingkar, tombol aksi pill.
- Perbarui `candidate_profile_screen.dart`: Hero card header, chip keahlian/minat pastel, floating bar pill.

### Slice 4: Pesan / Inbox & Chat Room
- Perbarui `inbox_screen.dart`: Kartu percakapan rounded 20px, avatar berlatar pastel, unread badge melingkar.
- Perbarui `chat_room_screen.dart`: Bubble chat outgoing cobalt & incoming light slate dengan rounded bubble, input bar pill dan tombol kirim melingkar.

### Slice 5: Profil, Edit Profil & Pengaturan
- Perbarui `profile_screen.dart`: Hero card profil, stats row terstruktur, cards proyek tersimpan.
- Perbarui `edit_profile_screen.dart`: Avatar picker berbadge kamera, pill text fields, stadium save button.
- Perbarui `settings_screen.dart`: Grouped 20px rounded cards, icon containers pastel melingkar.

### Slice 6: Detail Proyek & Form Proyek
- Perbarui `project_detail_screen.dart`: Banner poster rounded, section headers extra bold, card kriteria SAW, slot role chips.
- Perbarui `project_form_screen.dart`: Segmented headers, pill inputs, stylish weight sliders, submit pill button.

### Slice 7: Pusat Lomba & Notifikasi
- Perbarui `competition_catalog_screen.dart`, `competition_detail_screen.dart`, `competition_reminders_screen.dart`: Kartu lomba rounded 20px, badge urgensi pill pastel, deadline banner.
- Perbarui `notifications_screen.dart`: Card notifikasi bersih dengan icon status melingkar.

### Slice 8: Autentikasi (Login, Register, Onboarding)
- Perbarui `login_screen.dart`, `register_screen.dart`, `onboarding_screen.dart`: Background gradient radiant sky blue seperti Beranda, floating white card 24px, pill input, stadium button.

### Slice 9: Verifikasi & Rilis
- Jalankan `flutter analyze` (target: 0 issues).
- Jalankan `flutter test` (seluruh 108 test lulus hijau).
- Build APK release: `flutter build apk --release` -> salin ke `TeamMatch-v1.0.apk`.
