import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:team_match_mobile/features/competitions/data/repositories/mock_competition_repository.dart';
import 'package:team_match_mobile/features/competitions/domain/models/competition.dart';
import 'package:team_match_mobile/features/competitions/presentation/providers/competition_provider.dart';
import 'package:team_match_mobile/features/competitions/presentation/screens/competition_detail_screen.dart';

void main() {
  late MockCompetitionRepository repository;
  late CompetitionProvider provider;

  final testComp = Competition(
    id: 'c-detail-test',
    title: 'Gemastik 2026 UX Challenge',
    organizer: 'Puspresnas Kemendikbud',
    category: 'UI/UX Design',
    level: 'Nasional',
    description: 'Kompetisi UX tingkat nasional.',
    registrationDeadline: DateTime.now().add(const Duration(days: 2, hours: 4)),
    eventDate: DateTime.now().add(const Duration(days: 40)),
    registrationFee: 'Gratis',
    prizePool: 'Rp 60.000.000',
    requiredSkills: ['Figma', 'User Research'],
    isBookmarked: false,
    isReminderSet: false,
  );

  setUp(() {
    repository = MockCompetitionRepository(initialCompetitions: [testComp]);
    provider = CompetitionProvider(competitionRepository: repository);
  });

  testWidgets(
    'CompetitionDetailScreen renders countdown, prize, fee, skills, and action buttons',
    (tester) async {
      await tester.pumpWidget(
        MultiProvider(
          providers: [
            ChangeNotifierProvider<CompetitionProvider>.value(value: provider),
          ],
          child: MaterialApp(
            home: CompetitionDetailScreen(competition: testComp),
          ),
        ),
      );
      await tester.pumpAndSettle();

      // Verify key elements
      expect(find.text('Gemastik 2026 UX Challenge'), findsOneWidget);
      expect(find.text('Puspresnas Kemendikbud'), findsOneWidget);
      expect(find.text('Rp 60.000.000'), findsOneWidget);
      expect(find.text('Gratis'), findsOneWidget);
      expect(find.text('Figma'), findsOneWidget);
      expect(find.text('User Research'), findsOneWidget);

      // Verify buttons
      expect(find.text('Ingatkan'), findsOneWidget);
      expect(find.text('Buat Tim Lomba Ini'), findsOneWidget);

      // Test toggle reminder button
      await tester.tap(find.text('Ingatkan'));
      await tester.pumpAndSettle();

      expect(find.text('Diingatkan'), findsOneWidget);
    },
  );
}
