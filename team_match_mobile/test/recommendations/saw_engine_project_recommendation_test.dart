import 'package:flutter_test/flutter_test.dart';
import 'package:team_match_mobile/features/profile/domain/models/student_profile.dart';
import 'package:team_match_mobile/features/projects/domain/models/project.dart';
import 'package:team_match_mobile/features/recommendations/domain/services/saw_engine.dart';

void main() {
  group('SPK SAW Engine: Student-to-Project Recommendation Tests', () {
    final now = DateTime.now();

    final testStudent = StudentProfile(
      id: 'student-ahmad',
      fullName: 'Ahmad Fauzan',
      studentNumberMock: '220101999',
      studyProgram: 'Teknik Informatika',
      cohortYear: 2022,
      bio: 'Spesialis Flutter & Mobile Development',
      skills: ['Flutter', 'Dart', 'Firebase', 'UI/UX'],
      interests: ['Artificial Intelligence', 'Mobile App', 'Healthcare'],
      availability: 'Tersedia',
      createdAt: now,
      updatedAt: now,
    );

    final projectPerfectMatch = Project(
      id: 'proj-perfect',
      ownerId: 'owner-1',
      title: 'Platform Konseling & Kesehatan Mental Mahasiswa',
      description: 'Aplikasi mobile kesehatan mental berbasis Flutter',
      category: 'Healthcare',
      requiredSkills: ['Flutter', 'UI/UX'],
      targetPrograms: ['Teknik Informatika', 'Sistem Informasi'],
      targetCohorts: [2022, 2023],
      memberSlots: 4,
      filledSlots: 1, // Sisa 3
      deadline: now.add(const Duration(days: 20)),
      createdAt: now,
      updatedAt: now,
    );

    final projectPartialMatch = Project(
      id: 'proj-partial',
      ownerId: 'owner-2',
      title: 'Analisis Big Data Smart City',
      description: 'Pengolahan data sensor kota cerdas',
      category: 'Smart City',
      requiredSkills: ['Python', 'SQL', 'Flutter'],
      targetPrograms: ['Teknik Komputer'],
      targetCohorts: [2021, 2022],
      memberSlots: 3,
      filledSlots: 2, // Sisa 1
      deadline: now.add(const Duration(days: 5)),
      createdAt: now,
      updatedAt: now,
    );

    final projectLowMatch = Project(
      id: 'proj-low',
      ownerId: 'owner-3',
      title: 'Audit Keuangan & Sistem Akuntansi UKM',
      description: 'Sistem audit akuntansi dan kepatuhan pajak',
      category: 'Finance',
      requiredSkills: ['Accounting', 'Excel', 'Tax Law'],
      targetPrograms: ['Akuntansi', 'Manajemen'],
      targetCohorts: [2020, 2021],
      memberSlots: 2,
      filledSlots: 1,
      deadline: now.add(const Duration(days: 2)),
      createdAt: now,
      updatedAt: now,
    );

    test('1. Total bobot defaultProjectCriteria harus tepat 1.00', () {
      final totalWeight = SawEngine.defaultProjectCriteria.fold<double>(
        0.0,
        (acc, c) => acc + c.weight,
      );
      expect(totalWeight, closeTo(1.00, 0.0001));
      expect(
        SawEngine.validateWeights(SawEngine.defaultProjectCriteria),
        isTrue,
      );
    });

    test(
      '2. Perhitungan skor mentah kriteria proyek (computeRawProjectScores)',
      () {
        final scores = SawEngine.computeRawProjectScores(
          testStudent,
          projectPerfectMatch,
        );

        // C1: Flutter & UI/UX cocok sempurna (2 dari 2) => 1.0
        expect(scores['project_skill_match'], equals(1.0));

        // C2: Minat Healthcare cocok dengan kategori Healthcare => >= 0.6
        expect(scores['project_interest_match']!, greaterThanOrEqualTo(0.6));

        // C3: Program studi Teknik Informatika tercakup dalam target => 1.0
        expect(scores['project_study_program_match'], equals(1.0));

        // C4: 3 slot tersisa dari 4 total => 0.75
        expect(scores['project_slot_availability'], equals(0.75));

        // C5: Deadline 20 hari (> 14 hari) => 1.0
        expect(scores['project_deadline_urgency'], equals(1.0));
      },
    );

    test(
      '3. Perankingan deterministik: Proyek yang paling cocok menempati ranking 1',
      () {
        final results = SawEngine.rankProjectsForStudent(
          student: testStudent,
          projects: [projectLowMatch, projectPerfectMatch, projectPartialMatch],
        );

        expect(results.length, equals(3));
        // Proyek sempurna harus berada di peringkat 1
        expect(results[0].project.id, equals('proj-perfect'));
        expect(
          results[0].matchPercentage,
          greaterThan(results[1].matchPercentage),
        );
        expect(results[1].project.id, equals('proj-partial'));
        expect(
          results[1].matchPercentage,
          greaterThan(results[2].matchPercentage),
        );
        expect(results[2].project.id, equals('proj-low'));
      },
    );

    test('4. Deteksi matched skills secara akurat', () {
      final results = SawEngine.rankProjectsForStudent(
        student: testStudent,
        projects: [projectPerfectMatch, projectPartialMatch],
      );

      final perfectResult = results.firstWhere(
        (r) => r.project.id == 'proj-perfect',
      );
      expect(perfectResult.matchedSkills, containsAll(['Flutter', 'UI/UX']));

      final partialResult = results.firstWhere(
        (r) => r.project.id == 'proj-partial',
      );
      expect(partialResult.matchedSkills, equals(['Flutter']));
    });

    test('5. Penanganan list proyek kosong secara aman (safe empty state)', () {
      final results = SawEngine.rankProjectsForStudent(
        student: testStudent,
        projects: [],
      );
      expect(results, isEmpty);
    });

    test('6. Penanganan profil mahasiswa tanpa skills atau interests', () {
      final emptyStudent = StudentProfile(
        id: 'student-empty',
        fullName: 'Mahasiswa Baru',
        studentNumberMock: '220101000',
        studyProgram: 'Desain Komunikasi Visual',
        cohortYear: 2024,
        bio: '',
        skills: [],
        interests: [],
        createdAt: now,
        updatedAt: now,
      );

      final results = SawEngine.rankProjectsForStudent(
        student: emptyStudent,
        projects: [projectPerfectMatch, projectPartialMatch],
      );

      expect(results.length, equals(2));
      for (final r in results) {
        expect(r.score, greaterThanOrEqualTo(0.0));
        expect(r.score, lessThanOrEqualTo(1.0));
        expect(r.matchedSkills, isEmpty);
      }
    });
  });
}
