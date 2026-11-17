import 'package:flutter/foundation.dart';
import '../../domain/models/competition.dart';
import '../../domain/models/competition_reminder.dart';
import '../../domain/repositories/competition_repository.dart';

class CompetitionProvider extends ChangeNotifier {
  final CompetitionRepository _competitionRepository;

  List<Competition> _allCompetitions = [];
  List<Competition> _filteredCompetitions = [];
  List<CompetitionReminder> _activeReminders = [];

  String _searchQuery = '';
  String _selectedCategory = 'Semua';
  DeadlineFilter _selectedDeadlineFilter = DeadlineFilter.all;
  CompetitionSortBy _sortBy = CompetitionSortBy.deadlineAsc;
  String _selectedLevel = 'Semua';
  bool _onlyFree = false;

  bool _isLoading = false;
  String? _errorMessage;

  CompetitionProvider({required CompetitionRepository competitionRepository})
    : _competitionRepository = competitionRepository {
    loadCompetitions();
  }

  // Getters
  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;
  List<Competition> get competitions =>
      List.unmodifiable(_filteredCompetitions);
  List<Competition> get allCompetitions => List.unmodifiable(_allCompetitions);
  List<CompetitionReminder> get activeReminders =>
      List.unmodifiable(_activeReminders);

  String get searchQuery => _searchQuery;
  String get selectedCategory => _selectedCategory;
  DeadlineFilter get selectedDeadlineFilter => _selectedDeadlineFilter;
  CompetitionSortBy get sortBy => _sortBy;
  String get selectedLevel => _selectedLevel;
  bool get onlyFree => _onlyFree;
  bool get hasActiveAdvancedFilter =>
      _sortBy != CompetitionSortBy.deadlineAsc ||
      _selectedLevel != 'Semua' ||
      _onlyFree;

  /// Jumlah kompetisi mendesak (< 7 hari) untuk notifikasi banner & badge
  int get urgentCount {
    return _allCompetitions
        .where((c) => !c.isExpired && c.daysUntilDeadline <= 7)
        .length;
  }

  /// Daftar kompetisi paling mendesak (untuk banner beranda)
  List<Competition> get urgentCompetitions {
    return _allCompetitions
        .where((c) => !c.isExpired && c.daysUntilDeadline <= 7)
        .toList()
      ..sort(
        (a, b) => a.registrationDeadline.compareTo(b.registrationDeadline),
      );
  }

