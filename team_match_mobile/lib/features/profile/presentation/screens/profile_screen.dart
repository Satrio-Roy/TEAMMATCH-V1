import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../../../app/router.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/widgets/state_views.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import 'edit_profile_screen.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final authProvider = context.watch<AuthProvider>();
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

    return EditProfileScreen(
      key: ValueKey(student.id),
      profile: student,
      isEmbeddedInTab: true,
    );
  }
}
