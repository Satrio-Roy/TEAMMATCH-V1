import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';

void main() {
  group('Chat & Settings Flow Tests', () {
    testWidgets('InboxScreen displays conversations and navigates to ChatRoom', (
      WidgetTester tester,
    ) async {
      await tester.pumpWidget(const TeamMatchApp());
      await tester.pumpAndSettle();

      // Go to Chat Tab in bottom navigation
      await tester.tap(
        find.widgetWithIcon(
          NavigationDestination,
          Icons.chat_bubble_outline_rounded,
        ),
      );
      await tester.pumpAndSettle();

      // Verify InboxScreen UI
      expect(find.text('Percakapan Privat (Demo)'), findsOneWidget);
      expect(
        find.textContaining('Demo Chat 1-on-1: Diskusi langsung'),
        findsOneWidget,
      );

      // Verify conversation item exists
      final conversationTile = find.byType(ListTile);
      expect(conversationTile, findsWidgets);

      // Tap on the first conversation
      await tester.tap(conversationTile.first);
      await tester.pumpAndSettle();

      // Verify ChatRoomScreen
      expect(
        find.textContaining(
          'Mode Demo: Pesan 1-on-1 ini disimpan di memori sesi lokal aplikasi.',
        ),
        findsOneWidget,
      );
      expect(find.byType(TextField), findsOneWidget);

      // Send a new message
      await tester.enterText(
        find.byType(TextField),
        'Halo ini pesan tes otomatis dari tester Flutter!',
      );
      await tester.pumpAndSettle();

      // Tap send icon button
      await tester.tap(find.byIcon(Icons.send_rounded));
      await tester.pumpAndSettle();

      // Verify message is visible in chat history
      expect(
        find.text('Halo ini pesan tes otomatis dari tester Flutter!'),
        findsOneWidget,
      );

      // Test quick reply chip
      final quickChip = find.text('Halo! Tertarik kolaborasi di proyek ini?');
      expect(quickChip, findsOneWidget);
      await tester.tap(quickChip);
      await tester.pumpAndSettle();

      // Verify text was inserted in TextField
      expect(
        find.text('Halo! Tertarik kolaborasi di proyek ini?'),
        findsWidgets,
      );

      // Pop back to Inbox
      await tester.pageBack();
      await tester.pumpAndSettle();
      expect(find.text('Percakapan Privat (Demo)'), findsOneWidget);
    });

    testWidgets(
      'SettingsScreen allows switching demo accounts and viewing app specs',
      (WidgetTester tester) async {
        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Go to Profile Tab
        await tester.tap(
          find.widgetWithIcon(
            NavigationDestination,
            Icons.person_outline_rounded,
          ),
        );
        await tester.pumpAndSettle();

        // Tap Settings button in AppBar
        await tester.tap(find.byIcon(Icons.settings_outlined));
        await tester.pumpAndSettle();

        // Verify SettingsScreen content
        expect(find.text('Pengaturan & Demo Hub'), findsOneWidget);
        expect(find.text('Profil Mahasiswa Aktif'), findsOneWidget);
        expect(find.text('Demo Switcher (Ganti Akun)'), findsOneWidget);
        expect(find.text('Engine SPK'), findsOneWidget);
        expect(find.text('Simple Additive Weighting (SAW)'), findsOneWidget);

        // Find switch button for another student
        final switchButtons = find.widgetWithText(OutlinedButton, 'Ganti');
        expect(switchButtons, findsWidgets);

        // Switch to another student account
        await tester.tap(switchButtons.first);
        await tester.pumpAndSettle();

        // Pop back to profile
        await tester.pageBack();
        await tester.pumpAndSettle();

        // Verify profile is still active
        expect(find.text('Profil Saya'), findsOneWidget);
      },
    );
  });
}
