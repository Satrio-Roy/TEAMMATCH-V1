// ignore_for_file: deprecated_member_use, avoid_web_libraries_in_flutter
import 'dart:html' as html;

class SessionVaultImpl {
  static const String _key = 'tm_mobile_session';
  static const String _profileKey = 'tm_mobile_profile';

  static Future<void> saveSession(String jsonString) async {
    try {
      html.window.localStorage[_key] = jsonString;
    } catch (_) {}
  }

  static Future<String?> getSession() async {
    try {
      return html.window.localStorage[_key];
    } catch (_) {
      return null;
    }
  }

  static Future<void> saveProfile(String jsonString) async {
    try {
      html.window.localStorage[_profileKey] = jsonString;
    } catch (_) {}
  }

  static Future<String?> getProfile() async {
    try {
      return html.window.localStorage[_profileKey];
    } catch (_) {
      return null;
    }
  }

  static Future<void> clearSession() async {
    try {
      html.window.localStorage.remove(_key);
      html.window.localStorage.remove(_profileKey);
    } catch (_) {}
  }
}
