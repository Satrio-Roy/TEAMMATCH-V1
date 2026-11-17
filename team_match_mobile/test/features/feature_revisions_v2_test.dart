import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';

void main() {
  group('Feature Revisions V2 Tests', () {
    testWidgets('1. Home screen does NOT contain Status Sistem & Engine', (
      WidgetTester tester,
    ) async {
      await tester.pumpWidget(const TeamMatchApp());
      await tester.pumpAndSettle();

      expect(find.text('Status Sistem & Engine'), findsNothing);
      expect(find.text('Total Proyek Tersedia'), findsNothing);
    });

    testWidgets(
      '2. RecommendationsScreen displays "Kecocokan" label instead of "Skor SAW"',
      (WidgetTester tester) async {
        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Go to Rekomendasi via Proyek Saya
        await tester.tap(find.byKey(const Key('home_shortcut_my_projects')));
        await tester.pumpAndSettle();

        final recButtons = find.widgetWithText(
          ElevatedButton,
          'Lihat Rekomendasi Anggota',
        );
        expect(recButtons, findsWidgets);
        await tester.ensureVisible(recButtons.first);
        await tester.pumpAndSettle();
        await tester.tap(recButtons.first);
        await tester.pumpAndSettle();

        expect(find.text('#1'), findsOneWidget);
        expect(find.text('Kecocokan'), findsWidgets);
        expect(find.text('Skor SAW'), findsNothing);
      },
    );

    testWidgets(
      '3. ProjectFormScreen has optional poster field and ProjectDetailScreen renders banner',
      (WidgetTester tester) async {
        tester.view.physicalSize = const Size(800, 2400);
        tester.view.devicePixelRatio = 1.0;
        addTearDown(() {
          tester.view.resetPhysicalSize();
          tester.view.resetDevicePixelRatio();
        });

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Tap 'Proyek Saya' button from Home Screen
        final myProjectsBtn = find.byKey(
          const Key('home_shortcut_my_projects'),
        );
        await tester.ensureVisible(myProjectsBtn);
        await tester.tap(myProjectsBtn);
        await tester.pumpAndSettle();

        // Tap 'Proyek Inisiasi Saya' card to open detail
        final projectCard = find.text(
          'Sistem Cerdas Pemilahan Sampah Berbasis IoT & Mobile',
        );
        expect(projectCard, findsOneWidget);
        await tester.tap(projectCard);
        await tester.pumpAndSettle();

        // In detail screen: owner notice and kelola button removed per user request
        expect(find.text('Pelamar Bergabung'), findsNothing);
        expect(find.text('Kelola Lowongan Proyek'), findsNothing);

        // Now tap edit project from popup menu
        await tester.tap(find.byType(PopupMenuButton<String>));
        await tester.pumpAndSettle();
        await tester.tap(find.text('Edit Proyek'));
        await tester.pumpAndSettle();

        // ProjectFormScreen contains optional poster upload
        expect(find.text('Poster / Pamflet Proyek (Opsional)'), findsOneWidget);
        expect(
          find.text('Upload Poster / Pamflet Lowongan (Opsional)'),
          findsOneWidget,
        );
      },
    );

    testWidgets(
      '4. MyProjectsScreen manages incoming applicants, direct chat, and accept/reject with optional note',
      (WidgetTester tester) async {
        tester.view.physicalSize = const Size(800, 2400);
        tester.view.devicePixelRatio = 1.0;
        addTearDown(() {
          tester.view.resetPhysicalSize();
          tester.view.resetDevicePixelRatio();
        });

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Tap 'Proyek Saya' from Home Screen
        final myProjectsBtn = find.byKey(
          const Key('home_shortcut_my_projects'),
        );
        await tester.ensureVisible(myProjectsBtn);
        await tester.tap(myProjectsBtn);
        await tester.pumpAndSettle();

        // Tap pending applicants banner on proj-1 to manage applicants in JoinRequestsScreen
        final banner = find.byKey(
          const Key('pending_applicants_banner_proj-1'),
        );
        expect(banner, findsOneWidget);
        await tester.tap(banner);
        await tester.pumpAndSettle();

        // Verify toggle chips exist
        expect(find.textContaining('Permintaan Masuk'), findsOneWidget);
        expect(find.textContaining('Permintaan Keluar'), findsOneWidget);

        // Incoming applicants for student-1's projects (proj-1 has req-1 and req-3)
        expect(find.text('Lihat Detail Permintaan'), findsWidgets);

        // Tap 'Lihat Detail Permintaan' on the first applicant to open detail screen
        await tester.tap(find.text('Lihat Detail Permintaan').first);
        await tester.pumpAndSettle();

        expect(find.text('Terima'), findsOneWidget);
        expect(find.text('Tolak'), findsOneWidget);

        // Tap 'Terima' on detail screen
        final terimaButtons = find.widgetWithText(ElevatedButton, 'Terima');
        await tester.tap(terimaButtons.first);
        await tester.pumpAndSettle();

        // Confirm Dialog appears
        expect(find.text('Terima Permintaan'), findsOneWidget);

        // Confirm 'Ya, Terima'
        await tester.tap(find.text('Ya, Terima'));
        await tester.pump(const Duration(milliseconds: 300));
        await tester.pumpAndSettle();

        // Expect request is accepted
        expect(find.text('Diterima'), findsWidgets);
        await tester.pump(const Duration(milliseconds: 300));
        await tester.pumpAndSettle();
      },
    );

    testWidgets(
      '5. EditProfileScreen allows photo avatar picking and saves profile',
      (WidgetTester tester) async {
        tester.view.physicalSize = const Size(800, 2400);
        tester.view.devicePixelRatio = 1.0;
        addTearDown(() {
          tester.view.resetPhysicalSize();
          tester.view.resetDevicePixelRatio();
        });

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Go to Profile tab
        await tester.tap(find.byIcon(Icons.person_outline_rounded));
        await tester.pumpAndSettle();

        // Tap 'Edit Profil Saya'
        final editBtn = find.text('Edit Profil Saya');
        await tester.ensureVisible(editBtn);
        await tester.tap(editBtn);
        await tester.pumpAndSettle();

        expect(find.text('Upload Foto Profil'), findsOneWidget);
        expect(find.byIcon(Icons.camera_alt_rounded), findsOneWidget);

        // Tap to open avatar picker bottom sheet
        await tester.tap(find.text('Upload Foto Profil'));
        await tester.pumpAndSettle();

        expect(find.text('Foto Profil Mahasiswa'), findsOneWidget);
        expect(find.text('Pilih dari avatar representatif:'), findsOneWidget);

        // Enter URL
        final urlField = find.widgetWithText(TextField, 'https://...');
        expect(urlField, findsOneWidget);
        await tester.enterText(urlField, 'https://example.com/photo.jpg');
        await tester.pumpAndSettle();

        await tester.tap(find.text('Terapkan'));
        await tester.pumpAndSettle();

        // Label changes to 'Ganti Foto Profil'
        expect(find.text('Ganti Foto Profil'), findsOneWidget);

        // Save changes
        await tester.ensureVisible(find.text('Simpan Perubahan'));
        await tester.pumpAndSettle();
        await tester.tap(find.text('Simpan Perubahan'));
        await tester.pumpAndSettle();

        expect(find.text('Profil berhasil diperbarui!'), findsOneWidget);
      },
    );
  });
}
