import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';
import 'package:team_match_mobile/app/presentation/notifications_screen.dart';
import 'package:team_match_mobile/app/router.dart';
import 'package:team_match_mobile/features/competitions/presentation/screens/competition_catalog_screen.dart';
import 'package:team_match_mobile/features/discovery/presentation/screens/discovery_screen.dart';

void main() {
  group('Filter and Competition Reminders Unified Tests', () {
    testWidgets(
      'NotificationsScreen has 3 unified tabs including Pengingat Lomba',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 800));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(
          const TeamMatchApp(initialRoute: AppRoutes.notifications),
        );
        await tester.pumpAndSettle();

        expect(find.byType(NotificationsScreen), findsOneWidget);
        expect(find.text('Pusat Notifikasi'), findsOneWidget);
        expect(find.text('Undangan Bergabung'), findsWidgets);
        expect(find.text('Permintaan Bergabung'), findsWidgets);
        expect(find.text('Pengingat Lomba'), findsWidgets);

        // Tap filter Pengingat Lomba
        final tabFinder = find.text('Pengingat Lomba').first;
        await tester.ensureVisible(tabFinder);
        await tester.tap(tabFinder);
        await tester.pumpAndSettle(const Duration(milliseconds: 300));

        // Cek elemen pengingat lomba atau empty state
        expect(find.byIcon(Icons.timer_outlined), findsWidgets);
      },
    );

    testWidgets(
      'CompetitionCatalogScreen has no reminder icon in AppBar and has tune Filter & Urutkan button below chips',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 800));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(
          const TeamMatchApp(initialRoute: AppRoutes.competitions),
        );
        await tester.pumpAndSettle();

        expect(find.byType(CompetitionCatalogScreen), findsOneWidget);

        // Tidak ada icon pengingat atau sort popup di AppBar
        expect(find.byTooltip('Pengingat Saya'), findsNothing);
        expect(find.byTooltip('Urutkan Lomba'), findsNothing);

        // Tombol Filter & Urutkan ada dengan ikon tune_rounded
        expect(find.text('Filter & Urutkan'), findsOneWidget);
        expect(find.byIcon(Icons.tune_rounded), findsWidgets);

        // Tap Filter & Urutkan
        await tester.tap(find.text('Filter & Urutkan'));
        await tester.pumpAndSettle();

        // Modal bottom sheet modern muncul
        expect(find.text('Filter & Urutkan Lomba'), findsOneWidget);
        expect(find.text('Urutkan Berdasarkan'), findsOneWidget);
        expect(find.text('Tingkat Kompetisi'), findsOneWidget);
        expect(find.text('Biaya Pendaftaran'), findsOneWidget);
      },
    );

    testWidgets(
      'DiscoveryScreen has no filter icon in AppBar and has tune Filter Lanjutan button below category chips',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 800));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Pindah ke tab Jelajah (Discovery)
        await tester.tap(
          find.widgetWithIcon(NavigationDestination, Icons.explore_outlined),
        );
        await tester.pumpAndSettle();

        expect(find.byType(DiscoveryScreen), findsOneWidget);

        // Tidak ada filter icon di AppBar
        final appBarFinder = find.byType(AppBar);
        expect(
          find.descendant(
            of: appBarFinder,
            matching: find.byIcon(Icons.filter_list_rounded),
          ),
          findsNothing,
        );

        // Tombol Filter Lanjutan di bawah baris kategori chips
        final filterBtn = find.text('Filter Lanjutan');
        expect(filterBtn, findsOneWidget);
        expect(find.byTooltip('Filter Lanjutan'), findsOneWidget);
        expect(find.byIcon(Icons.tune_rounded), findsWidgets);

        // Buka modal filter
        await tester.tap(filterBtn);
        await tester.pumpAndSettle();

        expect(find.text('Filter Proyek & Kriteria'), findsOneWidget);
        expect(find.text('Target Program Studi'), findsOneWidget);
        expect(find.text('Terapkan Filter'), findsOneWidget);
      },
    );
  });
}
