import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';
import 'package:team_match_mobile/app/presentation/main_shell.dart';
import 'package:team_match_mobile/app/router.dart';
import 'package:team_match_mobile/features/competitions/presentation/screens/competition_catalog_screen.dart';
import 'package:team_match_mobile/features/competitions/presentation/screens/competition_detail_screen.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/invitation_detail_screen.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/invitations_screen.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/join_request_detail_screen.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/join_requests_screen.dart';

void main() {
  group('Request and Invitation Detail & Home Urgent Navigation Tests', () {
    testWidgets(
      'Home screen urgent competition spotlight taps directly into CompetitionDetailScreen',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 1600));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        expect(find.byType(MainShell), findsOneWidget);

        // Cari spotlight lomba darurat / mendesak
        final urgentSpotlightText = find.textContaining('Sisa ');
        expect(urgentSpotlightText, findsOneWidget);

        // Tap spotlight
        await tester.tap(urgentSpotlightText);
        await tester.pumpAndSettle();

        // Harus langsung masuk ke CompetitionDetailScreen
        expect(find.byType(CompetitionDetailScreen), findsOneWidget);
        expect(find.text('Rincian Kompetisi'), findsOneWidget);
      },
    );

    testWidgets(
      'CompetitionCatalogScreen urgent chip uses priority_high (exclamation mark) icon',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 1600));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(
          const TeamMatchApp(initialRoute: AppRoutes.competitions),
        );
        await tester.pumpAndSettle();

        expect(find.byType(CompetitionCatalogScreen), findsOneWidget);

        // Verifikasi chip Mendesak menggunakan icon tanda seru (priority_high_rounded)
        expect(find.byIcon(Icons.priority_high_rounded), findsOneWidget);
      },
    );

    testWidgets(
      'InvitationsScreen incoming invitation card has clean single button and navigates to InvitationDetailScreen',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 1600));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(
          const TeamMatchApp(initialRoute: AppRoutes.invitations),
        );
        await tester.pumpAndSettle();

        expect(find.byType(InvitationsScreen), findsOneWidget);

        // Cek tombol tunggal 'Lihat Detail Undangan'
        final detailBtn = find.text('Lihat Detail Undangan');
        expect(detailBtn, findsWidgets);

        // Tap tombol detail undangan pertama
        await tester.tap(detailBtn.first);
        await tester.pumpAndSettle();

        // Masuk ke InvitationDetailScreen
        expect(find.byType(InvitationDetailScreen), findsOneWidget);
        expect(find.text('Detail Undangan Bergabung'), findsOneWidget);
        expect(find.text('Deskripsi Proyek'), findsOneWidget);

        // Verifikasi ada tombol Chat, Tolak, dan Terima di InvitationDetailScreen
        expect(find.textContaining('Chat '), findsOneWidget);
        expect(
          find.byKey(const Key('btn_decline_invitation_detail')),
          findsOneWidget,
        );
        expect(
          find.byKey(const Key('btn_accept_invitation_detail')),
          findsOneWidget,
        );

        // Tap Tolak untuk memverifikasi dialog input alasan penolakan
        await tester.tap(
          find.byKey(const Key('btn_decline_invitation_detail')),
        );
        await tester.pumpAndSettle();

        expect(find.text('Tolak Undangan'), findsOneWidget);
        expect(find.textContaining('Tulis alasan menolak'), findsOneWidget);

        // Batalkan dialog
        await tester.tap(find.text('Batal'));
        await tester.pumpAndSettle();
      },
    );

    testWidgets(
      'JoinRequestsScreen incoming request card has clean single button and navigates to JoinRequestDetailScreen',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 1600));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(
          const TeamMatchApp(initialRoute: AppRoutes.joinRequests),
        );
        await tester.pumpAndSettle();

        expect(find.byType(JoinRequestsScreen), findsOneWidget);

        // Cek tombol tunggal 'Lihat Detail Permintaan'
        final detailBtn = find.text('Lihat Detail Permintaan');
        expect(detailBtn, findsWidgets);

        // Tap tombol detail permintaan pertama
        await tester.tap(detailBtn.first);
        await tester.pumpAndSettle();

        // Masuk ke JoinRequestDetailScreen
        expect(find.byType(JoinRequestDetailScreen), findsOneWidget);
        expect(find.text('Detail Permintaan Masuk'), findsOneWidget);
        expect(find.text('Deskripsi Proyek'), findsOneWidget);

        // Verifikasi ada tombol Chat, Tolak, dan Terima di JoinRequestDetailScreen
        expect(find.textContaining('Chat '), findsOneWidget);
        expect(
          find.byKey(const Key('btn_decline_request_detail')),
          findsOneWidget,
        );
        expect(
          find.byKey(const Key('btn_accept_request_detail')),
          findsOneWidget,
        );

        // Tap Tolak untuk memverifikasi dialog input alasan penolakan
        await tester.tap(find.byKey(const Key('btn_decline_request_detail')));
        await tester.pumpAndSettle();

        expect(find.text('Tolak Permintaan'), findsOneWidget);
        expect(find.textContaining('Tulis alasan penolakan'), findsOneWidget);

        // Batalkan dialog
        await tester.tap(find.text('Batal'));
        await tester.pumpAndSettle();
      },
    );
  });
}
