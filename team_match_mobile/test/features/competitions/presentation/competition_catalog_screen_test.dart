import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:team_match_mobile/features/competitions/data/repositories/mock_competition_repository.dart';
import 'package:team_match_mobile/features/competitions/presentation/providers/competition_provider.dart';
import 'package:team_match_mobile/features/competitions/presentation/screens/competition_catalog_screen.dart';

void main() {
  late MockCompetitionRepository repository;
  late CompetitionProvider provider;

  setUp(() {
    repository = MockCompetitionRepository();
    provider = CompetitionProvider(competitionRepository: repository);
  });

  Widget createWidgetUnderTest() {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider<CompetitionProvider>.value(value: provider),
      ],
      child: const MaterialApp(home: CompetitionCatalogScreen()),
    );
  }

  testWidgets(
    'CompetitionCatalogScreen renders search bar, filters, and competitions list',
    (tester) async {
      await tester.pumpWidget(createWidgetUnderTest());
      await tester.pumpAndSettle();

      // Verify search bar and app bar
      expect(find.text('Pusat Informasi Lomba'), findsOneWidget);
      expect(find.byType(TextField), findsOneWidget);

      // Verify deadline filter chips
      expect(find.text('Semua'), findsWidgets);
      expect(find.textContaining('Mendesak'), findsWidgets);
      expect(find.textContaining('Bulan Ini'), findsOneWidget);

      // Verify competitions render
      expect(find.textContaining('Gemastik'), findsOneWidget);
    },
  );

  testWidgets('clicking urgent deadline filter updates list and chip state', (
    tester,
  ) async {
    await tester.pumpWidget(createWidgetUnderTest());
    await tester.pumpAndSettle();

    final urgentChip = find.textContaining('Mendesak (< 7 Hari)');
    expect(urgentChip, findsOneWidget);

    await tester.tap(urgentChip);
    await tester.pumpAndSettle();

    expect(provider.selectedDeadlineFilter, DeadlineFilter.urgent);
    expect(
      provider.competitions.every(
        (c) => !c.isExpired && c.daysUntilDeadline <= 7,
      ),
      isTrue,
    );
  });

  testWidgets(
    'filter chips in CompetitionCatalogScreen have no checkmark and match soft blue and green palettes',
    (tester) async {
      await tester.pumpWidget(createWidgetUnderTest());
      await tester.pumpAndSettle();

      // 1. Verifikasi seluruh ChoiceChip memiliki showCheckmark: false
      final choiceChips = tester.widgetList<ChoiceChip>(
        find.byType(ChoiceChip),
      );
      expect(choiceChips, isNotEmpty);
      for (final chip in choiceChips) {
        expect(
          chip.showCheckmark,
          isFalse,
          reason: 'Filter chip must have showCheckmark set to false',
        );
      }

      // 2. Verifikasi warna chip kategori hijau yang dipilih
      // Pilih kategori 'UI/UX Design' pada ChoiceChip
      final uiuxChipFinder = find.widgetWithText(ChoiceChip, 'UI/UX Design');
      expect(uiuxChipFinder, findsOneWidget);
      await tester.tap(uiuxChipFinder);
      await tester.pumpAndSettle();

      final selectedCategoryChip = tester.widget<ChoiceChip>(uiuxChipFinder);
      expect(selectedCategoryChip.selected, isTrue);
      expect(
        selectedCategoryChip.selectedColor,
        equals(const Color(0xFFDCFCE7)),
      );

      final categoryTextWidget = tester.widget<Text>(
        find.descendant(
          of: uiuxChipFinder,
          matching: find.text('UI/UX Design'),
        ),
      );
      expect(categoryTextWidget.style?.color, equals(const Color(0xFF1B8A49)));
      expect(selectedCategoryChip.side?.color, equals(const Color(0xFFB7EBC5)));

      // 3. Verifikasi warna chip deadline biru ('Semua')
      final allDeadlineFinder = find.widgetWithText(ChoiceChip, 'Semua');
      expect(allDeadlineFinder, findsWidgets);
      final allDeadlineChip = tester.widget<ChoiceChip>(
        allDeadlineFinder.first,
      );
      expect(allDeadlineChip.selected, isTrue);
      expect(allDeadlineChip.selectedColor, equals(const Color(0xFFDBEAFE)));

      final allDeadlineText = tester.widget<Text>(
        find.descendant(
          of: allDeadlineFinder.first,
          matching: find.text('Semua'),
        ),
      );
      expect(allDeadlineText.style?.color, equals(const Color(0xFF1D4ED8)));
    },
  );

  testWidgets(
    'AppBar has no reminder icon or popup menu, and Filter & Urutkan button with tune icon opens modal',
    (tester) async {
      await tester.pumpWidget(createWidgetUnderTest());
      await tester.pumpAndSettle();

      // Verifikasi tidak ada tombol pengingat atau popup sort di AppBar
      expect(find.byTooltip('Pengingat Saya'), findsNothing);
      expect(find.byTooltip('Urutkan Lomba'), findsNothing);

      // Verifikasi tombol Filter & Urutkan berada di halaman dengan ikon tune
      final filterBtn = find.text('Filter & Urutkan');
      expect(filterBtn, findsOneWidget);
      expect(find.byIcon(Icons.tune_rounded), findsWidgets);

      // Buka modal bottom sheet Filter & Urutkan
      await tester.tap(filterBtn);
      await tester.pumpAndSettle();

      // Verifikasi elemen modal muncul
      expect(find.text('Filter & Urutkan Lomba'), findsOneWidget);
      expect(find.text('Urutkan Berdasarkan'), findsOneWidget);
      expect(find.text('Tingkat Kompetisi'), findsOneWidget);
      expect(find.text('Biaya Pendaftaran'), findsOneWidget);
      expect(find.text('Terapkan Filter & Urutkan'), findsOneWidget);

      // Pilih Urutkan Hadiah Terbesar
      final prizeChip = find.text('Hadiah Terbesar');
      expect(prizeChip, findsOneWidget);
      await tester.tap(prizeChip);
      await tester.pumpAndSettle();

      // Terapkan filter
      await tester.tap(find.text('Terapkan Filter & Urutkan'));
      await tester.pumpAndSettle();

      // Provider sort by harus terupdate
      expect(provider.sortBy, equals(CompetitionSortBy.prizeDesc));
    },
  );
}
