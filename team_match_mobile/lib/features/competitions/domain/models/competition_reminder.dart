class CompetitionReminder {
  final String id;
  final String competitionId;
  final String competitionTitle;
  final DateTime deadline;
  final DateTime? reminderDate;
  final bool isNotified;

  const CompetitionReminder({
    required this.id,
    required this.competitionId,
    required this.competitionTitle,
    required this.deadline,
    this.reminderDate,
    this.isNotified = false,
  });

  CompetitionReminder copyWith({
    String? id,
    String? competitionId,
    String? competitionTitle,
    DateTime? deadline,
    DateTime? reminderDate,
    bool? isNotified,
  }) {
    return CompetitionReminder(
      id: id ?? this.id,
      competitionId: competitionId ?? this.competitionId,
      competitionTitle: competitionTitle ?? this.competitionTitle,
      deadline: deadline ?? this.deadline,
      reminderDate: reminderDate ?? this.reminderDate,
      isNotified: isNotified ?? this.isNotified,
    );
  }
}
