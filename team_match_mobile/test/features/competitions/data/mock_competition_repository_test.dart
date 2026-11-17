import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/features/competitions/data/repositories/mock_competition_repository.dart';

void main() {
  late MockCompetitionRepository repository;

  setUp(() {
    repository = MockCompetitionRepository();
  });

  group('MockCompetitionRepository Tests', () {
    test('getAllCompetitions returns seed competitions', () async {
      final list = await repository.getAllCompetitions();
      expect(list.isNotEmpty, isTrue);
      expect(list.length, greaterThanOrEqualTo(5));
    });

    test('getCompetitionById returns matching competition', () async {
      final list = await repository.getAllCompetitions();
      final first = list.first;

      final found = await repository.getCompetitionById(first.id);
      expect(found, isNotNull);
      expect(found!.id, first.id);
      expect(found.title, first.title);
    });

    test('filter by search query works correctly', () async {
      final results = await repository.getCompetitions(searchQuery: 'Gemastik');
      expect(
        results.every(
          (c) =>
              c.title.toLowerCase().contains('gemastik') ||
              c.organizer.toLowerCase().contains('gemastik'),
        ),
        isTrue,
      );
    });

    test('filter by category works correctly', () async {
      final results = await repository.getCompetitions(
        category: 'UI/UX Design',
      );
      expect(results.every((c) => c.category == 'UI/UX Design'), isTrue);
    });

    test(
      'filter by urgent deadline (< 7 days) returns only urgent competitions',
      () async {
        final results = await repository.getCompetitions(
          deadlineFilter: DeadlineFilter.urgent,
        );
        expect(
          results.every((c) => !c.isExpired && c.daysUntilDeadline <= 7),
          isTrue,
        );
      },
    );

    test(
      'filter by month deadline (< 30 days) returns correct subset',
      () async {
        final results = await repository.getCompetitions(
          deadlineFilter: DeadlineFilter.thisMonth,
        );
        expect(
          results.every((c) => !c.isExpired && c.daysUntilDeadline <= 30),
          isTrue,
        );
      },
    );

    test('toggleBookmark flips bookmark status', () async {
      final list = await repository.getAllCompetitions();
      final item = list.first;
      final initialStatus = item.isBookmarked;

      final updated = await repository.toggleBookmark(item.id);
      expect(updated.isBookmarked, !initialStatus);

      final bookmarkedOnly = await repository.getCompetitions(
        deadlineFilter: DeadlineFilter.bookmarked,
      );
      if (updated.isBookmarked) {
        expect(bookmarkedOnly.any((c) => c.id == item.id), isTrue);
      }
    });

    test(
      'toggleReminder flips reminder status and tracks active reminders',
      () async {
        final list = await repository.getAllCompetitions();
        final item = list.first;
        final initialReminder = item.isReminderSet;

        final updated = await repository.toggleReminder(item.id);
        expect(updated.isReminderSet, !initialReminder);

        final reminders = await repository.getActiveReminders();
        if (updated.isReminderSet) {
          expect(reminders.any((r) => r.competitionId == item.id), isTrue);
        }
      },
    );
  });
}
