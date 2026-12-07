import 'dart:async';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

/// Layanan penerima dan pengurai tautan dalam (Deep Link / App Link) khusus aplikasi mobile TeamMatch.
/// Mendukung skema native `teammatch://proyek/{id}` serta Android App Link
/// `https://teamfinder.web.id/app/proyek/{id}` agar pembagian lowongan di mobile
/// langsung membuka halaman Detail Proyek di aplikasi mobile.
class DeepLinkService {
  DeepLinkService._();

  static const MethodChannel _channel = MethodChannel('com.teammatch/deeplink');

  static bool _handlerRegistered = false;
  static String? _pendingProjectId;
  static final StreamController<String> _projectIdController =
      StreamController<String>.broadcast();

  static Stream<String> get onProjectLink => _projectIdController.stream;

  /// Mengambil ID proyek dari URI tautan (mendukung `teammatch://proyek/{id}`,
  /// `https://.../app/proyek/{id}`, `https://.../proyek/{id}`, atau `?project={id}`).
  static String? extractProjectId(String? rawLink) {
    if (rawLink == null) return null;
    final trimmed = rawLink.trim();
    if (trimmed.isEmpty) return null;

    final uri = Uri.tryParse(trimmed);
    if (uri == null) return null;

    // 1. Custom URI scheme: teammatch://proyek/{id} atau teammatch://project/{id}
    if (uri.scheme.toLowerCase() == 'teammatch') {
      final host = uri.host.toLowerCase();
      if ((host == 'proyek' || host == 'project') &&
          uri.pathSegments.isNotEmpty) {
        final candidate = uri.pathSegments.first.trim();
        if (_isValidProjectId(candidate)) return candidate;
      }
      if (uri.pathSegments.length >= 2) {
        final first = uri.pathSegments[0].toLowerCase();
        final second = uri.pathSegments[1].trim();
        if ((first == 'proyek' || first == 'project') &&
            _isValidProjectId(second)) {
          return second;
        }
      }
    }

    // 2. HTTP / HTTPS App Link: /app/proyek/{id} atau /proyek/{id}
    if (uri.scheme.toLowerCase() == 'https' ||
        uri.scheme.toLowerCase() == 'http') {
      final segments = uri.pathSegments
          .where((s) => s.trim().isNotEmpty)
          .toList();

      for (var i = 0; i < segments.length - 1; i++) {
        final seg = segments[i].toLowerCase();
        if (seg == 'proyek' || seg == 'projects' || seg == 'project') {
          final candidate = segments[i + 1].trim();
          if (_isValidProjectId(candidate)) return candidate;
        }
      }

      final queryProject = uri.queryParameters['project']?.trim();
      if (queryProject != null && _isValidProjectId(queryProject)) {
        return queryProject;
      }
    }

    return null;
  }

  /// Mengekstrak ID proyek dari teks bebas (misalnya pesan ajakan di ruang chat).
  static String? extractProjectIdFromText(String? text) {
    if (text == null || text.trim().isEmpty) return null;

    final direct = extractProjectId(text);
    if (direct != null) return direct;

    final urlPattern = RegExp(
      r'(teammatch://[^\s]+|https?://[^\s]+)',
      caseSensitive: false,
    );
    for (final match in urlPattern.allMatches(text)) {
      final rawUrl = match.group(0)?.replaceAll(RegExp(r'[).,;!?\]]+$'), '');
      final extracted = extractProjectId(rawUrl);
      if (extracted != null) return extracted;
    }
    return null;
  }

  static bool _isValidProjectId(String value) {
    if (value.isEmpty) return false;
    return RegExp(r'^[A-Za-z0-9_-]+$').hasMatch(value);
  }

  /// Menginisialisasi listener MethodChannel native dan menarik tautan awal (cold start).
  static Future<void> init() async {
    if (!_handlerRegistered) {
      _handlerRegistered = true;
      _channel.setMethodCallHandler((call) async {
        if (call.method == 'onDeepLink') {
          final raw = call.arguments?.toString();
          _dispatchRawLink(raw);
          return true;
        }
        return false;
      });
    }

    if (kIsWeb) return;

    try {
      final initialLink = await _channel.invokeMethod<String>(
        'consumeInitialLink',
      );
      if (initialLink != null && initialLink.trim().isNotEmpty) {
        _dispatchRawLink(initialLink);
      }
    } on MissingPluginException {
      // Aman pada lingkungan unit/widget test atau platform non-Android
    } on PlatformException {
      // Abaikan jika channel belum aktif
    } catch (_) {}
  }

  static void _dispatchRawLink(String? rawLink) {
    final projectId = extractProjectId(rawLink);
    if (projectId == null) return;

    if (_projectIdController.hasListener) {
      _projectIdController.add(projectId);
    } else {
      _pendingProjectId = projectId;
    }
  }

  /// Mengambil dan mengosongkan ID proyek tertunda (misalnya dari cold start atau sebelum login).
  static String? consumePendingProjectId() {
    final id = _pendingProjectId;
    _pendingProjectId = null;
    return id;
  }

  @visibleForTesting
  static void handleIncomingLinkForTest(String rawLink) {
    _dispatchRawLink(rawLink);
  }

  @visibleForTesting
  static void resetForTest() {
    _pendingProjectId = null;
  }
}
