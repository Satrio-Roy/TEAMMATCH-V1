import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_project_repository.dart';

void main() {
  late MockProjectRepository repository;

  setUp(() {
    repository = MockProjectRepository();
  });

  group('MockProjectRepository Like and Bookmark Tests', () {
    const student1 = 'std-1';
    const student2 = 'std-2';

    test(
      'toggleLikeProject increments and decrements likesCount and tracks status',
      () async {
        final projects = await repository.getAllProjects();
        final p = projects.first;
        final initialLikes = p.likesCount;

        // First like
        final liked = await repository.toggleLikeProject(
          projectId: p.id,
          studentId: student1,
        );
        expect(liked, isTrue);
        expect(
          await repository.isProjectLiked(projectId: p.id, studentId: student1),
          isTrue,
        );

        final afterLike = await repository.getProjectById(p.id);
        expect(afterLike!.likesCount, initialLikes + 1);

        // Unlike
        final unliked = await repository.toggleLikeProject(
          projectId: p.id,
          studentId: student1,
        );
        expect(unliked, isFalse);
        expect(
          await repository.isProjectLiked(projectId: p.id, studentId: student1),
          isFalse,
        );

        final afterUnlike = await repository.getProjectById(p.id);
        expect(afterUnlike!.likesCount, initialLikes);
      },
    );

    test(
      'toggleBookmarkProject saves and removes project from saved list',
      () async {
        final projects = await repository.getAllProjects();
        final p = projects.first;

        // Bookmark
        final bookmarked = await repository.toggleBookmarkProject(
          projectId: p.id,
          studentId: student1,
        );
        expect(bookmarked, isTrue);
        expect(
          await repository.isProjectBookmarked(
            projectId: p.id,
            studentId: student1,
          ),
          isTrue,
        );

        final savedList = await repository.getSavedProjects(
          studentId: student1,
        );
        expect(savedList.any((proj) => proj.id == p.id), isTrue);

        // Unbookmark
        final unbookmarked = await repository.toggleBookmarkProject(
          projectId: p.id,
          studentId: student1,
        );
        expect(unbookmarked, isFalse);
        expect(
          await repository.isProjectBookmarked(
            projectId: p.id,
            studentId: student1,
          ),
          isFalse,
        );

        final savedListAfter = await repository.getSavedProjects(
          studentId: student1,
        );
        expect(savedListAfter.any((proj) => proj.id == p.id), isFalse);
      },
    );

    test('user isolation for likes and bookmarks', () async {
      final projects = await repository.getAllProjects();
      final p = projects.first;

      await repository.toggleBookmarkProject(
        projectId: p.id,
        studentId: student1,
      );
      expect(
        await repository.isProjectBookmarked(
          projectId: p.id,
          studentId: student1,
        ),
        isTrue,
      );
      expect(
        await repository.isProjectBookmarked(
          projectId: p.id,
          studentId: student2,
        ),
        isFalse,
      );

      final student2Saved = await repository.getSavedProjects(
        studentId: student2,
      );
      expect(student2Saved.isEmpty, isTrue);
    });
  });
}
