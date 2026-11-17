import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';
import 'package:team_match_mobile/features/projects/domain/models/project.dart';

void main() {
  group(
    'Feature Revisions V5 Tests - Dynamic Role Slots, Members & Recommendation Invite',
    () {
      test(
        'Project model correctly decrements remainingRoleSlots when members join',
        () {
          final project = Project(
            id: 'test-p1',
            title: 'Platform Riset',
            description: 'Testing dynamic role logic',
            ownerId: 'student-1',
            category: 'Teknologi Informasi',
            memberSlots: 3,
            filledSlots: 2,
            skillSlots: {
              'UI/UX Designer': 1,
              'Frontend Developer': 1,
              'Backend Engineer': 1,
            },
            members: [
              ProjectMember(
                studentId: 'student-2',
                role: 'Frontend Developer',
                studentName: 'Budi Santoso',
                joinedAt: DateTime.now(),
              ),
              ProjectMember(
                studentId: 'student-3',
                role: 'Backend Engineer',
                studentName: 'Siti Nurhaliza',
                joinedAt: DateTime.now(),
              ),
            ],
            requiredSkills: [
              'UI/UX Designer',
              'Frontend Developer',
              'Backend Engineer',
            ],
            targetPrograms: const ['Teknik Informatika'],
            targetCohorts: const [2022],
            createdAt: DateTime.now(),
            updatedAt: DateTime.now(),
          );

          // Remaining slots is 1
          expect(project.remainingSlots, 1);

          // Remaining role slots should only contain UI/UX Designer
          expect(
            project.remainingRoleSlots.containsKey('UI/UX Designer'),
            isTrue,
          );
          expect(project.remainingRoleSlots['UI/UX Designer'], 1);
          expect(
            project.remainingRoleSlots.containsKey('Frontend Developer'),
            isFalse,
          );
          expect(
            project.remainingRoleSlots.containsKey('Backend Engineer'),
            isFalse,
          );

          // Available roles list should only contain UI/UX Designer
          expect(project.availableRoles, ['UI/UX Designer']);
        },
      );

      testWidgets(
        'Navbar bottom navigation has 4 destinations without Rekomendasi tab',
        (WidgetTester tester) async {
          await tester.pumpWidget(const TeamMatchApp());
          await tester.pumpAndSettle();

          expect(
            find.descendant(
              of: find.byType(NavigationBar),
              matching: find.text('Rekomendasi'),
            ),
            findsNothing,
          );
          expect(find.text('SPK SAW'), findsNothing);
          expect(find.text('Beranda'), findsOneWidget);
          expect(find.text('Jelajah'), findsOneWidget);
          expect(find.text('Chat'), findsOneWidget);
          expect(find.text('Profil'), findsOneWidget);
        },
      );

      testWidgets(
        'ProjectDetailScreen shows owner profile button, joined team members and dynamic skills',
        (WidgetTester tester) async {
          await tester.pumpWidget(const TeamMatchApp());
          await tester.pumpAndSettle();

          // Go to Jelajah tab
          await tester.tap(find.byIcon(Icons.explore_outlined));
          await tester.pumpAndSettle();

          // Search for PJBL to bring proj-2 to the top
          await tester.enterText(find.byType(TextField).first, 'PJBL');
          await tester.pump(const Duration(milliseconds: 300));
          await tester.pumpAndSettle();

          final proj2Card = find.text(
            'Aplikasi Manajemen PJBL & Matching Tim Kampus',
          );
          expect(proj2Card, findsOneWidget);
          await tester.tap(proj2Card);
          await tester.pumpAndSettle();

          // Verify Owner card has "Lihat Profil" button
          expect(
            find.byKey(const Key('project_detail_owner_profile_button')),
            findsOneWidget,
          );

          // Verify "Keahlian yang Dibutuhkan" shows UI/UX (1 Orang) and does not show Frontend/Backend
          expect(find.text('UI/UX (1 Orang)'), findsOneWidget);
          expect(find.text('Frontend (1 Orang)'), findsNothing);
          expect(find.text('Backend (1 Orang)'), findsNothing);

          // Verify "Anggota Tim yang Bergabung (2)" section
          expect(find.text('Anggota Tim yang Bergabung (2)'), findsOneWidget);
          expect(find.text('Dewi Anggraini'), findsOneWidget);
          expect(find.text('Frontend'), findsWidgets);
          expect(find.text('Reza Pratama'), findsOneWidget);
          expect(find.text('Backend'), findsWidgets);
          expect(
            find.byKey(const Key('view_member_profile_student-4')),
            findsOneWidget,
          );
          expect(
            find.byKey(const Key('view_member_profile_student-5')),
            findsOneWidget,
          );

          // Verify Apply Modal role selection includes UI/UX Designer
          await tester.tap(find.text('Ajukan Minat Bergabung'));
          await tester.pumpAndSettle();

          expect(
            find.text('Pilih Posisi / Role yang Ingin Diajukan'),
            findsOneWidget,
          );
          expect(find.byKey(const Key('apply_role_dropdown')), findsOneWidget);

          // Close modal
          await tester.tap(find.text('Kirim Permintaan Bergabung'));
          await tester.pumpAndSettle();
        },
      );

      testWidgets(
        'Recommendation SAW breakdown modal contains "Ajukan Undangan" button and candidate profile can invite',
        (WidgetTester tester) async {
          await tester.pumpWidget(const TeamMatchApp(initialRoute: '/main'));
          await tester.pumpAndSettle();

          // Navigate to Rekomendasi via Proyek Saya
          await tester.tap(find.byKey(const Key('home_shortcut_my_projects')));
          await tester.pumpAndSettle();

          final recButton = find.widgetWithText(
            ElevatedButton,
            'Lihat Rekomendasi Anggota',
          );
          expect(recButton, findsWidgets);
          await tester.ensureVisible(recButton.first);
          await tester.pumpAndSettle();
          await tester.tap(recButton.first);
          await tester.pumpAndSettle();

          // Tap 'Rincian SAW' on first card
          final rincianButtons = find.widgetWithText(
            OutlinedButton,
            'Rincian SAW',
          );
          expect(rincianButtons, findsWidgets);
          await tester.tap(rincianButtons.first);
          await tester.pumpAndSettle();

          // Verify "Ajukan Undangan" button is in the SAW modal
          expect(
            find.byKey(const Key('saw_breakdown_invite_button')),
            findsOneWidget,
          );
          expect(find.text('Ajukan Undangan'), findsOneWidget);

          // Tap Ajukan Undangan to open the invitation modal
          await tester.tap(
            find.byKey(const Key('saw_breakdown_invite_button')),
          );
          await tester.pumpAndSettle();

          // Verify invitation dialog opened
          expect(find.text('Ajukan Undangan Tim'), findsOneWidget);
          expect(
            find.byKey(const Key('send_invitation_submit_button')),
            findsOneWidget,
          );

          // Close the modal
          await tester.tap(find.byIcon(Icons.close_rounded));
          await tester.pumpAndSettle();

          // Navigate to candidate profile via arrow button
          final profileArrows = find.byIcon(Icons.arrow_forward_ios_rounded);
          expect(profileArrows, findsWidgets);
          await tester.tap(profileArrows.first);
          await tester.pumpAndSettle();

          // Verify candidate profile has "Ajukan Undangan Kolaborasi" button
          expect(
            find.byKey(const Key('candidate_profile_invite_button')),
            findsOneWidget,
          );
          expect(find.text('Ajukan Undangan Kolaborasi'), findsOneWidget);
        },
      );
    },
  );
}
