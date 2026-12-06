import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:team_match_mobile/features/auth/data/repositories/mock_auth_repository.dart';
import 'package:team_match_mobile/features/auth/domain/models/user_account.dart';
import 'package:team_match_mobile/features/auth/presentation/providers/auth_provider.dart';
import 'package:team_match_mobile/features/discovery/presentation/screens/discovery_screen.dart';
import 'package:team_match_mobile/features/profile/data/repositories/mock_profile_repository.dart';
import 'package:team_match_mobile/features/profile/domain/models/portfolio_item.dart';
import 'package:team_match_mobile/features/profile/domain/models/student_profile.dart';
import 'package:team_match_mobile/features/profile/presentation/providers/profile_provider.dart';
import 'package:team_match_mobile/features/profile/presentation/widgets/portfolio_card.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_invitation_repository.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_join_request_repository.dart';
import 'package:team_match_mobile/features/projects/data/repositories/mock_project_repository.dart';
import 'package:team_match_mobile/features/projects/domain/models/join_request.dart';
import 'package:team_match_mobile/features/projects/domain/models/project.dart';
import 'package:team_match_mobile/features/projects/presentation/providers/invitation_provider.dart';
import 'package:team_match_mobile/features/projects/presentation/providers/project_provider.dart';
import 'package:team_match_mobile/features/projects/presentation/screens/project_detail_screen.dart';
import 'package:team_match_mobile/features/recommendations/domain/services/saw_engine.dart';
import 'package:team_match_mobile/features/recommendations/presentation/screens/candidate_profile_screen.dart';

class _StubAuthProvider extends AuthProvider {
  final UserAccount? _stubUser;

  _StubAuthProvider(this._stubUser)
    : super(
        authRepository: MockAuthRepository(),
        profileRepository: MockProfileRepository(),
      );

  @override
  UserAccount? get currentUser => _stubUser;
}

