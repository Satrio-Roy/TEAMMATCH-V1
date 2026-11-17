import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';

void main() {
  group('Profile Flow Tests', () {
    testWidgets('ProfileScreen renders details and navigates to edit profile', (
      WidgetTester tester,
    ) async {
      await tester.pumpWidget(const TeamMatchApp());
      await tester.pumpAndSettle();

      // Go to Profil tab
      await tester.tap(find.byIcon(Icons.person_outline_rounded));
      await tester.pumpAndSettle();

      // Assert user details
      expect(find.text('Ahmad Fauzan'), findsOneWidget);
      expect(find.text('NIM: 220101001'), findsOneWidget);
      expect(find.text('Tersedia'), findsOneWidget);
      expect(find.text('IPK'), findsOneWidget);
      expect(find.text('3.78'), findsOneWidget);
      expect(find.text('Keahlian (Skills)'), findsOneWidget);
      expect(find.text('Flutter'), findsOneWidget);

      // Tap Edit Profil Saya
      await tester.ensureVisible(find.text('Edit Profil Saya'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Edit Profil Saya'));
      await tester.pumpAndSettle();

      // Assert EditProfileScreen
      expect(find.text('Edit Profil Mahasiswa'), findsOneWidget);
      expect(find.text('Indeks Prestasi Kumulatif (IPK)'), findsOneWidget);
      expect(find.text('Keahlian (Skills)'), findsOneWidget);

      // Edit IPK
      final gpaField = find.widgetWithText(TextFormField, '3.78');
      await tester.enterText(gpaField, '3.85');
      await tester.pumpAndSettle();

      // Add a new skill
      await tester.enterText(
        find.widgetWithText(
          TextFormField,
          'Tambah keahlian (misal: Flutter, MySQL)',
        ),
        'Kubernetes',
      );
      // Tap the first 'Tambah' button (skills)
      final tambahButtons = find.widgetWithText(ElevatedButton, 'Tambah');
      expect(tambahButtons, findsWidgets);
      await tester.ensureVisible(tambahButtons.first);
      await tester.pumpAndSettle();
      await tester.tap(tambahButtons.first);
      await tester.pumpAndSettle();

      // Assert Kubernetes chip appears
      expect(find.text('Kubernetes'), findsOneWidget);

      // Scroll to Simpan Perubahan and submit
      await tester.ensureVisible(find.text('Simpan Perubahan'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Simpan Perubahan'));
      await tester.pumpAndSettle();

      // Should return back to ProfileScreen and display success snackbar
      expect(find.text('Profil berhasil diperbarui!'), findsOneWidget);
      expect(find.text('Profil Saya'), findsOneWidget);
      expect(find.text('Kubernetes'), findsOneWidget);
      expect(find.text('3.85'), findsOneWidget);
    });

    testWidgets(
      'Saved projects flow: bookmark project in Jelajah, view in Profile, and remove',
      (WidgetTester tester) async {
        tester.view.physicalSize = const Size(800, 2000);
        tester.view.devicePixelRatio = 1.0;
        addTearDown(() {
          tester.view.resetPhysicalSize();
          tester.view.resetDevicePixelRatio();
        });

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Initially in Profil tab, check 'Tersimpan' stat is 0
        await tester.tap(find.byIcon(Icons.person_outline_rounded));
        await tester.pumpAndSettle();

        expect(find.text('Tersimpan'), findsOneWidget);

        // Beralih ke tab Portofolio & Simpanan
        await tester.tap(find.text('Portofolio & Simpanan'));
        await tester.pumpAndSettle();

        expect(find.text('Lowongan Proyek Tersimpan'), findsOneWidget);
        expect(find.text('Belum ada lowongan tersimpan'), findsOneWidget);

        // Go to Jelajah tab
        await tester.tap(find.byIcon(Icons.explore_outlined));
        await tester.pumpAndSettle();

        // Find the first bookmark button on a ProjectCard and tap it
        final bookmarkButtons = find.byTooltip('Simpan Lowongan');
        expect(bookmarkButtons, findsWidgets);
        await tester.tap(bookmarkButtons.first);
        await tester.pumpAndSettle();

        // Go back to Profil tab
        await tester.tap(find.byIcon(Icons.person_outline_rounded));
        await tester.pumpAndSettle();

        // Beralih ke tab Portofolio & Simpanan untuk melihat lowongan tersimpan
        await tester.tap(find.text('Portofolio & Simpanan'));
        await tester.pumpAndSettle();

        // Now 'Tersimpan' should be 1 and the saved project item should appear
        expect(find.text('1'), findsWidgets);
        expect(find.text('Belum ada lowongan tersimpan'), findsNothing);

        final removeButton = find.byTooltip('Hapus dari Simpanan');
        expect(removeButton, findsOneWidget);
        await tester.ensureVisible(removeButton);
        await tester.pumpAndSettle();

        // Remove from saved list directly from ProfileScreen
        await tester.tap(removeButton);
        await tester.pumpAndSettle();

        // Expect empty state to reappear
        expect(find.text('Belum ada lowongan tersimpan'), findsOneWidget);
        expect(find.text('Proyek dihapus dari simpanan'), findsOneWidget);
      },
    );
  });
}
