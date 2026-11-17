import 'package:flutter/material.dart';
import '../../../../core/constants/app_colors.dart';
import '../../domain/models/competition.dart';

class CompetitionUrgencyBadge extends StatelessWidget {
  final Competition competition;

  const CompetitionUrgencyBadge({super.key, required this.competition});

  @override
  Widget build(BuildContext context) {
    Color bg;
    Color border;
    Color textColor;
    IconData icon;

    if (competition.isExpired) {
      bg = AppColors.surfaceVariant;
      border = AppColors.border;
      textColor = AppColors.textMuted;
      icon = Icons.event_busy_rounded;
    } else if (competition.isCritical) {
      bg = AppColors.errorLight;
      border = AppColors.error.withValues(alpha: 0.3);
      textColor = AppColors.error;
      icon = Icons.warning_amber_rounded;
    } else if (competition.isUrgent) {
      bg = AppColors.warningLight;
      border = AppColors.warning.withValues(alpha: 0.3);
      textColor = const Color(0xFFC7840C);
      icon = Icons.timer_outlined;
    } else {
      bg = AppColors.successLight;
      border = AppColors.success.withValues(alpha: 0.3);
      textColor = const Color(0xFF1B8A49);
      icon = Icons.event_available_rounded;
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: border, width: 1),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 13, color: textColor),
          const SizedBox(width: 4),
          Text(
            competition.urgencyLabel,
            style: TextStyle(
              fontSize: 11,
              fontWeight: FontWeight.w600,
              color: textColor,
            ),
          ),
        ],
      ),
    );
  }
}