void main() {
  group('Jelajah (Explore) - Filter Proyek Milik Sendiri', () {
    test(
      'discoveryProjectsFor menyembunyikan proyek milik user yang sedang login',
      () async {
        final now = DateTime.now();
        final andiProject = Project(
          id: 'p-andi',
          ownerId: 'u-andi',
          title: 'Proyek Milik Andi',
          description: 'Dibuat oleh Andi',
          category: 'Mobile',
          requiredSkills: const ['Flutter'],
          targetPrograms: const ['TRPL'],
          targetCohorts: const [2024],
          memberSlots: 4,
          createdAt: now,
          updatedAt: now,
        );
        final budiProject = Project(
          id: 'p-budi',
          ownerId: 'u-budi',
          title: 'Proyek Milik Budi',
          description: 'Dibuat oleh Budi',
          category: 'Mobile',
          requiredSkills: const ['Flutter'],
          targetPrograms: const ['TRPL'],
          targetCohorts: const [2024],
          memberSlots: 4,
          createdAt: now,
          updatedAt: now,
        );

        final projectProv = ProjectProvider(
          projectRepository: MockProjectRepository(
            initialProjects: [andiProject, budiProject],
          ),
          joinRequestRepository: MockJoinRequestRepository(),
        );
        await projectProv.fetchProjects();

        final visibleForAndi = projectProv.discoveryProjectsFor('u-andi');
        expect(visibleForAndi.map((p) => p.id), equals(['p-budi']));

        final visibleForBudi = projectProv.discoveryProjectsFor('u-budi');
        expect(visibleForBudi.map((p) => p.id), equals(['p-andi']));

        // projects getter asli tetap utuh agar fitur lain (Proyek Saya / Undangan) tidak terpengaruh
        expect(projectProv.projects.length, equals(2));
      },
    );

    testWidgets(
      'DiscoveryScreen tidak menampilkan proyek milik user yang sedang login',
      (tester) async {
        final now = DateTime.now();
        final andiProject = Project(
          id: 'p-andi',
          ownerId: 'u-andi',
          title: 'Smart Campus Andi',
          description: 'Proyek buatan Andi sendiri',
          category: 'Mobile',
          requiredSkills: const ['Flutter'],
          targetPrograms: const ['TRPL'],
          targetCohorts: const [2024],
          memberSlots: 4,
          createdAt: now,
          updatedAt: now,
        );
        final citraProject = Project(
          id: 'p-citra',
          ownerId: 'u-citra',
          title: 'IoT Hidroponik Citra',
          description: 'Proyek buatan Citra',
          category: 'IoT & Lingkungan',
          requiredSkills: const ['IoT'],
          targetPrograms: const ['TRI'],
          targetCohorts: const [2024],
          memberSlots: 4,
          createdAt: now,
          updatedAt: now,
        );

        final authProv = _StubAuthProvider(
          UserAccount(
            id: 'u-andi',
            email: 'andi@campus.ac.id',
            studentProfileId: 'u-andi',
            createdAt: now,
          ),
        );
        final projectProv = ProjectProvider(
          projectRepository: MockProjectRepository(
            initialProjects: [andiProject, citraProject],
          ),
          joinRequestRepository: MockJoinRequestRepository(),
        );

        await tester.pumpWidget(
          MultiProvider(
            providers: [
              ChangeNotifierProvider<AuthProvider>.value(value: authProv),
              ChangeNotifierProvider<ProjectProvider>.value(value: projectProv),
            ],
            child: const MaterialApp(home: DiscoveryScreen()),
          ),
        );

        await tester.pumpAndSettle(const Duration(milliseconds: 400));

        expect(find.text('Smart Campus Andi'), findsNothing);
        expect(find.text('IoT Hidroponik Citra'), findsOneWidget);
        expect(find.text('Menampilkan 1 Proyek'), findsOneWidget);
      },
    );
  });

  group('Profil Kandidat - Parsing Bio & Skills dan Tampilan', () {
    test('StudentProfile.fromApiJson membaca bio dan skills dengan benar', () {
      final profile = StudentProfile.fromApiJson({
        'id': 3,
        'nama': 'Citra Lestari',
        'jurusan': 'TRI',
        'angkatan': 2024,
        'bio': 'Antusias di bidang IoT dan Embedded Systems.',
        'keahlian': '',
        'skills': ['IoT', 'C++', 'MQTT'],
      });

      expect(profile.bio, equals('Antusias di bidang IoT dan Embedded Systems.'));
      expect(profile.skills, equals(['IoT', 'C++', 'MQTT']));
    });

    test(
      'Project.fromApiJson memetakan owner_bio dan owner_skills ke ownerProfile',
      () {
        final project = Project.fromApiJson({
          'id': 10,
          'pembuat_id': 3,
          'nama_proyek': 'Smart Greenhouse',
          'deskripsi': 'Monitoring suhu otomatis',
          'nama_kategori': 'IoT & Lingkungan',
          'required_skills': ['Flutter', 'UI/UX'],
          'nama_pembuat': 'Citra Lestari',
          'jurusan_pembuat': 'TRI',
          'angkatan_pembuat': 2024,
          'bio_pembuat': 'Mahasiswa TRI fokus otomasi.',
          'owner_skills': ['IoT', 'Arduino'],
        });

        expect(project.ownerProfile.bio, equals('Mahasiswa TRI fokus otomasi.'));
        expect(project.ownerProfile.skills, equals(['IoT', 'Arduino']));
      },
    );

    testWidgets(
      'CandidateProfileScreen memuat ulang bio & skills lengkap dari ProfileProvider',
      (tester) async {
        final now = DateTime.now();
        final fullProfile = StudentProfile(
          id: 'cand-3',
          fullName: 'Citra Lestari',
          studentNumberMock: '2400003',
          studyProgram: 'TRI',
          cohortYear: 2024,
          bio: 'Pengembang IoT dan kontrol industri.',
          skills: const ['IoT', 'PLC', 'Python'],
          interests: const [],
          gpa: 3.75,
          createdAt: now,
          updatedAt: now,
        );
        final partialProfile = StudentProfile(
          id: 'cand-3',
          fullName: 'Citra Lestari',
          studentNumberMock: '2400003',
          studyProgram: 'TRI',
          cohortYear: 2024,
          bio: '',
          skills: const [],
          interests: const [],
          gpa: 3.50,
          createdAt: now,
          updatedAt: now,
        );

        final profileProv = ProfileProvider(
          profileRepository: MockProfileRepository(
            initialProfiles: [fullProfile],
          ),
        );
        final projectProv = ProjectProvider(
          projectRepository: MockProjectRepository(initialProjects: const []),
          joinRequestRepository: MockJoinRequestRepository(),
        );
        final invProv = InvitationProvider(
          repository: MockInvitationRepository(),
        );

        await tester.pumpWidget(
          MultiProvider(
            providers: [
              ChangeNotifierProvider<ProfileProvider>.value(value: profileProv),
              ChangeNotifierProvider<ProjectProvider>.value(value: projectProv),
              ChangeNotifierProvider<InvitationProvider>.value(value: invProv),
            ],
            child: MaterialApp(
              home: CandidateProfileScreen(candidate: partialProfile),
            ),
          ),
        );

        await tester.pumpAndSettle(const Duration(milliseconds: 500));

        expect(find.text('Pengembang IoT dan kontrol industri.'), findsOneWidget);
        expect(find.text('IoT'), findsOneWidget);
        expect(find.text('PLC'), findsOneWidget);
        expect(find.text('Python'), findsOneWidget);
        expect(find.text('Ajukan Undangan Kolaborasi'), findsOneWidget);
        expect(find.textContaining('Kirim Pesan Privat'), findsNothing);
      },
    );

    testWidgets(
      'CandidateProfileScreen menampilkan placeholder rapi saat bio & skills memang kosong',
      (tester) async {
        final now = DateTime.now();
        final emptyProfile = StudentProfile(
          id: 'cand-empty',
          fullName: 'Citra Lestari',
          studentNumberMock: '2400003',
          studyProgram: 'TRI',
          cohortYear: 2024,
          bio: '',
          skills: const [],
          interests: const [],
          gpa: 3.50,
          createdAt: now,
          updatedAt: now,
        );

        final profileProv = ProfileProvider(
          profileRepository: MockProfileRepository(
            initialProfiles: [emptyProfile],
          ),
        );
        final projectProv = ProjectProvider(
          projectRepository: MockProjectRepository(initialProjects: const []),
          joinRequestRepository: MockJoinRequestRepository(),
        );
        final invProv = InvitationProvider(
          repository: MockInvitationRepository(),
        );

        await tester.pumpWidget(
          MultiProvider(
            providers: [
              ChangeNotifierProvider<ProfileProvider>.value(value: profileProv),
              ChangeNotifierProvider<ProjectProvider>.value(value: projectProv),
              ChangeNotifierProvider<InvitationProvider>.value(value: invProv),
            ],
            child: MaterialApp(
              home: CandidateProfileScreen(candidate: emptyProfile),
            ),
          ),
        );

        await tester.pumpAndSettle(const Duration(milliseconds: 500));

        expect(find.text('Belum ada bio / deskripsi.'), findsOneWidget);
        expect(
          find.text('Belum ada keahlian yang ditambahkan.'),
          findsOneWidget,
        );
      },
    );
  });

  group('Detail Proyek - Sinkronisasi Status & Label Batalkan Undangan', () {
    testWidgets(
      'ProjectDetailScreen langsung menampilkan Status Undangan: Menunggu & Batalkan Undangan saat dibuka ulang',
      (tester) async {
        final now = DateTime.now();
        final project = Project(
          id: 'proj-sync-1',
          ownerId: 'u-owner',
          title: 'Proyek IoT Kampus',
          description: 'Monitoring lingkungan',
          category: 'IoT & Lingkungan',
          requiredSkills: const ['Flutter', 'IoT'],
          targetPrograms: const ['TRPL'],
          targetCohorts: const [2024],
          memberSlots: 4,
          createdAt: now,
          updatedAt: now,
        );
        final existingReq = JoinRequest(
          id: 'req-99',
          projectId: 'proj-sync-1',
          studentId: 'u-applicant',
          roleApplied: 'Flutter',
          message: 'Siap berkontribusi',
          status: JoinRequestStatus.pending,
          createdAt: now,
        );

        final authProv = _StubAuthProvider(
          UserAccount(
            id: 'u-applicant',
            email: 'applicant@campus.ac.id',
            studentProfileId: 'u-applicant',
            createdAt: now,
          ),
        );
        final projectProv = ProjectProvider(
          projectRepository: MockProjectRepository(initialProjects: [project]),
          joinRequestRepository: MockJoinRequestRepository(
            initialRequests: [existingReq],
          ),
        );
        final profileProv = ProfileProvider(
          profileRepository: MockProfileRepository(initialProfiles: const []),
        );

        // Simulasikan fresh app launch: myJoinRequests belum dimuat sebelum membuka ProjectDetailScreen
        expect(projectProv.myJoinRequests, isEmpty);

        await tester.pumpWidget(
          MultiProvider(
            providers: [
              ChangeNotifierProvider<AuthProvider>.value(value: authProv),
              ChangeNotifierProvider<ProjectProvider>.value(value: projectProv),
              ChangeNotifierProvider<ProfileProvider>.value(value: profileProv),
            ],
            child: MaterialApp(home: ProjectDetailScreen(project: project)),
          ),
        );

        await tester.pumpAndSettle(const Duration(milliseconds: 500));

        expect(find.text('Status Undangan: Menunggu'), findsOneWidget);
        expect(find.text('Batalkan Undangan'), findsOneWidget);
        expect(find.text('Batalkan Pengajuan'), findsNothing);
        expect(find.text('Kirim Pengajuan Lamaran'), findsNothing);
      },
    );
  });

  group('Kartu Portofolio - Warna Mengikuti Status Verifikasi', () {
    Color? extractCardBorderColor(WidgetTester tester) {
      final containers = tester.widgetList<Container>(find.byType(Container));
      for (final c in containers) {
        final dec = c.decoration;
        if (dec is BoxDecoration &&
            dec.borderRadius == BorderRadius.circular(18) &&
            dec.border is Border) {
          return (dec.border as Border).top.color;
        }
      }
      return null;
    }

    testWidgets('PDF terverifikasi memakai tema warna Hijau', (tester) async {
      final item = PortfolioItem(
        id: 'p-1',
        title: 'Sertifikat Juara 1',
        description: 'Dokumen resmi',
        link: 'https://example.com/sertifikat.pdf',
        verificationStatus: 'verified',
      );

      await tester.pumpWidget(
        MaterialApp(home: Scaffold(body: PortfolioCard(item: item))),
      );

      expect(extractCardBorderColor(tester), equals(const Color(0xFFA7F3D0)));
    });

    testWidgets('PDF menunggu memakai tema warna Kuning/Amber', (tester) async {
      final item = PortfolioItem(
        id: 'p-2',
        title: 'Sertifikat Menunggu',
        description: 'Sedang ditinjau',
        link: 'https://example.com/menunggu.pdf',
        verificationStatus: 'pending',
      );

      await tester.pumpWidget(
        MaterialApp(home: Scaffold(body: PortfolioCard(item: item))),
      );

      expect(extractCardBorderColor(tester), equals(const Color(0xFFFDE68A)));
    });

    testWidgets('PDF perlu revisi memakai tema warna Merah', (tester) async {
      final item = PortfolioItem(
        id: 'p-3',
        title: 'Sertifikat Revisi',
        description: 'Perlu perbaikan',
        link: 'https://example.com/revisi.pdf',
        verificationStatus: 'revision',
      );

      await tester.pumpWidget(
        MaterialApp(home: Scaffold(body: PortfolioCard(item: item))),
      );

      expect(extractCardBorderColor(tester), equals(const Color(0xFFFECACA)));
    });
  });

  group('SAW Portofolio - Terverifikasi & Menunggu Terhitung, Revisi Tidak', () {
    test('countEligiblePortfolios dan computeRawScores mengecualikan status revisi', () {
      final now = DateTime.now();
      final project = Project(
        id: 'p-saw',
        ownerId: 'u-1',
        title: 'Proyek SAW',
        description: 'Uji portofolio SAW',
        category: 'Mobile',
        requiredSkills: const ['Flutter'],
        targetPrograms: const ['TRPL'],
        targetCohorts: const [2024],
        memberSlots: 4,
        createdAt: now,
        updatedAt: now,
      );

      // Kandidat A: 1 verified + 1 pending + 3 revision => hanya 2 yang terhitung => skor 0.60
      final candMixed = StudentProfile(
        id: 'c-mixed',
        fullName: 'Kandidat Campuran',
        studentNumberMock: '24001',
        studyProgram: 'TRPL',
        cohortYear: 2024,
        bio: 'Bio',
        skills: const ['Flutter'],
        interests: const [],
        portfolioItems: const [
          PortfolioItem(id: '1', title: 'A', description: '', verificationStatus: 'verified'),
          PortfolioItem(id: '2', title: 'B', description: '', verificationStatus: 'pending'),
          PortfolioItem(id: '3', title: 'C', description: '', verificationStatus: 'revision'),
          PortfolioItem(id: '4', title: 'D', description: '', verificationStatus: 'revisi'),
          PortfolioItem(id: '5', title: 'E', description: '', verificationStatus: 'rejected'),
        ],
        createdAt: now,
        updatedAt: now,
      );

      // Kandidat B: 2 revision saja => 0 yang terhitung => skor 0.00
      final candOnlyRevision = StudentProfile(
        id: 'c-rev',
        fullName: 'Kandidat Revisi',
        studentNumberMock: '24002',
        studyProgram: 'TRPL',
        cohortYear: 2024,
        bio: 'Bio',
        skills: const ['Flutter'],
        interests: const [],
        portfolioItems: const [
          PortfolioItem(id: '1', title: 'R1', description: '', verificationStatus: 'revision'),
          PortfolioItem(id: '2', title: 'R2', description: '', verificationStatus: 'revisi'),
        ],
        createdAt: now,
        updatedAt: now,
      );

      expect(SawEngine.countEligiblePortfolios(candMixed), equals(2));
      expect(SawEngine.computeRawScores(candMixed, project)['experience'], equals(0.60));

      expect(SawEngine.countEligiblePortfolios(candOnlyRevision), equals(0));
      expect(SawEngine.computeRawScores(candOnlyRevision, project)['experience'], equals(0.0));
    });
  });
}
