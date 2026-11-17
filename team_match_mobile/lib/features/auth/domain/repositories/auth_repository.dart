import '../models/user_account.dart';

abstract class AuthRepository {
  Future<UserAccount?> getCurrentUser();
  Future<UserAccount> login(String email, String password);
  Future<UserAccount> register({
    required String email,
    required String password,
    required String fullName,
    required String studentNumber,
    required String studyProgram,
    required int cohortYear,
  });
  Future<UserAccount> switchDemoUser(String userId);
  Future<void> logout();
}
