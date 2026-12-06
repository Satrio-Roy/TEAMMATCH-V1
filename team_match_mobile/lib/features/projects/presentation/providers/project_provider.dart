import 'package:flutter/foundation.dart';
import '../../../../core/errors/failures.dart';
import '../../domain/models/join_request.dart';
import '../../domain/models/project.dart';
import '../../domain/repositories/join_request_repository.dart';
import '../../domain/repositories/project_repository.dart';

class ProjectProvider extends ChangeNotifier {
  final ProjectRepository _projectRepository;
  final JoinRequestRepository _joinRequestRepository;

  List<Project> _projects = [];
  List<Project> _myProjects = [];
  List<Project> _joinedProjects = [];
  List<JoinRequest> _myJoinRequests = [];
  List<JoinRequest> _incomingJoinRequests = [];
  Set<String> _likedProjectIds = {};
  Set<String> _bookmarkedProjectIds = {};
  List<Project> _savedProjects = [];
  String? _currentStudentId;
  bool _isLoading = false;
  String? _errorMessage;

  // Filter States
  String _searchQuery = '';
  String _selectedCategory = 'Semua';
  String _selectedStudyProgram = 'Semua';
  int? _selectedCohort;
  ProjectStatus? _selectedStatus;

  ProjectProvider({
    required ProjectRepository projectRepository,
    required JoinRequestRepository joinRequestRepository,
  }) : _projectRepository = projectRepository,
       _joinRequestRepository = joinRequestRepository {
    fetchProjects();
  }

  List<Project> get projects => _projects;

  /// Daftar proyek untuk halaman Jelajah (Explore): menyembunyikan proyek
  /// yang dibuat oleh pengguna yang sedang login karena sudah tampil di Proyek Saya.
  List<Project> discoveryProjectsFor(String? currentUserId) {
    final uid = currentUserId?.trim();
    if (uid == null || uid.isEmpty) {
      return _projects;
    }
    return _projects.where((p) => p.ownerId.trim() != uid).toList();
  }
  List<Project> get myProjects => _myProjects;
  List<Project> get joinedProjects => _joinedProjects;
  List<JoinRequest> get myJoinRequests => _myJoinRequests;
  List<JoinRequest> get incomingJoinRequests => _incomingJoinRequests;
  Set<String> get likedProjectIds => _likedProjectIds;
  Set<String> get bookmarkedProjectIds => _bookmarkedProjectIds;
  List<Project> get savedProjects => _savedProjects;
  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;

  bool isProjectLiked(String projectId) => _likedProjectIds.contains(projectId);
  bool isProjectBookmarked(String projectId) =>
      _bookmarkedProjectIds.contains(projectId);

  String get searchQuery => _searchQuery;
  String get selectedCategory => _selectedCategory;
  String get selectedStudyProgram => _selectedStudyProgram;
  int? get selectedCohort => _selectedCohort;
  ProjectStatus? get selectedStatus => _selectedStatus;

  void setSearchQuery(String query) {
    _searchQuery = query;
    fetchProjects();
  }

  void setCategory(String category) {
    _selectedCategory = category;
    fetchProjects();
  }

  void setStudyProgram(String program) {
    _selectedStudyProgram = program;
    fetchProjects();
  }

  void setCohort(int? cohort) {
    _selectedCohort = cohort;
    fetchProjects();
  }

  void setStatus(ProjectStatus? status) {
    _selectedStatus = status;
    fetchProjects();
  }

  void resetFilters() {
    _searchQuery = '';
    _selectedCategory = 'Semua';
    _selectedStudyProgram = 'Semua';
    _selectedCohort = null;
    _selectedStatus = null;
    fetchProjects();
  }

