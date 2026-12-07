import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/features/projects/domain/models/project.dart';
import 'package:team_match_mobile/features/projects/presentation/widgets/project_card.dart';

void main() {
  final sampleProject = Project(
    id: 'proj-test-1',
    title: 'Pengembangan Robotika Pemilah Sampah',
    description: 'Deskripsi singkat mengenai proyek robotika',
    ownerId: 'owner-1',
    category: 'IoT & Robotika',
    memberSlots: 4,
    requiredSkills: ['Flutter', 'Python', 'IoT'],
    targetPrograms: ['Teknik Informatika'],
    targetCohorts: [2023],
    likesCount: 5,
    createdAt: DateTime.now(),
    updatedAt: DateTime.now(),
  );

  testWidgets(
    'ProjectCard renders details and isolates share & bookmark taps',
    (WidgetTester tester) async {
      bool cardTapped = false;
      bool shareTapped = false;
      bool bookmarkTapped = false;

      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: ProjectCard(
              project: sampleProject,
              onTap: () => cardTapped = true,
              onShare: () => shareTapped = true,
              onBookmarkToggle: () => bookmarkTapped = true,
              isBookmarked: false,
            ),
          ),
        ),
      );

      // Verify Title & category
      expect(find.text('Pengembangan Robotika Pemilah Sampah'), findsOneWidget);
      expect(find.text('IoT & Robotika'), findsOneWidget);

      // Tap Share Button
      final shareFinder = find.byKey(
        const Key('project_card_share_proj-test-1'),
      );
      expect(shareFinder, findsOneWidget);
      await tester.tap(shareFinder);
      await tester.pump();

      expect(shareTapped, isTrue);
      expect(
        cardTapped,
        isFalse,
        reason: 'Share tap must not trigger card onTap',
      );

      // Tap Bookmark Button
      final bookmarkFinder = find.byKey(
        const Key('project_card_bookmark_proj-test-1'),
      );
      expect(bookmarkFinder, findsOneWidget);
      await tester.tap(bookmarkFinder);
      await tester.pump();

      expect(bookmarkTapped, isTrue);
      expect(
        cardTapped,
        isFalse,
        reason: 'Bookmark tap must not trigger card onTap',
      );

      // Tap Card Body
      await tester.tap(find.text('Pengembangan Robotika Pemilah Sampah'));
      await tester.pump();
      expect(cardTapped, isTrue);
    },
  );

  testWidgets('ProjectCard action buttons have minimum 48x48 dp touch target', (
    WidgetTester tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ProjectCard(
            project: sampleProject,
            onTap: () {},
            isBookmarked: true,
          ),
        ),
      ),
    );

    final shareFinder = find.byKey(const Key('project_card_share_proj-test-1'));
    final bookmarkFinder = find.byKey(
      const Key('project_card_bookmark_proj-test-1'),
    );

    final shareSize = tester.getSize(shareFinder);
    final bookmarkSize = tester.getSize(bookmarkFinder);

    expect(shareSize.width, greaterThanOrEqualTo(48.0));
    expect(shareSize.height, greaterThanOrEqualTo(48.0));
    expect(bookmarkSize.width, greaterThanOrEqualTo(48.0));
    expect(bookmarkSize.height, greaterThanOrEqualTo(48.0));
  });

  testWidgets(
    'ProjectCard renders match badge and matched skill tags without emojis',
    (WidgetTester tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: ProjectCard(
              project: sampleProject,
              matchPercentage: 96,
              matchedSkills: const ['Flutter', 'IoT'],
              matchReason: 'Keahlian dan prodi sangat sesuai',
              onTap: () {},
            ),
          ),
        ),
      );

      // Verify match percentage badge
      expect(find.text('96% Cocok'), findsOneWidget);
      expect(find.byIcon(Icons.verified_rounded), findsOneWidget);

      // Verify checkmark for matched skills
      expect(find.byIcon(Icons.check_circle_rounded), findsNWidgets(2));

      // Verify strictly NO emojis anywhere in the rendered text widgets
      final textWidgets = tester.widgetList<Text>(find.byType(Text));
      final emojiRegex = RegExp(
        r'[\u{1F300}-\u{1F5FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]',
        unicode: true,
      );

      for (final textWidget in textWidgets) {
        final text = textWidget.data ?? '';
        expect(
          emojiRegex.hasMatch(text),
          isFalse,
          reason: 'Text "$text" contains emoji, which is strictly prohibited.',
        );
      }
    },
  );

  testWidgets('ProjectCard hides share button when showShare is false', (
    WidgetTester tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ProjectCard(
            project: sampleProject,
            showShare: false,
            onTap: () {},
            isBookmarked: false,
          ),
        ),
      ),
    );

    expect(
      find.byKey(const Key('project_card_share_proj-test-1')),
      findsNothing,
    );
    expect(
      find.byKey(const Key('project_card_bookmark_proj-test-1')),
      findsOneWidget,
    );
    expect(find.text('Detail Proyek'), findsOneWidget);
  });

  testWidgets(
    'ProjectCard default share opens ProjectShareSheet without emojis and copies real URL',
    (WidgetTester tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: ProjectCard(project: sampleProject, onTap: () {}),
          ),
        ),
      );

      final shareFinder = find.byKey(
        const Key('project_card_share_proj-test-1'),
      );
      expect(shareFinder, findsOneWidget);
      await tester.tap(shareFinder);
      await tester.pumpAndSettle();

      expect(find.text('Bagikan Lowongan Proyek'), findsOneWidget);
      expect(find.textContaining('/app/proyek/proj-test-1'), findsOneWidget);
      expect(find.text('Bagikan ke Aplikasi Lain'), findsOneWidget);
      expect(find.text('Salin Tautan'), findsOneWidget);
      expect(find.text('Salin Pesan'), findsOneWidget);

      final textWidgets = tester.widgetList<Text>(find.byType(Text));
      final emojiRegex = RegExp(
        r'[\u{1F300}-\u{1F5FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]',
        unicode: true,
      );
      for (final textWidget in textWidgets) {
        final text = textWidget.data ?? '';
        expect(
          emojiRegex.hasMatch(text),
          isFalse,
          reason: 'Text "$text" contains emoji, which is strictly prohibited.',
        );
      }

      await tester.tap(
        find.byKey(const Key('share_sheet_copy_link_proj-test-1')),
      );
      await tester.pumpAndSettle();

      expect(find.textContaining('berhasil disalin!'), findsOneWidget);
    },
  );
}
