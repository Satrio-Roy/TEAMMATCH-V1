import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/network/api_service.dart';
import '../../../../core/utils/date_formatter.dart';
import '../../domain/models/project.dart';

class ProjectShareHelper {
  ProjectShareHelper._();

  static const MethodChannel _channel = MethodChannel(
    'com.teammatch/notifications',
  );

  /// Tautan HTTPS khusus aplikasi mobile (Android App Link + Intent Launcher),
  /// tetap bisa diklik di WhatsApp/Telegram dan langsung membuka aplikasi TeamMatch.
  static String buildShareUrl(Project project) {
    return '${ApiService.serverOrigin}/app/proyek/${project.id}';
  }

  /// Skema URI langsung ke aplikasi mobile TeamMatch.
  static String buildDirectAppUri(Project project) {
    return 'teammatch://proyek/${project.id}';
  }

  static String buildShareMessage(Project project) {
    final remaining = project.remainingSlots < 0 ? 0 : project.remainingSlots;
    final slotInfo = remaining > 0
        ? 'Sisa $remaining dari ${project.memberSlots} slot'
        : 'Kuota penuh';
    final skills = project.requiredSkills.isNotEmpty
        ? project.requiredSkills.join(', ')
        : 'Terbuka untuk berbagai keahlian';
    final deadlineText = project.deadline != null
        ? DateFormatter.formatShortDate(project.deadline!)
        : 'Fleksibel';
    final shareUrl = buildShareUrl(project);

    return [
      'Lowongan Proyek TeamMatch: ${project.title}',
      'Kategori: ${project.category} ($slotInfo)',
      'Keahlian dibutuhkan: $skills',
      'Batas pendaftaran: $deadlineText',
      'Buka langsung di Aplikasi TeamMatch: $shareUrl',
    ].join('\n');
  }

  static Future<bool> shareViaSystem(Project project) async {
    try {
      final result = await _channel.invokeMethod<bool>('shareText', {
        'subject': 'Lowongan Proyek: ${project.title}',
        'text': buildShareMessage(project),
      });
      return result == true;
    } on MissingPluginException {
      return false;
    } on PlatformException {
      return false;
    } catch (_) {
      return false;
    }
  }

