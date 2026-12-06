import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../../../app/router.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/widgets/state_views.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../providers/project_provider.dart';
import '../widgets/project_card.dart';

class SavedProjectsScreen extends StatefulWidget {
  const SavedProjectsScreen({super.key});

  @override
  State<SavedProjectsScreen> createState() => _SavedProjectsScreenState();
}

class _SavedProjectsScreenState extends State<SavedProjectsScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _refreshSavedProjects();
    });
  }

  Future<void> _refreshSavedProjects() async {
    if (!mounted) return;
    final authProv = context.read<AuthProvider>();
    final studentId = authProv.currentUser?.id ?? authProv.currentProfile?.id;
    if (studentId != null && studentId.isNotEmpty) {
      await context.read<ProjectProvider>().fetchSavedProjects(studentId);
    }
  }

  @override
  Widget build(BuildContext context) {
    final projectProv = context.watch<ProjectProvider>();

    // Logika sama seperti website Laravel:
    // filter daftar proyek berdasarkan bookmarkedProjectIds
    final savedProjects = projectProv.savedProjects.isNotEmpty
        ? projectProv.savedProjects
        : projectProv.projects
            .where((p) => projectProv.bookmarkedProjectIds.contains(p.id))
            .toList();

    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            Color(0xFFDCEBFF),
            Color(0xFFEAF2FF),
            Color(0xFFF4F7FB),
          ],
        ),
      ),
      child: Scaffold(
        backgroundColor: Colors.transparent,
        appBar: AppBar(
          backgroundColor: Colors.transparent,
          elevation: 0,
          surfaceTintColor: Colors.transparent,
          leading: IconButton(
            icon: const Icon(
              Icons.arrow_back_rounded,
              color: AppColors.textPrimary,
            ),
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
          title: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Projek Tersimpan',
                style: TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.w800,
                  color: AppColors.textPrimary,
                  letterSpacing: -0.3,
                ),
              ),
              Text(
                'Menampilkan ${savedProjects.length} Proyek',
                style: const TextStyle(
                  fontSize: 12.5,
                  fontWeight: FontWeight.w500,
                  color: AppColors.textSecondary,
                ),
              ),
            ],
          ),
        ),
        body: savedProjects.isEmpty
            ? EmptyView(
                icon: Icons.bookmark_border_rounded,
                title: 'Belum ada proyek tersimpan',
                message:
                    'Tandai proyek favorit Anda di Beranda atau Jelajah Proyek untuk menyimpannya di sini.',
              )
            : RefreshIndicator(
                onRefresh: _refreshSavedProjects,
                color: AppColors.primary,
                child: ListView.builder(
                  physics: const AlwaysScrollableScrollPhysics(
                    parent: BouncingScrollPhysics(),
                  ),
                  padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
                  itemCount: savedProjects.length,
                  itemBuilder: (context, index) {
                    final project = savedProjects[index];
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 14),
                      child: ProjectCard(
                        project: project,
                        isBookmarked: true,
                        onTap: () {
                          Navigator.of(context).pushNamed(
                            AppRoutes.projectDetail,
                            arguments: project,
                          );
                        },
                        onBookmarkToggle: () async {
                          final studentId = context
                              .read<AuthProvider>()
                              .currentProfile
                              ?.id;
                          if (studentId != null) {
                            await context
                                .read<ProjectProvider>()
                                .toggleBookmark(project.id, studentId);
                            if (context.mounted) {
                              ScaffoldMessenger.of(
                                context,
                              ).hideCurrentSnackBar();
                              ScaffoldMessenger.of(context).showSnackBar(
                                const SnackBar(
                                  content: Text(
                                    'Proyek dihapus dari daftar tersimpan',
                                  ),
                                  duration: Duration(seconds: 2),
                                  behavior: SnackBarBehavior.floating,
                                ),
                              );
                            }
                          }
                        },
                      ),
                    );
                  },
                ),
              ),
      ),
    );
  }
}
