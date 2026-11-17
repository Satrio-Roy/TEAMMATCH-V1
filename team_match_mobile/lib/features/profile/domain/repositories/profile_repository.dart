import '../models/student_profile.dart';

abstract class ProfileRepository {
  Future<StudentProfile?> getProfileById(String id);
  Future<List<StudentProfile>> getAllProfiles();
  Future<StudentProfile> updateProfile(StudentProfile profile);
}
