import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';

void main() {
  group('Project Flow & Discovery Tests', () {
    testWidgets('DiscoveryScreen search and category filter work', (
      WidgetTester tester,
    ) async {
      await tester.pumpWidget(const TeamMatchApp());
      await tester.pumpAndSettle();

      // Go to Jelajah tab
      await tester.tap(find.byIcon(Icons.explore_outlined));
      await tester.pumpAndSettle();

      expect(find.text('Jelajah Proyek PJBL'), findsOneWidget);

      // Search 'sampah'
      final searchField = find.widgetWithText(
        TextField,
        'Cari proyek, deskripsi, atau keahlian...',
      );
      await tester.enterText(searchField, 'sampah');
      await tester.pumpAndSettle();

      expect(
        find.text('Sistem Cerdas Pemilahan Sampah Berbasis IoT & Mobile'),
        findsOneWidget,
      );
      expect(
        find.text('Aplikasi Manajemen PJBL & Matching Tim Kampus'),
        findsNothing,
      );

      // Clear search
      await tester.enterText(searchField, '');
      await tester.pumpAndSettle();

      // Filter category 'Healthcare' using FilterChip widget
      final healthcareChip = find.widgetWithText(FilterChip, 'Healthcare');
      await tester.ensureVisible(healthcareChip);
      await tester.pumpAndSettle();
      await tester.tap(healthcareChip);
      await tester.pumpAndSettle();

      expect(
        find.text('Platform Konseling & Kesehatan Mental Mahasiswa'),
        findsOneWidget,
      );
    });

    testWidgets(
      'ProjectDetailScreen allows viewing details and applying join request',
      (WidgetTester tester) async {
        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Go to Jelajah tab
        await tester.tap(find.byIcon(Icons.explore_outlined));
        await tester.pumpAndSettle();

        // Tap on 'Platform Konseling & Kesehatan Mental Mahasiswa' (owned by Dewi Anggraini, student-4)
        final projectCard = find.text(
          'Platform Konseling & Kesehatan Mental Mahasiswa',
        );
        await tester.ensureVisible(projectCard);
        await tester.pumpAndSettle();
        await tester.tap(projectCard);
        await tester.pumpAndSettle();

        // Check detail elements
        expect(find.text('Detail Proyek'), findsOneWidget);
        expect(find.text('Keahlian yang Dibutuhkan'), findsOneWidget);
        expect(find.text('Ajukan Minat Bergabung'), findsOneWidget);

        // Tap 'Ajukan Minat Bergabung'
        await tester.tap(find.text('Ajukan Minat Bergabung'));
        await tester.pumpAndSettle();

        expect(find.text('Kirim Permintaan Bergabung'), findsOneWidget);

        // Submit join request
        await tester.tap(find.text('Kirim Permintaan Bergabung'));
        await tester.pumpAndSettle();

        // Expect status badge
        expect(find.text('Status Undangan: Menunggu'), findsOneWidget);
        expect(find.text('Batalkan Undangan'), findsOneWidget);
      },
    );

    testWidgets('Create new project through ProjectFormScreen', (
      WidgetTester tester,
    ) async {
      tester.view.physicalSize = const Size(800, 2400);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(() {
        tester.view.resetPhysicalSize();
        tester.view.resetDevicePixelRatio();
      });

      await tester.pumpWidget(const TeamMatchApp());
      await tester.pumpAndSettle();

      // Tap 'Buat Proyek' shortcut on Home tab
      final buatProyekButton = find.byKey(
        const Key('home_shortcut_create_project'),
      );
      await tester.tap(buatProyekButton);
      await tester.pumpAndSettle();

      expect(find.text('Buat Lowongan Proyek'), findsOneWidget);

      // Enter Title
      await tester.enterText(
        find.widgetWithText(
          TextFormField,
          'Contoh: Sistem Cerdas Pemantau Sampah IoT',
        ),
        'Inovasi Aplikasi EduTech Kampus Pintar',
      );

      // Enter Description
      await tester.enterText(
        find.widgetWithText(
          TextFormField,
          'Jelaskan tujuan, ruang lingkup, dan peran yang dicari...',
        ),
        'Pengembangan platform digital modul pembelajaran berbasis microlearning untuk mahasiswa semester awal.',
      );

      final submitButton = find.widgetWithText(
        ElevatedButton,
        'Terbitkan Lowongan Proyek',
      );
      await tester.tap(submitButton);
      await tester.pumpAndSettle();

      // Should return and display success snackbar
      expect(find.text('Proyek baru berhasil dibuat!'), findsOneWidget);
    });

    testWidgets(
      'Create competition project with Fokus Akademik / Lomba Ilmiah preset and high GPA weight',
      (WidgetTester tester) async {
        tester.view.physicalSize = const Size(800, 2400);
        tester.view.devicePixelRatio = 1.0;
        addTearDown(() {
          tester.view.resetPhysicalSize();
          tester.view.resetDevicePixelRatio();
        });

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Tap 'Buat Proyek' shortcut on Home tab
        final buatProyekButton = find.byKey(
          const Key('home_shortcut_create_project'),
        );
        await tester.tap(buatProyekButton);
        await tester.pumpAndSettle();

        // Enter Title for competition
        await tester.enterText(
          find.widgetWithText(
            TextFormField,
            'Contoh: Sistem Cerdas Pemantau Sampah IoT',
          ),
          'Tim Lomba KTI Nasional AI & Big Data',
        );

        // Enter Description
        await tester.enterText(
          find.widgetWithText(
            TextFormField,
            'Jelaskan tujuan, ruang lingkup, dan peran yang dicari...',
          ),
          'Mencari mahasiswa dengan rekam jejak akademik tinggi untuk lomba penulisan ilmiah.',
        );

        // Select 'Fokus Akademik / Lomba Ilmiah' preset chip
        final academicPresetChip = find.widgetWithText(
          ChoiceChip,
          'Fokus Akademik / Lomba Ilmiah',
        );
        expect(academicPresetChip, findsOneWidget);
        await tester.tap(academicPresetChip);
        await tester.pumpAndSettle();

        // Verify IPK weight updated to 35%
        expect(find.text('35%'), findsOneWidget);

        // Tap Terbitkan Lowongan Proyek
        final submitButton = find.widgetWithText(
          ElevatedButton,
          'Terbitkan Lowongan Proyek',
        );
        await tester.tap(submitButton);
        await tester.pumpAndSettle();

        expect(find.text('Proyek baru berhasil dibuat!'), findsOneWidget);
      },
    );

    testWidgets(
      'ProjectDetailScreen allows sharing and bookmarking with snackbar',
      (WidgetTester tester) async {
        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Go to Jelajah tab
        await tester.tap(find.byIcon(Icons.explore_outlined));
        await tester.pumpAndSettle();

        final projectCard = find.text(
          'Platform Konseling & Kesehatan Mental Mahasiswa',
        );
        await tester.ensureVisible(projectCard);
        await tester.pumpAndSettle();
        await tester.tap(projectCard);
        await tester.pumpAndSettle();

        // Share button opens ProjectShareSheet
        final shareButton = find.byKey(
          const Key('project_detail_share_button'),
        );
        expect(shareButton, findsOneWidget);
        await tester.tap(shareButton);
        await tester.pumpAndSettle();
        expect(find.text('Bagikan Lowongan Proyek'), findsOneWidget);

        await tester.tap(find.text('Salin Tautan'));
        await tester.pumpAndSettle();
        expect(find.textContaining('berhasil disalin!'), findsOneWidget);

        // Bookmark button
        final bookmarkButton = find.byKey(
          const Key('project_detail_bookmark_button'),
        );
        expect(bookmarkButton, findsOneWidget);
        await tester.tap(bookmarkButton);
        await tester.pumpAndSettle();

        // Expect SnackBar
        expect(
          find.text('Lowongan proyek disimpan ke profil Anda'),
          findsOneWidget,
        );
      },
    );
  });
}
