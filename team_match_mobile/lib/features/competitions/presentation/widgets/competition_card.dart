import 'package:flutter/material.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../domain/models/competition.dart';
import 'competition_urgency_badge.dart';

class CompetitionCard extends StatelessWidget {
  final Competition competition;
  final VoidCallback onTap;
  final VoidCallback? onBookmarkToggle;

  const CompetitionCard({
    super.key,
    required this.competition,
    required this.onTap,
    this.onBookmarkToggle,
  });

  static const List<String> _months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Agu',
    'Sep',
    'Okt',
    'Nov',
    'Des',
  ];

  String _formatDate(DateTime date) {
    final day = date.day.toString().padLeft(2, '0');
    final month = _months[date.month - 1];
    return '$day $month ${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 14),
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(22),
        side: BorderSide(
          color: competition.isCritical
              ? AppColors.error.withValues(alpha: 0.35)
              : AppColors.border,
          width: competition.isCritical ? 1.5 : 1.0,
        ),
      ),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(22),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header: Category, Level & Urgency Badge
              Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  Expanded(
                    child: Wrap(
                      spacing: 6,
                      runSpacing: 4,
                      crossAxisAlignment: WrapCrossAlignment.center,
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
                              width: 1,
                            ),
                          ),
                          child: Text(
                            competition.category,
                            style: const TextStyle(
                              fontSize: 11,
                              fontWeight: FontWeight.w600,
                              color: AppColors.primary,
                            ),
                          ),
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 8,
                            vertical: 4,
                          ),
                          decoration: BoxDecoration(
                            color: AppColors.surfaceVariant,
                            borderRadius: BorderRadius.circular(999),
                            border: Border.all(
                              color: AppColors.border,
                              width: 1,
                            ),
                          ),
                          child: Text(
                            competition.level,
                            style: const TextStyle(
                              fontSize: 10,
                              fontWeight: FontWeight.w500,
                              color: AppColors.textSecondary,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 8),
                  CompetitionUrgencyBadge(competition: competition),
                ],
              ),
              const SizedBox(height: 10),

              // Title
              Text(
                competition.title,
                style: AppTypography.headingMedium.copyWith(
                  fontWeight: FontWeight.bold,
                  height: 1.3,
                ),
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
              ),
              const SizedBox(height: 6),

              // Organizer
              Row(
                children: [
                  const Icon(
                    Icons.account_balance_rounded,
                    size: 14,
                    color: AppColors.textMuted,
                  ),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Text(
                      competition.organizer,
                      style: AppTypography.caption.copyWith(
                        color: AppColors.textMuted,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),

              // Prize Pool & Fee
              Wrap(
                spacing: 8,
                runSpacing: 6,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 4,
                    ),
                    decoration: BoxDecoration(
                      color: AppColors.warningLight,
                      borderRadius: BorderRadius.circular(999),
                      border: Border.all(color: const Color(0xFFFEE8BE)),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const Icon(
                          Icons.emoji_events_outlined,
                          size: 14,
                          color: Color(0xFFC7840C),
                        ),
                        const SizedBox(width: 4),
                        Flexible(
                          child: Text(
                            competition.prizePool,
                            style: const TextStyle(
                              fontSize: 11,
                              fontWeight: FontWeight.w600,
                              color: Color(0xFFC7840C),
                            ),
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                      ],
                    ),
                  ),
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 4,
                    ),
                    decoration: BoxDecoration(
                      color:
                          competition.registrationFee.toLowerCase().contains(
                            'gratis',
                          )
                          ? AppColors.successLight
                          : AppColors.primaryPale,
                      borderRadius: BorderRadius.circular(999),
                      border: Border.all(
                        color:
                            competition.registrationFee.toLowerCase().contains(
                              'gratis',
                            )
                            ? const Color(0xFFB7EBC5)
                            : AppColors.primaryLight,
                      ),
                    ),
                    child: Text(
                      competition.registrationFee,
                      style: TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w600,
                        color:
                            competition.registrationFee.toLowerCase().contains(
                              'gratis',
                            )
                            ? const Color(0xFF1B8A49)
                            : AppColors.primary,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 10),

              // Skills Chips
              if (competition.requiredSkills.isNotEmpty)
                Wrap(
                  spacing: 6,
                  runSpacing: 4,
                  children: competition.requiredSkills.take(3).map((skill) {
                    return Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 8,
                        vertical: 3,
                      ),
                      decoration: BoxDecoration(
                        color: AppColors.surfaceVariant,
                        borderRadius: BorderRadius.circular(999),
                        border: Border.all(color: AppColors.border, width: 0.8),
                      ),
                      child: Text(
                        '#$skill',
                        style: const TextStyle(
                          fontSize: 10,
                          fontWeight: FontWeight.w500,
                          color: AppColors.textSecondary,
                        ),
                      ),
                    );
                  }).toList(),
                ),

              const Divider(height: 20, color: AppColors.border),

              // Footer: Bookmark & Action
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Expanded(
                    child: Row(
                      children: [
                        Icon(
                          competition.isReminderSet
                              ? Icons.notifications_active_rounded
                              : Icons.access_time_rounded,
                          size: 14,
                          color: competition.isReminderSet
                              ? AppColors.primary
                              : AppColors.textMuted,
                        ),
                        const SizedBox(width: 4),
                        Flexible(
                          child: Text(
                            competition.isReminderSet
                                ? 'Pengingat Aktif • ${_formatDate(competition.registrationDeadline)}'
                                : 'Batas Pendaftaran: ${_formatDate(competition.registrationDeadline)}',
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(
                              fontSize: 11,
                              fontWeight: FontWeight.w500,
                              color: competition.isReminderSet
                                  ? AppColors.primary
                                  : AppColors.textMuted,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                  Row(
                    children: [
                      if (onBookmarkToggle != null)
                        IconButton(
                          icon: Icon(
                            competition.isBookmarked
                                ? Icons.bookmark_rounded
                                : Icons.bookmark_outline_rounded,
                            color: competition.isBookmarked
                                ? AppColors.primary
                                : AppColors.textMuted,
                            size: 20,
                          ),
                          onPressed: onBookmarkToggle,
                          tooltip: competition.isBookmarked
                              ? 'Hapus Simpan'
                              : 'Simpan Lomba',
                          constraints: const BoxConstraints(
                            minWidth: 48,
                            minHeight: 48,
                          ),
                        ),
                      const Icon(
                        Icons.arrow_forward_ios_rounded,
                        size: 13,
                        color: AppColors.textMuted,
                      ),
                    ],
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
