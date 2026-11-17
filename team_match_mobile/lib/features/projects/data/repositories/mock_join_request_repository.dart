import 'dart:async';
import '../../../../core/data/mock_seed_data.dart';
import '../../../../core/errors/failures.dart';
import '../../domain/models/join_request.dart';
import '../../domain/repositories/join_request_repository.dart';

class MockJoinRequestRepository implements JoinRequestRepository {
  final List<JoinRequest> _requests;

  MockJoinRequestRepository({List<JoinRequest>? initialRequests})
    : _requests = initialRequests ?? List.from(MockSeedData.seedJoinRequests);

  List<JoinRequest> get currentRequests => List.unmodifiable(_requests);

  @override
  Future<List<JoinRequest>> getJoinRequestsByStudentId(String studentId) async {
    await Future.delayed(const Duration(milliseconds: 150));
    return _requests.where((r) => r.studentId == studentId).toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
  }

  @override
  Future<List<JoinRequest>> getJoinRequestsByProjectId(String projectId) async {
    await Future.delayed(const Duration(milliseconds: 150));
    return _requests.where((r) => r.projectId == projectId).toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
  }

  @override
  Future<JoinRequest> createJoinRequest(JoinRequest request) async {
    await Future.delayed(const Duration(milliseconds: 250));

    // Cegah duplikasi join request aktif pada proyek yang sama
    final exists = _requests.any(
      (r) =>
          r.projectId == request.projectId &&
          r.studentId == request.studentId &&
          (r.status == JoinRequestStatus.pending ||
              r.status == JoinRequestStatus.accepted),
    );

    if (exists) {
      throw const ValidationException(
        'Anda telah mengajukan permintaan bergabung pada proyek ini',
      );
    }

    _requests.insert(0, request);
    return request;
  }

  @override
  Future<JoinRequest> cancelJoinRequest(String requestId) async {
    await Future.delayed(const Duration(milliseconds: 200));
    final index = _requests.indexWhere((r) => r.id == requestId);
    if (index == -1) {
      throw const NotFoundException('Permintaan bergabung tidak ditemukan');
    }

    if (_requests[index].status != JoinRequestStatus.pending) {
      throw const ValidationException(
        'Hanya permintaan yang masih menunggu (pending) yang dapat dibatalkan',
      );
    }

    final updated = _requests[index].copyWith(
      status: JoinRequestStatus.cancelled,
    );
    _requests[index] = updated;
    return updated;
  }

  @override
  Future<JoinRequest> updateJoinRequestStatus(
    String requestId,
    JoinRequestStatus status, {
    String? responseNote,
  }) async {
    await Future.delayed(const Duration(milliseconds: 200));
    final index = _requests.indexWhere((r) => r.id == requestId);
    if (index == -1) {
      throw const NotFoundException('Permintaan tidak ditemukan');
    }

    final updated = _requests[index].copyWith(
      status: status,
      responseNote: responseNote ?? _requests[index].responseNote,
    );
    _requests[index] = updated;
    return updated;
  }
}
