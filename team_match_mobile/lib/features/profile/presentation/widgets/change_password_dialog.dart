import 'dart:convert';
import 'package:flutter/material.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/network/api_service.dart';

class ChangePasswordDialog extends StatefulWidget {
  final String studentId;
  final String? email;

  const ChangePasswordDialog({
    super.key,
    required this.studentId,
    this.email,
  });

  static Future<bool?> show(
    BuildContext context, {
    required String studentId,
    String? email,
  }) {
    return showDialog<bool>(
      context: context,
      barrierDismissible: true,
      builder: (_) => ChangePasswordDialog(
        studentId: studentId,
        email: email,
      ),
    );
  }

  @override
  State<ChangePasswordDialog> createState() => _ChangePasswordDialogState();
}

class _ChangePasswordDialogState extends State<ChangePasswordDialog> {
  static const int _minPasswordLength = 3;

  final _currentCtrl = TextEditingController();
  final _newCtrl = TextEditingController();
  final _confirmCtrl = TextEditingController();

  bool _obscureCurrent = true;
  bool _obscureNew = true;
  bool _obscureConfirm = true;
  bool _isSubmitting = false;

  String? _globalError;
  String? _errCurrent;
  String? _errNew;
  String? _errConfirm;

  @override
  void dispose() {
    _currentCtrl.dispose();
    _newCtrl.dispose();
    _confirmCtrl.dispose();
    super.dispose();
  }

  OutlineInputBorder _border(Color color, {double width = 1.0}) {
    return OutlineInputBorder(
      borderRadius: BorderRadius.circular(8),
      borderSide: BorderSide(color: color, width: width),
    );
  }

  Future<void> _submit() async {
    FocusScope.of(context).unfocus();

    final current = _currentCtrl.text;
    final newPass = _newCtrl.text;
    final confirm = _confirmCtrl.text;

    String? eCurrent;
    String? eNew;
    String? eConfirm;

    if (current.trim().isEmpty) {
      eCurrent = 'Kata sandi saat ini wajib diisi.';
    }
    if (newPass.trim().isEmpty) {
      eNew = 'Kata sandi baru wajib diisi.';
    } else if (newPass.length < _minPasswordLength) {
      eNew = 'Kata sandi baru minimal $_minPasswordLength karakter.';
    }
    if (confirm.trim().isEmpty) {
      eConfirm = 'Konfirmasi kata sandi baru wajib diisi.';
    } else if (confirm != newPass) {
      eConfirm = 'Konfirmasi kata sandi tidak cocok dengan kata sandi baru.';
    }

    if (eCurrent != null || eNew != null || eConfirm != null) {
      setState(() {
        _errCurrent = eCurrent;
        _errNew = eNew;
        _errConfirm = eConfirm;
        _globalError = null;
      });
      return;
    }

    setState(() {
      _isSubmitting = true;
      _globalError = null;
      _errCurrent = null;
      _errNew = null;
      _errConfirm = null;
    });

    try {
      final res = await ApiService.post(
        '/mahasiswa/${widget.studentId}/change-password',
        {
          'current_password': current,
          'new_password': newPass,
          'new_password_confirmation': confirm,
          if (widget.email != null && widget.email!.isNotEmpty)
            'email': widget.email,
        },
      );

      if (!mounted) return;
      if (res['success'] == true) {
        Navigator.of(context).pop(true);
        return;
      }
      setState(() {
        _globalError =
            res['message']?.toString() ?? 'Gagal memperbarui kata sandi.';
        _isSubmitting = false;
      });
    } catch (e) {
      if (!mounted) return;
      final raw = e.toString();
      String? parsedGlobal;
      String? parsedCurrent;
      String? parsedNew;
      String? parsedConfirm;

      final jsonStart = raw.indexOf('{');
      if (jsonStart != -1) {
        try {
          final decoded =
              jsonDecode(raw.substring(jsonStart)) as Map<String, dynamic>;
          final errors = decoded['errors'];
          if (errors is Map) {
            if (errors['current_password'] is List &&
                (errors['current_password'] as List).isNotEmpty) {
              parsedCurrent = (errors['current_password'] as List).first
                  .toString();
            }
            if (errors['new_password'] is List &&
                (errors['new_password'] as List).isNotEmpty) {
              parsedNew = (errors['new_password'] as List).first.toString();
            }
            if (errors['new_password_confirmation'] is List &&
                (errors['new_password_confirmation'] as List).isNotEmpty) {
              parsedConfirm = (errors['new_password_confirmation'] as List)
                  .first
                  .toString();
            }
          }
          if (parsedCurrent == null &&
              parsedNew == null &&
              parsedConfirm == null) {
            parsedGlobal = decoded['message']?.toString();
          }
        } catch (_) {}
      }

      setState(() {
        _errCurrent = parsedCurrent;
        _errNew = parsedNew;
        _errConfirm = parsedConfirm;
        _globalError =
            (parsedCurrent == null &&
                parsedNew == null &&
                parsedConfirm == null)
            ? (parsedGlobal ??
                  'Terjadi kesalahan saat memperbarui kata sandi.')
            : null;
        _isSubmitting = false;
      });
    }
  }

