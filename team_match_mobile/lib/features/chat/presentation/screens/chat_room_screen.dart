import 'dart:async';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../../../app/router.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../profile/domain/models/student_profile.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../domain/models/message.dart';
import '../providers/chat_provider.dart';

class ChatRoomScreen extends StatefulWidget {
  final StudentProfile? partner;

  const ChatRoomScreen({super.key, this.partner});

  @override
  State<ChatRoomScreen> createState() => _ChatRoomScreenState();
}

class _ChatRoomScreenState extends State<ChatRoomScreen> {
  final TextEditingController _textController = TextEditingController();
  final ScrollController _scrollController = ScrollController();
  bool _isSending = false;

  final List<String> _quickReplies = [
    'Halo! Tertarik kolaborasi di proyek ini?',
    'Bisa diskusi singkat mengenai role & jadwal?',
    'Portofolio kamu sangat pas dengan kriteria kami.',
  ];

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _scrollToBottom();
      final conv = context.read<ChatProvider>().activeConversation;
      if (conv != null && conv.unreadCount > 0) {
        context.read<ChatProvider>().markAsRead(conv.id);
      }
    });
  }

  @override
  void dispose() {
    _textController.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  void _scrollToBottom() {
    if (_scrollController.hasClients) {
      _scrollController.animateTo(
        _scrollController.position.maxScrollExtent,
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeOut,
      );
    }
  }

  StudentProfile? _resolvePartner(BuildContext context) {
    if (widget.partner != null) return widget.partner;
    final args = ModalRoute.of(context)?.settings.arguments;
    if (args is StudentProfile) return args;

    final chatProv = context.read<ChatProvider>();
    final authProv = context.read<AuthProvider>();
    final profileProv = context.read<ProfileProvider>();
    final activeConv = chatProv.activeConversation;
    final currentUserId = authProv.currentProfile?.id;

    if (activeConv != null && currentUserId != null) {
      final partnerId = activeConv.participantIds.firstWhere(
        (id) => id != currentUserId,
        orElse: () => '',
      );
      try {
        return profileProv.allProfiles.firstWhere((p) => p.id == partnerId);
      } catch (_) {
        return null;
      }
    }
    return null;
  }

  void _handleSend(String currentUserId, {String? customText}) async {
    final text = (customText ?? _textController.text).trim();
    if (text.isEmpty) return;

    setState(() {
      _isSending = true;
    });

    _textController.clear();
    final chatProv = context.read<ChatProvider>();
    final success = await chatProv.sendMessage(
      senderId: currentUserId,
      body: text,
    );

    if (mounted) {
      setState(() {
        _isSending = false;
      });
      if (success) {
        Future.delayed(const Duration(milliseconds: 100), _scrollToBottom);
      }
    }
  }

  void _simulateReply(String partnerId, String partnerName) async {
    final chatProv = context.read<ChatProvider>();
    final sampleReplies = [
      'Halo! Terima kasih sudah menghubungi saya. Saya sangat tertarik untuk bergabung di proyek ini!',
      'Siap, jadwal saya cukup fleksibel di akhir pekan dan sore hari untuk sprint meeting PJBL.',
      'Boleh banget, link portofolio GitHub & Figma saya sudah terlampir di profil!',
    ];
    final reply = sampleReplies[DateTime.now().second % sampleReplies.length];

    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('$partnerName sedang mengetik balasan demo...'),
        duration: const Duration(seconds: 1),
      ),
    );

    await Future.delayed(const Duration(seconds: 1));
    await chatProv.sendMessage(senderId: partnerId, body: reply);

    if (mounted) {
      Future.delayed(const Duration(milliseconds: 100), _scrollToBottom);
    }
  }

  String _formatMessageTime(DateTime dateTime) {
    final hour = dateTime.hour.toString().padLeft(2, '0');
    final minute = dateTime.minute.toString().padLeft(2, '0');
    return '$hour:$minute';
  }

  @override
  Widget build(BuildContext context) {
    final authProv = context.watch<AuthProvider>();
    final chatProv = context.watch<ChatProvider>();
    final activeConv = chatProv.activeConversation;
    final isGroup = activeConv?.isGroup == true;
    final partner = _resolvePartner(context);
    final currentUserId = authProv.currentProfile?.id ?? '';
    final partnerName = isGroup
        ? (activeConv?.groupName ?? 'Grup Tim Proyek')
        : (partner?.fullName ?? 'Mahasiswa Demo');

    return Container(
      decoration: AppColors.atmosphericDecoration,
      child: Scaffold(
        backgroundColor: Colors.transparent,
        appBar: AppBar(
          backgroundColor: Colors.transparent,
          elevation: 0,
          titleSpacing: 0,
          title: Row(
            children: [
              Stack(
                children: [
                  CircleAvatar(
                    radius: 18,
                    backgroundColor: AppColors.primaryPale,
                    child: isGroup
                        ? const Icon(
                            Icons.groups_rounded,
                            size: 20,
                            color: AppColors.primary,
                          )
                        : Text(
                            partnerName.isNotEmpty ? partnerName[0] : 'M',
                            style: const TextStyle(
                              fontWeight: FontWeight.bold,
                              fontSize: 14,
                              color: AppColors.primary,
                            ),
                          ),
                  ),
                  Positioned(
                    right: 0,
                    bottom: 0,
                    child: Container(
                      width: 9,
                      height: 9,
                      decoration: BoxDecoration(
                        color: AppColors.success,
                        shape: BoxShape.circle,
                        border: Border.all(color: Colors.white, width: 1.5),
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      partnerName,
                      style: const TextStyle(
                        fontSize: 15,
                        fontWeight: FontWeight.bold,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    Text(
                      isGroup
                          ? '${activeConv?.participantIds.length ?? 0} Anggota Tim Proyek'
                          : (partner != null
                                ? '${partner.studyProgram} (Demo)'
                                : 'Mahasiswa PJBL (Demo)'),
                      style: const TextStyle(
                        fontSize: 11,
                        color: AppColors.textMuted,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          actions: [
            IconButton(
              icon: const Icon(Icons.smart_toy_outlined),
              tooltip: 'Simulasi Balasan Mitra',
              onPressed: () {
                if (partner != null) {
                  _simulateReply(partner.id, partner.fullName);
                }
              },
            ),
            if (partner != null)
              IconButton(
                icon: const Icon(Icons.account_box_outlined),
                tooltip: 'Lihat Profil Kandidat',
                onPressed: () {
                  Navigator.of(
                    context,
                  ).pushNamed(AppRoutes.candidateProfile, arguments: partner);
                },
              ),
          ],
        ),
        body: Column(
          children: [
            // Banner Notice Demo Mode
            Container(
              width: double.infinity,
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              color: AppColors.surfaceVariant,
              child: const Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(
                    Icons.info_outline,
                    size: 14,
                    color: AppColors.textMuted,
                  ),
                  SizedBox(width: 6),
                  Flexible(
                    child: Text(
                      'Mode Demo: Pesan 1-on-1 ini disimpan di memori sesi lokal aplikasi.',
                      style: TextStyle(
                        fontSize: 11,
                        color: AppColors.textMuted,
                      ),
                      textAlign: TextAlign.center,
                    ),
                  ),
                ],
              ),
            ),

            // Message Bubbles Area
            Expanded(
              child: chatProv.activeMessages.isEmpty
                  ? Center(
                      child: Padding(
                        padding: const EdgeInsets.all(24.0),
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            const Icon(
                              Icons.chat_bubble_outline_rounded,
                              size: 48,
                              color: AppColors.primaryLight,
                            ),
                            const SizedBox(height: 12),
                            Text(
                              'Mulai percakapan dengan $partnerName',
                              style: AppTypography.headingMedium,
                              textAlign: TextAlign.center,
                            ),
                            const SizedBox(height: 6),
                            const Text(
                              'Gunakan template di bawah atau ketik pesan langsung.',
                              style: AppTypography.caption,
                              textAlign: TextAlign.center,
                            ),
                          ],
                        ),
                      ),
                    )
                  : ListView.builder(
                      controller: _scrollController,
                      padding: const EdgeInsets.symmetric(
                        horizontal: 16,
                        vertical: 12,
                      ),
                      itemCount: chatProv.activeMessages.length,
                      itemBuilder: (context, index) {
                        final msg = chatProv.activeMessages[index];
                        final isMe = msg.senderId == currentUserId;

                        return _buildMessageBubble(msg, isMe);
                      },
                    ),
            ),

            // Quick Replies Chips
            Container(
              height: 40,
              padding: const EdgeInsets.symmetric(horizontal: 12),
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                itemCount: _quickReplies.length,
                separatorBuilder: (_, _) => const SizedBox(width: 8),
                itemBuilder: (context, index) {
                  final text = _quickReplies[index];
                  return ActionChip(
                    label: Text(
                      text,
                      style: const TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w500,
                        color: AppColors.primary,
                      ),
                    ),
                    backgroundColor: AppColors.primaryPale,
                    shape: const StadiumBorder(),
                    side: const BorderSide(
                      color: AppColors.primaryLight,
                      width: 1.0,
                    ),
                    onPressed: () {
                      _textController.text = text;
                    },
                  );
                },
              ),
            ),
            const SizedBox(height: 6),

            // Bottom Input Bar
            Container(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 12),
              decoration: BoxDecoration(
                color: AppColors.surface,
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withAlpha(10),
                    blurRadius: 8,
                    offset: const Offset(0, -2),
                  ),
                ],
              ),
              child: SafeArea(
                child: Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _textController,
                        textCapitalization: TextCapitalization.sentences,
                        decoration: InputDecoration(
                          hintText: 'Tulis pesan privat...',
                          hintStyle: const TextStyle(fontSize: 13),
                          contentPadding: const EdgeInsets.symmetric(
                            horizontal: 16,
                            vertical: 10,
                          ),
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(24),
                            borderSide: const BorderSide(
                              color: AppColors.border,
                            ),
                          ),
                          enabledBorder: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(24),
                            borderSide: const BorderSide(
                              color: AppColors.border,
                            ),
                          ),
                          focusedBorder: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(24),
                            borderSide: const BorderSide(
                              color: AppColors.primary,
                              width: 1.5,
                            ),
                          ),
                          filled: true,
                          fillColor: AppColors.background,
                        ),
                        onSubmitted: (_) => _handleSend(currentUserId),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Container(
                      decoration: const BoxDecoration(
                        color: AppColors.primary,
                        shape: BoxShape.circle,
                      ),
                      child: IconButton(
                        icon: _isSending
                            ? const SizedBox(
                                height: 18,
                                width: 18,
                                child: CircularProgressIndicator(
                                  strokeWidth: 2,
                                  color: Colors.white,
                                ),
                              )
                            : const Icon(
                                Icons.send_rounded,
                                color: Colors.white,
                                size: 18,
                              ),
                        onPressed: _isSending
                            ? null
                            : () => _handleSend(currentUserId),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildMessageBubble(Message msg, bool isMe) {
    return Align(
      alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
      child: Container(
        margin: const EdgeInsets.symmetric(vertical: 4),
        constraints: BoxConstraints(
          maxWidth: MediaQuery.of(context).size.width * 0.75,
        ),
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 11),
        decoration: BoxDecoration(
          color: isMe ? AppColors.primary : AppColors.surface,
          borderRadius: BorderRadius.only(
            topLeft: const Radius.circular(20),
            topRight: const Radius.circular(20),
            bottomLeft: Radius.circular(isMe ? 20 : 4),
            bottomRight: Radius.circular(isMe ? 4 : 20),
          ),
          border: isMe ? null : Border.all(color: AppColors.border, width: 1),
          boxShadow: [
            BoxShadow(
              color: isMe
                  ? AppColors.primary.withAlpha(35)
                  : Colors.black.withAlpha(6),
              blurRadius: 8,
              offset: const Offset(0, 2),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: isMe
              ? CrossAxisAlignment.end
              : CrossAxisAlignment.start,
          children: [
            Text(
              msg.body,
              style: TextStyle(
                fontSize: 13,
                color: isMe ? Colors.white : AppColors.textPrimary,
                height: 1.35,
              ),
            ),
            const SizedBox(height: 4),
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  _formatMessageTime(msg.sentAt),
                  style: TextStyle(
                    fontSize: 10,
                    color: isMe
                        ? Colors.white.withAlpha(180)
                        : AppColors.textMuted,
                  ),
                ),
                if (isMe) ...[
                  const SizedBox(width: 4),
                  Icon(
                    Icons.done_all_rounded,
                    size: 12,
                    color: Colors.white.withAlpha(200),
                  ),
                ],
              ],
            ),
          ],
        ),
      ),
    );
  }
}
