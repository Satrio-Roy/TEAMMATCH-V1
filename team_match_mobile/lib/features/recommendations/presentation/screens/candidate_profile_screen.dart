import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/widgets/app_button.dart';
import '../../../../core/widgets/app_smart_image.dart';
import '../../../../core/widgets/availability_badge.dart';
import '../../../../core/widgets/skill_chip.dart';
import '../../../profile/domain/models/student_profile.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../../profile/presentation/widgets/portfolio_card.dart';
import '../../../projects/domain/models/project_invitation.dart';
import '../../../projects/presentation/providers/invitation_provider.dart';
import '../../../projects/presentation/providers/project_provider.dart';
import '../../../projects/presentation/widgets/invite_candidate_modal.dart';

class CandidateProfileScreen extends StatefulWidget {
  final StudentProfile candidate;

  const CandidateProfileScreen({super.key, required this.candidate});

  @override
  State<CandidateProfileScreen> createState() => _CandidateProfileScreenState();
}

class _CandidateProfileScreenState extends State<CandidateProfileScreen> {
  late StudentProfile _candidate;
  bool _isRefreshing = false;
  bool _avatarLoadFailed = false;

  @override
  void initState() {
    super.initState();
    _candidate = widget.candidate;
    _refreshCandidateProfile();
  }

