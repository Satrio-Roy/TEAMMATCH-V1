import '../../domain/models/competition.dart';
import '../../domain/models/competition_reminder.dart';
import '../../domain/repositories/competition_repository.dart';

export '../../domain/repositories/competition_repository.dart'
    show DeadlineFilter, CompetitionSortBy;

class MockCompetitionRepository implements CompetitionRepository {
  final List<Competition> _competitions;
  final List<CompetitionReminder> _reminders = [];

  MockCompetitionRepository({List<Competition>? initialCompetitions})
    : _competitions = initialCompetitions ?? _generateDefaultCompetitions();

  static List<Competition> _generateDefaultCompetitions() {
    final now = DateTime.now();

    return [
      Competition(
        id: 'comp-1',
        title: 'Gemastik XIX - Divisi UX Design & Software Development',
        organizer: 'Puspresnas / Balai Pengembangan Talenta Indonesia',
        category: 'UI/UX Design',
        level: 'Nasional',
        description:
            'Kompetisi bergengsi tahunan mahasiswa tingkat nasional dari Kemendikbudristek untuk memajukan talenta digital dalam perancangan pengalaman pengguna dan rekayasa perangkat lunak.',
        registrationDeadline: now.add(
          const Duration(days: 2, hours: 6),
        ), // H-2 (Critical)
        eventDate: now.add(const Duration(days: 45)),
        registrationFee: 'Gratis',
        prizePool: 'Rp 60.000.000 + Medali & Sertifikat Juara',
        requiredSkills: [
          'Figma',
          'User Research',
          'Usability Testing',
          'Wireframing',
        ],
        participantCount: 1420,
        guidebookUrl: 'https://gemastik.kemdikbud.go.id/juknis',
        registrationUrl: 'https://gemastik.kemdikbud.go.id/register',
      ),
      Competition(
        id: 'comp-2',
        title: 'BRI Hackathon 2026 - FinTech & AI Innovation',
        organizer: 'PT Bank Rakyat Indonesia (Persero) Tbk',
        category: 'Software Dev',
        level: 'Nasional',
        description:
            'Ajang hackathon 48 jam untuk menciptakan inovasi layanan perbankan digital masa depan dengan memanfaatkan AI dan API perbankan modern.',
        registrationDeadline: now.add(
          const Duration(days: 5, hours: 14),
        ), // H-5 (Urgent)
        eventDate: now.add(const Duration(days: 20)),
        registrationFee: 'Gratis',
        prizePool: 'Rp 150.000.000 + Golden Ticket Karir BRI',
        requiredSkills: [
          'Flutter',
          'Golang',
          'Machine Learning',
          'API Security',
        ],
        participantCount: 840,
        guidebookUrl: 'https://bri.co.id/hackathon-guide',
        registrationUrl: 'https://bri.co.id/hackathon-reg',
      ),
      Competition(
        id: 'comp-3',
        title: 'COMPFEST 18 - Software Engineering Academy & Hackathon',
        organizer: 'Fakultas Ilmu Komputer Universitas Indonesia',
        category: 'Software Dev',
        level: 'Nasional',
        description:
            'Kompetisi IT terbesar yang diselenggarakan mahasiswa Fasilkom UI dengan rangkaian bootcamp intensif dan kompetisi hackathon nasional.',
        registrationDeadline: now.add(const Duration(days: 12)),
        eventDate: now.add(const Duration(days: 50)),
        registrationFee: 'Gratis',
        prizePool: 'Rp 45.000.000',
        requiredSkills: ['Flutter', 'React', 'System Design', 'Git'],
        participantCount: 650,
      ),
      Competition(
        id: 'comp-4',
        title: 'PKM-KC (Karsa Cipta) & PKM-RE Kemendikbudristek 2026',
        organizer: 'Ditjen Diktiristek Kemendikbudristek',
        category: 'KTI',
        level: 'Nasional',
        description:
            'Program Kreativitas Mahasiswa untuk mendorong inovasi iptek dan riset aplikatif menuju ajang Pekan Ilmiah Mahasiswa Nasional (PIMNAS).',
        registrationDeadline: now.add(const Duration(days: 19)),
        eventDate: now.add(const Duration(days: 90)),
        registrationFee: 'Gratis',
        prizePool: 'Pendanaan Riset Rp 10.000.000 + Tiket PIMNAS',
        requiredSkills: [
          'Metodologi Riset',
          'Academic Writing',
          'IoT / Hardware',
          'Data Analysis',
        ],
        participantCount: 2200,
      ),
      Competition(
        id: 'comp-5',
        title: 'Indonesia AI & Data Science Challenge 2026',
        organizer: 'Data Science Indonesia & Kominfo',
        category: 'Data Science',
        level: 'Nasional',
        description:
            'Tantangan pengolahan big data dan pembuatan model machine learning prediktif untuk menyelesaikan permasalahan sosial dan mobilitas perkotaan.',
        registrationDeadline: now.add(const Duration(days: 27)),
        eventDate: now.add(const Duration(days: 70)),
        registrationFee: 'Rp 75.000 / Tim',
        prizePool: 'Rp 75.000.000',
        requiredSkills: [
          'Python',
          'Pandas',
          'TensorFlow',
          'Data Visualization',
        ],
        participantCount: 430,
      ),
      Competition(
        id: 'comp-6',
        title: 'National Business Plan Competition (NBPC) 2026',
        organizer: 'Himpunan Mahasiswa Manajemen UGM',
        category: 'Business',
        level: 'Nasional',
        description:
            'Kompetisi rencana bisnis mahasiswa berskala nasional dengan fokus pada validasi ide startup, inovasi model bisnis, dan dampak sosial keberlanjutan.',
        registrationDeadline: now.add(const Duration(days: 38)),
        eventDate: now.add(const Duration(days: 85)),
        registrationFee: 'Rp 100.000 / Tim',
        prizePool: 'Rp 30.000.000 + Piala & Sertifikat',
        requiredSkills: [
          'Financial Modeling',
          'Pitch Deck',
          'Business Model Canvas',
          'Market Research',
        ],
        participantCount: 310,
      ),
      Competition(
        id: 'comp-7',
        title: 'Google Solution Challenge 2026',
        organizer: 'Google Developer Student Clubs Global',
        category: 'Software Dev',
        level: 'Internasional',
        description:
            'Tantangan tahunan global dari Google untuk mahasiswa membangun solusi berbasis teknologi Google yang menjawab satu atau lebih dari 17 UN Sustainable Development Goals.',
        registrationDeadline: now.add(const Duration(days: 48)),
        eventDate: now.add(const Duration(days: 110)),
        registrationFee: 'Gratis',
        prizePool: '\$10.000 USD Mentorship & Google Global Showcase',
        requiredSkills: ['Flutter', 'Firebase', 'Google Cloud', 'AI / ML'],
        participantCount: 3500,
      ),
    ];
  }

