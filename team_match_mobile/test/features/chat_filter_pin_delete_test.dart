import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';
import 'package:team_match_mobile/features/chat/domain/models/conversation.dart';
import 'package:team_match_mobile/features/chat/domain/models/message.dart';

void main() {
  group('Chat Filters, Pin & Delete Tests', () {
    test(
      'Conversation serialization and copyWith with isGroup, isPinned, unreadCount',
      () {
        final now = DateTime(2026, 2, 14, 18, 0);
        final groupConv = Conversation(
          id: 'group-1',
          participantIds: ['s1', 's2', 's3'],
          isGroup: true,
          groupName: 'Tim Inovasi IoT',
          isPinned: true,
          unreadCount: 3,
          updatedAt: now,
          lastMessage: Message(
            id: 'm1',
            conversationId: 'group-1',
            senderId: 's2',
            body: 'Laporan sprint sudah diunggah',
            sentAt: now,
          ),
        );

        final json = groupConv.toJson();
        expect(json['id'], 'group-1');
        expect(json['is_group'], isTrue);
        expect(json['group_name'], 'Tim Inovasi IoT');
        expect(json['is_pinned'], isTrue);
        expect(json['unread_count'], 3);

        final parsed = Conversation.fromJson(json);
        expect(parsed.id, groupConv.id);
        expect(parsed.isGroup, isTrue);
        expect(parsed.groupName, 'Tim Inovasi IoT');
        expect(parsed.isPinned, isTrue);
        expect(parsed.unreadCount, 3);

        final unpinned = parsed.copyWith(isPinned: false, unreadCount: 0);
        expect(unpinned.isPinned, isFalse);
        expect(unpinned.unreadCount, 0);
      },
    );

    testWidgets(
      'InboxScreen displays search, filter chips (Semua, Grup, Belum Dibaca)',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 800));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Navigasi ke tab Chat (index 2)
        await tester.tap(
          find.widgetWithIcon(
            NavigationDestination,
            Icons.chat_bubble_outline_rounded,
          ),
        );
        await tester.pumpAndSettle();

        // Verifikasi Search Bar dan Filter Chips ada
        expect(find.byKey(const Key('chat_search_input')), findsOneWidget);
        expect(find.byKey(const Key('filter_chat_all')), findsOneWidget);
        expect(find.byKey(const Key('filter_chat_group')), findsOneWidget);
        expect(find.byKey(const Key('filter_chat_unread')), findsOneWidget);

        // Verifikasi daftar percakapan muncul
        expect(
          find.text('Tim - Sistem Cerdas Pemilahan Sampah'),
          findsOneWidget,
        );
        expect(find.text('Siti Nurhaliza'), findsOneWidget);

        // Filter ke 'Grup'
        await tester.tap(find.byKey(const Key('filter_chat_group')));
        await tester.pumpAndSettle();

        // Hanya grup yang muncul
        expect(
          find.text('Tim - Sistem Cerdas Pemilahan Sampah'),
          findsOneWidget,
        );
        expect(find.text('Siti Nurhaliza'), findsNothing);

        // Filter ke 'Belum Dibaca'
        await tester.tap(find.byKey(const Key('filter_chat_unread')));
        await tester.pumpAndSettle();

        // Grup memiliki unreadCount > 0
        expect(
          find.text('Tim - Sistem Cerdas Pemilahan Sampah'),
          findsOneWidget,
        );

        // Balik ke 'Semua'
        await tester.tap(find.byKey(const Key('filter_chat_all')));
        await tester.pumpAndSettle();
        expect(find.text('Siti Nurhaliza'), findsOneWidget);
      },
    );

    testWidgets('InboxScreen supports search filtering', (tester) async {
      await tester.binding.setSurfaceSize(const Size(400, 800));
      addTearDown(() => tester.binding.setSurfaceSize(null));

      await tester.pumpWidget(const TeamMatchApp());
      await tester.pumpAndSettle();

      await tester.tap(
        find.widgetWithIcon(
          NavigationDestination,
          Icons.chat_bubble_outline_rounded,
        ),
      );
      await tester.pumpAndSettle();

      // Cari "Siti"
      await tester.enterText(
        find.byKey(const Key('chat_search_input')),
        'Siti',
      );
      await tester.pumpAndSettle();

      expect(find.text('Siti Nurhaliza'), findsOneWidget);
      expect(find.text('Tim - Sistem Cerdas Pemilahan Sampah'), findsNothing);

      // Clear search
      await tester.tap(find.byIcon(Icons.clear));
      await tester.pumpAndSettle();

      expect(find.text('Tim - Sistem Cerdas Pemilahan Sampah'), findsOneWidget);
      expect(find.text('Siti Nurhaliza'), findsOneWidget);
    });

    testWidgets('InboxScreen pin and delete conversation workflow', (
      tester,
    ) async {
      await tester.binding.setSurfaceSize(const Size(400, 800));
      addTearDown(() => tester.binding.setSurfaceSize(null));

      await tester.pumpWidget(const TeamMatchApp());
      await tester.pumpAndSettle();

      await tester.tap(
        find.widgetWithIcon(
          NavigationDestination,
          Icons.chat_bubble_outline_rounded,
        ),
      );
      await tester.pumpAndSettle();

      // 1. Long-press pada chat Siti Nurhaliza
      final sitiCard = find.byKey(const Key('chat_card_conv-1'));
      expect(sitiCard, findsOneWidget);
      await tester.longPress(sitiCard);
      await tester.pumpAndSettle();

      // Action sheet terbuka
      expect(find.byKey(const Key('action_pin_conversation')), findsOneWidget);
      expect(
        find.byKey(const Key('action_delete_conversation')),
        findsOneWidget,
      );

      // Tap Pin
      await tester.tap(find.byKey(const Key('action_pin_conversation')));
      await tester.pumpAndSettle();

      // Ikon pin muncul di card
      expect(find.byIcon(Icons.push_pin_rounded), findsWidgets);

      // 2. Long-press lagi untuk test Delete
      await tester.longPress(sitiCard);
      await tester.pumpAndSettle();

      await tester.tap(find.byKey(const Key('action_delete_conversation')));
      await tester.pumpAndSettle();

      // Dialog konfirmasi hapus muncul
      expect(find.text('Hapus Percakapan?'), findsOneWidget);
      expect(find.byKey(const Key('btn_confirm_delete_chat')), findsOneWidget);

      // Konfirmasi hapus
      await tester.tap(find.byKey(const Key('btn_confirm_delete_chat')));
      await tester.pumpAndSettle();

      // Siti Nurhaliza sekarang sudah terhapus dari list
      expect(find.text('Siti Nurhaliza'), findsNothing);
      expect(find.text('Percakapan berhasil dihapus'), findsOneWidget);
    });
  });
}
