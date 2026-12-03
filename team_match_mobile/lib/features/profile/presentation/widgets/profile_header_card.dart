import 'package:flutter/material.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/widgets/app_smart_image.dart';
import '../../domain/models/student_profile.dart';
import 'section_card.dart';

/// Kartu profil utama pada halaman "Profil Saya" sesuai desain Figma.
class ProfileHeaderCard extends StatelessWidget {
  final StudentProfile student;
  final int projectCount;
  final int savedCount;
  final VoidCallback onEditProfile;
  final VoidCallback? onTapProjects;
  final VoidCallback? onTapSaved;

  const ProfileHeaderCard({
    super.key,
    required this.student,
    required this.projectCount,
    required this.savedCount,
    required this.onEditProfile,
    this.onTapProjects,
    this.onTapSaved,
  });

  @override
  Widget build(BuildContext context) {
    final initial = student.fullName.trim().isNotEmpty
        ? student.fullName.trim()[0].toUpperCase()
        : 'M';
    final hasAvatar =
        student.avatarUrl != null &&
        student.avatarUrl!.isNotEmpty &&
        AppImageHelper.getImageProvider(student.avatarUrl) != null;

    final isAvailable = !student.availability.toLowerCase().contains('sibuk') &&
        !student.availability.toLowerCase().contains('penuh');

    return Container(
      width: double.infinity,
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(24),
        boxShadow: const [
          BoxShadow(
            color: Color(0x120F172A),
            blurRadius: 24,
            offset: Offset(0, 8),
            spreadRadius: -4,
          ),
        ],
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        children: [
          // Banner gradien biru dengan avatar overlap
          Stack(
            clipBehavior: Clip.none,
            alignment: Alignment.center,
            children: [
              // Banner atas
              Container(
                height: 110,
                width: double.infinity,
                decoration: const BoxDecoration(
                  gradient: LinearGradient(
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                    colors: [
                      Color(0xFF3B82F6),
                      Color(0xFF2563EB),
                      Color(0xFF1D4ED8),
                    ],
                  ),
                ),
                child: Stack(
                  children: [
                    Positioned(
                      top: -28,
                      left: -24,
                      child: Container(
                        width: 116,
                        height: 116,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: Colors.white.withValues(alpha: 0.10),
                        ),
                      ),
                    ),
                    Positioned(
                      bottom: -36,
                      right: -18,
                      child: Container(
                        width: 130,
                        height: 130,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: Colors.white.withValues(alpha: 0.08),
                        ),
                      ),
                    ),
                  ],
                ),
              ),

              // Avatar lingkaran besar overlap di batas bawah banner
              Positioned(
                bottom: -44,
                child: Stack(
                  clipBehavior: Clip.none,
                  children: [
                    Container(
                      width: 92,
                      height: 92,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        color: Colors.white,
                        border: Border.all(color: Colors.white, width: 4),
                        boxShadow: const [
                          BoxShadow(
                            color: Color(0x1A0F172A),
                            blurRadius: 12,
                            offset: Offset(0, 4),
                          ),
                        ],
                      ),
                      child: CircleAvatar(
                        radius: 42,
                        backgroundColor: const Color(0xFFE0ECFF),
                        backgroundImage: hasAvatar
                            ? AppImageHelper.getImageProvider(student.avatarUrl!)
                            : null,
                        child: !hasAvatar
                            ? Text(
                                initial,
                                style: const TextStyle(
                                  fontSize: 34,
                                  fontWeight: FontWeight.w800,
                                  color: AppColors.primary,
                                ),
                              )
                            : null,
                      ),
                    ),
                    // Titik indikator online di pojok kanan bawah avatar
                    Positioned(
                      right: 4,
                      bottom: 4,
                      child: Container(
                        width: 16,
                        height: 16,
                        decoration: BoxDecoration(
                          color: isAvailable
                              ? const Color(0xFF16A34A)
                              : const Color(0xFFEF4444),
                          shape: BoxShape.circle,
                          border: Border.all(color: Colors.white, width: 2.5),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),

          // Ruang untuk setengah avatar yang overlap
          const SizedBox(height: 54),

          Padding(
            padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
            child: Column(
              children: [
                // Nama lengkap
                Text(
                  student.fullName,
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                    fontSize: 21,
                    fontWeight: FontWeight.w800,
                    color: AppColors.textPrimary,
                    letterSpacing: -0.3,
                  ),
                ),
                const SizedBox(height: 8),

                // Baris NIM + Chip jurusan
                Wrap(
                  alignment: WrapAlignment.center,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  spacing: 8,
                  runSpacing: 6,
                  children: [
                    Text(
                      'NIM: ${student.studentNumberMock}',
                      style: const TextStyle(
                        fontSize: 12.5,
                        fontWeight: FontWeight.w500,
                        color: AppColors.textSecondary,
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: const Color(0xFFEFF6FF),
                        borderRadius: BorderRadius.circular(999),
                        border: Border.all(color: const Color(0xFFBFDBFE)),
                      ),
                      child: Text(
                        "${student.studyProgram} '${student.cohortYear}",
                        style: const TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                          color: AppColors.primary,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),

                // Chip Status Ketersediaan
                StatusChip(availability: student.availability),
                const SizedBox(height: 14),

                // Kotak Bio
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 14,
                  ),
                  decoration: BoxDecoration(
                    color: const Color(0xFFF8FAFC),
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(color: const Color(0xFFE2E8F0)),
                  ),
                  child: Text(
                    student.bio.trim().isNotEmpty
                        ? '“${student.bio.trim()}”'
                        : '“Belum ada bio profil yang ditambahkan.”',
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      fontSize: 13,
                      fontStyle: FontStyle.italic,
                      color: AppColors.textSecondary,
                      height: 1.5,
                    ),
                  ),
                ),
                const SizedBox(height: 16),

                // Tombol Edit Profil Saya (Full Width)
                SizedBox(
                  width: double.infinity,
                  height: 48,
                  child: DecoratedBox(
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(14),
                      boxShadow: const [
                        BoxShadow(
                          color: Color(0x382563EB),
                          blurRadius: 12,
                          offset: Offset(0, 4),
                        ),
                      ],
                    ),
                    child: ElevatedButton.icon(
                      onPressed: onEditProfile,
                      icon: const Icon(Icons.edit_outlined, size: 18),
                      label: const Text(
                        'Edit Profil Saya',
                        style: TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: AppColors.primary,
                        foregroundColor: Colors.white,
                        elevation: 0,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(14),
                        ),
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 18),

                const Divider(height: 1, color: Color(0xFFE2E8F0)),
                const SizedBox(height: 14),

                // Baris 4 Statistik: IPK, Proyek, Keahlian, Tersimpan
                Row(
                  children: [
                    Expanded(
                      child: StatItem(
                        icon: Icons.school_outlined,
                        value: student.gpa.toStringAsFixed(2),
                        label: 'IPK',
                      ),
                    ),
                    Expanded(
                      child: StatItem(
                        icon: Icons.rocket_launch_outlined,
                        value: '$projectCount',
                        label: 'Proyek',
                        onTap: onTapProjects,
                      ),
                    ),
                    Expanded(
                      child: StatItem(
                        icon: Icons.psychology_outlined,
                        value: '${student.skills.length}',
                        label: 'Keahlian',
                      ),
                    ),
                    Expanded(
                      child: StatItem(
                        icon: Icons.bookmark_border_rounded,
                        value: '$savedCount',
                        label: 'Tersimpan',
                        onTap: onTapSaved,
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
