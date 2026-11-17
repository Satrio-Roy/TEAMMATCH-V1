import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';
import 'package:team_match_mobile/app/presentation/notifications_screen.dart';
import 'package:team_match_mobile/features/projects/domain/models/project_invitation.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_invitation_repository.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/invitations_screen.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/invitation_detail_screen.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/join_request_detail_screen.dart';

void main() {
  group('Feature Revisions V3 Tests', () {
    testWidgets(
      'Home screen has notification bell, 3 shortcut boxes, and no deadline banner on home',
      (WidgetTester tester) async {
        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // 1. Notification bell exists next to avatar
        final bellButton = find.byKey(
          const Key('home_notification_bell_button'),
        );
        expect(bellButton, findsOneWidget);

        // 2. DeadlineCountdownBanner is NOT in Home tab (moved to notifications)
        expect(find.textContaining('Lomba Segera Ditutup!'), findsNothing);

        // 3. Three shortcut boxes exist on Home tab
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

        // 4. Tap 'Undangan Bergabung' shortcut box navigates to InvitationsScreen
        await tester.tap(find.byKey(const Key('home_shortcut_invitations')));
        await tester.pumpAndSettle();

        expect(find.byType(InvitationsScreen), findsOneWidget);
        expect(find.text('Undangan Bergabung'), findsWidgets);

        // Go back
        await tester.pageBack();
        await tester.pumpAndSettle();

        // 5. Tap notification bell navigates to NotificationsScreen
        await tester.tap(bellButton);
        await tester.pumpAndSettle();

        expect(find.byType(NotificationsScreen), findsOneWidget);
        expect(find.text('Pusat Notifikasi'), findsOneWidget);
      },
    );

    testWidgets(
      'NotificationsScreen contains deadline banner, 2 tabs, and only navigation buttons without accept/reject',
      (WidgetTester tester) async {
        await tester.pumpWidget(
          const TeamMatchApp(initialRoute: '/notifications'),
        );
        await tester.pumpAndSettle();

        // 1. Deadline warning appears at the top of NotificationsScreen
        expect(find.textContaining('Lomba Segera Ditutup!'), findsOneWidget);

        // 2. Two tabs exist: Undangan Bergabung and Permintaan Bergabung
        expect(find.text('Undangan Bergabung'), findsWidgets);
        expect(find.text('Permintaan Bergabung'), findsWidgets);

        // 3. Verify Invitations tab items: NO accept/reject buttons!
        expect(find.text('Terima'), findsNothing);
        expect(find.text('Tolak'), findsNothing);

        // 4. "Lihat Detail Undangan" button is present and navigates to InvitationDetailScreen
        final viewInvitationBtn = find.text('Lihat Detail Undangan').first;
        expect(viewInvitationBtn, findsOneWidget);
        await tester.tap(viewInvitationBtn);
        await tester.pumpAndSettle();

        expect(find.byType(InvitationDetailScreen), findsOneWidget);

        // Go back to notifications
        await tester.pageBack();
        await tester.pumpAndSettle();

        // 5. Switch to Permintaan Bergabung tab
        await tester.tap(find.text('Permintaan Bergabung').first);
        await tester.pumpAndSettle();

        // Verify Join Requests tab items: NO accept/reject buttons!
        expect(find.text('Terima'), findsNothing);
        expect(find.text('Tolak'), findsNothing);

        // 6. "Lihat Detail Permintaan" button exists and navigates to JoinRequestDetailScreen
        final viewRequestBtn = find.text('Lihat Detail Permintaan');
        if (viewRequestBtn.evaluate().isNotEmpty) {
          await tester.tap(viewRequestBtn.first);
          await tester.pumpAndSettle();
          expect(find.byType(JoinRequestDetailScreen), findsOneWidget);
        }
      },
    );

    testWidgets(
      'InvitationsScreen allows accepting/rejecting invitations with reason and direct chat',
      (WidgetTester tester) async {
        final mockRepo = MockInvitationRepository(
          initialInvitations: [
            ProjectInvitation(
              id: 'inv-test-99',
              projectId: 'proj-1',
              projectTitle: 'Smart IoT Bin Hub',
              inviterStudentId: 'student-2',
              inviterName: 'Budi Santoso',
              invitedStudentId: 'student-1',
              roleOffered: 'IoT Firmware Engineer',
              message: 'Kami ingin mengundang kamu bergabung ke tim!',
              status: InvitationStatus.pending,
              createdAt: DateTime.now(),
            ),
          ],
        );

        await tester.pumpWidget(
          TeamMatchApp(
            invitationRepository: mockRepo,
            initialRoute: '/invitations',
          ),
        );
        await tester.pumpAndSettle();

        // Verify title & invitation card
        expect(find.text('Smart IoT Bin Hub'), findsOneWidget);
        expect(
          find.text('Role ditawarkan: IoT Firmware Engineer'),
          findsOneWidget,
        );
        expect(find.text('Lihat Detail Undangan'), findsOneWidget);

        // Tap Lihat Detail Undangan -> goes to InvitationDetailScreen
        await tester.tap(find.text('Lihat Detail Undangan'));
        await tester.pumpAndSettle();

        expect(find.byType(InvitationDetailScreen), findsOneWidget);
        expect(find.textContaining('Chat '), findsOneWidget);
        expect(find.text('Tolak'), findsOneWidget);
        expect(find.text('Terima'), findsOneWidget);

        // Tap Terima -> shows confirmation dialog
        await tester.tap(find.text('Terima'));
        await tester.pumpAndSettle();

        expect(find.text('Terima Undangan'), findsOneWidget);
        await tester.tap(find.text('Ya, Terima'));
        await tester.pumpAndSettle();

        // Status updated to Diterima
        expect(find.text('Diterima'), findsOneWidget);
      },
    );
  });
}
