# Tasks: UI/UX Soft Blue Modern Upgrade

## Phase 1: Foundation (Design Tokens & Global Theme)
- [x] Task 1.1: Update `AppColors` in `lib/core/constants/app_colors.dart`
  - Implementasi warna Soft Blue modern (`#4385F5`, `#2F6FE4`, `#DCEAFF`, `#EEF5FF`, `#F4F7FC`, `#171D2A`, `#778195`, `#E7ECF4`, `#5FD58A`, `#E2F9E9`, `#9474E8`, `#F0EAFE`, `#F5B84B`, `#EF6A72`) dan token shadow.
- [x] Task 1.2: Refine `AppTypography` in `lib/core/constants/app_typography.dart`
  - Perbarui weight, spacing, dan color mapping sesuai acuan `desain.md`.
- [x] Task 1.3: Upgrade `AppTheme` in `lib/app/theme.dart`
  - Card radius `22px`, Button radius `16px`, Input radius `16px`, Navigation bar dengan indicator pill `#DCEAFF` dan active icon `#4385F5`.
- [x] Task 1.4: Update `CONSTRAINTS.md` to reflect new color palette.

## Phase 2: Core Widgets Polish
- [x] Task 2.1: Upgrade `AppButton` in `lib/core/widgets/app_button.dart`
  - Radius 16px, padding nyaman, efek pressed halus.
- [x] Task 2.2: Upgrade `AppTextField` in `lib/core/widgets/app_text_field.dart`
  - Radius 16px, border halus `#E7ECF4`, focus border `#4385F5`.
- [x] Task 2.3: Upgrade `SkillChip` in `lib/core/widgets/skill_chip.dart`
  - Pill shape (`BorderRadius.circular(999)`), pastel background (`#EEF5FF` / `#DCEAFF`).
- [x] Task 2.4: Upgrade `StateViews` (Empty, Loading, Error) in `lib/core/widgets/state_views.dart`
  - Badge lingkaran pastel `#DCEAFF` dengan ikon `#4385F5`.

## Phase 3: Screen & Component Visual Polish (Preserving Layout)
- [x] Task 3.1: Upgrade `MainShell` (Home Tab & Bottom Bar) in `lib/app/presentation/main_shell.dart`
  - Hero banner gradient `#4385F5` $\rightarrow$ `#2F6FE4`, radius 22px.
  - Pusat Informasi Lomba card pastel lembut.
  - 3 Kotak Aksi Pintas radius 18px, shadow halus, ikon pastel circular backgrounds.
- [x] Task 3.2: Upgrade `ProjectCard` in `lib/features/projects/presentation/widgets/project_card.dart`
  - Radius 22px, border `#E7ECF4`, shadow halus, status badges pastel pill.
- [x] Task 3.3: Upgrade `CompetitionCard` & Urgency Badge in `lib/features/competitions/presentation/widgets/`
  - Radius 22px, status pill badges, pastel colors.
- [x] Task 3.4: Upgrade `NotificationsScreen` in `lib/app/presentation/notifications_screen.dart`
  - TabBar pill container, card radius 20px, chip pill badges.
- [x] Task 3.5: Verify other screens (Discovery, Recommendations, Profile, Chat, Auth)
  - Ensure uniform adherence to soft blue aesthetic without any layout break.

## Phase 4: Quality Gate & Release
- [x] Task 4.1: Static Analysis `flutter analyze` (0 issues).
- [x] Task 4.2: Automated Tests `flutter test` (100% green).
- [x] Task 4.3: Build Release APK `flutter build apk --release` dan copy ke `TeamMatch-v1.0.apk`.
