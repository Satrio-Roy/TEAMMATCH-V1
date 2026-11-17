import 'dart:async';
import '../../../../core/data/mock_seed_data.dart';
import '../../../../core/errors/failures.dart';
import '../../domain/models/student_profile.dart';
import '../../domain/repositories/profile_repository.dart';

class MockProfileRepository implements ProfileRepository {
  final List<StudentProfile> _profiles;

  MockProfileRepository({List<StudentProfile>? initialProfiles})
    : _profiles = initialProfiles ?? List.from(MockSeedData.seedProfiles);

  List<StudentProfile> get currentProfiles => List.unmodifiable(_profiles);

  @override
  Future<StudentProfile?> getProfileById(String id) async {
    await Future.delayed(const Duration(milliseconds: 150));
    try {
      return _profiles.firstWhere((p) => p.id == id);
    } catch (_) {
      return null;
    }
  }

  @override
  Future<List<StudentProfile>> getAllProfiles() async {
    await Future.delayed(const Duration(milliseconds: 200));
    return List.from(_profiles);
  }

  @override
  Future<StudentProfile> updateProfile(StudentProfile profile) async {
    await Future.delayed(const Duration(milliseconds: 250));
    final index = _profiles.indexWhere((p) => p.id == profile.id);
    if (index == -1) {
      throw const NotFoundException('Profil mahasiswa tidak ditemukan');
    }

    final updated = profile.copyWith(updatedAt: DateTime.now());
    _profiles[index] = updated;
    return updated;
  }
}
