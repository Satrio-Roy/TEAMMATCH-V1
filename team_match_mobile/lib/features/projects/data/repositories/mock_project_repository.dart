import 'dart:async';
import '../../../../core/data/mock_seed_data.dart';
import '../../../../core/errors/failures.dart';
import '../../domain/models/project.dart';
import '../../domain/repositories/project_repository.dart';

class MockProjectRepository implements ProjectRepository {
  final List<Project> _projects;

  MockProjectRepository({List<Project>? initialProjects})
    : _projects = initialProjects ?? List.from(MockSeedData.seedProjects);

  List<Project> get currentProjects => List.unmodifiable(_projects);

  @override
  Future<List<Project>> getProjects({
    String? query,
    String? category,
    String? studyProgram,
    int? cohort,
    ProjectStatus? status,
  }) async {
    await Future.delayed(const Duration(milliseconds: 200));

    return _projects.where((p) {
      if (query != null && query.trim().isNotEmpty) {
        final q = query.toLowerCase().trim();
        final matchTitle = p.title.toLowerCase().contains(q);
        final matchDesc = p.description.toLowerCase().contains(q);
        final matchSkill = p.requiredSkills.any(
          (s) => s.toLowerCase().contains(q),
        );
        if (!matchTitle && !matchDesc && !matchSkill) return false;
      }

      if (category != null && category.isNotEmpty && category != 'Semua') {
        if (p.category.toLowerCase() != category.toLowerCase()) return false;
      }

      if (studyProgram != null &&
          studyProgram.isNotEmpty &&
          studyProgram != 'Semua') {
        if (!p.targetPrograms.any(
          (prog) => prog.toLowerCase() == studyProgram.toLowerCase(),
        )) {
          return false;
        }
      }

      if (cohort != null && cohort > 0) {
        if (!p.targetCohorts.contains(cohort)) return false;
      }

      if (status != null) {
        if (p.status != status) return false;
      }

      return true;
    }).toList()..sort((a, b) => b.createdAt.compareTo(a.createdAt));
  }

  @override
  Future<Project?> getProjectById(String id, {String? userId}) async {
    await Future.delayed(const Duration(milliseconds: 150));
    try {
      return _projects.firstWhere((p) => p.id == id);
    } catch (_) {
      return null;
    }
  }

  @override
  Future<List<Project>> getProjectsByOwnerId(String ownerId) async {
    await Future.delayed(const Duration(milliseconds: 200));
    return _projects.where((p) => p.ownerId == ownerId).toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
  }

  @override
  Future<Project> createProject(Project project) async {
    await Future.delayed(const Duration(milliseconds: 300));
    _projects.insert(0, project);
    return project;
  }

  @override
  Future<Project> updateProject(Project project) async {
    await Future.delayed(const Duration(milliseconds: 300));
    final index = _projects.indexWhere((p) => p.id == project.id);
    if (index == -1) {
      throw const NotFoundException('Proyek tidak ditemukan');
    }

    final updated = project.copyWith(updatedAt: DateTime.now());
    _projects[index] = updated;
    return updated;
  }

  @override
  Future<Project> closeProject(String id) async {
    await Future.delayed(const Duration(milliseconds: 250));
    final index = _projects.indexWhere((p) => p.id == id);
    if (index == -1) {
      throw const NotFoundException('Proyek tidak ditemukan');
    }

    final updated = _projects[index].copyWith(
      status: ProjectStatus.closed,
      updatedAt: DateTime.now(),
    );
    _projects[index] = updated;
    return updated;
  }

  @override
  Future<void> deleteProject(String id) async {
    await Future.delayed(const Duration(milliseconds: 250));
    _projects.removeWhere((p) => p.id == id);
  }

  // Like & Bookmark storage (studentId -> Set<projectId>)
  final Map<String, Set<String>> _likedProjects = {};
  final Map<String, Set<String>> _bookmarkedProjects = {};

  @override
  Future<List<Project>> getAllProjects() async {
    return List.unmodifiable(_projects);
  }

  @override
  Future<bool> toggleLikeProject({
    required String projectId,
    required String studentId,
  }) async {
    final index = _projects.indexWhere((p) => p.id == projectId);
    if (index == -1) {
      throw const NotFoundException('Proyek tidak ditemukan');
    }

    final userLikes = _likedProjects.putIfAbsent(studentId, () => <String>{});
    final isAlreadyLiked = userLikes.contains(projectId);

    final currentProject = _projects[index];
    int newCount;

    if (isAlreadyLiked) {
      userLikes.remove(projectId);
      newCount = (currentProject.likesCount > 0)
          ? currentProject.likesCount - 1
          : 0;
    } else {
      userLikes.add(projectId);
      newCount = currentProject.likesCount + 1;
    }

    _projects[index] = currentProject.copyWith(likesCount: newCount);
    return !isAlreadyLiked;
  }

  @override
  Future<bool> toggleBookmarkProject({
    required String projectId,
    required String studentId,
  }) async {
    final exists = _projects.any((p) => p.id == projectId);
    if (!exists) {
      throw const NotFoundException('Proyek tidak ditemukan');
    }

    final userBookmarks = _bookmarkedProjects.putIfAbsent(
      studentId,
      () => <String>{},
    );
    final isAlreadyBookmarked = userBookmarks.contains(projectId);

    if (isAlreadyBookmarked) {
      userBookmarks.remove(projectId);
    } else {
      userBookmarks.add(projectId);
    }

    return !isAlreadyBookmarked;
  }

  @override
  Future<List<Project>> getSavedProjects({required String studentId}) async {
    final userBookmarks = _bookmarkedProjects[studentId] ?? {};
    return _projects.where((p) => userBookmarks.contains(p.id)).toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
  }

  @override
  Future<bool> isProjectLiked({
    required String projectId,
    required String studentId,
  }) async {
    return _likedProjects[studentId]?.contains(projectId) ?? false;
  }

  @override
  Future<bool> isProjectBookmarked({
    required String projectId,
    required String studentId,
  }) async {
    return _bookmarkedProjects[studentId]?.contains(projectId) ?? false;
  }

  @override
  Future<Set<String>> getLikedProjectIds({required String studentId}) async {
    return Set.unmodifiable(_likedProjects[studentId] ?? <String>{});
  }

  @override
  Future<Set<String>> getBookmarkedProjectIds({
    required String studentId,
  }) async {
    return Set.unmodifiable(_bookmarkedProjects[studentId] ?? <String>{});
  }
}
