import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:team_match_mobile/app/presentation/main_shell.dart';
import 'package:team_match_mobile/features/auth/data/repositories/mock_auth_repository.dart';
import 'package:team_match_mobile/features/auth/presentation/providers/auth_provider.dart';
import 'package:team_match_mobile/features/chat/data/repositories/mock_chat_repository.dart';
import 'package:team_match_mobile/features/chat/presentation/providers/chat_provider.dart';
import 'package:team_match_mobile/features/competitions/data/repositories/mock_competition_repository.dart';
import 'package:team_match_mobile/features/competitions/presentation/providers/competition_provider.dart';
import 'package:team_match_mobile/features/notifications/presentation/providers/notification_provider.dart';
import 'package:team_match_mobile/features/profile/data/repositories/mock_profile_repository.dart';
import 'package:team_match_mobile/features/profile/presentation/providers/profile_provider.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_invitation_repository.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_join_request_repository.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_project_repository.dart';
import 'package:team_match_mobile/features/projects/presentation/providers/invitation_provider.dart';
import 'package:team_match_mobile/features/projects/presentation/providers/project_provider.dart';
import 'package:team_match_mobile/features/projects/presentation/widgets/project_card.dart';
import 'package:team_match_mobile/features/recommendations/data/repositories/mock_recommendation_repository.dart';
import 'package:team_match_mobile/features/recommendations/presentation/providers/recommendation_provider.dart';

void main() {
  testWidgets(
    'Home tab Rekomendasi Proyek cards hide share button while keeping bookmark',
    (WidgetTester tester) async {
      await tester.binding.setSurfaceSize(const Size(400, 900));
      addTearDown(() => tester.binding.setSurfaceSize(null));

      final authRepository = MockAuthRepository();
      final profileRepository = MockProfileRepository();
      final authProvider = AuthProvider(
        authRepository: authRepository,
        profileRepository: profileRepository,
      );
      await tester.runAsync(
        () => authProvider.login('ahmad.fauzan@student.ac.id', 'password123'),
      );

      final projectRepository = MockProjectRepository();
      final joinRequestRepository = MockJoinRequestRepository();
      final invitationRepository = MockInvitationRepository();
      final chatRepository = MockChatRepository();
      final recommendationRepository = MockRecommendationRepository();
      final competitionRepository = MockCompetitionRepository();

      await tester.pumpWidget(
        MultiProvider(
          providers: [
            ChangeNotifierProvider<AuthProvider>.value(value: authProvider),
            ChangeNotifierProvider<ProfileProvider>(
              create: (_) =>
                  ProfileProvider(profileRepository: profileRepository),
            ),
            ChangeNotifierProvider<ProjectProvider>(
              create: (_) => ProjectProvider(
                projectRepository: projectRepository,
                joinRequestRepository: joinRequestRepository,
              ),
            ),
            ChangeNotifierProvider<InvitationProvider>(
              create: (_) => InvitationProvider(
                repository: invitationRepository,
              ),
            ),
            ChangeNotifierProvider<ChatProvider>(
              create: (_) => ChatProvider(chatRepository: chatRepository),
            ),
            ChangeNotifierProvider<RecommendationProvider>(
              create: (_) => RecommendationProvider(
                recommendationRepository: recommendationRepository,
              ),
            ),
            ChangeNotifierProvider<CompetitionProvider>(
              create: (_) => CompetitionProvider(
                competitionRepository: competitionRepository,
              ),
            ),
            ChangeNotifierProvider<NotificationProvider>(
              create: (_) => NotificationProvider(),
            ),
          ],
          child: const MaterialApp(home: MainShell(initialIndex: 0)),
        ),
      );

      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      await tester.pump(const Duration(milliseconds: 500));

      expect(find.text('Rekomendasi Proyek'), findsOneWidget);
      expect(find.byType(ProjectCard), findsWidgets);
      expect(find.byTooltip('Bagikan Lowongan Proyek'), findsNothing);
      expect(find.byIcon(Icons.share_outlined), findsNothing);
      expect(find.byIcon(Icons.bookmark_border_rounded), findsWidgets);

      // Dispose MainShell so periodic realtime polling timer is cancelled cleanly
      await tester.pumpWidget(const SizedBox.shrink());
      await tester.pump();
    },
  );
}
