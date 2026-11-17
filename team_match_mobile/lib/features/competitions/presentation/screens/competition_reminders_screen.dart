import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../../../app/router.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../providers/competition_provider.dart';
import '../widgets/competition_urgency_badge.dart';

class CompetitionRemindersScreen extends StatelessWidget {
  const CompetitionRemindersScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final compProvider = context.watch<CompetitionProvider>();
    final trackedCompetitions = compProvider.allCompetitions
        .where((c) => c.isReminderSet)
        .toList();

    return Container(
      decoration: AppColors.atmosphericDecoration,
      child: Scaffold(
        backgroundColor: Colors.transparent,
        appBar: AppBar(
          backgroundColor: Colors.transparent,
          elevation: 0,
          title: const Text('Pengingat Deadline Lomba'),
        ),
        body: SafeArea(
          child: ListView(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            children: [
              // Info Header Card
              Container(
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: AppColors.primary.withValues(alpha: 0.06),
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(
                    color: AppColors.primary.withValues(alpha: 0.2),
                  ),
                ),
                child: Row(
                  children: [
                    const Icon(
                      Icons.notifications_active_rounded,
                      color: AppColors.primary,
                      size: 24,
                    ),
                    const SizedBox(width: 12),
                    const Expanded(
                      child: Text(
                        'Sistem akan memantau tenggat waktu lomba pilihan Anda dan memberikan peringatan pada H-7, H-3, dan H-1 agar persiapan tidak mendadak.',
                        style: TextStyle(
                          fontSize: 12,
                          color: AppColors.textPrimary,
                          height: 1.35,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),

              if (trackedCompetitions.isEmpty)
                _buildEmptyState(context)
              else ...[
                Text(
                  'Lomba yang Sedang Dipantau (${trackedCompetitions.length})',
                  style: AppTypography.headingMedium,
                ),
                const SizedBox(height: 12),
                ...trackedCompetitions.map((comp) {
                  return Card(
                    elevation: 0,
                    margin: const EdgeInsets.only(bottom: 12),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(20),
                      side: BorderSide(
                        color: comp.isCritical
                            ? AppColors.error.withValues(alpha: 0.4)
                            : AppColors.border,
                        width: comp.isCritical ? 1.5 : 1.0,
                      ),
                    ),
                    child: Padding(
                      padding: const EdgeInsets.all(16),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 10,
                                  vertical: 4,
                                ),
                                decoration: BoxDecoration(
                                  color: AppColors.primaryPale,
                                  borderRadius: BorderRadius.circular(999),
                                  border: Border.all(
                                    color: AppColors.primaryLight,
                                  ),
                                ),
                                child: Text(
                                  comp.category,
                                  style: const TextStyle(
                                    fontSize: 11,
                                    fontWeight: FontWeight.bold,
                                    color: AppColors.primary,
                                  ),
                                ),
                              ),
                              const Spacer(),
                              CompetitionUrgencyBadge(competition: comp),
                            ],
                          ),
                          const SizedBox(height: 8),
                          Text(
                            comp.title,
                            style: AppTypography.headingMedium.copyWith(
                              fontWeight: FontWeight.bold,
                              height: 1.3,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(comp.organizer, style: AppTypography.caption),
                          const SizedBox(height: 10),
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 10,
                              vertical: 6,
                            ),
                            decoration: BoxDecoration(
                              color: Colors.green.shade50,
                              borderRadius: BorderRadius.circular(8),
                              border: Border.all(color: Colors.green.shade200),
                            ),
                            child: const Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                Icon(
                                  Icons.check_circle_outline_rounded,
                                  size: 14,
                                  color: Colors.green,
                                ),
                                SizedBox(width: 6),
                                Text(
                                  'Jadwal Peringatan: H-7, H-3, H-1 Aktif',
                                  style: TextStyle(
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                    color: Colors.green,
                                  ),
                                ),
                              ],
                            ),
                          ),
                          const Divider(height: 20),
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              TextButton.icon(
                                onPressed: () {
                                  Navigator.of(context).pushNamed(
                                    AppRoutes.competitionDetail,
                                    arguments: comp,
                                  );
                                },
                                icon: const Icon(
                                  Icons.visibility_outlined,
                                  size: 16,
                                ),
                                label: const Text('Lihat Rincian Lomba'),
                              ),
                              IconButton(
                                icon: const Icon(
                                  Icons.notifications_off_outlined,
                                  color: AppColors.error,
                                  size: 20,
                                ),
                                tooltip: 'Hapus dari Pengingat',
                                constraints: const BoxConstraints(
                                  minWidth: 48,
                                  minHeight: 48,
                                ),
                                onPressed: () {
                                  compProvider.toggleReminder(comp.id);
                                  ScaffoldMessenger.of(context).showSnackBar(
                                    SnackBar(
                                      content: Text(
                                        'Pengingat "${comp.title}" dinonaktifkan',
                                      ),
                                      duration: const Duration(seconds: 1),
                                    ),
                                  );
                                },
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  );
                }),
              ],
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildEmptyState(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 40, horizontal: 20),
      child: Center(
        child: Column(
          children: [
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: Colors.grey.shade100,
                shape: BoxShape.circle,
              ),
              child: const Icon(
                Icons.notifications_none_rounded,
                size: 48,
                color: AppColors.textMuted,
              ),
            ),
            const SizedBox(height: 16),
            const Text(
              'Belum Ada Pengingat Aktif',
              style: AppTypography.headingMedium,
            ),
            const SizedBox(height: 6),
            const Text(
              'Tandai lomba yang Anda minati di katalog agar sistem dapat mengingatkan Anda sebelum batas waktu pendaftaran berakhir.',
              textAlign: TextAlign.center,
              style: AppTypography.caption,
            ),
            const SizedBox(height: 18),
            ElevatedButton.icon(
              onPressed: () {
                Navigator.of(context).pop();
              },
              icon: const Icon(Icons.explore_outlined, size: 18),
              label: const Text('Jelajahi Katalog Lomba'),
            ),
          ],
        ),
      ),
    );
  }
}
