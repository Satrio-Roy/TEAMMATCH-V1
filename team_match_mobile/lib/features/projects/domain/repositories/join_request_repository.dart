import '../models/join_request.dart';

abstract class JoinRequestRepository {
  Future<List<JoinRequest>> getJoinRequestsByStudentId(String studentId);
  Future<List<JoinRequest>> getJoinRequestsByProjectId(String projectId);
  Future<JoinRequest> createJoinRequest(JoinRequest request);
  Future<JoinRequest> cancelJoinRequest(String requestId);
  Future<JoinRequest> updateJoinRequestStatus(
    String requestId,
    JoinRequestStatus status, {
    String? responseNote,
  });
}
