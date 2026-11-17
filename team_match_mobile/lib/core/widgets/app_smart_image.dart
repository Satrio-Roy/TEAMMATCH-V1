import 'dart:io';
import 'package:flutter/material.dart';
import '../constants/app_colors.dart';

/// Helper utilitas untuk menentukan ImageProvider baik dari URL internet maupun Path berkas lokal galeri
class AppImageHelper {
  AppImageHelper._();

  static bool isNetworkSource(String? source) {
    if (source == null || source.isEmpty) return false;
    final lower = source.toLowerCase();
    return lower.startsWith('http://') || lower.startsWith('https://');
  }

  static ImageProvider? getImageProvider(String? source) {
    if (source == null || source.trim().isEmpty) return null;
    final trimmed = source.trim();
    if (isNetworkSource(trimmed)) {
      return NetworkImage(trimmed);
    }
    try {
      final file = File(trimmed);
      return FileImage(file);
    } catch (_) {
      return null;
    }
  }
}

/// Widget gambar cerdas yang otomatis mendeteksi sumber gambar
/// (URL Daring atau Berkas Galeri Lokal) dan menampilkan placeholder jika gagal dimuat.
class AppSmartImage extends StatelessWidget {
  final String? imageSource;
  final double? width;
  final double? height;
  final BoxFit fit;
  final BorderRadius? borderRadius;
  final IconData fallbackIcon;
  final String? fallbackLabel;

  const AppSmartImage({
    super.key,
    required this.imageSource,
    this.width,
    this.height,
    this.fit = BoxFit.cover,
    this.borderRadius,
    this.fallbackIcon = Icons.image_outlined,
    this.fallbackLabel,
  });

  @override
  Widget build(BuildContext context) {
    final source = imageSource?.trim();

    Widget placeholder = Container(
      width: width,
      height: height,
      color: AppColors.primaryPale,
      child: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(fallbackIcon, size: 28, color: AppColors.primary),
            if (fallbackLabel != null) ...[
              const SizedBox(height: 4),
              Text(
                fallbackLabel!,
                style: const TextStyle(
                  fontSize: 11,
                  color: AppColors.textSecondary,
                  fontWeight: FontWeight.w600,
                ),
                textAlign: TextAlign.center,
              ),
            ],
          ],
        ),
      ),
    );

    if (source == null || source.isEmpty) {
      return _clip(placeholder);
    }

    Widget imageWidget;
    if (AppImageHelper.isNetworkSource(source)) {
      imageWidget = Image.network(
        source,
        width: width,
        height: height,
        fit: fit,
        errorBuilder: (context, error, stackTrace) => placeholder,
      );
    } else {
      try {
        final file = File(source);
        imageWidget = Image.file(
          file,
          width: width,
          height: height,
          fit: fit,
          errorBuilder: (context, error, stackTrace) => placeholder,
        );
      } catch (_) {
        imageWidget = placeholder;
      }
    }

    return _clip(imageWidget);
  }

  Widget _clip(Widget child) {
    if (borderRadius != null) {
      return ClipRRect(borderRadius: borderRadius!, child: child);
    }
    return child;
  }
}