  Future<void> _refreshCandidateProfile() async {
    ProfileProvider? profileProv;
    try {
      profileProv = context.read<ProfileProvider>();
    } catch (_) {
      return;
    }

    if (mounted) {
      setState(() => _isRefreshing = true);
    }
    try {
      final fresh = await profileProv.getProfileById(widget.candidate.id);
      if (mounted && fresh != null) {
        setState(() {
          _candidate = fresh;
          _avatarLoadFailed = false;
        });
      }
    } finally {
      if (mounted) {
        setState(() => _isRefreshing = false);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final candidate = _candidate;
    final isBusy = candidate.availability.trim().toLowerCase() == 'sibuk';
    final invProv = context.watch<InvitationProvider>();
    final projectProv = context.watch<ProjectProvider>();
    final ownedIds = projectProv.myProjects.map((p) => p.id).toSet();
    final sentToCandidate = invProv.sentInvitations.where(
      (inv) =>
          inv.invitedStudentId == candidate.id &&
          (ownedIds.isEmpty || ownedIds.contains(inv.projectId)),
    );
    final pendingInv = sentToCandidate.where((inv) => inv.isPending).firstOrNull;
    final hasPendingInvite = pendingInv != null;
    final hasAcceptedInvite = sentToCandidate.any(
      (inv) => inv.status == InvitationStatus.accepted,
    );
    final allOwnedPending = ownedIds.isNotEmpty
        ? ownedIds.every(
            (pid) => sentToCandidate.any(
              (inv) => inv.projectId == pid && inv.isPending,
            ),
          )
        : hasPendingInvite;
    final showPendingState =
        ownedIds.length <= 1 ? hasPendingInvite : allOwnedPending;
    final disableInvite = isBusy || showPendingState || hasAcceptedInvite;
    final inviteLabel = hasAcceptedInvite
        ? 'Sudah Bergabung di Tim'
        : showPendingState
        ? 'Status Undangan: Menunggu'
        : isBusy
        ? 'Tidak Menerima Ajakan'
        : 'Ajukan Undangan Kolaborasi';
    final inviteIcon = hasAcceptedInvite
        ? Icons.check_circle_rounded
        : showPendingState
        ? Icons.hourglass_top_rounded
        : isBusy
        ? Icons.do_not_disturb_on_rounded
        : Icons.person_add_alt_1_rounded;
    return Container(
      decoration: AppColors.atmosphericDecoration,
      child: Scaffold(
        backgroundColor: Colors.transparent,
        appBar: AppBar(
          backgroundColor: Colors.transparent,
          elevation: 0,
          title: const Text('Profil Kandidat'),
        ),
        bottomNavigationBar: Container(
          decoration: const BoxDecoration(
            color: AppColors.surface,
            border: Border(top: BorderSide(color: AppColors.border)),
          ),
          child: SafeArea(
            top: false,
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 12),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  AppButton(
                    key: const Key('candidate_profile_invite_button'),
                    label: inviteLabel,
                    icon: inviteIcon,
                    variant: disableInvite
                        ? AppButtonVariant.outline
                        : AppButtonVariant.primary,
                    onPressed: disableInvite
                        ? null
                        : () => showInviteCandidateModal(
                            context,
                            candidate: candidate,
                          ),
                  ),
                  if (showPendingState && pendingInv != null) ...[
                    const SizedBox(height: 6),
                    TextButton(
                      onPressed: () async {
                        final messenger = ScaffoldMessenger.of(context);
                        final ok = await context
                            .read<InvitationProvider>()
                            .cancelInvitation(pendingInv.id);
                        if (ok) {
                          messenger.showSnackBar(
                            const SnackBar(
                              content: Text('Pengajuan undangan dibatalkan.'),
                            ),
                          );
                        }
                      },
                      style: TextButton.styleFrom(
                        foregroundColor: AppColors.primary,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 4,
                        ),
                        minimumSize: Size.zero,
                        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                      ),
                      child: const Text(
                        'Batalkan Pengajuan',
                        style: TextStyle(
                          fontSize: 12.5,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
        ),
        body: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Candidate Header Card
              Card(
                elevation: 0,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(20),
                  side: const BorderSide(color: AppColors.border, width: 1.0),
                ),
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Row(
                    children: [
                      Builder(
                        builder: (context) {
                          final imageProvider = !_avatarLoadFailed &&
                                  candidate.avatarUrl != null &&
                                  candidate.avatarUrl!.isNotEmpty
                              ? AppImageHelper.getImageProvider(
                                  candidate.avatarUrl,
                                )
                              : null;
                          return CircleAvatar(
                            radius: 36,
                            backgroundColor: AppColors.primaryPale,
                            backgroundImage: imageProvider,
                            onBackgroundImageError: imageProvider != null
                                ? (_, _) {
                                    if (mounted && !_avatarLoadFailed) {
                                      setState(() => _avatarLoadFailed = true);
                                    }
                                  }
                                : null,
                            child: imageProvider == null
                                ? Text(
                                    candidate.fullName.isNotEmpty
                                        ? candidate.fullName[0].toUpperCase()
                                        : 'K',
                                    style: const TextStyle(
                                      fontSize: 28,
                                      fontWeight: FontWeight.bold,
                                      color: AppColors.primary,
                                    ),
                                  )
                                : null,
                          );
                        },
                      ),
                      const SizedBox(width: 16),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              candidate.fullName,
                              style: AppTypography.headingLarge,
                            ),
                            const SizedBox(height: 4),
                            Text(
                              '${candidate.studyProgram} \'${candidate.cohortYear}',
                              style: const TextStyle(
                                fontSize: 13,
                                color: AppColors.textSecondary,
                              ),
                            ),
                            const SizedBox(height: 8),
                            Wrap(
                              spacing: 8,
                              runSpacing: 4,
                              children: [
                                AvailabilityBadge(availability: candidate.availability),
                                if (candidate.portfolioVerificationStatus ==
                                    'verified')
                                  Container(
                                    padding: const EdgeInsets.symmetric(
                                      horizontal: 10,
                                      vertical: 4,
                                    ),
                                    decoration: BoxDecoration(
                                      color: const Color(0xFFECFDF5),
                                      borderRadius: BorderRadius.circular(999),
                                      border: Border.all(
                                        color: const Color(0xFFA7F3D0),
                                      ),
                                    ),
                                    child: const Row(
                                      mainAxisSize: MainAxisSize.min,
                                      children: [
                                        Icon(
                                          Icons.check_circle_rounded,
                                          size: 12,
                                          color: Color(0xFF059669),
                                        ),
                                        SizedBox(width: 4),
                                        Text(
                                          'Terverifikasi Dosen',
                                          style: TextStyle(
                                            fontSize: 11,
                                            fontWeight: FontWeight.w700,
                                            color: Color(0xFF059669),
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
                                    color: AppColors.primaryPale,
                                    borderRadius: BorderRadius.circular(999),
                                    border: Border.all(
                                      color: AppColors.primary.withAlpha(60),
                                    ),
                                  ),
                                  child: Text(
                                    'IPK: ${candidate.gpa.toStringAsFixed(2)}',
                                    style: const TextStyle(
                                      fontSize: 11,
                                      fontWeight: FontWeight.w700,
                                      color: AppColors.primary,
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 16),

              // Bio
              SizedBox(
                width: double.infinity,
                child: Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text(
                          'Bio / Deskripsi',
                          style: AppTypography.headingMedium,
                        ),
                        const SizedBox(height: 8),
                        if (_isRefreshing && candidate.bio.trim().isEmpty)
                          const SizedBox(
                            height: 18,
                            width: 18,
                            child: CircularProgressIndicator(strokeWidth: 2),
                          )
                        else if (candidate.bio.trim().isNotEmpty)
                          Text(
                            candidate.bio.trim(),
                            style: AppTypography.bodyMedium,
                          )
                        else
                          Text(
                            'Belum ada bio / deskripsi.',
                            style: AppTypography.bodyMedium.copyWith(
                              color: AppColors.textSecondary,
                              fontStyle: FontStyle.italic,
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 16),

              // Skills
              SizedBox(
                width: double.infinity,
                child: Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text(
                          'Keahlian (Skills)',
                          style: AppTypography.headingMedium,
                        ),
                        const SizedBox(height: 10),
                        if (_isRefreshing && candidate.skills.isEmpty)
                          const SizedBox(
                            height: 18,
                            width: 18,
                            child: CircularProgressIndicator(strokeWidth: 2),
                          )
                        else if (candidate.skills.isNotEmpty)
                          Wrap(
                            spacing: 8,
                            runSpacing: 8,
                            children: candidate.skills.map((s) {
                              return SkillChip(label: s, isSelected: true);
                            }).toList(),
                          )
                        else
                          Text(
                            'Belum ada keahlian yang ditambahkan.',
                            style: AppTypography.bodyMedium.copyWith(
                              color: AppColors.textSecondary,
                              fontStyle: FontStyle.italic,
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 16),

              // Interests (if any legacy data exists)
              if (candidate.interests.isNotEmpty) ...[
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text(
                          'Minat & Topik Proyek',
                          style: AppTypography.headingMedium,
                        ),
                        const SizedBox(height: 10),
                        Wrap(
                          spacing: 8,
                          runSpacing: 8,
                          children: candidate.interests.map((i) {
                            return SkillChip(
                              label: i,
                              customColor: AppColors.secondary,
                              isSelected: true,
                            );
                          }).toList(),
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 16),
              ],

              // Portfolio & Certificate Section
              if (candidate.portfolioItems.isNotEmpty ||
                  candidate.portfolioLinks.isNotEmpty) ...[
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Expanded(
                              child: Row(
                                children: [
                                  Container(
                                    padding: const EdgeInsets.all(6),
                                    decoration: const BoxDecoration(
                                      color: AppColors.primaryPale,
                                      shape: BoxShape.circle,
                                    ),
                                    child: const Icon(
                                      Icons.card_membership_rounded,
                                      size: 16,
                                      color: AppColors.primary,
                                    ),
                                  ),
                                  const SizedBox(width: 8),
                                  const Flexible(
                                    child: Text(
                                      'Portofolio & Sertifikat',
                                      style: AppTypography.headingMedium,
                                      overflow: TextOverflow.ellipsis,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            if (candidate.portfolioItems.isNotEmpty) ...[
                              const SizedBox(width: 8),
                              Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 8,
                                  vertical: 2,
                                ),
                                decoration: BoxDecoration(
                                  color: AppColors.primaryPale,
                                  borderRadius: BorderRadius.circular(999),
                                ),
                                child: Text(
                                  '${candidate.portfolioItems.length} Sertifikat',
                                  style: const TextStyle(
                                    fontSize: 11,
                                    fontWeight: FontWeight.bold,
                                    color: AppColors.primary,
                                  ),
                                ),
                              ),
                            ],
                          ],
                        ),
                        const SizedBox(height: 12),
                        ...candidate.portfolioItems.map(
                          (item) => PortfolioCard(item: item),
                        ),
                        ...candidate.portfolioLinks
                            .where(
                              (l) => !candidate.portfolioItems.any(
                                (i) => i.link == l,
                              ),
                            )
                            .map(
                              (link) => Padding(
                                padding: const EdgeInsets.only(bottom: 6),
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
                                          fontSize: 13,
                                          color: AppColors.primary,
                                          decoration: TextDecoration.underline,
                                        ),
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
                ),
                const SizedBox(height: 20),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
