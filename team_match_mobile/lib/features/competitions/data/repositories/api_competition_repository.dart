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
    if (trimmed == '#') return null;
    if (trimmed.startsWith('data:') || trimmed.startsWith('blob:')) {
      return trimmed;
    }
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      final parsed = Uri.tryParse(trimmed);
      if (parsed != null &&
          (parsed.host == 'localhost' || parsed.host == '127.0.0.1')) {
        return '${ApiService.serverOrigin}${parsed.path.replaceFirst(RegExp(r'^/api/uploads/'), '/uploads/')}';
      }
      return trimmed.replaceFirst(RegExp(r'/api/uploads/'), '/uploads/');
    }
    final cleanPath = trimmed
        .replaceFirst(RegExp(r'^/+'), '')
        .replaceFirst(RegExp(r'^api/uploads/'), 'uploads/');
    return '${ApiService.serverOrigin}/$cleanPath';
  }

  String _formatRupiahNumber(int amount) {
    final s = amount.toString();
    final buf = StringBuffer();
    for (int i = 0; i < s.length; i++) {
      final idxFromEnd = s.length - i;
      buf.write(s[i]);
      if (idxFromEnd > 1 && idxFromEnd % 3 == 1) {
        buf.write('.');
      }
    }
    return 'Rp $buf';
  }

  String _formatPrize(dynamic raw) {
    final text = (raw ?? '').toString().trim();
    if (text.isEmpty || text == '-') return '-';
    final numeric = int.tryParse(text);
    if (numeric != null) {
      return numeric <= 0 ? '-' : _formatRupiahNumber(numeric);
    }
    return text;
  }

  String _formatFee(dynamic raw) {
    final text = (raw ?? '').toString().trim();
    if (text.isEmpty) return 'Gratis';
    if (text.toLowerCase().contains('gratis')) return 'Gratis';
    final numeric = int.tryParse(text);
    if (numeric != null) {
      return numeric <= 0 ? 'Gratis' : _formatRupiahNumber(numeric);
    }
    return text;
  }

  int _parseNumericPrize(String prizePool) {
    final digits = prizePool.replaceAll(RegExp(r'\D'), '');
    return int.tryParse(digits) ?? 0;
  }

  bool _matchesCategory(String itemCategory, String filterCategory) {
    final cat = itemCategory.toLowerCase().trim();
    final target = filterCategory.toLowerCase().trim();
    if (cat == target) return true;
    if (target == 'software dev' && cat.contains('software')) return true;
    if (target == 'data science' && cat.contains('data science')) return true;
    if (target == 'iot & smart city' && cat.contains('iot')) return true;
    if (target == 'ui/ux design' && cat.contains('ui/ux')) return true;
    if (target == 'business' && (cat.contains('business') || cat.contains('bisnis'))) {
      return true;
    }
    if (target == 'kti' && cat.contains('kti')) return true;
    return false;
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
    final rawPrize = _formatPrize(
      json['total_hadiah'] ?? json['total_prize'] ?? json['totalPrize'],
    );
    final rawFee = _formatFee(
      json['biaya_pendaftaran'] ??
          json['registration_fee'] ??
          json['registrationFee'],
    );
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
          .where((c) => _matchesCategory(c.category, category))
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
        list.sort(
          (a, b) =>
              _parseNumericPrize(b.prizePool).compareTo(_parseNumericPrize(a.prizePool)),
        );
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
