import 'package:flutter/material.dart';

/// Design tokens baku berdasarkan Stitch Project "UI/UX App Redesign" (Aetheric Fluidity)
class AppColors {
  AppColors._();

  // Primary Palettes (Cobalt Royal Brand & Interactive)
  static const Color primary = Color(0xFF2563EB);
  static const Color primaryDark = Color(0xFF1D4ED8);
  static const Color primaryLight = Color(0xFFDBEAFE);
  static const Color primaryPale = Color(0xFFEFF6FF);

  // Secondary & Accents (Fresh Emerald, Lilac, Sky Blue)
  static const Color secondary = Color(0xFF22C55E);
  static const Color secondaryLight = Color(0xFFDCFCE7);
  static const Color secondaryPale = Color(0xFFF0FDF4);
  static const Color purple = Color(0xFFA855F7);
  static const Color purpleLight = Color(0xFFF3E8FF);
  static const Color info = Color(0xFF0284C7);
  static const Color infoLight = Color(0xFFE0F2FE);

  // Background & Surfaces (Cool Neutral Tinted Canvas & Crisp White)
  static const Color background = Color(0xFFF4F7FB);
  static const Color surface = Color(0xFFFFFFFF);
  static const Color surfaceVariant = Color(0xFFF1F5F9);

  // Typography / Text Colors (Deep Slate Navy & Slate Gray)
  static const Color textPrimary = Color(0xFF0F172A);
  static const Color textSecondary = Color(0xFF64748B);
  static const Color textMuted = Color(0xFF94A3B8);

  // Status & Feedback Colors
  static const Color success = Color(0xFF22C55E);
  static const Color successLight = Color(0xFFDCFCE7);
  static const Color warning = Color(0xFFF59E0B);
  static const Color warningLight = Color(0xFFFEF3C7);
  static const Color error = Color(0xFFEF4444);
  static const Color errorLight = Color(0xFFFEE2E2);
  static const Color danger = Color(0xFFEF4444);

  // Borders & Dividers
  static const Color border = Color(0xFFE2E8F0);
  static const Color borderSubtle = Color(0xFFF1F5F9);

  // Ambient & Elevation Shadows (Stitch Aetheric Fluidity)
  static const List<BoxShadow> cardShadow = [
    BoxShadow(
      color: Color(0x0A0F172A),
      blurRadius: 20,
      offset: Offset(0, 4),
      spreadRadius: -2,
    ),
    BoxShadow(
      color: Color(0x050F172A),
      blurRadius: 6,
      offset: Offset(0, 2),
      spreadRadius: -1,
    ),
  ];

  static const List<BoxShadow> subtleShadow = [
    BoxShadow(
      color: Color(0x080F172A),
      blurRadius: 12,
      offset: Offset(0, 2),
      spreadRadius: 0,
    ),
  ];

  static const List<BoxShadow> dockShadow = [
    BoxShadow(
      color: Color(0x1F0F172A),
      blurRadius: 32,
      offset: Offset(0, 8),
      spreadRadius: -4,
    ),
  ];

  /// Atmospheric Radiant Gradient baku Stitch Aetheric Fluidity
  /// Digunakan secara konsisten pada latar belakang semua layar utama & halaman detail
  static const BoxDecoration atmosphericDecoration = BoxDecoration(
    color: background,
    gradient: LinearGradient(
      begin: Alignment.topRight,
      end: Alignment.bottomLeft,
      stops: [0.0, 0.18, 0.45, 0.85],
      colors: [
        Color(0xFF93C5FD), // Radiant sky blue glow at top right from Stitch
        Color(0xFFBAE6FD), // Ambient light blue
        Color(0xFFE0F2FE), // Soft ice blue
        background, // Clean slate canvas #F4F7FB
      ],
    ),
  );
}
