import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/app/app.dart';
import 'package:team_match_mobile/app/router.dart';

void main() {
  group('Auth Flow & Onboarding Tests', () {
    testWidgets('OnboardingScreen renders with sliders and skip button', (
      WidgetTester tester,
    ) async {
      await tester.pumpWidget(
        const TeamMatchApp(initialRoute: AppRoutes.onboarding),
      );
      await tester.pumpAndSettle();

      expect(find.text('Bangun Tim PJBL Ideal'), findsOneWidget);
      expect(find.text('Lewati'), findsOneWidget);
      expect(find.text('Lanjutkan'), findsOneWidget);

      // Tap 'Lanjutkan' to slide to next page
      await tester.tap(find.text('Lanjutkan'));
      await tester.pumpAndSettle();

      expect(find.text('Rekomendasi Cerdas SPK SAW'), findsOneWidget);
    });

    testWidgets('LoginScreen validation shows error on empty submit', (
      WidgetTester tester,
    ) async {
      await tester.pumpWidget(
        const TeamMatchApp(initialRoute: AppRoutes.login),
      );
      await tester.pumpAndSettle();

      expect(find.text('TeamMatch Mobile'), findsOneWidget);
      expect(find.textContaining('Mode Demonstrasi Mock'), findsOneWidget);

      // Clear the text fields
      await tester.enterText(
        find.widgetWithText(TextFormField, 'ahmad.fauzan@student.ac.id'),
        '',
      );
      await tester.enterText(
        find.widgetWithText(TextFormField, 'demo12345'),
        '',
      );

      // Scroll to button and submit
      await tester.ensureVisible(find.text('Masuk Akun'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Masuk Akun'));
      await tester.pumpAndSettle();

      expect(find.text('Email wajib diisi'), findsOneWidget);
      expect(find.text('Kata sandi wajib diisi'), findsOneWidget);
    });

    testWidgets('LoginScreen quick demo chips selection works', (
      WidgetTester tester,
    ) async {
      await tester.pumpWidget(
        const TeamMatchApp(initialRoute: AppRoutes.login),
      );
      await tester.pumpAndSettle();

      // Scroll and tap Siti chip
      await tester.ensureVisible(find.text('Siti'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Siti'));
      await tester.pumpAndSettle();

      expect(
        find.widgetWithText(TextFormField, 'siti.nurhaliza@student.ac.id'),
        findsOneWidget,
      );
    });

    testWidgets('RegisterScreen form validation & interaction', (
      WidgetTester tester,
    ) async {
      await tester.pumpWidget(
        const TeamMatchApp(initialRoute: AppRoutes.register),
      );
      await tester.pumpAndSettle();

      expect(find.text('Buat Profil Mahasiswa Baru'), findsOneWidget);

      // Scroll to button so it is within viewport
      await tester.ensureVisible(find.text('Daftar Akun Demo'));
      await tester.pumpAndSettle();

      // Submit empty
      await tester.tap(find.text('Daftar Akun Demo'));
      await tester.pumpAndSettle();

      expect(find.text('Nama lengkap wajib diisi'), findsOneWidget);
      expect(find.text('NIM wajib diisi'), findsOneWidget);
      expect(find.text('Email wajib diisi'), findsOneWidget);
    });
  });
}
