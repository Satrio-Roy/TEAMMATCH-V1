import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/widgets/app_button.dart';
import '../../../../core/widgets/app_smart_image.dart';
import '../../../../core/widgets/app_text_field.dart';
import '../../domain/models/portfolio_item.dart';

class SubmitPortfolioBottomSheet extends StatefulWidget {
  final String title;
  final Function(PortfolioItem item) onSubmit;

  const SubmitPortfolioBottomSheet({
    super.key,
    this.title = 'Upload Sertifikat / Portofolio',
    required this.onSubmit,
  });

  static Future<void> show(
    BuildContext context, {
    String title = 'Upload Sertifikat / Portofolio',
    required Function(PortfolioItem item) onSubmit,
  }) {
    return showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) => SubmitPortfolioBottomSheet(
        title: title,
        onSubmit: onSubmit,
      ),
    );
  }

  @override
  State<SubmitPortfolioBottomSheet> createState() =>
      _SubmitPortfolioBottomSheetState();
}

class _SubmitPortfolioBottomSheetState
    extends State<SubmitPortfolioBottomSheet> {
  final _titleController = TextEditingController();
  final _descController = TextEditingController();
  final _linkController = TextEditingController();

  DateTime _selectedDate = DateTime.now();
  String? _selectedImageUrl;
  String? _selectedFileName;

  final List<Map<String, String>> _sampleCertificates = const [
    {
      'label': 'Sertifikat Prestasi',
      'badge': 'Lomba',
      'title': 'Sertifikat Juara 1 Gemastik Pemrograman Aplikasi',
      'desc':
          'Pencapaian Juara 1 Kategori Pengembangan Perangkat Lunak tingkat Nasional.',
      'url':
          'https://images.unsplash.com/photo-1589330694653-dad6ef0140be?w=600',
    },
    {
      'label': 'Sertifikat Kursus',
      'badge': 'Kompetensi',
      'title': 'Sertifikat Google Associate Android Developer',
      'desc':
          'Sertifikasi kompetensi resmi Google Developers untuk rekayasa aplikasi Android modern.',
      'url':
          'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600',
    },
    {
      'label': 'Sertifikat Kelulusan',
      'badge': 'Profesi',
      'title': 'Sertifikat Professional Scrum Master I',
      'desc':
          'Sertifikasi penguasaan kerangka kerja Agile dan Scrum tingkat internasional dari Scrum.org.',
      'url':
          'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600',
    },
  ];

  @override
  void dispose() {
    _titleController.dispose();
    _descController.dispose();
    _linkController.dispose();
    super.dispose();
  }

  Future<void> _pickImageFromGallery() async {
    try {
      final picker = ImagePicker();
      final picked = await picker.pickImage(
        source: ImageSource.gallery,
        maxWidth: 1920,
        maxHeight: 1920,
        imageQuality: 85,
      );
      if (picked != null) {
        setState(() {
          _selectedImageUrl = picked.path;
          _selectedFileName = picked.name;
        });
      }
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text('Gagal memilih foto: $e'),
          backgroundColor: AppColors.error,
        ),
      );
    }
  }

  Future<void> _pickDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _selectedDate,
      firstDate: DateTime(2020),
      lastDate: DateTime.now().add(const Duration(days: 365)),
      helpText: 'Pilih Tanggal Sertifikat / Terbit',
    );
    if (picked != null) {
      setState(() {
        _selectedDate = picked;
      });
    }
  }

  void _selectSample(Map<String, String> sample) {
    setState(() {
      _selectedImageUrl = sample['url'];
      _selectedFileName = '${sample['label']}.jpg';
      if (_titleController.text.trim().isEmpty) {
        _titleController.text = sample['title']!;
      }
      if (_descController.text.trim().isEmpty) {
        _descController.text = sample['desc']!;
      }
    });
  }

  void _handleSubmit() {
    final title = _titleController.text.trim();
    final desc = _descController.text.trim();
    final link = _linkController.text.trim();

    if (title.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Judul sertifikat / portofolio wajib diisi'),
          backgroundColor: AppColors.error,
        ),
      );
      return;
    }

    if (desc.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Keterangan / deskripsi kontribusi wajib diisi'),
          backgroundColor: AppColors.error,
        ),
      );
      return;
    }

    final finalImage =
        _selectedImageUrl ?? _sampleCertificates.first['url']!;

    final newItem = PortfolioItem(
      id: 'cert-${DateTime.now().millisecondsSinceEpoch}',
      title: title,
      description: desc,
      imageUrl: finalImage,
      link: link.isNotEmpty ? link : null,
      date: _selectedDate,
      verificationStatus: 'pending',
      reviewerNotes:
          'Menunggu peninjauan & verifikasi oleh Dosen Koordinator PJBL.',
    );

    widget.onSubmit(newItem);
    Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    final mediaQuery = MediaQuery.of(context);
    final formattedDate =
        '${_selectedDate.year}-${_selectedDate.month.toString().padLeft(2, '0')}-${_selectedDate.day.toString().padLeft(2, '0')}';

    return Container(
      constraints: BoxConstraints(
        maxHeight: mediaQuery.size.height * 0.90,
      ),
      decoration: const BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Drag handle
          Center(
            child: Container(
              width: 44,
              height: 4.5,
              margin: const EdgeInsets.only(top: 10, bottom: 8),
              decoration: BoxDecoration(
                color: const Color(0xFFCBD5E1),
                borderRadius: BorderRadius.circular(999),
              ),
            ),
          ),

          // 1. Header (Identik Web)
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 6),
            child: Row(
              children: [
                Container(
                  width: 42,
                  height: 42,
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(
                      colors: [Color(0xFF2563EB), Color(0xFF1D4ED8)],
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                    ),
                    borderRadius: BorderRadius.circular(12),
                    boxShadow: const [
                      BoxShadow(
                        color: Color(0x332563EB),
                        blurRadius: 8,
                        offset: Offset(0, 3),
                      ),
                    ],
                  ),
                  child: const Icon(
                    Icons.card_membership_rounded,
                    color: Colors.white,
                    size: 22,
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        widget.title,
                        style: const TextStyle(
                          fontSize: 16.5,
                          fontWeight: FontWeight.w800,
                          color: Color(0xFF0F172A),
                          letterSpacing: -0.3,
                        ),
                      ),
                      const SizedBox(height: 2),
                      const Text(
                        'Unggah bukti foto dokumen untuk diverifikasi langsung oleh Dosen PJBL',
                        style: TextStyle(
                          fontSize: 11.5,
                          color: Color(0xFF64748B),
                        ),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ],
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.close, color: Color(0xFF64748B)),
                  onPressed: () => Navigator.of(context).pop(),
                  padding: EdgeInsets.zero,
                  constraints: const BoxConstraints(),
                ),
              ],
            ),
          ),
          const Divider(height: 1, color: Color(0xFFE2E8F0)),

          // 2. Scrollable Body
          Flexible(
            child: SingleChildScrollView(
              padding: EdgeInsets.only(
                left: 18,
                right: 18,
                top: 14,
                bottom: mediaQuery.viewInsets.bottom + 20,
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Blue Info Callout (SPK SAW C5) - Identik Web
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: const Color(0xFFEFF6FF),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: const Color(0xFFBFDBFE)),
                    ),
                    child: const Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Icon(
                          Icons.check_circle_outline_rounded,
                          size: 18,
                          color: Color(0xFF2563EB),
                        ),
                        SizedBox(width: 10),
                        Expanded(
                          child: Text(
                            'Portofolio yang telah disetujui (ACC) oleh Dosen akan mendapatkan lencana ✓ Terverifikasi Dosen dan mendongkrak bobot kriteria C5 (1.00) pada sistem rekomendasi tim SPK SAW.',
                            style: TextStyle(
                              fontSize: 12,
                              color: Color(0xFF1E40AF),
                              height: 1.4,
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 14),

                  // Field 1: Judul
                  AppTextField(
                    label: 'Judul Sertifikat / Portofolio *',
                    hint: 'Contoh: Sertifikat Juara 1 Gemastik UI/UX',
                    controller: _titleController,
                  ),
                  const SizedBox(height: 14),

                  // Field 2: Deskripsi
                  AppTextField(
                    label: 'Keterangan / Deskripsi *',
                    hint:
                        'Deskripsikan pencapaian, peran, atau isi sertifikat...',
                    controller: _descController,
                    maxLines: 3,
                  ),
                  const SizedBox(height: 14),

                  // Field 3: Tautan Kredensial (Opsional)
                  AppTextField(
                    label: 'Tautan Kredensial / Karya (Opsional)',
                    hint:
                        'https://credentials.example.com atau link figma / github',
                    controller: _linkController,
                    keyboardType: TextInputType.url,
                    prefixIcon: const Icon(
                      Icons.link_rounded,
                      size: 20,
                      color: Color(0xFF64748B),
                    ),
                  ),
                  const SizedBox(height: 14),

                  // Field 4: Tanggal Sertifikat / Terbit
                  const Text(
                    'Tanggal Sertifikat / Terbit',
                    style: TextStyle(
                      fontSize: 12.5,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF0F172A),
                    ),
                  ),
                  const SizedBox(height: 6),
                  InkWell(
                    onTap: _pickDate,
                    borderRadius: BorderRadius.circular(12),
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 14,
                        vertical: 12,
                      ),
                      decoration: BoxDecoration(
                        color: const Color(0xFFF8FAFC),
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: const Color(0xFFE2E8F0)),
                      ),
                      child: Row(
                        children: [
                          const Icon(
                            Icons.calendar_today_rounded,
                            size: 18,
                            color: Color(0xFF64748B),
                          ),
                          const SizedBox(width: 10),
                          Text(
                            formattedDate,
                            style: const TextStyle(
                              fontSize: 13.5,
                              fontWeight: FontWeight.w600,
                              color: Color(0xFF0F172A),
                            ),
                          ),
                          const Spacer(),
                          const Text(
                            'Ubah Tanggal',
                            style: TextStyle(
                              fontSize: 11.5,
                              fontWeight: FontWeight.w700,
                              color: Color(0xFF2563EB),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),

                  // Field 5: Pilih Foto Sertifikat / Bukti: (Dropzone Style)
                  const Text(
                    'Pilih Foto Sertifikat / Bukti:',
                    style: TextStyle(
                      fontSize: 12.5,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF0F172A),
                    ),
                  ),
                  const SizedBox(height: 8),

                  if (_selectedImageUrl != null &&
                      _selectedImageUrl!.isNotEmpty) ...[
                    // Preview Gambar Terpilih
                    Container(
                      width: double.infinity,
                      decoration: BoxDecoration(
                        color: const Color(0xFFF8FAFC),
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(
                          color: const Color(0xFFBFDBFE),
                          width: 1.5,
                        ),
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          Stack(
                            alignment: Alignment.topRight,
                            children: [
                              AppSmartImage(
                                imageSource: _selectedImageUrl,
                                height: 160,
                                width: double.infinity,
                                fit: BoxFit.cover,
                              ),
                              Positioned(
                                top: 8,
                                right: 8,
                                child: CircleAvatar(
                                  radius: 16,
                                  backgroundColor: Colors.black54,
                                  child: IconButton(
                                    padding: EdgeInsets.zero,
                                    icon: const Icon(
                                      Icons.close,
                                      color: Colors.white,
                                      size: 18,
                                    ),
                                    onPressed: () {
                                      setState(() {
                                        _selectedImageUrl = null;
                                        _selectedFileName = null;
                                      });
                                    },
                                  ),
                                ),
                              ),
                            ],
                          ),
                          Padding(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 12,
                              vertical: 10,
                            ),
                            child: Row(
                              children: [
                                const Icon(
                                  Icons.image_rounded,
                                  size: 18,
                                  color: Color(0xFF2563EB),
                                ),
                                const SizedBox(width: 8),
                                Expanded(
                                  child: Text(
                                    _selectedFileName ?? 'Foto Sertifikat Terpilih',
                                    style: const TextStyle(
                                      fontSize: 12.5,
                                      fontWeight: FontWeight.w600,
                                      color: Color(0xFF0F172A),
                                    ),
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                ),
                                OutlinedButton(
                                  key: const Key('btn_pick_portfolio_gallery'),
                                  onPressed: _pickImageFromGallery,
                                  style: OutlinedButton.styleFrom(
                                    padding: const EdgeInsets.symmetric(
                                      horizontal: 10,
                                      vertical: 4,
                                    ),
                                    minimumSize: const Size(0, 30),
                                    side: const BorderSide(
                                      color: Color(0xFF2563EB),
                                    ),
                                    shape: RoundedRectangleBorder(
                                      borderRadius: BorderRadius.circular(8),
                                    ),
                                  ),
                                  child: const Text(
                                    'Ganti Foto dari Galeri HP',
                                    style: TextStyle(
                                      fontSize: 11,
                                      fontWeight: FontWeight.w700,
                                      color: Color(0xFF2563EB),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  ] else ...[
                    // Dropzone Container (Identik Web)
                    Container(
                      width: double.infinity,
                      padding: const EdgeInsets.symmetric(
                        vertical: 24,
                        horizontal: 16,
                      ),
                      decoration: BoxDecoration(
                        color: const Color(0xFFF8FAFC),
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(
                          color: const Color(0xFFBFDBFE),
                          width: 1.5,
                        ),
                      ),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Container(
                            width: 48,
                            height: 48,
                            decoration: BoxDecoration(
                              color: const Color(0xFFEFF6FF),
                              shape: BoxShape.circle,
                              border: Border.all(
                                color: const Color(0xFFDBEAFE),
                              ),
                            ),
                            child: const Icon(
                              Icons.cloud_upload_outlined,
                              size: 26,
                              color: Color(0xFF2563EB),
                            ),
                          ),
                          const SizedBox(height: 10),
                          const Text(
                            'Pilih Foto Sertifikat dari File HP',
                            style: TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.w700,
                              color: Color(0xFF0F172A),
                            ),
                          ),
                          const SizedBox(height: 4),
                          const Text(
                            'Klik untuk membuka galeri foto atau dokumen sertifikat Anda',
                            style: TextStyle(
                              fontSize: 11.5,
                              color: Color(0xFF64748B),
                            ),
                            textAlign: TextAlign.center,
                          ),
                          const SizedBox(height: 14),
                          OutlinedButton.icon(
                            key: const Key('btn_pick_portfolio_gallery'),
                            onPressed: _pickImageFromGallery,
                            icon: const Icon(
                              Icons.photo_library_outlined,
                              size: 16,
                            ),
                            label: const Text(
                              'Telusuri Berkas dari Galeri HP (JPG, PNG, WebP maks 5 MB)',
                              style: TextStyle(
                                fontSize: 11.5,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                            style: OutlinedButton.styleFrom(
                              foregroundColor: const Color(0xFF2563EB),
                              side: const BorderSide(
                                color: Color(0xFF2563EB),
                                width: 1.2,
                              ),
                              padding: const EdgeInsets.symmetric(
                                horizontal: 16,
                                vertical: 8,
                              ),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(999),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],

                  // Sampel Sertifikat Demo (Identik Web)
                  const SizedBox(height: 16),
                  const Text(
                    'Atau gunakan sampel sertifikat demo:',
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      color: Color(0xFF64748B),
                    ),
                  ),
                  const SizedBox(height: 8),
                  SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    child: Row(
                      children: _sampleCertificates.map((sample) {
                        final isSel = _selectedImageUrl == sample['url'];
                        return GestureDetector(
                          onTap: () => _selectSample(sample),
                          child: Container(
                            width: 140,
                            margin: const EdgeInsets.only(right: 10),
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(
                                color: isSel
                                    ? const Color(0xFF2563EB)
                                    : const Color(0xFFE2E8F0),
                                width: isSel ? 2.0 : 1.0,
                              ),
                              boxShadow: [
                                if (isSel)
                                  const BoxShadow(
                                    color: Color(0x222563EB),
                                    blurRadius: 6,
                                    offset: Offset(0, 2),
                                  ),
                              ],
                            ),
                            clipBehavior: Clip.antiAlias,
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Stack(
                                  children: [
                                    AppSmartImage(
                                      imageSource: sample['url']!,
                                      height: 70,
                                      width: 140,
                                      fit: BoxFit.cover,
                                    ),
                                    if (isSel)
                                      Positioned(
                                        top: 5,
                                        right: 5,
                                        child: Container(
                                          padding: const EdgeInsets.all(2),
                                          decoration: const BoxDecoration(
                                            color: Color(0xFF2563EB),
                                            shape: BoxShape.circle,
                                          ),
                                          child: const Icon(
                                            Icons.check,
                                            size: 12,
                                            color: Colors.white,
                                          ),
                                        ),
                                      ),
                                    Positioned(
                                      bottom: 4,
                                      left: 5,
                                      child: Container(
                                        padding: const EdgeInsets.symmetric(
                                          horizontal: 6,
                                          vertical: 2,
                                        ),
                                        decoration: BoxDecoration(
                                          color: Colors.black.withAlpha(160),
                                          borderRadius:
                                              BorderRadius.circular(4),
                                        ),
                                        child: Text(
                                          sample['badge']!,
                                          style: const TextStyle(
                                            fontSize: 9,
                                            fontWeight: FontWeight.w700,
                                            color: Colors.white,
                                          ),
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                                Padding(
                                  padding: const EdgeInsets.all(8),
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        sample['label']!,
                                        style: TextStyle(
                                          fontSize: 11,
                                          fontWeight: FontWeight.w700,
                                          color: isSel
                                              ? const Color(0xFF2563EB)
                                              : const Color(0xFF0F172A),
                                        ),
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                      ),
                                      const SizedBox(height: 2),
                                      Text(
                                        sample['title']!,
                                        style: const TextStyle(
                                          fontSize: 9.5,
                                          color: Color(0xFF64748B),
                                        ),
                                        maxLines: 2,
                                        overflow: TextOverflow.ellipsis,
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                        );
                      }).toList(),
                    ),
                  ),

                  // Bottom Button Submit (Identik Web)
                  const SizedBox(height: 22),
                  AppButton(
                    label: 'Kirim untuk Verifikasi Dosen',
                    icon: Icons.send_rounded,
                    onPressed: _handleSubmit,
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
