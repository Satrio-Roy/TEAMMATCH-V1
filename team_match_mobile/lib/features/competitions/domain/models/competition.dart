class Competition {
  final String id;
  final String title;
  final String organizer;
  final String
  category; // 'UI/UX Design', 'Software Dev', 'Data Science', 'Business', 'KTI', dll
  final String level; // 'Nasional', 'Internasional', 'Regional', 'Universitas'
  final String description;
  final DateTime registrationDeadline;
  final DateTime eventDate;
  final String registrationFee; // e.g. 'Gratis', 'Rp 50.000 / Tim'
  final String prizePool; // e.g. 'Rp 50.000.000'
  final String? posterUrl;
  final String? guidebookUrl;
  final String? registrationUrl;
  final List<String> requiredSkills;
  final bool isBookmarked;
  final bool isReminderSet;
  final int participantCount;

  const Competition({
    required this.id,
    required this.title,
    required this.organizer,
    required this.category,
    required this.level,
    required this.description,
    required this.registrationDeadline,
    required this.eventDate,
    required this.registrationFee,
    required this.prizePool,
    this.posterUrl,
    this.guidebookUrl,
    this.registrationUrl,
    this.requiredSkills = const [],
    this.isBookmarked = false,
    this.isReminderSet = false,
    this.participantCount = 0,
  });

  /// Menghitung selisih hari menuju deadline pendaftaran
  int get daysUntilDeadline {
    final now = DateTime.now();
    final difference = registrationDeadline.difference(now);
    return difference.inDays;
  }

  /// Pendaftaran sudah lewat tenggat
  bool get isExpired {
    return DateTime.now().isAfter(registrationDeadline);
  }

  /// Deadline sangat mendesak (H-3 atau kurang dan belum expired)
  bool get isCritical {
    return !isExpired && daysUntilDeadline <= 3;
  }

  /// Deadline mendesak (H-7 atau kurang dan belum expired)
  bool get isUrgent {
    return !isExpired && daysUntilDeadline <= 7;
  }

  /// Teks label status batas waktu untuk UI badge
  String get urgencyLabel {
    if (isExpired) {
      return 'Pendaftaran Ditutup';
    }
    final days = daysUntilDeadline;
    if (days <= 0) {
      return 'Tutup Hari Ini';
    } else if (days == 1) {
      return 'Tutup Besok (H-1)';
    } else if (days <= 3) {
      return 'Tersisa $days Hari (Mendesak)';
    } else if (days <= 7) {
      return 'Tersisa $days Hari';
    } else {
      return 'Buka s/d ${_formatDate(registrationDeadline)}';
    }
  }

  static String _formatDate(DateTime date) {
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'Mei',
      'Jun',
      'Jul',
      'Agu',
      'Sep',
      'Okt',
      'Nov',
      'Des',
    ];
    return '${date.day} ${months[date.month - 1]} ${date.year}';
  }

  Competition copyWith({
    String? id,
    String? title,
    String? organizer,
    String? category,
    String? level,
    String? description,
    DateTime? registrationDeadline,
    DateTime? eventDate,
    String? registrationFee,
    String? prizePool,
    String? posterUrl,
    String? guidebookUrl,
    String? registrationUrl,
    List<String>? requiredSkills,
    bool? isBookmarked,
    bool? isReminderSet,
    int? participantCount,
  }) {
    return Competition(
      id: id ?? this.id,
      title: title ?? this.title,
      organizer: organizer ?? this.organizer,
      category: category ?? this.category,
      level: level ?? this.level,
      description: description ?? this.description,
      registrationDeadline: registrationDeadline ?? this.registrationDeadline,
      eventDate: eventDate ?? this.eventDate,
      registrationFee: registrationFee ?? this.registrationFee,
      prizePool: prizePool ?? this.prizePool,
      posterUrl: posterUrl ?? this.posterUrl,
      guidebookUrl: guidebookUrl ?? this.guidebookUrl,
      registrationUrl: registrationUrl ?? this.registrationUrl,
      requiredSkills: requiredSkills ?? this.requiredSkills,
      isBookmarked: isBookmarked ?? this.isBookmarked,
      isReminderSet: isReminderSet ?? this.isReminderSet,
      participantCount: participantCount ?? this.participantCount,
    );
  }
}
