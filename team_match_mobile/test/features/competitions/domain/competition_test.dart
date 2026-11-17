import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/features/competitions/domain/models/competition.dart';
import 'package:team_match_mobile/features/competitions/domain/models/competition_reminder.dart';

void main() {
  group('Competition Model Tests', () {
    final now = DateTime.now();

    test(
      'should correctly compute deadline status for critical deadline (<= 3 days)',
      () {
        final comp = Competition(
          id: 'c1',
          title: 'Gemastik 2026',
          organizer: 'Puspresnas',
          category: 'UI/UX Design',
          level: 'Nasional',
          description: 'Lomba Desain UX Mahasiswa',
          registrationDeadline: now.add(const Duration(days: 2, hours: 5)),
          eventDate: now.add(const Duration(days: 30)),
          registrationFee: 'Gratis',
          prizePool: 'Rp 50.000.000',
          requiredSkills: ['Figma', 'User Research'],
        );

        expect(comp.isExpired, isFalse);
        expect(comp.isUrgent, isTrue);
        expect(comp.isCritical, isTrue);
        expect(comp.daysUntilDeadline, 2);
        expect(comp.urgencyLabel, contains('Tersisa 2 Hari'));
      },
    );

    test('should correctly compute status for urgent deadline (4-7 days)', () {
      final comp = Competition(
        id: 'c2',
        title: 'Hackathon Nasional',
        organizer: 'Tech Org',
        category: 'Software Dev',
        level: 'Nasional',
        description: 'Hackathon 48 Jam',
        registrationDeadline: now.add(const Duration(days: 5, hours: 2)),
        eventDate: now.add(const Duration(days: 20)),
        registrationFee: 'Rp 50.000',
        prizePool: 'Rp 25.000.000',
        requiredSkills: ['Flutter', 'Node.js'],
      );

      expect(comp.isExpired, isFalse);
      expect(comp.isUrgent, isTrue);
      expect(comp.isCritical, isFalse);
      expect(comp.daysUntilDeadline, 5);
      expect(comp.urgencyLabel, contains('Tersisa 5 Hari'));
    });

    test('should correctly identify expired deadline', () {
      final comp = Competition(
        id: 'c3',
        title: 'Lomba KTI 2025',
        organizer: 'Univ X',
        category: 'KTI',
        level: 'Nasional',
        description: 'Karya Tulis Ilmiah',
        registrationDeadline: now.subtract(const Duration(days: 2)),
        eventDate: now.add(const Duration(days: 10)),
        registrationFee: 'Gratis',
        prizePool: 'Rp 10.000.000',
        requiredSkills: ['Academic Writing'],
      );

      expect(comp.isExpired, isTrue);
      expect(comp.isUrgent, isFalse);
      expect(comp.isCritical, isFalse);
      expect(comp.urgencyLabel, 'Pendaftaran Ditutup');
    });

    test('copyWith updates fields correctly', () {
      final comp = Competition(
        id: 'c1',
        title: 'Gemastik 2026',
        organizer: 'Puspresnas',
        category: 'UI/UX Design',
        level: 'Nasional',
        description: 'Deskripsi',
        registrationDeadline: now.add(const Duration(days: 10)),
        eventDate: now.add(const Duration(days: 30)),
        registrationFee: 'Gratis',
        prizePool: 'Rp 50.000.000',
        requiredSkills: ['Figma'],
        isBookmarked: false,
        isReminderSet: false,
      );

      final updated = comp.copyWith(isBookmarked: true, isReminderSet: true);
      expect(updated.isBookmarked, isTrue);
      expect(updated.isReminderSet, isTrue);
      expect(updated.title, comp.title);
    });
  });

  group('CompetitionReminder Model Tests', () {
    test('instantiates and copyWith works properly', () {
      final deadline = DateTime.now().add(const Duration(days: 3));
      final reminder = CompetitionReminder(
        id: 'rem-1',
        competitionId: 'c1',
        competitionTitle: 'Gemastik 2026',
        deadline: deadline,
        isNotified: false,
      );

      expect(reminder.id, 'rem-1');
      expect(reminder.competitionTitle, 'Gemastik 2026');
      expect(reminder.isNotified, isFalse);

      final updated = reminder.copyWith(isNotified: true);
      expect(updated.isNotified, isTrue);
    });
  });
}