  Widget _buildPasswordField({
    required String label,
    String? helperHint,
    required String placeholder,
    required TextEditingController controller,
    required bool obscure,
    required VoidCallback onToggleObscure,
    required ValueChanged<String> onChanged,
    String? errorText,
  }) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          crossAxisAlignment: WrapCrossAlignment.center,
          spacing: 4,
          children: [
            RichText(
              text: TextSpan(
                text: label,
                style: const TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: Color(0xFF0F172A),
                ),
                children: const [
                  TextSpan(
                    text: ' *',
                    style: TextStyle(color: Color(0xFFEF4444)),
                  ),
                ],
              ),
            ),
            if (helperHint != null)
              Text(
                helperHint,
                style: const TextStyle(
                  fontSize: 10.5,
                  color: Color(0xFF64748B),
                ),
              ),
          ],
        ),
        const SizedBox(height: 6),
        TextField(
          controller: controller,
          obscureText: obscure,
          onChanged: onChanged,
          style: const TextStyle(fontSize: 13, color: Color(0xFF0F172A)),
          decoration: InputDecoration(
            hintText: placeholder,
            hintStyle: const TextStyle(
              fontSize: 12.5,
              color: Color(0xFF94A3B8),
            ),
            filled: true,
            fillColor: Colors.white,
            isDense: true,
            contentPadding: const EdgeInsets.symmetric(
              horizontal: 12,
              vertical: 11,
            ),
            border: _border(
              errorText != null
                  ? const Color(0xFFEF4444)
                  : const Color(0xFFCBD5E1),
            ),
            enabledBorder: _border(
              errorText != null
                  ? const Color(0xFFEF4444)
                  : const Color(0xFFCBD5E1),
            ),
            focusedBorder: _border(
              errorText != null ? const Color(0xFFEF4444) : AppColors.primary,
              width: 1.5,
            ),
            suffixIcon: IconButton(
              icon: Icon(
                obscure
                    ? Icons.visibility_outlined
                    : Icons.visibility_off_outlined,
                size: 18,
                color: const Color(0xFF94A3B8),
              ),
              onPressed: onToggleObscure,
              splashRadius: 18,
            ),
          ),
        ),
        if (errorText != null) ...[
          const SizedBox(height: 4),
          Text(
            errorText,
            style: const TextStyle(
              fontSize: 11,
              color: Color(0xFFEF4444),
              height: 1.3,
            ),
          ),
        ],
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return Dialog(
      backgroundColor: Colors.white,
      surfaceTintColor: Colors.transparent,
      insetPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 400),
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              // Header
              Padding(
                padding: const EdgeInsets.fromLTRB(18, 16, 12, 14),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      width: 38,
                      height: 38,
                      decoration: BoxDecoration(
                        color: const Color(0xFFE3EEFF),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: const Icon(
                        Icons.verified_user_outlined,
                        color: AppColors.primary,
                        size: 20,
                      ),
                    ),
                    const SizedBox(width: 12),
                    const Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Keamanan Akun & Ganti Kata Sandi',
                            style: TextStyle(
                              fontSize: 14.5,
                              fontWeight: FontWeight.w700,
                              color: Color(0xFF0F172A),
                              height: 1.3,
                            ),
                          ),
                          SizedBox(height: 2),
                          Text(
                            'Perbarui kata sandi akun mahasiswa Anda secara berkala.',
                            style: TextStyle(
                              fontSize: 11.5,
                              color: Color(0xFF64748B),
                              height: 1.3,
                            ),
                          ),
                        ],
                      ),
                    ),
                    IconButton(
                      onPressed: _isSubmitting
                          ? null
                          : () => Navigator.of(context).pop(false),
                      icon: const Icon(
                        Icons.close_rounded,
                        size: 18,
                        color: Color(0xFF94A3B8),
                      ),
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(
                        minWidth: 28,
                        minHeight: 28,
                      ),
                    ),
                  ],
                ),
              ),
              const Divider(height: 1, color: Color(0xFFF1F5F9)),

              // Form Body
              Padding(
                padding: const EdgeInsets.fromLTRB(18, 16, 18, 18),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    if (_globalError != null) ...[
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 9,
                        ),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFEF2F2),
                          border: Border.all(color: const Color(0xFFFECACA)),
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: Text(
                          _globalError!,
                          style: const TextStyle(
                            fontSize: 11.5,
                            color: Color(0xFFDC2626),
                            height: 1.35,
                          ),
                        ),
                      ),
                      const SizedBox(height: 14),
                    ],
                    _buildPasswordField(
                      label: 'Kata Sandi Saat Ini',
                      placeholder: 'Masukkan kata sandi lama',
                      controller: _currentCtrl,
                      obscure: _obscureCurrent,
                      onToggleObscure: () =>
                          setState(() => _obscureCurrent = !_obscureCurrent),
                      onChanged: (_) => setState(() {
                        _errCurrent = null;
                        _globalError = null;
                      }),
                      errorText: _errCurrent,
                    ),
                    const SizedBox(height: 14),
                    _buildPasswordField(
                      label: 'Kata Sandi Baru',
                      helperHint: '(Minimal $_minPasswordLength karakter)',
                      placeholder: 'Masukkan kata sandi baru',
                      controller: _newCtrl,
                      obscure: _obscureNew,
                      onToggleObscure: () =>
                          setState(() => _obscureNew = !_obscureNew),
                      onChanged: (_) => setState(() {
                        _errNew = null;
                        _globalError = null;
                      }),
                      errorText: _errNew,
                    ),
                    const SizedBox(height: 14),
                    _buildPasswordField(
                      label: 'Konfirmasi Kata Sandi Baru',
                      placeholder: 'Ulangi kata sandi baru',
                      controller: _confirmCtrl,
                      obscure: _obscureConfirm,
                      onToggleObscure: () =>
                          setState(() => _obscureConfirm = !_obscureConfirm),
                      onChanged: (_) => setState(() {
                        _errConfirm = null;
                        _globalError = null;
                      }),
                      errorText: _errConfirm,
                    ),
                  ],
                ),
              ),

              // Footer
              Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 18,
                  vertical: 12,
                ),
                decoration: const BoxDecoration(
                  color: Color(0xFFF8FAFC),
                  border: Border(top: BorderSide(color: Color(0xFFF1F5F9))),
                  borderRadius: BorderRadius.vertical(
                    bottom: Radius.circular(16),
                  ),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.end,
                  children: [
                    OutlinedButton(
                      onPressed: _isSubmitting
                          ? null
                          : () => Navigator.of(context).pop(false),
                      style: OutlinedButton.styleFrom(
                        minimumSize: Size.zero,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 14,
                          vertical: 10,
                        ),
                        foregroundColor: const Color(0xFF475569),
                        backgroundColor: Colors.white,
                        side: const BorderSide(color: Color(0xFFCBD5E1)),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(8),
                        ),
                        textStyle: const TextStyle(
                          fontSize: 12.5,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                      child: const Text('Batal'),
                    ),
                    const SizedBox(width: 8),
                    ElevatedButton(
                      onPressed: _isSubmitting ? null : _submit,
                      style: ElevatedButton.styleFrom(
                        minimumSize: Size.zero,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 14,
                          vertical: 10,
                        ),
                        backgroundColor: AppColors.primary,
                        foregroundColor: Colors.white,
                        elevation: 0,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(8),
                        ),
                        textStyle: const TextStyle(
                          fontSize: 12.5,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          if (_isSubmitting) ...[
                            const SizedBox(
                              width: 13,
                              height: 13,
                              child: CircularProgressIndicator(
                                strokeWidth: 2,
                                color: Colors.white,
                              ),
                            ),
                            const SizedBox(width: 6),
                          ] else ...[
                            const Icon(Icons.check_rounded, size: 15),
                            const SizedBox(width: 5),
                          ],
                          const Text('Simpan Kata Sandi'),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
