import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../../../app/router.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../domain/repositories/competition_repository.dart';
import '../providers/competition_provider.dart';
import '../widgets/competition_card.dart';
import '../widgets/deadline_countdown_banner.dart';

class CompetitionCatalogScreen extends StatefulWidget {
  const CompetitionCatalogScreen({super.key});

  @override
  State<CompetitionCatalogScreen> createState() =>
      _CompetitionCatalogScreenState();
}

class _CompetitionCatalogScreenState extends State<CompetitionCatalogScreen> {
  final TextEditingController _searchController = TextEditingController();

  static const List<String> _categories = [
    'Semua',
    'UI/UX Design',
    'Software Dev',
    'Data Science',
    'IoT & Smart City',
    'Business',
    'KTI',
  ];

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final compProvider = context.watch<CompetitionProvider>();

    return Container(
      decoration: AppColors.atmosphericDecoration,
      child: Scaffold(
        backgroundColor: Colors.transparent,
        appBar: AppBar(
          backgroundColor: Colors.transparent,
          elevation: 0,
          title: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Pusat Informasi Lomba',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
              Text(
                'Katalog Terpusat & Pengingat Deadline',
                style: TextStyle(
                  fontSize: 12,
                  color: Colors.grey.shade600,
                  fontWeight: FontWeight.normal,
                ),
              ),
            ],
          ),
        ),
        body: SafeArea(
          child: RefreshIndicator(
            onRefresh: () => compProvider.loadCompetitions(),
            child: ListView(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              children: [
                // Search Bar
                TextField(
                  controller: _searchController,
                  decoration: InputDecoration(
                    hintText: 'Cari lomba, penyelenggara, atau keahlian...',
                    prefixIcon: const Icon(
                      Icons.search_rounded,
                      color: AppColors.textMuted,
                    ),
                    suffixIcon: _searchController.text.isNotEmpty
                        ? IconButton(
                            icon: const Icon(Icons.clear_rounded, size: 18),
                            onPressed: () {
                              _searchController.clear();
                              compProvider.clearSearch();
                            },
                          )
                        : null,
                    filled: true,
                    fillColor: Colors.white,
                    contentPadding: const EdgeInsets.symmetric(
                      vertical: 12,
                      horizontal: 18,
                    ),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(999),
                      borderSide: const BorderSide(color: AppColors.border),
                    ),
                    enabledBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(999),
                      borderSide: const BorderSide(color: AppColors.border),
                    ),
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(999),
                      borderSide: const BorderSide(
                        color: AppColors.primary,
                        width: 1.5,
                      ),
                    ),
                  ),
                  onChanged: (val) => compProvider.setSearchQuery(val),
                ),
                const SizedBox(height: 14),

                // Filter Deadline (Urgency Focused)
                _buildDeadlineFilterRow(compProvider),
                const SizedBox(height: 10),

                // Filter Kategori
                _buildCategoryFilterRow(compProvider),
                const SizedBox(height: 12),

                // Filter & Urutkan Bar (Tepat di bawah baris filter chips / Gambar 2)
                _buildFilterAndSortBar(context, compProvider),
                const SizedBox(height: 12),

                // Urgent Alert Banner (jika belum memilih filter urgent)
                if (compProvider.selectedDeadlineFilter !=
                        DeadlineFilter.urgent &&
                    compProvider.urgentCount > 0)
                  DeadlineCountdownBanner(
                    urgentCount: compProvider.urgentCount,
                    onViewUrgent: () {
                      compProvider.setDeadlineFilter(DeadlineFilter.urgent);
                    },
                  ),

                // Content Body (Loading, Error, Empty, Success)
                if (compProvider.isLoading)
                  const Padding(
                    padding: EdgeInsets.symmetric(vertical: 40),
                    child: Center(child: CircularProgressIndicator()),
                  )
                else if (compProvider.errorMessage != null)
                  _buildErrorState(compProvider)
                else if (compProvider.competitions.isEmpty)
                  _buildEmptyState(compProvider)
                else
                  ...compProvider.competitions.map((comp) {
                    return CompetitionCard(
                      competition: comp,
                      onTap: () {
                        Navigator.of(context).pushNamed(
                          AppRoutes.competitionDetail,
                          arguments: comp,
                        );
                      },
                      onBookmarkToggle: () {
                        final wasBookmarked = comp.isBookmarked;
                        compProvider.toggleBookmark(comp.id);
                        ScaffoldMessenger.of(context).showSnackBar(
                          SnackBar(
                            content: Text(
                              wasBookmarked
                                  ? 'Lomba dihapus dari bookmark'
                                  : 'Lomba disimpan ke daftar favorit',
                            ),
                            duration: const Duration(seconds: 1),
                          ),
                        );
                      },
                    );
                  }),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildDeadlineFilterRow(CompetitionProvider provider) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: [
          _buildDeadlineChip(
            label: 'Semua',
            filter: DeadlineFilter.all,
            provider: provider,
          ),
          const SizedBox(width: 8),
          _buildDeadlineChip(
            label: 'Mendesak (< 7 Hari)',
            filter: DeadlineFilter.urgent,
            provider: provider,
            icon: Icons.priority_high_rounded,
            highlightColor: AppColors.error,
          ),
          const SizedBox(width: 8),
          _buildDeadlineChip(
            label: 'Bulan Ini (< 30 Hari)',
            filter: DeadlineFilter.thisMonth,
            provider: provider,
            icon: Icons.calendar_month_outlined,
          ),
          const SizedBox(width: 8),
          _buildDeadlineChip(
            label: 'Tersimpan',
            filter: DeadlineFilter.bookmarked,
            provider: provider,
            icon: Icons.bookmark_rounded,
          ),
        ],
      ),
    );
  }

  Widget _buildDeadlineChip({
    required String label,
    required DeadlineFilter filter,
    required CompetitionProvider provider,
    IconData? icon,
    Color? highlightColor,
  }) {
    final isSelected = provider.selectedDeadlineFilter == filter;
    final isUrgent = highlightColor != null;

    // Warna filter biru lebih kontras dan jelas (tidak pudar/keputihan)
    final Color selectedBg = isUrgent
        ? const Color(0xFFFEE2E2)
        : const Color(0xFFDBEAFE);
    final Color selectedBorder = isUrgent
        ? const Color(0xFFFCA5A5)
        : const Color(0xFF93C5FD);
    final Color selectedFg = isUrgent
        ? const Color(0xFFDC2626)
        : const Color(0xFF1D4ED8);

    final Color unselectedBg = Colors.white;
    final Color unselectedBorder = const Color(0xFFE2E8F0);
    final Color unselectedFg = AppColors.textSecondary;

    return ChoiceChip(
      showCheckmark: false,
      selected: isSelected,
      onSelected: (_) => provider.setDeadlineFilter(filter),
      avatar: icon != null
          ? Icon(
              icon,
              size: 16,
              color: isSelected
                  ? selectedFg
                  : (isUrgent ? const Color(0xFFDC2626) : unselectedFg),
            )
          : null,
      label: Text(
        label,
        style: TextStyle(
          fontSize: 12,
          fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
          color: isSelected ? selectedFg : AppColors.textPrimary,
        ),
      ),
      selectedColor: selectedBg,
      backgroundColor: unselectedBg,
      side: BorderSide(
        color: isSelected ? selectedBorder : unselectedBorder,
        width: isSelected ? 1.4 : 1.0,
      ),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
    );
  }

  Widget _buildCategoryFilterRow(CompetitionProvider provider) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: _categories.map((cat) {
          final isSelected = provider.selectedCategory == cat;
          return Padding(
            padding: const EdgeInsets.only(right: 8),
            child: ChoiceChip(
              showCheckmark: false,
              selected: isSelected,
              onSelected: (_) => provider.setCategoryFilter(cat),
              label: Text(
                cat,
                style: TextStyle(
                  fontSize: 11.5,
                  fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
                  color: isSelected
                      ? const Color(0xFF1B8A49)
                      : AppColors.textSecondary,
                ),
              ),
              selectedColor: const Color(0xFFDCFCE7),
              backgroundColor: const Color(0xFFF1F5F9),
              side: BorderSide(
                color: isSelected
                    ? const Color(0xFFB7EBC5)
                    : const Color(0xFFE2E8F0),
                width: isSelected ? 1.2 : 0.8,
              ),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(999),
              ),
              padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
            ),
          );
        }).toList(),
      ),
    );
  }

  Widget _buildEmptyState(CompetitionProvider provider) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 40, horizontal: 20),
      child: Center(
        child: Column(
          children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.grey.shade100,
                shape: BoxShape.circle,
              ),
              child: const Icon(
                Icons.search_off_rounded,
                size: 40,
                color: AppColors.textMuted,
              ),
            ),
            const SizedBox(height: 16),
            const Text(
              'Tidak Ada Lomba yang Ditemukan',
              style: AppTypography.headingMedium,
            ),
            const SizedBox(height: 6),
            const Text(
              'Coba sesuaikan kata kunci pencarian atau ubah filter deadline Anda.',
              textAlign: TextAlign.center,
              style: AppTypography.caption,
            ),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: () {
                _searchController.clear();
                provider.clearSearch();
                provider.setCategoryFilter('Semua');
                provider.setDeadlineFilter(DeadlineFilter.all);
              },
              child: const Text('Tampilkan Semua Lomba'),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildErrorState(CompetitionProvider provider) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 40, horizontal: 20),
      child: Center(
        child: Column(
          children: [
            const Icon(
              Icons.error_outline_rounded,
              size: 40,
              color: AppColors.error,
            ),
            const SizedBox(height: 12),
            Text(
              provider.errorMessage ?? 'Terjadi kesalahan sistem',
              style: const TextStyle(color: AppColors.error),
            ),
            const SizedBox(height: 12),
            ElevatedButton(
              onPressed: () => provider.loadCompetitions(),
              child: const Text('Coba Lagi'),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFilterAndSortBar(
    BuildContext context,
    CompetitionProvider compProvider,
  ) {
    final hasActiveFilter =
        compProvider.selectedDeadlineFilter != DeadlineFilter.all ||
        compProvider.selectedCategory != 'Semua' ||
        compProvider.searchQuery.isNotEmpty ||
        compProvider.hasActiveAdvancedFilter;

    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Expanded(
          child: Row(
            children: [
              Flexible(
                child: Text(
                  'Menampilkan ${compProvider.competitions.length} Lomba',
                  style: AppTypography.caption.copyWith(
                    fontWeight: FontWeight.bold,
                    color: AppColors.textPrimary,
                  ),
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              if (hasActiveFilter) ...[
                const SizedBox(width: 8),
                GestureDetector(
                  onTap: () {
                    _searchController.clear();
                    compProvider.resetAllFilters();
                  },
                  child: const Text(
                    'Reset',
                    style: TextStyle(
                      fontSize: 12,
                      color: AppColors.primary,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ],
            ],
          ),
        ),
        const SizedBox(width: 8),
        InkWell(
          borderRadius: BorderRadius.circular(999),
          onTap: () => _showFilterSortModal(context, compProvider),
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            decoration: BoxDecoration(
              color: compProvider.hasActiveAdvancedFilter
                  ? const Color(0xFFDBEAFE)
                  : Colors.white,
              borderRadius: BorderRadius.circular(999),
              border: Border.all(
                color: compProvider.hasActiveAdvancedFilter
                    ? const Color(0xFF93C5FD)
                    : const Color(0xFFE2E8F0),
                width: 1.2,
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.04),
                  blurRadius: 4,
                  offset: const Offset(0, 1),
                ),
              ],
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  Icons.tune_rounded,
                  size: 16,
                  color: compProvider.hasActiveAdvancedFilter
                      ? const Color(0xFF1D4ED8)
                      : AppColors.textPrimary,
                ),
                const SizedBox(width: 6),
                Text(
                  'Filter & Urutkan',
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                    color: compProvider.hasActiveAdvancedFilter
                        ? const Color(0xFF1D4ED8)
                        : AppColors.textPrimary,
                  ),
                ),
                if (compProvider.hasActiveAdvancedFilter) ...[
                  const SizedBox(width: 4),
                  Container(
                    width: 6,
                    height: 6,
                    decoration: const BoxDecoration(
                      color: Color(0xFF1D4ED8),
                      shape: BoxShape.circle,
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ],
    );
  }

  void _showFilterSortModal(
    BuildContext context,
    CompetitionProvider compProvider,
  ) {
    CompetitionSortBy tempSort = compProvider.sortBy;
    String tempLevel = compProvider.selectedLevel;
    bool tempOnlyFree = compProvider.onlyFree;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) {
        return StatefulBuilder(
          builder: (context, setModalState) {
            return SafeArea(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(20, 16, 20, 20),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Center(
                      child: Container(
                        width: 44,
                        height: 5,
                        margin: const EdgeInsets.only(bottom: 16),
                        decoration: BoxDecoration(
                          color: AppColors.border,
                          borderRadius: BorderRadius.circular(999),
                        ),
                      ),
                    ),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Expanded(
                          child: Row(
                            children: [
                              Icon(
                                Icons.tune_rounded,
                                size: 20,
                                color: AppColors.primary,
                              ),
                              SizedBox(width: 8),
                              Flexible(
                                child: Text(
                                  'Filter & Urutkan Lomba',
                                  style: TextStyle(
                                    fontSize: 16,
                                    fontWeight: FontWeight.bold,
                                    color: AppColors.textPrimary,
                                  ),
                                  overflow: TextOverflow.ellipsis,
                                ),
                              ),
                            ],
                          ),
                        ),
                        TextButton(
                          onPressed: () {
                            setModalState(() {
                              tempSort = CompetitionSortBy.deadlineAsc;
                              tempLevel = 'Semua';
                              tempOnlyFree = false;
                            });
                          },
                          child: const Text(
                            'Reset',
                            style: TextStyle(
                              fontWeight: FontWeight.w700,
                              color: AppColors.primary,
                            ),
                          ),
                        ),
                      ],
                    ),
                    const Divider(height: 20),

                    // Section 1: Urutkan Berdasarkan
                    const Text(
                      'Urutkan Berdasarkan',
                      style: TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                        color: AppColors.textPrimary,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        _buildModalSortChip(
                          label: 'Deadline Terdekat',
                          icon: Icons.hourglass_top_rounded,
                          selected: tempSort == CompetitionSortBy.deadlineAsc,
                          onSelected: () => setModalState(
                            () => tempSort = CompetitionSortBy.deadlineAsc,
                          ),
                        ),
                        _buildModalSortChip(
                          label: 'Terbaru Diunggah',
                          icon: Icons.new_releases_outlined,
                          selected: tempSort == CompetitionSortBy.newest,
                          onSelected: () => setModalState(
                            () => tempSort = CompetitionSortBy.newest,
                          ),
                        ),
                        _buildModalSortChip(
                          label: 'Hadiah Terbesar',
                          icon: Icons.emoji_events_outlined,
                          selected: tempSort == CompetitionSortBy.prizeDesc,
                          onSelected: () => setModalState(
                            () => tempSort = CompetitionSortBy.prizeDesc,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 18),

                    // Section 2: Tingkat Kompetisi
                    const Text(
                      'Tingkat Kompetisi',
                      style: TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                        color: AppColors.textPrimary,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children:
                          [
                            'Semua',
                            'Nasional',
                            'Universitas',
                            'Regional',
                            'Internasional',
                          ].map((lvl) {
                            final isSelected =
                                tempLevel.toLowerCase() == lvl.toLowerCase();
                            return ChoiceChip(
                              showCheckmark: false,
                              label: Text(
                                lvl == 'Semua' ? 'Semua Tingkat' : lvl,
                                style: TextStyle(
                                  fontSize: 12,
                                  fontWeight: isSelected
                                      ? FontWeight.w700
                                      : FontWeight.w500,
                                  color: isSelected
                                      ? const Color(0xFF1D4ED8)
                                      : AppColors.textSecondary,
                                ),
                              ),
                              selected: isSelected,
                              selectedColor: const Color(0xFFDBEAFE),
                              backgroundColor: Colors.white,
                              side: BorderSide(
                                color: isSelected
                                    ? const Color(0xFF93C5FD)
                                    : const Color(0xFFE2E8F0),
                              ),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(999),
                              ),
                              onSelected: (_) =>
                                  setModalState(() => tempLevel = lvl),
                            );
                          }).toList(),
                    ),
                    const SizedBox(height: 18),

                    // Section 3: Biaya Pendaftaran
                    const Text(
                      'Biaya Pendaftaran',
                      style: TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                        color: AppColors.textPrimary,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        ChoiceChip(
                          showCheckmark: false,
                          label: Text(
                            'Semua Biaya',
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: !tempOnlyFree
                                  ? FontWeight.w700
                                  : FontWeight.w500,
                              color: !tempOnlyFree
                                  ? const Color(0xFF1B8A49)
                                  : AppColors.textSecondary,
                            ),
                          ),
                          selected: !tempOnlyFree,
                          selectedColor: const Color(0xFFDCFCE7),
                          backgroundColor: Colors.white,
                          side: BorderSide(
                            color: !tempOnlyFree
                                ? const Color(0xFFB7EBC5)
                                : const Color(0xFFE2E8F0),
                          ),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(999),
                          ),
                          onSelected: (_) =>
                              setModalState(() => tempOnlyFree = false),
                        ),
                        const SizedBox(width: 8),
                        ChoiceChip(
                          showCheckmark: false,
                          label: Text(
                            'Gratis Saja',
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: tempOnlyFree
                                  ? FontWeight.w700
                                  : FontWeight.w500,
                              color: tempOnlyFree
                                  ? const Color(0xFF1B8A49)
                                  : AppColors.textSecondary,
                            ),
                          ),
                          selected: tempOnlyFree,
                          selectedColor: const Color(0xFFDCFCE7),
                          backgroundColor: Colors.white,
                          side: BorderSide(
                            color: tempOnlyFree
                                ? const Color(0xFFB7EBC5)
                                : const Color(0xFFE2E8F0),
                          ),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(999),
                          ),
                          onSelected: (_) =>
                              setModalState(() => tempOnlyFree = true),
                        ),
                      ],
                    ),
                    const SizedBox(height: 24),

                    // Action Button
                    SizedBox(
                      width: double.infinity,
                      height: 48,
                      child: ElevatedButton(
                        style: ElevatedButton.styleFrom(
                          backgroundColor: AppColors.primary,
                          foregroundColor: Colors.white,
                          shape: const StadiumBorder(),
                          elevation: 0,
                        ),
                        onPressed: () {
                          compProvider.setSortBy(tempSort);
                          compProvider.setLevelFilter(tempLevel);
                          compProvider.setOnlyFree(tempOnlyFree);
                          Navigator.of(ctx).pop();
                        },
                        child: const Text(
                          'Terapkan Filter & Urutkan',
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        );
      },
    );
  }

  Widget _buildModalSortChip({
    required String label,
    required IconData icon,
    required bool selected,
    required VoidCallback onSelected,
  }) {
    return ChoiceChip(
      showCheckmark: false,
      avatar: Icon(
        icon,
        size: 16,
        color: selected ? const Color(0xFF1D4ED8) : AppColors.textSecondary,
      ),
      label: Text(
        label,
        style: TextStyle(
          fontSize: 12,
          fontWeight: selected ? FontWeight.w700 : FontWeight.w500,
          color: selected ? const Color(0xFF1D4ED8) : AppColors.textSecondary,
        ),
      ),
      selected: selected,
      selectedColor: const Color(0xFFDBEAFE),
      backgroundColor: Colors.white,
      side: BorderSide(
        color: selected ? const Color(0xFF93C5FD) : const Color(0xFFE2E8F0),
      ),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
      onSelected: (_) => onSelected(),
    );
  }
}
