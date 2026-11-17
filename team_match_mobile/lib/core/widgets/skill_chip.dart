import 'package:flutter/material.dart';
import '../constants/app_colors.dart';

class SkillChip extends StatelessWidget {
  final String label;
  final bool isSelected;
  final VoidCallback? onTap;
  final VoidCallback? onDeleted;
  final Color? customColor;

  const SkillChip({
    super.key,
    required this.label,
    this.isSelected = false,
    this.onTap,
    this.onDeleted,
    this.customColor,
  });

  @override
  Widget build(BuildContext context) {
    final baseColor = customColor ?? AppColors.primary;

    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(999),
        child: Container(
          padding: EdgeInsets.symmetric(
            horizontal: 14,
            vertical: onDeleted != null ? 5 : 7,
          ),
          decoration: BoxDecoration(
            color: isSelected
                ? (customColor != null
                      ? customColor!.withAlpha(30)
                      : AppColors.primaryLight)
                : AppColors.surfaceVariant,
            borderRadius: BorderRadius.circular(999),
            border: Border.all(
              color: isSelected ? baseColor : AppColors.border,
              width: 1,
            ),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Flexible(
                child: Text(
                  label,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: isSelected ? FontWeight.w600 : FontWeight.w500,
                    color: isSelected ? baseColor : AppColors.textSecondary,
                  ),
                ),
              ),
              if (onDeleted != null) ...[
                const SizedBox(width: 4),
                GestureDetector(
                  onTap: onDeleted,
                  child: Icon(
                    Icons.close_rounded,
                    size: 16,
                    color: isSelected ? baseColor : AppColors.textMuted,
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
