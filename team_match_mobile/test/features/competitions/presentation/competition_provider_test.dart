import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/features/competitions/data/repositories/mock_competition_repository.dart';
import 'package:team_match_mobile/features/competitions/presentation/providers/competition_provider.dart';

void main() {
  late MockCompetitionRepository repository;
  late CompetitionProvider provider;

  setUp(() {
    repository = MockCompetitionRepository();
    provider = CompetitionProvider(competitionRepository: repository);
  });

  group('CompetitionProvider Tests', () {
    test('initial state loads competitions and populates list', () async {
      await provider.loadCompetitions();

      expect(provider.isLoading, isFalse);
      expect(provider.competitions.isNotEmpty, isTrue);
      expect(provider.allCompetitions.isNotEmpty, isTrue);
      expect(provider.urgentCount, greaterThanOrEqualTo(1));
    });

    test('setSearchQuery filters competitions reactivity', () async {
      await provider.loadCompetitions();

      provider.setSearchQuery('bri');
      expect(provider.searchQuery, 'bri');
      expect(
        provider.competitions.every(
          (c) =>
              c.title.toLowerCase().contains('bri') ||
              c.organizer.toLowerCase().contains('bri'),
        ),
        isTrue,
      );

      provider.clearSearch();
      expect(provider.searchQuery.isEmpty, isTrue);
    });

    test('setCategoryFilter filters competitions by category', () async {
      await provider.loadCompetitions();

      provider.setCategoryFilter('UI/UX Design');
      expect(provider.selectedCategory, 'UI/UX Design');
      expect(
        provider.competitions.every((c) => c.category == 'UI/UX Design'),
        isTrue,
      );

      provider.setCategoryFilter('Semua');
      expect(provider.competitions.length, provider.allCompetitions.length);
    });

    test('setDeadlineFilter filters by urgent (< 7 days)', () async {
      await provider.loadCompetitions();

      provider.setDeadlineFilter(DeadlineFilter.urgent);
      expect(provider.selectedDeadlineFilter, DeadlineFilter.urgent);
      expect(
        provider.competitions.every(
          (c) => !c.isExpired && c.daysUntilDeadline <= 7,
        ),
        isTrue,
      );
    });

    test('toggleBookmark toggles state on competition item', () async {
      await provider.loadCompetitions();
      final target = provider.competitions.first;
      final initialStatus = target.isBookmarked;

      await provider.toggleBookmark(target.id);
      final updated = provider.competitions.firstWhere(
        (c) => c.id == target.id,
      );
      expect(updated.isBookmarked, !initialStatus);
    });

    test(
      'toggleReminder toggles reminder and updates activeReminders',
      () async {
        await provider.loadCompetitions();
        final target = provider.competitions.first;

        await provider.toggleReminder(target.id);
        expect(
          provider.activeReminders.any((r) => r.competitionId == target.id),
          isTrue,
        );

        // Toggle off
        await provider.toggleReminder(target.id);
        expect(
          provider.activeReminders.any((r) => r.competitionId == target.id),
          isFalse,
        );
      },
    );
  });
}
