import '../models/project.dart';

abstract class ProjectRepository {
  Future<List<Project>> getProjects({
    String? query,
    String? category,
    String? studyProgram,
    int? cohort,
    ProjectStatus? status,
  });

  Future<Project?> getProjectById(String id, {String? userId});
  Future<List<Project>> getAllProjects();
  Future<List<Project>> getProjectsByOwnerId(String ownerId);
  Future<Project> createProject(Project project);
  Future<Project> updateProject(Project project);
  Future<Project> closeProject(String id);
  Future<void> deleteProject(String id);

  // Like & Bookmark features
  Future<bool> toggleLikeProject({
    required String projectId,
    required String studentId,
  });
  Future<bool> toggleBookmarkProject({
    required String projectId,
    required String studentId,
  });
  Future<List<Project>> getSavedProjects({required String studentId});
  Future<bool> isProjectLiked({
    required String projectId,
    required String studentId,
  });
  Future<bool> isProjectBookmarked({
    required String projectId,
    required String studentId,
  });
  Future<Set<String>> getLikedProjectIds({required String studentId});
  Future<Set<String>> getBookmarkedProjectIds({required String studentId});
}
