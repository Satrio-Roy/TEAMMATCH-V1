import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';

void main() {
  testWidgets(
    'MainShell displays competition alert and can navigate to competition catalog',
    (tester) async {
      await tester.pumpWidget(const TeamMatchApp());
      await tester.pumpAndSettle();

      // Verify "Pusat Informasi Lomba" card is rendered on home tab
      expect(find.text('Pusat Informasi Lomba'), findsWidgets);
      expect(find.textContaining('Katalog lomba terpusat'), findsOneWidget);

      // Tap on the competition portal
      await tester.tap(find.text('Pusat Informasi Lomba').first);
      await tester.pumpAndSettle();

      // Verify navigated to CompetitionCatalogScreen
      expect(
        find.text('Katalog Terpusat & Pengingat Deadline'),
        findsOneWidget,
      );
    },
  );
}
