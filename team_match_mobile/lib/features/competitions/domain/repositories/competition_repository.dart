import '../models/competition.dart';
import '../models/competition_reminder.dart';

enum DeadlineFilter {
  all,
  urgent, // < 7 hari
  thisMonth, // < 30 hari
  bookmarked, // Disimpan
}

enum CompetitionSortBy {
  deadlineAsc, // Terdekat (default)
  newest, // Terbaru
  prizeDesc, // Hadiah terbesar
}

abstract class CompetitionRepository {
  Future<List<Competition>> getAllCompetitions();
  Future<Competition?> getCompetitionById(String id);
  Future<List<Competition>> getCompetitions({
    String? searchQuery,
    String? category,
    DeadlineFilter deadlineFilter = DeadlineFilter.all,
    CompetitionSortBy sortBy = CompetitionSortBy.deadlineAsc,
  });
  Future<Competition> toggleBookmark(String id);
  Future<Competition> toggleReminder(String id);
  Future<List<CompetitionReminder>> getActiveReminders();
}
