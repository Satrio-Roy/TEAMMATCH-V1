import '../../../../core/network/api_service.dart';
import '../../domain/models/competition.dart';
import '../../domain/models/competition_reminder.dart';
import '../../domain/repositories/competition_repository.dart';

class ApiCompetitionRepository implements CompetitionRepository {
  final Set<String> _bookmarkedIds = {};
  final Set<String> _remindedIds = {};
  List<Competition> _cache = [];

  String? _resolveUrl(String? raw) {
    if (raw == null || raw.trim().isEmpty) return null;
    final trimmed = raw.trim();
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      final parsed = Uri.tryParse(trimmed);
      if (parsed != null &&
          (parsed.host == 'localhost' || parsed.host == '127.0.0.1')) {
        return '${ApiService.serverOrigin}${parsed.path}';
      }
      return trimmed;
    }
    return '${ApiService.serverOrigin}/${trimmed.replaceFirst(RegExp(r'^/'), '')}';
  }

  Competition _mapFromApi(Map<String, dynamic> json) {
    final id = (json['id'] ?? '').toString();
    final rawDeadline = json['deadline']?.toString();
    final deadline = rawDeadline != null && rawDeadline.isNotEmpty
        ? (DateTime.tryParse(rawDeadline) ??
            DateTime.now().add(const Duration(days: 30)))
        : DateTime.now().add(const Duration(days: 30));

    final rawPoster =
        json['poster_url']?.toString() ?? json['posterUrl']?.toString();
    final rawGuide =
        json['guidebook_url']?.toString() ?? json['guidebookUrl']?.toString();
    final rawSource = json['registration_url']?.toString() ??
        json['source_url']?.toString() ??
        json['sourceUrl']?.toString();
    final rawPrize = json['total_hadiah']?.toString() ??
        json['total_prize']?.toString() ??
        json['totalPrize']?.toString() ??
        '-';
    final rawFee = json['biaya_pendaftaran']?.toString() ??
        json['registration_fee']?.toString() ??
        json['registrationFee']?.toString() ??
        'Gratis';
    final regTeams = json['registered_teams'] is int
        ? json['registered_teams'] as int
        : int.tryParse('${json['registered_teams'] ?? 0}') ?? 0;

    return Competition(
      id: id,
      title: (json['title'] ?? '').toString(),
      organizer: (json['organizer'] ?? 'Kemahasiswaan').toString(),
      category: (json['category'] ?? 'Umum').toString(),
      level: (json['level'] ?? 'Nasional').toString(),
      description: (json['description'] ?? '').toString(),
      registrationDeadline: deadline,
      eventDate: deadline.add(const Duration(days: 14)),
      registrationFee: rawFee,
      prizePool: rawPrize,
      posterUrl: _resolveUrl(rawPoster),
      guidebookUrl: _resolveUrl(rawGuide),
      registrationUrl: rawSource,
      isBookmarked: _bookmarkedIds.contains(id),
      isReminderSet: _remindedIds.contains(id),
      participantCount: regTeams,
    );
  }

  @override
  Future<List<Competition>> getAllCompetitions() async {
    final response = await ApiService.get('/competitions');
    final rawList = response['data'];
    if (response['success'] == true && rawList is List) {
      _cache = rawList
          .whereType<Map<String, dynamic>>()
          .map(_mapFromApi)
          .toList();
      return List.unmodifiable(_cache);
    }
    return List.unmodifiable(_cache);
  }

  @override
  Future<Competition?> getCompetitionById(String id) async {
    if (_cache.isEmpty) {
      await getAllCompetitions();
    }
    for (final c in _cache) {
      if (c.id == id) return c;
    }
    return null;
  }

  @override
  Future<List<Competition>> getCompetitions({
    String? searchQuery,
    String? category,
    DeadlineFilter deadlineFilter = DeadlineFilter.all,
    CompetitionSortBy sortBy = CompetitionSortBy.deadlineAsc,
  }) async {
    var list = List<Competition>.from(await getAllCompetitions());

    if (searchQuery != null && searchQuery.trim().isNotEmpty) {
      final q = searchQuery.trim().toLowerCase();
      list = list
          .where(
            (c) =>
                c.title.toLowerCase().contains(q) ||
                c.organizer.toLowerCase().contains(q) ||
                c.category.toLowerCase().contains(q) ||
                c.description.toLowerCase().contains(q),
          )
          .toList();
    }

    if (category != null && category.isNotEmpty && category != 'Semua') {
      list = list
          .where((c) => c.category.toLowerCase() == category.toLowerCase())
          .toList();
    }

    final now = DateTime.now();
    switch (deadlineFilter) {
      case DeadlineFilter.urgent:
        list = list.where((c) {
          final days = c.registrationDeadline.difference(now).inDays;
          return days >= 0 && days <= 7;
        }).toList();
        break;
      case DeadlineFilter.thisMonth:
        list = list.where((c) {
          final days = c.registrationDeadline.difference(now).inDays;
          return days >= 0 && days <= 30;
        }).toList();
        break;
      case DeadlineFilter.bookmarked:
        list = list.where((c) => c.isBookmarked).toList();
        break;
      case DeadlineFilter.all:
        break;
    }

    switch (sortBy) {
      case CompetitionSortBy.deadlineAsc:
        list.sort((a, b) => a.registrationDeadline.compareTo(b.registrationDeadline));
        break;
      case CompetitionSortBy.newest:
        list = list.reversed.toList();
        break;
      case CompetitionSortBy.prizeDesc:
        list.sort((a, b) => b.prizePool.compareTo(a.prizePool));
        break;
    }

    return list;
  }

  @override
  Future<Competition> toggleBookmark(String id) async {
    if (_bookmarkedIds.contains(id)) {
      _bookmarkedIds.remove(id);
    } else {
      _bookmarkedIds.add(id);
    }
    final idx = _cache.indexWhere((c) => c.id == id);
    if (idx != -1) {
      _cache[idx] =
          _cache[idx].copyWith(isBookmarked: _bookmarkedIds.contains(id));
      return _cache[idx];
    }
    throw Exception('Lomba tidak ditemukan');
  }

  @override
  Future<Competition> toggleReminder(String id) async {
    if (_remindedIds.contains(id)) {
      _remindedIds.remove(id);
    } else {
      _remindedIds.add(id);
    }
    final idx = _cache.indexWhere((c) => c.id == id);
    if (idx != -1) {
      _cache[idx] =
          _cache[idx].copyWith(isReminderSet: _remindedIds.contains(id));
      return _cache[idx];
    }
    throw Exception('Lomba tidak ditemukan');
  }

  @override
  Future<List<CompetitionReminder>> getActiveReminders() async {
    if (_cache.isEmpty) {
      await getAllCompetitions();
    }
    return _cache
        .where((c) => _remindedIds.contains(c.id))
        .map(
          (c) => CompetitionReminder(
            id: 'rem-${c.id}',
            competitionId: c.id,
            competitionTitle: c.title,
            deadline: c.registrationDeadline,
            reminderDate:
                c.registrationDeadline.subtract(const Duration(days: 3)),
          ),
        )
        .toList();
  }
}
