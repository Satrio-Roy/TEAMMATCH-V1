import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:provider/provider.dart';
import '../../../../app/router.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_constants.dart';
import '../../../../core/network/api_service.dart';
import '../../../../core/widgets/app_button.dart';
import '../../../../core/widgets/app_smart_image.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../projects/presentation/providers/project_provider.dart';
import '../../domain/models/portfolio_item.dart';
import '../../domain/models/student_profile.dart';
import '../widgets/portfolio_card.dart';
import '../widgets/submit_portfolio_bottom_sheet.dart';
import '../providers/profile_provider.dart';

class EditProfileScreen extends StatefulWidget {
  final StudentProfile profile;
  final bool isEmbeddedInTab;

  const EditProfileScreen({
    super.key,
    required this.profile,
    this.isEmbeddedInTab = false,
  });

  @override
  State<EditProfileScreen> createState() => _EditProfileScreenState();
}

class _EditProfileScreenState extends State<EditProfileScreen> {
  final _formKey = GlobalKey<FormState>();
  late TextEditingController _bioController;
  late String _studyProgram;
  late double _selectedGpa;
  late String _availability;
  String? _avatarUrl;

  late List<String> _skills;
  late List<String> _portfolioLinks;
  late List<PortfolioItem> _portfolioItems;

  final _portfolioInputController = TextEditingController();

  bool _isSaving = false;

  static final List<double> _gpaOptions = List.generate(
    401,
    (i) => double.parse((i * 0.01).toStringAsFixed(2)),
  );

  static String _resolveStudyProgram(String? current) {
    if (current == null || current.isEmpty) return AppConstants.studyPrograms.first;
    if (AppConstants.studyPrograms.contains(current)) return current;

    final upper = current.toUpperCase();
    if (upper.contains('INFORMATIKA') ||
        upper.contains('REKAYASA PERANGKAT LUNAK') ||
        upper == 'TI') {
      return 'TRPL';
    }
    if (upper.contains('INTERNET') ||
        upper.contains('JARINGAN') ||
        upper.contains('TELEKOMUNIKASI')) {
      return 'TRI';
    }
    if (upper.contains('ELEKTRONIKA') ||
        upper.contains('KOMPUTER') ||
        upper.contains('ELEKTRO')) {
      return 'TRE';
    }
    if (upper.contains('MANAJEMEN') ||
        upper.contains('SISTEM INFORMASI') ||
        upper.contains('DKV')) {
      return 'MI';
    }
    return AppConstants.studyPrograms.first;
  }

  @override
  void initState() {
    super.initState();
    _bioController = TextEditingController(text: widget.profile.bio);

    _studyProgram = _resolveStudyProgram(widget.profile.studyProgram);

    final clampedGpa = widget.profile.gpa.clamp(0.0, 4.0);
    _selectedGpa = double.parse(clampedGpa.toStringAsFixed(2));

    _availability = AppConstants.availabilityOptions.contains(widget.profile.availability)
        ? widget.profile.availability
        : AppConstants.availabilityOptions.first;

    _avatarUrl = widget.profile.avatarUrl;
    _skills = List.from(widget.profile.skills);
    _portfolioLinks = List.from(widget.profile.portfolioLinks);
    _portfolioItems = List.from(widget.profile.portfolioItems);

    WidgetsBinding.instance.addPostFrameCallback((_) {
      _syncLatestProfileFromServer();
    });
  }

  Future<void> _syncLatestProfileFromServer() async {
    if (!mounted) return;
    AuthProvider? authProv;
    try {
      authProv = context.read<AuthProvider>();
    } catch (_) {
      return;
    }
    final fresh = await authProv.refreshCurrentProfile();
    if (!mounted || fresh == null || fresh.id != widget.profile.id) return;
    setState(() {
      _bioController.text = fresh.bio;
      if (AppConstants.studyPrograms.contains(fresh.studyProgram)) {
        _studyProgram = fresh.studyProgram;
      }
      final clampedGpa = fresh.gpa.clamp(0.0, 4.0);
      _selectedGpa = double.parse(clampedGpa.toStringAsFixed(2));
      if (AppConstants.availabilityOptions.contains(fresh.availability)) {
        _availability = fresh.availability;
      }
      _skills = List<String>.from(fresh.skills);
      _portfolioLinks = List<String>.from(fresh.portfolioLinks);
      _portfolioItems = List<PortfolioItem>.from(fresh.portfolioItems);
      if (fresh.avatarUrl != null && fresh.avatarUrl!.isNotEmpty) {
        _avatarUrl = fresh.avatarUrl;
      }
    });
  }

