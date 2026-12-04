import 'dart:io';
import 'package:flutter/services.dart';

class SessionVaultImpl {
  static const MethodChannel _channel = MethodChannel('com.teammatch/notifications');
  static String? _inMemorySession;
  static String? _inMemoryProfile;

  static Future<void> saveSession(String jsonString) async {
    _inMemorySession = jsonString;
    if (Platform.isAndroid) {
      try {
        await _channel.invokeMethod('saveSession', {'session': jsonString});
      } catch (_) {}
    }
  }

  static Future<String?> getSession() async {
    if (Platform.isAndroid) {
      try {
        final stored = await _channel.invokeMethod<String>('getSession');
        if (stored != null && stored.isNotEmpty) {
          _inMemorySession = stored;
          return stored;
        }
      } catch (_) {}
    }
    return _inMemorySession;
  }

  static Future<void> saveProfile(String jsonString) async {
    _inMemoryProfile = jsonString;
    if (Platform.isAndroid) {
      try {
        await _channel.invokeMethod('saveProfile', {'profile': jsonString});
      } catch (_) {}
    }
  }

  static Future<String?> getProfile() async {
    if (Platform.isAndroid) {
      try {
        final stored = await _channel.invokeMethod<String>('getProfile');
        if (stored != null && stored.isNotEmpty) {
          _inMemoryProfile = stored;
          return stored;
        }
      } catch (_) {}
    }
    return _inMemoryProfile;
  }

  static Future<void> clearSession() async {
    _inMemorySession = null;
    _inMemoryProfile = null;
    if (Platform.isAndroid) {
      try {
        await _channel.invokeMethod('clearSession');
      } catch (_) {}
    }
  }
}