  /// Memuat data kompetisi dari repository
  Future<void> loadCompetitions() async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      _allCompetitions = List<Competition>.from(
        await _competitionRepository.getAllCompetitions(),
      );
      _activeReminders = List<CompetitionReminder>.from(
        await _competitionRepository.getActiveReminders(),
      );
      _applyFilters();
    } catch (e) {
      _errorMessage = 'Gagal memuat katalog lomba: $e';
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  /// Mengubah teks pencarian
  void setSearchQuery(String query) {
    _searchQuery = query;
    _applyFilters();
    notifyListeners();
  }

  /// Menghapus pencarian
  void clearSearch() {
    _searchQuery = '';
    _applyFilters();
    notifyListeners();
  }

  /// Mengubah filter kategori
  void setCategoryFilter(String category) {
    _selectedCategory = category;
    _applyFilters();
    notifyListeners();
  }

  /// Mengubah filter deadline
  void setDeadlineFilter(DeadlineFilter filter) {
    _selectedDeadlineFilter = filter;
    _applyFilters();
    notifyListeners();
  }

  /// Mengubah pengurutan
  void setSortBy(CompetitionSortBy sortBy) {
    _sortBy = sortBy;
    _applyFilters();
    notifyListeners();
  }

  /// Mengubah filter tingkat kompetisi
  void setLevelFilter(String level) {
    _selectedLevel = level;
    _applyFilters();
    notifyListeners();
  }

  /// Mengubah filter hanya gratis
  void setOnlyFree(bool onlyFree) {
    _onlyFree = onlyFree;
    _applyFilters();
    notifyListeners();
  }

  /// Reset semua filter ke kondisi awal
  void resetAllFilters() {
    _searchQuery = '';
    _selectedCategory = 'Semua';
    _selectedDeadlineFilter = DeadlineFilter.all;
    _selectedLevel = 'Semua';
    _onlyFree = false;
    _sortBy = CompetitionSortBy.deadlineAsc;
    _applyFilters();
    notifyListeners();
  }

  /// Toggle bookmark lomba
  Future<void> toggleBookmark(String id) async {
    try {
      final updated = await _competitionRepository.toggleBookmark(id);
      final allIndex = _allCompetitions.indexWhere((c) => c.id == id);
      if (allIndex != -1) {
        _allCompetitions[allIndex] = updated;
      }
      _applyFilters();
      notifyListeners();
    } catch (e) {
      _errorMessage = 'Gagal menyimpan lomba: $e';
      notifyListeners();
    }
  }

  /// Toggle pengingat deadline lomba
  Future<void> toggleReminder(String id) async {
    try {
      final updated = await _competitionRepository.toggleReminder(id);
      final allIndex = _allCompetitions.indexWhere((c) => c.id == id);
      if (allIndex != -1) {
        _allCompetitions[allIndex] = updated;
      }
      _activeReminders = await _competitionRepository.getActiveReminders();
      _applyFilters();
      notifyListeners();
    } catch (e) {
      _errorMessage = 'Gagal mengubah pengingat: $e';
      notifyListeners();
    }
  }

  void _applyFilters() {
    var result = List<Competition>.from(_allCompetitions);

    // Filter teks pencarian
    if (_searchQuery.trim().isNotEmpty) {
      final query = _searchQuery.toLowerCase().trim();
      result = result.where((c) {
        final inTitle = c.title.toLowerCase().contains(query);
        final inOrganizer = c.organizer.toLowerCase().contains(query);
        final inCategory = c.category.toLowerCase().contains(query);
        final inSkills = c.requiredSkills.any(
          (s) => s.toLowerCase().contains(query),
        );
        return inTitle || inOrganizer || inCategory || inSkills;
      }).toList();
    }

    // Filter Kategori
    if (_selectedCategory.trim().isNotEmpty && _selectedCategory != 'Semua') {
      result = result.where((c) => c.category == _selectedCategory).toList();
    }

    // Filter Tingkat Kompetisi
    if (_selectedLevel.trim().isNotEmpty && _selectedLevel != 'Semua') {
      result = result
          .where((c) => c.level.toLowerCase() == _selectedLevel.toLowerCase())
          .toList();
    }

    // Filter Biaya (Gratis Saja)
    if (_onlyFree) {
      result = result
          .where((c) => c.registrationFee.toLowerCase().contains('gratis'))
          .toList();
    }

    // Filter Deadline
    switch (_selectedDeadlineFilter) {
      case DeadlineFilter.all:
        break;
      case DeadlineFilter.urgent:
        result = result
            .where((c) => !c.isExpired && c.daysUntilDeadline <= 7)
            .toList();
        break;
      case DeadlineFilter.thisMonth:
        result = result
            .where((c) => !c.isExpired && c.daysUntilDeadline <= 30)
            .toList();
        break;
      case DeadlineFilter.bookmarked:
        result = result.where((c) => c.isBookmarked).toList();
        break;
    }

    // Pengurutan (Sorting)
    switch (_sortBy) {
      case CompetitionSortBy.deadlineAsc:
        result.sort(
          (a, b) => a.registrationDeadline.compareTo(b.registrationDeadline),
        );
        break;
      case CompetitionSortBy.newest:
        result.sort((a, b) => b.id.compareTo(a.id));
        break;
      case CompetitionSortBy.prizeDesc:
        result.sort((a, b) => b.prizePool.length.compareTo(a.prizePool.length));
        break;
    }

    _filteredCompetitions = result;
  }
}
