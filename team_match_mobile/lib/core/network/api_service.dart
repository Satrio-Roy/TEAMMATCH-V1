import 'dart:convert';
import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;

class ApiService {
  /// ==========================================================================
  /// KONFIGURASI UBUNTU SERVER (DEPLOYMENT)
  /// ==========================================================================
  /// Saat backend Laravel & PostgreSQL sudah di-deploy ke Ubuntu Server,
  /// cukup isi URL/IP Ubuntu Server di bawah ini, contoh:
  ///   static const String ubuntuServerUrl = 'http://103.150.xx.xx/api';
  ///   atau 'https://domain-anda.com/api'
  ///
  /// Biarkan kosong ('') selama masih menjalankan server lokal di laptop.
  static const String ubuntuServerUrl = 'https://teamfinder.web.id/api';

  static String _normalizeApiUrl(String url) {
    final clean = url.trim();
    if (clean.endsWith('/api')) return clean;
    if (clean.endsWith('/api/')) return clean.substring(0, clean.length - 1);
    if (clean.endsWith('/')) return '${clean}api';
    return '$clean/api';
  }

  /// Base URL API Laravel.
  /// Prioritas:
  /// 1. `--dart-define=API_BASE_URL=...` saat build/run
  /// 2. `ubuntuServerUrl` di atas (jika sudah diisi)
  /// 3. Fallback lokal (`10.0.2.2:8000` untuk Android Emulator, `127.0.0.1:8000` untuk Web/Desktop)
  static String _getDefaultBaseUrl() {
    const fromEnv = String.fromEnvironment('API_BASE_URL');
    if (fromEnv.isNotEmpty) return _normalizeApiUrl(fromEnv);
    if (ubuntuServerUrl.trim().isNotEmpty) {
      return _normalizeApiUrl(ubuntuServerUrl);
    }
    if (!kIsWeb && Platform.isAndroid) {
      return 'http://10.0.2.2:8000/api';
    }
    return 'http://127.0.0.1:8000/api';
  }

  static String _baseUrl = _getDefaultBaseUrl();

  static String get baseUrl => _baseUrl;

  static set baseUrl(String url) {
    _baseUrl = _normalizeApiUrl(url);
  }

  static void setBaseUrl(String url) {
    baseUrl = url;
  }

  static final http.Client _client = http.Client();

  /// Mengembalikan asal (origin/host) dasar dari server Laravel
  static String get serverOrigin {
    final uri = Uri.parse(baseUrl);
    return '${uri.scheme}://${uri.host}${uri.hasPort ? ':${uri.port}' : ''}';
  }

  /// Menormalisasi dan mengubah path lokal atau URL relatif menjadi URL lengkap yang valid
  static String? resolveUrl(String? pathOrUrl) {
    if (pathOrUrl == null || pathOrUrl.trim().isEmpty) return null;
    final trimmed = pathOrUrl.trim();
    if (trimmed.startsWith('blob:')) return null;

    // Jika path adalah berkas lokal filesystem yang ada, biarkan apa adanya
    if (!kIsWeb) {
      try {
        final localFile = File(trimmed);
        if (localFile.existsSync()) {
          return trimmed;
        }
      } catch (_) {}
    }

    final baseUri = Uri.parse(baseUrl);

    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      final parsed = Uri.tryParse(trimmed);
      if (parsed != null) {
        final hostLower = parsed.host.toLowerCase();
        final isLocalServer = hostLower == 'localhost' ||
            hostLower == '127.0.0.1' ||
            hostLower == '10.0.2.2' ||
            hostLower == baseUri.host.toLowerCase();

        if (isLocalServer) {
          var newPath = parsed.path;
          if (newPath.contains('/uploads/') && !newPath.contains('/api/uploads/')) {
            newPath = newPath.replaceFirst('/uploads/', '/api/uploads/');
          } else if (newPath.contains('/storage/') && !newPath.contains('/api/storage/')) {
            newPath = newPath.replaceFirst('/storage/', '/api/storage/');
          }
          return Uri(
            scheme: baseUri.scheme,
            host: baseUri.host,
            port: baseUri.hasPort ? baseUri.port : null,
            path: newPath,
            query: parsed.hasQuery ? parsed.query : null,
          ).toString();
        }
      }
      return trimmed;
    }

