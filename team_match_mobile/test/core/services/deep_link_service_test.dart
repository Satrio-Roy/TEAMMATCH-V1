import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:team_match_mobile/app/presentation/main_shell.dart';
import 'package:team_match_mobile/app/router.dart';
import 'package:team_match_mobile/core/services/deep_link_service.dart';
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
import 'package:team_match_mobile/features/projects/domain/models/project.dart';
import 'package:team_match_mobile/features/projects/presentation/providers/invitation_provider.dart';
import 'package:team_match_mobile/features/projects/presentation/providers/project_provider.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/project_detail_screen.dart';
import 'package:team_match_mobile/features/projects/presentation/widgets/project_share_sheet.dart';
import 'package:team_match_mobile/features/recommendations/data/repositories/mock_recommendation_repository.dart';
import 'package:team_match_mobile/features/recommendations/presentation/providers/recommendation_provider.dart';

void main() {
  setUp(() {
    DeepLinkService.resetForTest();
  });

  group('DeepLinkService URL & text parsing', () {
    test('extracts project ID from teammatch:// custom scheme and /app/proyek HTTPS links', () {
      expect(
        DeepLinkService.extractProjectId('teammatch://proyek/42'),
        equals('42'),
      );
      expect(
        DeepLinkService.extractProjectId(
          'https://teamfinder.web.id/app/proyek/proj-1',
        ),
        equals('proj-1'),
      );
      expect(
        DeepLinkService.extractProjectId(
          'http://10.0.2.2:8000/app/proyek/99',
        ),
        equals('99'),
      );
      expect(
        DeepLinkService.extractProjectId('https://teamfinder.web.id/login'),
        isNull,
      );
    });

    test('extracts project ID from full mobile share message text', () {
      final project = Project(
        id: 'proj-77',
        title: 'Aplikasi Monitoring Hidroponik',
        description: 'Kolaborasi IoT kampus',
        ownerId: 'student-1',
        category: 'IoT & Lingkungan',
        memberSlots: 4,
        requiredSkills: const ['Flutter', 'IoT'],
        targetPrograms: const ['TRPL'],
        targetCohorts: const [2023],
        likesCount: 0,
        createdAt: DateTime(2026, 12, 1),
        updatedAt: DateTime(2026, 12, 1),
      );

      final message = ProjectShareHelper.buildShareMessage(project);
      expect(message, contains('/app/proyek/proj-77'));
      expect(
        DeepLinkService.extractProjectIdFromText(message),
        equals('proj-77'),
      );
    });
  });

  testWidgets(
    'Incoming mobile deep link opens ProjectDetailScreen directly inside MainShell',
    (WidgetTester tester) async {
      await tester.binding.setSurfaceSize(const Size(480, 900));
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
      final projectProvider = ProjectProvider(
        projectRepository: projectRepository,
        joinRequestRepository: joinRequestRepository,
      );
      await tester.runAsync(() => projectProvider.fetchProjects());
      final targetProject = projectProvider.projects.first;

      // Simulasikan tautan share mobile diklik sebelum MainShell selesai tampil (cold start)
      DeepLinkService.handleIncomingLinkForTest(
        'https://teamfinder.web.id/app/proyek/${targetProject.id}',
      );

      await tester.pumpWidget(
        MultiProvider(
          providers: [
            ChangeNotifierProvider<AuthProvider>.value(value: authProvider),
            ChangeNotifierProvider<ProfileProvider>(
              create: (_) =>
                  ProfileProvider(profileRepository: profileRepository),
            ),
            ChangeNotifierProvider<ProjectProvider>.value(
              value: projectProvider,
            ),
            ChangeNotifierProvider<InvitationProvider>(
              create: (_) =>
                  InvitationProvider(repository: MockInvitationRepository()),
            ),
            ChangeNotifierProvider<ChatProvider>(
              create: (_) => ChatProvider(chatRepository: MockChatRepository()),
            ),
            ChangeNotifierProvider<RecommendationProvider>(
              create: (_) => RecommendationProvider(
                recommendationRepository: MockRecommendationRepository(),
              ),
            ),
            ChangeNotifierProvider<CompetitionProvider>(
              create: (_) => CompetitionProvider(
                competitionRepository: MockCompetitionRepository(),
              ),
            ),
            ChangeNotifierProvider<NotificationProvider>(
              create: (_) => NotificationProvider(),
            ),
          ],
          child: MaterialApp(
            home: const MainShell(initialIndex: 0),
            onGenerateRoute: (settings) {
              if (settings.name == AppRoutes.projectDetail) {
                final proj = settings.arguments as Project;
                return MaterialPageRoute(
                  builder: (_) => ProjectDetailScreen(project: proj),
                );
              }
              return null;
            },
          ),
        ),
      );

      await tester.pump();
      await tester.pump(const Duration(milliseconds: 600));

      expect(find.byType(ProjectDetailScreen), findsOneWidget);
      expect(find.text(targetProject.title), findsWidgets);

      // Kembali ke MainShell lalu uji warm-start deep link skema teammatch://
      await tester.pageBack();
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.byType(ProjectDetailScreen), findsNothing);

      final secondProject = projectProvider.projects.last;
      DeepLinkService.handleIncomingLinkForTest(
        'teammatch://proyek/${secondProject.id}',
      );
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 600));

      expect(find.byType(ProjectDetailScreen), findsOneWidget);
      expect(find.text(secondProject.title), findsWidgets);

      await tester.pumpWidget(const SizedBox.shrink());
      await tester.pump();
    },
  );
}
