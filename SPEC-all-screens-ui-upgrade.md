# Spesifikasi Desain: Standardisasi UI Seluruh Layar Sesuai Desain Beranda

## 1. Latar Belakang & Tujuan
Pengguna meminta agar seluruh layar dalam aplikasi TeamMatch diperbarui antarmuka pengguna (UI)-nya untuk menyesuaikan dengan bahasa visual, pewarnaan, dan bentuk (shapes/cards/pills/typography) yang telah diimplementasikan pada halaman **Beranda** (Stitch Design System "Aetheric Fluidity").

Saat ini, Beranda telah memiliki standar desain modern:
- **Font**: Inter (Family Inter dengan heading extra bold w800, body w500/w600).
- **Pewarnaan**: Background `#F4F7FB`, Surface `#FFFFFF`, Border `#E2E8F0`, Primary Cobalt `#2563EB`, aksen pastel terkurasi (Emerald `#DCFCE7`/`#166534`, Sky Blue `#E0F2FE`/`#0369A1`, Purple `#F3E8FF`/`#6B21A8`, Amber `#FEF3C7`/`#92400E`).
- **Bentuk (Shapes)**: Card dengan rounded corners `BorderRadius.circular(20)` - `24`, border halus 1.0px, elevasi 0 dengan `AppColors.cardShadow` atau `AppColors.subtleShadow`.
- **Komponen**:
  - Tombol aksi: Stadium pill button (`StadiumBorder()` atau `BorderRadius.circular(999)`), tinggi konsisten 44-48px.
  - Badges/Chips: Pill badges dengan padding kompak, background pastel lembut, dan teks tebal teratur.
  - Search/Inputs: Pill radius dengan background putih dan border bersih.
  - Header & AppBars: Flat, bersih, title tegas berukuran 18-22px, icon buttons melingkar/rounded dengan tooltip.

## 2. Cakupan Layar yang Ditingkatkan

| No | Modul / Layar | Berkas Sumber | Peningkatan UI Utama |
|---|---|---|---|
| 1 | **Theme & Global Components** | `lib/app/theme.dart`, `app_text_field.dart`, `app_button.dart`, `state_views.dart` | Penegasan Card shape radius 20px, Button StadiumBorder, Input pill radius 999, State views (Empty, Error, Loading) dengan ilustrasi & rounded container. |
| 2 | **Jelajah / Discovery** | `discovery_screen.dart`, `project_card.dart` | Search bar pill modern, filter category chips bergaya pill soft pastel, modal filter bottom sheet berdesain modern rounded card, project card dengan shadow lembut dan role badges pill. |
| 3 | **Rekomendasi (SPK SAW)** | `recommendations_screen.dart`, `recommendation_card.dart`, `saw_breakdown_dialog.dart` | Dropdown selector rounded card dengan icon aksen, notice banner SAW dengan background pale dan border halus, card rekomendasi dengan circular match badge dan pill action buttons. |
| 4 | **Profil Kandidat & Detail Profil** | `candidate_profile_screen.dart`, `profile_screen.dart`, `edit_profile_screen.dart` | Hero card profil bergradien lembut, tiles statistik rounded berdivider halus, chips keahlian/minat pill pastel, modal ganti akun demo modern, form edit dengan avatar picker melingkar berbadge kamera. |
| 5 | **Pesan & Ruang Chat** | `inbox_screen.dart`, `chat_room_screen.dart` | Card percakapan rounded 20px dengan avatar inisial berwarna, badge unread melingkar, bubble chat modern (outgoing cobalt pill, incoming light slate pill), input bar chat pill dengan tombol send melingkar. |
| 6 | **Rincian & Form Proyek** | `project_detail_screen.dart`, `project_form_screen.dart` | Banner poster rounded 20px, section header extra bold, container kriteria SAW dengan visualisasi bobot modern, chips ketersediaan role dinamis, floating action bar pill. |
| 7 | **Pusat Lomba & Pengingat** | `competition_catalog_screen.dart`, `competition_detail_screen.dart`, `competition_reminders_screen.dart` | Kartu lomba berbingkai rounded 20px, badge urgensi & hadiah pill pastel, tombol navigasi konsisten, detail banner dengan deadline chip melingkar. |
| 8 | **Pengaturan & Notifikasi** | `settings_screen.dart`, `notifications_screen.dart` | Group container cards rounded 20px berborder halus, icon leading berlatar soft pastel melingkar, switch toggle modern, item notifikasi clean card. |
| 9 | **Autentikasi & Onboarding** | `login_screen.dart`, `register_screen.dart`, `onboarding_screen.dart` | Canvas bergradien radiant sky blue seperti Beranda, card formulir floating modern, input textfield pill, tombol primary stadium pill, quick demo account selector pill. |

## 3. Batasan Teknis & Backward Compatibility
1. **Zero Test Regressions**: Seluruh 108 automated tests yang ada (`flutter test`) **WAJIB** tetap hijau (100% Passed).
2. **Key Preservation**: Semua `Key('...')` yang telah digunakan dalam automated tests tidak boleh diubah atau dihapus.
3. **Typography**: Menggunakan font `Inter` secara konsisten di seluruh teks dengan hierarchy `AppTypography`.
4. **Clean Code**: Tidak ada lint error (`flutter analyze` harus menghasilkan `No issues found!`).
5. **APK Release**: Build APK terbaru disimpan di `d:\KULIAH\semester 5\TeamMatcchapps\TeamMatch-v1.0.apk`.