    var cleanPath = trimmed.startsWith('/') ? trimmed : '/$trimmed';
    if (cleanPath.contains('/uploads/') && !cleanPath.contains('/api/uploads/')) {
      cleanPath = cleanPath.replaceFirst('/uploads/', '/api/uploads/');
    } else if (cleanPath.contains('/storage/') && !cleanPath.contains('/api/storage/')) {
      cleanPath = cleanPath.replaceFirst('/storage/', '/api/storage/');
    }
    return '$serverOrigin$cleanPath';
  }

  // Mengambil data dari Laravel API
  static Future<Map<String, dynamic>> get(String endpoint) async {
    final uri = Uri.parse('$baseUrl$endpoint');

    final response = await _client.get(
      uri,
      headers: {'Accept': 'application/json'},
    );

    if (response.statusCode >= 200 && response.statusCode < 300) {
      final decoded = jsonDecode(response.body);

      if (decoded is Map<String, dynamic>) {
        return decoded;
      }

      throw Exception('Format respons API tidak sesuai');
    }

    throw Exception('HTTP ${response.statusCode}: ${response.body}');
  }

  // Mengirim data baru ke Laravel API
  static Future<Map<String, dynamic>> post(
    String endpoint,
    Map<String, dynamic> body,
  ) async {
    final uri = Uri.parse('$baseUrl$endpoint');

    final response = await _client.post(
      uri,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: jsonEncode(body),
    );

    if (response.statusCode >= 200 && response.statusCode < 300) {
      final decoded = jsonDecode(response.body);

      if (decoded is Map<String, dynamic>) {
        return decoded;
      }

      throw Exception('Format respons API tidak sesuai');
    }

    throw Exception('HTTP ${response.statusCode}: ${response.body}');
  }

  // Menghapus data dari Laravel API
  static Future<Map<String, dynamic>> delete(
    String endpoint, {
    Map<String, dynamic>? body,
  }) async {
    final uri = Uri.parse('$baseUrl$endpoint');

    final response = await _client.delete(
      uri,
      headers: {
        'Accept': 'application/json',
        if (body != null) 'Content-Type': 'application/json',
      },
      body: body != null ? jsonEncode(body) : null,
    );

    if (response.statusCode >= 200 && response.statusCode < 300) {
      final decoded = jsonDecode(response.body);

      if (decoded is Map<String, dynamic>) {
        return decoded;
      }

      throw Exception('Format respons API tidak sesuai');
    }

    throw Exception('HTTP ${response.statusCode}: ${response.body}');
  }

  // Mengunggah berkas multipart (Foto/Portofolio) ke Laravel API
  static Future<Map<String, dynamic>> uploadFile(
    String endpoint, {
    String? filePath,
    Uint8List? fileBytes,
    String? fileName,
    required String fieldName,
    Map<String, String>? fields,
  }) async {
    final uri = Uri.parse('$baseUrl$endpoint');
    final request = http.MultipartRequest('POST', uri);
    request.headers.addAll({'Accept': 'application/json'});

    if (fields != null) {
      request.fields.addAll(fields);
    }

    if (fileBytes != null && fileBytes.isNotEmpty) {
      final effectiveName = fileName ?? 'upload_${DateTime.now().millisecondsSinceEpoch}.jpg';
      request.files.add(http.MultipartFile.fromBytes(
        fieldName,
        fileBytes,
        filename: effectiveName,
      ));
    } else if (filePath != null && filePath.isNotEmpty && !kIsWeb) {
      request.files.add(await http.MultipartFile.fromPath(fieldName, filePath));
    } else {
      return {'success': false, 'message': 'Berkas tidak valid untuk diunggah'};
    }

    final streamedResponse = await request.send();
    final response = await http.Response.fromStream(streamedResponse);

    if (response.statusCode >= 200 && response.statusCode < 300) {
      final decoded = jsonDecode(response.body);
      if (decoded is Map<String, dynamic>) {
        return decoded;
      }
      throw Exception('Format respons API tidak sesuai');
    }

    throw Exception('HTTP ${response.statusCode}: ${response.body}');
  }
}
