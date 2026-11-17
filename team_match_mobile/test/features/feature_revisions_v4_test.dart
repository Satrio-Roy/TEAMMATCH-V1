import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/invitations_screen.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/invitation_detail_screen.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/join_requests_screen.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/join_request_detail_screen.dart';

void main() {
  group('Feature Revisions V4 Tests - Undangan & Permintaan Bergabung', () {
    testWidgets(
      'Home screen displays 4 shortcut pills including Permintaan Bergabung',
      (WidgetTester tester) async {
        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // 4 shortcut pills exist
        expect(
          find.byKey(const Key('home_shortcut_create_project')),
          findsOneWidget,
        );
        expect(
          find.byKey(const Key('home_shortcut_my_projects')),
          findsOneWidget,
        );
        expect(
          find.byKey(const Key('home_shortcut_invitations')),
          findsOneWidget,
        );
        expect(
          find.byKey(const Key('home_shortcut_join_requests')),
          findsOneWidget,
        );

        // Ensure visible before tapping (in case it is scrolled horizontally)
        await tester.ensureVisible(
          find.byKey(const Key('home_shortcut_join_requests')),
        );
        await tester.pumpAndSettle();

        // Tap Permintaan Bergabung shortcut
        await tester.tap(find.byKey(const Key('home_shortcut_join_requests')));
        await tester.pumpAndSettle();

        expect(find.byType(JoinRequestsScreen), findsOneWidget);
        expect(find.text('Permintaan Bergabung'), findsWidgets);
        expect(find.text('Permintaan Masuk'), findsOneWidget);
        expect(find.text('Permintaan Keluar'), findsOneWidget);
      },
    );

    testWidgets(
      'InvitationsScreen has 2 tabs with required buttons and rejection reason dialog',
      (WidgetTester tester) async {
        await tester.pumpWidget(
          const TeamMatchApp(initialRoute: '/invitations'),
        );
        await tester.pumpAndSettle();

        expect(find.byType(InvitationsScreen), findsOneWidget);

        // Two tabs exist
        expect(find.text('Undangan Masuk'), findsOneWidget);
        expect(find.text('Undangan Keluar'), findsOneWidget);

        // Tab 1: Undangan Masuk contents - clean single button: Lihat Detail Undangan
        expect(find.text('Lihat Detail Undangan'), findsWidgets);

        // Tap Lihat Detail Undangan to open InvitationDetailScreen
        await tester.tap(find.text('Lihat Detail Undangan').first);
        await tester.pumpAndSettle();

        expect(find.byType(InvitationDetailScreen), findsOneWidget);
        expect(find.textContaining('Chat '), findsOneWidget);
        expect(find.text('Tolak'), findsOneWidget);
        expect(find.text('Terima'), findsOneWidget);

        // Test Tolak dialog with optional reason
        await tester.tap(find.text('Tolak'));
        await tester.pumpAndSettle();

        expect(find.text('Tolak Undangan'), findsOneWidget);
        expect(find.byType(TextField), findsOneWidget);

        // Enter reason and submit
        await tester.enterText(
          find.byType(TextField),
          'Jadwal semester ini sudah penuh dengan proyek mandiri.',
        );
        await tester.pumpAndSettle();

        await tester.tap(find.text('Ya, Tolak'));
        await tester.pumpAndSettle();

        expect(find.text('Undangan berhasil ditolak.'), findsOneWidget);

        // Go back to InvitationsScreen
        await tester.pageBack();
        await tester.pumpAndSettle();

        // Switch to Tab 2: Undangan Keluar
        await tester.tap(find.text('Undangan Keluar'));
        await tester.pumpAndSettle();

        expect(find.text('Lihat Profil'), findsWidgets);
        expect(find.text('Chat'), findsWidgets);
      },
    );

    testWidgets(
      'JoinRequestsScreen has 2 tabs with applicant profile, rejection note, and actions',
      (WidgetTester tester) async {
        await tester.pumpWidget(
          const TeamMatchApp(initialRoute: '/join-requests'),
        );
        await tester.pumpAndSettle();

        expect(find.byType(JoinRequestsScreen), findsOneWidget);

        // Two tabs exist
        expect(find.text('Permintaan Masuk'), findsOneWidget);
        expect(find.text('Permintaan Keluar'), findsOneWidget);

        // Tab 1: Permintaan Masuk contents - clean single button: Lihat Detail Permintaan
        expect(find.text('Lihat Detail Permintaan'), findsWidgets);

        // Tap Lihat Detail Permintaan to open JoinRequestDetailScreen
        await tester.tap(find.text('Lihat Detail Permintaan').first);
        await tester.pumpAndSettle();

        expect(find.byType(JoinRequestDetailScreen), findsOneWidget);
        expect(find.textContaining('Chat '), findsOneWidget);
        expect(find.text('Tolak'), findsOneWidget);
        expect(find.text('Terima'), findsOneWidget);

        // Test Tolak join request dialog
        await tester.tap(find.text('Tolak'));
        await tester.pumpAndSettle();

        expect(find.text('Tolak Permintaan'), findsOneWidget);
        expect(find.byType(TextField), findsOneWidget);

        await tester.enterText(
          find.byType(TextField),
          'Posisi telah terisi oleh kandidat lain.',
        );
        await tester.pumpAndSettle();

        await tester.tap(find.text('Ya, Tolak'));
        await tester.pumpAndSettle();

        expect(
          find.text('Permintaan bergabung telah ditolak.'),
          findsOneWidget,
        );

        // Go back to JoinRequestsScreen
        await tester.pageBack();
        await tester.pumpAndSettle();

        // Switch to Tab 2: Permintaan Keluar
        await tester.tap(find.text('Permintaan Keluar'));
        await tester.pumpAndSettle();

        expect(find.text('Detail Proyek'), findsWidgets);
        expect(find.text('Chat'), findsWidgets);
        expect(find.textContaining('Alasan Ditolak:'), findsOneWidget);
      },
    );
  });
}
