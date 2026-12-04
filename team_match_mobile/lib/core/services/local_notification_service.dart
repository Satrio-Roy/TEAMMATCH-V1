import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:http/http.dart' as http;
import '../network/api_service.dart';

/// Layanan notifikasi lokal & background real-time Android.
/// Menjalankan native Android Service (`RealtimeNotificationService`) sehingga
/// notifikasi tetap muncul instan (~1.5 detik) meskipun aplikasi di-minimize / layar mati,
/// lengkap dengan foto profil bulat mahasiswa di sisi kanan notifikasi.
class LocalNotificationService {
  static const MethodChannel _channel = MethodChannel('com.teammatch/notifications');
  static bool _initialized = false;
  static bool _nativeBackgroundActive = false;
  static final Map<String, Uint8List> _avatarCache = {};

  static bool get isNativeBackgroundActive => _nativeBackgroundActive;

  /// Inisialisasi channel notifikasi Android & meminta izin POST_NOTIFICATIONS (Android 13+)
  static Future<void> init() async {
    if (kIsWeb || !Platform.isAndroid) return;
    try {
      await _channel.invokeMethod('init');
      _initialized = true;
    } catch (e) {
      debugPrint('LocalNotificationService.init error: $e');
    }
  }

  /// Mengaktifkan native Android Service agar notifikasi tetap masuk instan
  /// walaupun aplikasi sedang keluar / di latar belakang.
  static Future<void> startBackgroundSync({
    required String baseUrl,
    required String userId,
  }) async {
    if (kIsWeb || !Platform.isAndroid || userId.trim().isEmpty) return;
    try {
      if (!_initialized) {
        await init();
      }
      await _channel.invokeMethod('startBackgroundSync', {
        'baseUrl': baseUrl,
        'userId': userId,
      });
      _nativeBackgroundActive = true;
    } catch (e) {
      debugPrint('LocalNotificationService.startBackgroundSync error: $e');
    }
  }

  /// Menghentikan native Android Service saat mahasiswa logout
  static Future<void> stopBackgroundSync() async {
    if (kIsWeb || !Platform.isAndroid) return;
    try {
      await _channel.invokeMethod('stopBackgroundSync');
      _nativeBackgroundActive = false;
    } catch (e) {
      debugPrint('LocalNotificationService.stopBackgroundSync error: $e');
    }
  }

  static Future<Uint8List?> _fetchAvatarBytes(String? rawAvatarUrl) async {
    if (rawAvatarUrl == null || rawAvatarUrl.trim().isEmpty) return null;
    final resolved = ApiService.resolveUrl(rawAvatarUrl);
    if (resolved == null || resolved.isEmpty) return null;

    if (_avatarCache.containsKey(resolved)) {
      return _avatarCache[resolved];
    }

    try {
      if (!resolved.startsWith('http://') && !resolved.startsWith('https://')) {
        final f = File(resolved);
        if (f.existsSync()) {
          final bytes = await f.readAsBytes();
          if (bytes.isNotEmpty) {
            _avatarCache[resolved] = bytes;
            return bytes;
          }
        }
        return null;
      }

      final response = await http
          .get(Uri.parse(resolved))
          .timeout(const Duration(milliseconds: 2500));
      if (response.statusCode == 200 && response.bodyBytes.isNotEmpty) {
        _avatarCache[resolved] = response.bodyBytes;
        return response.bodyBytes;
      }
    } catch (_) {}
    return null;
  }

  static Future<void> show({
    required int id,
    required String title,
    required String body,
    bool isFromStudent = false,
    String? senderName,
    String? senderAvatarUrl,
  }) async {
    if (kIsWeb || !Platform.isAndroid) return;
    try {
      if (!_initialized) {
        await init();
      }

      Uint8List? avatarBytes;
      if (isFromStudent) {
        avatarBytes = await _fetchAvatarBytes(senderAvatarUrl);
      }

      await _channel.invokeMethod('showNotification', {
        'id': id,
        'title': title,
        'body': body,
        'isFromStudent': isFromStudent,
        'senderName': senderName,
        'avatarBytes': avatarBytes,
      });
    } catch (e) {
      debugPrint('LocalNotificationService.show error: $e');
    }
  }
}