  @override
  void dispose() {
    _bioController.dispose();
    _portfolioInputController.dispose();
    super.dispose();
  }

  void _openAvatarPicker() {
    final urlController = TextEditingController(text: _avatarUrl ?? '');
    final sampleAvatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200',
    ];

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (ctx) => Padding(
        padding: EdgeInsets.only(
          left: 20,
          right: 20,
          top: 20,
          bottom: MediaQuery.of(ctx).viewInsets.bottom + 20,
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Center(
              child: Container(
                width: 44,
                height: 5,
                margin: const EdgeInsets.only(bottom: 12),
                decoration: BoxDecoration(
                  color: AppColors.border,
                  borderRadius: BorderRadius.circular(999),
                ),
              ),
            ),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Expanded(
                  child: Text(
                    'Foto Profil Mahasiswa',
                    style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.close),
                  onPressed: () => Navigator.of(ctx).pop(),
                ),
              ],
            ),
            const SizedBox(height: 12),

            // Tombol Utama: Upload dari Galeri HP
            SizedBox(
              width: double.infinity,
              child: ElevatedButton.icon(
                key: const Key('btn_pick_avatar_gallery'),
                icon: const Icon(Icons.photo_library_rounded, size: 20),
                label: const Text(
                  'Pilih Foto dari Galeri HP',
                  style: TextStyle(fontWeight: FontWeight.w700, fontSize: 14),
                ),
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.primary,
                  foregroundColor: Colors.white,
                  minimumSize: const Size(double.infinity, 48),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(14),
                  ),
                  elevation: 0,
                ),
                onPressed: () async {
                  try {
                    final picker = ImagePicker();
                    final picked = await picker.pickImage(
                      source: ImageSource.gallery,
                      maxWidth: 1024,
                      maxHeight: 1024,
                      imageQuality: 85,
                    );
                    if (picked != null) {
                      if (kIsWeb) {
                        final bytes = await picked.readAsBytes();
                        final uploadRes = await ApiService.uploadFile(
                          '/mahasiswa/${widget.profile.id}/avatar',
                          fileBytes: bytes,
                          fileName: picked.name,
                          fieldName: 'avatar',
                        );
                        if (uploadRes['success'] == true && uploadRes['avatar_url'] != null) {
                          setState(() => _avatarUrl = uploadRes['avatar_url'].toString());
                        } else if (uploadRes['data'] != null && uploadRes['data']['avatar_url'] != null) {
                          setState(() => _avatarUrl = uploadRes['data']['avatar_url'].toString());
                        } else {
                          setState(() => _avatarUrl = picked.path);
                        }
                      } else {
                        setState(() => _avatarUrl = picked.path);
                      }
                      if (ctx.mounted) Navigator.of(ctx).pop();
                    }
                  } catch (e) {
                    if (!mounted) return;
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(
                        content: Text('Gagal memilih gambar dari galeri: $e'),
                        backgroundColor: AppColors.error,
                      ),
                    );
                  }
                },
              ),
            ),
            const SizedBox(height: 16),
            const Row(
              children: [
                Expanded(child: Divider()),
                Padding(
                  padding: EdgeInsets.symmetric(horizontal: 10),
                  child: Text(
                    'ATAU OPSI LAIN',
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w600,
                      color: AppColors.textMuted,
                    ),
                  ),
                ),
                Expanded(child: Divider()),
              ],
            ),
            const SizedBox(height: 12),
            const Text(
              'Pilih dari avatar representatif:',
              style: TextStyle(fontSize: 13, color: AppColors.textMuted),
            ),
            const SizedBox(height: 10),
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: sampleAvatars.map((url) {
                  return GestureDetector(
                    onTap: () {
                      setState(() => _avatarUrl = url);
                      Navigator.of(ctx).pop();
                    },
                    child: Container(
                      margin: const EdgeInsets.only(right: 12),
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        border: Border.all(
                          color: _avatarUrl == url
                              ? AppColors.primary
                              : Colors.transparent,
                          width: 3,
                        ),
                      ),
                      child: CircleAvatar(
                        radius: 26,
                        backgroundImage: NetworkImage(url),
                        onBackgroundImageError: (err, st) {},
                      ),
                    ),
                  );
                }).toList(),
              ),
            ),
            const SizedBox(height: 20),
            const Text(
              'Atau masukkan URL foto / gambar:',
              style: TextStyle(fontSize: 13, color: AppColors.textMuted),
            ),
            const SizedBox(height: 8),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: urlController,
                    decoration: const InputDecoration(
                      hintText: 'https://...',
                      border: OutlineInputBorder(),
                      contentPadding: EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 10,
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                ElevatedButton(
                  style: ElevatedButton.styleFrom(
                    minimumSize: const Size(0, 44),
                  ),
                  onPressed: () {
                    final trimmed = urlController.text.trim();
                    setState(
                      () => _avatarUrl = trimmed.isEmpty ? null : trimmed,
                    );
                    Navigator.of(ctx).pop();
                  },
                  child: const Text('Terapkan'),
                ),
              ],
            ),
            if (_avatarUrl != null && _avatarUrl!.isNotEmpty) ...[
              const SizedBox(height: 14),
              Center(
                child: TextButton.icon(
                  onPressed: () {
                    setState(() => _avatarUrl = null);
                    Navigator.of(ctx).pop();
                  },
                  icon: const Icon(
                    Icons.delete_outline,
                    color: AppColors.error,
                  ),
                  label: const Text(
                    'Hapus Foto Profil',
                    style: TextStyle(color: AppColors.error),
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  void _openSkillMultiSelect() {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (ctx) {
        return StatefulBuilder(
          builder: (context, setModalState) {
            return SafeArea(
              child: Container(
                constraints: BoxConstraints(
                  maxHeight: MediaQuery.of(ctx).size.height * 0.75,
                ),
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Center(
                      child: Container(
                        width: 44,
                        height: 5,
                        margin: const EdgeInsets.only(bottom: 12),
                        decoration: BoxDecoration(
                          color: AppColors.border,
                          borderRadius: BorderRadius.circular(999),
                        ),
                      ),
                    ),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Expanded(
                          child: Text(
                            'Pilih Keahlian (Multi-select)',
                            style: TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.bold,
                              color: AppColors.textPrimary,
                            ),
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                        IconButton(
                          icon: const Icon(Icons.close),
                          onPressed: () => Navigator.of(ctx).pop(),
                        ),
                      ],
                    ),
                    const Text(
                      'Pilih satu atau lebih keahlian resmi berikut:',
                      style: TextStyle(fontSize: 12.5, color: AppColors.textMuted),
                    ),
                    const SizedBox(height: 12),
                    Flexible(
                      child: ListView.separated(
                        shrinkWrap: true,
                        itemCount: AppConstants.allowedSkills.length,
                        separatorBuilder: (_, _) => const Divider(height: 1),
                        itemBuilder: (context, index) {
                          final skill = AppConstants.allowedSkills[index];
                          final isSelected = _skills.contains(skill);
                          return CheckboxListTile(
                            key: Key('skill_checkbox_$skill'),
                            value: isSelected,
                            title: Text(
                              skill,
                              style: TextStyle(
                                fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                                color: isSelected ? AppColors.primary : AppColors.textPrimary,
                              ),
                            ),
                            activeColor: AppColors.primary,
                            dense: true,
                            onChanged: (bool? checked) {
                              setState(() {
                                if (checked == true) {
                                  if (!_skills.contains(skill)) {
                                    _skills.add(skill);
                                  }
                                } else {
                                  _skills.remove(skill);
                                }
                              });
                              setModalState(() {});
                            },
                          );
                        },
                      ),
                    ),
                    const SizedBox(height: 12),
                    SizedBox(
                      width: double.infinity,
                      child: AppButton(
                        label: 'Selesai (${_skills.length} Dipilih)',
                        onPressed: () => Navigator.of(ctx).pop(),
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        );
      },
    );
  }

  void _openAddPortfolioDialog() {
    SubmitPortfolioBottomSheet.show(
      context,
      title: 'Tambah Sertifikat (PDF)',
      onSubmit: (newItem) {
        setState(() {
          _portfolioItems.add(newItem);
          if (newItem.link != null &&
              newItem.link!.isNotEmpty &&
              !_portfolioLinks.contains(newItem.link!)) {
            _portfolioLinks.add(newItem.link!);
          }
        });
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text(
              'Sertifikat PDF berhasil ditambahkan ke daftar profil.',
            ),
            backgroundColor: AppColors.primary,
          ),
        );
      },
    );
  }

  void _addPortfolio() {
    final text = _portfolioInputController.text.trim();
    if (text.isNotEmpty && !_portfolioLinks.contains(text)) {
      setState(() {
        _portfolioLinks.add(text);
        _portfolioInputController.clear();
      });
    }
  }

  Future<void> _saveProfile() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isSaving = true);

    final updated = widget.profile.copyWith(
      bio: _bioController.text.trim(),
      studyProgram: _studyProgram,
      gpa: _selectedGpa,
      availability: _availability,
      skills: _skills,
      interests: widget.profile.interests,
      portfolioLinks: _portfolioLinks,
      portfolioItems: _portfolioItems,
      avatarUrl: _avatarUrl,
    );

    final profileProv = context.read<ProfileProvider>();
    final authProv = context.read<AuthProvider>();

    final savedProfile = await profileProv.updateProfile(updated);

    if (!mounted) return;
    setState(() => _isSaving = false);

    if (savedProfile != null) {
      authProv.updateCurrentProfile(savedProfile);
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Profil berhasil diperbarui!'),
          backgroundColor: AppColors.success,
        ),
      );
      if (!widget.isEmbeddedInTab) {
        Navigator.of(context).pop();
      }
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(profileProv.errorMessage ?? 'Gagal menyimpan profil'),
          backgroundColor: AppColors.error,
        ),
      );
    }
  }

  // ─── Helper: styled card container ───────────────────────────────────────
  Widget _card({required Widget child, EdgeInsetsGeometry? padding}) {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(bottom: 16),
      padding: padding ?? const EdgeInsets.all(18),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: const Color(0xFFE2E8F0)),
        boxShadow: const [
          BoxShadow(
            color: Color(0x0A0F172A),
            blurRadius: 16,
            offset: Offset(0, 4),
            spreadRadius: -2,
          ),
        ],
      ),
      child: child,
    );
  }

  // ─── Helper: section label ────────────────────────────────────────────────
  Widget _label(String text) => Padding(
        padding: const EdgeInsets.only(bottom: 8),
        child: Text(
          text,
          style: const TextStyle(
            fontSize: 13.5,
            fontWeight: FontWeight.w700,
            color: Color(0xFF0F172A),
          ),
        ),
      );

  // ─── Helper: styled dropdown decoration ──────────────────────────────────
  InputDecoration _dropdownDecoration() => InputDecoration(
        filled: true,
        fillColor: const Color(0xFFF8FAFC),
        contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: Color(0xFFE2E8F0)),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: Color(0xFFE2E8F0)),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: Color(0xFF2563EB), width: 1.5),
        ),
        suffixIcon: const Icon(Icons.keyboard_arrow_down_rounded,
            color: Color(0xFF64748B)),
      );

  // ─── Helper: skill chip ───────────────────────────────────────────────────
  Widget _skillChip(String label) {
    return Container(
      margin: const EdgeInsets.only(right: 8, bottom: 8),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: const Color(0xFFEAF1FF),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: const Color(0xFF2563EB).withValues(alpha: 0.3)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            label,
            style: const TextStyle(
              fontSize: 13,
              color: Color(0xFF2563EB),
              fontWeight: FontWeight.w500,
            ),
          ),
          const SizedBox(width: 6),
          GestureDetector(
            onTap: () => setState(() => _skills.remove(label)),
            child: const Icon(Icons.close, size: 14, color: Color(0xFF2563EB)),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFEAF1FF),
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        surfaceTintColor: Colors.transparent,
        automaticallyImplyLeading: false,
        leading: widget.isEmbeddedInTab
            ? null
            : IconButton(
                icon: const Icon(Icons.arrow_back_ios_new_rounded,
                    size: 20, color: Color(0xFF0F172A)),
                onPressed: () => Navigator.of(context).pop(),
              ),
        title: const Text(
          'Edit Profil Mahasiswa',
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w700,
            color: Color(0xFF0F172A),
          ),
        ),
        centerTitle: false,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(16, 20, 16, 32),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // ── 1. Avatar ───────────────────────────────────────────────
              Center(
                child: Column(
                  children: [
                    Stack(
                      children: [
                        CircleAvatar(
                          radius: 46,
                          backgroundColor: const Color(0xFFEAF1FF),
                          backgroundImage:
                              _avatarUrl != null && _avatarUrl!.isNotEmpty
                              ? AppImageHelper.getImageProvider(_avatarUrl!)
                              : null,
                          onBackgroundImageError:
                              _avatarUrl != null && _avatarUrl!.isNotEmpty
                              ? (err, st) {}
                              : null,
                          child: (_avatarUrl == null ||
                                  _avatarUrl!.isEmpty ||
                                  AppImageHelper.getImageProvider(_avatarUrl) ==
                                      null)
                              ? Text(
                                  widget.profile.fullName.isNotEmpty
                                      ? widget.profile.fullName[0].toUpperCase()
                                      : 'M',
                                  style: const TextStyle(
                                    fontSize: 36,
                                    fontWeight: FontWeight.bold,
                                    color: Color(0xFF2563EB),
                                  ),
                                )
                              : null,
                        ),
                        Positioned(
                          bottom: 0,
                          right: 0,
                          child: GestureDetector(
                            onTap: _openAvatarPicker,
                            child: Container(
                              width: 30,
                              height: 30,
                              decoration: const BoxDecoration(
                                color: Color(0xFF2563EB),
                                shape: BoxShape.circle,
                              ),
                              child: const Icon(Icons.camera_alt_rounded,
                                  size: 16, color: Colors.white),
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 10),
                    GestureDetector(
                      onTap: _openAvatarPicker,
                      child: const Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Icon(Icons.camera_alt_outlined,
                              size: 15, color: Color(0xFF2563EB)),
                          SizedBox(width: 4),
                          Text(
                            'Upload Foto Profil',
                            style: TextStyle(
                              fontSize: 13,
                              color: Color(0xFF2563EB),
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 20),

              // ── 2. Bio / Deskripsi Diri ──────────────────────────────────
              _card(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    _label('Bio / Deskripsi Diri'),
                    TextFormField(
                      controller: _bioController,
                      maxLines: 4,
                      style: const TextStyle(fontSize: 13, color: Color(0xFF0F172A)),
                      decoration: InputDecoration(
                        hintText: 'Ceritakan keahlian dan motivasi proyek Anda...',
                        hintStyle: const TextStyle(
                            fontSize: 13, color: Color(0xFF94A3B8)),
                        filled: true,
                        fillColor: const Color(0xFFF8FAFC),
                        contentPadding: const EdgeInsets.all(14),
                        border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide: const BorderSide(color: Color(0xFFE5E9F2)),
                        ),
                        enabledBorder: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide: const BorderSide(color: Color(0xFFE5E9F2)),
                        ),
                        focusedBorder: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide: const BorderSide(
                              color: Color(0xFF2563EB), width: 1.5),
                        ),
                      ),
                      validator: (val) {
                        if (val == null || val.trim().isEmpty) {
                          return 'Bio tidak boleh kosong';
                        }
                        return null;
                      },
                    ),
                  ],
                ),
              ),

              // ── 3. Jurusan Prodi ─────────────────────────────────────────
              _card(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    _label('Prodi'),
                    DropdownButtonFormField<String>(
                      key: const Key('dropdown_study_program'),
                      initialValue: _studyProgram,
                      isExpanded: true,
                      decoration: _dropdownDecoration(),
                      items: AppConstants.studyPrograms.map((prog) {
                        return DropdownMenuItem<String>(
                          value: prog,
                          child: Text(
                            AppConstants.getStudyProgramLabel(prog),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(
                              fontSize: 13,
                              color: Color(0xFF0F172A),
                            ),
                          ),
                        );
                      }).toList(),
                      onChanged: (val) {
                        if (val != null) setState(() => _studyProgram = val);
                      },
                      validator: (val) =>
                          val == null || val.isEmpty
                              ? 'Program studi wajib dipilih'
                              : null,
                    ),
                  ],
                ),
              ),

              // ── 4. IPK ───────────────────────────────────────────────────
              _card(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    _label('Indeks Prestasi Kumulatif (IPK)'),
                    DropdownButtonFormField<double>(
                      key: const Key('dropdown_gpa'),
                      initialValue: _selectedGpa,
                      isExpanded: true,
                      menuMaxHeight: 320,
                      decoration: _dropdownDecoration(),
                      items: _gpaOptions.map((gpa) {
                        return DropdownMenuItem<double>(
                          value: gpa,
                          child: Text(gpa.toStringAsFixed(2),
                              style: const TextStyle(
                                  fontSize: 13, color: Color(0xFF0F172A))),
                        );
                      }).toList(),
                      onChanged: (val) {
                        if (val != null) setState(() => _selectedGpa = val);
                      },
                      validator: (val) {
                        if (val == null) return 'IPK wajib dipilih';
                        if (val < 0.0 || val > 4.0) {
                          return 'IPK harus di antara 0.00 - 4.00';
                        }
                        return null;
                      },
                    ),
                  ],
                ),
              ),

              // ── 5. Status Ketersediaan ───────────────────────────────────
              _card(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    _label('Status Ketersediaan Kolaborasi'),
                    DropdownButtonFormField<String>(
                      key: const Key('dropdown_availability'),
                      initialValue: _availability,
                      isExpanded: true,
                      decoration: _dropdownDecoration(),
                      items: AppConstants.availabilityOptions.map((opt) {
                        final lower = opt.toLowerCase();
                        final dotColor = lower.contains('sibuk') || lower.contains('penuh')
                            ? const Color(0xFFEF4444)
                            : lower.contains('terbatas')
                                ? const Color(0xFFF59E0B)
                                : const Color(0xFF16A34A);
                        return DropdownMenuItem<String>(
                          value: opt,
                          child: Row(
                            children: [
                              Container(
                                width: 8,
                                height: 8,
                                decoration: BoxDecoration(
                                  color: dotColor,
                                  shape: BoxShape.circle,
                                ),
                              ),
                              const SizedBox(width: 8),
                              Text(
                                opt,
                                style: const TextStyle(
                                  fontSize: 13,
                                  fontWeight: FontWeight.w600,
                                  color: Color(0xFF0F172A),
                                ),
                              ),
                            ],
                          ),
                        );
                      }).toList(),
                      onChanged: (val) {
                        if (val != null) setState(() => _availability = val);
                      },
                    ),
                  ],
                ),
              ),

              // ── 6. Keahlian (Skills) ─────────────────────────────────────
              _card(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    _label('Keahlian (Skills)'),
                    // Trigger dropdown
                    GestureDetector(
                      key: const Key('dropdown_multi_select_skill'),
                      onTap: _openSkillMultiSelect,
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 14, vertical: 14),
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.circular(16),
                          border:
                              Border.all(color: const Color(0xFFE5E9F2)),
                        ),
                        child: Row(
                          children: [
                            Expanded(
                              child: Text(
                                _skills.isEmpty
                                    ? 'Pilih keahlian...'
                                    : '${_skills.length} Keahlian Dipilih',
                                style: TextStyle(
                                  fontSize: 13,
                                  color: _skills.isEmpty
                                      ? const Color(0xFF94A3B8)
                                      : const Color(0xFF0F172A),
                                ),
                              ),
                            ),
                            const Icon(Icons.keyboard_arrow_down_rounded,
                                color: Color(0xFF64748B)),
                          ],
                        ),
                      ),
                    ),
                    if (_skills.isNotEmpty) ...[
                      const SizedBox(height: 12),
                      Wrap(
                        children: _skills
                            .map((s) => _skillChip(s))
                            .toList(),
                      ),
                    ],
                  ],
                ),
              ),

              // ── 7. Portofolio & Sertifikat ───────────────────────────────
              _card(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Text(
                          'Portofolio & Sertifikat',
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFF0F172A),
                          ),
                        ),
                        GestureDetector(
                          key: const Key('btn_add_portfolio_certificate'),
                          onTap: _openAddPortfolioDialog,
                          child: const Row(
                            children: [
                              Icon(Icons.add_rounded,
                                  size: 16, color: Color(0xFF2563EB)),
                              SizedBox(width: 4),
                              Text(
                                'Tambah',
                                style: TextStyle(
                                  fontSize: 13,
                                  color: Color(0xFF2563EB),
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 4),
                    const Text(
                      'Unggah foto bukti sertifikat, karya, atau piagam lomba\nlengkap dengan keterangan deskripsinya.',
                      style: TextStyle(
                        fontSize: 12,
                        color: Color(0xFF64748B),
                      ),
                    ),
                    if (_portfolioItems.isNotEmpty) ...[
                      const SizedBox(height: 12),
                      Column(
                        children: _portfolioItems.map((item) {
                          return PortfolioCard(
                            item: item,
                            onDelete: () =>
                                setState(() => _portfolioItems.remove(item)),
                          );
                        }).toList(),
                      ),
                    ],
                  ],
                ),
              ),

              // ── 8. Atau Tambah Tautan ─────────────────────────────────────
              _card(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    _label('Atau Tambah Tautan'),
                    Row(
                      children: [
                        Expanded(
                          child: Container(
                            height: 48,
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(16),
                              border: Border.all(
                                  color: const Color(0xFFE5E9F2)),
                            ),
                            child: TextField(
                              controller: _portfolioInputController,
                              keyboardType: TextInputType.url,
                              style: const TextStyle(
                                  fontSize: 13, color: Color(0xFF0F172A)),
                              decoration: const InputDecoration(
                                hintText: 'https://github.com/username...',
                                hintStyle: TextStyle(
                                    fontSize: 13,
                                    color: Color(0xFF94A3B8)),
                                border: InputBorder.none,
                                contentPadding: EdgeInsets.symmetric(
                                    horizontal: 14, vertical: 14),
                              ),
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        GestureDetector(
                          onTap: _addPortfolio,
                          child: Container(
                            height: 48,
                            padding: const EdgeInsets.symmetric(
                                horizontal: 16),
                            decoration: BoxDecoration(
                              color: const Color(0xFF2563EB),
                              borderRadius: BorderRadius.circular(16),
                            ),
                            child: const Center(
                              child: Text(
                                '+ Tambah',
                                style: TextStyle(
                                  fontSize: 13,
                                  color: Colors.white,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
                    if (_portfolioLinks
                        .any((l) => !_portfolioItems.any((i) => i.link == l)))
                      ..._portfolioLinks
                          .where(
                              (l) => !_portfolioItems.any((i) => i.link == l))
                          .map(
                            (link) => Container(
                              margin: const EdgeInsets.only(top: 8),
                              padding: const EdgeInsets.symmetric(
                                  horizontal: 12, vertical: 8),
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(10),
                                border: Border.all(
                                    color: const Color(0xFFE5E9F2)),
                              ),
                              child: Row(
                                children: [
                                  const Icon(Icons.link_rounded,
                                      size: 16,
                                      color: Color(0xFF2563EB)),
                                  const SizedBox(width: 8),
                                  Expanded(
                                    child: Text(
                                      link,
                                      style: const TextStyle(
                                          fontSize: 12,
                                          color: Color(0xFF0F172A)),
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                    ),
                                  ),
                                  GestureDetector(
                                    onTap: () => setState(
                                        () => _portfolioLinks.remove(link)),
                                    child: const Icon(
                                        Icons.close_rounded,
                                        size: 16,
                                        color: Color(0xFF64748B)),
                                  ),
                                ],
                              ),
                            ),
                          ),
                  ],
                ),
              ),

              // ── Proyek yang Disimpan Card ───────────────────────────
              Consumer<ProjectProvider>(
                builder: (context, projectProv, _) {
                  final count = projectProv.savedProjects.length;
                  return _card(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.all(8),
                                  decoration: BoxDecoration(
                                    color: const Color(0xFFEFF6FF),
                                    borderRadius: BorderRadius.circular(10),
                                  ),
                                  child: const Icon(
                                    Icons.bookmark_rounded,
                                    size: 18,
                                    color: Color(0xFF2563EB),
                                  ),
                                ),
                                const SizedBox(width: 10),
                                Text(
                                  'Proyek Tersimpan ($count)',
                                  style: const TextStyle(
                                    fontSize: 14,
                                    fontWeight: FontWeight.w700,
                                    color: Color(0xFF0F172A),
                                  ),
                                ),
                              ],
                            ),
                            TextButton.icon(
                              onPressed: () {
                                Navigator.of(context).pushNamed(
                                  AppRoutes.myProjects,
                                  arguments: 2,
                                );
                              },
                              icon: const Icon(Icons.arrow_forward_rounded, size: 16),
                              label: const Text('Buka'),
                              style: TextButton.styleFrom(
                                foregroundColor: const Color(0xFF2563EB),
                                padding: const EdgeInsets.symmetric(horizontal: 10),
                                visualDensity: VisualDensity.compact,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 6),
                        const Text(
                          'Daftar lowongan proyek favorit yang telah Anda tandai untuk dipantau atau dilamar.',
                          style: TextStyle(
                            fontSize: 12,
                            color: Color(0xFF64748B),
                            height: 1.4,
                          ),
                        ),
                      ],
                    ),
                  );
                },
              ),

              // ── 9. Tombol Simpan & Batal ─────────────────────────────────
              SizedBox(
                width: double.infinity,
                height: 52,
                child: DecoratedBox(
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(14),
                    boxShadow: const [
                      BoxShadow(
                        color: Color(0x332563EB),
                        blurRadius: 12,
                        offset: Offset(0, 4),
                      ),
                    ],
                  ),
                  child: ElevatedButton(
                    onPressed: _isSaving ? null : _saveProfile,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF2563EB),
                      disabledBackgroundColor:
                          const Color(0xFF2563EB).withValues(alpha: 0.6),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(14),
                      ),
                      elevation: 0,
                    ),
                    child: _isSaving
                        ? const SizedBox(
                            width: 20,
                            height: 20,
                            child: CircularProgressIndicator(
                              color: Colors.white,
                              strokeWidth: 2,
                            ),
                          )
                        : const Text(
                            'Simpan Perubahan',
                            style: TextStyle(
                              fontSize: 15,
                              fontWeight: FontWeight.w700,
                              color: Colors.white,
                            ),
                          ),
                  ),
                ),
              ),
              if (!widget.isEmbeddedInTab) ...[
                const SizedBox(height: 10),
                SizedBox(
                  width: double.infinity,
                  height: 48,
                  child: OutlinedButton(
                    onPressed: _isSaving ? null : () => Navigator.of(context).pop(),
                    style: OutlinedButton.styleFrom(
                      foregroundColor: const Color(0xFF64748B),
                      side: const BorderSide(color: Color(0xFFCBD5E1)),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(14),
                      ),
                    ),
                    child: const Text(
                      'Batal',
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ),
              ],
              const SizedBox(height: 48),
            ],
          ),
        ),
      ),
    );
  }
}
