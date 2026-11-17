import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:team_match_mobile/features/competitions/data/repositories/mock_competition_repository.dart';
import 'package:team_match_mobile/features/competitions/domain/models/competition.dart';
import 'package:team_match_mobile/features/competitions/presentation/providers/competition_provider.dart';
import 'package:team_match_mobile/features/competitions/presentation/screens/competition_reminders_screen.dart';

void main() {
  late MockCompetitionRepository repository;
  late CompetitionProvider provider;

  final testComp = Competition(
    id: 'c-rem-1',
    title: 'Gemastik 2026 UX Challenge',
    organizer: 'Puspresnas Kemendikbud',
    category: 'UI/UX Design',
    level: 'Nasional',
    description: 'Lomba UX',
    registrationDeadline: DateTime.now().add(const Duration(days: 3)),
    eventDate: DateTime.now().add(const Duration(days: 40)),
    registrationFee: 'Gratis',
    prizePool: 'Rp 60.000.000',
    isReminderSet: true,
  );

  setUp(() {
    repository = MockCompetitionRepository(initialCompetitions: [testComp]);
    provider = CompetitionProvider(competitionRepository: repository);
  });

  testWidgets(
    'CompetitionRemindersScreen renders active reminder items and can toggle off',
    (tester) async {
      await tester.pumpWidget(
        MultiProvider(
          providers: [
            ChangeNotifierProvider<CompetitionProvider>.value(value: provider),
          ],
          child: const MaterialApp(home: CompetitionRemindersScreen()),
        ),
      );
      await tester.pumpAndSettle();

      expect(find.text('Pengingat Deadline Lomba'), findsOneWidget);
      expect(find.text('Gemastik 2026 UX Challenge'), findsOneWidget);
      expect(find.textContaining('H-7, H-3, H-1'), findsOneWidget);

      // Tap remove reminder
      final deleteBtn = find.byIcon(Icons.notifications_off_outlined);
      expect(deleteBtn, findsOneWidget);
      await tester.tap(deleteBtn);
      await tester.pumpAndSettle();

      expect(find.text('Belum Ada Pengingat Aktif'), findsOneWidget);
    },
  );
}
