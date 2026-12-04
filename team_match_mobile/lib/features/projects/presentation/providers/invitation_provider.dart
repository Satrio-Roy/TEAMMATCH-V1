import 'package:flutter/foundation.dart';
import '../../domain/models/project_invitation.dart';
import '../../domain/repositories/invitation_repository.dart';

class InvitationProvider extends ChangeNotifier {
  final InvitationRepository _repository;

  InvitationProvider({required InvitationRepository repository})
    : _repository = repository;

  List<ProjectInvitation> _invitations = [];
  List<ProjectInvitation> _sentInvitations = [];
  bool _isLoading = false;
  String? _errorMessage;

  List<ProjectInvitation> get invitations => _invitations;
  List<ProjectInvitation> get sentInvitations => _sentInvitations;
  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;

  int get pendingCount => _invitations.where((inv) => inv.isPending).length;

  Future<void> fetchInvitations(String studentId, {bool silent = false}) async {
    if (!silent) {
      _isLoading = true;
      _errorMessage = null;
      notifyListeners();
    }

    try {
      final results = await _repository.getInvitationsForStudent(studentId);
      final changed = results.length != _invitations.length ||
          results.where((i) => i.isPending).length != pendingCount;
      _invitations = results;
      if (!silent || changed) {
        notifyListeners();
      }
    } catch (e) {
      if (!silent) {
        _errorMessage = 'Gagal memuat undangan: $e';
      }
    } finally {
      if (!silent) {
        _isLoading = false;
        notifyListeners();
      }
    }
  }

  Future<void> fetchSentInvitations(String studentId) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      _sentInvitations = await _repository.getSentInvitations(studentId);
    } catch (e) {
      _errorMessage = 'Gagal memuat undangan terkirim: $e';
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<bool> respondInvitation(
    String invitationId,
    InvitationStatus status, {
    String? declineReason,
  }) async {
    try {
      final updated = await _repository.respondToInvitation(
        invitationId,
        status,
        declineReason: declineReason,
      );
      if (updated != null) {
        final idx = _invitations.indexWhere((inv) => inv.id == invitationId);
        if (idx != -1) {
          _invitations[idx] = updated;
          notifyListeners();
        }
        return true;
      }
      return false;
    } catch (e) {
      _errorMessage = 'Gagal merespon undangan: $e';
      notifyListeners();
      return false;
    }
  }

  Future<bool> createInvitation(ProjectInvitation invitation) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      final created = await _repository.createInvitation(invitation);
      _sentInvitations.insert(0, created);
      return true;
    } catch (e) {
      _errorMessage = 'Gagal membuat undangan: $e';
      return false;
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<bool> cancelInvitation(String invitationId) async {
    try {
      final success = await _repository.cancelInvitation(invitationId);
      if (success) {
        _sentInvitations.removeWhere((inv) => inv.id == invitationId);
        notifyListeners();
        return true;
      }
      return false;
    } catch (e) {
      _errorMessage = 'Gagal membatalkan undangan: $e';
      notifyListeners();
      return false;
    }
  }
}