  Future<void> fetchProjects() async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      _projects = await _projectRepository.getProjects(
        query: _searchQuery,
        category: _selectedCategory,
        studyProgram: _selectedStudyProgram,
        cohort: _selectedCohort,
        status: _selectedStatus,
      );
      if (_currentStudentId != null) {
        _savedProjects = await _projectRepository.getSavedProjects(
          studentId: _currentStudentId!,
        );
      }
    } catch (e) {
      _errorMessage = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<Project?> fetchProjectDetail(
    String projectId, {
    String? userId,
  }) async {
    try {
      final detailed = await _projectRepository.getProjectById(
        projectId,
        userId: userId,
      );
      if (detailed != null) {
        final idx = _projects.indexWhere((p) => p.id == projectId);
        if (idx != -1) {
          _projects[idx] = detailed;
          notifyListeners();
        }
      }
      return detailed;
    } catch (_) {
      return null;
    }
  }

  Future<void> loadUserInteractions(String studentId) async {
    _currentStudentId = studentId;
    try {
      final liked = await _projectRepository.getLikedProjectIds(
        studentId: studentId,
      );
      final bookmarked = await _projectRepository.getBookmarkedProjectIds(
        studentId: studentId,
      );
      final saved = await _projectRepository.getSavedProjects(
        studentId: studentId,
      );
      _likedProjectIds = liked.toSet();
      _bookmarkedProjectIds = bookmarked.toSet();
      _savedProjects = saved;
      notifyListeners();
    } catch (e) {
      _errorMessage = e.toString();
      notifyListeners();
    }
  }

  Future<void> fetchSavedProjects(String studentId) async {
    _currentStudentId = studentId;
    try {
      _savedProjects = await _projectRepository.getSavedProjects(
        studentId: studentId,
      );
      final bookmarked = await _projectRepository.getBookmarkedProjectIds(
        studentId: studentId,
      );
      _bookmarkedProjectIds = bookmarked.toSet();
      notifyListeners();
    } catch (e) {
      _errorMessage = e.toString();
      notifyListeners();
    }
  }

  Future<bool> toggleLike(String projectId, String studentId) async {
    try {
      final isLiked = await _projectRepository.toggleLikeProject(
        projectId: projectId,
        studentId: studentId,
      );
      if (isLiked) {
        _likedProjectIds.add(projectId);
      } else {
        _likedProjectIds.remove(projectId);
      }

      void updateProjectLikes(List<Project> list) {
        final idx = list.indexWhere((p) => p.id == projectId);
        if (idx != -1) {
          final current = list[idx];
          final updatedLikes = isLiked
              ? current.likesCount + 1
              : (current.likesCount > 0 ? current.likesCount - 1 : 0);
          list[idx] = current.copyWith(likesCount: updatedLikes);
        }
      }

      updateProjectLikes(_projects);
      updateProjectLikes(_myProjects);
      updateProjectLikes(_savedProjects);

      notifyListeners();
      return isLiked;
    } catch (e) {
      _errorMessage = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> toggleBookmark(String projectId, String studentId) async {
    try {
      final isBookmarked = await _projectRepository.toggleBookmarkProject(
        projectId: projectId,
        studentId: studentId,
      );
      if (isBookmarked) {
        _bookmarkedProjectIds.add(projectId);
      } else {
        _bookmarkedProjectIds.remove(projectId);
      }
      _savedProjects = await _projectRepository.getSavedProjects(
        studentId: studentId,
      );
      notifyListeners();
      return isBookmarked;
    } catch (e) {
      _errorMessage = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<void> fetchUserProjects(String studentId) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();
    try {
      _myProjects = await _projectRepository.getProjectsByOwnerId(studentId);
      final allProjects = await _projectRepository.getAllProjects();
      _joinedProjects = allProjects.where((p) {
        return p.ownerId != studentId &&
            p.members.any((m) => m.studentId == studentId);
      }).toList();
    } catch (e) {
      _errorMessage = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<bool> leaveProject({
    required String projectId,
    required String studentId,
  }) async {
    try {
      final project = _projects.firstWhere(
        (p) => p.id == projectId,
        orElse: () => _joinedProjects.firstWhere((p) => p.id == projectId),
      );
      final updatedMembers = project.members
          .where((m) => m.studentId != studentId)
          .toList();
      final updated = project.copyWith(
        members: updatedMembers,
        filledSlots: (project.filledSlots - 1).clamp(0, project.memberSlots),
      );
      await _projectRepository.updateProject(updated);
      await fetchProjects();
      await fetchUserProjects(studentId);
      return true;
    } catch (e) {
      _errorMessage = 'Gagal keluar dari proyek: $e';
      notifyListeners();
      return false;
    }
  }

  Future<void> fetchUserJoinRequests(String studentId) async {
    _isLoading = true;
    notifyListeners();
    try {
      _myJoinRequests = await _joinRequestRepository.getJoinRequestsByStudentId(
        studentId,
      );
    } catch (e) {
      _errorMessage = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> fetchIncomingJoinRequests(String studentId) async {
    _isLoading = true;
    notifyListeners();
    try {
      final ownedProjects = await _projectRepository.getProjectsByOwnerId(
        studentId,
      );
      final List<JoinRequest> allIncoming = [];
      for (final p in ownedProjects) {
        final reqs = await _joinRequestRepository.getJoinRequestsByProjectId(
          p.id,
        );
        allIncoming.addAll(reqs);
      }
      allIncoming.sort((a, b) => b.createdAt.compareTo(a.createdAt));
      _incomingJoinRequests = allIncoming;
    } catch (e) {
      _errorMessage = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<bool> createProject(Project project) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      final created = await _projectRepository.createProject(project);
      _myProjects.insert(0, created);
      await fetchProjects();
      return true;
    } catch (e) {
      _errorMessage = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<bool> updateProject(Project project) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      final updated = await _projectRepository.updateProject(project);
      final myIdx = _myProjects.indexWhere((p) => p.id == updated.id);
      if (myIdx != -1) {
        _myProjects[myIdx] = updated;
      }
      await fetchProjects();
      return true;
    } catch (e) {
      _errorMessage = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<bool> closeProject(String projectId) async {
    try {
      final closed = await _projectRepository.closeProject(projectId);
      final myIdx = _myProjects.indexWhere((p) => p.id == closed.id);
      if (myIdx != -1) {
        _myProjects[myIdx] = closed;
      }
      await fetchProjects();
      return true;
    } catch (e) {
      _errorMessage = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> deleteProject(String projectId) async {
    try {
      await _projectRepository.deleteProject(projectId);
      _myProjects.removeWhere((p) => p.id == projectId);
      await fetchProjects();
      return true;
    } catch (e) {
      _errorMessage = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> applyToProject({
    required String projectId,
    required String studentId,
    required String message,
    String roleApplied = 'Anggota Tim',
  }) async {
    try {
      final request = JoinRequest(
        id: 'req-${DateTime.now().millisecondsSinceEpoch}',
        projectId: projectId,
        studentId: studentId,
        roleApplied: roleApplied,
        message: message,
        createdAt: DateTime.now(),
      );
      final created = await _joinRequestRepository.createJoinRequest(request);
      _myJoinRequests.insert(0, created);
      notifyListeners();
      return true;
    } on AppException catch (e) {
      _errorMessage = e.message;
      notifyListeners();
      return false;
    } catch (e) {
      _errorMessage = 'Gagal mengajukan permintaan bergabung';
      notifyListeners();
      return false;
    }
  }

  Future<bool> cancelJoinRequest(String requestId) async {
    try {
      final cancelled = await _joinRequestRepository.cancelJoinRequest(
        requestId,
      );
      final idx = _myJoinRequests.indexWhere((r) => r.id == requestId);
      if (idx != -1) {
        _myJoinRequests[idx] = cancelled;
      }
      notifyListeners();
      return true;
    } on AppException catch (e) {
      _errorMessage = e.message;
      notifyListeners();
      return false;
    } catch (e) {
      _errorMessage = 'Gagal membatalkan permintaan';
      notifyListeners();
      return false;
    }
  }

  Future<List<JoinRequest>> getProjectJoinRequests(String projectId) async {
    return _joinRequestRepository.getJoinRequestsByProjectId(projectId);
  }

  Future<void> respondJoinRequest(
    String requestId,
    JoinRequestStatus status, {
    String? responseNote,
  }) async {
    final updated = await _joinRequestRepository.updateJoinRequestStatus(
      requestId,
      status,
      responseNote: responseNote,
    );
    final inIdx = _incomingJoinRequests.indexWhere((r) => r.id == requestId);
    if (inIdx != -1) {
      _incomingJoinRequests[inIdx] = updated;
    }
    final myIdx = _myJoinRequests.indexWhere((r) => r.id == requestId);
    if (myIdx != -1) {
      _myJoinRequests[myIdx] = updated;
    }

    // Jika diterima, tambahkan anggota baru ke proyek dan perbarui filledSlots
    if (status == JoinRequestStatus.accepted) {
      final targetProjectId = updated.projectId;
      final projIndex = _projects.indexWhere((p) => p.id == targetProjectId);
      if (projIndex != -1) {
        final existingProj = _projects[projIndex];
        final newMember = ProjectMember(
          studentId: updated.studentId,
          role: updated.roleApplied,
          joinedAt: DateTime.now(),
        );
        final updatedProj = existingProj.copyWith(
          members: [...existingProj.members, newMember],
          filledSlots: existingProj.filledSlots + 1,
        );
        _projects[projIndex] = updatedProj;
        final myPIdx = _myProjects.indexWhere((p) => p.id == targetProjectId);
        if (myPIdx != -1) {
          _myProjects[myPIdx] = updatedProj;
        }
      }
    }

    notifyListeners();
  }

  Project? findProjectById(String id) {
    try {
      return _projects.firstWhere((p) => p.id == id);
    } catch (_) {
      try {
        return _myProjects.firstWhere((p) => p.id == id);
      } catch (_) {
        return null;
      }
    }
  }
}
