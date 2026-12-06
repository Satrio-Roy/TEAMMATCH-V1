import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../../../app/router.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/utils/date_formatter.dart';
import '../../../../core/widgets/state_views.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../chat/presentation/providers/chat_provider.dart';
import '../../../profile/domain/models/student_profile.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../domain/models/join_request.dart';
import '../providers/project_provider.dart';

class JoinRequestsScreen extends StatefulWidget {
  const JoinRequestsScreen({super.key});

  @override
  State<JoinRequestsScreen> createState() => _JoinRequestsScreenState();
}

class _JoinRequestsScreenState extends State<JoinRequestsScreen>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this);
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _loadData();
    });
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  Future<void> _loadData() async {
    setState(() => _isLoading = true);
    final student = context.read<AuthProvider>().currentProfile;
    final studentId = student?.id ?? 'student-1';
    final projectProv = context.read<ProjectProvider>();
    await Future.wait([
      projectProv.fetchIncomingJoinRequests(studentId),
      projectProv.fetchUserJoinRequests(studentId),
    ]);
    if (mounted) {
      setState(() => _isLoading = false);
    }
  }

  void _openChatWith(String otherUserId, {String? defaultName}) async {
    final authProvider = context.read<AuthProvider>();
    final currentStudent = authProvider.currentProfile;

    if (currentStudent != null) {
      final profileProv = context.read<ProfileProvider>();
      final otherProfile = profileProv.allProfiles
          .where((p) => p.id == otherUserId)
          .firstOrNull;

      await context.read<ChatProvider>().openChatWith(
        currentUserId: currentStudent.id,
        otherUserId: otherUserId,
      );
      if (mounted) {
        Navigator.of(context).pushNamed(
          AppRoutes.chatRoom,
          arguments:
              otherProfile ??
              StudentProfile(
                id: otherUserId,
                fullName: defaultName ?? 'Mahasiswa',
                studentNumberMock: '220101000',
                studyProgram: 'Teknologi Informasi',
                cohortYear: 2022,
                bio: 'Mahasiswa aktif berkolaborasi.',
                skills: const ['Kolaborator'],
                interests: const ['Kolaborasi Proyek'],
                createdAt: DateTime.now(),
                updatedAt: DateTime.now(),
              ),
        );
      }
    }
  }

  void _openProjectDetail(String projectId, String defaultTitle) {
    final projectProv = context.read<ProjectProvider>();
    final project = projectProv.findProjectById(projectId);
    if (project != null) {
      Navigator.of(
        context,
      ).pushNamed(AppRoutes.projectDetail, arguments: project);
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Detail proyek "$defaultTitle" sedang dimuat.')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final projectProv = context.watch<ProjectProvider>();
    final pendingIncomingCount = projectProv.incomingJoinRequests
        .where((r) => r.isPending)
        .length;

    return Container(
      decoration: AppColors.atmosphericDecoration,
      child: Scaffold(
        backgroundColor: Colors.transparent,
        appBar: AppBar(
          backgroundColor: Colors.transparent,
          elevation: 0,
          leading: IconButton(
            key: const Key('join_requests_back_button'),
            icon: const Icon(Icons.arrow_back_rounded),
            tooltip: MaterialLocalizations.of(context).backButtonTooltip,
            onPressed: () {
              if (Navigator.of(context).canPop()) {
                Navigator.of(context).pop();
              } else {
                Navigator.of(context).pushNamedAndRemoveUntil(
                  AppRoutes.mainShell,
                  (route) => false,
                );
              }
            },
          ),
          title: const Text('Permintaan Bergabung'),
        ),
        body: Column(
          children: [
            // Segmented TabBar
            Container(
              margin: const EdgeInsets.fromLTRB(16, 12, 16, 8),
              padding: const EdgeInsets.all(4),
              decoration: BoxDecoration(
                color: AppColors.surface,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppColors.border, width: 1.0),
                boxShadow: AppColors.subtleShadow,
              ),
              child: TabBar(
                controller: _tabController,
                labelColor: AppColors.primary,
                unselectedLabelColor: AppColors.textMuted,
                indicator: BoxDecoration(
                  color: AppColors.primaryPale,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: AppColors.primaryLight, width: 1.0),
                ),
                indicatorSize: TabBarIndicatorSize.tab,
                dividerColor: Colors.transparent,
                tabs: [
                  Tab(
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          const Icon(Icons.person_add_alt_1_rounded, size: 16),
                          const SizedBox(width: 6),
                          const Text(
                            'Permintaan Masuk',
                            style: TextStyle(fontWeight: FontWeight.w600),
                          ),
                          if (pendingIncomingCount > 0) ...[
                            const SizedBox(width: 6),
                            Container(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 7,
                                vertical: 2,
                              ),
                              decoration: BoxDecoration(
                                color: AppColors.primary,
                                borderRadius: BorderRadius.circular(999),
                              ),
                              child: Text(
                                '$pendingIncomingCount',
                                style: const TextStyle(
                                  color: Colors.white,
                                  fontSize: 10,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                            ),
                          ],
                        ],
                      ),
                    ),
                  ),
                  Tab(
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          const Icon(Icons.send_rounded, size: 16),
                          const SizedBox(width: 6),
                          const Text(
                            'Permintaan Keluar',
                            style: TextStyle(fontWeight: FontWeight.w600),
                          ),
                          if (projectProv.myJoinRequests.isNotEmpty) ...[
                            const SizedBox(width: 6),
                            Container(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 7,
                                vertical: 2,
                              ),
                              decoration: BoxDecoration(
                                color: const Color(0xFFD97706),
                                borderRadius: BorderRadius.circular(999),
                              ),
                              child: Text(
                                '${projectProv.myJoinRequests.length}',
                                style: const TextStyle(
                                  color: Colors.white,
                                  fontSize: 10,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                            ),
                          ],
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),

            // TabBar Views
            Expanded(
              child: _isLoading
                  ? const LoadingView(message: 'Memuat permintaan bergabung...')
                  : TabBarView(
                      controller: _tabController,
                      children: [
                        _buildIncomingRequestsTab(context, projectProv),
                        _buildMyRequestsTab(context, projectProv),
                      ],
                    ),
            ),
          ],
        ),
      ),
    );
  }

  // TAB 1: Permintaan Masuk (Applicant applies to our project)
  Widget _buildIncomingRequestsTab(
    BuildContext context,
    ProjectProvider projectProv,
  ) {
    final requests = projectProv.incomingJoinRequests;
    final profileProv = context.watch<ProfileProvider>();

    if (requests.isEmpty) {
      return EmptyView(
        icon: Icons.group_add_outlined,
        title: 'Belum Ada Permintaan Masuk',
        message:
            'Belum ada mahasiswa yang melamar bergabung ke proyek tim yang Anda kelola.',
        actionLabel: 'Kelola Proyek Saya',
        onAction: () => Navigator.of(context).pushNamed(AppRoutes.myProjects),
      );
    }

    return ListView.builder(
      padding: const EdgeInsets.fromLTRB(16, 8, 16, 20),
      itemCount: requests.length,
      itemBuilder: (context, index) {
        final req = requests[index];
        final applicant = profileProv.allProfiles
            .where((p) => p.id == req.studentId)
            .firstOrNull;
        final applicantName = applicant?.fullName ?? 'Mahasiswa Pelamar';

        final project = projectProv.findProjectById(req.projectId);
        final projectTitle = project?.title ?? 'Proyek #${req.projectId}';
        final role = req.roleApplied;

        final isPending = req.isPending;

        return Card(
          margin: const EdgeInsets.only(bottom: 14.0),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(18),
            side: BorderSide(
              color: isPending ? AppColors.primaryLight : AppColors.border,
              width: 1.2,
            ),
          ),
          child: Padding(
            padding: const EdgeInsets.all(16.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Header: Project & Status
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      padding: const EdgeInsets.all(10),
                      decoration: const BoxDecoration(
                        color: Color(0xFFFEF3C7),
                        shape: BoxShape.circle,
                      ),
                      child: const Icon(
                        Icons.person_add_rounded,
                        color: Color(0xFFD97706),
                        size: 20,
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            projectTitle,
                            style: const TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.bold,
                              color: AppColors.textPrimary,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            'Pelamar: $applicantName',
                            style: const TextStyle(
                              fontSize: 13,
                              fontWeight: FontWeight.w600,
                              color: AppColors.primary,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            'Role dilamar: $role',
                            style: const TextStyle(
                              fontSize: 12,
                              color: AppColors.textSecondary,
                            ),
                          ),
                        ],
                      ),
                    ),
                    _buildJoinRequestStatusChip(req.status),
                  ],
                ),
                const SizedBox(height: 10),

                // Request date
                Row(
                  children: [
                    const Icon(
                      Icons.schedule_rounded,
                      size: 15,
                      color: AppColors.textMuted,
                    ),
                    const SizedBox(width: 6),
                    Text(
                      'Diajukan ${DateFormatter.formatRelative(req.createdAt)}',
                      style: const TextStyle(
                        fontSize: 11,
                        color: AppColors.textMuted,
                      ),
                    ),
                  ],
                ),

                // Message from applicant
                if (req.message.isNotEmpty) ...[
                  const SizedBox(height: 10),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: AppColors.background,
                      borderRadius: BorderRadius.circular(10),
                      border: Border.all(color: AppColors.border),
                    ),
                    child: Text(
                      '"${req.message}"',
                      style: const TextStyle(
                        fontSize: 12,
                        fontStyle: FontStyle.italic,
                        color: AppColors.textPrimary,
                        height: 1.35,
                      ),
                    ),
                  ),
                ],

                // Response Note (if already responded with note)
                if (req.responseNote != null &&
                    req.responseNote!.isNotEmpty) ...[
                  const SizedBox(height: 10),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: req.status == JoinRequestStatus.rejected
                          ? AppColors.error.withValues(alpha: 0.08)
                          : AppColors.success.withValues(alpha: 0.08),
                      borderRadius: BorderRadius.circular(10),
                      border: Border.all(
                        color: req.status == JoinRequestStatus.rejected
                            ? AppColors.error.withValues(alpha: 0.25)
                            : AppColors.success.withValues(alpha: 0.25),
                      ),
                    ),
                    child: Text(
                      'Catatan: ${req.responseNote}',
                      style: TextStyle(
                        fontSize: 12,
                        color: req.status == JoinRequestStatus.rejected
                            ? AppColors.error
                            : AppColors.success,
                      ),
                    ),
                  ),
                ],
                const SizedBox(height: 14),

                // Tombol Tunggal: Lihat Detail Permintaan Masuk
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton.icon(
                    key: Key('btn_view_request_detail_${req.id}'),
                    onPressed: () {
                      Navigator.of(
                        context,
                      ).pushNamed(AppRoutes.joinRequestDetail, arguments: req);
                    },
                    icon: const Icon(Icons.visibility_outlined, size: 16),
                    label: const Text('Lihat Detail Permintaan'),
                    style: ElevatedButton.styleFrom(
                      minimumSize: const Size(0, 42),
                      backgroundColor: AppColors.primary,
                      foregroundColor: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                      elevation: 0,
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  // TAB 2: Permintaan Keluar (We applied to someone else's project)
  Widget _buildMyRequestsTab(
    BuildContext context,
    ProjectProvider projectProv,
  ) {
    final requests = projectProv.myJoinRequests;

    if (requests.isEmpty) {
      return EmptyView(
        icon: Icons.send_rounded,
        title: 'Belum Ada Permintaan Keluar',
        message:
            'Anda belum mengajukan lamaran ke proyek manapun. Temukan proyek menarik di Jelajah Proyek!',
        actionLabel: 'Jelajah Proyek',
        onAction: () => Navigator.of(context).pop(),
      );
    }

    return ListView.builder(
      padding: const EdgeInsets.fromLTRB(16, 8, 16, 20),
      itemCount: requests.length,
      itemBuilder: (context, index) {
        final req = requests[index];
        final project = projectProv.findProjectById(req.projectId);
        final projectTitle = project?.title ?? 'Proyek #${req.projectId}';
        final role = req.roleApplied;

        final isRejected = req.status == JoinRequestStatus.rejected;

        return Card(
          margin: const EdgeInsets.only(bottom: 14.0),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(18),
            side: const BorderSide(color: AppColors.border, width: 1.0),
          ),
          child: Padding(
            padding: const EdgeInsets.all(16.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Header: Project & Status
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      padding: const EdgeInsets.all(10),
                      decoration: const BoxDecoration(
                        color: Color(0xFFEFF6FF),
                        shape: BoxShape.circle,
                      ),
                      child: const Icon(
                        Icons.work_outline_rounded,
                        color: Color(0xFF2563EB),
                        size: 20,
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            projectTitle,
                            style: const TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.bold,
                              color: AppColors.textPrimary,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            'Role yang diajukan: $role',
                            style: const TextStyle(
                              fontSize: 13,
                              fontWeight: FontWeight.w600,
                              color: AppColors.primary,
                            ),
                          ),
                        ],
                      ),
                    ),
                    _buildJoinRequestStatusChip(req.status),
                  ],
                ),
                const SizedBox(height: 10),

                // Date
                Row(
                  children: [
                    const Icon(
                      Icons.schedule_rounded,
                      size: 15,
                      color: AppColors.textMuted,
                    ),
                    const SizedBox(width: 6),
                    Text(
                      'Diajukan ${DateFormatter.formatRelative(req.createdAt)}',
                      style: const TextStyle(
                        fontSize: 11,
                        color: AppColors.textMuted,
                      ),
                    ),
                  ],
                ),

                // Rejection Reason Callout if Rejected
                if (isRejected) ...[
                  const SizedBox(height: 10),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: AppColors.error.withValues(alpha: 0.08),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(
                        color: AppColors.error.withValues(alpha: 0.3),
                      ),
                    ),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Icon(
                          Icons.chat_outlined,
                          size: 16,
                          color: AppColors.error,
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const Text(
                                'Alasan Ditolak:',
                                style: TextStyle(
                                  fontSize: 11,
                                  fontWeight: FontWeight.bold,
                                  color: AppColors.error,
                                ),
                              ),
                              const SizedBox(height: 2),
                              Text(
                                req.responseNote ??
                                    'Kebutuhan tim proyek telah terpenuhi.',
                                style: const TextStyle(
                                  fontSize: 12,
                                  color: AppColors.textPrimary,
                                  height: 1.35,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
                const SizedBox(height: 14),

                // Buttons: Detail Proyek & Chat
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton.icon(
                        key: Key('btn_detail_my_req_${req.id}'),
                        onPressed: () =>
                            _openProjectDetail(req.projectId, projectTitle),
                        icon: const Icon(Icons.info_outline_rounded, size: 15),
                        label: const Text('Detail Proyek'),
                        style: OutlinedButton.styleFrom(
                          minimumSize: const Size(0, 38),
                          foregroundColor: AppColors.textPrimary,
                          side: const BorderSide(color: AppColors.border),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(10),
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: OutlinedButton.icon(
                        key: Key('chat_my_req_${req.id}'),
                        onPressed: () {
                          final ownerId = project?.ownerId ?? 'student-2';
                          final profileProv = context.read<ProfileProvider>();
                          final owner = profileProv.allProfiles
                              .where((p) => p.id == ownerId)
                              .firstOrNull;
                          _openChatWith(
                            ownerId,
                            defaultName: owner?.fullName ?? 'Ketua Proyek',
                          );
                        },
                        icon: const Icon(
                          Icons.chat_bubble_outline_rounded,
                          size: 15,
                        ),
                        label: const Text('Chat'),
                        style: OutlinedButton.styleFrom(
                          minimumSize: const Size(0, 38),
                          foregroundColor: AppColors.primary,
                          side: const BorderSide(color: AppColors.primary),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(10),
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildJoinRequestStatusChip(JoinRequestStatus status) {
    Color bg;
    Color textColor;
    String label = status.label;

    switch (status) {
      case JoinRequestStatus.pending:
        bg = const Color(0xFFFEF3C7);
        textColor = const Color(0xFF92400E);
        break;
      case JoinRequestStatus.accepted:
        bg = AppColors.success.withValues(alpha: 0.15);
        textColor = AppColors.success;
        break;
      case JoinRequestStatus.rejected:
        bg = AppColors.error.withValues(alpha: 0.15);
        textColor = AppColors.error;
        break;
      case JoinRequestStatus.cancelled:
        bg = Colors.grey.withValues(alpha: 0.15);
        textColor = AppColors.textMuted;
        break;
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(8),
      ),
      child: Text(
        label,
        style: TextStyle(
          fontSize: 11,
          fontWeight: FontWeight.bold,
          color: textColor,
        ),
      ),
    );
  }
}
