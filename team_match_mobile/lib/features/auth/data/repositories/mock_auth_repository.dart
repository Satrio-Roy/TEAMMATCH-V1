import 'dart:async';
import 'package:uuid/uuid.dart';
import '../../../../core/data/mock_seed_data.dart';
import '../../../../core/errors/failures.dart';
import '../../../profile/domain/models/student_profile.dart';
import '../../domain/models/user_account.dart';
import '../../domain/repositories/auth_repository.dart';

class MockAuthRepository implements AuthRepository {
  final List<UserAccount> _users = List.from(MockSeedData.seedUsers);
  final List<StudentProfile> _profiles;
  UserAccount? _currentUser;
  final _uuid = const Uuid();

  MockAuthRepository({List<StudentProfile>? sharedProfiles})
    : _profiles = sharedProfiles ?? List.from(MockSeedData.seedProfiles) {
    // Default active user adalah Ahmad Fauzan (user-1)
    _currentUser = _users.first;
  }

  List<UserAccount> get allUsers => List.unmodifiable(_users);
  List<StudentProfile> get allProfiles => _profiles;

  @override
  Future<UserAccount?> getCurrentUser() async {
    await Future.delayed(const Duration(milliseconds: 100));
    return _currentUser;
  }

  @override
  Future<UserAccount> login(String email, String password) async {
    await Future.delayed(const Duration(milliseconds: 300));
    final cleanEmail = email.trim().toLowerCase();

    if (cleanEmail.isEmpty || password.trim().isEmpty) {
      throw const ValidationException('Email dan kata sandi wajib diisi');
    }

    // Cari user berdasarkan email
    final user = _users.firstWhere(
      (u) => u.email.toLowerCase() == cleanEmail,
      orElse: () {
        // Demi kemudahan demo, jika email belum terdaftar buat user instan
        final newStudentId = 'student-${_uuid.v4().substring(0, 8)}';
        final newProfile = StudentProfile(
          id: newStudentId,
          fullName: cleanEmail
              .split('@')
              .first
              .replaceAll('.', ' ')
              .toUpperCase(),
          studentNumberMock: '22010${_users.length + 1}00',
          studyProgram: 'Teknik Informatika',
          cohortYear: 2022,
          bio: 'Mahasiswa aktif kolaborasi proyek kampus.',
          skills: ['Flutter', 'Problem Solving'],
          interests: ['Mobile Development'],
          availability: 'Tersedia',
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
        );
        _profiles.add(newProfile);

        final newUser = UserAccount(
          id: 'user-${_uuid.v4().substring(0, 8)}',
          email: cleanEmail,
          studentProfileId: newStudentId,
          role: 'student',
          createdAt: DateTime.now(),
        );
        _users.add(newUser);
        return newUser;
      },
    );

    _currentUser = user;
    return user;
  }

  @override
  Future<UserAccount> register({
    required String email,
    required String password,
    required String fullName,
    required String studentNumber,
    required String studyProgram,
    required int cohortYear,
  }) async {
    await Future.delayed(const Duration(milliseconds: 300));
    final cleanEmail = email.trim().toLowerCase();

    if (cleanEmail.isEmpty || password.length < 6) {
      throw const ValidationException(
        'Email valid dan kata sandi minimal 6 karakter wajib diisi',
      );
    }
    if (fullName.trim().isEmpty || studentNumber.trim().isEmpty) {
      throw const ValidationException('Nama lengkap dan NIM wajib diisi');
    }

    final newStudentId = 'student-${_uuid.v4().substring(0, 8)}';
    final newProfile = StudentProfile(
      id: newStudentId,
      fullName: fullName.trim(),
      studentNumberMock: studentNumber.trim(),
      studyProgram: studyProgram.trim(),
      cohortYear: cohortYear,
      bio: 'Mahasiswa baru terdaftar di platform TeamMatch.',
      skills: ['Kerja Tim', 'Komunikasi'],
      interests: ['Kolaborasi Proyek'],
      availability: 'Tersedia',
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
    );
    _profiles.add(newProfile);

    final newUser = UserAccount(
      id: 'user-${_uuid.v4().substring(0, 8)}',
      email: cleanEmail,
      studentProfileId: newStudentId,
      role: 'student',
      createdAt: DateTime.now(),
    );
    _users.add(newUser);

    _currentUser = newUser;
    return newUser;
  }

  @override
  Future<UserAccount> switchDemoUser(String userId) async {
    await Future.delayed(const Duration(milliseconds: 150));
    final user = _users.firstWhere(
      (u) => u.id == userId,
      orElse: () => throw const NotFoundException('Akun demo tidak ditemukan'),
    );
    _currentUser = user;
    return user;
  }

  @override
  Future<void> logout() async {
    await Future.delayed(const Duration(milliseconds: 100));
    _currentUser = null;
  }
}