  static void copyLink(
    BuildContext context,
    Project project, {
    ScaffoldMessengerState? messenger,
  }) {
    final targetMessenger = messenger ?? ScaffoldMessenger.of(context);
    Clipboard.setData(ClipboardData(text: buildShareUrl(project)));
    targetMessenger.hideCurrentSnackBar();
    targetMessenger.showSnackBar(
      SnackBar(
        content: Text(
          'Tautan proyek "${project.title}" berhasil disalin!',
        ),
        duration: const Duration(seconds: 2),
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  static void copyMessage(
    BuildContext context,
    Project project, {
    ScaffoldMessengerState? messenger,
  }) {
    final targetMessenger = messenger ?? ScaffoldMessenger.of(context);
    Clipboard.setData(ClipboardData(text: buildShareMessage(project)));
    targetMessenger.hideCurrentSnackBar();
    targetMessenger.showSnackBar(
      SnackBar(
        content: Text(
          'Pesan lowongan "${project.title}" berhasil disalin!',
        ),
        duration: const Duration(seconds: 2),
        behavior: SnackBarBehavior.floating,
      ),
    );
  }
}

class ProjectShareSheet extends StatelessWidget {
  final Project project;

  const ProjectShareSheet({super.key, required this.project});

  static Future<void> show(BuildContext context, Project project) {
    return showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => ProjectShareSheet(project: project),
    );
  }

  @override
  Widget build(BuildContext context) {
    final shareUrl = ProjectShareHelper.buildShareUrl(project);
    final remaining = project.remainingSlots < 0 ? 0 : project.remainingSlots;

    return Container(
      decoration: const BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 12, 20, 20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  width: 44,
                  height: 5,
                  margin: const EdgeInsets.only(bottom: 14),
                  decoration: BoxDecoration(
                    color: AppColors.border,
                    borderRadius: BorderRadius.circular(999),
                  ),
                ),
              ),
              Row(
                children: [
                  Container(
                    width: 38,
                    height: 38,
                    decoration: BoxDecoration(
                      color: const Color(0xFFEFF6FF),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: const Color(0xFFBFDBFE)),
                    ),
                    child: const Icon(
                      Icons.share_outlined,
                      size: 19,
                      color: AppColors.primary,
                    ),
                  ),
                  const SizedBox(width: 12),
                  const Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Bagikan Lowongan Proyek',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w800,
                            color: AppColors.textPrimary,
                          ),
                        ),
                        SizedBox(height: 2),
                        Text(
                          'Tautan langsung membuka aplikasi TeamMatch di ponsel',
                          style: TextStyle(
                            fontSize: 12,
                            color: AppColors.textSecondary,
                          ),
                        ),
                      ],
                    ),
                  ),
                  IconButton(
                    tooltip: 'Tutup',
                    onPressed: () => Navigator.of(context).pop(),
                    icon: const Icon(
                      Icons.close_rounded,
                      color: AppColors.textSecondary,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 14),

              // Ringkasan Proyek
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: const Color(0xFFF8FAFC),
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: const Color(0xFFBFDBFE)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Flexible(
                          child: Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 9,
                              vertical: 4,
                            ),
                            decoration: BoxDecoration(
                              color: const Color(0xFFEFF6FF),
                              borderRadius: BorderRadius.circular(999),
                              border: Border.all(
                                color: const Color(0xFFBFDBFE),
                              ),
                            ),
                            child: Text(
                              project.category,
                              style: const TextStyle(
                                fontSize: 11,
                                fontWeight: FontWeight.w700,
                                color: Color(0xFF1D4ED8),
                              ),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Text(
                          remaining > 0
                              ? 'Sisa $remaining dari ${project.memberSlots} Slot'
                              : 'Kuota Penuh',
                          style: const TextStyle(
                            fontSize: 11.5,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFF1D4ED8),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Text(
                      project.title,
                      style: const TextStyle(
                        fontSize: 14.5,
                        fontWeight: FontWeight.w800,
                        color: AppColors.textPrimary,
                      ),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                    if (project.requiredSkills.isNotEmpty) ...[
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 6,
                        runSpacing: 6,
                        children: project.requiredSkills.take(3).map((skill) {
                          return Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 8,
                              vertical: 3,
                            ),
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(999),
                              border: Border.all(
                                color: const Color(0xFFE2E8F0),
                              ),
                            ),
                            child: Text(
                              skill,
                              style: const TextStyle(
                                fontSize: 11,
                                fontWeight: FontWeight.w600,
                                color: AppColors.textPrimary,
                              ),
                            ),
                          );
                        }).toList(),
                      ),
                    ],
                  ],
                ),
              ),
              const SizedBox(height: 14),

              // Box URL Lowongan
              Container(
                padding: const EdgeInsets.fromLTRB(12, 8, 8, 8),
                decoration: BoxDecoration(
                  color: const Color(0xFFF1F5F9),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: const Color(0xFFE2E8F0)),
                ),
                child: Row(
                  children: [
                    const Icon(
                      Icons.link_rounded,
                      size: 18,
                      color: AppColors.primary,
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        shareUrl,
                        style: const TextStyle(
                          fontSize: 12,
                          color: AppColors.textSecondary,
                          fontWeight: FontWeight.w500,
                        ),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    IconButton(
                      key: Key('share_sheet_copy_icon_${project.id}'),
                      tooltip: 'Salin Tautan',
                      onPressed: () {
                        final messenger = ScaffoldMessenger.of(context);
                        Navigator.of(context).pop();
                        ProjectShareHelper.copyLink(
                          context,
                          project,
                          messenger: messenger,
                        );
                      },
                      icon: const Icon(
                        Icons.copy_rounded,
                        size: 18,
                        color: AppColors.primary,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 14),

              // Tombol Utama: Bagikan via Android / Sistem
              SizedBox(
                width: double.infinity,
                child: ElevatedButton.icon(
                  key: Key('share_sheet_native_${project.id}'),
                  onPressed: () async {
                    final messenger = ScaffoldMessenger.of(context);
                    final navigator = Navigator.of(context);
                    final ok = await ProjectShareHelper.shareViaSystem(project);
                    if (navigator.canPop()) {
                      navigator.pop();
                    }
                    if (!ok && context.mounted) {
                      ProjectShareHelper.copyMessage(
                        context,
                        project,
                        messenger: messenger,
                      );
                    }
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppColors.primary,
                    foregroundColor: Colors.white,
                    elevation: 0,
                    padding: const EdgeInsets.symmetric(vertical: 13),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(999),
                    ),
                  ),
                  icon: const Icon(Icons.send_rounded, size: 18),
                  label: const Text(
                    'Bagikan ke Aplikasi Lain',
                    style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w700),
                  ),
                ),
              ),
              const SizedBox(height: 10),

              // Aksi Sekunder: Salin Tautan & Salin Pesan
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      key: Key('share_sheet_copy_link_${project.id}'),
                      onPressed: () {
                        final messenger = ScaffoldMessenger.of(context);
                        Navigator.of(context).pop();
                        ProjectShareHelper.copyLink(
                          context,
                          project,
                          messenger: messenger,
                        );
                      },
                      style: OutlinedButton.styleFrom(
                        foregroundColor: AppColors.primary,
                        side: const BorderSide(color: Color(0xFFBFDBFE)),
                        padding: const EdgeInsets.symmetric(vertical: 11),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                        ),
                      ),
                      icon: const Icon(Icons.link_rounded, size: 17),
                      label: const Text(
                        'Salin Tautan',
                        style: TextStyle(
                          fontSize: 12.5,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: OutlinedButton.icon(
                      key: Key('share_sheet_copy_message_${project.id}'),
                      onPressed: () {
                        final messenger = ScaffoldMessenger.of(context);
                        Navigator.of(context).pop();
                        ProjectShareHelper.copyMessage(
                          context,
                          project,
                          messenger: messenger,
                        );
                      },
                      style: OutlinedButton.styleFrom(
                        foregroundColor: AppColors.textPrimary,
                        side: const BorderSide(color: Color(0xFFE2E8F0)),
                        padding: const EdgeInsets.symmetric(vertical: 11),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                        ),
                      ),
                      icon: const Icon(Icons.copy_all_rounded, size: 17),
                      label: const Text(
                        'Salin Pesan',
                        style: TextStyle(
                          fontSize: 12.5,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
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
