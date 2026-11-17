import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/my_projects_screen.dart';

void main() {
  group('MyProjectsScreen Restructure Tests - Inisiasi Saya & Proyek Diikuti', () {
    testWidgets(
      'MyProjectsScreen renders two tabs and displays owned and joined projects correctly',
      (WidgetTester tester) async {
        tester.view.physicalSize = const Size(800, 2400);
        tester.view.devicePixelRatio = 1.0;
        addTearDown(() {
          tester.view.resetPhysicalSize();
          tester.view.resetDevicePixelRatio();
        });

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Tap 'Proyek Saya' shortcut pill on home screen
        final myProjectsBtn = find.byKey(
          const Key('home_shortcut_my_projects'),
        );
        expect(myProjectsBtn, findsOneWidget);
        await tester.tap(myProjectsBtn);
        await tester.pumpAndSettle();

        expect(find.byType(MyProjectsScreen), findsOneWidget);

        // Verify Tab Bar
        expect(find.byKey(const Key('tab_owned_projects')), findsOneWidget);
        expect(find.byKey(const Key('tab_joined_projects')), findsOneWidget);
        expect(find.textContaining('Inisiasi Saya'), findsOneWidget);
        expect(find.textContaining('Proyek yang Diikuti'), findsOneWidget);

        // Tab 1 (Owned Projects) Verification
        expect(
          find.byKey(const Key('owned_project_card_proj-1')),
          findsOneWidget,
        );
        expect(
          find.text('Sistem Cerdas Pemilahan Sampah Berbasis IoT & Mobile'),
          findsOneWidget,
        );
        expect(find.text('1/4 Anggota Terisi'), findsOneWidget);
        expect(find.text('Anggota Tim Bergabung:'), findsOneWidget);
        expect(find.textContaining('Reza Pratama'), findsOneWidget);
        expect(
          find.textContaining('2 pelamar menunggu respon'),
          findsOneWidget,
        );
        expect(
          find.byKey(const Key('btn_detail_project_proj-1')),
          findsOneWidget,
        );
        expect(
          find.byKey(const Key('btn_edit_project_proj-1')),
          findsOneWidget,
        );

        // Switch to Tab 2 (Joined Projects)
        await tester.tap(find.byKey(const Key('tab_joined_projects')));
        await tester.pumpAndSettle();

        // Tab 2 (Joined Projects) Verification
        expect(
          find.byKey(const Key('joined_project_card_proj-3')),
          findsOneWidget,
        );
        expect(
          find.text('Platform Konseling & Kesehatan Mental Mahasiswa'),
          findsOneWidget,
        );
        expect(find.text('Anggota Tim Aktif'), findsOneWidget);
        expect(find.textContaining('Ketua: Dewi Anggraini'), findsOneWidget);
        expect(find.text('Peran / Posisi Anda:'), findsOneWidget);
        expect(find.text('Flutter'), findsWidgets);
        expect(find.textContaining('Nabila Putri'), findsOneWidget);

        // Verify action buttons exist on joined project card
        expect(
          find.byKey(const Key('btn_detail_joined_proj-3')),
          findsOneWidget,
        );
        expect(find.byKey(const Key('btn_chat_leader_proj-3')), findsOneWidget);
        expect(
          find.byKey(const Key('btn_leave_project_proj-3')),
          findsOneWidget,
        );

        // Tap 'Keluar dari Tim' and verify confirmation dialog appears
        await tester.tap(find.byKey(const Key('btn_leave_project_proj-3')));
        await tester.pumpAndSettle();

        expect(find.text('Keluar dari Tim Proyek'), findsOneWidget);
        expect(
          find.textContaining('Apakah Anda yakin ingin keluar dari tim proyek'),
          findsOneWidget,
        );
        expect(find.text('Batal'), findsOneWidget);
        expect(find.text('Ya, Keluar'), findsOneWidget);

        // Cancel dialog
        await tester.tap(find.text('Batal'));
        await tester.pumpAndSettle();

        // Verify card still exists
        expect(
          find.byKey(const Key('joined_project_card_proj-3')),
          findsOneWidget,
        );

        // Verify Back button to Beranda exists and tapping it returns to Beranda
        final backBtn = find.byKey(const Key('my_projects_back_button'));
        expect(backBtn, findsOneWidget);
        await tester.tap(backBtn);
        await tester.pumpAndSettle();

        expect(find.byType(MyProjectsScreen), findsNothing);
        expect(
          find.byKey(const Key('home_shortcut_my_projects')),
          findsOneWidget,
        );
      },
    );
  });
}