  @override
  Future<List<Competition>> getAllCompetitions() async {
    return List.unmodifiable(_competitions);
  }

  @override
  Future<Competition?> getCompetitionById(String id) async {
    try {
      return _competitions.firstWhere((c) => c.id == id);
    } catch (_) {
      return null;
    }
  }

  @override
  Future<List<Competition>> getCompetitions({
    String? searchQuery,
    String? category,
    DeadlineFilter deadlineFilter = DeadlineFilter.all,
    CompetitionSortBy sortBy = CompetitionSortBy.deadlineAsc,
  }) async {
    var result = List<Competition>.from(_competitions);

    // Filter teks pencarian
    if (searchQuery != null && searchQuery.trim().isNotEmpty) {
      final query = searchQuery.toLowerCase().trim();
      result = result.where((c) {
        final inTitle = c.title.toLowerCase().contains(query);
        final inOrganizer = c.organizer.toLowerCase().contains(query);
        final inCategory = c.category.toLowerCase().contains(query);
        final inSkills = c.requiredSkills.any(
          (s) => s.toLowerCase().contains(query),
        );
        return inTitle || inOrganizer || inCategory || inSkills;
      }).toList();
    }

    // Filter Kategori
    if (category != null && category.trim().isNotEmpty && category != 'Semua') {
      result = result.where((c) => c.category == category).toList();
    }

    // Filter Deadline
    switch (deadlineFilter) {
      case DeadlineFilter.all:
        break;
      case DeadlineFilter.urgent:
        result = result
            .where((c) => !c.isExpired && c.daysUntilDeadline <= 7)
            .toList();
        break;
      case DeadlineFilter.thisMonth:
        result = result
            .where((c) => !c.isExpired && c.daysUntilDeadline <= 30)
            .toList();
        break;
      case DeadlineFilter.bookmarked:
        result = result.where((c) => c.isBookmarked).toList();
        break;
    }

    // Pengurutan (Sorting)
    switch (sortBy) {
      case CompetitionSortBy.deadlineAsc:
        result.sort(
          (a, b) => a.registrationDeadline.compareTo(b.registrationDeadline),
        );
        break;
      case CompetitionSortBy.newest:
        // Urutkan id descending
        result.sort((a, b) => b.id.compareTo(a.id));
        break;
      case CompetitionSortBy.prizeDesc:
        // Berdasarkan estimasi panjang / nominal teks hadiah
        result.sort((a, b) => b.prizePool.length.compareTo(a.prizePool.length));
        break;
    }

    return result;
  }

  @override
  Future<Competition> toggleBookmark(String id) async {
    final index = _competitions.indexWhere((c) => c.id == id);
    if (index == -1) {
      throw ArgumentError('Kompetisi dengan id $id tidak ditemukan.');
    }
    final current = _competitions[index];
    final updated = current.copyWith(isBookmarked: !current.isBookmarked);
    _competitions[index] = updated;
    return updated;
  }

  @override
  Future<Competition> toggleReminder(String id) async {
    final index = _competitions.indexWhere((c) => c.id == id);
    if (index == -1) {
      throw ArgumentError('Kompetisi dengan id $id tidak ditemukan.');
    }
    final current = _competitions[index];
    final newReminderStatus = !current.isReminderSet;
    final updated = current.copyWith(isReminderSet: newReminderStatus);
    _competitions[index] = updated;

    if (newReminderStatus) {
      _reminders.removeWhere((r) => r.competitionId == id);
      _reminders.add(
        CompetitionReminder(
          id: 'rem-${DateTime.now().millisecondsSinceEpoch}',
          competitionId: updated.id,
          competitionTitle: updated.title,
          deadline: updated.registrationDeadline,
        ),
      );
    } else {
      _reminders.removeWhere((r) => r.competitionId == id);
    }

    return updated;
  }

  @override
  Future<List<CompetitionReminder>> getActiveReminders() async {
    return List.unmodifiable(_reminders);
  }
}
