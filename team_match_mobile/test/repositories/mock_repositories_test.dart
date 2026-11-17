import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/core/errors/failures.dart';
import 'package:team_match_mobile/features/auth/data/repositories/mock_auth_repository.dart';
import 'package:team_match_mobile/features/chat/data/repositories/mock_chat_repository.dart';
import 'package:team_match_mobile/features/profile/data/repositories/mock_profile_repository.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_join_request_repository.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_project_repository.dart';
import 'package:team_match_mobile/features/projects/domain/models/join_request.dart';
import 'package:team_match_mobile/features/projects/domain/models/project.dart';

void main() {
  group('MockAuthRepository Tests', () {
    late MockAuthRepository authRepo;

    setUp(() {
      authRepo = MockAuthRepository();
    });

    test('Default user is Ahmad Fauzan', () async {
      final user = await authRepo.getCurrentUser();
      expect(user, isNotNull);
      expect(user!.email, 'ahmad.fauzan@student.ac.id');
    });

    test('Login success with existing user', () async {
      final user = await authRepo.login(
        'siti.nurhaliza@student.ac.id',
        'password123',
      );
      expect(user.studentProfileId, 'student-2');
    });

    test('Login empty email throws ValidationException', () async {
      expect(
        () => authRepo.login('', '123'),
        throwsA(isA<ValidationException>()),
      );
    });

    test('Switch demo user works', () async {
      final switched = await authRepo.switchDemoUser('user-3');
      expect(switched.id, 'user-3');
      expect(switched.email, 'budi.santoso@student.ac.id');
    });

    test('Logout clears current user', () async {
      await authRepo.logout();
      final current = await authRepo.getCurrentUser();
      expect(current, isNull);
    });
  });

  group('MockProfileRepository Tests', () {
    late MockProfileRepository profileRepo;

    setUp(() {
      profileRepo = MockProfileRepository();
    });

    test('Get profile by ID returns student-1', () async {
      final profile = await profileRepo.getProfileById('student-1');
      expect(profile, isNotNull);
      expect(profile!.fullName, 'Ahmad Fauzan');
      expect(profile.skills.contains('Flutter'), isTrue);
    });

    test('Update profile modifies bio and timestamp', () async {
      final existing = await profileRepo.getProfileById('student-1');
      final updated = await profileRepo.updateProfile(
        existing!.copyWith(bio: 'Bio terupdate untuk PJBL'),
      );
      expect(updated.bio, 'Bio terupdate untuk PJBL');
    });
  });

  group('MockProjectRepository Tests', () {
    late MockProjectRepository projectRepo;

    setUp(() {
      projectRepo = MockProjectRepository();
    });

    test('Get projects returns seed projects', () async {
      final projects = await projectRepo.getProjects();
      expect(projects.isNotEmpty, isTrue);
    });

    test('Filter by search query works for title or skill', () async {
      final results = await projectRepo.getProjects(query: 'sampah');
      expect(results.length, 1);
      expect(results.first.title.contains('Sampah'), isTrue);
    });

    test('CRUD project operations', () async {
      final newProj = Project(
        id: 'proj-new',
        ownerId: 'student-1',
        title: 'Proyek Baru',
        description: 'Deskripsi Proyek Baru',
        category: 'Mobile',
        requiredSkills: ['Dart', 'Flutter'],
        targetPrograms: ['Teknik Informatika'],
        targetCohorts: [2022],
        memberSlots: 2,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      );

      // Create
      await projectRepo.createProject(newProj);
      final created = await projectRepo.getProjectById('proj-new');
      expect(created, isNotNull);

      // Update
      final updated = await projectRepo.updateProject(
        created!.copyWith(title: 'Proyek Baru Diedit'),
      );
      expect(updated.title, 'Proyek Baru Diedit');

      // Close
      final closed = await projectRepo.closeProject('proj-new');
      expect(closed.status, ProjectStatus.closed);

      // Delete
      await projectRepo.deleteProject('proj-new');
      final deleted = await projectRepo.getProjectById('proj-new');
      expect(deleted, isNull);
    });
  });

  group('MockJoinRequestRepository Tests', () {
    late MockJoinRequestRepository reqRepo;

    setUp(() {
      reqRepo = MockJoinRequestRepository();
    });

    test('Get join requests by student', () async {
      final reqs = await reqRepo.getJoinRequestsByStudentId('student-3');
      expect(reqs.isNotEmpty, isTrue);
    });

    test('Create duplicate join request throws ValidationException', () async {
      final dup = JoinRequest(
        id: 'req-dup',
        projectId: 'proj-1',
        studentId: 'student-3',
        message: 'Duplikat pesan',
        createdAt: DateTime.now(),
      );

      expect(
        () => reqRepo.createJoinRequest(dup),
        throwsA(isA<ValidationException>()),
      );
    });

    test('Cancel pending join request', () async {
      final cancelled = await reqRepo.cancelJoinRequest('req-1');
      expect(cancelled.status, JoinRequestStatus.cancelled);
    });
  });

  group('MockChatRepository Tests', () {
    late MockChatRepository chatRepo;

    setUp(() {
      chatRepo = MockChatRepository();
    });

    test('Get conversations for student-1', () async {
      final convs = await chatRepo.getConversations('student-1');
      expect(convs.length, 3);
      expect(convs.any((c) => c.isGroup), isTrue);
    });

    test('Send message updates conversation lastMessage', () async {
      final msg = await chatRepo.sendMessage(
        conversationId: 'conv-1',
        senderId: 'student-1',
        body: 'Tes pesan terkirim',
      );
      expect(msg.body, 'Tes pesan terkirim');

      final msgs = await chatRepo.getMessages('conv-1');
      expect(msgs.last.body, 'Tes pesan terkirim');
    });
  });
}
