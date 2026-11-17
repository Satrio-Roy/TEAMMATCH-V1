import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';

void main() {
  testWidgets(
    'MainShell 4-tab bottom navigation & Rekomendasi from Proyek Saya smoke test',
    (WidgetTester tester) async {
      await tester.pumpWidget(const TeamMatchApp());
      await tester.pumpAndSettle();

      // Pastikan Beranda tampil dan seksi Proyek Saya telah dihapus dari Beranda
      expect(find.text('Selamat Datang,'), findsOneWidget);
      expect(find.text('Pusat Informasi Lomba'), findsOneWidget);
      expect(
        find.byKey(const Key('home_section_my_projects_title')),
        findsNothing,
      );

      // Navbar tidak lagi memiliki tab Rekomendasi
      expect(
        find.descendant(
          of: find.byType(NavigationBar),
          matching: find.text('Rekomendasi'),
        ),
        findsNothing,
      );

      // Buka Proyek Saya via shortcut pill
      await tester.tap(find.byKey(const Key('home_shortcut_my_projects')));
      await tester.pumpAndSettle();

      // Buka Rekomendasi Anggota dari kartu di Proyek Saya
      final recButton = find.widgetWithText(
        ElevatedButton,
        'Lihat Rekomendasi Anggota',
      );
      expect(recButton, findsWidgets);
      await tester.ensureVisible(recButton.first);
      await tester.pumpAndSettle();
      await tester.tap(recButton.first);
      await tester.pumpAndSettle();

      // Layar Rekomendasi terbuka dengan kotak judul proyek dan tombol kembali
      expect(find.text('Rekomendasi Anggota Tim'), findsOneWidget);
      expect(find.text('Target Proyek PJBL'), findsOneWidget);
      final backBtn = find.byTooltip('Back');
      expect(backBtn, findsOneWidget);
      await tester.tap(backBtn);
      await tester.pumpAndSettle();

      // Kembali ke Beranda via back
      await tester.pageBack();
      await tester.pumpAndSettle();

      // Tap tab 'Jelajah'
      await tester.tap(find.byIcon(Icons.explore_outlined));
      await tester.pumpAndSettle();
      expect(find.text('Jelajah Proyek PJBL'), findsOneWidget);

      // Tap tab 'Chat'
      await tester.tap(
        find.widgetWithIcon(
          NavigationDestination,
          Icons.chat_bubble_outline_rounded,
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Percakapan Privat (Demo)'), findsOneWidget);

      // Tap tab 'Profil'
      await tester.tap(
        find.widgetWithIcon(
          NavigationDestination,
          Icons.person_outline_rounded,
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Profil Saya'), findsOneWidget);
    },
  );
}
