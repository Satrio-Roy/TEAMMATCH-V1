import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/features/competitions/domain/models/competition.dart';
import 'package:team_match_mobile/features/competitions/presentation/widgets/competition_card.dart';
import 'package:team_match_mobile/features/competitions/presentation/widgets/competition_urgency_badge.dart';
import 'package:team_match_mobile/features/competitions/presentation/widgets/deadline_countdown_banner.dart';

void main() {
  final testComp = Competition(
    id: 'c-test',
    title: 'Gemastik 2026 UX Challenge',
    organizer: 'Puspresnas Kemendikbud',
    category: 'UI/UX Design',
    level: 'Nasional',
    description: 'Kompetisi UX nasional',
    registrationDeadline: DateTime.now().add(
      const Duration(days: 2, hours: 4),
    ), // H-2 (Critical)
    eventDate: DateTime.now().add(const Duration(days: 40)),
    registrationFee: 'Gratis',
    prizePool: 'Rp 50.000.000',
    requiredSkills: ['Figma', 'Research'],
    isBookmarked: false,
    isReminderSet: false,
  );

  group('CompetitionUrgencyBadge Widget Tests', () {
    testWidgets('renders critical urgency badge with alert icon', (
      tester,
    ) async {
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: CompetitionUrgencyBadge(competition: testComp)),
        ),
      );

      expect(find.text(testComp.urgencyLabel), findsOneWidget);
      expect(find.byIcon(Icons.warning_amber_rounded), findsOneWidget);
    });
  });

  group('CompetitionCard Widget Tests', () {
    testWidgets('renders title, organizer, category, prize, and handles tap', (
      tester,
    ) async {
      bool tapped = false;
      bool bookmarkTapped = false;

      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: CompetitionCard(
              competition: testComp,
              onTap: () => tapped = true,
              onBookmarkToggle: () => bookmarkTapped = true,
            ),
          ),
        ),
      );

      expect(find.text('Gemastik 2026 UX Challenge'), findsOneWidget);
      expect(find.text('Puspresnas Kemendikbud'), findsOneWidget);
      expect(find.text('UI/UX Design'), findsOneWidget);
      expect(find.text('Rp 50.000.000'), findsOneWidget);

      await tester.tap(find.text('Gemastik 2026 UX Challenge'));
      expect(tapped, isTrue);

      await tester.tap(find.byIcon(Icons.bookmark_outline_rounded));
      expect(bookmarkTapped, isTrue);
    });
  });

  group('DeadlineCountdownBanner Widget Tests', () {
    testWidgets('renders banner with urgent count and button', (tester) async {
      bool actionTapped = false;

      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: DeadlineCountdownBanner(
              urgentCount: 3,
              onViewUrgent: () => actionTapped = true,
            ),
          ),
        ),
      );

      expect(find.textContaining('3 Lomba'), findsOneWidget);
      expect(find.text('Lihat Lomba'), findsOneWidget);

      await tester.tap(find.text('Lihat Lomba'));
      expect(actionTapped, isTrue);
    });
  });
}
