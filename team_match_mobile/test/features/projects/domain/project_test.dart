import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/features/projects/domain/models/project.dart';

void main() {
  group('Project Model Tests', () {
    final now = DateTime.now();

    test('instantiates with default likesCount = 0', () {
      final project = Project(
        id: 'p-1',
        ownerId: 's-1',
        title: 'Project Alpha',
        description: 'Test description',
        category: 'Mobile App',
        requiredSkills: ['Flutter'],
        targetPrograms: ['Teknik Informatika'],
        targetCohorts: [2022],
        memberSlots: 3,
        createdAt: now,
        updatedAt: now,
      );

      expect(project.likesCount, 0);
    });

    test('copyWith updates likesCount correctly', () {
      final project = Project(
        id: 'p-1',
        ownerId: 's-1',
        title: 'Project Alpha',
        description: 'Test description',
        category: 'Mobile App',
        requiredSkills: ['Flutter'],
        targetPrograms: ['Teknik Informatika'],
        targetCohorts: [2022],
        memberSlots: 3,
        likesCount: 2,
        createdAt: now,
        updatedAt: now,
      );

      final updated = project.copyWith(likesCount: 5);
      expect(updated.likesCount, 5);
      expect(updated.title, 'Project Alpha');
    });

    test('toJson and fromJson preserves likesCount', () {
      final project = Project(
        id: 'p-1',
        ownerId: 's-1',
        title: 'Project Alpha',
        description: 'Test description',
        category: 'Mobile App',
        requiredSkills: ['Flutter'],
        targetPrograms: ['Teknik Informatika'],
        targetCohorts: [2022],
        memberSlots: 3,
        likesCount: 12,
        createdAt: now,
        updatedAt: now,
      );

      final json = project.toJson();
      expect(json['likes_count'], 12);

      final reconstructed = Project.fromJson(json);
      expect(reconstructed.likesCount, 12);
    });

    test('skillSlots preserves and serializes correctly', () {
      final project = Project(
        id: 'p-1',
        ownerId: 's-1',
        title: 'Project Alpha',
        description: 'Test description',
        category: 'Mobile App',
        requiredSkills: ['Backend', 'UIUX'],
        skillSlots: {'Backend': 2, 'UIUX': 2},
        targetPrograms: ['TRPL'],
        targetCohorts: [2022],
        memberSlots: 4,
        createdAt: now,
        updatedAt: now,
      );

      expect(project.skillSlots, {'Backend': 2, 'UIUX': 2});

      final json = project.toJson();
      expect(json['skill_slots'], {'Backend': 2, 'UIUX': 2});

      final reconstructed = Project.fromJson(json);
      expect(reconstructed.skillSlots, {'Backend': 2, 'UIUX': 2});

      final updated = project.copyWith(skillSlots: {'Backend': 3, 'UIUX': 1});
      expect(updated.skillSlots, {'Backend': 3, 'UIUX': 1});
    });
  });
}
