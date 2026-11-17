import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_join_request_repository.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_project_repository.dart';
import 'package:team_match_mobile/features/projects/presentation/providers/project_provider.dart';

void main() {
  late MockProjectRepository projectRepository;
  late MockJoinRequestRepository joinRequestRepository;
  late ProjectProvider provider;

  setUp(() {
    projectRepository = MockProjectRepository();
    joinRequestRepository = MockJoinRequestRepository();
    provider = ProjectProvider(
      projectRepository: projectRepository,
      joinRequestRepository: joinRequestRepository,
    );
  });

  group('ProjectProvider Saved & Liked Projects Tests', () {
    const student1 = 'std-1';
    const student2 = 'std-2';

    test(
      'loadUserInteractions loads liked and bookmarked project IDs',
      () async {
        await provider.fetchProjects();
        final projects = provider.projects;
        expect(projects.isNotEmpty, isTrue);

        final targetId = projects.first.id;

        // Seed repository
        await projectRepository.toggleLikeProject(
          projectId: targetId,
          studentId: student1,
        );
        await projectRepository.toggleBookmarkProject(
          projectId: targetId,
          studentId: student1,
        );

        await provider.loadUserInteractions(student1);

        expect(provider.isProjectLiked(targetId), isTrue);
        expect(provider.isProjectBookmarked(targetId), isTrue);
        expect(provider.savedProjects.any((p) => p.id == targetId), isTrue);

        // Student 2 has no interactions yet
        await provider.loadUserInteractions(student2);
        expect(provider.isProjectLiked(targetId), isFalse);
        expect(provider.isProjectBookmarked(targetId), isFalse);
        expect(provider.savedProjects, isEmpty);
      },
    );

    test(
      'toggleLike updates provider state and likes count reactively',
      () async {
        await provider.fetchProjects();
        final target = provider.projects.first;
        final initialLikes = target.likesCount;

        final liked = await provider.toggleLike(target.id, student1);
        expect(liked, isTrue);
        expect(provider.isProjectLiked(target.id), isTrue);
        expect(
          provider.projects.firstWhere((p) => p.id == target.id).likesCount,
          initialLikes + 1,
        );

        // Toggle unlike
        final unliked = await provider.toggleLike(target.id, student1);
        expect(unliked, isFalse);
        expect(provider.isProjectLiked(target.id), isFalse);
        expect(
          provider.projects.firstWhere((p) => p.id == target.id).likesCount,
          initialLikes,
        );
      },
    );

    test(
      'toggleBookmark updates bookmarkedProjectIds and savedProjects',
      () async {
        await provider.fetchProjects();
        final target = provider.projects.first;

        final bookmarked = await provider.toggleBookmark(target.id, student1);
        expect(bookmarked, isTrue);
        expect(provider.isProjectBookmarked(target.id), isTrue);
        expect(provider.savedProjects.any((p) => p.id == target.id), isTrue);

        // Unbookmark
        final unbookmarked = await provider.toggleBookmark(target.id, student1);
        expect(unbookmarked, isFalse);
        expect(provider.isProjectBookmarked(target.id), isFalse);
        expect(provider.savedProjects.any((p) => p.id == target.id), isFalse);
      },
    );
  });
}
