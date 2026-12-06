import 'dart:convert';
import 'package:flutter/foundation.dart';
import '../../../../core/errors/failures.dart';
import '../../../../core/services/local_notification_service.dart';
import '../../../../core/session/session_vault.dart';
import '../../../profile/domain/models/student_profile.dart';
import '../../../profile/domain/repositories/profile_repository.dart';
import '../../domain/models/user_account.dart';
import '../../domain/repositories/auth_repository.dart';

class AuthProvider extends ChangeNotifier {
  final AuthRepository _authRepository;
  final ProfileRepository _profileRepository;

  UserAccount? _currentUser;
  StudentProfile? _currentProfile;
  bool _isLoading = false;
  String? _errorMessage;

  AuthProvider({
    required AuthRepository authRepository,
    required ProfileRepository profileRepository,
  }) : _authRepository = authRepository,
       _profileRepository = profileRepository {
    initSession();
  }

  UserAccount? get currentUser => _currentUser;
  StudentProfile? get currentProfile => _currentProfile;
  bool get isAuthenticated => _currentUser != null;
  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;

  Future<void> initSession() async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      _currentUser = await _authRepository.getCurrentUser();
      if (_currentUser != null) {
        // Pulihkan profil tersimpan terlebih dahulu agar langsung masuk tanpa keluar akun walau jaringan lambat
        try {
          final cachedProfile = await SessionVault.getProfile();
          if (cachedProfile != null && cachedProfile.isNotEmpty) {
            _currentProfile = StudentProfile.fromJson(
              Map<String, dynamic>.from(jsonDecode(cachedProfile) as Map),
            );
          }
        } catch (_) {}

        try {
          final freshProfile = await _profileRepository.getProfileById(
            _currentUser!.studentProfileId,
          );
          if (freshProfile != null) {
            _currentProfile = freshProfile;
            await SessionVault.saveProfile(jsonEncode(freshProfile.toJson()));
          }
        } catch (_) {}

        _currentProfile ??= _createFallbackProfile(_currentUser!);
      }
    } catch (e) {
      _errorMessage = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  StudentProfile _createFallbackProfile(UserAccount user) {
    return StudentProfile(
      id: user.id,
      fullName: 'Mahasiswa ${user.id}',
      email: user.email,
      studentNumberMock: '-',
      studyProgram: 'Teknik Informatika',
      cohortYear: 2022,
      bio: 'Profil Mahasiswa TeamMatch',
      skills: const ['Kolaborasi'],
      interests: const [],
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
    );
  }

  Future<void> retryLoadProfile() async {
    if (_currentUser == null) return;
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      final profile = await _profileRepository.getProfileById(
        _currentUser!.studentProfileId,
      );
      if (profile != null) {
        _currentProfile = profile;
      } else {
        _currentProfile ??= _createFallbackProfile(_currentUser!);
      }
    } catch (e) {
      _errorMessage = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<bool> login(String email, String password) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      _currentUser = await _authRepository.login(email, password);

      try {
        _currentProfile = await _profileRepository.getProfileById(
          _currentUser!.studentProfileId,
        );
      } catch (_) {
        _currentProfile = null;
      }
      _currentProfile ??= _createFallbackProfile(_currentUser!);
      try {
        await SessionVault.saveProfile(jsonEncode(_currentProfile!.toJson()));
      } catch (_) {}
      _isLoading = false;
      notifyListeners();
      return true;
    } on AppException catch (e) {
      _errorMessage = e.message;
      _isLoading = false;
      notifyListeners();
      return false;
    } catch (e) {
      _errorMessage = 'Gagal melakukan login: ${e.toString()}';
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<bool> register({
    required String email,
    required String password,
    required String fullName,
    required String studentNumber,
    required String studyProgram,
    required int cohortYear,
  }) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      _currentUser = await _authRepository.register(
        email: email,
        password: password,
        fullName: fullName,
        studentNumber: studentNumber,
        studyProgram: studyProgram,
        cohortYear: cohortYear,
      );
      _currentProfile = await _profileRepository.getProfileById(
        _currentUser!.studentProfileId,
      );
      _isLoading = false;
      notifyListeners();
      return true;
    } on AppException catch (e) {
      _errorMessage = e.message;
      _isLoading = false;
      notifyListeners();
      return false;
    } catch (e) {
      _errorMessage = 'Gagal melakukan pendaftaran demonstrasi';
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<void> switchDemoUser(String userId) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      _currentUser = await _authRepository.switchDemoUser(userId);
      _currentProfile = await _profileRepository.getProfileById(
        _currentUser!.studentProfileId,
      );
    } catch (e) {
      _errorMessage = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> logout() async {
    await LocalNotificationService.stopBackgroundSync();
    await _authRepository.logout();
    _currentUser = null;
    _currentProfile = null;
    notifyListeners();
  }

  Future<StudentProfile?> refreshCurrentProfile() async {
    if (_currentUser == null) return _currentProfile;
    try {
      final freshProfile = await _profileRepository.getProfileById(
        _currentUser!.studentProfileId,
      );
      if (freshProfile != null) {
        _currentProfile = freshProfile;
        try {
          await SessionVault.saveProfile(jsonEncode(freshProfile.toJson()));
        } catch (_) {}
        notifyListeners();
        return freshProfile;
      }
    } catch (_) {}
    return _currentProfile;
  }

  void updateCurrentProfile(StudentProfile profile) {
    _currentProfile = profile;
    SessionVault.saveProfile(jsonEncode(profile.toJson()));
    notifyListeners();
  }
}
