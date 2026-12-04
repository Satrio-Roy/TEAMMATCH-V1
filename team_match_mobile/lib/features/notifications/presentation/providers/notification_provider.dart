import 'package:flutter/foundation.dart';
import '../../../../core/services/local_notification_service.dart';
import '../../domain/models/app_notification.dart';
import '../../data/repositories/notification_repository.dart';

class NotificationProvider extends ChangeNotifier {
  final NotificationRepository _repository;

  NotificationProvider({NotificationRepository? repository})
      : _repository = repository ?? NotificationRepository();

  List<AppNotification> _notifications = [];
  int _unreadCount = 0;
  bool _isLoading = false;
  String? _error;
  String? _trackedUserId;
  final Set<String> _knownNotificationIds = {};
  bool _isPolling = false;

  List<AppNotification> get notifications => _notifications;
  int get unreadCount => _unreadCount;
  bool get isLoading => _isLoading;
  String? get error => _error;

  /// Memuat notifikasi dan hitung jumlah belum dibaca
  Future<void> fetchNotifications(String userId, {bool isAdmin = false}) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final results = await _repository.getNotifications(userId, isAdmin: isAdmin);
      if (_trackedUserId != userId) {
        _trackedUserId = userId;
        _knownNotificationIds
          ..clear()
          ..addAll(results.map((n) => n.id));
      } else {
        _knownNotificationIds.addAll(results.map((n) => n.id));
      }
      _notifications = results;
      _unreadCount = _notifications.where((n) => !n.isRead).length;
    } catch (e) {
      _error = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  /// Polling otomatis di background untuk mendeteksi notifikasi baru dan langsung memunculkan popup di HP
  Future<void> pollAndNotify(String userId, {bool isAdmin = false}) async {
    if (_isPolling || userId.isEmpty) return;
    _isPolling = true;
    try {
      final results = await _repository.getNotifications(userId, isAdmin: isAdmin);
      final isFirstSyncForUser = _trackedUserId != userId;

      if (isFirstSyncForUser) {
        _trackedUserId = userId;
        _knownNotificationIds
          ..clear()
          ..addAll(results.map((n) => n.id));

        // Jika saat baru login / buka aplikasi sudah ada notifikasi belum dibaca,
        // langsung tampilkan yang terbaru ke panel notifikasi atas HP
        final latestUnread = results.where((n) => !n.isRead).toList();
        if (latestUnread.isNotEmpty) {
          final top = latestUnread.first;
          final notifIntId = int.tryParse(top.id) ?? top.id.hashCode.abs();
          final text = top.body.isNotEmpty ? top.body : top.message;
          await LocalNotificationService.show(
            id: 100000 + (notifIntId % 800000),
            title: top.title.isNotEmpty ? top.title : 'Notifikasi TeamMatch',
            body: text,
          );
        }
      } else {
        for (final notif in results) {
          if (!_knownNotificationIds.contains(notif.id)) {
            _knownNotificationIds.add(notif.id);
            if (!notif.isRead) {
              final notifIntId = int.tryParse(notif.id) ?? notif.id.hashCode.abs();
              final text = notif.body.isNotEmpty ? notif.body : notif.message;
              await LocalNotificationService.show(
                id: 100000 + (notifIntId % 800000),
                title: notif.title.isNotEmpty ? notif.title : 'Notifikasi Baru TeamMatch',
                body: text,
              );
            }
          }
        }
      }

      final newUnread = results.where((n) => !n.isRead).length;
      final changed = _unreadCount != newUnread || _notifications.length != results.length;
      _notifications = results;
      _unreadCount = newUnread;
      if (changed) {
        notifyListeners();
      }
    } catch (_) {
      // Abaikan error jaringan sementara saat background polling
    } finally {
      _isPolling = false;
    }
  }

  /// Update jumlah badge secara instan dari endpoint realtime pulse
  void setUnreadCountInstant(int count) {
    if (_unreadCount != count) {
      _unreadCount = count;
      notifyListeners();
    }
  }

  /// Memperbarui jumlah unread badge secara efisien
  Future<void> refreshUnreadCount(String userId, {bool isAdmin = false}) async {
    try {
      final count = await _repository.getUnreadCount(userId, isAdmin: isAdmin);
      if (_unreadCount != count) {
        _unreadCount = count;
        notifyListeners();
      }
    } catch (_) {}
  }

  /// Menandai SATU notifikasi sebagai sudah dibaca
  Future<void> markAsRead(String notificationId) async {
    final index = _notifications.indexWhere((n) => n.id == notificationId);
    if (index != -1 && !_notifications[index].isRead) {
      // Optimistic update
      _notifications[index] = _notifications[index].copyWith(
        isRead: true,
        status: 'sudah_dibaca',
      );
      _unreadCount = _notifications.where((n) => !n.isRead).length;
      notifyListeners();

      await _repository.markAsRead(notificationId);
    }
  }

  /// Menandai SELURUH notifikasi belum dibaca menjadi sudah dibaca
  Future<void> markAllAsRead() async {
    final unreadIds = _notifications
        .where((n) => !n.isRead)
        .map((n) => n.id)
        .toList();
    if (unreadIds.isEmpty) return;

    _notifications = _notifications
        .map((n) => n.isRead ? n : n.copyWith(isRead: true, status: 'sudah_dibaca'))
        .toList();
    _unreadCount = 0;
    notifyListeners();

    for (final id in unreadIds) {
      await _repository.markAsRead(id);
    }
  }
}
