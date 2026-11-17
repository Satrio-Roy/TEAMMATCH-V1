import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';
import 'package:team_match_mobile/core/constants/app_colors.dart';
import 'package:team_match_mobile/core/widgets/app_button.dart';
import 'package:team_match_mobile/core/widgets/app_smart_image.dart';
import 'package:team_match_mobile/features/discovery/presentation/screens/discovery_screen.dart';
import 'package:team_match_mobile/features/profile/domain/models/portfolio_item.dart';
import 'package:team_match_mobile/features/profile/presentation/widgets/portfolio_card.dart';

void main() {
  group('Mobile Revisions v6 (Profile, Gallery, Discovery)', () {
    test('AppImageHelper handles URL and local paths correctly', () {
      expect(
        AppImageHelper.isNetworkSource('https://example.com/pic.jpg'),
        isTrue,
      );
      expect(
        AppImageHelper.isNetworkSource('http://example.com/pic.png'),
        isTrue,
      );
      expect(
        AppImageHelper.isNetworkSource('/data/user/0/app/image.jpg'),
        isFalse,
      );
      expect(AppImageHelper.isNetworkSource('C:\\users\\photo.png'), isFalse);
      expect(AppImageHelper.isNetworkSource(null), isFalse);
      expect(AppImageHelper.isNetworkSource(''), isFalse);

      final netProvider = AppImageHelper.getImageProvider(
        'https://example.com/avatar.jpg',
      );
      expect(netProvider, isA<NetworkImage>());

      final localProvider = AppImageHelper.getImageProvider(
        '/storage/emulated/0/DCIM/pic.jpg',
      );
      expect(localProvider, isA<FileImage>());

      final nullProvider = AppImageHelper.getImageProvider(null);
      expect(nullProvider, isNull);
    });

    testWidgets(
      'ProfileScreen "Edit Profil Saya" button is blue (primary variant)',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 800));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Navigasi ke tab Profil (index 3)
        await tester.tap(
          find.widgetWithIcon(
            NavigationDestination,
            Icons.person_outline_rounded,
          ),
        );
        await tester.pumpAndSettle();

        final editBtnFinder = find.widgetWithText(
          AppButton,
          'Edit Profil Saya',
        );
        expect(editBtnFinder, findsOneWidget);

        final appButton = tester.widget<AppButton>(editBtnFinder);
        expect(appButton.variant, equals(AppButtonVariant.primary));

        // Verifikasi ElevatedButton didalamnya memiliki latar belakang biru (AppColors.primary)
        final elevatedFinder = find.descendant(
          of: editBtnFinder,
          matching: find.byType(ElevatedButton),
        );
        expect(elevatedFinder, findsOneWidget);
        final elevatedButton = tester.widget<ElevatedButton>(elevatedFinder);
        expect(
          elevatedButton.style?.backgroundColor?.resolve({}),
          equals(AppColors.primary),
        );
      },
    );

    testWidgets(
      'DiscoveryScreen does not have "Proyek Saya" button in AppBar',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 800));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Navigasi ke tab Jelajah (index 1)
        await tester.tap(
          find.widgetWithIcon(NavigationDestination, Icons.explore_outlined),
        );
        await tester.pumpAndSettle();

        // Pastikan halaman DiscoveryScreen terbuka
        expect(find.byType(DiscoveryScreen), findsOneWidget);

        // Tombol 'Proyek Saya' tidak boleh ditemukan di DiscoveryScreen
        expect(find.byTooltip('Proyek Saya'), findsNothing);
        expect(find.byIcon(Icons.folder_shared_outlined), findsNothing);

        // Filter lanjutan tetap ada
        expect(find.byTooltip('Filter Lanjutan'), findsOneWidget);
      },
    );

    testWidgets(
      'EditProfileScreen contains gallery pick options for avatar and certificate',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 800));
        addTearDown(() => tester.binding.setSurfaceSize(null));

        await tester.pumpWidget(const TeamMatchApp());
        await tester.pumpAndSettle();

        // Navigasi ke tab Profil
        await tester.tap(
          find.widgetWithIcon(
            NavigationDestination,
            Icons.person_outline_rounded,
          ),
        );
        await tester.pumpAndSettle();

        // Navigasi ke EditProfileScreen
        final editBtn = find.widgetWithText(AppButton, 'Edit Profil Saya');
        expect(editBtn, findsOneWidget);
        await tester.tap(editBtn);
        await tester.pumpAndSettle();

        // 1. Buka modal avatar
        final changeAvatarBtn = find.byKey(const Key('btn_open_avatar_picker'));
        expect(changeAvatarBtn, findsOneWidget);
        await tester.tap(changeAvatarBtn);
        await tester.pumpAndSettle();

        // Verifikasi tombol galeri foto profil tersedia
        expect(
          find.byKey(const Key('btn_pick_avatar_gallery')),
          findsOneWidget,
        );
        expect(find.text('Pilih Foto dari Galeri HP'), findsOneWidget);

        // Tutup sheet avatar
        await tester.tap(find.byIcon(Icons.close).first);
        await tester.pumpAndSettle();

        // 2. Buka modal tambah portofolio / sertifikat
        await tester.drag(
          find.byType(SingleChildScrollView).first,
          const Offset(0, -400),
        );
        await tester.pumpAndSettle();

        final addCertBtn = find.byKey(
          const Key('btn_add_portfolio_certificate'),
        );
        expect(addCertBtn, findsOneWidget);
        await tester.tap(addCertBtn);
        await tester.pumpAndSettle();

        // Verifikasi tombol galeri sertifikat tersedia
        expect(
          find.byKey(const Key('btn_pick_portfolio_gallery')),
          findsOneWidget,
        );
        expect(find.textContaining('dari Galeri HP'), findsOneWidget);
      },
    );

    testWidgets('PortfolioCard renders with AppSmartImage cleanly', (
      tester,
    ) async {
      final sampleItem = PortfolioItem(
        id: 'cert-1',
        title: 'Sertifikat Flutter Developer',
        description: 'Pemenang Hackathon Mobile App',
        imageUrl: '/mock/path/certificate.png',
        date: DateTime.now(),
      );

      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PortfolioCard(item: sampleItem)),
        ),
      );
      await tester.pumpAndSettle();

      expect(find.text('Sertifikat Flutter Developer'), findsOneWidget);
      expect(find.text('Pemenang Hackathon Mobile App'), findsOneWidget);
      expect(find.byType(AppSmartImage), findsOneWidget);
    });
  });
}
