import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../../../app/router.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/widgets/confirm_dialog.dart';
import '../../../../core/widgets/state_views.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../projects/presentation/providers/project_provider.dart';
import '../../../projects/presentation/screens/saved_projects_screen.dart';
import '../../domain/models/portfolio_item.dart';
import '../../domain/models/student_profile.dart';
import '../providers/profile_provider.dart';
import '../widgets/portfolio_card.dart';
import '../widgets/change_password_dialog.dart';
import '../widgets/profile_header_card.dart';
import '../widgets/section_card.dart';
import '../widgets/submit_portfolio_bottom_sheet.dart';
import 'edit_profile_screen.dart';

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({super.key});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  int _selectedSubTab = 0; // 0 = Tentang Diri, 1 = Portofolio & Simpanan

  Future<void> _syncProfileAndSaved() async {
    if (!mounted) return;
    final authProv = context.read<AuthProvider>();
    final projectProv = context.read<ProjectProvider>();
    await authProv.refreshCurrentProfile();
    if (!mounted) return;
    final studentId = authProv.currentUser?.id ?? authProv.currentProfile?.id;
    if (studentId != null && studentId.isNotEmpty) {
      await Future.wait([
        projectProv.fetchSavedProjects(studentId),
        projectProv.fetchUserProjects(studentId),
      ]);
    }
  }

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _syncProfileAndSaved();
    });
  }

  Future<void> _handleLogout() async {
    final confirmed = await ConfirmDialog.show(
      context,
      title: 'Keluar dari Akun',
      message: 'Apakah Anda yakin ingin keluar dari sesi mahasiswa ini?',
      confirmLabel: 'Ya, Keluar',
      isDestructive: true,
    );
    if (confirmed == true && mounted) {
      await context.read<AuthProvider>().logout();
      if (mounted) {
        Navigator.of(context).pushNamedAndRemoveUntil(
          AppRoutes.login,
          (route) => false,
        );
      }
    }
  }

  void _openEditProfile(StudentProfile student) {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => EditProfileScreen(
          key: ValueKey('edit_${student.id}'),
          profile: student,
          isEmbeddedInTab: false,
        ),
      ),
    );
  }

  void _openRevisionPortfolio(StudentProfile student, PortfolioItem item) {
    SubmitPortfolioBottomSheet.show(
      context,
      title: 'Unggah Revisi Berkas',
      submitLabel: 'Kirim Revisi Berkas',
      isRevision: true,
      initialItem: item,
      onSubmit: (revisedItem) async {
        final updatedItems = student.portfolioItems.map((p) {
          if (p.id == item.id) {
            return PortfolioItem(
              id: item.id,
              title: revisedItem.title,
              description: revisedItem.description,
              link: revisedItem.link ?? item.link,
              imageUrl: revisedItem.imageUrl ?? item.imageUrl,
              date: DateTime.now(),
              verificationStatus: 'pending',
              reviewerNotes: null,
              verifiedAt: null,
            );
          }
          return p;
        }).toList();

        final updatedProfile = student.copyWith(portfolioItems: updatedItems);
        final profileProv = context.read<ProfileProvider>();
        final authProv = context.read<AuthProvider>();

        final saved = await profileProv.updateProfile(updatedProfile);
        if (!mounted) return;
        if (saved != null) {
          authProv.updateCurrentProfile(saved);
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text(
                'Revisi berkas berhasil dikirim dan menunggu verifikasi Admin!',
              ),
              backgroundColor: AppColors.primary,
              behavior: SnackBarBehavior.floating,
            ),
          );
        } else {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text('Gagal mengirim revisi berkas. Silakan coba lagi.'),
              backgroundColor: AppColors.error,
              behavior: SnackBarBehavior.floating,
            ),
          );
        }
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final authProvider = context.watch<AuthProvider>();
    final projectProv = context.watch<ProjectProvider>();
    final student = authProvider.currentProfile;

    if (authProvider.isLoading) {
      return const LoadingView(message: 'Memuat data profil...');
    }

    if (student == null) {
      if (authProvider.isAuthenticated) {
        return Scaffold(
          backgroundColor: Colors.transparent,
          body: Center(
            child: Padding(
              padding: const EdgeInsets.all(24.0),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Icon(
                    Icons.person_off_outlined,
                    size: 56,
                    color: AppColors.error,
                  ),
                  const SizedBox(height: 16),
                  const Text(
                    'Gagal Memuat Profil Mahasiswa',
                    style: AppTypography.headingMedium,
                  ),
                  const SizedBox(height: 8),
                  Text(
                    authProvider.errorMessage ??
                        'Tidak dapat mengambil data profil dari server. Silakan coba lagi.',
                    textAlign: TextAlign.center,
                    style: AppTypography.caption,
                  ),
                  const SizedBox(height: 20),
                  ElevatedButton.icon(
                    onPressed: () => authProvider.retryLoadProfile(),
                    icon: const Icon(Icons.refresh_rounded),
                    label: const Text('Coba Lagi'),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.primary,
                      foregroundColor: Colors.white,
                    ),
                  ),
                ],
              ),
            ),
          ),
        );
      }
      return EmptyView(
        title: 'Profil Belum Tersedia',
        message: 'Silakan masuk dengan akun mahasiswa.',
        actionLabel: 'Login',
        onAction: () => Navigator.of(context).pushNamed(AppRoutes.login),
      );
    }

    final projectCount =
        projectProv.myProjects.length + projectProv.joinedProjects.length;
    final savedCount = projectProv.savedProjects.length;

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
        body: SafeArea(
          bottom: false,
          child: RefreshIndicator(
            onRefresh: _syncProfileAndSaved,
            child: SingleChildScrollView(
              physics: const AlwaysScrollableScrollPhysics(
                parent: BouncingScrollPhysics(),
              ),
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 110),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Header: "Profil Saya" + Tombol Ubah Kata Sandi + Tombol Logout merah muda
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      'Profil Saya',
                      style: TextStyle(
                        fontSize: 22,
                        fontWeight: FontWeight.w800,
                        color: AppColors.textPrimary,
                        letterSpacing: -0.4,
                      ),
                    ),
                    Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Tooltip(
                          message: 'Ubah Kata Sandi',
                          child: Material(
                            color: const Color(0xFFE3EEFF),
                            borderRadius: BorderRadius.circular(14),
                            child: InkWell(
                              onTap: () async {
                                final messenger = ScaffoldMessenger.of(context);
                                final changed = await ChangePasswordDialog.show(
                                  context,
                                  studentId: student.id,
                                  email: student.email,
                                );
                                if (changed == true && mounted) {
                                  messenger.showSnackBar(
                                    const SnackBar(
                                      content: Text(
                                        'Kata sandi berhasil diperbarui.',
                                      ),
                                      backgroundColor: Color(0xFF16A34A),
                                      behavior: SnackBarBehavior.floating,
                                    ),
                                  );
                                }
                              },
                              borderRadius: BorderRadius.circular(14),
                              child: Container(
                                width: 42,
                                height: 42,
                                alignment: Alignment.center,
                                child: const Icon(
                                  Icons.lock_reset_rounded,
                                  color: AppColors.primary,
                                  size: 21,
                                ),
                              ),
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Tooltip(
                          message: 'Keluar Akun',
                          child: Material(
                            color: const Color(0xFFFEE2E2),
                            borderRadius: BorderRadius.circular(14),
                            child: InkWell(
                              onTap: _handleLogout,
                              borderRadius: BorderRadius.circular(14),
                              child: Container(
                                width: 42,
                                height: 42,
                                alignment: Alignment.center,
                                child: const Icon(
                                  Icons.logout_rounded,
                                  color: Color(0xFFEF4444),
                                  size: 20,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
                const SizedBox(height: 16),

                // Kartu Profil Utama
                ProfileHeaderCard(
                  student: student,
                  projectCount: projectCount,
                  savedCount: savedCount,
                  onEditProfile: () => _openEditProfile(student),
                  onTapProjects: () {
                    Navigator.of(context).pushNamed(AppRoutes.myProjects);
                  },
                  onTapSaved: () {
                    Navigator.of(context).push(
                      MaterialPageRoute(
                        builder: (_) => const SavedProjectsScreen(),
                      ),
                    );
                  },
                ),
                const SizedBox(height: 18),

                // Tab Switcher: "Tentang Diri" & "Portofolio & Simpanan"
                Container(
                  padding: const EdgeInsets.all(5),
                  decoration: BoxDecoration(
                    color: const Color(0xFFD7E0EC),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Row(
                    children: [
                      Expanded(
                        child: _buildTabItem(
                          index: 0,
                          icon: Icons.person_outline_rounded,
                          label: 'Tentang Diri',
                        ),
                      ),
                      Expanded(
                        child: _buildTabItem(
                          index: 1,
                          icon: Icons.folder_copy_outlined,
                          label: 'Portofolio Tersimpan',
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),

                // Konten Tab
                if (_selectedSubTab == 0)
                  _buildAboutTab(student)
                else
                  _buildPortfolioTab(student),
              ],
            ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildTabItem({
    required int index,
    required IconData icon,
    required String label,
  }) {
    final isActive = _selectedSubTab == index;
    return GestureDetector(
      onTap: () => setState(() => _selectedSubTab = index),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 180),
        padding: const EdgeInsets.symmetric(vertical: 11, horizontal: 8),
        decoration: BoxDecoration(
          color: isActive ? Colors.white : Colors.transparent,
          borderRadius: BorderRadius.circular(12),
          boxShadow: isActive
              ? const [
                  BoxShadow(
                    color: Color(0x140F172A),
                    blurRadius: 8,
                    offset: Offset(0, 2),
                  ),
                ]
              : null,
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              icon,
              size: 18,
              color: isActive ? AppColors.primary : AppColors.textSecondary,
            ),
            const SizedBox(height: 4),
            Text(
              label,
              textAlign: TextAlign.center,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                fontSize: 12.5,
                fontWeight: isActive ? FontWeight.w700 : FontWeight.w600,
                color: isActive ? AppColors.primary : AppColors.textSecondary,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAboutTab(StudentProfile student) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SectionCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Keahlian Utama',
                style: TextStyle(
                  fontSize: 14.5,
                  fontWeight: FontWeight.w700,
                  color: AppColors.textPrimary,
                ),
              ),
              const SizedBox(height: 12),
              if (student.skills.isEmpty)
                const Text(
                  'Belum ada keahlian yang ditambahkan.',
                  style: TextStyle(
                    fontSize: 13,
                    color: AppColors.textSecondary,
                  ),
                )
              else
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: student.skills
                      .map(
                        (skill) => Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 12,
                            vertical: 6,
                          ),
                          decoration: BoxDecoration(
                            color: const Color(0xFFEFF6FF),
                            borderRadius: BorderRadius.circular(999),
                            border: Border.all(color: const Color(0xFFBFDBFE)),
                          ),
                          child: Text(
                            skill,
                            style: const TextStyle(
                              fontSize: 12.5,
                              fontWeight: FontWeight.w600,
                              color: AppColors.primary,
                            ),
                          ),
                        ),
                      )
                      .toList(),
                ),
            ],
          ),
        ),
        if (student.interests.isNotEmpty)
          SectionCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Minat Topik',
                  style: TextStyle(
                    fontSize: 14.5,
                    fontWeight: FontWeight.w700,
                    color: AppColors.textPrimary,
                  ),
                ),
                const SizedBox(height: 12),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: student.interests
                      .map(
                        (item) => Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 12,
                            vertical: 6,
                          ),
                          decoration: BoxDecoration(
                            color: const Color(0xFFF1F5F9),
                            borderRadius: BorderRadius.circular(999),
                          ),
                          child: Text(
                            item,
                            style: const TextStyle(
                              fontSize: 12.5,
                              fontWeight: FontWeight.w600,
                              color: AppColors.textSecondary,
                            ),
                          ),
                        ),
                      )
                      .toList(),
                ),
              ],
            ),
          ),
        SectionCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Tautan Eksternal & Portofolio',
                style: TextStyle(
                  fontSize: 14.5,
                  fontWeight: FontWeight.w700,
                  color: AppColors.textPrimary,
                ),
              ),
              const SizedBox(height: 10),
              if (student.portfolioLinks.isEmpty)
                const Text(
                  'Belum ada tautan eksternal yang ditambahkan.',
                  style: TextStyle(
                    fontSize: 13,
                    color: AppColors.textSecondary,
                  ),
                )
              else
                ...student.portfolioLinks.map(
                  (link) => Container(
                    margin: const EdgeInsets.only(bottom: 8),
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 10,
                    ),
                    decoration: BoxDecoration(
                      color: const Color(0xFFF8FAFC),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: const Color(0xFFE2E8F0)),
                    ),
                    child: Row(
                      children: [
                        const Icon(
                          Icons.link_rounded,
                          size: 16,
                          color: AppColors.primary,
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            link,
                            style: const TextStyle(
                              fontSize: 12.5,
                              color: AppColors.primary,
                              fontWeight: FontWeight.w500,
                            ),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildPortfolioTab(StudentProfile student) {
    return SectionCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                'Portofolio & Sertifikat (${student.portfolioItems.length})',
                style: const TextStyle(
                  fontSize: 14.5,
                  fontWeight: FontWeight.w700,
                  color: AppColors.textPrimary,
                ),
              ),
              TextButton.icon(
                onPressed: () => _openEditProfile(student),
                icon: const Icon(Icons.add_rounded, size: 16),
                label: const Text('Kelola'),
                style: TextButton.styleFrom(
                  foregroundColor: AppColors.primary,
                  visualDensity: VisualDensity.compact,
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          if (student.portfolioItems.isEmpty)
            const Text(
              'Belum ada sertifikat atau portofolio yang diunggah.',
              style: TextStyle(
                fontSize: 13,
                color: AppColors.textSecondary,
              ),
            )
          else
            ...student.portfolioItems.map(
              (item) => Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: PortfolioCard(
                  item: item,
                  onEdit: () => _openRevisionPortfolio(student, item),
                ),
              ),
            ),
        ],
      ),
    );
  }
}
